/* 2022학년도 팔마고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "22_팔마고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2022학년도 팔마고 1학년 1학기 기말고사 유사2";
window.examMeta = {
  "stem": "22_팔마고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/22_팔마고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-12-05"
};
window.questionBank = [
  {
    "id": 1,
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-045",
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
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
    "content": "연립부등식 $2x-5\\le x+1<3x-3$을 만족시키는 모든 정수 $x$의 값의 합은? [3.7점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "④",
    "solution": "주어진 연립부등식은 $\\begin{cases} 2x-5\\le x+1 \\\\ x+1<3x-3 \\end{cases}$이다.\n첫째 부등식에서 $x\\le 6$이고, 둘째 부등식에서 $4<2x$, 즉 $x>2$이다.\n따라서 해는 $2<x\\le 6$이므로 정수 $x$는 $3, 4, 5, 6$이고 그 합은 $3+4+5+6=18$이다.",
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
    "difficultyReason": "양 끝 등호 포함 여부($2<x\\le 6$)를 구분해 구간 안의 모든 정수의 합을 구하도록 목표를 전환했다.",
    "primaryMethod": "$A\\le B<C$를 $A\\le B$와 $B<C$로 나누어 $2<x\\le 6$을 구한 뒤 정수 $3, 4, 5, 6$을 더한다.",
    "decisiveStep": "왼쪽 경계 $x>2$에 등호가 없으므로 $2$를 제외하고 $3, 4, 5, 6$만 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "연립일차부등식",
      "l4": "A<=B<C 꼴 정수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CHAIN_LINEAR_INEQ",
      "templateKey": "TPL_HALF_OPEN_INT_SUM",
      "why": "반열린 연립일차부등식 정수 합"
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
    "problemTypeKey": "PT_COORD_EQUIDISTANT",
    "templateKey": "TPL_EQUIDISTANT_LINE",
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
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
      "평면좌표",
      "두 점 사이의 거리"
    ],
    "content": "두 점 $A(0, 2)$, $B(4, 6)$에서 같은 거리에 있는 직선 $y=x$ 위의 점 $P$의 좌표는? [3.7점]",
    "choices": [
      "$(1, 1)$",
      "$(2, 2)$",
      "$(4, 4)$",
      "$(3, 3)$",
      "$(5, 5)$"
    ],
    "answer": "④",
    "solution": "직선 $y=x$ 위의 점 $P$의 좌표를 $(a, a)$라 하면 $\\overline{PA}^2=\\overline{PB}^2$이므로\n$a^2+(a-2)^2=(a-4)^2+(a-6)^2$\n$2a^2-4a+4=2a^2-20a+52 \\implies 16a=48 \\implies a=3$\n따라서 점 $P$의 좌표는 $(3, 3)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선 y=x 위의 점에서 두 정점까지의 거리가 같을 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 제곱 등식 전개 및 일차방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 위의 점을 직선 $y=x$ 위의 점 $(a, a)$로 확장하여 거리 제곱 등식을 세우도록 변형했다.",
    "primaryMethod": "점 $P(a, a)$를 설정하고 $\\overline{PA}^2=\\overline{PB}^2$을 전개해 $a^2$항을 소거한다.",
    "decisiveStep": "직선 $y=x$ 위의 점이 $(a, a)$ 꼴임을 이용해 미지수 하나로 식을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "직선 y=x 위 같은 거리 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EQUIDISTANT_ON_LINE",
      "templateKey": "TPL_Y_EQ_X_EQUIDISTANT",
      "why": "직선 y=x 위 두 점에서 같은 거리 점"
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
            "quote": "좌표는?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "같은 거리에",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=x$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 3,
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-058",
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "무게중심",
      "내분점"
    ],
    "content": "세 점 $A(3, -4)$, $B(-1, 5)$, $C(a, b)$를 꼭짓점으로 하는 삼각형 $ABC$의 세 변 $AB, BC, CA$를 각각 $2:3$으로 내분하는 점을 $D, E, F$라 하자. 삼각형 $DEF$의 무게중심의 좌표가 $(2, 1)$일 때, $a+b$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "세 변을 모두 같은 비 $2:3$으로 내분한 삼각형 $DEF$의 무게중심은 삼각형 $ABC$의 무게중심과 같다.\n따라서 $\\dfrac{3+(-1)+a}{3}=2$, $\\dfrac{-4+5+b}{3}=1$이므로 $2+a=6$, $1+b=3$에서 $a=4$, $b=2$이다.\n구하는 값은 $a+b=4+2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동일 비 내분점 삼각형의 무게중심 불변성을 이용해 꼭짓점 좌표를 역산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 공식 역산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심을 구하던 것에서 내분 삼각형의 무게중심을 주고 꼭짓점 $C(a, b)$를 역산하도록 역할을 전환했다.",
    "primaryMethod": "삼각형 $DEF$와 $ABC$의 무게중심이 일치함을 이용해 평균 좌표 식에서 $a, b$를 구한다.",
    "decisiveStep": "비율 $2:3$에 관계없이 세 변을 같은 방향으로 같은 비로 내분하면 무게중심이 불변임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "내분 삼각형 무게중심으로 꼭짓점 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CENTROID_REVERSE_VERTEX",
      "templateKey": "TPL_SAME_RATIO_DIV_REVERSE",
      "why": "동일 비 내분 삼각형 무게중심 역산"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "좌표가 $(2, 1)$"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심의",
            "evidenceType": "DIRECT"
          },
          {
            "term": "내분",
            "src": "stem",
            "quote": "내분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$의"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 4,
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-062",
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "도형의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "수직"
    ],
    "content": "두 점 $(2, a)$, $(a+1, 4)$를 지나는 직선이 직선 $ax+2y=1$과 수직일 때, 모든 실수 $a$의 값의 합은? [3.7점]",
    "choices": [
      "$4$",
      "$2$",
      "$1$",
      "$-1$",
      "$-2$"
    ],
    "answer": "②",
    "solution": "$a=0$이면 두 점 $(2, 0), (1, 4)$를 지나는 직선의 기울기는 $-4$이고 직선 $2y=1$의 기울기는 $0$이므로 수직이 아니다.\n$a=1$이면 두 점 $(2, 1), (2, 4)$를 지나는 직선은 $x=2$이고 직선 $x+2y=1$의 기울기는 $-\\dfrac{1}{2}$이므로 수직이 아니다.\n$a\\ne 0, 1$일 때 두 직선이 수직이므로 $\\dfrac{4-a}{a-1}\\cdot\\left(-\\dfrac{a}{2}\\right)=-1$이다.\n정리하면 $a(4-a)=2(a-1)$, 즉 $a^2-2a-2=0$이다.\n판별식 $\\dfrac{D}{4}=1+2=3>0$이므로 서로 다른 두 실근을 가지며, 근과 계수의 관계에 의하여 모든 실수 $a$의 값의 합은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 두 점을 지나는 직선과 직선의 수직 조건을 이차방정식으로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "특수 경우(a=0, 1) 확인 및 근과 계수의 관계 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 $a$ 1개를 구하던 문항을 이차방정식 $a^2-2a-2=0$이 도출되어 두 실근의 합을 구하도록 발전시켰다.",
    "primaryMethod": "기울기 곱 $-1$에서 $a^2-2a-2=0$을 얻고, $a=0, 1$이 아님과 실근 존재를 확인한 뒤 근과 계수의 관계를 쓴다.",
    "decisiveStep": "분모 $a-1=0$($a=1$)과 $a=0$인 특수 직선 경우를 먼저 배제하고 판별식으로 실근 존재를 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "매개변수 직선 수직 조건 근의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PERP_QUAD_PARAM_SUM",
      "templateKey": "TPL_SLOPE_PROD_NEG1_VIETA",
      "why": "매개변수 두 점 직선 수직 조건 합"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $ax+2y=1$"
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
    "id": 5,
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PARALLEL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-061",
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "도형의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "평행",
      "일치 제외"
    ],
    "content": "두 직선 $(m-2)x+3y+6=0$, $x+(m-4)y+2=0$이 서로 평행할 때, 상수 $m$의 값은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$1$ 또는 $5$"
    ],
    "answer": "①",
    "solution": "두 직선이 평행하려면 $\\dfrac{m-2}{1}=\\dfrac{3}{m-4}\\ne \\dfrac{6}{2}$이어야 한다.\n$(m-2)(m-4)=3$에서 $m^2-6m+5=(m-1)(m-5)=0$이므로 $m=1$ 또는 $m=5$이다.\n그런데 $m=5$이면 $\\dfrac{3}{1}=\\dfrac{3}{1}=\\dfrac{6}{2}=3$이 되어 두 직선이 일치한다.\n$m=1$이면 $\\dfrac{-1}{1}=\\dfrac{3}{-3}=-1\\ne 3$이므로 서로 평행하다.\n따라서 구하는 상수 $m$의 값은 $1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 두 직선의 평행 조건에서 일치 경우를 제외하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비와 상수항 비 비교만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일치하는 $m=5$를 반드시 제외해야 유일한 평행 조건 $m=1$을 얻도록 상수항 비를 설계했다.",
    "primaryMethod": "계수 비 $\\dfrac{m-2}{1}=\\dfrac{3}{m-4}$에서 $m=1, 5$를 구한 뒤 상수항 비 $\\ne 3$으로 $m=5$를 제외한다.",
    "decisiveStep": "$m=5$일 때 $3x+3y+6=0$과 $x+y+2=0$이 일치함을 확인해 오답 선지를 거른다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "평행 조건에서 일치 제외"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARALLEL_EXCLUDE_COINCIDE",
      "templateKey": "TPL_GENERAL_LINE_PARALLEL_ONLY",
      "why": "일반형 두 직선 평행(일치 제외)"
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
            "quote": "두 직선"
          }
        ],
        "method": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행할 때",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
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
    "id": 6,
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS",
    "rpmPrimaryRecordId": "H1-RPM-066",
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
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
      "중심",
      "반지름"
    ],
    "content": "원 $x^2+y^2+6x-4y-12=0$의 중심의 좌표를 $(a, b)$, 반지름의 길이를 $r$이라 할 때, $a\\times b+r$의 값은? [3.8점]",
    "choices": [
      "$-11$",
      "$-9$",
      "$-6$",
      "$-3$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "주어진 방정식을 표준형으로 변형하면 $(x+3)^2+(y-2)^2=9+4+12=25$이다.\n따라서 원의 중심의 좌표는 $(-3, 2)$이므로 $a=-3$, $b=2$이고, 반지름의 길이는 $r=5$이다.\n구하는 값은 $a\\times b+r=(-3)\\times 2+5=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 일반형을 표준형으로 변형해 중심 좌표와 반지름의 연산 값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형과 사칙연산만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심 좌표와 반지름을 구한 뒤 단순 합 $a+b+r$ 대신 곱과 합을 결합한 $a\\times b+r$을 계산하도록 변형했다.",
    "primaryMethod": "표준형 $(x+3)^2+(y-2)^2=25$에서 $a=-3, b=2, r=5$를 읽어 $ab+r$을 계산한다.",
    "decisiveStep": "상수항 $-12$를 이항할 때 부호를 $+12$로 바꾸어 $r^2=25$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 일반형",
      "l4": "원의 중심과 반지름 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_STD_CALC",
      "templateKey": "TPL_AB_PLUS_R",
      "why": "원 표준형 중심 곱과 반지름 합"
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
            "quote": "좌표를 $(a, b)$"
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
            "quote": "원 $x^2+y^2+6x-4y-12=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 7,
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_DIAMETER_ENDPOINTS",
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "도형의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "지름",
      "현의 길이"
    ],
    "content": "두 점 $A(-3, -2)$, $B(5, 4)$를 지름의 양 끝점으로 하는 원이 $y$축과 만나는 두 점 사이의 거리는? [3.8점]",
    "choices": [
      "$2\\sqrt{6}$",
      "$3\\sqrt{6}$",
      "$2\\sqrt{14}$",
      "$6\\sqrt{2}$",
      "$4\\sqrt{6}$"
    ],
    "answer": "⑤",
    "solution": "지름의 양 끝점이 $A(-3, -2)$, $B(5, 4)$이므로 원의 중심의 좌표는 $\\left(\\dfrac{-3+5}{2}, \\dfrac{-2+4}{2}\\right)=(1, 1)$이고,\n반지름의 길이는 $r=\\sqrt{(5-1)^2+(4-1)^2}=\\sqrt{16+9}=5$이다.\n원의 방정식은 $(x-1)^2+(y-1)^2=25$이므로 $x=0$을 대입하면 $1+(y-1)^2=25$, 즉 $(y-1)^2=24$이다.\n따라서 $y=1\\pm 2\\sqrt{6}$이므로 $y$축과 만나는 두 점 사이의 거리는 $(1+2\\sqrt{6})-(1-2\\sqrt{6})=4\\sqrt{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지름의 양 끝점이 주어진 원과 y축의 두 교점 사이 거리를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 작성 후 x=0 대입 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 넓이 대신 원이 $y$축과 만나서 생기는 현의 길이를 구하도록 목표를 확장했다.",
    "primaryMethod": "중점 $(1, 1)$과 반지름 $5$로 원의 방정식을 세운 뒤 $x=0$을 대입해 두 $y$좌표의 차를 구한다.",
    "decisiveStep": "두 교점 사이의 거리가 반지름 $2\\sqrt{6}$의 $2$배인 $4\\sqrt{6}$임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "지름 양 끝 원과 축의 교점 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DIAMETER_CIRCLE_CHORD",
      "templateKey": "TPL_Y_AXIS_INTERCEPT_LEN",
      "why": "지름 양 끝 원과 y축 교점 거리"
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
            "term": "거리",
            "src": "stem",
            "quote": "거리는?"
          }
        ],
        "method": [
          {
            "term": "지름",
            "src": "stem",
            "quote": "지름의",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "두 점 $A(-3, -2)$, $B(5, 4)$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 8,
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.1,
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
    "category": "방정식과 부등식 > 삼차방정식의 근과 계수",
    "tags": [
      "방정식과 부등식",
      "삼차방정식",
      "인수정리"
    ],
    "content": "삼차방정식 $3x^3-2x^2+5x-8=0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때, $(1+\\alpha)(1+\\beta)(1+\\gamma)$의 값은? [4.1점]",
    "choices": [
      "$-6$",
      "$3$",
      "$6$",
      "$9$",
      "$18$"
    ],
    "answer": "③",
    "solution": "삼차방정식 $3x^3-2x^2+5x-8=0$의 세 근이 $\\alpha, \\beta, \\gamma$이므로 항등식\n$3x^3-2x^2+5x-8=3(x-\\alpha)(x-\\beta)(x-\\gamma)$가 성립한다.\n양변에 $x=-1$을 대입하면 $-3-2-5-8=3(-1-\\alpha)(-1-\\beta)(-1-\\gamma)$, 즉 $-18=-3(1+\\alpha)(1+\\beta)(1+\\gamma)$이다.\n따라서 $(1+\\alpha)(1+\\beta)(1+\\gamma)=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 인수분해 항등식에 x=-1을 대입해 식의 값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 대입과 부호 정리만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(2-\\alpha)(2-\\beta)(2-\\gamma)$ 대신 최고차항 계수 $3$과 부호가 바뀐 $(1+\\alpha)(1+\\beta)(1+\\gamma)$를 묻도록 변형했다.",
    "primaryMethod": "항등식 $3x^3-2x^2+5x-8=3(x-\\alpha)(x-\\beta)(x-\\gamma)$에 $x=-1$을 대입한다.",
    "decisiveStep": "$(-1-\\alpha)(-1-\\beta)(-1-\\gamma)=-(1+\\alpha)(1+\\beta)(1+\\gamma)$의 음수 부호와 최고차항 계수 $3$을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 근과 계수",
      "l4": "항등식 수치대입 (1+a)(1+b)(1+c)"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CUBIC_PROD_FACTOR",
      "templateKey": "TPL_SUBST_NEG1_COEFF3",
      "why": "삼차방정식 세 근 (1+a)(1+b)(1+c)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $3x^3-2x^2+5x-8=0$"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "항등식",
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
    "id": 9,
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-042",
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "방정식과 부등식 > 연립방정식",
    "tags": [
      "방정식과 부등식",
      "연립방정식",
      "공통해"
    ],
    "content": "두 연립방정식 $\\begin{cases} x^2+ay=-2 \\\\ x+y=5 \\end{cases}$, $\\begin{cases} 2x+y^2=13 \\\\ bx^2-y=9 \\end{cases}$이 공통인 실수해를 가질 때, 정수 $a, b$에 대하여 $a\\times b$의 값은? [4.3점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$",
      "$6$"
    ],
    "answer": "④",
    "solution": "두 연립방정식의 공통해는 네 식을 모두 만족시키므로 연립방정식 $\\begin{cases} x+y=5 \\\\ 2x+y^2=13 \\end{cases}$의 해를 먼저 구한다.\n$y=5-x$를 둘째 식에 대입하면 $2x+(5-x)^2=13 \\implies x^2-8x+12=(x-2)(x-6)=0$이다.\n따라서 $(x, y)=(2, 3)$ 또는 $(6, -1)$이다.\n(i) $(x, y)=(6, -1)$일 때: $36-a=-2$에서 $a=38$이고, $36b+1=9$에서 $b=\\dfrac{2}{9}$이므로 $b$가 정수가 아니다.\n(ii) $(x, y)=(2, 3)$일 때: $4+3a=-2$에서 $a=-2$이고, $4b-3=9$에서 $b=3$이므로 $a, b$가 모두 정수이다.\n따라서 $a\\times b=(-2)\\times 3=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "해가 일치하는 두 연립방정식에서 정수 계수 조건으로 공통해를 특정하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차-이차 연립방정식 풀이와 정수 조건 확인만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 후보 해 중 $(6, -1)$에서 $b$가 정수가 되지 않음을 확인하여 $(2, 3)$만 남기도록 정수 조건을 설계했다.",
    "primaryMethod": "미지수가 없는 두 식 $x+y=5, 2x+y^2=13$의 두 해 중 $a, b$가 모두 정수가 되는 $(2, 3)$을 고른다.",
    "decisiveStep": "$(6, -1)$을 대입하면 $b=\\dfrac{2}{9}$로 정수 조건에 위배됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "공통해와 정수 계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMMON_SOL_TWO_SYS",
      "templateKey": "TPL_INT_COEFF_SELECT_PAIR",
      "why": "두 연립방정식 공통해 정수 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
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
            "term": "연립방정식",
            "src": "stem",
            "quote": "두 연립방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 일치할 때"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a, b$"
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
    "points": 4.1,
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
    "category": "여러 가지 부등식 > 절댓값 부등식",
    "tags": [
      "방정식과 부등식",
      "절댓값",
      "일차부등식"
    ],
    "content": "부등식 $|ax+3|\\le b$의 해가 $-4\\le x\\le 1$일 때, 양수 $a, b$에 대하여 $a\\times b$의 값은? [4.1점]",
    "choices": [
      "$7$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$a>0, b>0$이므로 $|ax+3|\\le b \\iff \\dfrac{-b-3}{a}\\le x\\le \\dfrac{b-3}{a}$이다.\n해가 $-4\\le x\\le 1$이므로 $\\dfrac{-b-3}{a}=-4$, $\\dfrac{b-3}{a}=1$이다.\n두 식을 변끼리 더하면 $\\dfrac{-6}{a}=-3$이므로 $a=2$이고, $b-3=2$에서 $b=5$이다.\n따라서 $a\\times b=2\\times 5=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차부등식의 해로부터 미정계수 a, b를 역산해 곱을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양 끝값 연립방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 부호를 $+3$으로 바꾸고 해의 구간을 음수 쪽으로 이동시킨 뒤 $a\\times b$를 묻도록 변형했다.",
    "primaryMethod": "$\\dfrac{-b-3}{a}=-4$와 $\\dfrac{b-3}{a}=1$을 변끼리 더해 $b$를 소거하여 $a=2, b=5$를 구한다.",
    "decisiveStep": "절댓값 안의 상수항이 $+3$이므로 양 끝 분자에 $-3$이 들어감을 정확히 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "절댓값을 포함한 부등식",
      "l4": "해로부터 계수 역산 후 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_INEQ_COEFF_PROD",
      "templateKey": "TPL_REVERSE_POS_AB_PROD",
      "why": "절댓값 부등식 해 역산 a*b"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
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
            "term": "절댓값",
            "src": "stem",
            "quote": "$|ax+3|\\le b$",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 $-4\\le x\\le 1$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a, b$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 11,
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-048",
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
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
    "category": "여러 가지 부등식 > 이차부등식의 활용",
    "tags": [
      "방정식과 부등식",
      "이차부등식",
      "문장제",
      "비율"
    ],
    "content": "어느 전시회의 입장료를 기존보다 $x\\%$ 인하하였더니 관람객 수가 $2x\\%$ 증가하여 전체 입장 수입이 기존보다 $12\\%$ 이상 증가하였다. 이때 가능한 $x$의 값의 범위가 $a\\le x\\le b$일 때, $b-a$의 값은? [4.3점]",
    "choices": [
      "$10$",
      "$20$",
      "$25$",
      "$30$",
      "$50$"
    ],
    "answer": "①",
    "solution": "기존 입장료를 $p$, 기존 관람객 수를 $q$라 하면 조건에 의하여\n$p\\left(1-\\dfrac{x}{100}\\right)\\cdot q\\left(1+\\dfrac{2x}{100}\\right)\\ge pq\\left(1+\\dfrac{12}{100}\\right)$\n양변을 $pq$로 나누고 $10000$을 곱하면 $(100-x)(100+2x)\\ge 11200$이다.\n전개하여 정리하면 $2x^2-100x+1200\\le 0 \\implies x^2-50x+600=(x-20)(x-30)\\le 0$이다.\n따라서 $20\\le x\\le 30$이므로 $a=20$, $b=30$이고 $b-a=30-20=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "입장료 인하와 관람객 증가에 따른 입장 수입 이차부등식 문장제 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "비율 식 작성 및 이차부등식 인수분해만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가격 인상·판매량 감소 상황을 가격 인하·관람객 증가 상황으로 전환하고 범위의 길이 $b-a$를 묻도록 변형했다.",
    "primaryMethod": "$(100-x)(100+2x)\\ge 11200$을 정리해 $(x-20)(x-30)\\le 0$을 푼다.",
    "decisiveStep": "최고차항 $-2x^2$을 이항해 $x^2-50x+600\\le 0$으로 바꿀 때 부등호 방향을 주의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식의 활용",
      "l4": "가격 인하·관객 증가 문장제"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_REVENUE_QUAD_INEQ",
      "templateKey": "TPL_PRICE_CUT_TRAFFIC_UP",
      "why": "입장료 인하 관람객 증가 이차부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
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
            "term": "이차부등식",
            "src": "solution",
            "quote": "2x^2-100x+1200\\le 0",
            "evidenceType": "NONE"
          }
        ],
        "given": [],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "범위가 $a\\le x\\le b$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 12,
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-048",
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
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
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases} x^2-8x+12>0 \\\\ x^2-(a+2)x+2a<0 \\end{cases}$을 만족시키는 정수 $x$가 오직 한 개뿐일 때, 상수 $a$의 최솟값은? [4.1점]",
    "choices": [
      "$8$",
      "$7$",
      "$1$",
      "$0$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "첫째 부등식 $(x-2)(x-6)>0$에서 $x<2$ 또는 $x>6$이다.\n둘째 부등식은 $(x-2)(x-a)<0$이다.\n(i) $a>2$일 때: $2<x<a$이므로 공통 범위는 $6<x<a$이다. 정수 $x$가 $7$ 하나뿐이려면 $7<a\\le 8$이다.\n(ii) $a<2$일 때: $a<x<2$이므로 공통 범위는 $a<x<2$이다. 정수 $x$가 $1$ 하나뿐이려면 $0\\le a<1$이다.\n(i), (ii)에 의하여 상수 $a$의 최솟값은 $0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차부등식의 정수 해가 1개뿐이도록 하는 매개변수 a의 최솟값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a>2와 a<2 두 방향 분류 및 경계 등호 판정만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 $a$의 최댓값 대신 $a<2$ 방향에서 결정되는 최솟값 $0$을 묻도록 목표와 경계를 전환했다.",
    "primaryMethod": "$a>2$와 $a<2$로 나누어 각각 정수 $7$만, 또는 정수 $1$만 포함되는 $a$의 범위를 구한다.",
    "decisiveStep": "$a=0$일 때 $0<x<2$에 정수가 $1$뿐이므로 $0\\le a<1$에서 최솟값이 $0$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "정수 1개 조건 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_ONE_INT_MIN_A",
      "templateKey": "TPL_LOWER_BRANCH_MIN_ZERO",
      "why": "연립이차부등식 정수 1개 최솟값"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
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
    "id": 13,
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-062",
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "도형의 방정식 > 세 직선과 직각삼각형",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "직각삼각형",
      "수직"
    ],
    "content": "세 직선 $x-2y+3=0$, $3x+y-5=0$, $ax+2y-1=0$으로 둘러싸인 삼각형이 직각삼각형이 되도록 하는 모든 상수 $a$의 값의 합은? [4.2점]",
    "choices": [
      "$-\\dfrac{8}{3}$",
      "$\\dfrac{8}{3}$",
      "$\\dfrac{10}{3}$",
      "$\\dfrac{11}{3}$",
      "$\\dfrac{14}{3}$"
    ],
    "answer": "③",
    "solution": "세 직선의 기울기는 각각 $\\dfrac{1}{2}$, $-3$, $-\\dfrac{a}{2}$이다.\n앞의 두 직선은 서로 수직이 아니므로 직각삼각형이 되려면 직선 $ax+2y-1=0$이 나머지 두 직선 중 하나와 수직이어야 한다.\n(i) $x-2y+3=0$과 수직일 때: $\\dfrac{1}{2}\\cdot\\left(-\\dfrac{a}{2}\\right)=-1 \\implies a=4$이다.\n(ii) $3x+y-5=0$과 수직일 때: $(-3)\\cdot\\left(-\\dfrac{a}{2}\\right)=-1 \\implies a=-\\dfrac{2}{3}$이다.\n(두 직선 $x-2y+3=0, 3x+y-5=0$의 교점 $(1, 2)$를 직선 $ax+2y-1=0$은 지나지 않으므로 모두 삼각형을 이룬다.)\n따라서 모든 상수 $a$의 값의 합은 $4+\\left(-\\dfrac{2}{3}\\right)=\\dfrac{10}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 직선이 직각삼각형을 이룰 조건을 기울기 곱으로 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선과의 수직 조건 계산 및 교점 미통과 확인만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 $a$의 값의 곱 대신 합을 구하도록 목표를 전환하고 세 직선의 계수를 새로 구성했다.",
    "primaryMethod": "기울기 $-\\dfrac{a}{2}$가 $\\dfrac{1}{2}$ 또는 $-3$과 수직이 되는 두 $a$값을 구해 더한다.",
    "decisiveStep": "세 직선이 한 점에서 만나는 경우($a=-3$)가 아니므로 $a=4, -\\dfrac{2}{3}$ 모두 삼각형을 이룸을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "세 직선의 위치 관계",
      "l4": "직각삼각형 조건 상수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_THREE_LINES_RIGHT_TRI",
      "templateKey": "TPL_SUM_PERP_SLOPES",
      "why": "세 직선 직각삼각형 상수 a 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형이"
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
            "quote": "세 직선 $x-2y+3=0$, $3x+y-5=0$, $ax+2y-1=0$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 14,
    "problemTypeKey": "PT_LINE_DISTANCE_EXTREMUM",
    "templateKey": "TPL_DISTANCE_EXTREMUM_SINGLE_POINT",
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "도형의 방정식 > 정점을 지나는 직선",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "정점",
      "최대 거리"
    ],
    "content": "점 $A(1, -1)$과 직선 $(k+1)x+(k+2)y-3k-4=0$ 사이의 거리를 $f(k)$라 할 때, $f(k)$의 최댓값은? (단, $k$는 실수이다.) [4.6점]",
    "choices": [
      "$\\sqrt{3}$",
      "$2$",
      "$\\sqrt{5}$",
      "$\\sqrt{6}$",
      "$2\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "주어진 직선은 $k(x+y-3)+(x+2y-4)=0$이다.\n$x+y-3=0$과 $x+2y-4=0$의 교점은 $P=(2,1)$이므로 모든 직선은 $P$를 지난다.\n따라서 $A=(1,-1)$에서 직선까지의 수선 거리는 $AP$ 이하이다.\n$AP=\\sqrt{(2-1)^2+(1+1)^2}=\\sqrt5$이므로 $f(k)\\le\\sqrt5$이다.\n$k=0$이면 직선은 $x+2y-4=0$이고,\n$A$에서 이 직선까지의 거리는\n$f(0)=\\dfrac{|1+2(-1)-4|}{\\sqrt{1^2+2^2}}=\\dfrac5{\\sqrt5}=\\sqrt5$이다.\n따라서 허용되는 $k=0$에서 상한이 달성되므로 최댓값은 $\\sqrt5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 직선이 지나는 정점과 정점 밖 한 점 사이 거리의 최댓값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정점 도출 및 두 점 사이의 거리 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준점을 원점에서 점 $A(1, -1)$로 이동시켜 정점 $P(2, 1)$과의 거리를 구하도록 발전시켰다.",
    "primaryMethod": "직선이 $k$에 관계없이 지나는 정점 $P(2, 1)$을 찾은 뒤 $\\overline{AP}$의 길이를 계산한다.",
    "decisiveStep": "점 $A$에서 정점 $P$를 지나는 직선까지의 거리 최댓값이 $\\overline{AP}$임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "정점을 지나는 직선",
      "l4": "일반 점과 정점 직선 최대 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FIXED_PT_MAX_DIST_GEN",
      "templateKey": "TPL_NON_ORIGIN_AP_DIST",
      "why": "일반 점 A와 정점 직선 최대 거리"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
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
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리를",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $(k+1)x+(k+2)y-3k-4=0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수이다"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 15,
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-068",
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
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
    "category": "도형의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "직선",
      "정수"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=8$과 직선 $y=x+k$가 서로 다른 두 점에서 만나도록 하는 모든 정수 $k$의 개수는? [4.4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "원의 중심 $(1, -2)$에서 직선 $x-y+k=0$까지의 거리가 반지름 $2\\sqrt{2}$보다 작아야 하므로\n$\\dfrac{|1-(-2)+k|}{\\sqrt{1^2+(-1)^2}}<2\\sqrt{2} \\implies |k+3|<4$\n따라서 $-4<k+3<4$, 즉 $-7<k<1$이다.\n만족시키는 정수 $k$는 $-6, -5, -4, -3, -2, -1, 0$의 $7$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 원과 직선이 서로 다른 두 점에서 만날 정수 k의 개수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-직선 거리 부등식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 중심 원을 평행이동된 원 $(x-1)^2+(y+2)^2=8$로 바꾸고 '서로 다른 두 점($d<r$)' 조건으로 경계 등호를 제외하도록 변형했다.",
    "primaryMethod": "중심 $(1, -2)$에서 직선 $x-y+k=0$까지의 거리가 $2\\sqrt{2}$보다 작음을 부등식으로 푼다.",
    "decisiveStep": "'서로 다른 두 점'이므로 부등호에 등호가 들어가지 않아 $-7$과 $1$이 제외됨을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "평행이동된 원과 직선 두 교점 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SHIFTED_CIRCLE_TWO_PTS",
      "templateKey": "TPL_STRICT_D_LT_R_COUNT",
      "why": "평행이동 원 직선 서로 다른 두 점 정수 개수"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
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
            "quote": "원 $(x-1)^2+(y+2)^2=8$"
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
    "id": 16,
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "방정식과 부등식 > 삼차방정식의 허근",
    "tags": [
      "방정식과 부등식",
      "삼차방정식",
      "허근",
      "오메가"
    ],
    "content": "삼차방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.7점]<br><div class='note-box'>ㄱ. $\\omega^2=\\omega-1$<br>ㄴ. $\\dfrac{1}{\\omega}+\\dfrac{1}{\\omega^2}=1$<br>ㄷ. 모든 자연수 $n$에 대하여 $(1-\\omega)^{6n}=1$<br>ㄹ. $(\\overline{\\omega}-1)^n=\\left(\\dfrac{\\omega}{\\omega+\\overline{\\omega}}\\right)^n$을 만족시키는 $50$ 이하의 자연수 $n$의 개수는 $20$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$에서 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$, $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\omega^2-\\omega+1=0$에서 $\\omega^2=\\omega-1$이다. (참)\nㄴ. $\\omega^2-\\omega+1=0$의 양변을 $\\omega^2$으로 나누면 $1-\\dfrac{1}{\\omega}+\\dfrac{1}{\\omega^2}=0$, 즉 $\\dfrac{1}{\\omega}-\\dfrac{1}{\\omega^2}=1$이다. 한편 $\\dfrac{1}{\\omega}+\\dfrac{1}{\\omega^2}=\\overline{\\omega}+\\overline{\\omega}^2=2\\overline{\\omega}-1\\ne 1$이다. (거짓)\nㄷ. $1-\\omega=-\\omega^2$이므로 $(1-\\omega)^6=(-\\omega^2)^6=\\omega^{12}=(\\omega^3)^4=(-1)^4=1$이다. 따라서 모든 자연수 $n$에 대하여 $(1-\\omega)^{6n}=1$이다. (참)\nㄹ. $\\overline{\\omega}-1=\\overline{\\omega}^2=\\dfrac{1}{\\omega^2}=-\\omega$이고 $\\omega+\\overline{\\omega}=1$이므로 주어진 식은 $(-\\omega)^n=\\omega^n$이다. 이를 만족시키는 $n$은 짝수이므로 $50$ 이하의 자연수 $n$은 $25$개이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 x^3=-1의 허근 성질에 대한 보기 참·거짓 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "오메가 기본 관계식과 거듭제곱 주기 판별만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$의 허근을 $x^3=-1$의 허근으로 전환하고 4개 보기의 부호·주기·개수를 모두 새로 설계했다.",
    "primaryMethod": "$\\omega^3=-1$, $\\omega^2-\\omega+1=0$, $\\omega+\\overline{\\omega}=1$을 이용해 네 보기의 참·거짓을 각각 검증한다.",
    "decisiveStep": "ㄹ에서 $\\overline{\\omega}-1=-\\omega$임을 이끌어내어 $(-\\omega)^n=\\omega^n$이 짝수 $n$에서만 성립함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 허근",
      "l4": "x^3=-1 허근 보기 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_OMEGA_NEG1_TF",
      "templateKey": "TPL_FOUR_CHOICE_OMEGA_NEG1",
      "why": "x^3=-1 허근 성질 보기 판별"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3=-1$"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "켤레복소수이다",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$"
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
    "id": 17,
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "H1-RPM-038",
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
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
    "category": "도형의 방정식 > 이차함수와 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "이차함수",
      "점과 직선 사이의 거리",
      "삼각형 넓이"
    ],
    "content": "두 점 $A(3, 1)$, $B(5, 5)$와 함수 $y=x^2+3$ ($-1\\le x\\le 3$)의 그래프 위의 점 $P$에 대하여 삼각형 $PAB$의 넓이의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값은? [4.7점]",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "①",
    "solution": "두 점 $A(3, 1), B(5, 5)$ 사이의 거리는 $\\overline{AB}=\\sqrt{(5-3)^2+(5-1)^2}=2\\sqrt{5}$이고,\n직선 $AB$의 방정식은 $y-1=2(x-3)$, 즉 $2x-y-5=0$이다.\n점 $P(t, t^2+3)$ ($-1\\le t\\le 3$)에서 직선 $2x-y-5=0$까지의 거리는\n$d=\\dfrac{|2t-(t^2+3)-5|}{\\sqrt{2^2+(-1)^2}}=\\dfrac{|-t^2+2t-8|}{\\sqrt{5}}=\\dfrac{(t-1)^2+7}{\\sqrt{5}}$이다.\n$-1\\le t\\le 3$에서 $(t-1)^2+7$은 $t=1$일 때 최솟값 $7$, $t=-1$ 또는 $t=3$일 때 최댓값 $11$을 갖는다.\n따라서 $m=\\dfrac{1}{2}\\times 2\\sqrt{5}\\times \\dfrac{7}{\\sqrt{5}}=7$, $M=\\dfrac{1}{2}\\times 2\\sqrt{5}\\times \\dfrac{11}{\\sqrt{5}}=11$이므로 $M+m=11+7=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 범위의 포물선 위 동점과 두 정점으로 이루어진 삼각형 넓이의 최대·최소를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점-직선 거리 이차식 완전제곱식 변형만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표와 포물선 식을 새로 구성해 이차식 거리 함수 $(t-1)^2+7$의 양 끝값과 꼭짓점 값을 비교하도록 심화했다.",
    "primaryMethod": "포물선 위 점 $P(t, t^2+3)$에서 직선 $AB$까지의 거리 $\\dfrac{(t-1)^2+7}{\\sqrt{5}}$의 최대·최소로 넓이 $M, m$을 구한다.",
    "decisiveStep": "$-t^2+2t-8=-(t-1)^2-7<0$이므로 절댓값 기호가 항상 양의 식 $(t-1)^2+7$로 풀림을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "포물선 위 점과 직선 거리 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARABOLA_TRI_AREA_EXTREMUM",
      "templateKey": "TPL_M_PLUS_LITTLE_M",
      "why": "포물선 위 점 삼각형 넓이 M+m"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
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
            "term": "이차함수",
            "src": "stem",
            "quote": "함수 $y=x^2+3$"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이의"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 18,
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION",
    "templateKey": "TPL_DISTANCE_SUM_MIN",
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 방정식 > 두 점 사이의 거리",
    "tags": [
      "서답형",
      "평면좌표",
      "거리의 합의 최솟값"
    ],
    "content": "실수 $x$에 대하여 $\\sqrt{(x-1)^2+(x-4)^2}+\\sqrt{(x-5)^2+(x+2)^2}$의 최솟값을 구하시오. [5점]",
    "choices": [],
    "answer": "$2\\sqrt{13}$",
    "solution": "주어진 식은 직선 $y=x$ 위의 점 $P(x, x)$에서 두 점 $A(1, 4)$, $B(5, -2)$까지의 거리의 합 $\\overline{PA}+\\overline{PB}$와 같다.\n두 점 $A(1, 4)$와 $B(5, -2)$는 직선 $y=x$에 대하여 서로 반대편에 위치하므로 ($1<4$이고 $5>-2$),\n$\\overline{PA}+\\overline{PB}\\ge \\overline{AB}$이다.\n따라서 구하는 최솟값은 $\\overline{AB}=\\sqrt{(5-1)^2+(-2-4)^2}=\\sqrt{16+36}=2\\sqrt{13}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근호의 합을 직선 y=x 위 점과 두 정점 사이 거리의 합으로 기하학적으로 해석하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반대편 위치 확인 및 선분 AB 길이 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "임의의 $(x, y)$에서의 거리 합을 직선 $y=x$ 위 점 $(x, x)$에서의 거리 합으로 조건을 전환해 반대편 여부를 확인하도록 변형했다.",
    "primaryMethod": "식을 직선 $y=x$ 위 점 $P(x, x)$에서 $A(1, 4), B(5, -2)$까지의 거리 합으로 해석해 $\\overline{AB}$를 구한다.",
    "decisiveStep": "두 점 $A, B$가 직선 $y=x$의 반대편에 있으므로 대칭이동 없이 바로 $\\overline{AB}$가 최솟값임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "직선 y=x 위 거리의 합 최솟값 서답형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADICAL_SUM_ON_LINE",
      "templateKey": "TPL_Y_EQ_X_OPPOSITE_SIDES",
      "why": "y=x 위 점 거리 합 최솟값"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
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
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리의 합",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 19,
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT",
    "rpmPrimaryRecordId": "H1-RPM-070",
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "도형의 방정식 > 원의 접선과 위치 관계",
    "tags": [
      "서답형",
      "원의 방정식",
      "접선",
      "정수"
    ],
    "content": "원 $x^2+y^2=13$ 위의 점 $(2, 3)$에서의 접선이 원 $x^2+y^2-4x-2y+k=0$과 만나지 않도록 하는 모든 정수 $k$의 개수를 구하시오. [5점]",
    "choices": [],
    "answer": "$2$",
    "solution": "원 $x^2+y^2=13$ 위의 점 $(2, 3)$에서의 접선의 방정식은 $2x+3y-13=0$이다.\n한편 원 $x^2+y^2-4x-2y+k=0$을 표준형으로 고치면 $(x-2)^2+(y-1)^2=5-k$이다.\n원이 존재하려면 $5-k>0$, 즉 $k<5$이어야 한다.\n원 중심 $(2, 1)$에서 직선 $2x+3y-13=0$까지의 거리는 $\\dfrac{|4+3-13|}{\\sqrt{2^2+3^2}}=\\dfrac{6}{\\sqrt{13}}$이다.\n원과 직선이 만나지 않으려면 $\\dfrac{6}{\\sqrt{13}}>\\sqrt{5-k}$이어야 하므로 양변을 제곱하면\n$\\dfrac{36}{13}>5-k \\implies k>5-\\dfrac{36}{13}=\\dfrac{29}{13}$ ($\\approx 2.23$)이다.\n따라서 $\\dfrac{29}{13}<k<5$이므로 만족시키는 정수 $k$는 $3, 4$의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "한 원의 접선이 다른 원과 만나지 않을 조건(원 존재 조건 포함)을 구하는 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원 존재 부등식과 중심-직선 거리 부등식 연립만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원의 중심과 반지름을 새로 구성하고 원 존재 조건 $5-k>0$과 만나지 않을 조건을 모두 만족하는 정수 $k$를 구하도록 심화했다.",
    "primaryMethod": "접선 $2x+3y-13=0$과 원 $(x-2)^2+(y-1)^2=5-k$에 대해 $0<5-k<\\dfrac{36}{13}$을 푼다.",
    "decisiveStep": "반지름 제곱이 양수($5-k>0$)여야 원이 존재하므로 $k<5$ 상한을 반드시 함께 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "접선과 다른 원 불교점 정수 k 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_DISJOINT_CIRCLE",
      "templateKey": "TPL_CIRCLE_EXIST_AND_DISJOINT",
      "why": "접선과 다른 원 만나지 않음 정수 개수"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "개수를"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선이",
            "evidenceType": "DIRECT"
          },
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
            "quote": "원 $x^2+y^2=13$"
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
    "id": 20,
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-041",
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "방정식과 부등식 > 연립이차방정식",
    "tags": [
      "서답형",
      "연립방정식",
      "최댓값"
    ],
    "content": "연립방정식 $\\begin{cases} 2x-y=3 \\\\ x^2-xy+y^2=3 \\end{cases}$의 해를 $x=\\alpha$, $y=\\beta$라 할 때, $\\alpha+\\beta$의 최댓값을 구하시오. [6점]",
    "choices": [],
    "answer": "$3$",
    "solution": "$y=2x-3$을 둘째 식에 대입하면 $x^2-x(2x-3)+(2x-3)^2=3$이다.\n전개하여 정리하면 $x^2-2x^2+3x+4x^2-12x+9=3 \\implies 3x^2-9x+6=0$, 즉 $x^2-3x+2=(x-1)(x-2)=0$이다.\n(i) $x=1$일 때 $y=-1$이므로 $\\alpha+\\beta=1+(-1)=0$이다.\n(ii) $x=2$일 때 $y=1$이므로 $\\alpha+\\beta=2+1=3$이다.\n따라서 $\\alpha+\\beta$의 최댓값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차식과 이차식으로 이루어진 연립방정식의 해의 합의 최댓값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 소거 후 이차방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식을 $-x+y=c$에서 기울기가 $2$인 $2x-y=3$으로 바꾸어 대입 계산을 변형했다.",
    "primaryMethod": "$y=2x-3$을 $x^2-xy+y^2=3$에 대입해 얻은 $x^2-3x+2=0$의 두 해로 $\\alpha+\\beta$를 비교한다.",
    "decisiveStep": "두 해 $(1, -1)$과 $(2, 1)$을 모두 구해 $\\alpha+\\beta$의 최댓값 $3$을 선택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "일차-이차 대입 해의 합 최댓값 서답형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LIN_QUAD_SYS_MAX",
      "templateKey": "TPL_2X_MINUS_Y_SUM_MAX",
      "why": "일차-이차 연립방정식 해 합 최댓값"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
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
            "quote": "최댓값을"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해를 $x=\\alpha$, $y=\\beta$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  },
  {
    "id": 21,
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_QUADRATIC_DISCRIMINANT_INTERVAL_ROOT",
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "방정식과 부등식 > 이차방정식의 근의 분리",
    "tags": [
      "서답형",
      "이차방정식",
      "근의 분리",
      "정수"
    ],
    "content": "이차방정식 $x^2-kx+2k-3=0$의 두 근 중 오직 한 근만이 이차방정식 $x^2-5x+4=0$의 두 근 사이에 있도록 하는 모든 정수 $k$의 개수를 구하시오. [7점]",
    "choices": [],
    "answer": "무한히 많다.",
    "solution": "$x^2-5x+4=(x-1)(x-4)$이므로 주어진 두 근 사이의 구간은 $(1,4)$이다.\n$f(x)=x^2-kx+2k-3$이라 하자.\n조건을 만족하는 정수 $k$가 무한히 많음을 보이려면, 무한히 많은 정수의 한 범위가 모두 조건을 만족함을 보이면 충분하다.\n정수 $k\\ge7$일 때 판별식은 $D=k^2-8k+12=(k-2)(k-6)>0$이다.\n따라서 서로 다른 두 실근을 $\\alpha<\\beta$라 놓으면 $f(x)=(x-\\alpha)(x-\\beta)$이다.\n$f(4)=13-2k<0$이므로 $(4-\\alpha)(4-\\beta)<0$, 즉 $\\alpha<4<\\beta$이다.\n$f(1)=k-2>0$이므로 $1<\\alpha$ 또는 $\\beta<1$이다.\n그런데 $\\beta>4$이므로 $\\beta<1$은 불가능하여 $1<\\alpha<4<\\beta$이다.\n따라서 모든 정수 $k\\ge7$에서 오직 한 근 $\\alpha$만 $(1,4)$에 있다.\n이러한 정수 $k$가 무한히 많으므로 구하는 개수는 무한히 많다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 근의 사이 조건을 함숫값 부호 곱으로 판별하는 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경계 함숫값 곱과 경계값 0인 특수 경우 확인만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근·경계근 조건까지 검증해야 하는 $f(x)=x^2-kx+2k-3$으로 식을 재설계해 정수 $k$의 개수를 구하도록 심화했다.",
    "primaryMethod": "정수 k≥7에서 판별식으로 두 실근을 확보하고 f(1)>0,f(4)<0을 두 인수의 부호로 해석하여 1<α<4<β를 보인다.",
    "decisiveStep": "조건을 만족하는 무한한 정수 집합 k≥7을 직접 제시하여 전체 개수가 무한함을 결론낸다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식의 근의 분리",
      "l4": "한 근만 두 근 사이에 있을 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ONE_ROOT_BETWEEN_ROOTS",
      "templateKey": "TPL_F1_F4_NEG_BOUNDARY_CHECK",
      "why": "한 근만 두 근 사이에 있을 조건 서답형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "개수를"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-kx+2k-3=0$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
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
    "id": 22,
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "도형의 방정식 > 직선의 방정식과 거리",
    "tags": [
      "서답형",
      "직선의 방정식",
      "교점",
      "점과 직선 사이의 거리"
    ],
    "content": "두 직선 $2x-y+1=0$, $x+y-4=0$에 대하여 다음 물음에 답하시오.<br>(1) 두 직선의 교점과 점 $(3, 1)$을 지나는 직선의 방정식을 구하시오. [3점]<br>(2) 두 직선의 교점을 지나고 기울기가 $-2$인 직선을 $l$이라 할 때, 원점과 직선 $l$ 사이의 거리를 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $y=-x+4$ / (2) $\\sqrt{5}$",
    "solution": "두 직선 $2x-y+1=0$과 $x+y-4=0$을 연립하면 $3x-3=0$에서 $x=1, y=3$이므로 교점의 좌표는 $(1, 3)$이다.\n(1) 두 점 $(1, 3)$과 $(3, 1)$을 지나는 직선의 기울기는 $\\dfrac{1-3}{3-1}=-1$이므로 구하는 직선의 방정식은 $y-3=-(x-1)$, 즉 $y=-x+4$이다.\n(2) 점 $(1, 3)$을 지나고 기울기가 $-2$인 직선 $l$의 방정식은 $y-3=-2(x-1)$, 즉 $2x+y-5=0$이다.\n원점 $(0, 0)$과 직선 $l$ 사이의 거리는 $\\dfrac{|-5|}{\\sqrt{2^2+1^2}}=\\dfrac{5}{\\sqrt{5}}=\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 교점을 지나는 직선의 방정식과 원점까지의 거리를 구하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 연립, 직선 방정식 및 점-직선 거리 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선의 교점을 $(1, 3)$으로 새로 설정하고 기울기 $-2$인 직선과 원점 사이의 거리를 구하도록 변형했다.",
    "primaryMethod": "교점 $(1, 3)$을 구한 뒤 (1) 두 점 지나는 직선, (2) 기울기 $-2$ 직선과 원점 사이 거리를 계산한다.",
    "decisiveStep": "직선 $l$을 일반형 $2x+y-5=0$으로 정리한 뒤 원점과의 거리 $\\sqrt{5}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 교점과 거리",
      "l4": "교점 직선 방정식과 원점 거리 서답형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERSECT_LINE_AND_DIST",
      "templateKey": "TPL_TWO_SUBQ_LINE_ORIGIN_DIST",
      "why": "두 직선 교점 직선과 원점 거리"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리를"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 $-2$인",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선 $2x-y+1=0$, $x+y-4=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
