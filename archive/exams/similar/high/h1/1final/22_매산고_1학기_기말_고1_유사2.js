window.examTitle = "22_매산고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2022학년도 매산고 1학년 1학기 기말고사 유사2";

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
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-EQUATION_BASIC",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "해"
    ],
    "content": "이차부등식 $x^2+ax+b>0$의 해가 $x<-3$ 또는 $x>4$일 때, 두 상수 $a, b$에 대하여 $a-b$의 값은? [3.6점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "해가 $x<-3$ 또는 $x>4$이고 $x^2$의 계수가 $1$인 이차부등식은 $(x+3)(x-4)>0$, 즉 $x^2-x-12>0$이다.\n따라서 $a=-1$, $b=-12$이므로 $a-b=-1-(-12)=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "바깥 범위 해가 주어진 이차부등식의 계수를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해로부터 이차식 전개 및 계수 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "닫힌 구간($<0$) 해 대신 바깥 구간($>0$) 해를 제시하고 두 상수의 차 $a-b$를 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "해 $x<-3$ 또는 $x>4$에서 $(x+3)(x-4)>0$을 전개해 $a, b$를 구한다.",
    "decisiveStep": "부호에 유의해 $b=-12$일 때 $a-b=-1-(-12)=11$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "이차부등식의 해",
      "l4": "해가 주어진 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_INEQ_INVERSE",
      "templateKey": "TPL_OUTER_INTERVAL_COEFF_DIFF",
      "why": "high1.json H1-RPM-047: 바깥 구간 이차부등식 계수 역산"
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
            "quote": "두 상수 $a, b$"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 $x<-3$ 또는 $x>4$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "평행이동",
      "직선",
      "절편"
    ],
    "content": "직선 $ax-y+2=0$을 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 직선이 직선 $3x+2y-8=0$과 $x$축 위의 점에서 만날 때, 상수 $a$의 값은? [3.7점]",
    "choices": [
      "$-\\dfrac{5}{3}$",
      "$-\\dfrac{4}{3}$",
      "$-1$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "④",
    "solution": "직선 $ax-y+2=0$을 $x$축 방향으로 $1$, $y$축 방향으로 $-3$만큼 평행이동한 직선은\n$a(x-1)-(y+3)+2=0$, 즉 $ax-y-a-1=0$이다.\n한편 직선 $3x+2y-8=0$이 $x$축과 만나는 점의 좌표는 $\\left(\\dfrac{8}{3}, 0\\right)$이다.\n평행이동한 직선이 점 $\\left(\\dfrac{8}{3}, 0\\right)$을 지나므로 $\\dfrac{8}{3}a-a-1=0$, $\\dfrac{5}{3}a=1$에서 $a=\\dfrac{3}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 직선과 다른 직선의 교점이 x축 위에 있을 때 기울기를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 직선식과 x절편 대입만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 축을 $y$축에서 $x$축으로 바꾸어 $x$절편 $\\left(\\frac{8}{3}, 0\\right)$을 대입해 $a$를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "평행이동한 직선 $ax-y-a-1=0$에 직선 $3x+2y-8=0$의 $x$절편을 대입한다.",
    "decisiveStep": "$x$축 위 교점이므로 $y=0$을 대입해 $\\left(\\dfrac{8}{3}, 0\\right)$을 먼저 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "직선의 평행이동과 x축 위 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_TRANSLATION",
      "templateKey": "TPL_SHIFT_LINE_X_AXIS_MEET",
      "why": "high1.json H1-RPM-069: x축 위 교점 조건으로 전환"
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
            "quote": "평행이동",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $3x+2y-8=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_LINE_TRANSLATION",
    "templateKey": "TT_LINE_TRANSLATION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-074",
    "subUnit": "평행이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_BASIC",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "부등식",
      "완전제곱식",
      "실수"
    ],
    "content": "모든 실수 $x, y, z$에 대하여 항상 성립하는 부등식을 <보기>에서 있는 대로 고른 것은? [3.8점]\n<div class='q-box'><div><b>보기</b></div><div>ㄱ. $x^2-2x+2>0$</div><div>ㄴ. $x^2+xy+y^2\\ge 0$</div><div>ㄷ. $x^2+2xy+y^2<0$</div><div>ㄹ. $2(x^2+y^2+z^2-xy-yz-zx)\\ge 0$</div></div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "ㄱ. $x^2-2x+2=(x-1)^2+1>0$이므로 항상 성립한다. (참)\nㄴ. $x^2+xy+y^2=\\left(x+\\dfrac{y}{2}\\right)^2+\\dfrac{3}{4}y^2\\ge 0$이므로 항상 성립한다. (참)\nㄷ. $x^2+2xy+y^2=(x+y)^2\\ge 0$이므로 $<0$은 성립하지 않는다. (거짓)\nㄹ. $2(x^2+y^2+z^2-xy-yz-zx)=(x-y)^2+(y-z)^2+(z-x)^2\\ge 0$이므로 항상 성립한다. (참)\n따라서 항상 성립하는 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절대부등식 성립 여부를 완전제곱식 변형으로 판별하는 보기 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 보기의 완전제곱식 변형 판별만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄴ을 등호 포함($\\ge 0$)으로 바꾸어 $(0,0)$에서도 성립하는 참 명제로 전환하고 참인 보기가 3개가 되도록 재구성했다.",
    "level": "중",
    "primaryMethod": "각 식을 실수의 제곱의 합 꼴로 변형하여 부등호의 등호 포함 여부까지 판별한다.",
    "decisiveStep": "ㄴ이 $\\ge 0$이므로 $x=y=0$일 때도 성립하여 참임을 정확히 가린다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "항상 성립하는 부등식",
      "l4": "제곱의 합 절대부등식 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_CHECK",
      "templateKey": "TPL_SUM_OF_SQUARES_BOGI",
      "why": "high1.json H1-RPM-048: ㄴ 등호 포함 참 명제 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "항상 성립하는 부등식"
          }
        ],
        "method": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x, y, z$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": "TPL_ABSOLUTE_INEQUALITY_TRUTH_PROOF",
    "subUnit": "부등식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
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
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "삼각형",
      "무게중심",
      "거리"
    ],
    "content": "삼각형 $ABC$에서 $A(1, 4)$, $B(-5, 0)$이고 무게중심이 $G(1, 1)$일 때, 선분 $CG$의 길이는? [3.9점]",
    "choices": [
      "$4$",
      "$2\\sqrt{5}$",
      "$5$",
      "$3\\sqrt{3}$",
      "$2\\sqrt{10}$"
    ],
    "answer": "⑤",
    "solution": "점 $C$의 좌표를 $(x, y)$라 하면 무게중심 $G(1, 1)$이므로\n$\\dfrac{1+(-5)+x}{3}=1$, $\\dfrac{4+0+y}{3}=1$이다.\n따라서 $x-4=3$에서 $x=7$, $4+y=3$에서 $y=-1$이므로 $C(7, -1)$이다.\n그러므로 선분 $CG$의 길이는 $\\overline{CG}=\\sqrt{(7-1)^2+(-1-1)^2}=\\sqrt{36+4}=2\\sqrt{10}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 꼭짓점과 무게중심으로 세 번째 꼭짓점을 구한 뒤 거리를 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 역산과 거리 공식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $C$의 좌표만 구하던 문항을 점 $C$와 무게중심 $G$ 사이의 거리 $\\overline{CG}$까지 구하도록 한 단계 확장했다.",
    "level": "하",
    "primaryMethod": "무게중심 공식으로 $C$ 좌표를 구한 뒤 두 점 $C, G$ 사이의 거리를 계산한다.",
    "decisiveStep": "무게중심 좌표에서 $C$의 좌표를 먼저 확정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "무게중심 역산 후 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIANGLE_CENTROID",
      "templateKey": "TPL_CENTROID_VERTEX_AND_DIST",
      "why": "high1.json H1-RPM-055: 무게중심에서 꼭짓점까지 거리"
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
            "quote": "선분 $CG$의 길이",
            "evidenceType": "IMPLICIT"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심이 $G(1, 1)$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_DISTANCE_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-058",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "정수"
    ],
    "content": "방정식 $x^2+y^2-4x+2y+2k-3=0$이 반지름의 길이가 $2$ 이상인 원을 나타내도록 하는 모든 자연수 $k$의 값의 합은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "주어진 방정식을 표준형으로 변형하면 $(x-2)^2+(y+1)^2=8-2k$이다.\n반지름의 길이가 $2$ 이상인 원을 나타내려면 $8-2k\\ge 2^2=4$이어야 한다.\n따라서 $2k\\le 4$, 즉 $k\\le 2$이므로 자연수 $k$는 $1, 2$이고 그 합은 $1+2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 원의 반지름이 2 이상일 조건에서 자연수 k의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환 및 반지름 제곱 부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 원 존재 조건($r^2>0$)을 반지름 $2$ 이상 조건($r^2\\ge 4$)으로 강화하고 자연수 $k$의 합을 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "표준형으로 고친 뒤 우변 상수항이 $4$ 이상인 자연수 $k$를 구해 합산한다.",
    "decisiveStep": "반지름이 $2$ 이상이므로 $r^2\\ge 4$ 부등식을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "반지름 조건을 만족하는 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_EXISTENCE",
      "templateKey": "TPL_CIRCLE_MIN_RADIUS_NATURAL_SUM",
      "why": "high1.json H1-RPM-064: 반지름 2 이상 조건 자연수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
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
            "term": "원",
            "src": "stem",
            "quote": "원",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이가 $2$ 이상"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_CENTER_RADIUS",
    "rpmPrimaryRecordId": "H1-RPM-067",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
      "직선의 방정식",
      "실수"
    ],
    "content": "두 직선 $(k-5)x+2y+3=0$, $kx+(k-1)y-1=0$이 서로 수직일 때, 모든 실수 $k$의 값의 합은? [4.1점]",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "③",
    "solution": "두 직선이 서로 수직이므로 $(k-5)\\cdot k+2\\cdot(k-1)=0$이다.\n전개하면 $k^2-3k-2=0$이고 판별식 $D=9+8=17>0$이므로 서로 다른 두 실근을 가진다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $k$의 값의 합은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 두 직선의 수직 조건에서 모든 실수 매개변수 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 조건 aa'+bb'=0 이차방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 비교가 아닌 일반형 수직 조건 $aa'+bb'=0$을 이용해 이차방정식의 두 실수 해 합을 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "일반형 수직 조건 $aa'+bb'=0$을 전개해 $k$에 대한 이차방정식의 두 근의 합을 구한다.",
    "decisiveStep": "계수 $k$가 $0$이 되는 경우에도 일반형 수직 공식이 그대로 성립함을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "일반형 수직 조건 매개변수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_PERPENDICULAR",
      "templateKey": "TPL_GENERAL_PERP_PARAM_SUM",
      "why": "high1.json H1-RPM-061: 일반형 수직 조건 이차방정식 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "두 직선의 평행과 수직",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "대칭이동",
      "이차함수",
      "꼭짓점"
    ],
    "content": "포물선 $y=2(x-1)^2-3$을 직선 $x=3$에 대하여 대칭이동한 다음 직선 $y=1$에 대하여 대칭이동한 포물선의 방정식은? [4.2점]",
    "choices": [
      "$y=-2(x-5)^2-5$",
      "$y=-2(x-5)^2+1$",
      "$y=2(x-5)^2+5$",
      "$y=-2(x-5)^2+5$",
      "$y=2(x-5)^2-5$"
    ],
    "answer": "④",
    "solution": "포물선 $y=2(x-1)^2-3$의 꼭짓점은 $(1, -3)$이고 아래로 볼록하다.\n먼저 직선 $x=3$에 대하여 대칭이동하면 꼭짓점은 $(2\\cdot 3-1, -3)=(5, -3)$이고 볼록 방향은 변하지 않는다.\n다음으로 직선 $y=1$에 대하여 대칭이동하면 꼭짓점은 $(5, 2\\cdot 1-(-3))=(5, 5)$이고 위로 볼록으로 바뀐다.\n따라서 구하는 포물선의 방정식은 $y=-2(x-5)^2+5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선을 직선 x=p, y=q에 연쇄 대칭이동한 방정식을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점 대칭이동 및 이차항 부호 반전만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 포물선을 아래로 볼록으로 바꾸고 $x=3, y=1$ 연쇄 대칭이동 후 꼭짓점과 최고차항 부호를 모두 확인하게 했다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $(1, -3)$을 $x=3, y=1$에 차례로 대칭이동하고 $y=1$ 대칭 시 최고차항 부호를 반전한다.",
    "decisiveStep": "$y=1$에 대하여 대칭이동할 때 이차항 계수 $2$가 $-2$로 바뀜을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "포물선의 직선 x=p, y=q 대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARABOLA_REFLECT",
      "templateKey": "TPL_PARABOLA_XP_YQ_REFLECT",
      "why": "high1.json H1-RPM-070: 포물선 연쇄 직선 대칭이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "포물선",
            "evidenceType": "IMPLICIT"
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
            "term": "꼭짓점",
            "src": "solution",
            "quote": "꼭짓점",
            "evidenceType": "NAMED"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_GRAPH",
    "rpmPrimaryRecordId": "H1-RPM-078",
    "subUnit": "합성 변환",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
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
    "conceptClusterKey": "H15-SA-09-GEOMETRY_EQUATION",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "평면좌표",
      "외분"
    ],
    "content": "두 점 $A(-3, 2)$, $B(6, 5)$를 잇는 직선 $AB$ 위에 있고 $2\\overline{AB}=3\\overline{BC}$를 만족시키는 점 $C$ 중 $y$축 위에 있는 점의 좌표는? [4.4점]",
    "choices": [
      "$(0, 3)$",
      "$(0, 4)$",
      "$(0, 5)$",
      "$(0, 6)$",
      "$(0, 7)$"
    ],
    "answer": "①",
    "solution": "$2\\overline{AB}=3\\overline{BC}$에서 $\\overline{AB}:\\overline{BC}=3:2$이다.\n점 $C$는 직선 $AB$ 위의 점이므로 선분 $AB$를 $1:2$로 내분하는 점 또는 $5:2$로 외분하는 점이다.\n(i) $1:2$ 내분점: $\\left(\\dfrac{1\\cdot 6+2\\cdot(-3)}{1+2}, \\dfrac{1\\cdot 5+2\\cdot 2}{1+2}\\right)=(0, 3)$이다.\n(ii) $5:2$ 외분점: $\\left(\\dfrac{5\\cdot 6-2\\cdot(-3)}{5-2}, \\dfrac{5\\cdot 5-2\\cdot 2}{5-2}\\right)=(12, 7)$이다.\n따라서 $y$축 위에 있는 점 $C$의 좌표는 $(0, 3)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "길이 비 조건을 만족하는 직선 위 두 후보 점 중 y축 위 점을 찾는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1:2 내분점과 5:2 외분점 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표가 $(0, 3)$이 되는 $1:2$ 내분점과 제1사분면 외분점을 비교하여 $y$축 위의 점을 선별하도록 재구성했다.",
    "level": "중",
    "primaryMethod": "$\\overline{AB}:\\overline{BC}=3:2$를 만족하는 $1:2$ 내분점과 $5:2$ 외분점을 구해 $x=0$인 점을 찾는다.",
    "decisiveStep": "직선 $AB$ 위의 점이므로 내분($1:2$)과 외분($5:2$) 두 경우를 모두 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "길이 비를 만족하는 직선 위 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DIVIDE",
      "templateKey": "TPL_SEGMENT_RATIO_ON_Y_AXIS",
      "why": "high1.json H1-RPM-054: 3:2 길이 비 y축 위 점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "외분",
            "src": "solution",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "내분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $AB$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_BOTH",
    "rpmPrimaryRecordId": "H1-RPM-055",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-10-EQUATION_BASIC",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "절댓값",
      "직선",
      "실수"
    ],
    "content": "함수 $y=|4x|$의 그래프와 직선 $y=m(x+2)-4$가 서로 다른 두 점에서 만날 때, 실수 $m$의 값의 범위는 $a<m<b$이다. $a+b$의 값은? [4.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "직선 $y=m(x+2)-4$는 $m$의 값에 관계없이 정점 $P(-2, -4)$를 지난다.\n함수 $y=|4x|$의 그래프는 원점 $(0, 0)$을 꼭짓점으로 하고, $x\\ge 0$에서는 $y=4x$, $x<0$에서는 $y=-4x$이다.\n(i) 직선이 원점 $(0, 0)$을 지날 때의 기울기는 $\\dfrac{0-(-4)}{0-(-2)}=2$이다.\n(ii) 직선이 반직선 $y=4x$ ($x\\ge 0$)와 평행할 때의 기울기는 $4$이고, 반직선 $y=-4x$ ($x<0$)와 평행할 때의 기울기는 $-4$이다.\n점 $(-2, -4)$에서 원점을 지날 때보다 기울기가 크고($m>2$), 반직선 $y=4x$ ($x\\ge 0$)와 평행할 때보다 기울기가 작으면($m<4$) 두 반직선과 각각 한 점씩 총 두 점에서 만난다.\n따라서 $2<m<4$이므로 $a=2, b=4$이고 $a+b=2+4=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "V자 절댓값 그래프와 정점 통과 직선이 두 점에서 만날 기울기 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정점과 꼭짓점 연결 기울기 및 반직선 평행 기울기 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "V자 그래프 $y=|4x|$와 정점 $(-2, -4)$를 지나는 직선의 두 교점 조건을 경계 기울기로 판별하게 했다.",
    "level": "중상",
    "primaryMethod": "정점 $(-2, -4)$에서 꼭짓점 $(0, 0)$을 지나는 기울기와 두 반직선 평행 기울기를 비교한다.",
    "decisiveStep": "꼭짓점 통과 기울기 $2$와 오른쪽 반직선 평행 기울기 $4$ 사이에서 두 점에서 만남을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식 활용",
      "l4": "절댓값 그래프와 정점 직선 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_GRAPH_LINE",
      "templateKey": "TPL_V_GRAPH_TWO_INTERSECTIONS",
      "why": "high1.json H1-RPM-059: V자 그래프와 직선 2교점 범위"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $m$의 값의 범위"
          }
        ],
        "method": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=m(x+2)-4$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|4x|",
            "evidenceType": "IMPLICIT"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_INTERSECTION_CONDITION",
    "templateKey": "TPL_INTERSECTION_GRAPH_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-063",
    "subUnit": "방정식과 부등식의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.7,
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
      "넓이",
      "거리"
    ],
    "content": "두 원 $C_1: (x+1)^2+(y-1)^2=20$, $C_2: (x-2)^2+(y-5)^2=25$의 두 교점을 $A, B$라 하자. 원 $C_2$의 중심을 $O$라 할 때, 삼각형 $ABO$의 넓이는? [4.7점]",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "①",
    "solution": "두 원의 교점 $A, B$를 지나는 공통현의 방정식은\n$\\{(x+1)^2+(y-1)^2-20\\}-\\{(x-2)^2+(y-5)^2-25\\}=0$\n정리하면 $6x+8y-22=0$, 즉 $3x+4y-11=0$이다.\n원 $C_2$의 중심 $O(2, 5)$에서 직선 $3x+4y-11=0$까지의 거리 $d$는\n$d=\\dfrac{|3\\cdot 2+4\\cdot 5-11|}{\\sqrt{3^2+4^2}}=\\dfrac{15}{5}=3$이다.\n원 $C_2$의 반지름의 길이가 $5$이므로 공통현의 길이는 $\\overline{AB}=2\\sqrt{5^2-3^2}=8$이다.\n따라서 삼각형 $ABO$의 넓이는 $\\dfrac{1}{2}\\times 8\\times 3=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 원의 공통현과 한 원의 중심이 만드는 삼각형 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통현 방정식, 중심-직선 거리, 현의 길이 및 넓이 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심 거리 $5$, 높이 $3$, 반지름 $5$인 피타고라스 수로 공통현 길이 $8$과 넓이 $12$가 정수로 떨어지게 재구성했다.",
    "level": "중",
    "primaryMethod": "두 원의 방정식을 빼서 공통현의 방정식을 구한 뒤 중심 $O$까지의 거리와 현의 길이를 구한다.",
    "decisiveStep": "공통현 $3x+4y-11=0$과 중심 $(2, 5)$ 사이 거리 $3$에서 $\\overline{AB}=8$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "두 원의 교점을 지나는 직선",
      "l4": "공통현과 원의 중심 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_CIRCLES_CHORD",
      "templateKey": "TPL_COMMON_CHORD_TRIANGLE_AREA",
      "why": "high1.json H1-RPM-066: 공통현과 중심 삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_TRIANGLE_AREA"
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
            "quote": "삼각형 $ABO$의 넓이"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "까지의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $C_2$의 중심"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_TWO_CIRCLES",
    "templateKey": "TM_TWO_CIRCLES_COMMON_CHORD_LENGTH",
    "rpmPrimaryRecordId": "H1-RPM-073",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "이차함수",
      "정수",
      "판별식"
    ],
    "content": "함수 $y=-x^2+2ax-4$의 그래프가 이차함수 $y=ax^2-2x+3$의 그래프보다 항상 아래쪽에 있을 때, 모든 정수 $a$의 값의 합은? [4.7점]",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "모든 실수 $x$에 대하여 $-x^2+2ax-4<ax^2-2x+3$, 즉 $(a+1)x^2-2(a+1)x+7>0$이 항상 성립해야 한다.\n(i) $a=-1$일 때: $7>0$이므로 모든 실수 $x$에 대하여 항상 성립한다.\n(ii) $a\\ne -1$일 때: 이차항의 계수 $a+1>0$이고 판별식 $\\dfrac{D}{4}=(a+1)^2-7(a+1)<0$이어야 한다.\n$(a+1)(a-6)<0$에서 $-1<a<6$이다.\n(i), (ii)에 의하여 $-1\\le a<6$이므로 이차함수 조건상 $a\\ne 0$이므로 정수 $a$는 $-1,1,2,3,4,5$이고 그 합은 $14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수의 대소 관계 부등식이 항상 성립할 정수 조건을 판별식으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 부호 및 판별식 D<0 부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 대소 부등식을 세운 뒤 최고차항 계수 양수 조건과 판별식 $D<0$의 무리수 경계에서 정수를 추출하도록 했다.",
    "level": "중상",
    "primaryMethod": "부등식 $f(x)<g(x)$를 이항해 최고차항 양수 조건과 판별식 $D<0$을 연립한다.",
    "decisiveStep": "무리수 근의 근삿값으로 정수 경계를 정확히 가린다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "항상 성립하는 이차부등식",
      "l4": "두 함수 그래프 대소 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_FUNCS_INEQ",
      "templateKey": "TPL_PARABOLA_BELOW_PARABOLA",
      "why": "high1.json H1-RPM-048: 두 포물선 대소 항상 성립 정수 합"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $a$의 값의 합"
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
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-052",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "평행이동",
      "대칭이동",
      "넓이"
    ],
    "content": "구간 $[0,2]$에서 정의된 연속함수 $y=f(x)$의 그래프 $C$는 $0\\le y\\le 2$에 놓여 있다. 곡선 $C$를 $x$축에 대하여 대칭이동한 도형을 $C_1$, 곡선 $C$를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $-4$만큼 평행이동한 도형을 $C_2$, 곡선 $C$를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $2$만큼 평행이동한 도형을 $C_3$라 하자. $0\\le x\\le2$에서 $C$와 $C_1$ 사이의 넓이와 $2\\le x\\le4$에서 $C_2$와 $C_3$ 사이의 넓이의 합은? (단, 곡선 $C$는 두 점 $(0, 2), (2, 2)$를 지나고, 곡선 $C$와 $x$축, $x=0$, $x=2$로 둘러싸인 부분의 넓이는 $\\dfrac{7}{3}$이다.) [4.8점]",
    "choices": [
      "$15$",
      "$\\dfrac{46}{3}$",
      "$16$",
      "$\\dfrac{49}{3}$",
      "$\\dfrac{50}{3}$"
    ],
    "answer": "⑤",
    "solution": "$0\\le x\\le 2$에서 곡선 $C$와 $x$축, $x=0, x=2$로 둘러싸인 넓이가 $\\dfrac{7}{3}$이고 $C_1$은 $C$를 $x$축에 대하여 대칭이동한 도형이므로 $C$와 $C_1$으로 둘러싸인 부분의 넓이는 $2\\times\\dfrac{7}{3}=\\dfrac{14}{3}$이다.\n한편 $2\\le x\\le 4$에서 곡선 $C_3$은 $C$를 $x$축으로 $2$, $y$축으로 $2$만큼, $C_2$는 $C$를 $x$축으로 $2$, $y$축으로 $-4$만큼 평행이동한 것이므로, 임의의 $x\\in[2, 4]$에 대하여 두 곡선의 $y$좌표의 차는 항상 $2-(-4)=6$으로 일정하다.\n따라서 $C_2, C_3$과 두 직선 $x=2, x=4$로 둘러싸인 부분의 넓이는 가로가 $2$, 세로가 $6$인 직사각형의 넓이와 같으므로 $2\\times 6=12$이다.\n그러므로 두 부분의 넓이의 합은 $\\dfrac{14}{3}+12=\\dfrac{50}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동과 평행이동으로 만든 두 곡선 사이 영역의 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭 넓이 2배 및 평행이동 수직 간격 직사각형 넓이 합산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 폭을 $2$로 바꾸고 곡선 아래 넓이를 $\\frac{7}{3}$으로 두어 대칭 부분과 평행이동 부분 넓이 합 $\\frac{50}{3}$을 구하게 했다.",
    "level": "중상",
    "primaryMethod": "$[0, 2]$ 구간의 대칭 넓이 $\\dfrac{14}{3}$와 $[2, 4]$ 구간의 평행이동 간격 직사각형 넓이 $12$를 더한다.",
    "decisiveStep": "$C_3$과 $C_2$의 연직 거리가 곡선 모양과 무관하게 $2-(-4)=6$으로 일정함을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동과 대칭이동",
      "l4": "도형의 이동과 넓이 보존"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRANSFORM_AREA",
      "templateKey": "TPL_CURVE_REFLECT_SHIFT_AREA",
      "why": "high1.json H1-RPM-071: 곡선 이동 넓이 보존"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이의 합"
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "src": "stem",
            "quote": "평행이동",
            "evidenceType": "DIRECT"
          },
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_GRAPH",
    "rpmPrimaryRecordId": "H1-RPM-078",
    "subUnit": "합성 변환",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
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
      "원",
      "대칭이동",
      "최댓값",
      "거리"
    ],
    "content": "원 $(x-3)^2+(y-5)^2=4$ 위를 움직이는 점 $P(x, y)$를 직선 $y=x$에 대하여 대칭이동한 점을 $Q$라 하자. 점 $P$에서 $x$축에 내린 수선의 발을 $P'$, 점 $Q$에서 $x$축에 내린 수선의 발을 $Q'$이라 할 때, $|\\overline{PP'}-\\overline{QQ'}|$의 최댓값은? [4.8점]",
    "choices": [
      "$2+\\sqrt{2}$",
      "$2+2\\sqrt{2}$",
      "$4+\\sqrt{2}$",
      "$4+2\\sqrt{2}$",
      "$6+2\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "원 $(x-3)^2+(y-5)^2=4$ 위의 점 $P(x, y)$는 $1\\le x\\le 5$, $3\\le y\\le 7$을 만족시키므로 $x>0, y>0$이다.\n점 $P$를 직선 $y=x$에 대하여 대칭이동한 점은 $Q(y, x)$이므로 $\\overline{PP'}=y$, $\\overline{QQ'}=x$이다.\n따라서 $|\\overline{PP'}-\\overline{QQ'}|=|y-x|=\\sqrt{2}\\cdot\\dfrac{|x-y|}{\\sqrt{2}}$이다.\n여기서 $\\dfrac{|x-y|}{\\sqrt{2}}$는 원 위의 점 $P(x, y)$에서 직선 $x-y=0$까지의 거리이다.\n원의 중심 $(3, 5)$에서 직선 $x-y=0$까지의 거리는 $\\dfrac{|3-5|}{\\sqrt{2}}=\\sqrt{2}$이고 반지름이 $2$이므로,\n점 $P$에서 직선 $y=x$까지의 거리의 최댓값은 $\\sqrt{2}+2$이다.\n그러므로 $|\\overline{PP'}-\\overline{QQ'}|$의 최댓값은 $\\sqrt{2}(\\sqrt{2}+2)=2+2\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위 점과 y=x 대칭점의 x축 수선 길이 차 최댓값을 원과 직선 사이 거리로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "|y-x|를 직선 y=x까지의 거리의 sqrt(2)배로 해석하는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 중심을 직선 $y=x$에서 벗어난 $(3, 5)$로 이동시켜 중심에서 직선 $y=x$까지의 거리 $\\sqrt{2}$를 추가 고려하도록 심화했다.",
    "level": "상",
    "primaryMethod": "$|\\overline{PP'}-\\overline{QQ'}|=|y-x|$가 점 $P$에서 직선 $y=x$까지 거리의 $\\sqrt{2}$배임을 이용한다.",
    "decisiveStep": "중심 $(3, 5)$가 $y=x$ 위에 있지 않으므로 최대 거리가 $\\sqrt{2}+r$이 됨을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "원 위 점과 y=x 대칭점 수선 길이 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_YX_REFLECT_DIFF",
      "templateKey": "TPL_OFF_DIAG_CENTER_MAX_DIFF",
      "why": "high1.json H1-RPM-070: 중심 (3,5) 비대칭 원의 수선 길이 차 최댓값"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "까지의 거리",
            "evidenceType": "DIRECT"
          },
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-3)^2+(y-5)^2=4$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_DISTANCE",
    "rpmPrimaryRecordId": "H1-RPM-077",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.8,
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
      "직선"
    ],
    "content": "원 $x^2+y^2=12$ 밖의 한 점 $P\\left(2, \\dfrac{14}{3}\\right)$에서 이 원에 그은 두 접선의 두 접점을 $Q, R$이라 할 때, 두 점 $Q, R$을 지나는 직선의 방정식이 $ax+by+c=0$이다. $a+b+c$의 값은? (단, $a, b, c$는 최대공약수가 $1$인 정수이고 $a>0$이다.) [4.8점]",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "③",
    "solution": "원 $x^2+y^2=12$ 밖의 점 $P(x_1, y_1)$에서 그은 두 접선의 접점 $Q, R$을 지나는 직선(극선)의 방정식은 $x_1x+y_1y=12$이다.\n점 $P\\left(2, \\dfrac{14}{3}\\right)$을 대입하면 $2x+\\dfrac{14}{3}y=12$이다.\n양변에 $3$을 곱하면 $6x+14y=36$이고, $2$로 나누어 정리하면 $3x+7y-18=0$이다.\n$3, 7, -18$의 최대공약수가 $1$이고 $a=3>0$이므로 $a=3, b=7, c=-18$이다.\n따라서 $a+b+c=3+7-18=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 밖의 점에서 그은 두 접점(극선)을 지나는 직선의 방정식을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "극선 방정식 x_1 x + y_1 y = r^2 적용 및 정수 계수 정리만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "극선의 방정식을 이용해 분수 좌표를 기약 정수 계수 직선 방정식으로 정리하도록 변형했다.",
    "level": "중상",
    "primaryMethod": "원 밖의 점 $(x_1, y_1)$에 대한 극선 방정식 $x_1x+y_1y=r^2$을 적용해 최대공약수 $1$인 정수로 정리한다.",
    "decisiveStep": "분모와 공약수를 약분해 서로소인 정수 계수 $a, b, c$를 확정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "극선의 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POLAR_LINE",
      "templateKey": "TPL_CHORD_OF_CONTACT_LINE_EQ",
      "why": "high1.json H1-RPM-068: 극선의 방정식 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선의 방정식"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "두 접선",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_CONTACT_CHORD_LINE",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "기울기"
    ],
    "content": "직선 $x-y=4$ 위의 점 $P(a, b)$ ($ab\\ne 0$)에서 $x$축, $y$축에 내린 수선의 발을 각각 $Q, R$이라 하고, 점 $P$를 지나고 직선 $QR$에 수직인 직선을 $l$이라 하자. 직선 $l$이 점 $P$의 위치에 관계없이 항상 일정한 점 $(\\alpha, \\beta)$를 지날 때, $\\alpha^2+\\beta^2$의 값은? [4.9점]",
    "choices": [
      "$16$",
      "$20$",
      "$24$",
      "$28$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "점 $P(a, b)$에서 $x$축, $y$축에 내린 수선의 발은 각각 $Q(a, 0)$, $R(0, b)$이다.\n직선 $QR$의 기울기는 $\\dfrac{b-0}{0-a}=-\\dfrac{b}{a}$이므로 이에 수직인 직선 $l$의 기울기는 $\\dfrac{a}{b}$이다.\n점 $P(a, b)$를 지나고 기울기가 $\\dfrac{a}{b}$인 직선 $l$의 방정식은\n$y-b=\\dfrac{a}{b}(x-a)$, 즉 $ax-by-(a^2-b^2)=0$이다.\n점 $P(a, b)$가 직선 $x-y=4$ 위의 점이므로 $a-b=4$이고, $a^2-b^2=(a-b)(a+b)=4(a+b)$이다.\n이를 대입하면 $ax-by-4(a+b)=0$, 즉 $a(x-4)-b(y+4)=0$이다.\n따라서 $a, b$의 값에 관계없이 항상 점 $(4, -4)$를 지나므로 $\\alpha=4, \\beta=-4$이고 $\\alpha^2+\\beta^2=16+16=32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수선의 발 연결 직선에 수직인 직선이 항상 지나는 정점을 항등식으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 역수 직선식 도출 및 a-b=4 대입 항등식 정리만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $P$의 자취를 $x+y=c$에서 $x-y=4$로 바꾸어 $a^2-b^2=4(a+b)$ 인수분해로 정점 $(4, -4)$를 구하도록 변형했다.",
    "level": "중상",
    "primaryMethod": "직선 $l: ax-by-(a^2-b^2)=0$에 $a-b=4$를 대입해 $a, b$에 관한 항등식으로 정점을 구한다.",
    "decisiveStep": "$a^2-b^2=(a-b)(a+b)=4(a+b)$로 치환하여 $a(x-4)-b(y+4)=0$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "정점을 지나는 직선",
      "l4": "수직 직선의 정점과 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FIXED_POINT_LINE",
      "templateKey": "TPL_FOOT_PERP_LINE_FIXED_POINT",
      "why": "high1.json H1-RPM-061: x-y=4 위 점 수선 직선 정점"
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $l$"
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
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_FAMILY_COMMON_POINT",
    "templateKey": "TPL_LINE_FAMILY_COMMON_POINT_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-063",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "단답형",
      "연립부등식",
      "이차부등식",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases}x^2-11x+18<0\\\\x^2-(a+3)x+3a\\le 0\\end{cases}$을 만족시키는 정수 $x$가 $4$개일 때, 실수 $a$의 값의 범위를 구하시오. [4점]",
    "choices": [],
    "answer": "$6\\le a<7$",
    "solution": "첫 번째 부등식 $x^2-11x+18<0$은 $(x-2)(x-9)<0$이므로 $2<x<9$이다. (정수 $3, 4, 5, 6, 7, 8$)\n두 번째 부등식 $(x-3)(x-a)\\le 0$에서 정수 해가 $4$개가 되려면 $a\\ge 3$이어야 하고, 해는 $3\\le x\\le a$이다.\n공통 범위 $3\\le x\\le a$ (단, $a<9$) 안에 정수가 $4$개 포함되려면 정수 해가 $3, 4, 5, 6$이어야 하므로 $6\\le a<7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 a가 포함된 연립이차부등식의 정수 해 개수 조건으로 실수 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차부등식 인수분해 및 정수 경계 등호 판별만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "하한 경계가 $3$이 되도록 이차식을 바꾸고 $4$개 정수 해가 들어가기 위한 실수 $a$의 경계 등호를 판별하게 했다.",
    "level": "중상",
    "primaryMethod": "두 부등식을 인수분해한 뒤 공통 범위 $3\\le x\\le a$에 정수 $4$개가 들어가는 $a$의 범위를 구한다.",
    "decisiveStep": "닫힌 구간 $3\\le x\\le a$이므로 $a=6$일 때 $4$개, $a=7$일 때 $5$개가 되어 $6\\le a<7$임을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "정수 해 개수 조건 실수 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_QUAD_INEQ",
      "templateKey": "TPL_PARAM_INTERVAL_EXACT_INT_COUNT",
      "why": "high1.json H1-RPM-050: 정수 4개 실수 a 범위"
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
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값의 범위"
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
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$가 $4$개"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "직선의 방정식",
    "tags": [
      "단답형",
      "직사각형",
      "거리",
      "직선의 방정식"
    ],
    "content": "가로의 길이가 $12$, 세로의 길이가 $10$인 직사각형 $ABCD$가 있다. 선분 $CD$의 중점을 $M$이라 하고, 대각선 $AC$ 위의 한 점 $P$에서 세 직선 $BC, DC, AM$에 내린 수선의 발을 각각 $Q, R, S$라 하자. 점 $P$가 $\\overline{PQ}=\\overline{PS}$를 만족시킬 때, 선분 $PR$의 길이를 구하시오. (단, $\\overline{AB}=10, \\overline{BC}=12$이다.) [5점]",
    "choices": [],
    "answer": "$\\dfrac{72}{19}$",
    "solution": "꼭짓점 $B$를 원점 $(0, 0)$, 변 $BC$를 $x$축, 변 $BA$를 $y$축 위에 놓으면 $A(0, 10)$, $B(0, 0)$, $C(12, 0)$, $D(12, 10)$, 중점 $M(12, 5)$이다.\n대각선 $AC$의 방정식은 $y=-\\dfrac{5}{6}x+10$이므로 점 $P$의 좌표를 $\\left(t, 10-\\dfrac{5}{6}t\\right)$ ($0<t<12$)라 하자.\n(i) 직선 $BC$ ($y=0$)까지의 거리: $\\overline{PQ}=10-\\dfrac{5}{6}t$.\n(ii) 직선 $AM$의 방정식은 $5x+12y-120=0$이므로 $\\overline{PS}=\\dfrac{\\left|5t+12\\left(10-\\dfrac{5}{6}t\\right)-120\\right|}{\\sqrt{5^2+12^2}}=\\dfrac{5t}{13}$이다.\n$\\overline{PQ}=\\overline{PS}$에서 $10-\\dfrac{5}{6}t=\\dfrac{5}{13}t$, $2=\\left(\\dfrac{1}{6}+\\dfrac{1}{13}\\right)t=\\dfrac{19}{78}t$이므로 $t=\\dfrac{156}{19}$이다.\n따라서 직선 $DC$ ($x=12$)까지의 거리 $\\overline{PR}=12-t=12-\\dfrac{156}{19}=\\dfrac{72}{19}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직사각형 ABCD의 대각선 AC 위 점 P에서 변 BC, DC와 선분 AM에 내린 수선의 발 Q, R, S 도형이 필요함",
      "constructionSpec": {
        "type": "euclidean_geometry",
        "rectangle": {
          "width": 12,
          "height": 10,
          "vertices": [
            "A",
            "B",
            "C",
            "D"
          ]
        },
        "points": {
          "M": [
            12,
            5
          ],
          "P": [
            8.21,
            3.16
          ],
          "Q": [
            8.21,
            0
          ],
          "R": [
            12,
            3.16
          ]
        },
        "segments": [
          [
            "A",
            "C"
          ],
          [
            "A",
            "M"
          ],
          [
            "P",
            "Q"
          ],
          [
            "P",
            "R"
          ],
          [
            "P",
            "S"
          ]
        ]
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "점 B를 원점으로 둔 좌표축 설정과 직선 AM의 수선 PS 길이를 나타내는 보조선이 필요함",
      "constructionSpec": {
        "type": "coordinate_geometry",
        "axes": true,
        "labels": {
          "B": "(0,0)",
          "A": "(0,10)",
          "C": "(12,0)",
          "M": "(12,5)"
        }
      }
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가로 $12$, 세로 $10$으로 두어 $\\triangle ADM$이 $5:12:13$ 직각삼각형이 되게 재설계하고 좌표화 및 점-직선 거리 등식을 풀도록 심화했다.",
    "level": "최상",
    "primaryMethod": "점 $B$를 원점으로 좌표평면에 놓고 $P\\left(t, 10-\\dfrac{5}{6}t\\right)$에 대하여 $\\overline{PQ}=\\overline{PS}$ 방정식을 푼다.",
    "decisiveStep": "직선 $AM: 5x+12y-120=0$까지의 거리 분모가 $13$임을 이용해 $t=\\dfrac{156}{19}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "직사각형 도형의 좌표화와 거리 등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RECT_COORD_DIST",
      "templateKey": "TPL_RECT_DIAG_POINT_PERP_5_12_13",
      "why": "high1.json H1-RPM-062: 5:12:13 직각삼각형 직사각형 좌표화"
    },
    "crossConceptKeys": [
      "CC_INTERNAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "까지의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "method": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 $ABCD$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "중점",
            "src": "stem",
            "quote": "중점을 $M$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_CONDITION_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "단답형",
      "원",
      "접선",
      "기울기",
      "최댓값",
      "최솟값"
    ],
    "content": "원 $x^2+y^2=1$ 위의 한 점 $P$와 원 $(x-4)^2+(y-3)^2=1$ 위의 한 점 $Q$에 대하여 두 점 $P, Q$를 지나는 직선의 기울기를 $k$라 할 때, $k$의 최댓값과 최솟값의 곱을 구하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{5}{12}$",
    "solution": "두 원의 반지름의 길이가 모두 $1$로 같고 두 원의 중심은 각각 $(0, 0)$, $(4, 3)$이다.\n두 점 $P, Q$를 지나는 직선의 기울기 $k$가 최대 또는 최소가 될 때는 직선 $PQ$가 두 원의 공통내접선일 때이다.\n공통내접선은 두 원의 중심의 중점 $M\\left(2, \\dfrac{3}{2}\\right)$을 지나므로 직선의 방정식을 $y-\\dfrac{3}{2}=k(x-2)$, 즉 $kx-y-2k+\\dfrac{3}{2}=0$이라 하자.\n원점 $(0, 0)$에서 이 직선까지의 거리가 반지름 $1$이므로\n$\\dfrac{\\left|-2k+\\dfrac{3}{2}\\right|}{\\sqrt{k^2+1}}=1$, 양변을 제곱하면 $4k^2-6k+\\dfrac{9}{4}=k^2+1$이다.\n정리하면 $3k^2-6k+\\dfrac{5}{4}=0$, 즉 $12k^2-24k+5=0$이다.\n따라서 근과 계수의 관계에 의하여 $k$의 최댓값과 최솟값의 곱은 $\\dfrac{5}{12}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 합동 원 위의 두 점을 잇는 직선 기울기의 최댓값과 최솟값 곱을 공통내접선으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점 통과 공통내접선 방정식과 근과 계수의 관계만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 번째 원의 중심을 $(4, 3)$으로 옮겨 두 공통내접선 기울기가 모두 양수가 되어 그 곱이 양수 $\\frac{5}{12}$가 되도록 변형했다.",
    "level": "상",
    "primaryMethod": "기울기의 최댓값·최솟값이 두 중심의 중점 $\\left(2, \\dfrac{3}{2}\\right)$을 지나는 공통내접선에서 나옴을 이용한다.",
    "decisiveStep": "중점 통과 직선 $kx-y-2k+\\dfrac{3}{2}=0$과 원점 거리 $1$에서 $12k^2-24k+5=0$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "두 원 위 점 직선 기울기 최대·최소 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_CIRCLES_SLOPE_EXTREMUM",
      "templateKey": "TPL_COMMON_INTERNAL_TANGENT_SLOPE_PROD",
      "why": "high1.json H1-RPM-068: 공통내접선 기울기 최대·최소 곱"
    },
    "crossConceptKeys": [
      "CC_POINT_LINE_DISTANCE",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값"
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
            "term": "기울기",
            "src": "stem",
            "quote": "기울기"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2=1$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_TWO_CIRCLES",
    "templateKey": "TM_TWO_CIRCLES_COMMON_TANGENT",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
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
      "거리"
    ],
    "content": "좌표평면 위에 세 원 $x^2+y^2=36$, $(x-3)^2+y^2=9$, $(x-2)^2+y^2=4$가 있다. 직선 $y=mx-6$이 세 원과 만나는 점을 모두 합쳐 서로 다른 점이 정확히 네 개가 되도록 하는 실수 $m$의 값의 범위를 모두 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$\\dfrac{3}{4}<m<1$ 또는 $1<m<\\dfrac{4}{3}$",
    "solution": "세 원을 각각 $C_1: x^2+y^2=36$, $C_2: (x-3)^2+y^2=9$, $C_3: (x-2)^2+y^2=4$라 하자.\n직선 $l: mx-y-6=0$은 $m$의 값에 관계없이 원 $C_1$ 위의 점 $(0, -6)$을 지나므로 $m\\ne 0$일 때 원 $C_1$과 항상 서로 다른 두 점에서 만난다.\n원 $C_2$의 중심 $(3, 0)$과 직선 $l$ 사이의 거리는 $\\dfrac{|3m-6|}{\\sqrt{m^2+1}}$이므로 $C_2$와 서로 다른 두 점에서 만날 조건은\n$\\dfrac{|3m-6|}{\\sqrt{m^2+1}}<3$, $(3m-6)^2<9(m^2+1)$, $-36m+36<9$, 즉 $m>\\dfrac{3}{4}$이다.\n원 $C_3$의 중심 $(2, 0)$과 직선 $l$ 사이의 거리는 $\\dfrac{|2m-6|}{\\sqrt{m^2+1}}$이므로 $C_3$과 만나지 않을 조건은\n$\\dfrac{|2m-6|}{\\sqrt{m^2+1}}>2$, $(2m-6)^2>4(m^2+1)$, $-24m+36>4$, 즉 $m<\\dfrac{4}{3}$이다.\n한편 원 $C_1$과 원 $C_2$는 점 $(6, 0)$에서 접하므로 직선 $l$이 점 $(6, 0)$을 지나는 경우($m=1$)에는 교점이 겹쳐 서로 다른 교점이 $3$개뿐이다.\n(또한 $m=\\dfrac{3}{4}$이나 $m=\\dfrac{4}{3}$일 때는 교점이 각각 $3$개, $5$개이다.)\n또 $C_1,C_3$은 공통점이 없고 $C_2,C_3$은 직선 $l$이 지나지 않는 $(0,0)$에서만 접한다. 따라서 $m>4/3$이면 교점은 $6$개이고 $m<3/4$이면 최대 $2$개이다. 따라서 세 원과의 서로 다른 교점이 네 개가 되도록 하는 실수 $m$의 값의 범위는 $\\dfrac{3}{4}<m<1$ 또는 $1<m<\\dfrac{4}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 원과 정점을 지나는 직선의 서로 다른 교점 개수가 4개일 기울기 범위를 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 원의 중심-직선 거리 부등식 및 접점 (6,0) 중복 제외 판별만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 $6, 3, 2$인 세 원으로 재구성하여 $C_2$ 교차($m>\\frac{3}{4}$), $C_3$ 비접촉($m<\\frac{4}{3}$), $C_1$·$C_2$ 공통 접점 $(6, 0)$ 제외($m\\ne 1$)를 모두 논증하게 했다.",
    "level": "최상",
    "primaryMethod": "직선이 $C_1$과는 항상 2점($m\\ne 0$)에서 만남을 보이고 $C_2$와 2점, $C_3$과 0점 조건에서 공통 접점 $(6, 0)$ 통과 기울기 $m=1$을 제외한다.",
    "decisiveStep": "두 원 $C_1, C_2$가 $(6, 0)$에서 내접하므로 $m=1$일 때 교점이 $3$개로 줄어듦을 제외한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "세 원과 직선의 교점 개수 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_THREE_CIRCLES_LINE_INTERSECT",
      "templateKey": "TPL_THREE_CIRCLES_FOUR_POINTS_M",
      "why": "high1.json H1-RPM-066: 세 원과 직선 4교점 범위 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $m$의 값의 범위"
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
            "quote": "세 원"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-068",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "서술형",
      "삼각형",
      "내분",
      "외분",
      "넓이"
    ],
    "content": "좌표평면 위의 한 직선 위에 있지 않은 서로 다른 세 점 $A, B, C$에 대하여 두 선분 $AB$, $CA$를 $1:k$로 내분하는 점을 각각 $P, Q$라 하고, 두 선분 $AB$, $CA$를 $1:k$로 외분하는 점을 각각 $P', Q'$이라 하자. 두 삼각형 $APQ$, $AP'Q'$의 넓이를 각각 $S_1, S_2$라 할 때, $9S_1=2S_2$가 되도록 하는 $1$보다 큰 실수 $k$의 값을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$\\dfrac{11+6\\sqrt{2}}{7}$",
    "solution": "삼각형 $ABC$의 넓이를 $S$라 하자.\n(i) 점 $P$는 선분 $AB$를 $1:k$로 내분하므로 $\\overline{AP}=\\dfrac{1}{k+1}\\overline{AB}$이고,\n점 $Q$는 선분 $CA$를 $1:k$로 내분하므로 $\\overline{AQ}=\\dfrac{k}{k+1}\\overline{AC}$이다.\n따라서 $S_1=\\dfrac{1}{k+1}\\cdot\\dfrac{k}{k+1}S=\\dfrac{k}{(k+1)^2}S$이다.\n(ii) $k>1$이므로 점 $P'$은 선분 $AB$를 $1:k$로 외분하여 $\\overline{AP'}=\\dfrac{1}{k-1}\\overline{AB}$이고,\n점 $Q'$은 선분 $CA$를 $1:k$로 외분하여 $\\overline{AQ'}=\\dfrac{k}{k-1}\\overline{AC}$이다.\n따라서 $S_2=\\dfrac{1}{k-1}\\cdot\\dfrac{k}{k-1}S=\\dfrac{k}{(k-1)^2}S$이다.\n$9S_1=2S_2$에서 $\\dfrac{9k}{(k+1)^2}S=\\dfrac{2k}{(k-1)^2}S$이므로 $9(k-1)^2=2(k+1)^2$이다.\n전개하여 정리하면 $9k^2-18k+9=2k^2+4k+2$, 즉 $7k^2-22k+7=0$이다.\n근의 공식에 의하여 $k=\\dfrac{11\\pm\\sqrt{121-49}}{7}=\\dfrac{11\\pm 6\\sqrt{2}}{7}$이고 $k>1$이므로 $k=\\dfrac{11+6\\sqrt{2}}{7}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "내분점과 외분점으로 만든 두 삼각형의 넓이 비 방정식을 세워 k를 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내분·외분 길이 비와 넓이 비 공식 및 이차방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비 조건을 $9S_1=2S_2$로 바꾸어 $7k^2-22k+7=0$에서 $k>1$인 해 $\\frac{11+6\\sqrt{2}}{7}$을 도출하도록 했다.",
    "level": "최상",
    "primaryMethod": "내분·외분 길이 비로 $S_1=\\dfrac{k}{(k+1)^2}S$, $S_2=\\dfrac{k}{(k-1)^2}S$를 구해 넓이 비 등식을 푼다.",
    "decisiveStep": "선분 $CA$의 $1:k$ 내분점·외분점이므로 $A$로부터의 거리가 각각 $\\dfrac{k}{k+1}\\overline{AC}$, $\\dfrac{k}{k-1}\\overline{AC}$임을 정확히 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "내분·외분 삼각형 넓이 비 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIANGLE_DIV_AREA_RATIO",
      "templateKey": "TPL_INT_EXT_DIV_AREA_RATIO_K",
      "why": "high1.json H1-RPM-054: 9S1=2S2 내분·외분 넓이 비 서술형"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "COND_LOWER_BOUND"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$1$보다 큰 실수 $k$의 값"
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
            "term": "넓이",
            "src": "stem",
            "quote": "넓이"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_APPLICATION",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  }
];
