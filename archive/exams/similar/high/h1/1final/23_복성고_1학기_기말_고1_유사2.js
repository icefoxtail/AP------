window.examTitle = "23_복성고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2023학년도 복성고 1학년 1학기 기말고사 유사2";
window.examMeta = {
  "stem": "23_복성고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/23_복성고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-12-04"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_BASIC",
    "conceptClusterKey": "H15-SA-07-EQUATION_BASIC",
    "category": "고차방정식",
    "tags": [
      "객관식",
      "삼차방정식",
      "근과 계수의 관계"
    ],
    "content": "삼차방정식 $x^3+ax^2+bx+6=0$의 세 근이 $-1, 2, \\alpha$일 때, $a+b+\\alpha$의 값은? (단, $a, b$는 상수) [3점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "②",
    "solution": "삼차방정식의 근과 계수의 관계에 의하여 세 근의 곱은 $(-1)\\cdot 2\\cdot\\alpha=-6$이므로 $\\alpha=3$이다.\n세 근이 $-1, 2, 3$이므로\n$a=-(-1+2+3)=-4$,\n$b=(-1)\\cdot 2+2\\cdot 3+3\\cdot(-1)=-2+6-3=1$이다.\n따라서 $a+b+\\alpha=-4+1+3=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 근 중 두 근과 상수항이 주어진 삼차방정식의 미정계수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 근과 계수의 관계만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수대입 대신 세 근의 곱에서 나머지 한 근 $\\alpha$를 먼저 구한 뒤 합과 두 근씩의 곱으로 계수 $a, b$를 역산하도록 변형했다.",
    "level": "하",
    "primaryMethod": "세 근의 곱 $(-1)\\cdot 2\\cdot\\alpha=-6$으로 $\\alpha=3$을 구한 뒤 근과 계수의 관계로 $a, b$를 계산한다.",
    "decisiveStep": "상수항 $6$에서 세 근의 곱 $-6$을 이용해 $\\alpha=3$을 먼저 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 근과 계수의 관계",
      "l4": "세 근과 계수 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CUBIC_VIETA",
      "templateKey": "TPL_CUBIC_ROOTS_PRODUCT_FIRST",
      "why": "high1.json H1-RPM-039: 근과 계수의 관계로 나머지 근과 계수 동시 역산"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수"
          }
        ],
        "condition": []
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
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_BASIC",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "일차부등식",
    "tags": [
      "객관식",
      "절댓값",
      "부등식",
      "정수"
    ],
    "content": "자연수 $a$에 대하여 부등식 $|2x-2|<a$를 만족시키는 정수 $x$의 개수가 $5$가 되도록 하는 모든 자연수 $a$의 값의 합은? [3점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "부등식 $|2x-2|<a$는 $-a<2x-2<a$이므로 $1-\\dfrac{a}{2}<x<1+\\dfrac{a}{2}$이다.\n$x=1$을 중심으로 대칭인 구간이므로 정수 $x$가 $5$개 포함되려면 정수 해는 $-1, 0, 1, 2, 3$이어야 한다.\n따라서 $2<\\dfrac{a}{2}\\le 3$, 즉 $4<a\\le 6$이다.\n자연수 $a$는 $5, 6$이므로 그 합은 $5+6=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차부등식의 정수 해 개수가 주어졌을 때 미지 자연수 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 해 구간 대칭성과 경계 부등식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 부등식의 정수 개수를 세는 순방향 문항을 정수 해 개수가 $5$일 때 자연수 $a$의 범위를 역산하는 문항으로 발전시켰다.",
    "level": "중",
    "primaryMethod": "해 구간 $1-\\dfrac{a}{2}<x<1+\\dfrac{a}{2}$의 대칭성으로 $2<\\dfrac{a}{2}\\le 3$을 세운다.",
    "decisiveStep": "등호가 $\\dfrac{a}{2}=3$에 포함되고 $\\dfrac{a}{2}=2$에는 포함되지 않음을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "정수 해 개수 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_INEQ_INT_COUNT",
      "templateKey": "TPL_ABS_INEQ_PARAM_BOUND",
      "why": "high1.json H1-RPM-045: 정수 해 개수에서 자연수 매개변수 역산"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_NATURAL_NUMBER",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 $a$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|2x-2|<a$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수"
          }
        ],
        "condition": []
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
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "평면좌표",
      "거리"
    ],
    "content": "두 점 $A(-2, 3)$, $B(4, 1)$에서 같은 거리에 있는 $y$축 위의 점 $P(0, k)$에 대하여 $k$의 값은? [3점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$"
    ],
    "answer": "④",
    "solution": "점 $P(0, k)$가 두 점 $A, B$에서 같은 거리에 있으므로 $\\overline{PA}^2=\\overline{PB}^2$이다.\n$(0+2)^2+(k-3)^2=(0-4)^2+(k-1)^2$\n$4+k^2-6k+9=16+k^2-2k+1$\n$-4k=4$이므로 $k=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점에서 같은 거리에 있는 y축 위 점의 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 제곱 등식 전개 및 일차방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 점 거리 계산을 두 정점에서 같은 거리에 있는 좌표축 위 점 $P$를 구하는 방정식 문제로 전환했다.",
    "level": "하",
    "primaryMethod": "$\\overline{PA}^2=\\overline{PB}^2$ 등식을 세워 $k$에 대한 일차방정식을 푼다.",
    "decisiveStep": "$k^2$ 항이 소거되어 $-4k=4$에서 $k=-1$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "같은 거리에 있는 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_EQUIDISTANT_ON_AXIS",
      "why": "high1.json H1-RPM-053: 단순 거리에서 같은 거리 위 y축 점 찾기로 변형"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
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
            "quote": "같은 거리에 있는"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리에 있는 $y$축 위의 점",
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "기울기",
      "절편"
    ],
    "content": "점 $(3, -2)$를 지나고, $x$축의 양의 방향과 이루는 각의 크기가 $135^\\circ$인 직선의 $x$절편을 $p$, $y$절편을 $q$라 할 때, $p+q$의 값은? [3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$x$축의 양의 방향과 이루는 각의 크기가 $135^\\circ$인 직선의 기울기는 $\\tan 135^\\circ=-1$이다.\n기울기가 $-1$이고 점 $(3, -2)$를 지나는 직선의 방정식은 $y=-(x-3)-2=-x+1$이다.\n따라서 $x$절편은 $p=1$, $y$절편은 $q=1$이므로 $p+q=1+1=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x축 양의 방향 각도에서 기울기를 구해 절편 합을 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각비 기울기와 일차함수 절편 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$45^\\circ$를 둔각 $135^\\circ$로 바꾸어 음의 기울기를 판별하게 하고 $x, y$절편 합을 구하도록 확장했다.",
    "level": "하",
    "primaryMethod": "기울기 $\\tan 135^\\circ=-1$과 점 $(3, -2)$로 직선을 세워 두 절편을 구한다.",
    "decisiveStep": "$\\tan 135^\\circ=-1$을 정확히 적용해 $y=-x+1$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "기울기와 한 점·절편"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_ANGLE_135_INTERCEPTS",
      "why": "high1.json H1-RPM-059: 둔각 기울기와 절편 합 계산 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "절편",
            "src": "stem",
            "quote": "$x$절편을 $p$, $y$절편을 $q$"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는 $\\tan 135^\\circ=-1$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선"
          }
        ],
        "condition": []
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "교점",
      "기울기"
    ],
    "content": "두 직선 $x-y+1=0$, $2x+y-4=0$의 교점을 지나고 직선 $3x+2y-5=0$에 수직인 직선의 방정식이 $ax+by-4=0$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? [3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "두 직선 $x-y+1=0$과 $2x+y-4=0$을 연립하여 풀면 $3x-3=0$에서 $x=1, y=2$이므로 교점은 $(1, 2)$이다.\n직선 $3x+2y-5=0$, 즉 $y=-\\dfrac{3}{2}x+\\dfrac{5}{2}$에 수직인 직선의 기울기는 $\\dfrac{2}{3}$이다.\n점 $(1, 2)$를 지나고 기울기가 $\\dfrac{2}{3}$인 직선은 $y=\\dfrac{2}{3}(x-1)+2$, 즉 $2x-3y+4=0$이다.\n상수항을 $-4$로 맞추면 $-2x+3y-4=0$이므로 $a=-2$, $b=3$이고 $a+b=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 교점을 지나며 다른 직선에 수직인 직선 계수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 교점 계산, 수직 기울기 역수, 계수 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 점이 직접 주어지던 문항에 두 직선의 교점 구하기와 상수항 부호 맞추기($-4$)를 추가했다.",
    "level": "중하",
    "primaryMethod": "두 직선의 교점 $(1, 2)$와 수직 기울기 $\\dfrac{2}{3}$로 직선을 구한 뒤 상수항 $-4$에 맞춘다.",
    "decisiveStep": "$2x-3y+4=0$의 양변에 $-1$을 곱해 $-2x+3y-4=0$으로 계수를 비교한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "교점을 지나는 수직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_PERPENDICULAR",
      "templateKey": "TPL_INTERSECTION_PERP_LINE",
      "why": "high1.json H1-RPM-061: 교점 구하기와 일반형 계수 비교 결합"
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
            "term": "직선",
            "src": "stem",
            "quote": "수직인 직선의 방정식"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b$"
          }
        ],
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "평행이동",
      "원"
    ],
    "content": "점 $(2, -1)$을 점 $(-1, 3)$으로 옮기는 평행이동에 의하여 원 $(x-1)^2+(y+4)^2=9$가 옮겨지는 원의 중심의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [3점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "점 $(2, -1)$이 점 $(-1, 3)$으로 옮겨졌으므로 이 평행이동은 $x$축의 방향으로 $-1-2=-3$만큼, $y$축의 방향으로 $3-(-1)=4$만큼 평행이동한 것이다.\n원 $(x-1)^2+(y+4)^2=9$의 중심은 $(1, -4)$이므로 평행이동된 원의 중심은\n$(1-3, -4+4)=(-2, 0)$이다.\n따라서 $a=-2$, $b=0$이므로 $a+b=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점의 평행이동 규칙을 파악해 원의 중심에 적용하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동량 추출 및 중심 좌표 이동만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점의 이동 역산 대신 점의 평행이동을 원의 중심 이동으로 연결하여 도형의 이동 개념을 확인하도록 변형했다.",
    "level": "하",
    "primaryMethod": "평행이동 $(-3, +4)$를 구한 뒤 원의 중심 $(1, -4)$를 이동시킨다.",
    "decisiveStep": "원의 중심 $(1, -4)$에 평행이동량 $(-3, 4)$를 그대로 더한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "원의 평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRANSLATION",
      "templateKey": "TPL_CIRCLE_CENTER_TRANSLATION",
      "why": "high1.json H1-RPM-069: 점의 평행이동을 원의 중심으로 확장"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "중심",
            "src": "stem",
            "quote": "원의 중심의 좌표"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-1)^2+(y+4)^2=9$"
          }
        ],
        "condition": []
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
    "points": 4.0,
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
    "category": "일차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "정수",
      "최댓값"
    ],
    "content": "연립부등식 $\\begin{cases}2x-1<5x+8\\\\3x+a\\ge 4x+2\\end{cases}$가 해를 갖지 않도록 하는 정수 $a$의 최댓값은? [4점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "③",
    "solution": "첫 번째 부등식 $2x-1<5x+8$을 풀면 $3x>-9$이므로 $x>-3$이다.\n두 번째 부등식 $3x+a\\ge 4x+2$를 풀면 $x\\le a-2$이다.\n이 연립부등식이 해를 갖지 않으려면 $a-2\\le -3$이어야 한다.\n따라서 $a\\le -1$이므로 정수 $a$의 최댓값은 $-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식이 해를 갖지 않을 미지 상수 경계 조건을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 일차부등식의 해 비교 및 등호 포함 경계 판별만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해를 가질 조건에서 해를 갖지 않을 조건으로 반전시키고 등호 포함 경계($a-2\\le -3$)를 정확히 판별하도록 변형했다.",
    "level": "중",
    "primaryMethod": "두 해 $x>-3$과 $x\\le a-2$의 공통 부분이 없도록 $a-2\\le -3$을 세운다.",
    "decisiveStep": "$x>-3$과 $x\\le -3$은 공통 해가 없으므로 경계에 등호($\\le$)가 들어감을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해를 갖지 않는 연립부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_LINEAR_INEQ",
      "templateKey": "TPL_NO_SOLUTION_BOUNDARY",
      "why": "high1.json H1-RPM-044: 해 존재 조건을 해 비존재 경계 판별로 반전"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "정수 $a$의 최댓값"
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
            "quote": "해를 갖지 않도록"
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
    "points": 4.0,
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
    "category": "연립방정식",
    "tags": [
      "객관식",
      "연립방정식",
      "대칭식",
      "최댓값"
    ],
    "content": "연립방정식 $\\begin{cases}x+y=5\\\\x^2+y^2=17\\end{cases}$을 만족시키는 실수 $x, y$에 대하여 $x-y$의 최댓값은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$x^2+y^2=(x+y)^2-2xy$이므로 $17=25-2xy$에서 $xy=4$이다.\n따라서 $(x-y)^2=(x+y)^2-4xy=25-16=9$이므로 $x-y=\\pm 3$이다.\n실제로 $x=4, y=1$일 때 연립방정식을 만족시키고 $x-y=3$이므로 $x-y$의 최댓값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭형 연립이차방정식에서 곱셈공식 변형으로 두 수의 차의 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해형 연립이차방정식을 대칭식($x+y, x^2+y^2$) 구조로 바꾸어 $xy$와 $(x-y)^2$을 연쇄 유도하도록 변형했다.",
    "level": "중",
    "primaryMethod": "$x^2+y^2=(x+y)^2-2xy$로 $xy=4$를 구한 뒤 $(x-y)^2=(x+y)^2-4xy$를 계산한다.",
    "decisiveStep": "$xy=4$를 얻고 $(x-y)^2=9$에서 양수인 $3$을 최댓값으로 택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "대칭식 연립이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_QUADRATIC",
      "templateKey": "TPL_SYMMETRIC_SUM_DIFF",
      "why": "high1.json H1-RPM-041: 대칭식 연립이차방정식으로 구조 전환"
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
            "term": "최댓값",
            "src": "stem",
            "quote": "$x-y$의 최댓값"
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
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x, y$"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_BASIC",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "판별식",
      "정수"
    ],
    "content": "부등식 $(m+2)x^2+2(m+2)x-3<0$이 모든 실수 $x$에 대하여 항상 성립하도록 하는 정수 $m$의 개수는? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "(i) $m=-2$일 때: 주어진 부등식은 $-3<0$이므로 모든 실수 $x$에 대하여 항상 성립한다.\n(ii) $m\\ne -2$일 때: 이차부등식이 항상 성립하려면 $m+2<0$이고 판별식 $\\dfrac{D}{4}=(m+2)^2-(-3)(m+2)<0$이어야 한다.\n$(m+2)(m+5)<0$에서 $-5<m<-2$이다.\n(i), (ii)에 의하여 $-5<m\\le -2$이므로 정수 $m$은 $-4, -3, -2$로 모두 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모든 실수에 대해 항상 성립하는 음의 부등식 조건과 이차항 계수 0 경계를 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "m=-2 경계 분리와 아래로/위로 볼록 판별식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 부등식($>0$)을 음의 부등식($<0$)으로 바꾸고 정수 $m$의 개수를 세도록 변형했다.",
    "level": "중",
    "primaryMethod": "$m=-2$ 경계를 먼저 확인하고 $m+2<0$, $D/4<0$ 조건을 연립한다.",
    "decisiveStep": "부등식 조건이므로 $m=-2$일 때 $-3<0$이 참이 되어 포함됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "항상 성립하는 이차부등식",
      "l4": "최고차항 계수 0 포함 음수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_INEQ_ALWAYS",
      "templateKey": "TPL_ALWAYS_NEGATIVE_WITH_ZERO_COEFF",
      "why": "high1.json H1-RPM-048: 음수 항등 부등식과 정수 개수 결합"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_EXACT_INT_COUNT",
      "COND_REAL_COEFFICIENT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $m$의 개수"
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
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$"
          }
        ],
        "condition": []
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
    "points": 4.0,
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
    "category": "평면좌표",
    "tags": [
      "객관식",
      "평면좌표",
      "외분",
      "거리"
    ],
    "content": "좌표평면 위의 두 점 $A, B$에 대하여 선분 $AB$의 중점의 좌표가 $(1, 3)$이고, 선분 $AB$를 $2:1$로 외분하는 점의 좌표가 $(7, -3)$일 때, $\\overline{AB}$의 길이는? [4점]",
    "choices": [
      "$2\\sqrt{2}$",
      "$3\\sqrt{2}$",
      "$3\\sqrt{3}$",
      "$4\\sqrt{2}$",
      "$5\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "선분 $AB$의 중점을 $M(1, 3)$, 선분 $AB$를 $2:1$로 외분하는 점을 $Q(7, -3)$이라 하자.\n점 $Q$는 $\\overline{AQ}:\\overline{BQ}=2:1$이므로 점 $B$는 선분 $AQ$의 중점이다.\n따라서 수직선 위의 위치 비로 생각하면 $\\overline{AB}:\\overline{MQ}=1:\\dfrac{3}{2}=2:3$이다.\n$\\overline{MQ}=\\sqrt{(7-1)^2+(-3-3)^2}=\\sqrt{36+36}=6\\sqrt{2}$이므로\n$\\overline{AB}=\\dfrac{2}{3}\\overline{MQ}=\\dfrac{2}{3}\\cdot 6\\sqrt{2}=4\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 중점과 외분점 사이의 거리 비율로 선분 길이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "외분점과 중점의 위치 비 관계 및 두 점 사이의 거리 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점 대신 $2:1$ 외분점을 주어 중점 $M$과 외분점 $Q$ 사이의 거리 비 $\\frac{3}{2}$을 활용하도록 진화시켰다.",
    "level": "중",
    "primaryMethod": "중점 $M$과 $2:1$ 외분점 $Q$ 사이의 거리가 $\\dfrac{3}{2}\\overline{AB}$임을 이용한다.",
    "decisiveStep": "$B$가 $AQ$의 중점이고 $M$이 $AB$의 중점이므로 $\\overline{MQ}=\\dfrac{3}{2}\\overline{AB}$임을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "중점과 외분점의 거리 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DIVIDE",
      "templateKey": "TPL_MIDPOINT_AND_EXT_DIV_LENGTH",
      "why": "high1.json H1-RPM-054: 내분점에서 외분점 위치 비 활용으로 발전"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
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
            "quote": "$\\overline{AB}$의 길이"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "$2:1$로 외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "중점의 좌표"
          }
        ],
        "condition": []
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
    "points": 4.0,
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "삼각형",
      "기울기"
    ],
    "content": "세 직선 $2x-y-3=0$, $x+y-6=0$, $ax+2y-8=0$이 삼각형을 이루지 않도록 하는 모든 실수 $a$의 값의 곱은? [4점]",
    "choices": [
      "$-\\dfrac{20}{3}$",
      "$-6$",
      "$-\\dfrac{17}{3}$",
      "$-\\dfrac{16}{3}$",
      "$-5$"
    ],
    "answer": "④",
    "solution": "세 직선이 삼각형을 이루지 않는 경우는 두 직선이 평행하거나 세 직선이 한 점에서 만날 때이다.\n(i) 직선 $ax+2y-8=0$ (기울기 $-\\dfrac{a}{2}$)이 직선 $2x-y-3=0$ (기울기 $2$)과 평행할 때: $-\\dfrac{a}{2}=2$에서 $a=-4$이다.\n(ii) 직선 $ax+2y-8=0$이 직선 $x+y-6=0$ (기울기 $-1$)과 평행할 때: $-\\dfrac{a}{2}=-1$에서 $a=2$이다.\n(iii) 세 직선이 한 점에서 만날 때: 앞의 두 직선의 교점은 $3x-9=0$에서 $(3, 3)$이므로 $3a+6-8=0$에서 $a=\\dfrac{2}{3}$이다.\n따라서 모든 실수 $a$의 값의 곱은 $(-4)\\cdot 2\\cdot\\dfrac{2}{3}=-\\dfrac{16}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 직선이 삼각형을 이루지 않는 3가지 조건을 모두 찾아 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 평행 조건과 한 점 교차 조건의 3경우 분류만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 비교가 간단한 계수 $1$ 대신 일반형 $ax+2y-8=0$과 교점 $(3, 3)$을 두고 모든 $a$의 곱을 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "두 직선과의 평행 조건 2가지와 앞 두 직선의 교점 $(3, 3)$ 대입 조건 1가지를 모두 구한다.",
    "decisiveStep": "기울기 $-\\dfrac{a}{2}$와 교점 $(3, 3)$을 빠짐없이 대입해 3개의 $a$값을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "세 직선의 위치 관계",
      "l4": "삼각형을 이루지 않는 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_THREE_LINES",
      "templateKey": "TPL_NO_TRIANGLE_PRODUCT",
      "why": "high1.json H1-RPM-061: 일반형 계수 $2y$와 세 실수 $a$의 곱 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 곱"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형을 이루지 않도록"
          }
        ],
        "condition": []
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
    "points": 4.0,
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
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "직선",
      "거리"
    ],
    "content": "좌표평면에 $25$개의 원 $(x-1)^2+(y+2)^2=R$ $(R=1, 2, 3, \\cdots, 25)$이 있다. 이 $25$개의 원과 직선 $3x-4y+4=0$이 만나는 점의 총개수는? [4점]",
    "choices": [
      "$31$",
      "$33$",
      "$35$",
      "$37$",
      "$39$"
    ],
    "answer": "②",
    "solution": "모든 원의 중심은 $(1, -2)$이고 반지름의 길이는 $\\sqrt{R}$이다.\n중심 $(1, -2)$와 직선 $3x-4y+4=0$ 사이의 거리는\n$d=\\dfrac{|3\\cdot 1-4\\cdot(-2)+4|}{\\sqrt{3^2+(-4)^2}}=\\dfrac{15}{5}=3$이다.\n원 $(x-1)^2+(y+2)^2=R$과 직선이 만나는 점의 개수는 $\\sqrt{R}$과 $d=3$의 대소에 따라 결정된다.\n(i) $1\\le R\\le 8$일 때: $\\sqrt{R}<3$이므로 만나지 않는다. ($0$개)\n(ii) $R=9$일 때: $\\sqrt{R}=3$이므로 한 점에서 접한다. ($1$개)\n(iii) $10\\le R\\le 25$일 때: $\\sqrt{R}>3$이므로 서로 다른 두 점에서 만난다. ($16\\times 2=32$개)\n따라서 만나는 점의 총개수는 $1+32=33$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중심이 이동된 동심원 25개와 직선의 교점 총개수를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-직선 거리 $d=3$과 $\\sqrt{R}$ 비교 분류만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 중심의 동심원을 중심 $(1, -2)$로 이동시켜 점과 직선 사이의 거리 공식을 적용하도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "공통 중심 $(1, -2)$에서 직선까지 거리 $d=3$을 구해 $R<9, R=9, R>9$로 교점 수를 합산한다.",
    "decisiveStep": "$R=9$일 때 접점 $1$개, $10\\le R\\le 25$일 때 $16$개 원에서 각각 $2$개씩임을 정확히 센다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "동심원군과 직선의 교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_COUNT",
      "templateKey": "TPL_CONCENTRIC_CIRCLES_SHIFTED",
      "why": "high1.json H1-RPM-066: 중심 이동된 동심원군과 직선 교점 개수"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "원",
            "src": "stem",
            "quote": "$25$개의 원"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "사이의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x-4y+4=0$"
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
    "points": 4.0,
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
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "접선",
      "넓이"
    ],
    "content": "원 $(x-2)^2+(y+1)^2=10$ 위의 점 $P(3, 2)$에서의 접선과 $x$축 및 $y$축으로 둘러싸인 삼각형의 넓이는? [4점]",
    "choices": [
      "$\\dfrac{21}{2}$",
      "$11$",
      "$12$",
      "$13$",
      "$\\dfrac{27}{2}$"
    ],
    "answer": "⑤",
    "solution": "원 $(x-2)^2+(y+1)^2=10$ 위의 점 $P(3, 2)$에서의 접선의 방정식은\n$(3-2)(x-2)+(2+1)(y+1)=10$, 즉 $x+3y-9=0$이다.\n이 접선의 $x$절편은 $9$, $y$절편은 $3$이다.\n따라서 접선과 $x$축, $y$축으로 둘러싸인 삼각형의 넓이는 $\\dfrac{1}{2}\\times 9\\times 3=\\dfrac{27}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 원 위의 한 점에서의 접선과 좌표축이 만드는 삼각형 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 공식 적용 및 x, y절편 넓이 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심이 제4사분면 $(2, -1)$로 이동된 원 위 점 접선 공식을 정확히 적용해 좌표축 삼각형 넓이를 구하도록 구성했다.",
    "level": "하",
    "primaryMethod": "접선 $(3-2)(x-2)+(2+1)(y+1)=10$의 $x, y$절편을 구해 넓이를 계산한다.",
    "decisiveStep": "접선 방정식 $x+3y=9$에서 두 절편 $9, 3$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "원 위의 점에서의 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TPL_TANGENT_AT_POINT_AREA",
      "why": "high1.json H1-RPM-067: 중심 (2,-1) 원 위 점 접선과 좌표축 넓이"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형의 넓이"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-2)^2+(y+1)^2=10$"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "평행이동",
      "대칭이동",
      "직선"
    ],
    "content": "직선 $l: y=ax-6$을 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $7$만큼 평행이동한 후, 직선 $y=x$에 대하여 대칭이동한 직선을 $l'$이라 하자. 두 직선 $l, l'$의 교점이 $x$축 위에 있을 때, 양수 $a$의 값은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "직선 $l: y=ax-6$을 $x$축 방향으로 $-1$, $y$축 방향으로 $7$만큼 평행이동한 직선은\n$y-7=a(x+1)-6$, 즉 $y=ax+a+1$이다.\n이를 직선 $y=x$에 대하여 대칭이동한 직선 $l'$은 $x=ay+a+1$이다.\n두 직선 $l, l'$의 교점이 $x$축 위에 있으므로 $y=0$일 때 두 직선의 $x$값이 같다.\n$l$에 $y=0$을 대입하면 $x=\\dfrac{6}{a}$이고, $l'$에 $y=0$을 대입하면 $x=a+1$이다.\n따라서 $\\dfrac{6}{a}=a+1$이므로 $a^2+a-6=0$, $(a+3)(a-2)=0$이다.\n$a>0$이므로 $a=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동과 y=x 대칭이동 후 두 직선 교점의 x축 위 조건으로 기울기를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이동된 직선 식 유도 및 x절편 일치 이차방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 위치를 $y$축에서 $x$축으로 바꾸고 양수 조건으로 두 해 중 $a=2$를 선택하도록 이차방정식 분기 구조를 추가했다.",
    "level": "중",
    "primaryMethod": "이동한 직선 $l'$의 식 $x=ay+a+1$을 구한 뒤 두 직선의 $x$절편이 같음을 등식으로 놓는다.",
    "decisiveStep": "$\\dfrac{6}{a}=a+1$에서 $(a+3)(a-2)=0$을 풀고 $a>0$ 조건으로 $a=2$를 택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동과 대칭이동",
      "l4": "직선의 이동과 교점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITE_TRANSFORM",
      "templateKey": "TPL_LINE_SHIFT_REFLECT_X_INTERCEPT",
      "why": "high1.json H1-RPM-071: 교점을 x축 위로 전환하고 이차방정식 양수 해 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a$의 값"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동",
            "evidenceType": "DIRECT"
          },
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $l: y=ax-6$"
          }
        ],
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
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "직사각형",
      "피타고라스",
      "넓이"
    ],
    "content": "가로와 세로의 길이가 각각 $a, 3$인 직사각형 모양의 종이를 대각선을 따라 접었을 때, 겹쳐진 삼각형 부분의 넓이가 $\\dfrac{75}{16}$이다. 이때 $a$의 값은? (단, $a>3$) [5점]",
    "choices": [
      "$\\dfrac{7}{2}$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$"
    ],
    "answer": "②",
    "solution": "직사각형 $ABCD$에서 $\\overline{AB}=3$, $\\overline{BC}=a$라 하고 대각선 $BD$를 따라 접었을 때 겹쳐진 이등변삼각형 $EBD$의 등변의 길이를 $\\overline{EB}=\\overline{ED}=x$라 하자.\n그러면 직각삼각형 $ABE$에서 $\\overline{AE}=a-x$, $\\overline{AB}=3$, $\\overline{BE}=x$이므로 피타고라스 정리에 의하여\n$x^2=(a-x)^2+3^2=a^2-2ax+x^2+9$\n즉 $2ax=a^2+9$에서 $x=\\dfrac{a^2+9}{2a}$이다.\n겹쳐진 삼각형 $EBD$의 밑변을 $ED$로 보면 높이는 $3$이므로 넓이는\n$\\dfrac{1}{2}\\cdot x\\cdot 3=\\dfrac{3(a^2+9)}{4a}=\\dfrac{75}{16}$이다.\n양변을 정리하면 $4(a^2+9)=25a$, 즉 $4a^2-25a+36=0$이므로 $(4a-9)(a-4)=0$이다.\n$a>3$이므로 $a=4$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "가로 a, 세로 3인 직사각형을 대각선으로 접어 겹쳐진 이등변삼각형을 표현하는 종이접기 도형이 필요함",
      "constructionSpec": {
        "type": "euclidean_geometry",
        "rectangle": {
          "width": 4,
          "height": 3,
          "vertices": [
            "A",
            "B",
            "C",
            "D"
          ]
        },
        "foldDiagonal": [
          "B",
          "D"
        ],
        "overlapTriangle": [
          "E",
          "B",
          "D"
        ]
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직각삼각형 ABE의 변 길이 3, a-x, x 표시가 포함된 도형이 필요함",
      "constructionSpec": {
        "type": "euclidean_geometry",
        "labels": {
          "AB": "3",
          "AE": "a-x",
          "BE": "x",
          "ED": "x"
        }
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수를 세로 $a$에서 가로 $a$($a>3$)로 전환해 이차방정식 $(4a-9)(a-4)=0$의 두 근 중 조건에 맞는 근을 선별하도록 심화했다.",
    "level": "상",
    "primaryMethod": "겹쳐진 이등변삼각형의 등변 $x$를 피타고라스 정리로 $a$에 대해 나타낸 뒤 넓이 방정식을 푼다.",
    "decisiveStep": "$x=\\dfrac{a^2+9}{2a}$를 넓이 식에 대입해 $4a^2-25a+36=0$에서 $a>3$인 $a=4$를 고른다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동의 활용",
      "l4": "직사각형 종이접기와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FOLDING_GEOMETRY",
      "templateKey": "TPL_RECT_DIAGONAL_FOLD_WIDTH",
      "why": "high1.json H1-RPM-071: 가로 미지수 a 역산 및 이차방정식 해 선별"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 $\\dfrac{75}{16}$"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "피타고라스 정리",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형"
          }
        ],
        "condition": []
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
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "이차부등식",
      "정수"
    ],
    "content": "$x$에 대한 연립이차부등식 $\\begin{cases}x^2-8x+7\\le 0\\\\x^2-(2n+4)x+n(n+4)\\ge 0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $4$가 되도록 하는 모든 자연수 $n$의 값의 합은? [5점]",
    "choices": [
      "$6$",
      "$10$",
      "$14$",
      "$15$",
      "$21$"
    ],
    "answer": "②",
    "solution": "첫 번째 부등식 $x^2-8x+7\\le 0$은 $(x-1)(x-7)\\le 0$이므로 $1\\le x\\le 7$이다. 이 구간에는 $1, 2, 3, 4, 5, 6, 7$의 $7$개 정수가 있다.\n두 번째 부등식 $(x-n)(x-(n+4))\\ge 0$은 $x\\le n$ 또는 $x\\ge n+4$이다.\n즉 구간 $n<x<n+4$에 속하는 세 정수 $n+1, n+2, n+3$이 제외된다.\n남는 정수의 개수가 $4$개가 되려면 제외되는 세 정수 $n+1, n+2, n+3$이 모두 $1\\le x\\le 7$ 안에 포함되어야 한다.\n따라서 $1\\le n+1$이고 $n+3\\le 7$이므로 $0\\le n\\le 4$이다.\n자연수 $n$은 $1, 2, 3, 4$이므로 그 합은 $1+2+3+4=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 n이 포함된 연립이차부등식의 정수 해 개수로 자연수 n을 결정하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 제외되는 정수 개수 카운팅만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제외 구간의 폭을 $4$로 두고 $7$개 정수 중 정확히 $3$개 정수가 모두 제외되도록 자연수 $n$의 범위를 결정하게 변형했다.",
    "level": "중상",
    "primaryMethod": "두 번째 부등식이 $n+1, n+2, n+3$의 $3$개 정수를 제외함을 이용해 $[1, 7]$ 안에 모두 들어가는 $n$을 구한다.",
    "decisiveStep": "$1\\le n+1$과 $n+3\\le 7$에서 $n=1, 2, 3, 4$를 모두 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "정수 해 개수 조건 매개변수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_QUAD_INEQ",
      "templateKey": "TPL_EXCLUDED_INTERVAL_INT_COUNT",
      "why": "high1.json H1-RPM-050: 제외 정수 개수 기반 자연수 n 범위 결정"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_NATURAL_NUMBER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 $n$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "연립이차부등식",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수"
          }
        ],
        "condition": []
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
    "points": 5.0,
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
    "category": "평면좌표",
    "tags": [
      "객관식",
      "삼각형",
      "각의이등분선정리",
      "거리"
    ],
    "content": "좌표평면 위의 세 점 $A(0, a)$, $B(-1, 0)$, $C(3, 0)$을 꼭짓점으로 하는 삼각형 $ABC$가 있다. $\\angle ACB$의 이등분선이 변 $AB$를 $5:4$로 내분하는 점 $D$를 지날 때, 양수 $a$의 값은? [5점]",
    "choices": [
      "$2\\sqrt{3}$",
      "$\\sqrt{14}$",
      "$\\sqrt{15}$",
      "$4$",
      "$2\\sqrt{5}$"
    ],
    "answer": "④",
    "solution": "선분 $CD$가 $\\angle ACB$의 이등분선이므로 삼각형의 내각의 이등분선의 성질에 의하여\n$\\overline{AC}:\\overline{BC}=\\overline{AD}:\\overline{BD}=5:4$이다.\n두 점 $B(-1, 0)$, $C(3, 0)$ 사이의 거리는 $\\overline{BC}=3-(-1)=4$이므로 $\\overline{AC}=5$이다.\n따라서 $\\overline{AC}=\\sqrt{(3-0)^2+(0-a)^2}=\\sqrt{9+a^2}=5$이므로 $9+a^2=25$, $a^2=16$이다.\n$a>0$이므로 $a=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각의 이등분선 정리의 길이 비를 이용해 꼭짓점의 y좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내각의 이등분선 비례식과 거리 공식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점($1:1$) 대신 $5:4$ 내분점 조건과 $\\angle ACB$의 이등분선으로 바꾸어 각의 이등분선 정리를 바로 활용하도록 변형했다.",
    "level": "중",
    "primaryMethod": "각의 이등분선 정리에 의해 $\\overline{AC}:\\overline{BC}=5:4$임을 이용해 $\\overline{AC}=5$에서 $a$를 구한다.",
    "decisiveStep": "$\\overline{BC}=4$에서 $\\overline{AC}=5$를 바로 도출한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "각의 이등분선 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ANGLE_BISECTOR_RATIO",
      "templateKey": "TPL_BISECTOR_INTERNAL_DIV_RATIO",
      "why": "high1.json H1-RPM-054: 5:4 내분비와 각의 이등분선 정리 결합"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a$의 값"
          }
        ],
        "method": [
          {
            "term": "각의이등분선정리",
            "src": "solution",
            "quote": "내각의 이등분선의 성질",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이등분선",
            "src": "stem",
            "quote": "이등분선"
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
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "내분",
      "대칭이동",
      "넓이"
    ],
    "content": "직선 $2x+3y-18=0$이 $x$축, $y$축과 만나는 점을 각각 $A, B$라 하자. 선분 $AB$를 $1:2$로 내분하는 점을 $P$라 하고, 점 $P$를 $x$축에 대하여 대칭이동한 점을 $Q$, 직선 $y=x$에 대하여 대칭이동한 점을 $R$이라 할 때, 삼각형 $PQR$의 넓이는? [5점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "직선 $2x+3y-18=0$의 $x$절편과 $y$절편을 구하면 $A(9, 0)$, $B(0, 6)$이다.\n선분 $AB$를 $1:2$로 내분하는 점 $P$의 좌표는 $\\left(\\dfrac{1\\cdot 0+2\\cdot 9}{1+2}, \\dfrac{1\\cdot 6+2\\cdot 0}{1+2}\\right)=(6, 2)$이다.\n점 $P(6, 2)$를 $x$축에 대하여 대칭이동한 점은 $Q(6, -2)$이고,\n직선 $y=x$에 대하여 대칭이동한 점은 $R(2, 6)$이다.\n선분 $PQ$는 직선 $x=6$ 위에 있고 길이가 $2-(-2)=4$이며, 점 $R(2, 6)$에서 직선 $x=6$까지의 거리는 $6-2=4$이다.\n따라서 삼각형 $PQR$의 넓이는 $\\dfrac{1}{2}\\times 4\\times 4=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "내분점과 두 종류의 대칭이동으로 얻은 세 점의 삼각형 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절편·내분점·대칭점 좌표 계산과 밑변·높이 넓이 공식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축·$y$축 대칭이동 후 무게중심을 구하던 문항을 $x$축·$y=x$ 대칭이동 후 삼각형 $PQR$의 넓이를 구하는 문항으로 발전시켰다.",
    "level": "중",
    "primaryMethod": "내분점 $P(6, 2)$와 대칭점 $Q(6, -2), R(2, 6)$을 구해 직선 $x=6$을 밑변으로 넓이를 계산한다.",
    "decisiveStep": "$P, Q$의 $x$좌표가 모두 $6$임을 이용해 밑변 $4$, 높이 $4$로 넓이를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "내분점의 대칭이동과 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_REFLECTION_TRIANGLE",
      "templateKey": "TPL_DIV_POINT_REFLECT_AREA",
      "why": "high1.json H1-RPM-070: 무게중심 대신 y=x 대칭 및 넓이 계산으로 전환"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $PQR$의 넓이"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동",
            "evidenceType": "DIRECT"
          },
          {
            "term": "내분",
            "src": "stem",
            "quote": "$1:2$로 내분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $2x+3y-18=0$"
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
    "points": 5.0,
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
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "접선",
      "이차방정식"
    ],
    "content": "중심이 직선 $y=2x-1$ 위에 있고 $y$축에 접하는 원이 점 $(4, 3)$을 지날 때, 이 조건을 만족시키는 두 원의 반지름의 길이의 합은? [5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "원의 중심이 직선 $y=2x-1$ 위에 있으므로 중심을 $(a, 2a-1)$이라 하자.\n이 원이 $y$축에 접하므로 반지름의 길이는 $|a|$이고, 원의 방정식은\n$(x-a)^2+(y-2a+1)^2=a^2$이다.\n이 원이 점 $(4, 3)$을 지나므로 대입하면\n$(4-a)^2+(3-2a+1)^2=a^2$, 즉 $(4-a)^2+(4-2a)^2=a^2$이다.\n전개하여 정리하면 $(16-8a+a^2)+(16-16a+4a^2)=a^2$이므로\n$4a^2-24a+32=0$, $a^2-6a+8=0$에서 $(a-2)(a-4)=0$이다.\n따라서 $a=2$ 또는 $a=4$이고 두 원의 반지름의 길이는 각각 $2, 4$이므로 그 합은 $2+4=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선 위 중심과 y축 접선 조건을 갖는 원이 한 점을 지날 때 반지름 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 설정과 점 대입 이차방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=1$ 접선과 중심 $y$좌표 합을 $y$축 접선($r=|a|$)과 두 원의 반지름 합으로 전환해 이차방정식 풀이를 요구했다.",
    "level": "중상",
    "primaryMethod": "중심을 $(a, 2a-1)$, 반지름을 $|a|$로 두고 점 $(4, 3)$을 대입해 $a$에 대한 이차방정식을 푼다.",
    "decisiveStep": "$y$축에 접할 때 반지름이 $|a|$임을 이용해 $(4-a)^2+(4-2a)^2=a^2$을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "직선 위 중심과 축에 접하는 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT_AXIS",
      "templateKey": "TPL_CENTER_ON_LINE_Y_AXIS_TANGENT",
      "why": "high1.json H1-RPM-065: y축 접선 반지름 합으로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이의 합"
          }
        ],
        "method": [
          {
            "term": "원",
            "src": "stem",
            "quote": "$y$축에 접하는 원",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x-1$"
          }
        ],
        "condition": []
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
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "정삼각형",
      "최댓값"
    ],
    "content": "좌표평면 위의 두 점 $A(-3, -1)$, $B(3, 7)$에 대하여 $\\angle APB=30^\\circ$를 만족시키는 점 $P$가 있다. 서로 다른 세 점 $A, B, P$를 지나는 원의 중심을 $C$라 할 때, 선분 $OC$의 길이의 최댓값은? (단, $O$는 원점이다.) [5점]",
    "choices": [
      "$7+\\sqrt{3}$",
      "$8+\\sqrt{3}$",
      "$9+\\sqrt{3}$",
      "$10+\\sqrt{3}$",
      "$11+\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "원주각 $\\angle APB=30^\\circ$에 대한 중심각의 크기는 $\\angle ACB=60^\\circ$이다.\n$\\overline{CA}=\\overline{CB}$이므로 삼각형 $CAB$는 정삼각형이다.\n선분 $AB$의 길이는 $\\overline{AB}=\\sqrt{(3-(-3))^2+(7-(-1))^2}=\\sqrt{36+64}=10$이므로 정삼각형 $CAB$의 한 변의 길이가 $10$이다.\n선분 $AB$의 중점을 $M$이라 하면 $M(0, 3)$이고 $\\overline{CM}=5\\sqrt{3}$이며 $\\overline{CM}\\perp\\overline{AB}$이다.\n직선 $AB$의 기울기가 $\\dfrac{7-(-1)}{3-(-3)}=\\dfrac{4}{3}$이므로 직선 $CM$의 기울기는 $-\\dfrac{3}{4}$이다.\n따라서 점 $C$의 좌표는 $M(0, 3)$에서 단위벡터 $\\pm\\left(-\\dfrac{4}{5}, \\dfrac{3}{5}\\right)$ 방향으로 $5\\sqrt{3}$만큼 떨어진 $(\\mp 4\\sqrt{3}, 3\\pm 3\\sqrt{3})$이다.\n최댓값은 $C(-4\\sqrt{3}, 3+3\\sqrt{3})$일 때이므로\n$\\overline{OC}=\\sqrt{(-4\\sqrt{3})^2+(3+3\\sqrt{3})^2}=\\sqrt{48+9+18\\sqrt{3}+27}=\\sqrt{84+18\\sqrt{3}}=\\sqrt{(9+\\sqrt{3})^2}=9+\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 점 A, B와 원주각 30도를 만족하는 원 및 중심 C, 원점 O와의 거리를 나타내는 기하 도형이 필요함",
      "constructionSpec": {
        "type": "coordinate_geometry",
        "points": {
          "O": [
            0,
            0
          ],
          "A": [
            -3,
            -1
          ],
          "B": [
            3,
            7
          ],
          "M": [
            0,
            3
          ],
          "C": [
            -6.928,
            8.196
          ]
        },
        "circle": {
          "center": [
            -6.928,
            8.196
          ],
          "radius": 10
        },
        "segments": [
          [
            "A",
            "B"
          ],
          [
            "C",
            "A"
          ],
          [
            "C",
            "B"
          ],
          [
            "O",
            "C"
          ]
        ]
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "정삼각형 CAB의 높이 CM과 수직 벡터 방향이 표시된 보조선이 필요함",
      "constructionSpec": {
        "type": "coordinate_geometry",
        "auxiliarySegments": [
          [
            "C",
            "M"
          ],
          [
            "O",
            "M"
          ]
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각을 $45^\\circ$에서 $30^\\circ$로 바꾸어 외접원 중심이 정삼각형의 꼭짓점이 되게 하고 이중근호 $\\sqrt{84+18\\sqrt{3}}=9+\\sqrt{3}$을 정리하도록 고난도 변형했다.",
    "level": "상",
    "primaryMethod": "원주각 $30^\\circ$에서 중심각 $60^\\circ$, 정삼각형 $CAB$를 도출하고 중점 $M$에서의 수선 벡터로 $C$의 좌표를 구한다.",
    "decisiveStep": "$\\overline{OC}^2=84+18\\sqrt{3}=(9+\\sqrt{3})^2$임을 발견해 이중근호를 정리한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식 활용",
      "l4": "원주각 30도와 외접원 중심 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_INSCRIBED_ANGLE",
      "templateKey": "TPL_30DEG_EQUILATERAL_CENTER_DIST",
      "why": "high1.json H1-RPM-064: 45도에서 30도 정삼각형 조건으로 고난도 진화"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "길이의 최댓값"
          }
        ],
        "method": [
          {
            "term": "정삼각형",
            "src": "solution",
            "quote": "정삼각형",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원점",
            "src": "stem",
            "quote": "원점"
          }
        ],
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
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "연립방정식",
    "tags": [
      "서술형",
      "연립방정식",
      "직사각형",
      "대각선"
    ],
    "content": "둘레의 길이가 $28\\text{cm}$이고 넓이가 $48\\text{cm}^2$인 직사각형의 대각선의 길이와 이웃하는 두 변의 길이를 연립이차방정식을 세워 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "두 변: 6cm, 8cm, 대각선: 10cm",
    "solution": "직사각형의 이웃하는 두 변의 길이를 각각 $x\\text{cm}, y\\text{cm}$ ($0<x\\le y$)라 하면\n둘레의 길이가 $28\\text{cm}$이므로 $2(x+y)=28$, 즉 $x+y=14$이고,\n넓이가 $48\\text{cm}^2$이므로 $xy=48$이다.\n따라서 $x, y$는 이차방정식 $t^2-14t+48=0$의 두 근이다.\n$(t-6)(t-8)=0$에서 $t=6$ 또는 $t=8$이므로 이웃하는 두 변의 길이는 $6\\text{cm}, 8\\text{cm}$이다.\n또한 대각선의 길이는 피타고라스 정리에 의하여 $\\sqrt{6^2+8^2}=\\sqrt{100}=10\\text{cm}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "둘레와 넓이가 주어진 직사각형의 변과 대각선을 연립이차방정식으로 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 작성, 인수분해, 피타고라스 정리만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레·대각선 조건을 둘레·넓이 조건으로 전환하고 두 변의 길이와 함께 대각선 길이까지 구하도록 서술형 단계를 재구성했다.",
    "level": "중",
    "primaryMethod": "$x+y=14, xy=48$을 이차방정식 $t^2-14t+48=0$으로 풀어 두 변을 구한 뒤 대각선을 계산한다.",
    "decisiveStep": "합과 곱에서 이차방정식 $t^2-14t+48=0$을 세워 $6, 8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식의 활용",
      "l4": "직사각형의 둘레·넓이와 대각선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_WORD",
      "templateKey": "TPL_RECT_PERIM_AREA_DIAG",
      "why": "high1.json H1-RPM-041: 둘레·넓이 연립이차방정식 서술형"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "대각선",
            "src": "stem",
            "quote": "대각선의 길이"
          }
        ],
        "method": [
          {
            "term": "연립이차방정식",
            "src": "stem",
            "quote": "연립이차방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형"
          },
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 $48\\text{cm}^2$"
          }
        ],
        "condition": []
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
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "원",
      "직선",
      "자연수"
    ],
    "content": "직선 $y=mx$가 원 $(x-4)^2+y^2=15$와는 서로 다른 두 점에서 만나고, 원 $x^2+(y-k)^2=4$와는 만나지 않도록 하는 양의 정수 $m$의 개수가 $2$가 되도록 하는 모든 자연수 $k$의 값의 합을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "11",
    "solution": "직선 $mx-y=0$이 원 $(x-4)^2+y^2=15$와 서로 다른 두 점에서 만나려면 중심 $(4, 0)$과 직선 사이의 거리가 반지름 $\\sqrt{15}$보다 작아야 한다.\n$\\dfrac{|4m|}{\\sqrt{m^2+1}}<\\sqrt{15}$에서 양변을 제곱하면 $16m^2<15(m^2+1)$, 즉 $m^2<15$이다.\n따라서 가능한 양의 정수 $m$은 $1, 2, 3$이다.\n한편 직선 $mx-y=0$이 원 $x^2+(y-k)^2=4$와 만나지 않으려면 중심 $(0, k)$와 직선 사이의 거리가 반지름 $2$보다 커야 한다.\n$\\dfrac{|-k|}{\\sqrt{m^2+1}}>2$에서 $k>2\\sqrt{m^2+1}$이다.\n후보 $m\\in\\{1, 2, 3\\}$ 중 이 부등식을 만족시키는 $m$이 정확히 $2$개이려면 $m=1, 2$일 때는 성립하고 $m=3$일 때는 성립하지 않아야 한다.\n즉 $2\\sqrt{2^2+1}<k\\le 2\\sqrt{3^2+1}$, $2\\sqrt{5}<k\\le 2\\sqrt{10}$이다.\n$2\\sqrt{5}=\\sqrt{20}\\approx 4.47$, $2\\sqrt{10}=\\sqrt{40}\\approx 6.32$이므로 만족시키는 자연수 $k$는 $5, 6$이다.\n그러므로 모든 자연수 $k$의 값의 합은 $5+6=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 두 원의 서로 다른 위치 관계(교차 및 분리)를 만족하는 자연수 개수를 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 중심-직선 거리 부등식과 제곱근 범위 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원 모두 만나지 않던 조건을 첫째 원과는 두 점에서 만나고($d_1<r_1$) 둘째 원과는 만나지 않는($d_2>r_2$) 복합 위치 관계로 발전시켰다.",
    "level": "최상",
    "primaryMethod": "첫째 원과의 교차 조건에서 $m\\in\\{1, 2, 3\\}$을 구한 뒤 둘째 원 비접촉 조건을 만족하는 $m$이 2개가 되도록 $k$ 범위를 좁힌다.",
    "decisiveStep": "$2\\sqrt{5}<k\\le 2\\sqrt{10}$에서 $\\sqrt{20}<k\\le\\sqrt{40}$을 만족하는 자연수 $k=5, 6$을 정확히 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "두 원에 대한 복합 위치 관계 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_POSITION",
      "templateKey": "TPL_INTERSECT_AND_DISJOINT_NATURAL_K",
      "why": "high1.json H1-RPM-066: 교차+비접촉 복합 위치 관계와 자연수 k 결정"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_NATURAL_NUMBER",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 $k$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "사이의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-4)^2+y^2=15$"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=mx$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
