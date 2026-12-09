/* 2022학년도 효천고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "22_효천고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2022학년도 효천고 1학년 1학기 기말고사 유사2";
window.examMeta = {
  "stem": "22_효천고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/22_효천고_1학기_기말_고1_기출.js",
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "무게중심"
    ],
    "content": "세 점 $A(2, -1)$, $B(5, 4)$, $C(a, b)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심 $G$의 좌표가 $(3, 2)$일 때, $a+b$의 값은? [3.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "삼각형 $ABC$의 무게중심 $G$의 좌표는 $\\left(\\dfrac{2+5+a}{3}, \\dfrac{-1+4+b}{3}\\right)=(3, 2)$이다.\n따라서 $7+a=9$, $3+b=6$이므로 $a=2$, $b=3$이다.\n구하는 값은 $a+b=2+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 무게중심 좌표로부터 꼭짓점 좌표를 역산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 공식 역산만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심 좌표를 구하던 것에서 무게중심을 주고 꼭짓점 $C(a, b)$를 역산하도록 역할을 전환했다.",
    "level": "하",
    "primaryMethod": "무게중심 공식 $\\left(\\dfrac{7+a}{3}, \\dfrac{3+b}{3}\\right)=(3, 2)$에서 $a, b$를 구해 더한다.",
    "decisiveStep": "평균이 $(3, 2)$이므로 세 좌표의 합이 $(9, 6)$임을 바로 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "무게중심으로 꼭짓점 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CENTROID_TO_VERTEX",
      "templateKey": "TPL_REVERSE_VERTEX_SUM",
      "why": "무게중심에서 꼭짓점 역산"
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
            "quote": "좌표가 $(3, 2)$"
          }
        ],
        "method": [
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
            "quote": "삼각형 $ABC$의"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_CENTROID_REVERSE",
    "problemTypeKey": "PT_COORD_CENTROID"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리"
    ],
    "content": "점 $(1, -2)$와 직선 $3x+4y+k=0$ 사이의 거리가 $2$일 때, 양수 $k$의 값은? [3.5점]",
    "choices": [
      "$15$",
      "$12$",
      "$10$",
      "$5$",
      "$3$"
    ],
    "answer": "①",
    "solution": "점 $(1, -2)$와 직선 $3x+4y+k=0$ 사이의 거리가 $2$이므로\n$\\dfrac{|3(1)+4(-2)+k|}{\\sqrt{3^2+4^2}}=2 \\implies |k-5|=10$\n따라서 $k=15$ 또는 $k=-5$이고, $k$가 양수이므로 $k=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리가 주어졌을 때 직선의 상수항을 역산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식 및 절댓값 방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리를 계산하던 것에서 거리 $2$를 주고 상수항 $k$를 역산하도록 역할을 전환했다.",
    "level": "하",
    "primaryMethod": "거리 공식 $\\dfrac{|k-5|}{5}=2$를 풀어 양수 $k$를 선택한다.",
    "decisiveStep": "$|k-5|=10$의 두 해 $15, -5$ 중 양수 조건으로 $15$를 고른다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 조건으로 상수항 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PT_LINE_DIST_REVERSE",
      "templateKey": "TPL_FIND_POS_CONST_K",
      "why": "점과 직선 사이 거리 상수항 역산"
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
            "term": "거리",
            "src": "stem",
            "quote": "거리가 $2$일 때"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "점 $(1, -2)$와 직선 $3x+4y+k=0$ 사이의 거리",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x+4y+k=0$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $k$"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_DISTANCE_CONDITION_PARAMETER",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 넓이",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형 넓이"
    ],
    "content": "세 점 $O(0, 0)$, $A(a, 4)$, $B(3, -2)$ ($a>0$)를 꼭짓점으로 하는 삼각형 $OAB$의 넓이가 $11$일 때, $a$의 값은? [3.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "밑변을 $OB$로 잡아 삼각형의 넓이를 구한다.\n$OB=\\sqrt{3^2+(-2)^2}=\\sqrt{13}$이다.\n직선 $OB$는 $2x+3y=0$이므로 $A(a,4)$에서 이 직선까지의 높이는\n$\\dfrac{|2a+3\\cdot4|}{\\sqrt{2^2+3^2}}=\\dfrac{2a+12}{\\sqrt{13}}$이다. 여기서 $a>0$을 사용했다.\n따라서 삼각형의 넓이는\n$\\dfrac12\\times\\sqrt{13}\\times\\dfrac{2a+12}{\\sqrt{13}}=a+6$이다.\n$a+6=11$에서 $a=5$이고, 양수 조건도 만족한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 넓이가 주어졌을 때 꼭짓점의 미지 좌표를 역산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 넓이 공식 역산만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 계산을 넓이 $11$로부터 꼭짓점 $x$좌표 $a$를 역산하도록 전환했다.",
    "level": "하",
    "primaryMethod": "넓이 공식 $\\dfrac{1}{2}|-2a-12|=11$에서 양수 $a$를 구한다.",
    "decisiveStep": "$a>0$이므로 $|-2a-12|=2(a+6)$으로 절댓값을 벗긴다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 넓이",
      "l4": "넓이로부터 꼭짓점 좌표 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRI_AREA_REVERSE_COORD",
      "templateKey": "TPL_SHOELACE_FIND_POS_A",
      "why": "원점 삼각형 넓이 꼭짓점 좌표 역산"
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
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 $11$"
          }
        ],
        "method": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $OAB$의",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "세 점 $O(0, 0)$, $A(a, 4)$, $B(3, -2)$"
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
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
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
    "content": "삼차방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때, $1+\\omega^2+\\omega^4+\\omega^6+\\cdots+\\omega^{18}$의 값은? [3.6점]",
    "choices": [
      "$1$",
      "$0$",
      "$-1$",
      "$\\omega$",
      "$\\omega^2$"
    ],
    "answer": "①",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$에서 $\\omega$는 허근이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$이다.\n또한 $(\\omega^2)^3=\\omega^6=(-1)^2=1$이고 $\\omega^2\\ne 1$이므로 $1+\\omega^2+\\omega^4=0$이다.\n주어진 식은 항이 $10$개이고 연속한 $3$개 항의 합이 $0$이므로\n$(1+\\omega^2+\\omega^4)+\\omega^6(1+\\omega^2+\\omega^4)+\\omega^{12}(1+\\omega^2+\\omega^4)+\\omega^{18}=0+0+0+1=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 x^3=-1의 허근의 짝수 거듭제곱 합을 주기성으로 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3개 항 주기성 묶기 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$을 $x^3=-1$로 바꾸고 짝수 차수 항들의 합을 구하도록 식 구조를 발전시켰다.",
    "level": "하",
    "primaryMethod": "$\\omega^6=1$과 $1+\\omega^2+\\omega^4=0$을 이용해 $3$개씩 묶어 소거하고 마지막 항 $\\omega^{18}=1$을 구한다.",
    "decisiveStep": "짝수 지수 $0, 2, \\dots, 18$의 항 개수가 $10$개이므로 $9$개가 $0$으로 소거되고 $\\omega^{18}$만 남음을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 허근",
      "l4": "x^3=-1 짝수 거듭제곱 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_OMEGA_EVEN_SUM",
      "templateKey": "TPL_NEG1_OMEGA_SQ_SUM",
      "why": "x^3=-1 허근 짝수 차수 합"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$"
          }
        ],
        "method": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3=-1$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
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
      "판별식"
    ],
    "content": "연립방정식 $\\begin{cases} 2x-y=k \\\\ x^2+y^2=5 \\end{cases}$가 오직 한 쌍의 해를 가질 때, 양수 $k$의 값은? [3.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$y=2x-k$를 둘째 식에 대입하면 $x^2+(2x-k)^2=5$, 즉 $5x^2-4kx+k^2-5=0$이다.\n연립방정식이 오직 한 쌍의 해를 가지려면 이 이차방정식이 중근을 가져야 하므로\n$\\dfrac{D}{4}=(2k)^2-5(k^2-5)=-k^2+25=0 \\implies k^2=25$\n$k$가 양수이므로 $k=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차식과 원의 연립방정식이 중근을 가질 조건을 판별식으로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 후 판별식 D/4=0 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 일차식 $x+y=k$를 기울기 $2$인 $2x-y=k$로 바꾸어 판별식 계산을 변형했다.",
    "level": "하",
    "primaryMethod": "$y=2x-k$를 대입한 이차방정식 $5x^2-4kx+k^2-5=0$의 판별식 $D/4=0$을 푼다.",
    "decisiveStep": "일차식 대입으로 $x$가 하나로 정해지면 $y=2x-k$도 유일하므로 $D=0$과 동치임을 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "오직 한 쌍의 해 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_UNIQUE_SOL_K",
      "templateKey": "TPL_LINE_CIRCLE_TANGENT_K",
      "why": "일차-이차 연립방정식 중근 k"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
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
            "term": "해",
            "src": "stem",
            "quote": "해를 가질 때"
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
        "given": [],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $k$"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION"
  },
  {
    "id": 6,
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "이차부등식",
      "판별식",
      "정수"
    ],
    "content": "이차부등식 $x^2-2(a-1)x+3a+1>0$이 모든 실수 $x$에 대하여 성립하도록 하는 정수 $a$의 개수는? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "이차항의 계수가 $1>0$이므로 모든 실수 $x$에 대하여 $x^2-2(a-1)x+3a+1>0$이 성립하려면 판별식 $\\dfrac{D}{4}<0$이어야 한다.\n$\\dfrac{D}{4}=(a-1)^2-(3a+1)=a^2-5a=a(a-5)<0 \\implies 0<a<5$\n따라서 정수 $a$는 $1, 2, 3, 4$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식이 모든 실수 x에 대하여 성립할 정수 계수 개수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해가 존재하지 않을 $\\le 0$ 조건을 모든 실수 $x$에 대해 성립하는 $>0$ 조건으로 표현을 전환했다.",
    "level": "하",
    "primaryMethod": "아래로 볼록이므로 판별식 $\\dfrac{D}{4}=(a-1)^2-(3a+1)<0$을 풀어 정수 개수를 센다.",
    "decisiveStep": "부등호가 $>0$이므로 $D=0$을 제외한 $0<a<5$에서 정수를 센다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "모든 실수에 대해 성립하는 이차부등식",
      "l4": "판별식 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ALWAYS_POS_QUAD_INT",
      "templateKey": "TPL_STRICT_GT_ZERO_COUNT",
      "why": "이차부등식 항상 성립 정수 개수"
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
            "quote": "이차부등식 $x^2-2(a-1)x+3a+1>0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$"
          },
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.9,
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
    "category": "도형의 방정식 > 평면좌표의 성질 증명",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "직사각형",
      "증명 빈칸"
    ],
    "content": "다음은 직사각형 $ABCD$와 같은 평면 위의 임의의 점 $P$에 대하여 $\\overline{PA}^2+\\overline{PC}^2=\\overline{PB}^2+\\overline{PD}^2$이 성립함을 보이는 과정이다. (가), (나), (다)에 알맞은 것은? [3.9점]<br><div class='note-box'>변 $BC$를 $x$축 위에, 변 $BA$를 $y$축 위에 놓이도록 직사각형 $ABCD$를 좌표평면 위에 놓으면 네 꼭짓점의 좌표는 각각 $A(0, b)$, $B(0, 0)$, $C(a, 0)$, $D\\text{(가)}$로 나타낼 수 있다. 점 $P$의 좌표를 $(x, y)$라 하면<br>$\\overline{PA}^2+\\overline{PC}^2=\\{x^2+(y-b)^2\\}+\\{(x-a)^2+y^2\\}=\\text{(나)}$<br>한편 $\\overline{PB}^2+\\overline{PD}^2=(x^2+y^2)+\\text{(다)}=\\text{(나)}$<br>따라서 $\\overline{PA}^2+\\overline{PC}^2=\\overline{PB}^2+\\overline{PD}^2$</div>",
    "choices": [
      "(가) $(a, b)$, (나) $x^2+(x-a)^2+y^2+(y+b)^2$, (다) $(x-a)^2+(y+b)^2$",
      "(가) $(b, a)$, (나) $x^2+(x-a)^2+y^2+(y-b)^2$, (다) $(x-a)^2+(y-b)^2$",
      "(가) $(a, b)$, (나) $x^2+(x+a)^2+y^2+(y-b)^2$, (다) $(x+a)^2+(y-b)^2$",
      "(가) $(a, b)$, (나) $x^2+(x-a)^2+y^2+(y-b)^2$, (다) $(x-a)^2+(y-b)^2$",
      "(가) $(b, a)$, (나) $x^2+(x+a)^2+y^2+(y+b)^2$, (다) $(x-a)^2+(y-b)^2$"
    ],
    "answer": "④",
    "solution": "직사각형 $ABCD$에서 $A(0, b)$, $B(0, 0)$, $C(a, 0)$이므로 꼭짓점 $D$의 좌표는 $(a, b)$이다. (가)\n$\\overline{PA}^2+\\overline{PC}^2=\\{x^2+(y-b)^2\\}+\\{(x-a)^2+y^2\\}=x^2+(x-a)^2+y^2+(y-b)^2$이다. (나)\n한편 $\\overline{PD}^2=(x-a)^2+(y-b)^2$이므로 (다) $\\overline{PB}^2+\\overline{PD}^2=x^2+y^2+(x-a)^2+(y-b)^2$으로 (나)와 같다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직사각형 성질의 좌표평면 증명 빈칸 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직사각형 꼭짓점 좌표 및 거리 제곱 항 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "파푸스 중선정리 빈칸 추론을 직사각형 내부 점 성질 $\\overline{PA}^2+\\overline{PC}^2=\\overline{PB}^2+\\overline{PD}^2$ 증명 빈칸으로 전면 교체했다.",
    "level": "하",
    "primaryMethod": "직사각형 꼭짓점 $D(a, b)$를 잡은 뒤 $\\overline{PA}^2+\\overline{PC}^2$과 $\\overline{PB}^2+\\overline{PD}^2$의 항을 비교한다.",
    "decisiveStep": "(다)에 들어갈 식이 $\\overline{PD}^2=(x-a)^2+(y-b)^2$임을 정확히 찾는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "직사각형 거리 제곱 성질 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RECT_DIST_SQ_PROOF",
      "templateKey": "TPL_BLANK_INFERENCE_PA_PC",
      "why": "직사각형 거리 제곱 성질 빈칸"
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
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $ABCD$"
          }
        ],
        "method": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "좌표는",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "점 $P$의 좌표를 $(x, y)$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TPL_COORD_DISTANCE_DIRECT",
    "problemTypeKey": "PT_COORD_DISTANCE"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "마름모",
      "중점"
    ],
    "content": "네 점 $A(a, 1)$, $B(b, -3)$, $C(4, 0)$, $D(1, 4)$를 꼭짓점으로 하는 사각형 $ABCD$가 마름모일 때, 상수 $a, b$에 대하여 $a+b$의 값은? (단, $a>0$) [4.0점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "③",
    "solution": "$\\overline{CD}=\\sqrt{(4-1)^2+(0-4)^2}=\\sqrt{9+16}=5$이다.\n사각형 $ABCD$가 마름모이므로 $\\overline{AD}=\\overline{CD}=5$에서\n$(a-1)^2+(1-4)^2=25 \\implies (a-1)^2=16$\n$a>0$이므로 $a-1=4$, 즉 $a=5$이다.\n또한 두 대각선 $AC$와 $BD$의 중점이 일치하므로\n$\\dfrac{5+4}{2}=\\dfrac{b+1}{2} \\implies b+1=9 \\implies b=8$이다.\n따라서 $a+b=5+8=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "마름모의 네 변의 길이 같음과 대각선 중점 일치 성질을 이용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "변의 길이 식과 중점 등식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표와 꼭짓점 배치를 새로 구성하고 $a\\times b$ 대신 $a+b$를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "$\\overline{AD}=\\overline{CD}=5$에서 $a=5$를 구한 뒤 대각선 중점 일치로 $b=8$을 얻는다.",
    "decisiveStep": "$(a-1)^2=16$에서 $a>0$ 조건으로 $a=5$를 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "사각형의 성질",
      "l4": "마름모 변 길이와 대각선 중점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RHOMBUS_COORDS",
      "templateKey": "TPL_SIDE_EQ_AND_MIDPOINT_SUM",
      "why": "마름모 변 길이와 중점 a+b"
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
            "term": "사각형",
            "src": "stem",
            "quote": "사각형 $ABCD$가"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점이",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "마름모",
            "src": "stem",
            "quote": "마름모일 때"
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
    "hold": "",
    "templateKey": "TPL_FIGURE_RHOMBUS",
    "problemTypeKey": "PT_COORD_FIGURE_PROPERTIES"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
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
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$0\\le x\\le 5$일 때, 이차함수 $y=-x^2+4x+k$의 최댓값이 $7$이다. 이 범위에서 이차함수의 최솟값은? (단, $k$는 상수이다.) [4.1점]",
    "choices": [
      "$3$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "$y=-x^2+4x+k=-(x-2)^2+k+4$의 그래프는 위로 볼록하고 축이 $x=2$이다.\n$0\\le x\\le 5$에 축 $x=2$가 포함되므로 최댓값은 $k+4=7$, 즉 $k=3$이다.\n최솟값은 축 $x=2$로부터 가장 먼 $x=5$일 때이므로\n$-(5-2)^2+7=-9+7=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 범위에서 위로 볼록한 이차함수의 최댓값으로부터 최솟값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변형과 경계값 대입만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록에서 위로 볼록으로 바꾸고 최댓값 조건으로부터 $k$를 역산해 최솟값을 구하도록 전환했다.",
    "level": "중",
    "primaryMethod": "표준형 $-(x-2)^2+k+4$에서 최댓값 $k+4=7$을 이용해 $x=5$에서의 최솟값을 구한다.",
    "decisiveStep": "구간 $[0, 5]$에서 축 $x=2$로부터 $x=5$가 가장 멀므로 $x=5$에서 최솟값을 가짐을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "최댓값 조건에서 최솟값 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_MAX_TO_MIN",
      "templateKey": "TPL_CONCAVE_DOWN_MAX_TO_MIN",
      "why": "위로 볼록 이차함수 최댓값에서 최솟값"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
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
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 $7$"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "이 범위에서"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
      "부등식"
    ],
    "content": "부등식 $|x+1|+|x-2|\\le 5$의 해가 $m\\le x\\le n$일 때, $m\\times n$의 값은? [4.2점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$0$",
      "$6$"
    ],
    "answer": "②",
    "solution": "(i) $x<-1$일 때: $-(x+1)-(x-2)\\le 5 \\implies -2x+1\\le 5 \\implies x\\ge -2$이므로 $-2\\le x<-1$이다.\n(ii) $-1\\le x<2$일 때: $(x+1)-(x-2)=3\\le 5$이므로 항상 성립하여 $-1\\le x<2$이다.\n(iii) $x\\ge 2$일 때: $(x+1)+(x-2)\\le 5 \\implies 2x-1\\le 5 \\implies x\\le 3$이므로 $2\\le x\\le 3$이다.\n(i)~(iii)을 합치면 해는 $-2\\le x\\le 3$이므로 $m=-2$, $n=3$이고 $m\\times n=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 절댓값 항의 합 부등식을 구간별로 나누어 푸는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3개 구간 분류 및 합집합 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한쪽 절댓값 기준점을 음수 $x=-1$로 옮겨 비대칭 구간에서 해의 양 끝값 곱을 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "$x=-1, 2$를 기준으로 세 구간으로 나누어 합집합 $-2\\le x\\le 3$을 구한다.",
    "decisiveStep": "가운데 구간 $-1\\le x<2$에서 좌변이 상수 $3\\le 5$로 항상 참임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "절댓값을 포함한 부등식",
      "l4": "비대칭 절댓값 두 개 해의 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_ABS_BOUNDS_PROD",
      "templateKey": "TPL_ASYM_THREE_INTERVAL_PROD",
      "why": "비대칭 절댓값 부등식 양 끝 곱"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 $m\\le x\\le n$"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|x+1|+|x-2|\\le 5$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY"
  },
  {
    "id": 11,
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
    "category": "여러 가지 부등식 > 연립이차부등식",
    "tags": [
      "방정식과 부등식",
      "연립이차부등식",
      "매개변수"
    ],
    "content": "연립부등식 $\\begin{cases} x^2-3x+2>0 \\\\ x^2-(a-2)x-2a\\le 0 \\end{cases}$의 해가 $-2\\le x<1$일 때, 실수 $a$의 값의 범위는? [4.3점]",
    "choices": [
      "$1\\le a\\le 2$",
      "$1<a\\le 2$",
      "$1\\le a<2$",
      "$0\\le a\\le 2$",
      "$-2\\le a\\le 1$"
    ],
    "answer": "①",
    "solution": "첫째 부등식 $(x-1)(x-2)>0$에서 $x<1$ 또는 $x>2$이다.\n둘째 부등식은 $(x+2)(x-a)\\le 0$이다.\n연립부등식의 해가 $-2\\le x<1$이 되려면 $a>-2$이고, 구간 $[-2, a]$가 $x<1$ 또는 $x>2$와 만나는 부분이 $[-2, 1)$뿐이어야 하므로 $1\\le a\\le 2$이다.\n(특히 $a=1$일 때는 $[-2, 1]$과의 교집합이 $[-2, 1)$이고, $a=2$일 때는 $[-2, 2]$와의 교집합이 $[-2, 1)$이므로 양 끝 등호가 모두 포함된다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차부등식의 해가 반열린 구간이 되도록 매개변수 범위를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 교집합 경계 등호 판정만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해의 방향을 오른쪽($3<x\\le 5$)에서 왼쪽($-2\\le x<1$)으로 뒤집어 경계 등호 판정을 새로 하도록 변형했다.",
    "level": "중",
    "primaryMethod": "첫째 해 $x<1$ 또는 $x>2$와 둘째 해 $[-2, a]$의 교집합이 $[-2, 1)$뿐이도록 $1\\le a\\le 2$를 세운다.",
    "decisiveStep": "$a=1$과 $a=2$ 모두 첫째 부등식의 열린 경계 때문에 교집합이 $[-2, 1)$이 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "반열린 해 구간 매개변수 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_GIVEN_HALF_OPEN",
      "templateKey": "TPL_LEFT_BRANCH_A_RANGE",
      "why": "연립이차부등식 왼쪽 구간 a 범위"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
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
            "quote": "해가 $-2\\le x<1$"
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
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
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
    "category": "도형의 방정식 > 수직선 내분·외분과 대소 비교",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "내분점",
      "외분점",
      "대소 비교"
    ],
    "content": "세 실수 $A, B, C$가 $A=\\dfrac{2\\sqrt{7}+3\\sqrt{2}}{2+3}$, $B=\\dfrac{\\sqrt{2}+\\sqrt{7}}{2}$, $C=\\dfrac{3\\sqrt{7}-2\\sqrt{2}}{3-2}$일 때, 다음 중 대소 관계를 바르게 나타낸 것은? [4.4점]",
    "choices": [
      "$C<A<B$",
      "$B<C<A$",
      "$B<A<C$",
      "$C<B<A$",
      "$A<B<C$"
    ],
    "answer": "⑤",
    "solution": "수직선 위의 두 점 $P(\\sqrt{2})$, $Q(\\sqrt{7})$ ($\\sqrt{2}<\\sqrt{7}$)에 대하여:\n$A$는 선분 $PQ$를 $2:3$으로 내분하는 점이므로 중점 $B=\\dfrac{\\sqrt{2}+\\sqrt{7}}{2}$보다 왼쪽에 있어 $A<B$이다.\n$C$는 선분 $PQ$를 $3:2$로 외분하는 점으로 $Q(\\sqrt{7})$보다 오른쪽에 있어 $B<C$이다.\n따라서 세 실수의 대소 관계는 $A<B<C$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리수 식을 수직선 위 두 점의 중점, 내분점, 외분점으로 해석해 대소를 비교하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내분비와 외분비의 위치 관계 비교만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 쌍을 $\\sqrt{2}, \\sqrt{7}$로 바꾸고 내분점 $A$와 외분점 $C$의 비율을 재구성해 $A<B<C$ 순서가 되도록 변형했다.",
    "level": "중",
    "primaryMethod": "두 점 $P(\\sqrt{2}), Q(\\sqrt{7})$에 대하여 $A$는 $2:3$ 내분점, $B$는 중점, $C$는 $3:2$ 외분점으로 해석한다.",
    "decisiveStep": "$2:3$ 내분점은 $P$에 가까우므로 중점 $B$보다 작고, $3:2$ 외분점은 $Q$ 오른쪽에 있으므로 가장 크다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "내분점과 외분점",
      "l4": "내분·외분점 기하적 대소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SURD_DIV_ORDERING",
      "templateKey": "TPL_2TO3_INT_MID_3TO2_EXT",
      "why": "내분·중점·외분 무리수 대소 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "세 실수 $A, B, C$"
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "근과 계수의 관계",
      "최댓값",
      "최솟값"
    ],
    "content": "$x$에 대한 이차방정식 $x^2+(a+1)x+a^2=0$이 두 실근 $\\alpha, \\beta$를 가질 때, $(\\alpha-\\beta)^2$의 최댓값과 최솟값의 합은? [4.5점]",
    "choices": [
      "$1$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$",
      "$2$",
      "$\\dfrac{7}{3}$"
    ],
    "answer": "②",
    "solution": "이차방정식이 두 실근을 가지므로 판별식 $D=(a+1)^2-4a^2\\ge 0$이다.\n$3a^2-2a-1=(3a+1)(a-1)\\le 0$이므로 $-\\dfrac{1}{3}\\le a\\le 1$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=-(a+1)$, $\\alpha\\beta=a^2$이므로\n$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=-3a^2+2a+1=-3\\left(a-\\dfrac{1}{3}\\right)^2+\\dfrac{4}{3}$이다.\n$-\\dfrac{1}{3}\\le a\\le 1$에서 최댓값은 $a=\\dfrac{1}{3}$일 때 $\\dfrac{4}{3}$이고, 최솟값은 $a=-\\dfrac{1}{3}$ 또는 $a=1$일 때 $0$이다.\n따라서 최댓값과 최솟값의 합은 $\\dfrac{4}{3}+0=\\dfrac{4}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실근 조건 제한 범위에서 두 근의 차의 제곱의 최대·최소를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 범위 도출과 이차함수 표준형 최댓값·최솟값 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\alpha^2+\\beta^2$ 대신 $(\\alpha-\\beta)^2$의 최대·최소를 묻도록 목표를 전환하고 판별식과 식의 일치를 활용하도록 변형했다.",
    "level": "중",
    "primaryMethod": "판별식 $D\\ge 0$으로 $-\\dfrac{1}{3}\\le a\\le 1$을 구한 뒤 $(\\alpha-\\beta)^2=-3\\left(a-\\dfrac{1}{3}\\right)^2+\\dfrac{4}{3}$의 최대·최소를 찾는다.",
    "decisiveStep": "실근 조건 $D\\ge 0$이 바로 $(\\alpha-\\beta)^2\\ge 0$이므로 최솟값이 $0$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "근과 계수의 관계와 최대·최소",
      "l4": "두 실근 차의 제곱 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ROOT_DIFF_SQ_EXTREMUM",
      "templateKey": "TPL_DISC_BOUND_DIFF_SQ",
      "why": "실근 조건 두 근 차의 제곱 최대·최소"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식",
            "evidenceType": "NAMED"
          },
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+(a+1)x+a^2=0$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 실근 $\\alpha, \\beta$"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "도형의 방정식 > 원의 방정식과 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "축에 동시에 접하는 원",
      "접선"
    ],
    "content": "$x$축, $y$축에 모두 접하고 중심이 제$4$사분면 위에 있는 원이 직선 $3x-4y-10=0$에 접할 때, 가능한 모든 원의 반지름의 길이를 각각 $r_1, r_2$라 하면 $r_1+r_2$의 값은? [4.6점]",
    "choices": [
      "$5$",
      "$\\dfrac{17}{3}$",
      "$\\dfrac{35}{6}$",
      "$6$",
      "$\\dfrac{37}{6}$"
    ],
    "answer": "③",
    "solution": "중심이 제$4$사분면 위에 있고 $x$축, $y$축에 모두 접하는 원의 반지름의 길이를 $r$ ($r>0$)이라 하면 중심의 좌표는 $(r, -r)$이다.\n중심 $(r, -r)$에서 직선 $3x-4y-10=0$까지의 거리가 $r$과 같으므로\n$\\dfrac{|3r-4(-r)-10|}{\\sqrt{3^2+(-4)^2}}=r \\implies |7r-10|=5r$\n(i) $7r-10=5r$일 때 $2r=10$이므로 $r=5$이다.\n(ii) $7r-10=-5r$일 때 $12r=10$이므로 $r=\\dfrac{5}{6}$이다.\n따라서 $r_1+r_2=5+\\dfrac{5}{6}=\\dfrac{35}{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제4사분면에서 두 좌표축에 동시에 접하고 주어진 직선에 접하는 두 원의 반지름 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심 (r, -r) 설정과 직선 거리 등식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면에서 제4사분면으로 중심 위치를 옮겨 $(r, -r)$ 부호를 정확히 처리하도록 변형했다.",
    "level": "중",
    "primaryMethod": "제4사분면 중심 $(r, -r)$에서 직선 $3x-4y-10=0$까지의 거리가 $r$임을 절댓값 방정식으로 푼다.",
    "decisiveStep": "제4사분면 중심이므로 $y$좌표가 $-r$임을 정확히 대입해 $|7r-10|=5r$을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "축에 접하는 원과 직선",
      "l4": "제4사분면 축·직선 동시 접하는 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_AXES_AND_LINE_CIRCLE",
      "templateKey": "TPL_Q4_TWO_RADII_SUM",
      "why": "4사분면 두 축과 직선에 접하는 원"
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
            "quote": "원의 반지름의"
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
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x-4y-10=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "templateKey": "TM_TANGENCY_CONDITION",
    "problemTypeKey": "PT_CIRCLE_TANGENT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.7,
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
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차함수",
      "최댓값",
      "축의 위치 분류"
    ],
    "content": "$0\\le x\\le 2$에서 함수 $f(x)=-x^2+2ax-a^2-3a+5$의 최댓값이 $1$이 되도록 하는 모든 실수 $a$의 값의 합은? [4.7점]",
    "choices": [
      "$-4$",
      "$-\\dfrac{10}{3}$",
      "$-3$",
      "$-\\dfrac{11}{4}$",
      "$-\\dfrac{8}{3}$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=-(x-a)^2-3a+5$의 그래프는 위로 볼록하고 축이 $x=a$이다.\n(i) $a<0$일 때: 최댓값은 $f(0)=-a^2-3a+5=1$이므로 $a^2+3a-4=(a+4)(a-1)=0$이다. $a<0$이므로 $a=-4$이다.\n(ii) $0\\le a\\le 2$일 때: 최댓값은 $f(a)=-3a+5=1$이므로 $3a=4$, 즉 $a=\\dfrac{4}{3}$이다. ($0\\le \\dfrac{4}{3}\\le 2$ 성립)\n(iii) $a>2$일 때: 최댓값은 $f(2)=-4+4a-a^2-3a+5=-a^2+a+1=1$이므로 $a^2-a=0$에서 $a=0$ 또는 $a=1$이다. $a>2$인 해는 없다.\n(i)~(iii)에 의하여 구하는 모든 실수 $a$의 값의 합은 $-4+\\dfrac{4}{3}=-\\dfrac{8}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 축을 갖는 이차함수의 제한 구간 최댓값 조건을 3구간 분류로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축의 위치 3가지 분류 및 범위 적합성 확인만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한 구간을 $[0, 2]$로 이동시키고 $a<0$과 $0\\le a\\le 2$에서 각각 해가 나오도록 상수식을 재설계했다.",
    "level": "상",
    "primaryMethod": "축 $x=a$의 위치를 $a<0$, $0\\le a\\le 2$, $a>2$로 나누어 최댓값이 $1$이 되는 $a$를 찾는다.",
    "decisiveStep": "(iii) $a>2$에서 나온 $a=0, 1$이 조건 $a>2$에 모순됨을 정확히 걸러낸다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "축 미지 이차함수 최댓값 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVING_AXIS_MAX_PARAM",
      "templateKey": "TPL_INTERVAL_0_2_MAX1",
      "why": "축 미지 이차함수 [0,2] 최댓값 1"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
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
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 $1$이",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "축이 $x=a$",
            "evidenceType": "NONE"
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
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.8,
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
    "category": "도형의 방정식 > 정점을 지나는 직선",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "정점",
      "거리"
    ],
    "content": "방정식 $(k-1)x+(2k-3)y+k+1=0$이 나타내는 직선 $l$에 대한 설명 중 <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.8점]<br><div class='note-box'>ㄱ. 직선 $l$은 제$2$사분면을 반드시 지난다.<br>ㄴ. 직선 $l$은 직선 $x+2y+1=0$과 겹쳐질 수 없다.<br>ㄷ. 원점과 직선 $l$ 사이의 거리가 $6$인 실수 $k$는 $2$개 존재한다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ"
    ],
    "answer": "④",
    "solution": "직선 $l$의 방정식을 $k$에 대하여 정리하면 $k(x+2y+1)+(-x-3y+1)=0$이다.\n$x+2y+1=0$과 $-x-3y+1=0$을 연립하면 $y=2, x=-5$이므로 직선 $l$은 $k$의 값에 관계없이 항상 점 $P(-5, 2)$를 지난다.\nㄱ. 정점 $(-5, 2)$가 제$2$사분면 위의 점이므로 직선 $l$은 $k$의 값에 관계없이 제$2$사분면을 반드시 지난다. (참)\nㄴ. $(-x-3y+1)$의 계수가 $1$로 고정되어 있으므로 직선 $l$은 직선 $x+2y+1=0$과 일치할 수 없다. (참)\nㄷ. 원점 $O$에서 직선 $l$까지의 거리의 최댓값은 $\\overline{OP}=\\sqrt{(-5)^2+2^2}=\\sqrt{29}<6$이므로 거리가 $6$인 실수 $k$는 존재하지 않는다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 직선이 지나는 정점, 표현 불가 직선, 원점과의 최대 거리를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정점 도출 및 최댓값 비교만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정점을 제2사분면 $(-5, 2)$로 옮기고 최대 거리 $\\sqrt{29}<6$을 이용해 ㄷ이 $0$개(거짓)가 되도록 보기를 재설계했다.",
    "level": "상",
    "primaryMethod": "직선을 $k$로 묶어 정점 $P(-5, 2)$를 구한 뒤 사분면 통과, 겹침 불가, 원점 최대 거리 $\\sqrt{29}$를 판별한다.",
    "decisiveStep": "원점과 정점 사이의 거리 $\\sqrt{29}<6$이므로 거리가 $6$이 되는 직선이 불가능함을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "정점을 지나는 직선",
      "l4": "정점 직선 종합 보기 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PENCIL_LINE_TF",
      "templateKey": "TPL_Q2_FIXED_PT_MAX_DIST",
      "why": "정점 지나는 직선 성질 보기 판별"
    },
    "crossConceptKeys": [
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
            "term": "직선",
            "src": "stem",
            "quote": "직선 $l$은"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리가 $6$인",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $l$에"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_DISTANCE_EXTREMUM_SINGLE_POINT",
    "problemTypeKey": "PT_LINE_DISTANCE_EXTREMUM"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "category": "도형의 방정식 > 원과 절댓값 그래프의 교점",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "절댓값",
      "교점"
    ],
    "content": "함수 $y=m|x|$와 원 $(x-3)^2+(y-4)^2=5$의 그래프의 교점이 $2$개가 되도록 하는 양수 $m$의 값의 범위가 $a<m<b$일 때, $a\\times b$의 값은? [4.9점]",
    "choices": [
      "$\\dfrac{5}{4}$",
      "$2$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{11}{4}$",
      "$3$"
    ],
    "answer": "④",
    "solution": "원 $(x-3)^2+(y-4)^2=5$는 중심이 $(3, 4)$, 반지름이 $\\sqrt{5}$이며 $x=0$을 대입하면 $9+(y-4)^2=5$로 실근이 없으므로 원 전체가 제$1$사분면 내부에 있다.\n양수 $m>0$에 대하여 $y=m|x|$의 $x<0$인 부분($y=-mx$)은 제$2$사분면을 지나므로 이 원과 만나지 않는다.\n따라서 교점이 $2$개가 되려면 반직선 $y=mx$ ($x\\ge 0$)가 원과 서로 다른 두 점에서 만나야 한다.\n원의 중심 $(3, 4)$에서 직선 $mx-y=0$까지의 거리가 $\\sqrt{5}$보다 작아야 하므로\n$\\dfrac{|3m-4|}{\\sqrt{m^2+1}}<\\sqrt{5} \\implies (3m-4)^2<5(m^2+1)$\n$4m^2-24m+11=(2m-1)(2m-11)<0 \\implies \\dfrac{1}{2}<m<\\dfrac{11}{2}$\n따라서 $a=\\dfrac{1}{2}$, $b=\\dfrac{11}{2}$이므로 $a\\times b=\\dfrac{11}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제1사분면 내부 원과 V자 절댓값 함수의 교점이 2개일 조건을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사분면 위치 판정 및 중심-직선 거리 부등식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 중심 $(3, 4)$, 반지름 $\\sqrt{5}$로 재구성해 $y$축과 만나지 않음을 확인하고 인수분해 $(2m-1)(2m-11)<0$이 나오도록 심화했다.",
    "level": "상",
    "primaryMethod": "원이 제$1$사분면 내부에 있어 $x\\ge 0$ 쪽 반직선 $y=mx$만 만남을 확인하고 거리 부등식 $d<\\sqrt{5}$를 푼다.",
    "decisiveStep": "$x=0$과 만나는지 먼저 확인해 $m\\to\\infty$ 발산 없이 유한 범위 $\\dfrac{1}{2}<m<\\dfrac{11}{2}$가 나옴을 검증한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "절댓값 함수와 원의 교점 2개 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_RAY_CIRCLE_INTERSECT",
      "templateKey": "TPL_Q1_CIRCLE_TWO_PTS_AB",
      "why": "y=m|x|와 원 교점 2개 m 범위 곱"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_POSITIVE_REAL",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "값의 범위가"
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
            "quote": "원 $(x-3)^2+(y-4)^2=5$"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $m$"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.0,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "서답형",
      "평면좌표",
      "내분점",
      "외분점",
      "거리"
    ],
    "content": "두 점 $A(-3, 2)$, $B(2, -3)$을 잇는 선분 $AB$를 $2:3$으로 내분하는 점을 $P$, $2:3$으로 외분하는 점을 $Q$라 할 때, 두 점 $P, Q$ 사이의 거리를 구하고 그 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$12\\sqrt{2}$",
    "solution": "선분 $AB$를 $2:3$으로 내분하는 점 $P$의 좌표는\n$P\\left(\\dfrac{2\\cdot 2+3\\cdot(-3)}{2+3}, \\dfrac{2\\cdot(-3)+3\\cdot 2}{2+3}\\right)=P(-1, 0)$이다.\n선분 $AB$를 $2:3$으로 외분하는 점 $Q$의 좌표는\n$Q\\left(\\dfrac{2\\cdot 2-3\\cdot(-3)}{2-3}, \\dfrac{2\\cdot(-3)-3\\cdot 2}{2-3}\\right)=Q(-13, 12)$이다.\n따라서 두 점 $P, Q$ 사이의 거리는\n$\\overline{PQ}=\\sqrt{(-13-(-1))^2+(12-0)^2}=\\sqrt{144+144}=12\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 2:3 내분점과 외분점 좌표를 구해 두 점 사이의 거리를 계산하는 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내·외분점 공식과 두 점 거리 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$1:2$ 비율을 $2:3$ 비율로 바꾸고 두 점 좌표를 기울기가 $-1$이 되도록 배치해 거리 계산을 변형했다.",
    "level": "하",
    "primaryMethod": "내분점 $P(-1, 0)$과 외분점 $Q(-13, 12)$의 좌표를 각각 구한 뒤 두 점 사이의 거리를 계산한다.",
    "decisiveStep": "$2:3$ 외분 분모가 $2-3=-1$임을 정확히 계산해 $Q(-13, 12)$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "내분점과 외분점",
      "l4": "2:3 내분점-외분점 거리 서답형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INT_EXT_DIV_DIST",
      "templateKey": "TPL_2_TO_3_PQ_DIST",
      "why": "2:3 내분점 외분점 사이 거리"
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
            "quote": "거리를"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "내분하는 점",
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
            "term": "선분",
            "src": "stem",
            "quote": "선분 $AB$를"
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
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "도형의 방정식 > 원의 접선",
    "tags": [
      "서답형",
      "원의 방정식",
      "접선"
    ],
    "content": "점 $(3, 3)$에서 원 $(x-1)^2+(y+1)^2=4$에 그은 두 접선의 방정식을 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$x=3,\\ 3x-4y+3=0$",
    "solution": "원의 중심은 $(1, -1)$이고 반지름의 길이는 $2$이다.\n(i) 기울기가 존재하지 않는 직선 $x=3$과 원의 중심 $(1, -1)$ 사이의 거리는 $|3-1|=2$로 반지름과 같으므로 $x=3$은 접선이다.\n(ii) 기울기를 $m$이라 하면 접선의 방정식은 $y-3=m(x-3)$, 즉 $mx-y-3m+3=0$이다.\n원의 중심 $(1, -1)$에서 직선까지의 거리가 $2$이므로\n$\\dfrac{|m(1)-(-1)-3m+3|}{\\sqrt{m^2+1}}=2 \\implies |-2m+4|=2\\sqrt{m^2+1} \\implies |m-2|=\\sqrt{m^2+1}$\n양변을 제곱하면 $m^2-4m+4=m^2+1 \\implies 4m=3$, 즉 $m=\\dfrac{3}{4}$이다.\n따라서 접선의 방정식은 $y-3=\\dfrac{3}{4}(x-3)$, 즉 $3x-4y+3=0$이다.\n그러므로 구하는 두 접선의 방정식은 $x=3$과 $3x-4y+3=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 원 밖의 점에서 그은 두 접선(수직선 포함)의 방정식을 구하는 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 없는 접선 x=3 확인과 중심-직선 거리 공식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 중심 원에서 평행이동된 원으로 확장하고, 수평선 대신 수직선 $x=3$이 접선 중 하나가 되도록 설계했다.",
    "level": "중",
    "primaryMethod": "기울기가 없는 접선 $x=3$의 거리 $2$를 먼저 확인한 뒤, 기울기 $m$의 접선 $3x-4y+3=0$을 구한다.",
    "decisiveStep": "$m^2$항이 소거되어 $m=\\dfrac{3}{4}$ 하나만 나올 때 나머지 한 접선이 $x=3$임을 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "평행이동 원 밖 점 접선(수직선 포함)"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXT_PT_TWO_TANGENTS",
      "templateKey": "TPL_SHIFTED_CIRCLE_VERT_TANGENT",
      "why": "원 밖 점 두 접선(수직선 포함)"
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
            "term": "접선",
            "src": "stem",
            "quote": "두 접선의"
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
            "quote": "원 $(x-1)^2+(y+1)^2=4$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_효천고_1학기_기말_고1_유사2/q19-solution.plan.json",
    "solutionImage": "assets/images/22_효천고_1학기_기말_고1_유사2/q19-solution.svg",
    "templateKey": "TM_TANGENT_FROM_EXTERNAL_POINT",
    "problemTypeKey": "PT_CIRCLE_TANGENT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "방정식과 부등식 > 고차방정식",
    "tags": [
      "서답형",
      "사차방정식",
      "항등식"
    ],
    "content": "사차방정식 $x^4+3x^2+4=0$의 네 근을 $\\alpha, \\beta, \\gamma, \\delta$라 할 때, $(2+\\alpha)(2+\\beta)(2+\\gamma)(2+\\delta)$의 값을 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$32$",
    "solution": "사차방정식 $x^4+3x^2+4=0$의 네 근이 $\\alpha, \\beta, \\gamma, \\delta$이므로 항등식\n$x^4+3x^2+4=(x-\\alpha)(x-\\beta)(x-\\gamma)(x-\\delta)$가 성립한다.\n양변에 $x=-2$를 대입하면\n$(-2)^4+3(-2)^2+4=(-2-\\alpha)(-2-\\beta)(-2-\\gamma)(-2-\\delta)$\n$16+12+4=(-1)^4(2+\\alpha)(2+\\beta)(2+\\gamma)(2+\\delta)$\n따라서 $(2+\\alpha)(2+\\beta)(2+\\gamma)(2+\\delta)=32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식의 인수분해 항등식에 수치 대입을 적용해 식의 값을 구하는 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 작성과 x=-2 대입 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차방정식을 $x^4+3x^2+4=0$으로 바꾸고 네 인수의 부호 $(-1)^4=1$을 확인해 $32$를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "항등식 $x^4+3x^2+4=(x-\\alpha)(x-\\beta)(x-\\gamma)(x-\\delta)$에 $x=-2$를 대입한다.",
    "decisiveStep": "네 괄호에서 $-1$이 $4$번 묶여 나와 $(-1)^4=1$로 양수가 됨을 정확히 서술한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "사차방정식 네 근 항등식 수치대입"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUARTIC_PROD_EVAL",
      "templateKey": "TPL_BIQUAD_SUBST_NEG2",
      "why": "사차방정식 네 근 곱 항등식 수치대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4+3x^2+4=0$"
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
    "hold": "",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 연립이차부등식",
    "tags": [
      "서답형",
      "연립이차부등식",
      "자연수",
      "정수 개수"
    ],
    "content": "자연수 $n$에 대하여 연립부등식 $\\begin{cases} x^2-(n+1)x+n>0 \\\\ x^2-(3n+1)x+2n^2+n\\le 0 \\end{cases}$을 만족시키는 정수 $x$의 개수를 $f(n)$이라 할 때, $f(1)+f(2)+\\cdots+f(10)$의 값을 구하고 그 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$65$",
    "solution": "첫째 부등식은 $(x-1)(x-n)>0$이고, 둘째 부등식은 $(x-n)(x-2n-1)\\le 0$이므로 $n\\le x\\le 2n+1$이다.\n(i) $n=1$일 때: 첫째 부등식은 $(x-1)^2>0$, 즉 $x\\ne 1$이고 둘째 부등식은 $1\\le x\\le 3$이므로 공통 범위의 정수 $x$는 $2, 3$의 $2$개이다. ($f(1)=2$)\n(ii) $n\\ge 2$일 때: 첫째 부등식의 해는 $x<1$ 또는 $x>n$이고, 둘째 부등식의 해는 $n\\le x\\le 2n+1$이다.\n공통 범위는 $n<x\\le 2n+1$이므로 정수 $x$는 $n+1, n+2, \\dots, 2n+1$의 $(2n+1)-n=n+1$개이다. ($f(n)=n+1$)\n(i), (ii)에 의하여 모든 자연수 $n$에 대하여 $f(n)=n+1$이다.\n따라서 $f(1)+f(2)+\\cdots+f(10)=2+3+\\cdots+11=\\dfrac{10\\times(2+11)}{2}=65$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 매개변수를 포함한 연립이차부등식의 정수 해 개수 함수를 구해 합하는 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "n=1과 n>=2 분류, 정수 개수 도출 및 등차합 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n=1$일 때 중근 $(x-1)^2>0$이 되는 특수 경우를 반드시 분리해 서술한 뒤 $f(n)=n+1$을 도출하도록 심화했다.",
    "level": "최상",
    "primaryMethod": "두 부등식을 $(x-1)(x-n)>0$과 $(x-n)(x-2n-1)\\le 0$으로 인수분해해 $n=1$과 $n\\ge 2$로 나누어 푼다.",
    "decisiveStep": "$n=1$일 때 $(x-1)^2>0$은 $x\\ne 1$을 뜻하므로 $1\\le x\\le 3$과의 교집합에 $2, 3$이 남아 $f(1)=2$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "매개변수 n 연립부등식 정수 개수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_N_PARAM_SYSTEM_SUM",
      "templateKey": "TPL_N1_DOUBLE_ROOT_FN_SUM",
      "why": "자연수 n 연립이차부등식 f(n) 합"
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
            "term": "개수",
            "src": "stem",
            "quote": "개수를 $f(n)$"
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
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$"
          },
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
          }
        ]
      }
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8.0,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 방정식 > 평면좌표와 이차함수 최솟값",
    "tags": [
      "서답형",
      "평면좌표",
      "두 점 사이의 거리",
      "이차함수",
      "최솟값"
    ],
    "content": "점 $A$는 원점에서 출발하여 매초 $\\sqrt{5}$의 속력으로 직선 $y=2x$를 따라 $x$의 값이 양인 방향으로 움직이고, 점 $B$는 점 $(17, 0)$에서 매초 $3$의 속력으로 $x$축을 따라 왼쪽으로 움직인다. 점 $A$는 출발 신호와 동시에 출발하고, 점 $B$는 출발 신호 후 $1$초 후에 출발한다. 선분 $AB$의 길이가 최소가 되는 시각(출발 신호 후 몇 초인지)과 그때의 최솟값을 각각 구하시오. [8점]",
    "choices": [],
    "answer": "$4$초, $4\\sqrt{5}$",
    "solution": "출발 신호 후 $t$초 ($t\\ge 0$)일 때 점 $A$의 좌표를 $(a, 2a)$ ($a\\ge 0$)라 하면 $\\overline{OA}=\\sqrt{a^2+(2a)^2}=\\sqrt{5}a=\\sqrt{5}t$이므로 $A(t, 2t)$이다.\n한편 점 $B$는 $0\\le t<1$일 때 $(17, 0)$에 있고, $t\\ge 1$일 때 $(17-3(t-1), 0)=(20-3t, 0)$이다.\n(i) $0\\le t<1$일 때: $\\overline{AB}^2=(t-17)^2+(2t)^2=5t^2-34t+289$이므로 $t=1$에 가까워질수록 감소하며, $\\overline{AB}^2>5(1)-34+289=260$이다.\n(ii) $t\\ge 1$일 때: $\\overline{AB}^2=(t-(20-3t))^2+(2t)^2=(4t-20)^2+4t^2=20t^2-160t+400=20(t-4)^2+80$이다.\n따라서 $t=4$ ($\\ge 1$)일 때 $\\overline{AB}^2$의 최솟값은 $80$ ($<260$)이므로 선분 $AB$의 길이가 최소가 되는 시각은 출발 신호 후 $4$초이고, 최솟값은 $\\sqrt{80}=4\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시차를 두고 움직이는 두 동점 사이 거리의 최솟값과 시각을 이차함수로 구하는 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 매개화(0<=t<1, t>=1)와 이차함수 완전제곱식 최솟값 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $B$의 출발 시차를 $1$초 후, 속력을 매초 $3$으로 바꾸고 $0\\le t<1$ 구간과의 비교까지 서술하도록 심화했다.",
    "level": "최상",
    "primaryMethod": "시각 $t$에 대해 $A(t, 2t)$와 $B(20-3t, 0)$ ($t\\ge 1$)의 거리 제곱 $20(t-4)^2+80$의 최솟값을 구한다.",
    "decisiveStep": "$0\\le t<1$ 구간과 $t\\ge 1$ 구간을 구분하여 $t=4$초에서 전체 최솟값 $4\\sqrt{5}$가 나옴을 보인다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리 활용",
      "l4": "동점 거리 최솟값 이차함수 서답형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVING_PTS_MIN_DIST",
      "templateKey": "TPL_DELAYED_START_SPEED3",
      "why": "시차 출발 두 동점 거리 최솟값"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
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
            "term": "선분",
            "src": "stem",
            "quote": "선분 $AB$의",
            "evidenceType": "NONE"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_효천고_1학기_기말_고1_유사2/q22-solution.plan.json",
    "solutionImage": "assets/images/22_효천고_1학기_기말_고1_유사2/q22-solution.svg",
    "templateKey": "TPL_DISTANCE_SQSUM_MIN",
    "problemTypeKey": "PT_COORD_DISTANCE_OPTIMIZATION"
  }
];
