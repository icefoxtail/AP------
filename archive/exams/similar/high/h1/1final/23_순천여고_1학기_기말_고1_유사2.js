window.examTitle = "23_순천여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2023학년도 순천여고 1학년 1학기 기말고사 유사2";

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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "수직선",
      "거리"
    ],
    "content": "수직선 위의 두 점 $A(2a-1)$, $B(5)$ 사이의 거리가 $6$일 때, 모든 실수 $a$의 값의 합은? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "수직선 위의 두 점 $A(2a-1)$, $B(5)$ 사이의 거리가 $6$이므로 $|(2a-1)-5|=6$, 즉 $|2a-6|=6$이다.\n따라서 $2a-6=6$ 또는 $2a-6=-6$이므로 $a=6$ 또는 $a=0$이다.\n그러므로 모든 실수 $a$의 값의 합은 $6+0=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 위 일차식 좌표와 정점 사이의 거리가 주어졌을 때 실수 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $A$의 좌표를 일차식 $2a-1$로 두어 절댓값 방정식을 한 단계 더 풀도록 변형했다.",
    "level": "하",
    "primaryMethod": "$|2a-6|=6$을 풀어 두 실수 $a=0, 6$을 구한 뒤 합산한다.",
    "decisiveStep": "$2a-6=\\pm 6$에서 두 해를 모두 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "수직선 위의 두 점 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_NUMBER_LINE_LINEAR_DIST",
      "why": "high1.json H1-RPM-053: 수직선 일차식 좌표 거리 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "수직선",
            "src": "stem",
            "quote": "수직선"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_DISTANCE_UNKNOWN",
    "rpmPrimaryRecordId": "H1-RPM-053",
    "subUnit": "좌표와 거리",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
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
      "절편"
    ],
    "content": "$x$절편이 $6$, $y$절편이 $3$인 직선이 점 $(a, -2)$를 지날 때, $a$의 값은? [3.6점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$x$절편이 $6$, $y$절편이 $3$인 직선의 방정식은 $\\dfrac{x}{6}+\\dfrac{y}{3}=1$이다.\n이 직선이 점 $(a, -2)$를 지나므로 $\\dfrac{a}{6}+\\dfrac{-2}{3}=1$이다.\n따라서 $\\dfrac{a}{6}=\\dfrac{5}{3}$에서 $a=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x절편과 y절편이 주어진 직선 위 미지 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절편형 직선 방정식 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점이 주어지던 직선 식을 x·y절편이 주어진 직선으로 바꾸어 절편형 방정식을 바로 활용하도록 변형했다.",
    "level": "하",
    "primaryMethod": "절편형 직선 $\\dfrac{x}{6}+\\dfrac{y}{3}=1$에 $(a, -2)$를 대입해 $a$를 구한다.",
    "decisiveStep": "$\\dfrac{a}{6}-\\dfrac{2}{3}=1$에서 $a=10$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 절편이 주어진 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_INTERCEPTS_PASSING_POINT",
      "why": "high1.json H1-RPM-059: 절편형 직선과 지나는 점 좌표 역산"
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
            "quote": "직선"
          }
        ],
        "method": [
          {
            "term": "절편",
            "src": "stem",
            "quote": "$x$절편이 $6$, $y$절편이 $3$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS",
    "rpmPrimaryRecordId": "H1-RPM-060",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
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
      "넓이"
    ],
    "content": "양수 $a$에 대하여 점 $(a, -2)$를 $x$축, $y$축, 원점에 대하여 대칭이동한 점을 각각 $P, Q, R$이라 할 때, 삼각형 $PQR$의 넓이가 $32$이다. 이때 $a$의 값은? [3.6점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "점 $(a, -2)$를 $x$축, $y$축, 원점에 대하여 대칭이동한 점은 각각 $P(a, 2)$, $Q(-a, -2)$, $R(-a, 2)$이다.\n선분 $PR$의 길이는 $a-(-a)=2a$이고, 선분 $QR$의 길이는 $2-(-2)=4$이며 $\\overline{PR}\\perp\\overline{QR}$이다.\n따라서 삼각형 $PQR$의 넓이는 $\\dfrac{1}{2}\\cdot 2a\\cdot 4=4a=32$이므로 $a=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 대칭점이 이루는 직각삼각형의 넓이에서 원래 점의 좌표를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭점 좌표 도출과 직각삼각형 넓이 역산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표에서 넓이를 구하는 순방향 문항을 넓이 $32$가 주어졌을 때 양수 $a$를 역산하는 문제로 전환했다.",
    "level": "하",
    "primaryMethod": "세 대칭점 $P, Q, R$이 직각삼각형을 이룸을 이용해 $4a=32$에서 $a$를 구한다.",
    "decisiveStep": "밑변 $2a$, 높이 $4$인 직각삼각형 넓이 식 $4a=32$를 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "점의 대칭이동과 넓이 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_REFLECTION_POINT",
      "templateKey": "TPL_THREE_REFLECTIONS_AREA_INVERSE",
      "why": "high1.json H1-RPM-070: 대칭이동 삼각형 넓이 역산"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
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
          }
        ],
        "given": [
          {
            "term": "원점",
            "src": "stem",
            "quote": "원점"
          },
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_MULTI",
    "rpmPrimaryRecordId": "H1-RPM-076",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "평행"
    ],
    "content": "두 직선 $ax+y-3=0$, $4x+(a+3)y+6=0$이 만나지 않도록 하는 모든 상수 $a$의 값의 합은? [3.6점]",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "두 직선이 만나지 않으려면 서로 평행(일치 제외)해야 하므로 $\\dfrac{a}{4}=\\dfrac{1}{a+3}\\ne\\dfrac{-3}{6}$이어야 한다.\n$\\dfrac{a}{4}=\\dfrac{1}{a+3}$에서 $a^2+3a-4=0$, $(a+4)(a-1)=0$이므로 $a=-4$ 또는 $a=1$이다.\n$a=-4$일 때 $\\dfrac{-4}{4}=-1\\ne -\\dfrac{1}{2}$이고, $a=1$일 때 $\\dfrac{1}{4}\\ne -\\dfrac{1}{2}$이므로 두 값 모두 일치하지 않고 평행하다.\n따라서 모든 상수 $a$의 값의 합은 $-4+1=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 두 직선이 평행할 조건에서 일치 제외 확인 후 상수 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 평행 비례식과 이차방정식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 기울기 비교 대신 일반형 계수 비 $\\frac{a}{a'}=\\frac{b}{b'}\\ne\\frac{c}{c'}$로 전환하여 두 해의 일치 제외 검증까지 요구했다.",
    "level": "중",
    "primaryMethod": "일반형 두 직선의 평행 조건 $\\dfrac{a}{4}=\\dfrac{1}{a+3}\\ne -\\dfrac{1}{2}$을 푼다.",
    "decisiveStep": "$a=-4, 1$ 모두 상수항 비 $-\\dfrac{1}{2}$과 다름을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "일반형 두 직선의 평행 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_PARALLEL",
      "templateKey": "TPL_GENERAL_FORM_PARALLEL_SUM",
      "why": "high1.json H1-RPM-061: 일반형 평행 조건과 일치 제외 검증"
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
            "quote": "모든 상수 $a$의 값의 합"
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
    "templateKey": "TPL_RELATION_PARALLEL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-061",
    "subUnit": "두 직선의 평행과 수직",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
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
      "넓이",
      "중심"
    ],
    "content": "원 $x^2+y^2+4x-6y+k=0$의 중심의 좌표를 $(a, b)$라 하고 이 원의 넓이가 $16\\pi$일 때, $a+b+k$의 값은? (단, $k$는 상수) [3.6점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "③",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x+2)^2+(y-3)^2=13-k$이다.\n따라서 중심의 좌표는 $(-2, 3)$이므로 $a=-2$, $b=3$이다.\n원의 넓이가 $16\\pi$이므로 반지름의 제곱 $r^2=13-k=16$에서 $k=-3$이다.\n그러므로 $a+b+k=-2+3+(-3)=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 넓이 조건에서 일반형 상수항 k와 중심 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 표준형 변환과 원 넓이 등식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 직접 구하던 문항을 원의 넓이 $16\\pi$로부터 일반형의 미지 상수 $k$를 역산하도록 전환했다.",
    "level": "하",
    "primaryMethod": "표준형 $(x+2)^2+(y-3)^2=13-k$에서 $13-k=16$으로 $k$를 구한다.",
    "decisiveStep": "넓이 $16\\pi$에서 $r^2=16$을 바로 연결해 $k=-3$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "원의 넓이와 일반형 미지계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_STANDARD",
      "templateKey": "TPL_CIRCLE_AREA_TO_CONST_K",
      "why": "high1.json H1-RPM-064: 원의 넓이에서 일반형 상수 k 역산"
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
            "term": "중심",
            "src": "stem",
            "quote": "중심의 좌표"
          }
        ],
        "method": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2+4x-6y+k=0$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "원의 넓이가 $16\\pi$"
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
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "근과계수의관계",
      "거리"
    ],
    "content": "점 $(1, -3)$을 지나고 $x$축과 $y$축에 동시에 접하는 두 원이 있다. 이 두 원의 중심 사이의 거리는? [4점]",
    "choices": [
      "$2\\sqrt{3}$",
      "$2\\sqrt{6}$",
      "$3\\sqrt{3}$",
      "$4\\sqrt{2}$",
      "$4\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "점 $(1, -3)$은 제4사분면 위의 점이므로 $x$축과 $y$축에 동시에 접하는 원의 중심을 $(r, -r)$ ($r>0$), 반지름을 $r$이라 하면 원의 방정식은 $(x-r)^2+(y+r)^2=r^2$이다.\n점 $(1, -3)$을 대입하면 $(1-r)^2+(-3+r)^2=r^2$, 즉 $r^2-8r+10=0$이다.\n이 이차방정식의 두 근을 $r_1, r_2$라 하면 근과 계수의 관계에 의하여 $r_1+r_2=8$, $r_1r_2=10$이다.\n두 원의 중심 $(r_1, -r_1)$, $(r_2, -r_2)$ 사이의 거리는\n$\\sqrt{(r_1-r_2)^2+(-r_1+r_2)^2}=\\sqrt{2(r_1-r_2)^2}=\\sqrt{2\\{(r_1+r_2)^2-4r_1r_2\\}}=\\sqrt{2(64-40)}=\\sqrt{48}=4\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제4사분면에서 x, y축에 동시 접하는 두 원의 중심 사이 거리를 근과 계수의 관계로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사분면 부호 판별 및 근과 계수의 관계 거리 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면에서 반지름 합을 묻던 문항을 제4사분면 조건과 두 원의 중심 사이 거리($\\sqrt{2}|r_1-r_2|$) 계산으로 진화시켰다.",
    "level": "중",
    "primaryMethod": "중심을 $(r, -r)$로 두고 대입해 얻은 $r^2-8r+10=0$에서 근과 계수의 관계로 중심 거리를 구한다.",
    "decisiveStep": "제4사분면이므로 중심이 $(r, -r)$임을 놓치지 않고 두 중심 사이 거리 $\\sqrt{2}|r_1-r_2|$를 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "축에 동시에 접하는 원의 중심 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT_AXES",
      "templateKey": "TPL_BOTH_AXES_CENTER_DIST",
      "why": "high1.json H1-RPM-065: 제4사분면 동시 접원 중심 사이 거리"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "중심 사이의 거리"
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
            "term": "원",
            "src": "stem",
            "quote": "두 원"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_MULTI_LINE_TANGENT",
    "subUnit": "원의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "판별식",
      "정수"
    ],
    "content": "이차부등식 $x^2-2ax+3a+4>0$이 모든 실수 $x$에 대하여 성립하도록 하는 정수 $a$의 개수는? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "이차부등식 $x^2-2ax+3a+4>0$이 모든 실수 $x$에 대하여 성립하려면 이차방정식 $x^2-2ax+3a+4=0$의 판별식 $D$가 $D<0$이어야 한다.\n$\\dfrac{D}{4}=(-a)^2-(3a+4)=a^2-3a-4<0$\n$(a-4)(a+1)<0$이므로 $-1<a<4$이다.\n따라서 만족시키는 정수 $a$는 $0, 1, 2, 3$으로 모두 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항상 성립하는 이차부등식의 판별식 조건에서 정수 개수를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "엄격한 부등호 판별식 D<0 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호 포함 부등식($\\ge 0$, 최댓값)을 엄격한 부등식($>0$, 정수 개수)으로 바꾸어 경계 등호 제외 여부를 판별하게 했다.",
    "level": "하",
    "primaryMethod": "$D/4=a^2-3a-4<0$을 풀어 $-1<a<4$ 안의 정수를 센다.",
    "decisiveStep": "$>0$ 조건이므로 $D<0$이 되어 양 끝 $-1, 4$가 제외됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "항상 성립하는 이차부등식",
      "l4": "D<0 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_INEQ_ALWAYS",
      "templateKey": "TPL_ALWAYS_POS_STRICT_INT_COUNT",
      "why": "high1.json H1-RPM-048: 엄격한 부등식 D<0 정수 개수"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS",
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$의 개수"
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
            "quote": "이차부등식"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_GLOBAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-047",
    "subUnit": "이차부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "평면좌표",
      "수직이등분선",
      "직선"
    ],
    "content": "두 점 $A(2, -1)$, $B(6, 3)$에서 같은 거리에 있고 직선 $2x+y-5=0$ 위에 있는 점을 $P(\\alpha, \\beta)$라 할 때, $\\alpha\\beta$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "⑤",
    "solution": "두 점 $A(2, -1)$, $B(6, 3)$에서 같은 거리에 있는 점 $P$는 선분 $AB$의 수직이등분선 위에 있다.\n선분 $AB$의 중점은 $(4, 1)$이고 직선 $AB$의 기울기는 $\\dfrac{3-(-1)}{6-2}=1$이므로 수직이등분선의 방정식은\n$y=-(x-4)+1=-x+5$이다.\n점 $P(\\alpha, \\beta)$가 두 직선 $y=-x+5$와 $2x+y-5=0$ 위에 모두 있으므로 연립하면\n$2x+(-x+5)-5=0$에서 $x=0$, $y=5$이다.\n따라서 $\\alpha=0$, $\\beta=5$이므로 $\\alpha\\beta=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직이등분선과 주어진 직선의 교점 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직이등분선 도출 및 연립일차방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 등식 대입 대신 수직이등분선과 일반형 직선 $2x+y-5=0$의 교점으로 $\\alpha\\beta$를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "선분 $AB$의 수직이등분선 $y=-x+5$와 직선 $2x+y-5=0$을 연립한다.",
    "decisiveStep": "같은 거리에 있는 점의 자취가 수직이등분선임을 이용해 교점 $(0, 5)$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "수직이등분선과 직선의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_EQUIDISTANT_LINE_INTERSECTION",
      "why": "high1.json H1-RPM-053: 수직이등분선과 일반형 직선 교점"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $2x+y-5=0$"
          }
        ],
        "method": [
          {
            "term": "수직이등분선",
            "src": "solution",
            "quote": "수직이등분선",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "같은 거리에 있고"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PERP_BISECTOR",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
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
      "대칭이동",
      "거리"
    ],
    "content": "직선 $x+2y-3=0$을 원점에 대하여 대칭이동한 직선이 원 $(x-a)^2+(y-2)^2=13$과 만나는 두 점을 $A, B$라 하자. $\\overline{AB}=6$일 때, 모든 실수 $a$의 값의 곱은? [4점]",
    "choices": [
      "$23$",
      "$25$",
      "$27$",
      "$29$",
      "$31$"
    ],
    "answer": "④",
    "solution": "직선 $x+2y-3=0$을 원점에 대하여 대칭이동한 직선의 방정식은 $(-x)+2(-y)-3=0$, 즉 $x+2y+3=0$이다.\n원 $(x-a)^2+(y-2)^2=13$의 중심 $(a, 2)$에서 이 직선까지의 거리를 $d$라 하면, 반지름의 길이가 $\\sqrt{13}$이고 현의 길이 $\\overline{AB}=6$이므로\n$d=\\sqrt{(\\sqrt{13})^2-3^2}=\\sqrt{13-9}=2$이다.\n점과 직선 사이의 거리 공식에 의하여 $\\dfrac{|a+2\\cdot 2+3|}{\\sqrt{1^2+2^2}}=2$, 즉 $|a+7|=2\\sqrt{5}$이다.\n양변을 제곱하면 $a^2+14a+49=20$, $a^2+14a+29=0$이다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $a$의 값의 곱은 $29$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원점 대칭이동된 직선과 원의 현의 길이가 주어졌을 때 미지 중심 좌표의 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원점 대칭 직선 식, 현의 길이 피타고라스, 근과 계수의 관계만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름($\\overline{AB}=2r$) 조건을 일반 현($\\overline{AB}=6<2\\sqrt{13}$)으로 바꾸어 피타고라스 거리 $d=2$와 두 $a$값의 곱을 구하도록 진화시켰다.",
    "level": "중",
    "primaryMethod": "원점 대칭 직선 $x+2y+3=0$까지 거리 $d=\\sqrt{13-3^2}=2$를 세워 $a$에 대한 이차방정식을 푼다.",
    "decisiveStep": "현의 절반 $3$과 반지름 $\\sqrt{13}$에서 중심-직선 거리 $d=2$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "현의 길이와 대칭 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_CHORD",
      "templateKey": "TPL_REFLECTED_LINE_CHORD_PRODUCT",
      "why": "high1.json H1-RPM-066: 지름 대신 일반 현 길이와 두 중심 좌표 곱"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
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
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원점",
            "src": "stem",
            "quote": "원점"
          },
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-a)^2+(y-2)^2=13$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH",
    "rpmPrimaryRecordId": "H1-RPM-069",
    "subUnit": "원과 직선·원의 교점",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_BASIC",
    "category": "고차방정식",
    "tags": [
      "객관식",
      "삼차방정식",
      "근과계수의관계",
      "켤레복소수"
    ],
    "content": "삼차방정식 $x^3-3x^2+5x-3=0$의 서로 다른 두 허근을 $\\alpha, \\beta$라 할 때, $\\alpha\\overline{\\beta}+\\overline{\\alpha}\\beta$의 값은? (단, $\\overline{\\alpha}, \\overline{\\beta}$는 각각 $\\alpha, \\beta$의 켤레복소수이다.) [4점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "$f(x)=x^3-3x^2+5x-3$이라 하면 $f(1)=1-3+5-3=0$이므로 조립제법에 의하여\n$(x-1)(x^2-2x+3)=0$이다.\n이차방정식 $x^2-2x+3=0$의 판별식 $\\dfrac{D}{4}=1-3=-2<0$이므로 두 허근 $\\alpha, \\beta$는 이 이차방정식의 두 근이다.\n계수가 실수이므로 $\\overline{\\alpha}=\\beta$, $\\overline{\\beta}=\\alpha$가 성립한다.\n따라서 $\\alpha\\overline{\\beta}+\\overline{\\alpha}\\beta=\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=2$, $\\alpha\\beta=3$이므로\n$\\alpha^2+\\beta^2=2^2-2\\cdot 3=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 두 허근의 켤레 성질과 대칭식 값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 인수분해, 켤레근 성질, 근과 계수의 관계만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수계수 삼차방정식의 인수정리 인수분해와 켤레허근 $\\overline{\\alpha}=\\beta$ 성질을 결합해 $\\alpha^2+\\beta^2$을 구하도록 구성했다.",
    "level": "중",
    "primaryMethod": "$x=1$로 인수분해한 이차식 $x^2-2x+3=0$에서 $\\overline{\\alpha}=\\beta$를 이용해 $\\alpha^2+\\beta^2$을 계산한다.",
    "decisiveStep": "$\\overline{\\alpha}=\\beta$, $\\overline{\\beta}=\\alpha$이므로 식이 $\\alpha^2+\\beta^2$으로 바뀜을 파악한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 켤레근",
      "l4": "두 허근의 켤레와 대칭식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CUBIC_COMPLEX_ROOTS",
      "templateKey": "TPL_CUBIC_CONJUGATE_ALPHA_BETA",
      "why": "high1.json H1-RPM-039: 삼차방정식 인수분해와 켤레허근 대칭식"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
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
            "term": "허근",
            "src": "stem",
            "quote": "두 허근"
          },
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "켤레복소수"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039",
    "subUnit": "고차방정식의 풀이",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 방정식",
    "standardUnitOrder": 7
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "외분",
      "기울기"
    ],
    "content": "두 점 $A(-2, 4)$, $B(4, -2)$를 이은 선분 $AB$를 $1:2$로 외분하는 점을 $C$라 하자. 직선 $ax+by+18=0$이 직선 $AB$에 수직이고 점 $C$를 지날 때, 상수 $a, b$에 대하여 $a-b$의 값은? [4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "선분 $AB$를 $1:2$로 외분하는 점 $C$의 좌표는\n$C\\left(\\dfrac{1\\cdot 4-2\\cdot(-2)}{1-2}, \\dfrac{1\\cdot(-2)-2\\cdot 4}{1-2}\\right)=(-8, 10)$이다.\n직선 $AB$의 기울기는 $\\dfrac{-2-4}{4-(-2)}=-1$이므로 이에 수직인 직선의 기울기는 $1$이다.\n점 $C(-8, 10)$을 지나고 기울기가 $1$인 직선은 $y=(x+8)+10=x+18$, 즉 $x-y+18=0$이다.\n상수항이 $+18$로 일치하므로 $a=1$, $b=-1$이고 $a-b=1-(-1)=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외분점을 지나고 원래 선분에 수직인 직선의 계수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "외분점 공식과 수직 기울기 직선식 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분점을 $1:2$ 외분점으로 전환하고 계수의 차 $a-b$를 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "외분점 $C(-8, 10)$과 직선 $AB$에 수직인 기울기 $1$로 직선을 세워 계수를 비교한다.",
    "decisiveStep": "$1:2$ 외분점 분모 $1-2=-1$의 부호 처리로 $C(-8, 10)$을 정확히 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "외분점을 지나는 수직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_PERPENDICULAR",
      "templateKey": "TPL_EXT_DIV_PERP_LINE",
      "why": "high1.json H1-RPM-061: 내분점에서 1:2 외분점으로 전환"
    },
    "crossConceptKeys": [
      "CC_EXTERNAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $ax+by+18=0$"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "$1:2$로 외분하는 점",
            "evidenceType": "DIRECT"
          },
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
    "hold": "",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_PERPENDICULAR",
    "rpmPrimaryRecordId": "H1-RPM-062",
    "subUnit": "직선의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "평행이동",
      "원",
      "정수"
    ],
    "content": "직선 $2x-y+1=0$을 $x$축의 방향으로 $k$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 직선이 원 $(x-1)^2+(y+1)^2=5$와 만나도록 하는 정수 $k$의 개수는? [4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "직선 $2x-y+1=0$을 $x$축 방향으로 $k$만큼, $y$축 방향으로 $-2$만큼 평행이동한 직선의 방정식은\n$2(x-k)-(y+2)+1=0$, 즉 $2x-y-2k-1=0$이다.\n이 직선이 중심이 $(1, -1)$이고 반지름의 길이가 $\\sqrt{5}$인 원과 만나려면 중심과 직선 사이의 거리가 $\\sqrt{5}$ 이하이어야 한다.\n$\\dfrac{|2\\cdot 1-(-1)-2k-1|}{\\sqrt{2^2+(-1)^2}}\\le\\sqrt{5}$에서 $|2-2k|\\le 5$이다.\n$-5\\le 2k-2\\le 5$이므로 $-\\dfrac{3}{2}\\le k\\le\\dfrac{7}{2}$이다.\n따라서 정수 $k$는 $-1, 0, 1, 2, 3$으로 모두 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동량 k가 포함된 직선과 원의 교차 조건으로 정수 k 개수를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직선 평행이동 및 점-직선 거리 부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지 평행이동량 $k$를 $y$축에서 $x$축 방향으로 옮겨 계수 $-2k$가 들어가도록 변형했다.",
    "level": "중",
    "primaryMethod": "평행이동 직선 $2x-y-2k-1=0$과 중심 $(1, -1)$ 사이 거리가 $\\sqrt{5}$ 이하임을 푼다.",
    "decisiveStep": "$|2-2k|\\le 5$에서 분수 경계 $-\\dfrac{3}{2}\\le k\\le\\dfrac{7}{2}$ 안의 정수를 센다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "평행이동 직선과 원의 교차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_INTERSECT",
      "templateKey": "TPL_SHIFTED_LINE_CIRCLE_INT_K",
      "why": "high1.json H1-RPM-066: x축 평행이동량 k로 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$의 개수"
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
            "quote": "원 $(x-1)^2+(y+1)^2=5$"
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
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "거리",
      "최댓값"
    ],
    "content": "점 $A(4, -2)$와 직선 $k(x-y+1)+(2x+y-4)=0$ 사이의 거리의 최댓값은? (단, $k$는 실수이다.) [4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "직선 $k(x-y+1)+(2x+y-4)=0$은 실수 $k$의 값에 관계없이 두 직선 $x-y+1=0$과 $2x+y-4=0$의 교점을 지난다.\n두 식을 연립하면 $3x-3=0$에서 $x=1$, $y=2$이므로 정점은 $P(1, 2)$이다.\n정점 $P(1, 2)$를 지나는 직선과 점 $A(4, -2)$ 사이의 거리가 최대가 될 때는 직선이 선분 $AP$와 수직일 때이며, 그때의 거리의 최댓값은 선분 $AP$의 길이와 같다.\n따라서 최댓값은 $\\overline{AP}=\\sqrt{(4-1)^2+(-2-2)^2}=\\sqrt{9+16}=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점을 지나는 직선과 외부 정점 사이의 거리 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 정점 추출 및 두 점 사이의 거리 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대신 점 $A(4, -2)$를 기준으로 정점 $P(1, 2)$를 찾아 선분 $AP$의 거리 최댓값을 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "$k$에 관한 항등식으로 정점 $P(1, 2)$를 구한 뒤 거리 최댓값 $\\overline{AP}$를 계산한다.",
    "decisiveStep": "점 $A$와 정점 $P$를 잇는 선분에 수직일 때 거리가 $\\overline{AP}$로 최대임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "정점을 지나는 직선과 거리의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FIXED_POINT_LINE_DIST",
      "templateKey": "TPL_POINT_TO_PENCIL_MAX_DIST",
      "why": "high1.json H1-RPM-062: 원점 대신 일반 점 (4,-2) 기준 거리 최댓값"
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "거리의 최댓값"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$k$는 실수"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_DISTANCE_EXTREMUM",
    "templateKey": "TPL_DISTANCE_EXTREMUM_SINGLE_POINT",
    "rpmPrimaryRecordId": "H1-RPM-065",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_EQUATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_EQUATION",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "삼각형",
      "넓이",
      "내분",
      "외분"
    ],
    "content": "좌표평면 위에 세 점 $A(0, 0)$, $B(6, 0)$, $C(3, 6)$이 있다. 직선 $AB$ 위의 점 $D$에 대하여 점 $D$를 지나고 직선 $BC$에 평행한 직선이 직선 $AC$와 만나는 점을 $E$라 하자. 삼각형 $ABC$와 삼각형 $ADE$의 넓이의 비가 $4:1$이 되도록 하는 모든 점 $D$의 $x$좌표의 합은? (단, 점 $D$는 점 $A$도 아니고 점 $B$도 아니다.) [4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "직선 $DE$와 직선 $BC$가 평행하므로 $\\triangle ABC\\sim\\triangle ADE$이다.\n두 삼각형의 넓이의 비가 $4:1$이므로 닮음비는 $\\overline{AB}:\\overline{AD}=2:1$이다.\n즉 $\\overline{AD}=\\dfrac{1}{2}\\overline{AB}=\\dfrac{1}{2}\\cdot 6=3$이다.\n점 $D$는 직선 $AB$($x$축) 위의 점이므로 원점 $A(0, 0)$으로부터 거리가 $3$인 점은 $D(3, 0)$과 $D(-3, 0)$의 두 개가 있다.\n따라서 모든 점 $D$의 $x$좌표의 합은 $3+(-3)=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "닮음 삼각형 넓이 비에서 직선 위 두 가능한 점의 좌표를 모두 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 비의 제곱근인 닮음비와 직선 위 양방향 거리 점 판별만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비 $4:1$에서 닮음비 $2:1$을 도출하고 선분 위 점(내분)뿐 아니라 반대쪽 연장선 위 점(외분)까지 합산하도록 했다.",
    "level": "중상",
    "primaryMethod": "$\\triangle ABC\\sim\\triangle ADE$의 넓이 비 $4:1$에서 $\\overline{AD}=\\dfrac{1}{2}\\overline{AB}=3$을 구해 양방향 좌표를 찾는다.",
    "decisiveStep": "점 $D$가 선분 $AB$가 아닌 '직선 $AB$' 위의 점이므로 $(-3, 0)$도 가능함을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "평행선 닮음과 직선 위 점의 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SIMILAR_TRIANGLE_COORD",
      "templateKey": "TPL_AREA_RATIO_LINE_TWO_POINTS",
      "why": "high1.json H1-RPM-054: 넓이 비 4:1과 직선 위 양방향 점 x좌표 합"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_SIMILARITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$와 삼각형 $ADE$"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이의 비가 $4:1$",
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
    "problemTypeKey": "PT_COORD_TRIANGLE_AREA",
    "templateKey": "TPL_AREA_POINT",
    "subUnit": "도형의 방정식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "평면좌표",
    "standardUnitOrder": 9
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
    "content": "원 $x^2+y^2=10$과 두 점 $A(1, 3)$, $B(3, -1)$이 있다. 삼각형 $ABC$의 넓이가 최대가 되도록 원 위의 점 $C$를 잡을 때, 점 $C$에서의 접선의 방정식을 $y=ax+b$라 하자. $a^2+b^2$의 값은? [4점]",
    "choices": [
      "$50$",
      "$52$",
      "$54$",
      "$56$",
      "$58$"
    ],
    "answer": "③",
    "solution": "두 점 $A(1, 3)$, $B(3, -1)$을 지나는 직선 $AB$의 방정식은 기울기가 $\\dfrac{-1-3}{3-1}=-2$이므로 $y=-2(x-1)+3$, 즉 $2x+y-5=0$이다.\n삼각형 $ABC$의 넓이가 최대가 되려면 점 $C$가 직선 $AB$에서 가장 멀리 떨어져 있어야 하므로 점 $C$에서의 접선은 직선 $AB$와 평행하고 원점 $O$에서 직선 $AB$의 반대쪽 반원에 위치한다.\n직선 $AB$에 평행한 접선의 방정식을 $y=-2x+b$라 하면 원점 $(0, 0)$에서의 거리가 반지름 $\\sqrt{10}$이므로\n$\\dfrac{|b|}{\\sqrt{2^2+1^2}}=\\sqrt{10}$에서 $|b|=5\\sqrt{2}$, $b=\\pm 5\\sqrt{2}$이다.\n원점과 직선 $2x+y-5=0$의 위치 관계에서 직선 $2x+y+5\\sqrt{2}=0$이 더 멀리 있으므로 $a=-2$, $b=-5\\sqrt{2}$이다.\n따라서 $a^2+b^2=(-2)^2+(-5\\sqrt{2})^2=4+50=54$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이 최대 조건에서 원 위 점의 접선 방정식 계수 제곱 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직선 AB와 평행한 접선 거리 공식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $AB$의 두 점 좌표를 $x^2+y^2=10$ 위의 점으로 바꾸고 기울기·절편 제곱 합 $a^2+b^2$을 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "직선 $AB$에 평행한 접선 $y=-2x+b$와 원점 사이 거리가 $\\sqrt{10}$임을 이용한다.",
    "decisiveStep": "원점 반대쪽 접선 $b=-5\\sqrt{2}$를 택하고 $a^2+b^2=4+50=54$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "삼각형 넓이 최대와 평행 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TPL_MAX_TRIANGLE_PARALLEL_TANGENT",
      "why": "high1.json H1-RPM-067: 넓이 최대 접선 계수 제곱 합"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선의 방정식"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가 최대",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2=10$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE",
    "rpmPrimaryRecordId": "H1-RPM-071",
    "subUnit": "원과 접선",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "원의 방정식",
    "standardUnitOrder": 11
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "거리",
      "최솟값"
    ],
    "content": "직선 $y=mx$ ($m>0$)가 직선 $3x+4y-15=0$과 만나는 점을 $P$라 할 때, 원점 $O$와 점 $P$를 지름의 양 끝점으로 하는 원을 $C$라 하자. 원 $C$의 둘레의 길이가 최소가 되도록 하는 $m$의 값을 $m_0$, 이때 원 $C$의 둘레의 길이의 최솟값을 $L$이라 할 때, $\\dfrac{L}{\\pi}+m_0$의 값은? [4.4점]",
    "choices": [
      "$\\dfrac{13}{3}$",
      "$\\dfrac{14}{3}$",
      "$5$",
      "$\\dfrac{16}{3}$",
      "$\\dfrac{17}{3}$"
    ],
    "answer": "①",
    "solution": "원 $C$의 지름이 $\\overline{OP}$이므로 원 $C$의 둘레의 길이가 최소가 되려면 $\\overline{OP}$의 길이가 최소여야 한다.\n점 $P$는 직선 $3x+4y-15=0$ 위의 점이므로 $\\overline{OP}$의 최솟값은 원점 $O(0, 0)$에서 직선 $3x+4y-15=0$까지의 거리와 같다.\n즉 지름의 최솟값은 $\\dfrac{|-15|}{\\sqrt{3^2+4^2}}=3$이므로 둘레의 길이의 최솟값은 $L=3\\pi$이다.\n이때 직선 $OP$는 직선 $3x+4y-15=0$ (기울기 $-\\dfrac{3}{4}$)과 수직이므로 $m_0=\\dfrac{4}{3}$이다.\n따라서 $\\dfrac{L}{\\pi}+m_0=3+\\dfrac{4}{3}=\\dfrac{13}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원점과 직선 위 점 P를 지름으로 하는 원의 둘레 최솟값과 그때의 기울기를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수선의 발 최소 거리 및 수직 기울기 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 넓이 최솟값을 둘레의 길이 최솟값으로 바꾸고 $\\frac{L}{\\pi}+m_0$의 합을 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "지름 $\\overline{OP}$의 최솟값이 원점-직선 거리 $3$임을 이용해 $L=3\\pi$와 수직 기울기 $m_0=\\dfrac{4}{3}$을 구한다.",
    "decisiveStep": "$OP$가 직선 $3x+4y-15=0$과 수직일 때 지름이 최소임을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "지름 최솟값과 수직 기울기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_DIAMETER_MIN",
      "templateKey": "TPL_ORIGIN_TO_LINE_CIRCUMFERENCE_MIN",
      "why": "high1.json H1-RPM-064: 넓이 대신 둘레 최솟값과 기울기 합"
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_SLOPE"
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
            "quote": "둘레의 길이의 최솟값"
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
            "term": "원점",
            "src": "stem",
            "quote": "원점 $O$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-064",
    "subUnit": "직선 사이의 거리와 각",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "직선의 방정식",
    "standardUnitOrder": 10
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "대칭이동",
      "거리",
      "최솟값"
    ],
    "content": "좌표평면 위에 세 점 $A(2, 3)$, $B(1, -2)$, $C(7, 0)$이 있다. $x$축 위의 점 $P$와 $y$축 위의 점 $Q$에 대하여 $\\overline{BP}\\perp\\overline{CP}$일 때, $\\overline{AQ}+\\overline{QP}$의 최솟값은? [4.4점]",
    "choices": [
      "$2\\sqrt{2}$",
      "$\\sqrt{10}$",
      "$3\\sqrt{2}$",
      "$2\\sqrt{5}$",
      "$3\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "$x$축 위의 점 $P$의 좌표를 $(p, 0)$이라 하자.\n$\\overline{BP}\\perp\\overline{CP}$이므로 피타고라스 정리(또는 두 직선의 기울기 곱 $-1$, 수직 벡터)에 의하여 $(p-1)(p-7)+(0+2)(0-0)=0$, 즉 $(p-1)(p-7)=0$에서 $p=1$ 또는 $p=7$이다.\n$p=7$이면 $P=C$이므로 선분 $CP$가 길이 $0$이 되어 수직 조건을 만족하는 점으로 볼 수 없다. 따라서 $P(1, 0)$이다. 점 $A(2, 3)$을 $y$축에 대하여 대칭이동한 점을 $A'(-2, 3)$이라 하면\n$\\overline{AQ}+\\overline{QP}=\\overline{A'Q}+\\overline{QP}\\ge\\overline{A'P}=\\sqrt{(1-(-2))^2+(0-3)^2}=3\\sqrt{2}$이다.\n따라서 $\\overline{AQ}+\\overline{QP}$의 최솟값은 $3\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직 조건으로 x축 위 점 P의 후보를 결정한 뒤 y축 대칭이동으로 최단 경로 길이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 조건 p=1, 7 판별과 y축 대칭 최단거리 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $C$를 $x$축 위에 두어 $\\overline{BP}\\perp\\overline{CP}$를 만족하는 $P$가 $p=1, 7$ 두 개가 나오도록 하고 둘 중 최솟값을 비교하게 했다.",
    "level": "중상",
    "primaryMethod": "$\\overline{BP}\\perp\\overline{CP}$에서 $P(1, 0), (7, 0)$을 구하고 $A$를 $y$축 대칭해 두 거리를 비교한다.",
    "decisiveStep": "$(p-1)(p-7)=0$에서 $p=1$과 $p=7$ 두 후보를 모두 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동을 이용한 최단 거리",
      "l4": "수직 조건과 축 대칭 최단 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SHORTEST_PATH_REFLECT",
      "templateKey": "TPL_PERP_CANDIDATES_Y_REFLECT_MIN",
      "why": "high1.json H1-RPM-070: 수직 조건 두 후보 비교와 y축 대칭 최단거리"
    },
    "crossConceptKeys": [
      "CC_PERPENDICULAR_SLOPE"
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
            "quote": "최솟값"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "solution",
            "quote": "대칭이동",
            "evidenceType": "NAMED"
          }
        ],
        "given": [],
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.4,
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
      "기울기"
    ],
    "content": "점 $P(t, 3t)$에서 원 $x^2+y^2=8$에 그은 두 접선이 서로 수직일 때, 두 접선의 기울기의 합은? (단, 점 $P$는 제1사분면에 위치한다.) [4.4점]",
    "choices": [
      "$-\\dfrac{3}{2}$",
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "①",
    "solution": "원 $x^2+y^2=8$의 반지름은 $2\\sqrt{2}$이고, 원 밖의 점 $P$에서 그은 두 접선이 서로 수직이므로 원점 $O$에서 점 $P$까지의 거리는 $\\overline{OP}=\\sqrt{2}\\cdot 2\\sqrt{2}=4$이다.\n즉 $t^2+(3t)^2=16$에서 $10t^2=16$, $t^2=\\dfrac{8}{5}$이다.\n점 $P(t, 3t)$를 지나고 기울기가 $m$인 접선의 방정식은 $mx-y-mt+3t=0$이므로 원점에서의 거리가 $2\\sqrt{2}$이다.\n$\\dfrac{|-mt+3t|}{\\sqrt{m^2+1}}=2\\sqrt{2}$의 양변을 제곱하면 $t^2(m-3)^2=8(m^2+1)$이다.\n$t^2=\\dfrac{8}{5}$를 대입하면 $\\dfrac{8}{5}(m^2-6m+9)=8(m^2+1)$, 즉 $m^2-6m+9=5m^2+5$이므로\n$4m^2+6m-4=0$, $2m^2+3m-2=0$이다.\n따라서 근과 계수의 관계에 의하여 두 접선의 기울기의 합은 $-\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직인 두 접선 조건으로 점 P의 거리를 구한 뒤 접선 기울기 이차방정식 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정사각형 대각선 거리 및 접선 기울기 근과 계수의 관계만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 반지름 $2\\sqrt{2}$와 좌표비 $1:3$에서 $t^2$이 분수($\\frac{8}{5}$)가 되어도 $t^2$째로 대입해 기울기 이차방정식을 정리하도록 심화했다.",
    "level": "상",
    "primaryMethod": "두 접선 수직 조건 $\\overline{OP}=\\sqrt{2}r=4$로 $t^2=\\dfrac{8}{5}$를 구한 뒤 접선 거리 식에 대입한다.",
    "decisiveStep": "$t$를 무리수로 구하지 않고 $t^2=\\dfrac{8}{5}$를 그대로 $t^2(m-3)^2=8(m^2+1)$에 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "수직인 두 접선과 기울기의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TPL_PERP_TANGENTS_SLOPE_SUM",
      "why": "high1.json H1-RPM-068: t^2 대입을 통한 수직 접선 기울기 합"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기의 합"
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
            "term": "접선",
            "src": "stem",
            "quote": "두 접선"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_TWO_SLOPES",
    "subUnit": "원과 접선",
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
    "points": 4.4,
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
      "최솟값",
      "직선"
    ],
    "content": "실수 $a, b$에 대하여 직선 $y=3x-1$을 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $b$만큼 평행이동하면 직선 $y=3x+9$와 일치한다. $a^2+b^2$의 최솟값은? [4.4점]",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "직선 $y=3x-1$을 $x$축 방향으로 $a$만큼, $y$축 방향으로 $b$만큼 평행이동한 직선은\n$y-b=3(x-a)-1$, 즉 $y=3x-3a+b-1$이다.\n이 직선이 $y=3x+9$와 일치하므로 $-3a+b-1=9$, 즉 $b=3a+10$이다.\n따라서 $a^2+b^2=a^2+(3a+10)^2=10a^2+60a+100=10(a+3)^2+10$이므로\n$a=-3$일 때 최솟값은 $10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 평행이동 일치 조건에서 두 이동량 제곱 합의 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차관계식 대입 및 이차식 완전제곱 변형만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항이 $0$이 아닌 직선 $y=3x-1$에서 시작해 관계식 $-3a+b=10$을 유도하고 최솟값을 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "평행이동 일치 조건 $b=3a+10$을 $a^2+b^2$에 대입해 완전제곱식으로 최솟값을 구한다.",
    "decisiveStep": "$10a^2+60a+100=10(a+3)^2+10$으로 변형한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "직선의 평행이동과 제곱합 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRANSLATION_MIN",
      "templateKey": "TPL_LINE_SHIFT_SQ_SUM_MIN",
      "why": "high1.json H1-RPM-069: 상수항 -1 포함 직선 평행이동 최솟값"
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
            "term": "최솟값",
            "src": "stem",
            "quote": "$a^2+b^2$의 최솟값"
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
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a, b$"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "직선",
      "넓이"
    ],
    "content": "이차함수 $y=ax^2$ ($a>0$)의 그래프와 직선 $y=2x+3$이 만나는 두 점 $A, B$의 $x$좌표를 각각 $\\alpha, \\beta$라 하자. 점 $B$에서 $x$축에 내린 수선의 발을 $H$, 점 $A$에서 선분 $BH$에 내린 수선의 발을 $C$라 하자. 삼각형 $ACB$의 넓이가 $16$일 때, $\\alpha^3+\\beta^3$의 값은? (단, $\\alpha<\\beta$) [4.4점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "⑤",
    "solution": "두 점 $A, B$는 직선 $y=2x+3$ 위의 점이므로 $A(\\alpha, 2\\alpha+3)$, $B(\\beta, 2\\beta+3)$이다.\n따라서 $\\overline{AC}=\\beta-\\alpha$, $\\overline{BC}=(2\\beta+3)-(2\\alpha+3)=2(\\beta-\\alpha)$이다.\n직각삼각형 $ACB$의 넓이가 $16$이므로 $\\dfrac{1}{2}(\\beta-\\alpha)\\cdot 2(\\beta-\\alpha)=(\\beta-\\alpha)^2=16$이다.\n한편 $\\alpha, \\beta$는 이차방정식 $ax^2-2x-3=0$의 두 근이므로 근과 계수의 관계에 의하여 $\\alpha+\\beta=\\dfrac{2}{a}$, $\\alpha\\beta=-\\dfrac{3}{a}$이다.\n$(\\beta-\\alpha)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=\\dfrac{4}{a^2}+\\dfrac{12}{a}=16$에서 $4a^2-3a-1=0$, $(4a+1)(a-1)=0$이다.\n$a>0$이므로 $a=1$이고 $\\alpha+\\beta=2$, $\\alpha\\beta=-3$이다.\n그러므로 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=2^3-3(-3)(2)=8+18=26$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "이차함수 y=ax^2와 직선 y=2x+3의 교점 A, B 및 수선의 발 H, C로 이루어진 직각삼각형 ACB 도형이 필요함",
      "constructionSpec": {
        "type": "function_graph",
        "parabola": "y = x^2",
        "line": "y = 2x + 3",
        "points": {
          "A": [
            -1,
            1
          ],
          "B": [
            3,
            9
          ],
          "H": [
            3,
            0
          ],
          "C": [
            3,
            1
          ]
        },
        "segments": [
          [
            "B",
            "H"
          ],
          [
            "A",
            "C"
          ]
        ]
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직각삼각형 ACB의 밑변 beta-alpha와 높이 2(beta-alpha)가 표시된 그래프가 필요함",
      "constructionSpec": {
        "type": "function_graph",
        "labels": {
          "AC": "\\beta-\\alpha",
          "BC": "2(\\beta-\\alpha)"
        }
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $3$으로 바꾸어 $a$에 대한 이차방정식 $4a^2-3a-1=0$을 풀어 $a=1$을 결정한 뒤 세제곱 합을 구하도록 심화했다.",
    "level": "상",
    "primaryMethod": "$\\triangle ACB$ 넓이 $(\\beta-\\alpha)^2=16$과 근과 계수의 관계를 연립해 $a=1$을 구한다.",
    "decisiveStep": "$\\dfrac{4}{a^2}+\\dfrac{12}{a}=16$에서 $(4a+1)(a-1)=0$을 풀어 $a=1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수와 직선의 위치 관계",
      "l4": "교점 직각삼각형 넓이와 세제곱 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_FUNC_LINE",
      "templateKey": "TPL_INTERSECTION_TRIANGLE_CUBIC_SUM",
      "why": "high1.json H1-RPM-033: 넓이에서 a=1 역산 후 세제곱 합"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_TRIANGLE_AREA"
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
            "quote": "삼각형 $ACB$의 넓이"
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
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=ax^2$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
    "rpmPrimaryRecordId": "H1-RPM-033",
    "subUnit": "이차방정식과 이차함수의 관계",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 5
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식",
    "tags": [
      "서술형",
      "직선의 방정식",
      "거리"
    ],
    "content": "[서술형1] 점 $(3, 4)$를 지나고 원점에서의 거리가 $3$인 직선의 방정식을 모두 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$x=3$, $7x-24y+75=0$",
    "solution": "(i) 직선이 $y$축에 평행한 경우: 점 $(3, 4)$를 지나는 직선은 $x=3$이고 원점에서의 거리가 $3$이므로 조건을 만족시킨다.\n(ii) 직선이 $y$축에 평행하지 않은 경우: 기울기를 $m$이라 하면 직선의 방정식은 $y=m(x-3)+4$, 즉 $mx-y-3m+4=0$이다.\n원점 $(0, 0)$에서 이 직선까지의 거리가 $3$이므로 $\\dfrac{|-3m+4|}{\\sqrt{m^2+1}}=3$이다.\n양변을 제곱하면 $9m^2-24m+16=9m^2+9$이므로 $24m=7$, 즉 $m=\\dfrac{7}{24}$이다.\n따라서 직선의 방정식은 $7x-24y+75=0$이다.\n(i), (ii)에 의하여 구하는 직선은 $x=3$, $7x-24y+75=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "한 점을 지나고 원점에서 거리가 3인 두 직선(y축 평행 포함)을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y축 평행 케이스 분리 및 점-직선 거리 공식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점을 지나는 직선에서 점 $(3, 4)$를 지나는 직선으로 바꾸어 $y$축 평행 직선 $x=3$ 케이스를 빠뜨리지 않게 했다.",
    "level": "중",
    "primaryMethod": "$y$축 평행 직선 $x=3$을 먼저 확인하고 기울기 $m$을 둔 직선에 원점-직선 거리 공식을 적용한다.",
    "decisiveStep": "기울기 $m$이 존재하지 않는 $x=3$의 거리가 $3$임을 별도로 서술한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "한 점을 지나고 거리가 주어진 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_DIST_POINT",
      "templateKey": "TPL_POINT_FIXED_DIST_FROM_ORIGIN",
      "why": "high1.json H1-RPM-062: y축 평행 직선 케이스 분리 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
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
            "term": "거리",
            "src": "stem",
            "quote": "거리가 $3$",
            "evidenceType": "DIRECT"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_EQUATION",
    "category": "도형의 이동",
    "tags": [
      "서술형",
      "대칭이동",
      "거리",
      "최솟값"
    ],
    "content": "[서술형2] 좌표평면 위에 세 점 $O(0, 0)$, $A(5, 0)$, $B(0, 5)$를 꼭짓점으로 하는 삼각형 $OAB$와 내부의 점 $P(2, 1)$이 있다. (1) 점 $P(2, 1)$을 직선 $AB$에 대하여 대칭이동한 점의 좌표를 구하는 과정을 서술하시오. (2) 변 $AB$ 위의 점 $D$와 변 $OA$ 위의 점 $E$에 대하여 $\\overline{PD}+\\overline{DE}+\\overline{EP}$의 최솟값을 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "(1) (4, 3), (2) 2\\sqrt{5}",
    "solution": "(1) 두 점 $A(5, 0)$, $B(0, 5)$를 지나는 직선 $AB$의 방정식은 $x+y-5=0$이다.\n점 $P(2, 1)$을 직선 $x+y-5=0$에 대하여 대칭이동한 점을 $P_2(a, b)$라 하면 중점 $\\left(\\dfrac{a+2}{2}, \\dfrac{b+1}{2}\\right)$이 직선 위에 있고 선분 $PP_2$가 직선 $AB$와 수직이므로\n$\\dfrac{a+2}{2}+\\dfrac{b+1}{2}-5=0$, $\\dfrac{b-1}{a-2}=1$이다.\n이를 풀면 $a=4, b=3$이므로 구하는 점의 좌표는 $(4, 3)$이다.\n(2) 점 $P(2, 1)$을 변 $OA$($x$축)에 대하여 대칭이동한 점을 $P_1(2, -1)$이라 하면 $\\overline{EP}=\\overline{EP_1}$, $\\overline{PD}=\\overline{P_2D}$이다.\n따라서 $\\overline{PD}+\\overline{DE}+\\overline{EP}=\\overline{P_2D}+\\overline{DE}+\\overline{EP_1}\\ge\\overline{P_1P_2}$이다.\n선분 $P_1P_2$는 변 $AB$와 변 $OA$를 모두 지나므로 최솟값은 $\\overline{P_1P_2}=\\sqrt{(4-2)^2+(3-(-1))^2}=\\sqrt{4+16}=2\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 내부 점 P의 직선 AB 대칭점을 먼저 구하고 둘레 최솟값을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점·수직 조건 대칭점 계산과 두 점 거리 공식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심 대신 비대칭 내부 점 $P(2, 1)$을 주어 (1)번 문항을 $x+y=5$ 대칭점 유도 서술형으로 전환했다.",
    "level": "중상",
    "primaryMethod": "직선 $AB: x+y-5=0$에 대한 대칭점 $P_2(4, 3)$과 $x$축 대칭점 $P_1(2, -1)$ 사이의 거리를 구한다.",
    "decisiveStep": "선분 $P_1P_2$가 변 $OA$와 변 $AB$를 모두 지남을 확인하고 $\\overline{P_1P_2}=2\\sqrt{5}$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동을 이용한 최단 거리",
      "l4": "삼각형 내부 점 둘레 최솟값 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SHORTEST_PATH_REFLECT",
      "templateKey": "TPL_TRIANGLE_PERIMETER_ASYM_POINT",
      "why": "high1.json H1-RPM-070: 비대칭 내부 점 P(2,1) 대칭 최단거리"
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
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
            "quote": "최솟값"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem",
            "quote": "대칭이동한 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $OAB$"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "서술형",
      "이차함수",
      "넓이",
      "최댓값"
    ],
    "content": "[서술형3] 직선 $x=t$ ($0<t<4$)가 두 이차함수 $y=\\dfrac{1}{4}x^2+1$, $y=-\\dfrac{1}{2}(x-3)^2+\\dfrac{11}{2}$의 그래프와 만나는 점을 각각 $P, Q$라 하자. 두 점 $A(0, 1)$, $B(4, 5)$에 대하여 사각형 $PAQB$의 넓이가 $t=a$일 때 최댓값 $b$를 가질 때, $a, b$의 값을 각각 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$a=2$, $b=6$",
    "solution": "두 이차함수 모두 두 점 $A(0, 1)$, $B(4, 5)$를 지나고, $0<t<4$일 때 $-\\dfrac{1}{2}(t-3)^2+\\dfrac{11}{2}=-\\dfrac{1}{2}t^2+3t+1$이 $\\dfrac{1}{4}t^2+1$보다 크므로 선분 $PQ$의 길이는\n$\\overline{PQ}=\\left(-\\dfrac{1}{2}t^2+3t+1\\right)-\\left(\\dfrac{1}{4}t^2+1\\right)=-\\dfrac{3}{4}t^2+3t$이다.\n사각형 $PAQB$의 넓이 $S(t)$는 $\\triangle PAQ$와 $\\triangle PBQ$의 넓이의 합이므로\n$S(t)=\\dfrac{1}{2}\\overline{PQ}\\cdot t+\\dfrac{1}{2}\\overline{PQ}\\cdot(4-t)=\\dfrac{1}{2}\\overline{PQ}\\cdot 4=2\\overline{PQ}$이다.\n따라서 $S(t)=2\\left(-\\dfrac{3}{4}t^2+3t\\right)=-\\dfrac{3}{2}t^2+6t=-\\dfrac{3}{2}(t-2)^2+6$이다.\n$0<t<4$에서 $t=2$일 때 최댓값 $6$을 가지므로 $a=2$, $b=6$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 이차함수의 두 교점 A, B와 x=t가 만나는 점 P, Q로 이루어진 사각형 PAQB 도형이 필요함",
      "constructionSpec": {
        "type": "function_graph",
        "curves": [
          "y = 0.25*x^2 + 1",
          "y = -0.5*(x-3)^2 + 5.5"
        ],
        "points": {
          "A": [
            0,
            1
          ],
          "B": [
            4,
            5
          ]
        },
        "verticalLine": "x = t"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "사각형 PAQB가 선분 PQ를 밑변으로 하는 두 삼각형으로 분할되는 보조선이 필요함",
      "constructionSpec": {
        "type": "function_graph",
        "auxiliarySegments": [
          [
            "P",
            "Q"
          ]
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간을 $0<t<4$로 확장하고 두 이차함수가 $A(0,1), B(4,5)$에서 만나도록 식을 재설계해 사각형 넓이의 이차함수 최댓값을 구하게 했다.",
    "level": "상",
    "primaryMethod": "사각형 $PAQB$의 넓이를 $2\\overline{PQ}$로 나타낸 뒤 $t$에 대한 이차함수의 완전제곱식으로 최댓값을 구한다.",
    "decisiveStep": "$\\triangle PAQ+\\triangle PBQ=\\dfrac{1}{2}\\overline{PQ}\\cdot 4=2\\overline{PQ}$로 넓이를 간단히 표현한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "두 이차함수 사이 사각형 넓이 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_FUNC_MAX_AREA",
      "templateKey": "TPL_TWO_PARABOLAS_QUAD_MAX",
      "why": "high1.json H1-RPM-034: 0<t<4 구간 두 포물선 사이 사각형 넓이 최댓값"
    },
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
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
            "quote": "최댓값 $b$"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "사각형",
            "src": "stem",
            "quote": "사각형 $PAQB$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "H1-RPM-038",
    "subUnit": "이차함수의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "이차함수",
    "standardUnitOrder": 13
  }
];
