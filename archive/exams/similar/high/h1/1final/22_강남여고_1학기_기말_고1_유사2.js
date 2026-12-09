window.examTitle = "22_강남여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2022학년도 강남여고 1학년 1학기 기말고사 유사2";
window.examMeta = {
  "stem": "22_강남여고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/22_강남여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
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
    "points": 2.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_GRAPH",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_GRAPH",
    "category": "이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-2kx+k+6$의 그래프가 $x$축과 한 점에서 만날 때, 모든 실수 $k$의 값의 합은? [2.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "이차함수 $y=x^2-2kx+k+6$의 그래프가 $x$축과 한 점에서 만나므로 이차방정식 $x^2-2kx+k+6=0$의 판별식 $D=0$이다.\n$\\dfrac{D}{4}=(-k)^2-(k+6)=k^2-k-6=0$\n$(k-3)(k+2)=0$이므로 $k=3$ 또는 $k=-2$이다.\n따라서 모든 실수 $k$의 값의 합은 $3+(-2)=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 그래프와 x축 접함 조건에서 모든 실수 매개변수 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 D=0 이차방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $k$가 하나만 나오던 구조를 $k$에 관한 이차방정식이 나와 모든 실수 $k$의 합을 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "판별식 $D/4=k^2-k-6=0$에서 두 실수 $k$를 구해 합산한다.",
    "decisiveStep": "일차항 계수 $-2k$와 상수항 $k+6$에서 $k$의 이차방정식을 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 x축",
      "l4": "접할 조건의 매개변수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_FUNC_X_AXIS",
      "templateKey": "TPL_TANGENT_X_AXIS_PARAM_SUM",
      "why": "high1.json H1-RPM-033: x축 접함 매개변수 이차방정식 합"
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
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_PARAMETER_IDENTITY"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "일차부등식",
    "tags": [
      "객관식",
      "절댓값",
      "부등식",
      "정수"
    ],
    "content": "부등식 $|2x-1|\\le 5$를 만족시키는 모든 정수 $x$의 값의 합은? [2.8점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "부등식 $|2x-1|\\le 5$는 $-5\\le 2x-1\\le 5$이므로 $-4\\le 2x\\le 6$, 즉 $-2\\le x\\le 3$이다.\n따라서 만족시키는 정수 $x$는 $-2, -1, 0, 1, 2, 3$이므로 그 합은 $-2-1+0+1+2+3=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차부등식의 모든 정수해 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 해 범위 도출과 정수 합산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수해의 개수를 묻던 문항을 일차항 계수 $2$와 등호 포함 부등호로 바꾸어 정수해의 합을 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "$-5\\le 2x-1\\le 5$를 풀어 $-2\\le x\\le 3$의 정수를 모두 더한다.",
    "decisiveStep": "등호가 포함되어 양 끝 $-2, 3$이 모두 포함됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "일차절댓값 부등식 정수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_INEQUALITY",
      "templateKey": "TPL_SINGLE_ABS_LE_INT_SUM",
      "why": "high1.json H1-RPM-045: 절댓값 부등식 정수해 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $x$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|2x-1|\\le 5$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL"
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
    "content": "두 점 $A(3, -1)$, $B(3, a)$ 사이의 거리가 $7$일 때, 양수 $a$의 값은? [3점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "두 점 $A(3, -1)$, $B(3, a)$의 $x$좌표가 모두 $3$으로 같으므로 두 점 사이의 거리는 $|a-(-1)|=|a+1|=7$이다.\n$a>0$이므로 $a+1=7$에서 $a=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x좌표가 같은 두 점 사이의 거리가 주어졌을 때 양수 y좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 거리 방정식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리를 직접 구하는 순방향 문항을 거리가 $7$일 때 양수 좌표 $a$를 역산하도록 전환했다.",
    "level": "하",
    "primaryMethod": "$|a+1|=7$에서 양수 조건 $a>0$을 만족하는 $a=6$을 구한다.",
    "decisiveStep": "$x$좌표가 같으므로 $|a-(-1)|=7$을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "좌표가 같은 두 점의 거리 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_SAME_X_DIST_INVERSE",
      "why": "high1.json H1-RPM-053: 거리 역산 양수 좌표"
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
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_DISTANCE",
    "templateKey": "TPL_DISTANCE_UNKNOWN"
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
    "content": "원 $x^2+y^2=8$에 접하고 기울기가 $1$인 두 직선의 $y$절편의 곱은? [3.3점]",
    "choices": [
      "$-4$",
      "$-8$",
      "$-10$",
      "$-12$",
      "$-16$"
    ],
    "answer": "⑤",
    "solution": "원 $x^2+y^2=8$의 반지름은 $r=2\\sqrt{2}$이고 기울기가 $1$인 접선의 방정식은\n$y=x\\pm 2\\sqrt{2}\\sqrt{1^2+1}=x\\pm 4$이다.\n따라서 두 직선의 $y$절편은 $4$와 $-4$이므로 그 곱은 $4\\times(-4)=-16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기울기가 1인 원의 두 접선의 y절편 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기가 주어진 원의 접선 공식 적용만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선의 방정식 자체를 고르는 문항을 두 접선의 $y$절편의 곱을 계산하는 문항으로 변형했다.",
    "level": "하",
    "primaryMethod": "접선 공식 $y=mx\\pm r\\sqrt{m^2+1}$으로 두 $y$절편 $\\pm 4$를 구해 곱한다.",
    "decisiveStep": "$r=2\\sqrt{2}$와 $\\sqrt{m^2+1}=\\sqrt{2}$의 곱이 $4$임을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "기울기가 주어진 두 접선의 y절편 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TPL_SLOPE_TANGENTS_YINT_PRODUCT",
      "why": "high1.json H1-RPM-067: 두 접선 y절편 곱"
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
            "term": "절편",
            "src": "stem",
            "quote": "$y$절편의 곱"
          }
        ],
        "method": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2=8$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 $1$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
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
    "category": "다항식",
    "tags": [
      "객관식",
      "나머지정리",
      "다항식"
    ],
    "content": "다항식 $P(x)=x^3+2x^2-3$을 $x-a$, $x+a$로 나누었을 때의 나머지를 각각 $R_1, R_2$라 하면 $R_1+R_2=10$이다. $P(x)$를 $x-a^2$으로 나누었을 때의 나머지는? (단, $a$는 상수) [3.4점]",
    "choices": [
      "$85$",
      "$89$",
      "$93$",
      "$97$",
      "$101$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여 $R_1=P(a)=a^3+2a^2-3$, $R_2=P(-a)=-a^3+2a^2-3$이다.\n$R_1+R_2=4a^2-6=10$이므로 $4a^2=16$, 즉 $a^2=4$이다.\n따라서 $P(x)$를 $x-a^2=x-4$로 나누었을 때의 나머지는 $P(4)=4^3+2\\cdot 4^2-3=64+32-3=93$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 이용해 미지수 a^2을 구한 뒤 다시 나머지를 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 대입 및 소거 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차항이 소거되어 $a^2$을 바로 구하는 구조를 유지하되 상수항과 이차항 계수를 재설계해 $P(4)$ 계산을 정확히 수행하게 했다.",
    "level": "하",
    "primaryMethod": "$P(a)+P(-a)=4a^2-6=10$에서 $a^2=4$를 구한 뒤 $P(4)$를 계산한다.",
    "decisiveStep": "$a$를 구하지 않고 $a^2=4$를 그대로 $P(a^2)$에 대입한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "나머지정리",
      "l3": "나머지정리",
      "l4": "나머지 합과 대입 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_REMAINDER_THEOREM",
      "templateKey": "TPL_ODD_CANCEL_REMAINDER_SUM",
      "why": "high1.json H1-RPM-006: 기함수 항 소거 나머지 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)="
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a$는 상수"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_THEOREM_REDUCE"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "삼각형",
      "무게중심"
    ],
    "content": "세 점 $A(1, 5)$, $B(-2, 1)$, $C(a, b)$를 꼭짓점으로 하는 삼각형 $ABC$의 무게중심 $G$의 좌표가 $(2, 3)$일 때, 상수 $a+b$의 값은? [3.5점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "삼각형 $ABC$의 무게중심 $G$의 좌표가 $(2, 3)$이므로\n$\\dfrac{1+(-2)+a}{3}=2$, $\\dfrac{5+1+b}{3}=3$이다.\n따라서 $a-1=6$에서 $a=7$, $b+6=9$에서 $b=3$이므로 $a+b=7+3=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 꼭짓점과 무게중심 좌표로부터 나머지 한 꼭짓점 좌표를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 공식 역산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 꼭짓점에서 무게중심을 구하던 문항을 무게중심 좌표가 주어졌을 때 미지 꼭짓점 $C(a, b)$를 역산하도록 전환했다.",
    "level": "하",
    "primaryMethod": "무게중심 좌표 공식 $\\dfrac{x_1+x_2+a}{3}=2$, $\\dfrac{y_1+y_2+b}{3}=3$을 푼다.",
    "decisiveStep": "분모 $3$을 곱해 $a=7, b=3$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "무게중심 꼭짓점 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIANGLE_CENTROID",
      "templateKey": "TPL_CENTROID_TO_VERTEX",
      "why": "high1.json H1-RPM-055: 무게중심 꼭짓점 역산"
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
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a+b$의 값"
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
            "quote": "삼각형 $ABC$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_REVERSE"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "수직이등분선",
      "중점",
      "기울기"
    ],
    "content": "두 점 $A(-1, a)$, $B(b, 3)$을 이은 선분 $AB$의 수직이등분선의 방정식이 $y=2x+2$일 때, $a+b$의 값은? (단, $a, b$는 상수) [3.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "선분 $AB$의 중점 $\\left(\\dfrac{b-1}{2}, \\dfrac{a+3}{2}\\right)$이 직선 $y=2x+2$ 위에 있으므로\n$\\dfrac{a+3}{2}=2\\cdot\\dfrac{b-1}{2}+2$, 즉 $a+3=2b-2+4$, $a-2b=-1$이다.\n또한 직선 $AB$가 수직이등분선 $y=2x+2$와 수직이므로 직선 $AB$의 기울기는 $-\\dfrac{1}{2}$이다.\n$\\dfrac{3-a}{b-(-1)}=-\\dfrac{1}{2}$에서 $6-2a=-b-1$, 즉 $2a-b=7$이다.\n두 식 $a-2b=-1$, $2a-b=7$을 연립하여 풀면 $a=5$, $b=3$이므로 $a+b=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직이등분선 방정식으로부터 양 끝점의 미지 좌표를 연립방정식으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점 대입과 수직 기울기 조건 연립만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝점에 미지수 $a, b$를 배치하고 $a-b$ 대신 $a+b$를 묻도록 좌표를 재구성했다.",
    "level": "중",
    "primaryMethod": "중점이 수직이등분선 위에 있다는 조건과 기울기 곱이 $-1$이라는 조건을 연립한다.",
    "decisiveStep": "중점 식 $a-2b=-1$과 기울기 식 $2a-b=7$을 정확히 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "수직이등분선 끝점 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_PERP_BISECTOR",
      "templateKey": "TPL_BISECTOR_RECOVER_ENDPOINTS",
      "why": "high1.json H1-RPM-061: 수직이등분선 끝점 좌표 역산"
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
            "term": "상수",
            "src": "stem",
            "quote": "$a, b$는 상수"
          }
        ],
        "method": [
          {
            "term": "수직이등분선",
            "src": "stem",
            "quote": "수직이등분선",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점",
            "evidenceType": "NAMED"
          },
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "거리"
    ],
    "content": "평행한 두 직선 $3x+4y-1=0$, $3x+4y+k=0$ 사이의 거리가 $2$일 때, 모든 상수 $k$의 값의 곱은? [3.6점]",
    "choices": [
      "$-121$",
      "$-110$",
      "$-105$",
      "$-100$",
      "$-99$"
    ],
    "answer": "⑤",
    "solution": "평행한 두 직선 $3x+4y-1=0$과 $3x+4y+k=0$ 사이의 거리가 $2$이므로\n$\\dfrac{|k-(-1)|}{\\sqrt{3^2+4^2}}=2$, 즉 $\\dfrac{|k+1|}{5}=2$에서 $|k+1|=10$이다.\n따라서 $k+1=10$ 또는 $k+1=-10$이므로 $k=9$ 또는 $k=-11$이다.\n그러므로 모든 상수 $k$의 값의 곱은 $9\\times(-11)=-99$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 평행한 두 직선 사이의 거리가 주어졌을 때 상수항의 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행선 거리 공식 적용만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 두 직선에서 일반형 $3x+4y$ 꼴로 바꾸고 모든 $k$의 합 대신 곱을 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "평행선 거리 공식 $\\dfrac{|k+1|}{5}=2$를 풀어 두 $k$값의 곱을 구한다.",
    "decisiveStep": "$|k+1|=10$에서 $k=9, -11$ 두 값을 모두 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "평행한 두 직선 사이의 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARALLEL_LINE_DIST",
      "templateKey": "TPL_PARALLEL_DIST_CONST_PROD",
      "why": "high1.json H1-RPM-062: 일반형 평행선 거리 상수 곱"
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
            "quote": "모든 상수 $k$의 값의 곱"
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
            "term": "직선",
            "src": "stem",
            "quote": "두 직선"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_PARALLEL_LINES"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식",
    "tags": [
      "객관식",
      "곱셈공식",
      "다항식"
    ],
    "content": "$x-y=2$, $x^3-y^3=26$일 때, $x^2+y^2$의 값은? [3.8점]",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$x^3-y^3=(x-y)^3+3xy(x-y)$이므로 $26=2^3+3xy\\cdot 2=8+6xy$에서 $6xy=18$, 즉 $xy=3$이다.\n따라서 $x^2+y^2=(x-y)^2+2xy=2^2+2\\cdot 3=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "차와 세제곱의 차로부터 제곱의 합을 구하는 곱셈공식 변형 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 대입만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 세제곱 합에서 차($x-y$)와 세제곱 차($x^3-y^3$) 구조로 부호를 전환해 곱셈공식 부호 실수를 점검하도록 했다.",
    "level": "하",
    "primaryMethod": "$x^3-y^3=(x-y)^3+3xy(x-y)$로 $xy=3$을 구한 뒤 $(x-y)^2+2xy$를 계산한다.",
    "decisiveStep": "부호에 유의해 $x^2+y^2=(x-y)^2+2xy$를 적용한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "곱셈 공식의 변형",
      "l4": "차와 세제곱 차를 이용한 제곱의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POLY_IDENTITY",
      "templateKey": "TPL_DIFF_CUBE_TO_SQ_SUM",
      "why": "high1.json H1-RPM-002: 차와 세제곱 차 곱셈공식 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "x^2+y^2=(x-y)^2+2xy",
            "evidenceType": "IMPLICIT"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "x^3-y^3=(x-y)^3+3xy(x-y)",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_GRAPH",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_GRAPH",
    "category": "이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "직선",
      "판별식",
      "정수"
    ],
    "content": "직선 $y=2x+k$가 이차함수 $y=x^2-2x+3$의 그래프와 만나고, 이차함수 $y=x^2+4x+9$의 그래프와는 만나지 않도록 하는 모든 정수 $k$의 값의 합은? [4점]",
    "choices": [
      "$27$",
      "$28$",
      "$30$",
      "$35$",
      "$36$"
    ],
    "answer": "①",
    "solution": "(i) 직선 $y=2x+k$가 $y=x^2-2x+3$과 만나려면 $x^2-2x+3=2x+k$, 즉 $x^2-4x+3-k=0$의 판별식 $D_1\\ge 0$이어야 한다.\n$\\dfrac{D_1}{4}=(-2)^2-(3-k)=1+k\\ge 0$에서 $k\\ge -1$이다.\n(ii) 직선 $y=2x+k$가 $y=x^2+4x+9$와 만나지 않으려면 $x^2+4x+9=2x+k$, 즉 $x^2+2x+9-k=0$의 판별식 $D_2<0$이어야 한다.\n$\\dfrac{D_2}{4}=1^2-(9-k)=k-8<0$에서 $k<8$이다.\n(i), (ii)에서 $-1\\le k<8$이므로 정수 $k$는 $-1, 0, 1, 2, 3, 4, 5, 6, 7$이고 그 합은 $27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선이 한 이차함수와는 만나고 다른 이차함수와는 만나지 않을 상수항 정수 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 판별식 부등식 연립만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 기울기를 $2$로 바꾸고 음수 정수 $-1$이 경계에 포함되도록 등호 유무를 판별하게 했다.",
    "level": "중",
    "primaryMethod": "만나는 조건 $D_1\\ge 0$과 만나지 않는 조건 $D_2<0$을 연립해 $-1\\le k<8$을 구한다.",
    "decisiveStep": "만난다는 조건에는 등호($D_1\\ge 0$)가 들어가고 만나지 않는다는 조건에는 등호가 빠짐($D_2<0$)을 구별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수와 직선의 위치 관계",
      "l4": "두 포물선과 직선의 동시 위치 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_FUNC_LINE",
      "templateKey": "TPL_LINE_INTERSECT_AND_DISJOINT",
      "why": "high1.json H1-RPM-033: 기울기 2 직선과 두 포물선 판별식 연립"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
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
            "quote": "모든 정수 $k$의 값의 합"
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
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x+k$"
          },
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
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "지름"
    ],
    "content": "두 점 $A(-1, 3)$, $B(5, -1)$을 지름의 양 끝점으로 하는 원의 방정식이 $x^2+y^2+ax+by+c=0$일 때, $a+b+c$의 값은? (단, $a, b, c$는 상수이다.) [4.1점]",
    "choices": [
      "$-18$",
      "$-16$",
      "$-15$",
      "$-14$",
      "$-12$"
    ],
    "answer": "④",
    "solution": "원의 중심은 선분 $AB$의 중점이므로 $\\left(\\dfrac{-1+5}{2}, \\dfrac{3+(-1)}{2}\\right)=(2, 1)$이다.\n반지름의 길이의 제곱은 $r^2=(2-(-1))^2+(1-3)^2=9+4=13$이다.\n따라서 원의 방정식은 $(x-2)^2+(y-1)^2=13$이므로 전개하면\n$x^2+y^2-4x-2y-8=0$이다.\n그러므로 $a=-4$, $b=-2$, $c=-8$에서 $a+b+c=-14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지름 양 끝점이 주어진 원의 일반형 계수 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점·반지름 계산 후 일반형 전개 계수 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 좌표를 포함한 지름 양 끝점에서 일반형 상수항 $c=-8$이 음수가 되도록 구성해 부호 계산을 확인하게 했다.",
    "level": "하",
    "primaryMethod": "선분 $AB$의 중점 $(2, 1)$과 반지름 제곱 $13$으로 표준형을 세워 일반형으로 전개한다.",
    "decisiveStep": "표준형 $(x-2)^2+(y-1)^2=13$에서 $13$을 좌변으로 이항해 $c=-8$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "지름 양 끝점 원의 일반형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_DIAMETER",
      "templateKey": "TPL_DIAMETER_GENERAL_COEFF_SUM",
      "why": "high1.json H1-RPM-064: 지름 양 끝점 일반형 계수 합"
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
            "quote": "$a, b, c$는 상수"
          }
        ],
        "method": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원의 방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "지름",
            "src": "stem",
            "quote": "지름의 양 끝점"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_EQUATION",
    "templateKey": "TM_CIRCLE_DIAMETER_ENDPOINTS"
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
      "원",
      "직선"
    ],
    "content": "직선 $2x-y+4=0$을 $y$축에 대하여 대칭이동한 직선을 $l$, 원 $(x+2)^2+(y-k)^2=4$를 직선 $y=x$에 대하여 대칭이동한 원을 $C$라 하자. 직선 $l$이 원 $C$의 넓이를 이등분할 때, 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "직선 $2x-y+4=0$을 $y$축에 대하여 대칭이동한 직선 $l$의 방정식은 $-2x-y+4=0$, 즉 $2x+y-4=0$이다.\n원 $(x+2)^2+(y-k)^2=4$의 중심은 $(-2, k)$이므로 직선 $y=x$에 대하여 대칭이동한 원 $C$의 중심은 $(k, -2)$이다.\n직선 $l$이 원 $C$의 넓이를 이등분하려면 원 $C$의 중심 $(k, -2)$를 지나야 하므로\n$2k+(-2)-4=0$에서 $2k=6$, 즉 $k=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "y축 대칭이동된 직선이 y=x 대칭이동된 원의 중심을 지날 조건을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 공식 적용과 원 중심 대입만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축·원점 대칭이동을 $y$축·직선 $y=x$ 대칭이동으로 전환해 두 가지 대칭이동 규칙을 모두 점검하도록 했다.",
    "level": "중",
    "primaryMethod": "직선 $l: 2x+y-4=0$에 원 $C$의 중심 $(k, -2)$를 대입한다.",
    "decisiveStep": "원 중심 $(-2, k)$의 $y=x$ 대칭점이 $(k, -2)$임을 정확히 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "대칭이동 직선과 원의 넓이 이등분"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_REFLECTION_CIRCLE",
      "templateKey": "TPL_Y_AXIS_AND_YX_REFLECT_BISECT",
      "why": "high1.json H1-RPM-070: y축 및 y=x 대칭이동 결합"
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
            "term": "상수",
            "src": "stem",
            "quote": "상수 $k$의 값"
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
            "term": "원",
            "src": "stem",
            "quote": "원 $C$의 넓이"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_MIXED"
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_GRAPH",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_GRAPH",
    "category": "이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "절댓값",
      "실근"
    ],
    "content": "이차함수 $y=f(x)$의 그래프의 꼭짓점이 $(2, -5)$이고 $y$축과 점 $(0, -1)$에서 만날 때, 방정식 $|f(x)|=3$의 서로 다른 모든 실근의 합은? [4.4점]",
    "choices": [
      "$8$",
      "$6$",
      "$4$",
      "$2$",
      "$0$"
    ],
    "answer": "①",
    "solution": "이차함수 $f(x)$의 꼭짓점이 $(2, -5)$이므로 $f(x)=a(x-2)^2-5$라 하자.\n$f(0)=-1$이므로 $4a-5=-1$에서 $a=1$, 즉 $f(x)=(x-2)^2-5$이다.\n방정식 $|f(x)|=3$은 $f(x)=3$ 또는 $f(x)=-3$이다.\n(i) $(x-2)^2-5=3$일 때: $(x-2)^2=8$이므로 서로 다른 두 실근을 가지며 대칭축이 $x=2$이므로 두 근의 합은 $4$이다.\n(ii) $(x-2)^2-5=-3$일 때: $(x-2)^2=2$이므로 서로 다른 두 실근을 가지며 두 근의 합은 $4$이다.\n(i), (ii)의 네 실근은 모두 다르므로 서로 다른 모든 실근의 합은 $4+4=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점과 y절편이 주어진 이차함수의 절댓값 방정식 모든 실근의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 식 결정 및 축 대칭성을 이용한 두 근의 합 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그림 대신 꼭짓점과 $y$절편을 문장으로 제시하고 $f(x)=3, -3$이 모두 서로 다른 두 실근을 갖도록 설계했다.",
    "level": "중",
    "primaryMethod": "$f(x)=(x-2)^2-5$를 구한 뒤 $f(x)=3$과 $f(x)=-3$이 각각 서로 다른 두 실근을 가짐을 확인해 대칭축 $x=2$로 합산한다.",
    "decisiveStep": "방정식 $f(x)=-3$도 $(x-2)^2=2>0$이므로 실근 $2$개를 가짐을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프",
      "l4": "절댓값 이차함수 방정식 실근 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_QUAD_EQ",
      "templateKey": "TPL_ABS_FX_EQ_K_ROOT_SUM",
      "why": "high1.json H1-RPM-033: 꼭짓점·y절편 주어졌을 때 |f(x)|=3 실근 합"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 모든 실근의 합"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수"
          }
        ],
        "given": [
          {
            "term": "꼭짓점",
            "src": "stem",
            "quote": "꼭짓점"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "기울기"
    ],
    "content": "점 $(-2, 3)$을 지나고 직선 $2x+y-5=0$에 수직인 직선의 방정식이 $x+ay+b=0$일 때, 상수 $a, b$에 대하여 $ab$의 값은? [4.5점]",
    "choices": [
      "$-8$",
      "$-10$",
      "$-12$",
      "$-16$",
      "$-20$"
    ],
    "answer": "④",
    "solution": "직선 $2x+y-5=0$의 기울기는 $-2$이므로 이에 수직인 직선의 기울기는 $\\dfrac{1}{2}$이다.\n점 $(-2, 3)$을 지나고 기울기가 $\\dfrac{1}{2}$인 직선의 방정식은\n$y=\\dfrac{1}{2}(x+2)+3=\\dfrac{1}{2}x+4$이므로 양변에 $2$를 곱하여 정리하면 $x-2y+8=0$이다.\n따라서 $a=-2$, $b=8$이므로 $ab=-2\\times 8=-16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "한 점을 지나며 주어진 직선에 수직인 직선의 일반형 계수 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 기울기 계산과 일반형 계수 비교만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$의 계수를 $1$로 고정했던 원본과 달리 $x$의 계수를 $1$로 고정한 $x+ay+b=0$ 형태로 바꾸어 분수 기울기를 정리하게 했다.",
    "level": "하",
    "primaryMethod": "수직 기울기 $\\dfrac{1}{2}$과 점 $(-2, 3)$으로 직선을 세워 $x$ 계수가 $1$인 일반형으로 정리한다.",
    "decisiveStep": "분수 기울기 $\\dfrac{1}{2}$에서 양변에 $2$를 곱해 $x-2y+8=0$을 만든다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "한 점을 지나는 수직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_PERPENDICULAR",
      "templateKey": "TPL_POINT_PERP_GENERAL_X_COEFF_1",
      "why": "high1.json H1-RPM-061: x계수 1 일반형 수직 직선"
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
            "quote": "상수 $a, b$"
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
            "term": "직선",
            "src": "stem",
            "quote": "직선 $2x+y-5=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "거리",
      "넓이"
    ],
    "content": "직선 $y=x+1$ 위에 있지 않은 두 점 $A(a, a+4)$, $B(a+1, a)$에 대하여 선분 $AB$와 직선 $y=x+1$의 교점을 $P$라 하자. 두 점 $A, B$에서 직선 $y=x+1$에 내린 수선의 발을 각각 $C, D$라 할 때, $\\dfrac{\\triangle ACP}{\\triangle BDP}$의 값은? [4.5점]",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{15}{4}$"
    ],
    "answer": "②",
    "solution": "점 $A(a, a+4)$에서 직선 $x-y+1=0$까지의 거리는 $\\overline{AC}=\\dfrac{|a-(a+4)+1|}{\\sqrt{1^2+(-1)^2}}=\\dfrac{3}{\\sqrt{2}}$이고,\n점 $B(a+1, a)$에서 직선 $x-y+1=0$까지의 거리는 $\\overline{BD}=\\dfrac{|(a+1)-a+1|}{\\sqrt{1^2+(-1)^2}}=\\dfrac{2}{\\sqrt{2}}$이다.\n한편 $a-(a+4)+1=-3<0$, $(a+1)-a+1=2>0$이므로 두 점 $A, B$는 직선 $y=x+1$에 대하여 서로 반대쪽에 있고 교점 $P$는 선분 $AB$ 위에 있다.\n$\\triangle ACP$와 $\\triangle BDP$는 $\\angle ACP=\\angle BDP=90^\\circ$, $\\angle APC=\\angle BPD$(맞꼭지각)이므로 닮음이고 닮음비는 $\\overline{AC}:\\overline{BD}=3:2$이다.\n따라서 넓이의 비는 닮음비의 제곱이므로 $\\dfrac{\\triangle ACP}{\\triangle BDP}=\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{9}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 a가 포함된 두 점에서 직선까지 수선의 길이 비로 닮음 삼각형 넓이 비를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점-직선 거리 공식에서 a가 소거됨을 보인 뒤 닮음비 제곱을 계산하는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 $AB$ 양 끝점이 직선의 반대쪽에 있음을 부호로 확인한 뒤 닮음비 $3:2$의 제곱인 넓이 비 $\\frac{9}{4}$를 도출하도록 심화했다.",
    "level": "상",
    "primaryMethod": "두 점 $A, B$에서 직선 $x-y+1=0$까지의 수선 길이 $\\overline{AC}, \\overline{BD}$를 구해 닮음비의 제곱을 계산한다.",
    "decisiveStep": "$a$가 소거되어 수선 길이 비가 $3:2$임을 구하고 넓이 비는 제곱인 $9:4$임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "모래시계 닮음 삼각형 넓이 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_DIST_SIMILAR",
      "templateKey": "TPL_OPPOSITE_SIDE_DIST_AREA_RATIO",
      "why": "high1.json H1-RPM-062: 모래시계 닮음 넓이 비 9/4"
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
            "src": "solution",
            "quote": "넓이의 비",
            "evidenceType": "IMPLICIT"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=x+1$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_TRIANGLE_AREA"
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
      "원",
      "대칭이동",
      "최댓값"
    ],
    "content": "원 $(x-2)^2+(y+3)^2=8$ 위를 움직이는 두 점 $P, Q$에 대하여 점 $P$를 $x$축에 대하여 대칭이동한 점을 $P'$, 점 $Q$를 원점에 대하여 대칭이동한 점을 $Q'$이라 하자. 선분 $P'Q'$의 길이의 최댓값은? (단, 점 $P$와 점 $Q$는 일치할 수 있다.) [4.6점]",
    "choices": [
      "$2+2\\sqrt{2}$",
      "$2+4\\sqrt{2}$",
      "$4+4\\sqrt{2}$",
      "$4+6\\sqrt{2}$",
      "$6+4\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "원 $(x-2)^2+(y+3)^2=8$의 중심은 $(2, -3)$이고 반지름의 길이는 $2\\sqrt{2}$이다.\n점 $P'$은 중심 $(2, -3)$을 $x$축 대칭이동한 점 $(2, 3)$을 중심으로 하고 반지름이 $2\\sqrt{2}$인 원 위의 점이고,\n점 $Q'$은 중심 $(2, -3)$을 원점 대칭이동한 점 $(-2, 3)$을 중심으로 하고 반지름이 $2\\sqrt{2}$인 원 위의 점이다.\n두 원의 중심 사이의 거리는 $\\sqrt{(2-(-2))^2+(3-3)^2}=4$이므로 선분 $P'Q'$의 길이의 최댓값은\n$4+2\\sqrt{2}+2\\sqrt{2}=4+4\\sqrt{2}$이다. 실제로 $P=Q=(2+2\\sqrt{2},-3)$일 때 이 최댓값을 얻는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "서로 다른 대칭이동된 두 원 위의 점 사이 거리의 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 대칭이동 중심 거리 + 2r 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭이동과 원점 대칭이동으로 두 원의 중심 거리가 $4$로 간단히 떨어지게 하면서도 두 반지름을 더하는 구조를 유지했다.",
    "level": "중",
    "primaryMethod": "두 대칭이동 원의 중심 $(2, 3), (-2, 3)$ 사이 거리에 반지름의 $2$배를 더한다.",
    "decisiveStep": "두 점 사이의 거리의 최댓값이 중심 거리 $+ r_1 + r_2$임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "대칭이동된 두 원 위 점 거리 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_REFLECT_DIST",
      "templateKey": "TPL_TWO_REFLECTED_CIRCLES_MAX_DIST",
      "why": "high1.json H1-RPM-070: x축·원점 대칭 두 원 거리 최댓값"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EXTREMUM"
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
            "quote": "길이의 최댓값"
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
            "quote": "원 $(x-2)^2+(y+3)^2=8$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_DISTANCE",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_강남여고_1학기_기말_고1_유사2/q16-solution.plan.json",
    "solutionImage": "assets/images/22_강남여고_1학기_기말_고1_유사2/q16-solution.svg"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "삼각형",
      "이등분선",
      "중점"
    ],
    "content": "좌표평면 위의 세 점 $A(0, a)$, $B(-2, 0)$, $C(3, 0)$을 꼭짓점으로 하는 삼각형 $ABC$가 있다. $\\angle ABC$의 이등분선이 선분 $AC$의 중점을 지날 때, 양수 $a$의 값은? [4.7점]",
    "choices": [
      "$\\sqrt{17}$",
      "$\\sqrt{19}$",
      "$\\sqrt{21}$",
      "$\\sqrt{23}$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$\\angle ABC$의 이등분선이 변 $AC$의 중점을 지나므로 삼각형의 내각의 이등분선의 성질에 의하여\n$\\overline{BA}:\\overline{BC}=1:1$, 즉 $\\overline{BA}=\\overline{BC}$이다.\n$\\overline{BC}=3-(-2)=5$이므로 $\\overline{BA}=\\sqrt{(0-(-2))^2+(a-0)^2}=\\sqrt{4+a^2}=5$이다.\n양변을 제곱하면 $4+a^2=25$에서 $a^2=21$이므로 양수 $a=\\sqrt{21}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점 각의 이등분선이 대변 중점을 지나는 이등변삼각형 성질로 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각의 이등분선 정리 및 거리 공식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그림 없이 좌표와 조건만으로 이등변삼각형 $\\overline{BA}=\\overline{BC}$를 이끌어내어 무리수 $a=\\sqrt{21}$을 구하도록 했다.",
    "level": "중",
    "primaryMethod": "내각의 이등분선이 대변의 중점을 지나므로 $\\overline{BA}=\\overline{BC}$임을 이용한다.",
    "decisiveStep": "$\\overline{BA}=\\overline{BC}=5$에서 $4+a^2=25$를 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "각의 이등분선과 중점 일치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ANGLE_BISECTOR_ISOSCELES",
      "templateKey": "TPL_BISECTOR_THROUGH_MIDPOINT",
      "why": "high1.json H1-RPM-054: 각의 이등분선이 중점을 지날 조건"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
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
            "term": "양수",
            "src": "stem",
            "quote": "양수 $a$의 값"
          }
        ],
        "method": [
          {
            "term": "이등분선",
            "src": "stem",
            "quote": "이등분선",
            "evidenceType": "DIRECT"
          },
          {
            "term": "중점",
            "src": "stem",
            "quote": "중점",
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
    "problemTypeKey": "PT_LINE_ANGLE_BISECTOR"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "내분",
      "수선"
    ],
    "content": "두 점 $A(1, 2)$, $B(a, b)$를 잇는 선분 $AB$와 직선 $l: 2x+y-9=0$이 점 $C$에서 수직으로 만나고, 점 $C$가 선분 $AB$를 $1:2$로 내분할 때, $a+b$의 값은? [5점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "①",
    "solution": "선분 $AB$와 직선 $l: 2x+y-9=0$이 점 $C$에서 수직으로 만나므로 점 $C$는 점 $A(1, 2)$에서 직선 $l$에 내린 수선의 발이다.\n직선 $l$의 기울기가 $-2$이므로 직선 $AB$의 기울기는 $\\dfrac{1}{2}$이고 방정식은 $y=\\dfrac{1}{2}(x-1)+2$, 즉 $x-2y+3=0$이다.\n두 직선 $2x+y-9=0$과 $x-2y+3=0$을 연립하면 $x=3$, $y=3$이므로 $C(3, 3)$이다.\n점 $C(3, 3)$이 선분 $AB$를 $1:2$로 내분하므로\n$\\dfrac{1\\cdot a+2\\cdot 1}{1+2}=3$, $\\dfrac{1\\cdot b+2\\cdot 2}{1+2}=3$이다.\n따라서 $a+2=9$에서 $a=7$, $b+4=9$에서 $b=5$이므로 $a+b=7+5=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점 A에서 직선에 내린 수선의 발 C가 선분 AB의 내분점일 때 B의 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수선의 발 교점 계산과 내분점 역산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 $AB$와 직선 $l$의 직교 교점 $C$를 먼저 수선의 발로 구한 뒤 $1:2$ 내분점 역산으로 $B(a, b)$를 찾는 2단계 추론을 유지했다.",
    "level": "상",
    "primaryMethod": "점 $A$를 지나고 $l$에 수직인 직선과 $l$의 교점 $C(3, 3)$을 구한 뒤 $1:2$ 내분점 공식으로 $B$를 역산한다.",
    "decisiveStep": "교점 $C$가 곧 수선의 발임을 파악해 연립방정식으로 $C(3, 3)$을 먼저 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "수선의 발과 내분점 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FOOT_AND_DIVIDE",
      "templateKey": "TPL_ORTHO_INTERSECT_INT_DIV_RECOVER",
      "why": "high1.json H1-RPM-061: 수선의 발과 1:2 내분 역산"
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
            "term": "내분",
            "src": "stem",
            "quote": "$1:2$로 내분할 때"
          }
        ],
        "method": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $l: 2x+y-9=0$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_GEOMETRY_RATIO"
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "직선",
      "넓이"
    ],
    "content": "직선 $y=m(x+2)$ ($m>0$)와 원 $(x-3)^2+y^2=25$의 두 교점 $A, B$에 대하여 $\\overline{AB}=8$일 때, 이 직선과 $x$축, $y$축으로 둘러싸인 삼각형의 넓이는? [5.1점]",
    "choices": [
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "원 $(x-3)^2+y^2=25$의 중심은 $(3, 0)$이고 반지름의 길이는 $5$이다.\n현의 길이 $\\overline{AB}=8$이므로 중심 $(3, 0)$에서 직선 $mx-y+2m=0$까지의 거리 $d$는\n$d=\\sqrt{5^2-4^2}=3$이다.\n점과 직선 사이의 거리 공식에 의하여 $\\dfrac{|3m+2m|}{\\sqrt{m^2+1}}=3$, 즉 $|5m|=3\\sqrt{m^2+1}$이다.\n양변을 제곱하면 $25m^2=9m^2+9$에서 $16m^2=9$이므로 $m>0$에서 $m=\\dfrac{3}{4}$이다.\n직선 $y=\\dfrac{3}{4}(x+2)=\\dfrac{3}{4}x+\\dfrac{3}{2}$의 $x$절편은 $-2$, $y$절편은 $\\dfrac{3}{2}$이므로\n구하는 삼각형의 넓이는 $\\dfrac{1}{2}\\times 2\\times\\dfrac{3}{2}=\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 현 길이가 주어졌을 때 양의 기울기 m을 구해 좌표축 삼각형 넓이를 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "현 피타고라스 거리, 점-직선 거리 방정식, 절편 넓이 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3:4:5$ 직각삼각형 현 조건을 만족하도록 반지름 $5$, 현 길이 $8$로 재구성해 $m=\\frac{3}{4}$과 좌표축 삼각형 넓이를 구하게 했다.",
    "level": "상",
    "primaryMethod": "반지름 $5$, 현의 절반 $4$에서 중심-직선 거리 $3$을 구해 $m=\\dfrac{3}{4}$을 얻은 뒤 좌표축 삼각형 넓이를 계산한다.",
    "decisiveStep": "$m>0$ 조건으로 유일한 기울기 $m=\\dfrac{3}{4}$을 확정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "현의 길이와 좌표축 삼각형 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_CHORD",
      "templateKey": "TPL_CHORD_345_SLOPE_AXIS_AREA",
      "why": "high1.json H1-RPM-066: 현의 길이로 기울기 결정 후 좌표축 넓이"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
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
            "quote": "삼각형의 넓이"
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
            "quote": "원 $(x-3)^2+y^2=25$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_CHORD_LENGTH",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_강남여고_1학기_기말_고1_유사2/q19-solution.plan.json",
    "solutionImage": "assets/images/22_강남여고_1학기_기말_고1_유사2/q19-solution.svg"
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
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동",
    "tags": [
      "객관식",
      "대칭이동",
      "직선"
    ],
    "content": "직선 $l: 2x+y-4=0$을 직선 $y=x+1$에 대하여 대칭이동한 직선을 $l'$이라 할 때, 직선 $l'$의 방정식은? [5.2점]",
    "choices": [
      "$x+2y-3=0$",
      "$x+2y-5=0$",
      "$x-2y+3=0$",
      "$2x+y-5=0$",
      "$2x-y=0$"
    ],
    "answer": "②",
    "solution": "두 직선 $2x+y-4=0$과 $y=x+1$의 교점을 구하면 $2x+(x+1)-4=0$에서 $x=1, y=2$이므로 교점은 $(1, 2)$이다.\n직선 $l: 2x+y-4=0$ 위의 또 다른 한 점 $P(0, 4)$를 직선 $y=x+1$에 대하여 대칭이동한 점을 $P'(a, b)$라 하자.\n선분 $PP'$의 중점 $\\left(\\dfrac{a}{2}, \\dfrac{b+4}{2}\\right)$이 직선 $y=x+1$ 위에 있으므로 $\\dfrac{b+4}{2}=\\dfrac{a}{2}+1$, 즉 $a-b=2$이고,\n직선 $PP'$이 $y=x+1$과 수직이므로 $\\dfrac{b-4}{a-0}=-1$, 즉 $a+b=4$이다.\n두 식을 연립하면 $a=3, b=1$이므로 $P'(3, 1)$이다.\n직선 $l'$은 두 점 $(1, 2)$, $(3, 1)$을 지나므로 기울기는 $\\dfrac{1-2}{3-1}=-\\dfrac{1}{2}$이고 방정식은\n$y=-\\dfrac{1}{2}(x-1)+2$, 즉 $x+2y-5=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선을 y=x+1에 대하여 대칭이동한 직선의 방정식을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점과 임의의 한 점의 직선 대칭점 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축을 원점을 지나지 않는 $y=x+1$로 바꾸어 교점 $(1,2)$와 대칭점 $(3,1)$을 직접 구해 직선을 세우도록 심화했다.",
    "level": "상",
    "primaryMethod": "두 직선의 교점 $(1, 2)$와 $l$ 위 한 점 $(0, 4)$의 대칭점 $(3, 1)$을 지나는 직선을 구한다.",
    "decisiveStep": "$y=x+1$ 대칭에서 중점 조건 $a-b=2$와 수직 조건 $a+b=4$를 연립한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "직선에 대한 대칭이동",
      "l4": "직선을 직선 y=x+1에 대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_REFLECT_LINE",
      "templateKey": "TPL_REFLECT_LINE_ABOUT_LINE",
      "why": "high1.json H1-RPM-070: 직선 y=x+1에 대한 직선 대칭이동"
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
            "quote": "직선 $l'$의 방정식"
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
            "term": "교점",
            "src": "solution",
            "quote": "교점",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "원",
      "접선",
      "기울기"
    ],
    "content": "서술형 1. $x$축의 양의 방향과 이루는 각의 크기가 $30^\\circ$이고, 원 $x^2+y^2=27$에 접하는 직선의 방정식을 모두 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$y=\\dfrac{\\sqrt{3}}{3}x+6$ 또는 $y=\\dfrac{\\sqrt{3}}{3}x-6$",
    "solution": "$x$축의 양의 방향과 이루는 각의 크기가 $30^\\circ$이므로 직선의 기울기는 $m=\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$이다.\n원 $x^2+y^2=27$의 반지름의 길이는 $r=\\sqrt{27}=3\\sqrt{3}$이다.\n기울기가 $m$이고 원 $x^2+y^2=r^2$에 접하는 직선의 방정식은 $y=mx\\pm r\\sqrt{m^2+1}$이므로\n$y=\\dfrac{\\sqrt{3}}{3}x\\pm 3\\sqrt{3}\\sqrt{\\left(\\dfrac{\\sqrt{3}}{3}\\right)^2+1}=\\dfrac{\\sqrt{3}}{3}x\\pm 3\\sqrt{3}\\cdot\\dfrac{2}{\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}x\\pm 6$이다.\n따라서 구하는 직선의 방정식은 $y=\\dfrac{\\sqrt{3}}{3}x+6$ 또는 $y=\\dfrac{\\sqrt{3}}{3}x-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각비 기울기와 원의 접선 공식을 적용하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 계산 및 접선 공식 대입만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름을 $3\\sqrt{3}$으로 두어 $\\sqrt{m^2+1}=\\frac{2}{\\sqrt{3}}$과 곱해져 정수 절편 $\\pm 6$이 나오도록 설계했다.",
    "level": "하",
    "primaryMethod": "기울기 $\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$과 반지름 $3\\sqrt{3}$을 원의 접선 공식에 대입한다.",
    "decisiveStep": "$3\\sqrt{3}\\cdot\\dfrac{2}{\\sqrt{3}}=6$으로 절편을 깔끔히 약분한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "삼각비 기울기가 주어진 원의 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TPL_ANGLE_TANGENT_CIRCLE",
      "why": "high1.json H1-RPM-067: 30도 기울기와 정수 절편 접선"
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
            "term": "직선",
            "src": "stem",
            "quote": "직선의 방정식"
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
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2=27$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "도형의 이동",
    "tags": [
      "서술형",
      "원",
      "대칭이동",
      "수직이등분선"
    ],
    "content": "서술형 2. 두 원 $x^2+y^2-2x+4y+1=0$, $x^2+y^2-6x-4y+9=0$이 직선 $y=ax+b$에 대하여 서로 대칭일 때, $ab$의 값을 구하는 과정을 서술하시오. (단, $a, b$는 상수) [5점]",
    "choices": [],
    "answer": "$-\\dfrac{1}{2}$",
    "solution": "두 원의 방정식을 각각 표준형으로 변형하면\n$(x-1)^2+(y+2)^2=4$, $(x-3)^2+(y-2)^2=4$이다.\n두 원의 반지름의 길이가 모두 $2$로 같으므로 직선 $y=ax+b$는 두 원의 중심 $C_1(1, -2)$와 $C_2(3, 2)$를 이은 선분의 수직이등분선이다.\n선분 $C_1C_2$의 중점은 $\\left(\\dfrac{1+3}{2}, \\dfrac{-2+2}{2}\\right)=(2, 0)$이고, 직선 $C_1C_2$의 기울기는 $\\dfrac{2-(-2)}{3-1}=2$이다.\n따라서 수직이등분선의 기울기는 $-\\dfrac{1}{2}$이고 점 $(2, 0)$을 지나므로\n$y=-\\dfrac{1}{2}(x-2)=-\\dfrac{1}{2}x+1$이다.\n그러므로 $a=-\\dfrac{1}{2}$, $b=1$이므로 $ab=-\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 합동 원의 대칭축 직선 방정식을 두 중심의 수직이등분선으로 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 수직이등분선 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름이 $2$로 같은 두 합동 원이 직선 대칭이 될 때 중심의 수직이등분선을 서술하도록 좌표를 재설계했다.",
    "level": "중",
    "primaryMethod": "두 원의 중심 $(1, -2), (3, 2)$의 수직이등분선이 대칭축 $y=ax+b$임을 이용한다.",
    "decisiveStep": "선분 $C_1C_2$의 중점 $(2, 0)$과 수직 기울기 $-\\dfrac{1}{2}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "두 원의 대칭축 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_CIRCLES_SYMMETRY",
      "templateKey": "TPL_CIRCLE_CENTER_PERP_BISECTOR",
      "why": "high1.json H1-RPM-070: 두 원 대칭축 수직이등분선 서술형"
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
            "quote": "$a, b$는 상수"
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
            "term": "원",
            "src": "stem",
            "quote": "두 원"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12,
    "subUnit": "대칭이동",
    "problemTypeKey": "PT_MOVE_REFLECTION_AXIS",
    "templateKey": "TT_REFLECTION_AXIS"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "category": "평면좌표",
    "tags": [
      "서술형",
      "평면좌표",
      "외분",
      "내분"
    ],
    "content": "서술형 3. 세 점 $A(a, 1)$, $B(7, b)$, $C(-a, b+5)$에 대하여 선분 $AB$를 $3:1$로 외분하는 점의 좌표가 $(10, -5)$이고, 선분 $BC$를 $2:1$로 내분하는 점의 좌표가 $(x, y)$이다. $x+y$의 값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$2$",
    "solution": "선분 $AB$를 $3:1$로 외분하는 점의 좌표는 $\\left(\\dfrac{3\\cdot 7-1\\cdot a}{3-1}, \\dfrac{3\\cdot b-1\\cdot 1}{3-1}\\right)=\\left(\\dfrac{21-a}{2}, \\dfrac{3b-1}{2}\\right)$이다.\n이 점이 $(10, -5)$이므로 $\\dfrac{21-a}{2}=10$에서 $a=1$, $\\dfrac{3b-1}{2}=-5$에서 $b=-3$이다.\n따라서 $B(7, -3)$, $C(-1, 2)$이므로 선분 $BC$를 $2:1$로 내분하는 점 $(x, y)$는\n$x=\\dfrac{2\\cdot(-1)+1\\cdot 7}{2+1}=\\dfrac{5}{3}$, $y=\\dfrac{2\\cdot 2+1\\cdot(-3)}{2+1}=\\dfrac{1}{3}$이다.\n그러므로 $x+y=\\dfrac{5}{3}+\\dfrac{1}{3}=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외분점 역산 후 내분점 좌표의 합을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "외분점 공식 역산 및 내분점 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분비 $3:1$과 내분비 $2:1$로 비율을 바꾸어 분수 좌표가 나오더라도 $x+y$가 정수 $2$로 떨어지도록 설계했다.",
    "level": "중",
    "primaryMethod": "외분점 공식으로 $a=1, b=-3$을 구한 뒤 $B, C$의 $2:1$ 내분점 좌표를 계산한다.",
    "decisiveStep": "$\\dfrac{21-a}{2}=10, \\dfrac{3b-1}{2}=-5$에서 $B(7, -3), C(-1, 2)$를 확정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "외분점 역산과 내분점 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DIVIDE",
      "templateKey": "TPL_EXT_RECOVER_THEN_INT_SUM",
      "why": "high1.json H1-RPM-054: 3:1 외분 역산 후 2:1 내분"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$2:1$로 내분하는 점"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "$3:1$로 외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COORD_SECTION",
    "templateKey": "TPL_SECTION_BOTH"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6.0,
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
      "거리",
      "최댓값"
    ],
    "content": "서술형 4. 원점과 직선 $2x+y-5+k(x-3y+1)=0$ 사이의 거리를 $f(k)$라 할 때, $f(k)$의 최댓값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$\\sqrt{5}$",
    "solution": "직선 $2x+y-5+k(x-3y+1)=0$은 모든 실수 $k$에 대하여\n두 직선 $2x+y-5=0$, $x-3y+1=0$의 교점을 지난다.\n두 식을 연립하면 $x=3y-1$이므로\n$2(3y-1)+y-5=0$, $7y=7$에서 $P=(2,1)$이다.\n\n$P$는 각 직선 위에 있으므로 원점에서 직선까지의 수선 거리는 $OP$보다 클 수 없다.\n따라서 $f(k)\\le OP=\\sqrt{2^2+1^2}=\\sqrt5$이다.\n이 상한을 허용되는 직선에서 실제로 얻는지 확인한다.\n$k=0$이면 직선은 $2x+y-5=0$이다.\n이 직선의 기울기는 $-2$, $OP$의 기울기는 $1/2$이므로 서로 수직이다.\n따라서 수선의 발이 $P$이고\n$f(0)=\\dfrac{|-5|}{\\sqrt{2^2+1^2}}=\\sqrt5$이다.\n그러므로 $f(k)$의 최댓값은 $\\sqrt5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점을 지나는 직선과 원점 사이의 거리 함수 f(k)의 최댓값을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정점 추출 및 원점-정점 거리 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정점이 $(2, 1)$인 일반형 두 직선의 항등식 직선으로 바꾸어 원점에서의 거리 최댓값 $\\sqrt{5}$를 구하게 했다.",
    "level": "중",
    "primaryMethod": "$k$에 관한 항등식으로 정점 $P(2, 1)$을 구한 뒤 $\\overline{OP}$의 길이를 최댓값으로 제시한다.",
    "decisiveStep": "직선이 선분 $OP$와 수직일 때 원점과의 거리가 $\\overline{OP}$로 최대임을 서술한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "정점을 지나는 직선 거리 최댓값 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FIXED_POINT_LINE_DIST",
      "templateKey": "TPL_ORIGIN_TO_PENCIL_MAX_ESSAY",
      "why": "high1.json H1-RPM-062: 정점 (2,1) 원점 거리 최댓값 서술형"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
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
            "quote": "$f(k)$의 최댓값"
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
            "term": "원점",
            "src": "stem",
            "quote": "원점"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_LINE_DISTANCE_EXTREMUM",
    "templateKey": "TPL_DISTANCE_EXTREMUM_SINGLE_POINT"
  }
];
