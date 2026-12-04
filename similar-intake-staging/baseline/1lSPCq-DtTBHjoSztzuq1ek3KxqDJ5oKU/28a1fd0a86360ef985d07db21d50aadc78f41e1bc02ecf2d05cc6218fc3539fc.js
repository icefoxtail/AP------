/* 2024학년도 매산고 고1 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "24_매산고_1학기_기말_고1_유사2";
window.examDisplayTitle = "24_매산고_1학기_기말_고1_유사2";
window.examMeta = {
  stem: "24_매산고_1학기_기말_고1_유사2",
  sourceArchiveFile: "original/high/h1/1final/24_매산고_1학기_기말_고1_기출.js",
  examFolder: "1final",
  grade: "고1",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 20,
  totalScore: 100,
  generatedAt: "2026-12-04"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.6,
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
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "절댓값"
    ],
    "content": "연립부등식 $\\begin{cases} |x-1| \\le 3 \\\\ 2x+1 \\gt 3 \\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [3.6점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "첫 번째 부등식 $|x-1|\\le 3$에서 $-3\\le x-1\\le 3$이므로 $-2\\le x\\le 4$이다.\n두 번째 부등식 $2x+1>3$에서 $2x>2$이므로 $x>1$이다.\n두 해의 공통부분은 $1<x\\le 4$이므로 이를 만족시키는 정수 $x$는 $2, 3, 4$이다.\n따라서 구하는 모든 정수 $x$의 합은 $2+3+4=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차부등식과 일차부등식의 연립해에서 정수 해의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 구간 변환과 공통 범위 내 정수 합산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 일차 연립부등식 개수 세기에서 절댓값 부등식을 결합하고 정수 해의 합을 묻는 구조로 변형했다.",
    "level": "하",
    "primaryMethod": "절댓값 부등식 $|x-1|\\le 3$과 일차부등식 $2x+1>3$의 공통 구간 $1<x\\le 4$의 정수를 합산한다.",
    "decisiveStep": "공통 범위 $1<x\\le 4$에서 $x=1$을 제외하고 $2, 3, 4$를 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-046: 절댓값 일차부등식을 결합하고 정수 개수를 합으로 전환"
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
            "quote": "모든 정수 $x$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "두 해의 공통부분은 $1<x\\le 4$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|x-1| \\le 3"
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
    "points": 3.7,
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
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "계수비교"
    ],
    "content": "이차부등식 $-x^2+ax+b \\gt 0$의 해가 $-1 \\lt x \\lt 4$일 때, 상수 $a, b$에 대하여 $ab$의 값은? [3.7점]",
    "choices": [
      "$-12$",
      "$7$",
      "$12$",
      "$10$",
      "$15$"
    ],
    "answer": "③",
    "solution": "이차부등식 $-x^2+ax+b>0$의 양변에 $-1$을 곱하면 $x^2-ax-b<0$이다.\n이 부등식의 해가 $-1<x<4$이므로 $x^2-ax-b=(x+1)(x-4)=x^2-3x-4$이다.\n계수를 비교하면 $-a=-3$, $-b=-4$이므로 $a=3, b=4$이다.\n따라서 $ab=3\\times 4=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 계수가 음수인 이차부등식의 해가 주어졌을 때 계수 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 변환 후 해 구간 인수 전개 및 계수비교만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수를 음수로 바꾸어 부호 변환을 유도하고 계수의 합 대신 곱을 묻도록 변형했다.",
    "level": "하",
    "primaryMethod": "최고차항 계수가 음수인 이차부등식의 부호를 바꾼 뒤 $(x+1)(x-4)$와 계수 비교해 $ab$를 구한다.",
    "decisiveStep": "$-x^2+ax+b>0 \\iff x^2-ax-b<0$으로 부호를 반전해 $a=3, b=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-047: 최고차항 계수 음수 및 부등호 방향 반전, 목표를 곱 ab로 변형"
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값"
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
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $-x^2+ax+b \\gt 0$"
          }
        ],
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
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
    "content": "좌표평면 위의 두 점 $A(1, -2)$, $B(a, 4)$ 사이의 거리가 $3\\sqrt{5}$일 때, 양수 $a$의 값은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "두 점 사이의 거리 공식에 의하여 $\\overline{AB}=\\sqrt{(a-1)^2+(4-(-2))^2}=3\\sqrt{5}$이다.\n양변을 제곱하면 $(a-1)^2+36=45$이므로 $(a-1)^2=9$이다.\n따라서 $a-1=\\pm 3$에서 $a=4$ 또는 $a=-2$이다.\n$a$는 양수이므로 $a=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리가 주어졌을 때 양수 좌표를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식 양변 제곱과 이차방정식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 구하기 순방향 문항을 거리가 주어지고 미지 좌표 $a$를 역산하는 구조로 바꾸었다.",
    "level": "하",
    "primaryMethod": "두 점 사이의 거리 공식 $(a-1)^2+6^2=(3\\sqrt{5})^2$을 풀어 양수 $a$를 구한다.",
    "decisiveStep": "$(a-1)^2=9$에서 $a=4, -2$ 중 양수 조건으로 $a=4$를 택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-053: 거리 직접 계산을 거리가 주어졌을 때 미지 좌표 역산으로 전환"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리가 $3\\sqrt{5}$"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "두 점 사이의 거리 공식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "양수 $a$"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "내분",
      "외분"
    ],
    "content": "수직선 위의 두 점 $A(-1)$, $B(5)$에 대하여 선분 $AB$를 $1:2$로 내분하는 점을 $P(a)$, $1:2$로 외분하는 점을 $Q(b)$라 할 때, 상수 $a, b$에 대하여 $a+b$의 값은? [3.9점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "선분 $AB$를 $1:2$로 내분하는 점 $P(a)$의 좌표는 $a=\\dfrac{1\\cdot 5+2\\cdot (-1)}{1+2}=\\dfrac{3}{3}=1$이다.\n선분 $AB$를 $1:2$로 외분하는 점 $Q(b)$의 좌표는 $b=\\dfrac{1\\cdot 5-2\\cdot (-1)}{1-2}=\\dfrac{7}{-1}=-7$이다.\n따라서 $a+b=1+(-7)=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 위 두 점의 1:2 내분점과 외분점 좌표의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내분점과 외분점 공식 대입 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분점 분모가 음수가 되는 $1:2$ 비율을 적용해 부호 실수를 점검하도록 변형했다.",
    "level": "중",
    "primaryMethod": "$m<n$($1:2$)인 내분점과 외분점 공식을 적용해 $a=1, b=-7$을 구하고 더한다.",
    "decisiveStep": "외분비 $1:2$의 분모가 $1-2=-1$로 음수가 됨에 유의해 $b=-7$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "외분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_EXTERNAL",
      "why": "high1.json H1-RPM-056: 2:1, 3:1 비율을 m<n인 1:2 비율로 바꾸어 음수 외분점을 유도"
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
            "quote": "$a+b$의 값"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "solution",
            "quote": "외분하는 점 $Q(b)$의 좌표"
          }
        ],
        "given": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "내분하는 점을 $P(a)$"
          }
        ],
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
      "직선",
      "절편"
    ],
    "content": "두 점 $(2, 1)$, $(-4, 5)$를 지나는 직선에 수직이고 점 $(4, 3)$을 지나는 직선의 $x$절편은? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "두 점 $(2, 1)$, $(-4, 5)$를 지나는 직선의 기울기는 $\\dfrac{5-1}{-4-2}=\\dfrac{4}{-6}=-\\dfrac{2}{3}$이다.\n이 직선에 수직인 직선의 기울기를 $m$이라 하면 $-\\dfrac{2}{3}m=-1$이므로 $m=\\dfrac{3}{2}$이다.\n기울기가 $\\dfrac{3}{2}$이고 점 $(4, 3)$을 지나는 직선의 방정식은 $y-3=\\dfrac{3}{2}(x-4)$, 즉 $y=\\dfrac{3}{2}x-3$이다.\n$y=0$을 대입하면 $\\dfrac{3}{2}x-3=0$에서 $x=2$이므로 $x$절편은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점을 지나는 직선에 수직이고 한 점을 지나는 직선의 x절편을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 계산, 수직 기울기 역수 부호 반전, x절편 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 점 직선의 $y$절편에서 수직 조건을 한 번 더 거치고 $x$절편을 묻는 구조로 발전시켰다.",
    "level": "중",
    "primaryMethod": "두 점으로 기울기 $-\\frac{2}{3}$을 구한 뒤 수직 기울기 $\\frac{3}{2}$과 점 $(4, 3)$으로 직선을 세워 $x$절편을 구한다.",
    "decisiveStep": "수직 조건으로 기울기 $\\frac{3}{2}$을 구하고 $y=0$을 대입해 $x$절편을 찾는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "high1.json H1-RPM-062: 두 점 직선의 y절편 구하기를 수직 직선의 x절편 구하기로 확장"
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
            "quote": "$x$절편"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "수직인 직선의 기울기"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 점 $(2, 1)$, $(-4, 5)$를 지나는 직선"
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
    "points": 4.1,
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
      "평행",
      "직선"
    ],
    "content": "직선 $(a+1)x+2y-3=0$이 직선 $2x-3y+1=0$과 수직이고, 직선 $4x+(b-2)y+5=0$과 평행할 때, 상수 $a, b$에 대하여 $a+b$의 값은? [4.1점]",
    "choices": [
      "$\\dfrac{16}{3}$",
      "$6$",
      "$\\dfrac{22}{3}$",
      "$\\dfrac{20}{3}$",
      "$8$"
    ],
    "answer": "④",
    "solution": "직선 $(a+1)x+2y-3=0$이 $2x-3y+1=0$과 수직이므로 $2(a+1)+2\\times (-3)=0$이다.\n$2a+2-6=0$에서 $a=2$이다.\n따라서 직선은 $3x+2y-3=0$이고, 이 직선이 $4x+(b-2)y+5=0$과 평행하므로 $\\dfrac{3}{4}=\\dfrac{2}{b-2}\\ne\\dfrac{-3}{5}$이다.\n$3(b-2)=8$에서 $3b=14$, 즉 $b=\\dfrac{14}{3}$이다.\n따라서 $a+b=2+\\dfrac{14}{3}=\\dfrac{20}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 직선의 수직 조건과 평행 조건으로 두 미정계수의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 내적 조건과 평행 비례식 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 직선 계수를 2, 3, 4 조합으로 새로 구성하고 두 상수의 합 $a+b$를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "수직 조건 $a_1a_2+b_1b_2=0$으로 $a=2$를 먼저 구한 뒤 평행 비례식 $\\frac{3}{4}=\\frac{2}{b-2}$로 $b$를 구한다.",
    "decisiveStep": "$a=2$를 대입한 뒤 평행 조건에서 $b=\\frac{14}{3}$을 구해 $a+b=\\frac{20}{3}$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "평행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PARALLEL_PARAMETER",
      "why": "high1.json H1-RPM-061: 계수 2, 3, 4로 재설계하고 목표를 ab에서 a+b로 전환"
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
            "quote": "$a+b$의 값"
          }
        ],
        "method": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행할 때"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $(a+1)x+2y-3=0$"
          }
        ],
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원의방정식",
      "현"
    ],
    "content": "좌표평면 위의 두 점 $A(7, 2)$, $B(-1, -4)$에 대하여 선분 $AB$를 지름으로 하는 원이 $y$축과 만나는 두 점 사이의 거리는? [4.3점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "선분 $AB$의 중점이 원의 중심이므로 중심의 좌표는 $\\left(\\dfrac{7+(-1)}{2},\\ \\dfrac{2+(-4)}{2}\\right)=(3, -1)$이다.\n반지름의 길이는 $r=\\sqrt{(7-3)^2+(2-(-1))^2}=\\sqrt{16+9}=5$이다.\n따라서 원의 방정식은 $(x-3)^2+(y+1)^2=25$이다.\n$y$축과의 교점은 $x=0$을 대입하여 $(0-3)^2+(y+1)^2=25 \\implies (y+1)^2=16$에서 $y+1=\\pm 4$, 즉 $y=3$ 또는 $y=-5$이다.\n따라서 두 점 사이의 거리는 $3-(-5)=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지름의 양 끝점이 주어진 원이 y축과 만나는 현의 길이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점·반지름으로 원 방정식 작성 후 x=0 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름 양 끝점을 새로 설정하고 $x$축 대신 $y$축과의 교점 사이 거리를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "지름의 양 끝점으로 중심 $(3, -1)$과 반지름 $5$를 구한 뒤 $x=0$을 대입해 $y$축 교점 거리를 구한다.",
    "decisiveStep": "$(y+1)^2=16$에서 두 교점 $y=3, -5$를 구해 차 $8$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_CHORD_LENGTH",
      "why": "high1.json H1-RPM-069: x축 교점 거리를 y축 교점 거리로 축 전환"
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
            "quote": "두 점 사이의 거리"
          }
        ],
        "method": [
          {
            "term": "원의방정식",
            "src": "solution",
            "quote": "원의 방정식은 $(x-3)^2+(y+1)^2=25$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "지름",
            "src": "stem",
            "quote": "선분 $AB$를 지름으로 하는 원"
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
    "points": 4.4,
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
      "최솟값"
    ],
    "content": "두 점 $A(1, 4)$, $B(5, -2)$와 $y$축 위의 점 $P$에 대하여 $\\overline{AP}^2+\\overline{BP}^2$의 최솟값은? [4.4점]",
    "choices": [
      "$44$",
      "$40$",
      "$42$",
      "$46$",
      "$48$"
    ],
    "answer": "①",
    "solution": "점 $P$가 $y$축 위에 있으므로 $P(0, y)$라 하자.\n$\\overline{AP}^2+\\overline{BP}^2=(0-1)^2+(y-4)^2+(0-5)^2+(y+2)^2$\n$=1+(y^2-8y+16)+25+(y^2+4y+4)$\n$=2y^2-4y+46=2(y-1)^2+44$\n따라서 $y=1$일 때 최솟값은 $44$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축 위 동점 P에 대한 두 점까지 거리의 제곱합 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 대입 후 이차식 완전제곱 변형만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동점의 위치를 $x$축에서 $y$축으로 바꾸어 $y$좌표 변수에 대한 최솟값을 구하게 했다.",
    "level": "중",
    "primaryMethod": "동점을 $P(0, y)$로 놓고 $\\overline{AP}^2+\\overline{BP}^2$을 $y$에 대한 이차식으로 정리해 꼭짓점 값을 구한다.",
    "decisiveStep": "$2y^2-4y+46=2(y-1)^2+44$로 완전제곱식 변형을 수행한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "도형의 변 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-054: x축 위 동점을 y축 위 동점 P(0, y)로 축 전환"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$\\overline{AP}^2+\\overline{BP}^2$의 최솟값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "2(y-1)^2+44",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\overline{AP}^2+\\overline{BP}^2"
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
    "points": 4.5,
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
      "접선",
      "근과계수의관계"
    ],
    "content": "좌표평면 위의 점 $P(3, 1)$에서 원 $x^2+y^2=2$에 그은 두 접선의 기울기의 곱은? [4.5점]",
    "choices": [
      "$-\\dfrac{1}{7}$",
      "$-\\dfrac{1}{5}$",
      "$-\\dfrac{1}{6}$",
      "$\\dfrac{1}{7}$",
      "$\\dfrac{1}{6}$"
    ],
    "answer": "①",
    "solution": "점 $P(3, 1)$을 지나고 기울기가 $m$인 접선의 방정식은 $y-1=m(x-3)$, 즉 $mx-y+1-3m=0$이다.\n원의 중심 $(0, 0)$에서 이 직선까지의 거리가 반지름 $\\sqrt{2}$와 같아야 하므로\n$\\dfrac{|1-3m|}{\\sqrt{m^2+1}}=\\sqrt{2}$\n양변을 제곱하여 정리하면 $(3m-1)^2=2(m^2+1)$, 즉 $9m^2-6m+1=2m^2+2$이므로\n$7m^2-6m-1=0$이다.\n이 이차방정식의 판별식 $\\dfrac{D}{4}=9+7=16>0$이므로 서로 다른 두 기울기 $m_1, m_2$가 존재하고, 근과 계수의 관계에 의하여 두 접선의 기울기의 곱은 $-\\dfrac{1}{7}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 밖의 점 P(3, 1)에서 원 x^2+y^2=2에 그은 두 접선의 기울기 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-접선 거리=반지름 식을 m에 대한 이차방정식으로 정리하고 근과 계수의 관계를 적용하는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 제곱이 $2$인 원과 점 $(3, 1)$을 두어 두 기울기의 부호가 서로 반대인 음수 곱을 도출하게 했다.",
    "level": "중",
    "primaryMethod": "기울기를 $m$으로 두고 중심에서 직선까지의 거리가 $\\sqrt{2}$임을 이용해 $m$의 이차방정식을 세운 뒤 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$7m^2-6m-1=0$에서 상수항 부호가 음수이므로 두 기울기 곱이 $-\\frac{1}{7}$임을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "기울기가 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENT_GIVEN_SLOPE",
      "why": "high1.json H1-RPM-071: 그림 없이 좌표 조건으로 완결하고 두 접선 기울기 곱이 음수가 되도록 반지름 2로 설정"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "두 접선의 기울기의 곱"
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
            "term": "접선",
            "src": "stem",
            "quote": "두 접선"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=9+7=16>0$"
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
    "points": 4.6,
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
      "대칭이동",
      "판별식"
    ],
    "content": "포물선 $y=x^2-ax+4$를 $y$축에 대하여 대칭이동한 포물선이 직선 $y=-x$와 적어도 한 점에서 만나도록 하는 양수 $a$의 최솟값은? [4.6점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "포물선 $y=x^2-ax+4$를 $y$축에 대하여 대칭이동하면 $x$ 대신 $-x$를 대입하므로\n$y=(-x)^2-a(-x)+4=x^2+ax+4$이다.\n이 포물선이 직선 $y=-x$와 적어도 한 점에서 만나려면 연립방정식 $x^2+ax+4=-x$, 즉 $x^2+(a+1)x+4=0$이 실근을 가져야 한다.\n따라서 판별식 $D=(a+1)^2-16\\ge 0$이어야 하므로 $a+1\\le -4$ 또는 $a+1\\ge 4$이다.\n$a$는 양수이므로 $a\\ge 3$이고, 최솟값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선을 y축 대칭이동한 뒤 직선 y=-x와 만날 양수 계수의 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y축 대칭 치환과 연립 이차방정식 판별식 D>=0 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축을 $x$축에서 $y$축으로, 직선을 $y=x$에서 $y=-x$로 바꾸어 부호 변환을 점검하게 했다.",
    "level": "중",
    "primaryMethod": "$y$축 대칭이동($x\\to -x$) 후 $y=-x$와 연립한 이차방정식의 판별식 $D\\ge 0$을 푼다.",
    "decisiveStep": "$(a+1)^2\\ge 16$과 $a>0$에서 $a\\ge 3$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "x축·y축·원점 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
      "templateKey": "TT_POINT_REFLECTION_BASIC",
      "why": "high1.json H1-RPM-076: x축 대칭과 y=x 만남을 y축 대칭과 y=-x 만남으로 구조 전환"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "양수 $a$의 최솟값"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "$y$축에 대하여 대칭이동"
          }
        ],
        "given": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(a+1)^2-16\\ge 0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "실근을 가져야 한다"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "내분",
      "근과계수의관계"
    ],
    "content": "곡선 $y=x^2-3x$와 직선 $y=x+k$ ($k \\gt 0$)이 서로 다른 두 점 $P, Q$에서 만난다. 선분 $PQ$를 $1:3$으로 내분하는 점이 $y$축 위에 있을 때, 상수 $k$의 값은? (단, 점 $P$의 $x$좌표는 점 $Q$의 $x$좌표보다 작다.) [4.7점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "두 교점 $P, Q$의 $x$좌표를 각각 $\\alpha, \\beta$ ($\\alpha<\\beta$)라 하면 $\\alpha, \\beta$는 이차방정식 $x^2-3x=x+k$, 즉 $x^2-4x-k=0$의 두 근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=-k$이다.\n선분 $PQ$를 $1:3$으로 내분하는 점의 $x$좌표가 $0$이므로 $\\dfrac{1\\cdot\\beta+3\\cdot\\alpha}{1+3}=0$, 즉 $\\beta=-3\\alpha$이다.\n이를 $\\alpha+\\beta=4$에 대입하면 $-2\\alpha=4$에서 $\\alpha=-2$, $\\beta=6$이다.\n따라서 $k=-\\alpha\\beta=-(-2)\\times 6=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 두 교점을 잇는 선분의 1:3 내분점이 y축 위에 있을 때 상수 k를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립 이차방정식 근과 계수의 관계 및 내분점 x좌표=0 조건만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립식 $x^2-4x-k=0$과 $1:3$ 내분 조건을 결합해 정수 해 $\\alpha=-2, \\beta=6$을 구하도록 구성했다.",
    "level": "중",
    "primaryMethod": "두 교점의 $x$좌표 $\\alpha, \\beta$에 대해 내분점 $x$좌표 식 $\\frac{3\\alpha+\\beta}{4}=0$과 $\\alpha+\\beta=4$를 연립한다.",
    "decisiveStep": "$\\beta=-3\\alpha$를 합에 대입해 $\\alpha=-2, \\beta=6$을 구하고 $k=-\\alpha\\beta=12$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_INTERNAL",
      "why": "high1.json H1-RPM-055: 곡선과 직선 계수 및 1:3 내분비로 k=12가 나오도록 재설계"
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
            "term": "상수",
            "src": "stem",
            "quote": "상수 $k$의 값"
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
            "term": "내분",
            "src": "stem",
            "quote": "$1:3$으로 내분하는 점"
          }
        ],
        "condition": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "이차방정식 $x^2-3x=x+k$"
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
    "points": 4.8,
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "거리",
      "넓이"
    ],
    "content": "좌표평면 위의 세 점 $A(5, 4)$, $B(1, 2)$, $C(3, 0)$을 꼭짓점으로 하는 삼각형 $ABC$가 있다. $y$축 위의 서로 다른 두 점 $D_1, D_2$에 대하여 세 삼각형 $ABC$, $AD_1C$, $AD_2C$의 넓이가 모두 같을 때, 선분 $D_1D_2$의 길이는? [4.8점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "세 삼각형이 밑변 $AC$를 공유하므로 넓이가 모두 같으려면 점 $B, D_1, D_2$에서 직선 $AC$까지의 거리가 모두 같아야 한다.\n두 점 $A(5, 4)$, $C(3, 0)$을 지나는 직선 $AC$의 기울기는 $\\dfrac{0-4}{3-5}=2$이므로 방정식은 $y=2(x-3)$, 즉 $2x-y-6=0$이다.\n$y$축 위의 점 $D(0, d)$와 점 $B(1, 2)$에서 직선 $AC$까지의 거리가 같으므로\n$\\dfrac{|2(0)-d-6|}{\\sqrt{2^2+(-1)^2}}=\\dfrac{|2(1)-2-6|}{\\sqrt{2^2+(-1)^2}} \\implies |d+6|=6$\n따라서 $d+6=6$ 또는 $d+6=-6$에서 $d=0$ 또는 $d=-12$이다.\n두 점은 $(0, 0)$, $(0, -12)$이므로 선분 $D_1D_2$의 길이는 $0-(-12)=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑변 AC를 공유하고 넓이가 같은 두 삼각형의 꼭짓점 D1, D2가 y축 위에 있을 때 선분 D1D2 길이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직선 AC 방정식 도출 후 점과 직선 거리 등식 |d+6|=6 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점이 움직이는 축을 $x$축에서 $y$축으로 바꾸고 직선 $AC$까지의 거리 등식으로 두 점을 찾게 했다.",
    "level": "중",
    "primaryMethod": "밑변 $AC$가 공통이므로 $y$축 위의 점 $D(0, d)$에서 직선 $AC$까지의 거리가 점 $B$에서 직선 $AC$까지의 거리와 같음을 이용한다.",
    "decisiveStep": "$|d+6|=6$에서 $d=0$과 $d=-12$ 두 값을 모두 구해 거리 $12$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-064: x축 위 두 점 D1, D2를 y축 위 두 점으로 축 전환하고 좌표를 재설계"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "직선 $AC$까지의 거리"
          }
        ],
        "method": [
          {
            "term": "직선",
            "src": "solution",
            "quote": "직선 $AC$의 기울기"
          }
        ],
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 모두 같을 때"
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
    "points": 4.8,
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
    "category": "여러 가지 부등식",
    "tags": [
      "객관식",
      "절댓값",
      "연립부등식"
    ],
    "content": "$x$에 대한 부등식 $|x-3| \\lt |x-1| \\lt |x-7|$의 해가 $a \\lt x \\lt b$일 때, 상수 $a, b$에 대하여 $b^2-a^2$의 값은? [4.8점]",
    "choices": [
      "$12$",
      "$8$",
      "$10$",
      "$14$",
      "$16$"
    ],
    "answer": "①",
    "solution": "수직선 위에서 $|x-p|$는 점 $x$와 점 $p$ 사이의 거리이므로 두 부등식으로 나누어 해석한다.\n(i) $|x-3|<|x-1|$은 $x$가 $1$보다 $3$에 더 가까움을 뜻하므로 $x>\\dfrac{1+3}{2}=2$이다.\n(ii) $|x-1|<|x-7|$은 $x$가 $7$보다 $1$에 더 가까움을 뜻하므로 $x<\\dfrac{1+7}{2}=4$이다.\n따라서 부등식의 해는 $2<x<4$이므로 $a=2, b=4$이다.\n그러므로 $b^2-a^2=4^2-2^2=16-4=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 절댓값의 연쇄 부등식 |x-3|<|x-1|<|x-7|의 해 구간에서 b^2-a^2을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 거리 중점 비교로 각 부등식의 경계를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 연쇄 부등식 해 구간의 끝값 $a, b$에 대해 제곱의 차 $b^2-a^2$을 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "$|x-3|<|x-1|$과 $|x-1|<|x-7|$을 각각 수직선 위의 중점 비교(또는 양변 제곱)로 풀어 공통 구간을 구한다.",
    "decisiveStep": "두 중점 $2, 4$를 경계로 $2<x<4$를 빠르게 도출해 $b^2-a^2=12$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-046: 절댓값 연쇄 부등식 수치를 바꾸고 목표식을 ab에서 b^2-a^2으로 전환"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|x-3| \\lt |x-1| \\lt |x-7|"
          }
        ],
        "method": [
          {
            "term": "수직선",
            "src": "solution",
            "quote": "수직선 위에서",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식"
          }
        ],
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "넓이",
      "직선"
    ],
    "content": "좌표평면 위의 세 점 $O(0, 0)$, $A(6, 0)$, $B(2, 6)$을 꼭짓점으로 하는 삼각형 $OAB$의 넓이를 이등분하는 직선이 직선 $y=-x$와 평행할 때, 이 직선의 $y$절편은? [4.9점]",
    "choices": [
      "$\\sqrt{6}$",
      "$2\\sqrt{6}$",
      "$3\\sqrt{2}$",
      "$2\\sqrt{5}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "삼각형 $OAB$의 넓이는 $\\dfrac{1}{2}\\times 6\\times 6=18$이므로 이등분된 넓이는 $9$이다.\n구하는 직선은 $y=-x$와 평행하므로 $y=-x+k$라 두면 $x$절편이 $k$이다.\n두 직선 $OB: y=3x$, $AB: y=-\\dfrac{3}{2}x+9$에 대하여, 만약 $k>6$이면 직선 $y=-x+k$는 변 $OB$와 변 $AB$를 지나며 특히 $B(2, 6)$을 지날 때 $k=8$이고 이때 $x$절편 $(8, 0)$이 변 $OA$ 밖에 있다. 즉 $0<k\\le 6$이면 직선 $y=-x+k$는 변 $OA$와 변 $OB$를 지난다.\n변 $OA$와의 교점은 $(k, 0)$이고, 변 $OB$와의 교점은 $3x=-x+k$에서 $\\left(\\dfrac{k}{4},\\ \\dfrac{3k}{4}\\right)$이다.\n이 직선과 변 $OA, OB$로 둘러싸인 삼각형의 넓이가 $9$이므로 $\\dfrac{1}{2}\\times k\\times \\dfrac{3k}{4}=\\dfrac{3k^2}{8}=9$이다.\n따라서 $k^2=24$에서 $k=2\\sqrt{6}$ ($0<2\\sqrt{6}<6$)이므로 구하는 $y$절편은 $2\\sqrt{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 OAB의 넓이를 이등분하고 y=-x와 평행한 직선의 y절편을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 영역 판별과 삼각형 넓이 이차방정식 3k^2/8=9 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 $-1$인 직선으로 바꾸어 어느 두 변과 만나는지 경계값 $k=6$을 먼저 판별하도록 고도화했다.",
    "level": "상",
    "primaryMethod": "기울기 $-1$인 직선 $y=-x+k$가 변 $OA, OB$와 만날 조건 $0<k\\le 6$을 확인하고 교점 삼각형 넓이를 $9$로 둔다.",
    "decisiveStep": "두 교점 $(k, 0)$과 $(\\frac{k}{4}, \\frac{3k}{4})$가 만드는 삼각형 넓이 $\\frac{3k^2}{8}=9$에서 $k=2\\sqrt{6}<6$을 검증한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "도형의 넓이·최소거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_DISTANCE_AREA_APPLICATION",
      "why": "high1.json H1-RPM-065: 평행 직선을 y=x에서 y=-x로 바꾸어 변 OA, OB와 만나는 새로운 삼각형 넓이 이등분 구성"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "절편",
            "src": "stem",
            "quote": "$y$절편"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "삼각형의 넓이가 $9$이므로",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "직선 $y=-x$와 평행할 때"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "변 $OA$와의 교점"
          }
        ]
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
    "points": 4.9,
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
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "거리",
      "원의방정식"
    ],
    "content": "좌표평면 위의 점 $A(3, 4)$를 지나는 직선 중에서 원점 $O$와의 거리가 최대인 직선을 $l$이라 하자. 원 $(x+3)^2+(y+4)^2=16$ 위의 점 $P$와 직선 $l$ 사이의 거리의 최솟값을 $m$, 최댓값을 $M$이라 할 때, $mM$의 값은? [4.9점]",
    "choices": [
      "$68$",
      "$72$",
      "$76$",
      "$80$",
      "$84$"
    ],
    "answer": "⑤",
    "solution": "점 $A(3, 4)$를 지나는 직선 중 원점 $O$와의 거리가 최대인 직선 $l$은 선분 $OA$에 수직이고 점 $A(3, 4)$를 지나는 직선이다.\n직선 $OA$의 기울기가 $\\dfrac{4}{3}$이므로 직선 $l$의 기울기는 $-\\dfrac{3}{4}$이다.\n따라서 직선 $l$의 방정식은 $y-4=-\\dfrac{3}{4}(x-3)$, 즉 $3x+4y-25=0$이다.\n주어진 원 $(x+3)^2+(y+4)^2=16$의 중심 $(-3, -4)$에서 직선 $l$까지의 거리는\n$d=\\dfrac{|3(-3)+4(-4)-25|}{\\sqrt{3^2+4^2}}=\\dfrac{|-50|}{5}=10$이다.\n원의 반지름의 길이가 $r=4$이므로 $m=d-r=10-4=6$, $M=d+r=10+4=14$이다.\n따라서 $mM=6\\times 14=84$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점을 지나고 원점 거리가 최대인 직선 l과 원 위 점 사이 거리의 최소·최대 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "OA 수직 법선 직선 도출과 중심-직선 거리 d+-r 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정점 $(3, 4)$와 원 중심 $(-3, -4)$를 원점 대칭 위치에 배치해 기하적 의미와 정수 계산을 깔끔히 결합했다.",
    "level": "상",
    "primaryMethod": "원점과의 거리가 최대인 직선 $l$이 $\\overline{OA}$에 수직임을 이용해 $3x+4y-25=0$을 구하고, 원 중심 거리 $d\\pm r$을 계산한다.",
    "decisiveStep": "직선 $l$이 선분 $OA$와 수직일 때 원점과의 거리가 최대($\\overline{OA}=5$)임을 정확히 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
      "why": "high1.json H1-RPM-068: 정점 (3,4)와 중심 (-3,-4)의 대칭 구도로 정수 거리 d=10과 mM=84가 나오도록 재설계"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$mM$의 값"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "원점 $O$와의 거리가 최대인 직선 $l$은 선분 $OA$에 수직"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $(x+3)^2+(y+4)^2=16$"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$"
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
    "questionType": "단답형",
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
      "단답형",
      "평행이동",
      "직선"
    ],
    "content": "직선 $3x+2y-4=0$을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 직선의 방정식이 $3x+2y+9=0$일 때, 상수 $a$의 값을 구하시오. [4.0점]",
    "choices": [],
    "answer": "$-3$",
    "solution": "직선 $3x+2y-4=0$을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $-2$만큼 평행이동하면 $x$ 대신 $x-a$, $y$ 대신 $y+2$를 대입한다.\n$3(x-a)+2(y+2)-4=0 \\implies 3x+2y-3a=0$이다.\n이 직선이 $3x+2y+9=0$과 일치하므로 $-3a=9$, 즉 $a=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 평행이동 공식으로 이동량 a를 역산하는 순수 수식 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 치환과 상수항 계수 비교만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 계수와 미지 평행이동 방향을 $x$축으로 바꾸어 역산하도록 변형했다.",
    "level": "중",
    "primaryMethod": "평행이동 공식에 따라 $x\\to x-a$, $y\\to y+2$를 대입한 뒤 상수항을 비교한다.",
    "decisiveStep": "상수항 $+4$와 $-4$가 소거되어 $-3a=9$에서 $a=-3$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "점·직선의 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-074: y축 이동량 구하기를 x축 이동량 a 역산으로 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$의 값"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동한 직선"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x+2y-4=0$"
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
    "questionType": "단답형",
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
      "단답형",
      "원의방정식",
      "거리"
    ],
    "content": "좌표평면 위의 점 $(a, b)$를 중심으로 하는 원이 $y$축과 직선 $y=-x$에 동시에 접할 때, $\\dfrac{b}{a}$의 값을 모두 구하시오. (단, $a\\ne 0$) [5.0점]",
    "choices": [],
    "answer": "$-1+\\sqrt{2}$, $-1-\\sqrt{2}$",
    "solution": "원 중심 $(a, b)$에서 $y$축까지의 거리는 $|a|$이고, 직선 $x+y=0$까지의 거리는 $\\dfrac{|a+b|}{\\sqrt{1^2+1^2}}=\\dfrac{|a+b|}{\\sqrt{2}}$이다.\n원이 $y$축과 직선 $y=-x$에 동시에 접하므로 두 거리가 모두 반지름과 같다.\n즉 $|a|=\\dfrac{|a+b|}{\\sqrt{2}}$이므로 양변을 $|a|$ ($a\\ne 0$)로 나누면 $\\left|1+\\dfrac{b}{a}\\right|=\\sqrt{2}$이다.\n따라서 $1+\\dfrac{b}{a}=\\pm\\sqrt{2}$이므로 $\\dfrac{b}{a}=-1+\\sqrt{2}$ 또는 $-1-\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축과 직선 y=-x에 동시에 접하는 원의 중심 좌표 비 b/a를 구하는 순수 수식 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심에서 y축과 직선 x+y=0까지의 거리 등식만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축과 $y=-x$에 동시 접하는 조건으로 바꾸어 부호 변화에 따른 비율 $\\frac{b}{a}$를 구하게 했다.",
    "level": "중",
    "primaryMethod": "중심 $(a, b)$에서 $y$축까지의 거리 $|a|$와 직선 $x+y=0$까지의 거리 $\\frac{|a+b|}{\\sqrt{2}}$가 같음을 이용한다.",
    "decisiveStep": "양변을 $|a|$로 나누어 $|1+\\frac{b}{a}|=\\sqrt{2}$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENT_AT_POINT",
      "why": "high1.json H1-RPM-070: 접하는 직선을 x축과 y=x에서 y축과 y=-x로 전환"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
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
            "term": "원의방정식",
            "src": "stem",
            "quote": "원"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "중심 $(a, b)$에서 $y$축까지의 거리"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=-x$"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "\\left|1+\\dfrac{b}{a}\\right|=\\sqrt{2}",
            "evidenceType": "IMPLIED"
          }
        ]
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
    "points": 6.0,
    "questionType": "단답형",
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
      "단답형",
      "대칭이동",
      "원의방정식"
    ],
    "content": "제$1$사분면 위의 반지름의 길이가 $3$인 원 $C$에 대하여 원 $C$를 $y$축에 대하여 대칭이동한 원을 $C_1$, 직선 $y=x$에 대하여 대칭이동한 원을 $C_2$라 하자. 원 $C$가 두 원 $C_1, C_2$와 각각 한 점에서 만날 때, 원 $C$의 방정식을 구하시오. [6.0점]",
    "choices": [],
    "answer": "$(x-3)^2+(y-3-3\\sqrt{2})^2=9$",
    "solution": "원 $C$의 중심을 $(a, b)$ ($a>0, b>0$)라 하면, $y$축에 대하여 대칭이동한 원 $C_1$의 중심은 $(-a, b)$이다.\n원 $C$와 $C_1$이 한 점에서 만나려면(외접) 두 중심 사이의 거리가 반지름의 합 $6$과 같아야 하므로 $2a=6$, 즉 $a=3$이다.\n또 $C_2$의 중심은 $(b, a)$이므로 원 $C$와 $C_2$가 한 점에서 만나려면(외접) 두 중심 사이의 거리가 반지름의 합 $6$과 같아야 한다.\n$\\sqrt{(b-a)^2+(a-b)^2}=\\sqrt{2}|b-a|=6$에서 $|b-3|=3\\sqrt{2}$이다.\n$b=3+3\\sqrt{2}$ 또는 $b=3-3\\sqrt{2}$인데, $b>0$이므로 $b=3+3\\sqrt{2}$이다.\n따라서 구하는 원 $C$의 방정식은 $(x-3)^2+(y-3-3\\sqrt{2})^2=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제1사분면 원의 y축 대칭원 및 y=x 대칭원과의 외접 조건으로 원의 방정식을 구하는 순수 수식 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 중심 사이 거리 = 2r 조건 연립과 제1사분면 부호 선택만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭 대신 $y$축 대칭원과의 외접을 적용해 중심 좌표의 $x, y$ 역할을 맞바꾸었다.",
    "level": "상",
    "primaryMethod": "원 $C(a, b)$와 $C_1(-a, b)$, $C_2(b, a)$의 중심 거리가 각각 $6$임을 연립하고 $b>0$ 조건으로 유일해를 찾는다.",
    "decisiveStep": "$y$축 대칭 원과의 외접에서 $a=3$을 먼저 정하고, $y=x$ 대칭 원과의 외접에서 $b=3+3\\sqrt{2}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "x축·y축·원점 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
      "templateKey": "TT_POINT_REFLECTION_BASIC",
      "why": "high1.json H1-RPM-076: 대칭축을 x축에서 y축으로 전환하고 반지름 3으로 재설계"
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
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $C$의 방정식"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "$y$축에 대하여 대칭이동한 원"
          }
        ],
        "given": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제$1$사분면"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 $3$"
          }
        ]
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
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "서술형",
      "평행이동",
      "원의방정식"
    ],
    "content": "방정식 $x^2+y^2+2x-4y-8=0$이 나타내는 도형을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하였더니 두 점 $(1, 0)$과 $(0, 1)$을 지난다. 양수 $a, b$의 값과 평행이동한 도형의 방정식을 구하는 과정을 서술하시오. [10.0점]",
    "choices": [],
    "answer": "$a=4$, $b=1$, $(x-3)^2+(y-3)^2=13$",
    "solution": "주어진 원의 방정식을 표준형으로 변형하면 $(x+1)^2+(y-2)^2=13$이다.\n이 원을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 원의 방정식은\n$(x-a+1)^2+(y-b-2)^2=13$이다.\n이 원이 두 점 $(1, 0)$과 $(0, 1)$을 지나므로 각각 대입하면\n$(2-a)^2+(-b-2)^2=13 \\implies (a-2)^2+(b+2)^2=13$ $\\cdots$ ①\n$(1-a)^2+(-b-1)^2=13 \\implies (a-1)^2+(b+1)^2=13$ $\\cdots$ ②\n①에서 ②를 변끼리 빼면 $(-2a+3)+(2b+3)=0$이므로 $b=a-3$이다.\n이를 ②에 대입하면 $(a-1)^2+(a-2)^2=13 \\implies 2a^2-6a-8=0 \\implies a^2-3a-4=0$이다.\n$(a-4)(a+1)=0$이고 $a>0$이므로 $a=4$, $b=4-3=1$이다.\n따라서 평행이동한 도형의 방정식은 $(x-3)^2+(y-3)^2=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 원을 평행이동한 원이 두 정점을 지날 때 양수 이동량과 이동된 방정식을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환, 두 점 대입 연립방정식 차분 소거, 이차방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 원의 중심과 반지름을 새로 설계해 두 정점 대입 연립방정식에서 $a=4, b=1$이 나오게 구성했다.",
    "level": "최상",
    "primaryMethod": "표준형 $(x+1)^2+(y-2)^2=13$을 평행이동한 식에 두 점을 대입해 연립이차방정식을 차분으로 일차화해 푼다.",
    "decisiveStep": "두 이차식의 차에서 일차관계식 $b=a-3$을 먼저 이끌어 내어 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "원의 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_CIRCLE_TRANSLATION",
      "templateKey": "TT_CIRCLE_TRANSLATION_CENTER",
      "why": "high1.json H1-RPM-075: 원의 중심 (-1,2)와 반지름 제곱 13으로 재설계하여 정수해 a=4, b=1 유도"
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
            "term": "원의방정식",
            "src": "stem",
            "quote": "평행이동한 도형의 방정식"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동하였더니"
          }
        ],
        "given": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$(x+1)^2+(y-2)^2=13$",
            "evidenceType": "IMPLIED"
          }
        ],
        "condition": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "(a-2)^2+(b+2)^2=13",
            "evidenceType": "IMPLIED"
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
    "points": 10.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "서술형",
      "중선",
      "원의방정식"
    ],
    "content": "두 정점 $A, B$와 직선 $AB$ 밖의 움직이는 점 $P$가 있다. 아래 물음에 답하시오.<br>(1) 선분 $AB$의 중점을 $M$이라 할 때, $\\overline{AP}^2+\\overline{BP}^2=2(\\overline{PM}^2+\\overline{AM}^2)$임을 보이시오. [6.0점]<br>(2) $\\overline{AB}=12$, $\\overline{PA}^2+\\overline{PB}^2=200$을 만족할 때, 점 $P$가 그리는 도형의 넓이를 구하는 과정을 서술하시오. [4.0점]",
    "choices": [],
    "answer": "(1) 증명, (2) $64\\pi$",
    "solution": "(1) 선분 $AB$의 중점 $M$을 원점 $(0, 0)$, 직선 $AB$를 $x$축으로 잡으면 $A(-c, 0), B(c, 0)$ ($c>0$)으로 둘 수 있고 점 $P$를 $(x, y)$라 하자.\n$\\overline{AP}^2+\\overline{BP}^2=(x+c)^2+y^2+(x-c)^2+y^2=2(x^2+y^2+c^2)$이고,\n$\\overline{PM}^2+\\overline{AM}^2=(x^2+y^2)+c^2$이므로 $\\overline{AP}^2+\\overline{BP}^2=2(\\overline{PM}^2+\\overline{AM}^2)$이 성립한다.\n(2) $\\overline{AB}=12$이므로 $\\overline{AM}=6$이다.\n(1)의 결과에 $\\overline{PA}^2+\\overline{PB}^2=200$, $\\overline{AM}=6$을 대입하면 $200=2(\\overline{PM}^2+36)$이므로 $\\overline{PM}^2=64$, 즉 $\\overline{PM}=8$이다.\n따라서 점 $P$는 중심이 $M$이고 반지름의 길이가 $8$인 원(단, 직선 $AB$와의 교점 제외)을 그리므로 구하는 도형의 넓이는 $\\pi\\times 8^2=64\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중선정리 좌표 증명과 이를 활용한 점 P의 자취 원 넓이 계산 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점 M을 원점으로 둔 좌표 설정 증명과 반지름 제곱 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정 선분 길이와 제곱합 조건을 $\\overline{AB}=12$, $\\overline{PA}^2+\\overline{PB}^2=200$으로 바꾸어 자취 원 넓이를 구하게 했다.",
    "level": "중",
    "primaryMethod": "(1) 중점 $M$을 원점으로 좌표평면을 도입해 중선정리를 증명하고, (2) $\\overline{PM}=8$인 원의 넓이 $64\\pi$를 구한다.",
    "decisiveStep": "(2)에서 $200=2(\\overline{PM}^2+6^2)$을 풀어 반지름 $8$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표로 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_CENTROID",
      "templateKey": "TPL_CENTROID_DIRECT",
      "why": "high1.json H1-RPM-057: AB=12, 제곱합 200으로 수치를 바꾸어 반지름 8인 원의 넓이 64pi 도출"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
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
            "quote": "도형의 넓이"
          }
        ],
        "method": [
          {
            "term": "중선",
            "src": "stem",
            "quote": "선분 $AB$의 중점을 $M$"
          }
        ],
        "given": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "\\overline{PM}=8",
            "evidenceType": "IMPLIED"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
