/* 2023학년도 금당고 고1 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "23_금당고_1학기_기말_고1_유사2";
window.examDisplayTitle = "23_금당고_1학기_기말_고1_유사2";
window.examMeta = {
  stem: "23_금당고_1학기_기말_고1_유사2",
  sourceArchiveFile: "original/high/h1/1final/23_금당고_1학기_기말_고1_기출.js",
  examFolder: "1final",
  grade: "고1",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 21,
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
    "content": "평면 위의 두 점 $A(a, -1)$, $B(4, 3)$ 사이의 거리가 $5$일 때, 모든 실수 $a$의 값의 합은? [3.8점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "두 점 사이의 거리 공식에 의하여 $\\overline{AB}=\\sqrt{(4-a)^2+(3-(-1))^2}=5$이다.\n양변을 제곱하면 $(4-a)^2+16=25$이므로 $(a-4)^2=9$이다.\n따라서 $a-4=\\pm 3$에서 $a=7$ 또는 $a=1$이다.\n그러므로 모든 실수 $a$의 값의 합은 $7+1=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리가 주어졌을 때 미지 좌표의 합을 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식 양변 제곱과 이차방정식 두 해 합산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표에서 거리를 구하는 순방향 문제를 거리가 주어졌을 때 미지 좌표의 합을 구하는 역산 문제로 전환했다.",
    "level": "하",
    "primaryMethod": "거리 공식 $(a-4)^2+4^2=5^2$을 풀어 두 실수 $a=1, 7$을 구해 합산한다.",
    "decisiveStep": "$(a-4)^2=9$에서 두 해 $a=7, 1$을 모두 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-053: 거리가 5일 때 미지 x좌표의 모든 실수 값 합을 구하는 역산 구조로 변형"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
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
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합"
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
            "quote": "실수 $a$"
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
    "points": 3.8,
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
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "사차방정식",
      "복소수"
    ],
    "content": "다음 중 사차방정식 $x^4-625=0$의 근이 아닌 것은? [3.8점]",
    "choices": [
      "$5$",
      "$-5$",
      "$2$",
      "$5i$",
      "$-5i$"
    ],
    "answer": "③",
    "solution": "인수분해 공식에 의하여 $x^4-625=(x^2-25)(x^2+25)=(x-5)(x+5)(x-5i)(x+5i)=0$이다.\n따라서 네 근은 $5, -5, 5i, -5i$이므로 근이 아닌 것은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^4-625=0을 복소수 범위에서 인수분해해 근을 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차공식 연속 인수분해만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 범위 인수분해로 네 근 $\\pm 5, \\pm 5i$를 찾고 근이 아닌 것을 가리게 했다.",
    "level": "하",
    "primaryMethod": "$x^4-625=(x^2-25)(x^2+25)=0$으로 인수분해해 실근 $\\pm 5$와 허근 $\\pm 5i$를 구한다.",
    "decisiveStep": "$x^2+25=0$의 근이 $\\pm 5i$임을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039: 사차방정식 x^4-625=0으로 바꾸고 근 판별 문항으로 구성"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4-625=0$"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "인수분해 공식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "5i"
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
    "points": 3.8,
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
      "직선",
      "기울기"
    ],
    "content": "두 점 $(1, -1)$, $(3, 3)$을 지나는 직선의 방정식이 $y=mx+n$일 때, $m+n$의 값은? [3.8점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$1$",
      "$2$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "두 점 $(1, -1)$, $(3, 3)$을 지나는 직선의 기울기 $m$은 $m=\\dfrac{3-(-1)}{3-1}=\\dfrac{4}{2}=2$이다.\n점 $(1, -1)$을 지나므로 $y-(-1)=2(x-1)$, 즉 $y=2x-3$이다.\n따라서 $m=2, n=-3$이므로 $m+n=2+(-3)=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점을 지나는 직선의 기울기와 y절편의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 공식과 한 점 대입 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 직접 제시에서 두 점을 이용해 기울기를 먼저 구한 뒤 $m+n$을 구하는 구조로 전환했다.",
    "level": "하",
    "primaryMethod": "두 점 $(1, -1), (3, 3)$으로 기울기 $m=2$를 먼저 구한 뒤 한 점을 대입해 $n=-3$을 구한다.",
    "decisiveStep": "기울기를 직접 주지 않고 두 점으로 계산하도록 한 단계를 추가했다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_TWO_POINTS",
      "why": "high1.json H1-RPM-060: 한 점과 기울기 대신 두 점을 지나는 직선의 m+n 구하기로 변형"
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
            "quote": "$m+n$의 값"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "직선의 기울기 $m$"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선의 방정식"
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
    "points": 3.8,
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
      "정수"
    ],
    "content": "부등식 $1 \\le |x-2| \\lt 4$를 만족시키는 모든 정수 $x$의 값의 합은? [3.8점]",
    "choices": [
      "$8$",
      "$12$",
      "$10$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "(i) $|x-2|\\ge 1$에서 $x-2\\le -1$ 또는 $x-2\\ge 1$이므로 $x\\le 1$ 또는 $x\\ge 3$이다.\n(ii) $|x-2|<4$에서 $-4<x-2<4$이므로 $-2<x<6$이다.\n공통부분은 $-2<x\\le 1$ 또는 $3\\le x<6$이므로 정수 $x$는 $-1, 0, 1, 3, 4, 5$이다.\n따라서 구하는 합은 $(-1)+0+1+3+4+5=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양쪽 범위가 제한된 절댓값 부등식을 만족시키는 정수의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 절댓값 부등식의 교집합 구간 내 정수 합산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $|x-1|<2$ 개수 세기에서 $1\\le |x-2|<4$의 두 구간 정수 합으로 구조를 발전시켰다.",
    "level": "하",
    "primaryMethod": "$|x-2|\\ge 1$과 $|x-2|<4$를 동시에 만족시키는 두 구간의 정수 $-1, 0, 1, 3, 4, 5$를 합한다.",
    "decisiveStep": "가운데 정수 $x=2$가 제외됨을 확인하고 양쪽 등호 여부를 가린다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-046: 단일 절댓값 부등식을 1<=|x-2|<4 양방향 부등식 및 정수 합으로 변형"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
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
            "term": "절댓값",
            "src": "stem",
            "quote": "|x-2| \\lt 4"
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
            "term": "등호조건",
            "src": "solution",
            "quote": "-2<x\\le 1"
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
      "기울기"
    ],
    "content": "직선 $y=2x-5$에 수직이고 점 $(4, 2)$를 지나는 직선의 방정식은? [4.0점]",
    "choices": [
      "$y=2x-1$",
      "$y=2x+1$",
      "$y=-\\dfrac{1}{2}x+4$",
      "$y=-\\dfrac{1}{2}x+2$",
      "$y=-2x+6$"
    ],
    "answer": "③",
    "solution": "직선 $y=2x-5$의 기울기가 $2$이므로 이 직선에 수직인 직선의 기울기는 $-\\dfrac{1}{2}$이다.\n기울기가 $-\\dfrac{1}{2}$이고 점 $(4, 2)$를 지나는 직선의 방정식은 $y-2=-\\dfrac{1}{2}(x-4)$, 즉 $y=-\\dfrac{1}{2}x+4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 직선에 수직이고 한 점을 지나는 직선의 방정식을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 기울기 -1/2 도출과 점-기울기 식 정리만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행한 직선 구하기를 수직인 직선 구하기로 바꾸어 기울기 역수 부호 반전을 적용하게 했다.",
    "level": "하",
    "primaryMethod": "직선 $y=2x-5$의 기울기 $2$에서 수직 기울기 $-\\frac{1}{2}$을 구해 점 $(4, 2)$를 대입한다.",
    "decisiveStep": "평행이 아니라 수직 조건이므로 기울기 곱이 $-1$임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "high1.json H1-RPM-062: 평행 조건을 수직 조건으로 전환"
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
            "quote": "지나는 직선의 방정식"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "수직인 직선의 기울기는 $-\\dfrac{1}{2}$"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "점 $(4, 2)$"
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
    "points": 4.0,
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
      "원의방정식",
      "반지름"
    ],
    "content": "원 $x^2+y^2+4x-8y+7=0$의 중심의 좌표가 $(a, b)$이고 반지름의 길이가 $r$일 때, $a^2+b+r^2$의 값은? [4.0점]",
    "choices": [
      "$17$",
      "$19$",
      "$23$",
      "$21$",
      "$25$"
    ],
    "answer": "④",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x+2)^2+(y-4)^2=-7+4+16=13$이다.\n따라서 중심의 좌표는 $(-2, 4)$이고 반지름의 제곱은 $r^2=13$이므로 $a=-2, b=4, r^2=13$이다.\n그러므로 $a^2+b+r^2=(-2)^2+4+13=21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 원의 방정식에서 중심 좌표와 반지름 제곱의 조합 값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형만으로 중심과 r^2이 바로 구해지는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심을 제2사분면으로 옮기고 반지름이 무리수 $\\sqrt{13}$이 되도록 상수항을 조정했다.",
    "level": "중",
    "primaryMethod": "일반형을 $(x+2)^2+(y-4)^2=13$으로 고쳐 $a=-2, b=4, r^2=13$을 구한다.",
    "decisiveStep": "음수 $a=-2$의 제곱과 $r^2=13$을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "일반형에서 원 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_EQUATION",
      "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION",
      "why": "high1.json H1-RPM-067: 중심을 제2사분면 (-2, 4)로 옮기고 r^2=13인 비제곱수 반지름으로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a^2+b+r^2$의 값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "표준형으로 변형하면",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $x^2+y^2+4x-8y+7=0$"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이"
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
      "수직이등분선",
      "절편"
    ],
    "content": "두 점 $A(-3, 2)$, $B(1, 4)$를 잇는 선분 $AB$의 수직이등분선의 $y$절편은? [4.0점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$2$",
      "$1$",
      "$3$"
    ],
    "answer": "④",
    "solution": "선분 $AB$의 중점 $M$의 좌표는 $\\left(\\dfrac{-3+1}{2},\\ \\dfrac{2+4}{2}\\right)=(-1, 3)$이다.\n직선 $AB$의 기울기는 $\\dfrac{4-2}{1-(-3)}=\\dfrac{2}{4}=\\dfrac{1}{2}$이므로 수직이등분선의 기울기는 $-2$이다.\n따라서 수직이등분선의 방정식은 $y-3=-2(x+1)$, 즉 $y=-2x+1$이므로 $y$절편은 $1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점의 수직이등분선의 y절편을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중점 좌표와 수직 기울기 -2 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점의 좌표를 바꾸고 $x$절편 대신 $y$절편을 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "선분 $AB$의 중점 $(-1, 3)$과 수직 기울기 $-2$로 수직이등분선의 방정식을 세워 $y$절편을 구한다.",
    "decisiveStep": "수직이등분선이 중점 $(-1, 3)$을 지나고 기울기가 $-2$임을 연립한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "high1.json H1-RPM-062: x절편 대신 y절편 구하기로 목표 전환"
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
            "quote": "$y$절편"
          }
        ],
        "method": [
          {
            "term": "수직이등분선",
            "src": "stem",
            "quote": "수직이등분선"
          }
        ],
        "given": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "선분 $AB$의 중점 $M$"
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
    "points": 4.2,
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
      "각의이등분선정리"
    ],
    "content": "세 점 $A(1, 4)$, $B(-2, 0)$, $C(6, -8)$을 꼭짓점으로 하는 삼각형 $ABC$에서 $\\angle A$의 이등분선이 변 $BC$와 만나는 점을 $D(a, b)$라 할 때, $a+b$의 값은? (단, $a, b$는 상수이다.) [4.2점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$-3$",
      "$-1$",
      "$0$"
    ],
    "answer": "②",
    "solution": "두 변 $AB, AC$의 길이를 구하면\n$\\overline{AB}=\\sqrt{(-2-1)^2+(0-4)^2}=\\sqrt{9+16}=5$,\n$\\overline{AC}=\\sqrt{(6-1)^2+(-8-4)^2}=\\sqrt{25+144}=13$이다.\n삼각형의 내각의 이등분선 정리에 의하여 $\\overline{BD}:\\overline{DC}=\\overline{AB}:\\overline{AC}=5:13$이므로 점 $D$는 변 $BC$를 $5:13$으로 내분하는 점이다.\n따라서 $a=\\dfrac{5\\cdot 6+13\\cdot (-2)}{5+13}=\\dfrac{4}{18}=\\dfrac{2}{9}$, $b=\\dfrac{5\\cdot (-8)+13\\cdot 0}{5+13}=-\\dfrac{40}{18}=-\\dfrac{20}{9}$이다.\n그러므로 $a+b=\\dfrac{2}{9}-\\dfrac{20}{9}=-\\dfrac{18}{9}=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "좌표가 주어진 삼각형의 내각 이등분선과 대변의 교점 좌표 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 변 길이비 5:13 계산과 내분점 공식 적용만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 삼각형 변 길이 $5, 13$을 이용해 내분비 $5:13$으로 정수 합 $-2$가 나오게 설계했다.",
    "level": "중",
    "primaryMethod": "$\\overline{AB}=5$, $\\overline{AC}=13$을 구해 각의 이등분선 정리로 변 $BC$의 $5:13$ 내분점 $D$를 찾는다.",
    "decisiveStep": "내각의 이등분선 정리 $\\overline{BD}:\\overline{DC}=5:13$을 내분점 공식에 정확히 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_INTERNAL",
      "why": "high1.json H1-RPM-055: 그림 없이 좌표만으로 완결하고 5:12:13 직각삼각형 비로 정수 합 -2 도출"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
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
            "term": "각의이등분선정리",
            "src": "solution",
            "quote": "내각의 이등분선 정리"
          }
        ],
        "given": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "$5:13$으로 내분하는 점"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "두 변 $AB, AC$의 길이"
          }
        ]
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
    "points": 4.2,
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
    "content": "원 $x^2+y^2=169$와 직선 $5x+12y-k=0$ ($k \\gt 0$)의 두 교점을 $A, B$라 할 때, 삼각형 $OAB$의 둘레의 길이가 $50$이다. 양수 $k$의 값은? (단, $O$는 원점이다.) [4.2점]",
    "choices": [
      "$52$",
      "$56$",
      "$60$",
      "$64$",
      "$65$"
    ],
    "answer": "⑤",
    "solution": "원 $x^2+y^2=169$의 중심은 원점 $O(0, 0)$, 반지름의 길이는 $r=13$이다.\n$\\overline{OA}=\\overline{OB}=13$이고 삼각형 $OAB$의 둘레의 길이가 $50$이므로 현 $AB$의 길이는 $\\overline{AB}=50-26=24$이다.\n원점 $O$에서 직선 $5x+12y-k=0$까지의 거리를 $d$라 하면 피타고라스 정리에 의하여\n$d=\\sqrt{13^2-12^2}=\\sqrt{169-144}=5$이다.\n점과 직선 사이의 거리 공식에서 $d=\\dfrac{|-k|}{\\sqrt{5^2+12^2}}=\\dfrac{k}{13}=5$ ($k>0$)이므로 $k=65$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원점 중심 원과 직선이 만드는 이등변삼각형 OAB의 둘레가 주어졌을 때 직선 상수항 k를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "현 길이 24 계산, 피타고라스 거리 d=5 도출 및 점-직선 거리 공식 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 $13$과 $5:12:13$ 비를 적용해 직선의 상수 $k=65$를 역산하도록 변형했다.",
    "level": "중",
    "primaryMethod": "삼각형 $OAB$의 둘레 $50$에서 $\\overline{AB}=24$를 구하고, $5:12:13$ 직각삼각형으로 원점 거리 $d=5$를 찾아 $k$를 구한다.",
    "decisiveStep": "$\\overline{OA}=\\overline{OB}=13$이므로 $\\overline{AB}=24$, 반현 길이 $12$에서 $d=5$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_CHORD_LENGTH",
      "why": "high1.json H1-RPM-069: 반지름 13, 둘레 50, 직선 5x+12y-k=0으로 5-12-13 피타고라스 비 적용"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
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
            "term": "현",
            "src": "solution",
            "quote": "현 $AB$의 길이"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "점과 직선 사이의 거리 공식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $x^2+y^2=169$"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름의 길이는 $r=13$"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식",
    "tags": [
      "객관식",
      "허근",
      "켤레복소수"
    ],
    "content": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때, 보기에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.2점]<br><div class='note-box'><b>&lt;보기&gt;</b><br>ㄱ. $\\omega+\\dfrac{1}{\\omega}=1$<br>ㄴ. $\\dfrac{1}{1+\\omega}+\\dfrac{1}{1+\\overline{\\omega}}=1$<br>ㄷ. $1+\\omega+\\omega^2+\\cdots+\\omega^{10}=1+\\omega$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$\\omega$는 $x^3+1=(x+1)(x^2-x+1)=0$의 허근이므로 $\\omega^2-\\omega+1=0$, $\\omega^3=-1$, $\\omega^6=1$이고, $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\omega^2-\\omega+1=0$의 양변을 $\\omega$로 나누면 $\\omega+\\dfrac{1}{\\omega}=1$이므로 참이다.\nㄴ. $\\dfrac{1}{1+\\omega}+\\dfrac{1}{1+\\overline{\\omega}}=\\dfrac{(1+\\overline{\\omega})+(1+\\omega)}{(1+\\omega)(1+\\overline{\\omega})}=\\dfrac{2+(\\omega+\\overline{\\omega})}{1+(\\omega+\\overline{\\omega})+\\omega\\overline{\\omega}}=\\dfrac{2+1}{1+1+1}=1$이므로 참이다.\nㄷ. $1+\\omega+\\omega^2+\\omega^3+\\omega^4+\\omega^5=0$이므로 $1+\\omega+\\cdots+\\omega^{10}=1+\\omega+\\omega^2+\\omega^3+\\omega^4=(1+\\omega^2)+\\omega-1-\\omega=\\omega-1=\\omega^2\\ne 1+\\omega$이므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3+1=0의 허근 omega에 대한 <보기> ㄱ, ㄴ, ㄷ 진위를 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "omega^2-omega+1=0, omega^3=-1, 6주기 합 0 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근 방정식을 $x^3+1=0$으로 전환해 $6$주기 성질과 켤레복소수 분수 합을 판별하게 했다.",
    "level": "중",
    "primaryMethod": "$\\omega^2-\\omega+1=0$과 $\\omega^3=-1$, $\\omega+\\overline{\\omega}=\\omega\\overline{\\omega}=1$을 이용해 세 명제의 참·거짓을 판별한다.",
    "decisiveStep": "연속 $6$개 항의 합 $1+\\omega+\\omega^2+\\omega^3+\\omega^4+\\omega^5=0$을 이용해 ㄷ의 차수를 축소한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-043: x^3=1을 x^3+1=0으로 바꾸어 6주기 합과 켤레분수 합 진위 판별로 변형"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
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
            "term": "켤레복소수",
            "src": "stem",
            "quote": "켤레복소수"
          }
        ],
        "given": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "\\omega^6=1",
            "evidenceType": "IMPLIED"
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
    "points": 4.2,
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
      "연립부등식",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases} 2x+6 \\ge -x-3 \\\\ x^2+(2-a)x-2a \\le 0 \\end{cases}$을 만족시키는 양의 정수 $x$가 $3$개일 때, 실수 $a$의 값의 범위는? [4.2점]",
    "choices": [
      "$2 \\le a \\lt 3$",
      "$2 \\lt a \\le 3$",
      "$3 \\lt a \\le 4$",
      "$3 \\le a \\lt 4$",
      "$3 \\le a \\le 4$"
    ],
    "answer": "④",
    "solution": "첫 번째 부등식 $2x+6\\ge -x-3$에서 $3x\\ge -9$이므로 $x\\ge -3$이다.\n두 번째 부등식은 $(x+2)(x-a)\\le 0$이다.\n이 연립부등식을 만족시키는 양의 정수 $x$가 $3$개 존재하려면 $a>0$이어야 하며, 이때 두 번째 부등식의 해는 $-2\\le x\\le a$이다.\n$x\\ge -3$과의 공통부분은 $-2\\le x\\le a$이므로 이 범위 안의 양의 정수는 $1, 2, 3$의 $3$개이어야 한다.\n따라서 $3\\le a<4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립부등식을 만족하는 양의 정수가 3개가 될 매개변수 a의 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 인수분해와 양의 정수 1, 2, 3 포함 경계 등호 판정만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 정수 해 개수를 $3$개로 바꾸어 $3\\le a<4$ 경계 등호 포함 여부를 판별하게 했다.",
    "level": "중",
    "primaryMethod": "$(x+2)(x-a)\\le 0$에서 $-2\\le x\\le a$에 양의 정수 $1, 2, 3$만 들어가도록 $3\\le a<4$를 구한다.",
    "decisiveStep": "닫힌 구간 $-2\\le x\\le a$이므로 $a=3$은 포함되고 $a=4$는 제외됨을 가린다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-048: 양의 정수 개수를 3개로 바꾸고 인수분해 계수를 (x+2)(x-a)<=0으로 재설계"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 $a$의 값의 범위"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x+2)(x-a)\\le 0",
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
            "term": "등호조건",
            "src": "solution",
            "quote": "3\\le a<4"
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
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "평행",
      "정사각형"
    ],
    "content": "평행한 두 직선 $x+(a-2)y+3=0$, $ax+3y+a^2=0$ 사이의 거리와 한 변의 길이가 같은 정사각형 $ABCD$의 넓이는? (단, $a$는 상수이다.) [4.4점]",
    "choices": [
      "$\\dfrac{4}{5}$",
      "$\\dfrac{8}{5}$",
      "$\\dfrac{12}{5}$",
      "$\\dfrac{16}{5}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "두 직선이 서로 평행하므로 $\\dfrac{1}{a}=\\dfrac{a-2}{3}\\ne\\dfrac{3}{a^2}$이어야 한다.\n$a(a-2)=3$에서 $a^2-2a-3=(a-3)(a+1)=0$이므로 $a=3$ 또는 $a=-1$이다.\n(i) $a=3$일 때: $\\dfrac{1}{3}=\\dfrac{3}{9}$이므로 두 직선이 일치하여 평행하지 않다.\n(ii) $a=-1$일 때: 두 직선은 $x-3y+3=0$과 $-x+3y+1=0$, 즉 $x-3y-1=0$으로 서로 평행하다.\n두 평행선 사이의 거리는 직선 $x-3y-1=0$ 위의 점 $(1, 0)$에서 직선 $x-3y+3=0$까지의 거리이므로\n$d=\\dfrac{|1-0+3|}{\\sqrt{1^2+(-3)^2}}=\\dfrac{4}{\\sqrt{10}}$이다.\n따라서 정사각형의 넓이는 $d^2=\\dfrac{16}{10}=\\dfrac{8}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행한 두 직선 사이의 거리를 한 변으로 하는 정사각형의 넓이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행 비례식에서 일치 경우 제외 후 평행선 사이 거리 제곱 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건에서 일치하는 근 $a=3$을 거르고 $a=-1$에서의 거리 제곱 $\\frac{8}{5}$을 구하도록 구성했다.",
    "level": "중",
    "primaryMethod": "평행 조건에서 두 직선이 일치하는 $a=3$을 제외하고 $a=-1$일 때의 평행선 거리의 제곱을 구한다.",
    "decisiveStep": "$a=3$일 때 $\\frac{1}{3}=\\frac{3}{a^2}$이 되어 두 직선이 일치하므로 제외함을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "high1.json H1-RPM-064: 그림 없이 평행선 사이 거리 조건으로 완결하고 일치 경우 a=3 소거 설계"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "정사각형 $ABCD$의 넓이"
          }
        ],
        "method": [
          {
            "term": "평행",
            "src": "solution",
            "quote": "두 직선이 서로 평행하므로"
          }
        ],
        "given": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리"
          }
        ],
        "condition": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "정사각형 $ABCD$"
          }
        ]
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
    "category": "평면좌표",
    "tags": [
      "객관식",
      "넓이",
      "외분"
    ],
    "content": "삼각형 $ABC$에서 변 $BC$의 중점을 $M$, 선분 $AM$을 $2:1$로 내분하는 점을 $N$($\\overline{AN}:\\overline{NM}=2:1$), 선분 $MC$를 $3:1$로 외분하는 점을 $P$라 하자. 삼각형 $ABC$의 넓이가 삼각형 $NCP$의 넓이의 $k$배일 때, 상수 $k$의 값은? [4.4점]",
    "choices": [
      "$12$",
      "$6$",
      "$8$",
      "$10$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$M$이 변 $BC$의 중점이므로 $\\triangle AMC=\\dfrac{1}{2}\\triangle ABC$이다.\n점 $N$은 선분 $AM$을 $2:1$로 내분하므로 $\\overline{NM}=\\dfrac{1}{3}\\overline{AM}$이고, 따라서 $\\triangle NMC=\\dfrac{1}{3}\\triangle AMC=\\dfrac{1}{6}\\triangle ABC$이다.\n한편 점 $P$는 선분 $MC$를 $3:1$로 외분하는 점이므로 $\\overline{MP}:\\overline{CP}=3:1$, 즉 $\\overline{MC}:\\overline{CP}=2:1$이다.\n따라서 $\\triangle NCP=\\dfrac{1}{2}\\triangle NMC=\\dfrac{1}{2}\\times \\dfrac{1}{6}\\triangle ABC=\\dfrac{1}{12}\\triangle ABC$이다.\n그러므로 $\\triangle ABC=12\\triangle NCP$이므로 $k=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 내부의 중점, 내분점, 외분점으로 이어지는 삼각형 넓이 비율을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑변 길이비와 높이비 곱셈만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 $N$ 대신 $2:1$ 내분점 $N$과 $3:1$ 외분점 $P$를 결합해 넓이비 $12$배를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "중점 $M$($\\frac{1}{2}$), $2:1$ 내분점 $N$($\\frac{1}{3}$), $3:1$ 외분점 $P$($\\frac{1}{2}$)의 넓이 비를 차례로 곱한다.",
    "decisiveStep": "선분 $MC$를 $3:1$로 외분하면 $\\overline{CP}=\\frac{1}{2}\\overline{MC}$가 됨을 정확히 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_INTERNAL",
      "why": "high1.json H1-RPM-055: 내분비 2:1과 외분비 3:1을 조합해 넓이비 k=12 도출"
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
            "quote": "삼각형 $ABC$의 넓이"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "$3:1$로 외분하는 점"
          }
        ],
        "given": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$2:1$로 내분하는 점"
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
    "points": 4.4,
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
      "이차함수",
      "최솟값"
    ],
    "content": "$-1 \\le x \\le 2$에서 부등식 $2x+2a \\le x^2 \\le 4x+b$가 항상 성립할 때, 상수 $a, b$에 대하여 $b-2a$의 최솟값은? [4.4점]",
    "choices": [
      "$6$",
      "$4$",
      "$5$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$-1\\le x\\le 2$에서 $2a\\le x^2-2x$와 $x^2-4x\\le b$가 항상 성립해야 한다.\n(i) $f(x)=x^2-2x=(x-1)^2-1$은 $-1\\le x\\le 2$에서 $x=1$일 때 최솟값 $-1$을 가지므로 $2a\\le -1$이다.\n(ii) $g(x)=x^2-4x=(x-2)^2-4$는 $-1\\le x\\le 2$에서 $x=-1$일 때 최댓값 $(-1)^2-4(-1)=5$를 가지므로 $b\\ge 5$이다.\n따라서 $b-2a\\ge 5-(-1)=6$이므로 $b-2a$의 최솟값은 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간 [-1, 2]에서 이차식과 일차식의 연쇄 부등식이 항상 성립할 때 b-2a의 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 [-1, 2]에서 두 이차함수의 최솟값·최댓값 판별만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비대칭 구간 $[-1, 2]$에서 두 이차함수의 최대·최소 위치를 각각 판별해 $b-2a$의 최솟값을 구하게 했다.",
    "level": "중",
    "primaryMethod": "부등식을 $2a\\le x^2-2x$와 $x^2-4x\\le b$로 분리해 구간 $[-1, 2]$에서 각각 최솟값 $-1$과 최댓값 $5$를 구한다.",
    "decisiveStep": "대칭축 $x=1, 2$가 구간 $[-1, 2]$ 안에 있으므로 $x^2-2x$의 최솟값이 꼭짓점 $-1$임을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-047: 구간을 [-1, 2]로, 우변을 4x+b로 확장해 최솟값 6 도출"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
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
            "term": "최솟값",
            "src": "stem",
            "quote": "$b-2a$의 최솟값"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "f(x)=x^2-2x=(x-1)^2-1",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $2x+2a \\le x^2 \\le 4x+b$"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$-1 \\le x \\le 2$"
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
      "접선",
      "넓이"
    ],
    "content": "$x$축과 직선 $l: y=\\sqrt{3}x$에 동시에 접하고 중심이 제$1$사분면 위이면서 직선 $l$의 아래쪽에 있는 반지름의 길이가 $r$인 원이 있다. $x$축과 원이 접하는 점을 $P$, 직선 $l$과 원이 접하는 점을 $Q$, 두 점 $P, Q$를 지나는 직선이 $y$축과 만나는 점을 $R$이라 하자. 삼각형 $QOR$의 넓이가 $6\\sqrt{3}$일 때, $3r^2$의 값은? (단, $O$는 원점이다.) [4.4점]",
    "choices": [
      "$18$",
      "$24$",
      "$27$",
      "$30$",
      "$36$"
    ],
    "answer": "②",
    "solution": "직선 $l: y=\\sqrt{3}x$가 $x$축의 양의 방향과 이루는 각의 크기가 $60^\\circ$이므로, 원의 중심 $C$는 원점 $O$를 지나고 $x$축과 $30^\\circ$를 이루는 반직선 위에 있다.\n반지름의 길이가 $r$이고 $x$축에 접하므로 중심의 좌표는 $C(\\sqrt{3}r, r)$, 접점 $P$의 좌표는 $(\\sqrt{3}r, 0)$이다.\n$\\overline{OQ}=\\overline{OP}=\\sqrt{3}r$이고 $\\angle POQ=60^\\circ$이므로 삼각형 $OPQ$는 정삼각형이고, 직선 $PQ$가 $x$축과 이루는 각은 $120^\\circ$이다.\n따라서 직선 $PQ$와 $y$축의 교점 $R$에 대하여 $\\overline{OR}=\\overline{OP}\\tan 60^\\circ=\\sqrt{3}r\\cdot\\sqrt{3}=3r$이다.\n또한 점 $Q$의 $x$좌표는 $\\overline{OQ}\\cos 60^\\circ=\\dfrac{\\sqrt{3}}{2}r$이므로\n$\\triangle QOR$의 넓이는 $\\dfrac{1}{2}\\times \\overline{OR}\\times \\dfrac{\\sqrt{3}}{2}r=\\dfrac{1}{2}\\times 3r\\times \\dfrac{\\sqrt{3}}{2}r=\\dfrac{3\\sqrt{3}}{4}r^2=6\\sqrt{3}$이다.\n따라서 $r^2=8$이므로 $3r^2=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x축과 직선 y=sqrt(3)x에 동시에 접하는 원의 두 접점이 이루는 삼각형 QOR의 넓이로 r^2을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "30도 각이등분선 중심 좌표, 정삼각형 OPQ 성질 및 삼각형 넓이 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접하는 기준 축을 $x$축과 $y=\\sqrt{3}x$로 바꾸어 중심 각도 $30^\\circ$와 $y$축 절편 $R$을 구하도록 전환했다.",
    "level": "상",
    "primaryMethod": "직선 $l$의 각도 $60^\\circ$의 이등분선 위 중심 $C(\\sqrt{3}r, r)$과 정삼각형 $OPQ$ 성질로 $\\overline{OR}=3r$을 구해 넓이에 대입한다.",
    "decisiveStep": "$\\triangle OPQ$가 정삼각형이므로 $\\overline{OR}=3r$이고 $Q$의 $x$좌표가 $\\frac{\\sqrt{3}}{2}r$임을 이용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENT_AT_POINT",
      "why": "high1.json H1-RPM-070: 접하는 축을 y축에서 x축으로, 직선을 y=sqrt(3)x로 바꾸어 기하 역할 전환"
    },
    "crossConceptKeys": [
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
            "quote": "삼각형 $QOR$의 넓이"
          }
        ],
        "method": [
          {
            "term": "정삼각형",
            "src": "solution",
            "quote": "정삼각형"
          }
        ],
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "동시에 접하고",
            "evidenceType": "IMPLIED"
          }
        ],
        "condition": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제$1$사분면"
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
    "points": 4.6,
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
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "이차부등식"
    ],
    "content": "두 이차함수 $f(x), g(x)$가 다음 조건을 만족시킨다.<br><div class='note-box'>(가) 방정식 $f(x)=0$은 $x=0$을 중근으로 갖는다.<br>(나) 함수 $y=f(x)$의 그래프가 함수 $y=-g(x)$의 그래프보다 위쪽에 있도록 하는 $x$의 범위는 $x \\lt 1$이다.<br>(다) 모든 실수 $x$에 대하여 $f(x)-g(x) \\ge f(-1)-g(-1)$이다.</div>부등식 $g(x) \\gt 0$을 만족시키는 정수 $x$의 개수는? [4.6점]",
    "choices": [
      "$1$",
      "$3$",
      "$7$",
      "$9$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에 의하여 $f(x)=ax^2$ ($a\\ne 0$)이라 할 수 있다.\n조건 (나)에서 $f(x)+g(x)>0$의 해가 $x<1$인 일차부등식이므로 $f(x)+g(x)$의 이차항은 $0$이어야 하고 일차항 계수는 음수이다.\n즉 $f(x)+g(x)=b(x-1)$ ($b<0$)이므로 $g(x)=-ax^2+bx-b$이다.\n조건 (다)에서 이차함수 $f(x)-g(x)=2ax^2-bx+b$가 $x=-1$에서 최솟값을 가지므로 $a>0$이고 축의 방정식 $\\dfrac{b}{4a}=-1$, 즉 $b=-4a$이다.\n따라서 $g(x)=-ax^2-4ax+4a=-a(x^2+4x-4)$이다.\n$a>0$이므로 $g(x)>0$은 $x^2+4x-4<0$, 즉 $-2-2\\sqrt{2}<x<-2+2\\sqrt{2}$이다.\n$2\\sqrt{2}\\approx 2.828$이므로 $-4.828<x<0.828$을 만족시키는 정수 $x$는 $-4, -3, -2, -1, 0$의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수의 합·차 조건 (가)(나)(다)로 g(x)의 부호 구간 내 정수 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식 해로 이차항 소거 파악, 대칭축 조건 b=-4a 도출 및 근의 공식 정수 계수만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합의 부호 구간을 $x<1$로 바꾸어 $g(x)>0$의 근 구간 속 정수 개수가 $5$개가 되게 구성했다.",
    "level": "중",
    "primaryMethod": "(가)에서 $f(x)=ax^2$, (나)에서 $f(x)+g(x)=b(x-1)$ ($b<0$), (다)에서 $f(x)-g(x)$의 축 $x=-1$로 $b=-4a$를 구한다.",
    "decisiveStep": "부등식 $f(x)+g(x)>0$의 해가 일차구간 $x<1$이므로 $g(x)$의 이차항 계수가 $-a$임을 추론한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033: (나) 구간을 x<1로 바꾸어 g(x)의 정수 해가 5개 나오도록 변형"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_EXACT_INT_COUNT",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $f(x), g(x)$"
          }
        ],
        "given": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "$x=0$을 중근으로"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "최솟값을 가지므로",
            "evidenceType": "IMPLIED"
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "거리",
      "최댓값"
    ],
    "content": "두 점 $A(2, 5)$, $B(4, 4)$와 직선 $(k+1)x-ky-2=0$ ($k \\gt 0$) 사이의 거리의 합을 $f(k)$라 할 때, 함수 $f(k)$는 $k=\\alpha$에서 최댓값 $M$을 갖는다. 이때 $\\alpha M^2$의 값은? [4.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "직선 $l: (k+1)x-ky-2=0$을 $k$에 대하여 정리하면 $k(x-y)+(x-2)=0$이므로 직선 $l$은 $k$의 값에 관계없이 항상 점 $P(2, 2)$를 지난다.\n두 점 $A(2, 5)$, $B(4, 4)$를 직선 $l$의 좌변에 각각 대입하면\n$A(2, 5)$: $2(k+1)-5k-2=-3k<0$ ($k>0$)\n$B(4, 4)$: $4(k+1)-4k-2=2>0$\n부호가 서로 반대이므로 두 점 $A, B$는 직선 $l$에 대하여 항상 서로 반대쪽에 위치한다.\n점 $A, B$에서 직선 $l$에 내린 수선의 발을 각각 $H_1, H_2$라 하면 두 직각삼각형이 선분 $AB$와 직선 $l$의 교점을 사이에 두고 닮음이므로\n$f(k)=\\overline{AH_1}+\\overline{BH_2}\\le \\overline{AB}$이다.\n등호는 직선 $l$이 선분 $AB$에 수직일 때 성립하므로 최댓값 $M=\\overline{AB}=\\sqrt{(4-2)^2+(4-5)^2}=\\sqrt{5}$이다.\n직선 $AB$의 기울기가 $\\dfrac{4-5}{4-2}=-\\dfrac{1}{2}$이므로 직선 $l$의 기울기 $\\dfrac{k+1}{k}=2$일 때 수직이다. 즉 $k+1=2k$에서 $\\alpha=1$이다.\n따라서 $\\alpha M^2=1\\times (\\sqrt{5})^2=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점 P를 지나는 직선과 서로 반대쪽 두 점 사이 거리 합의 최댓값을 기하 수직 조건으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반대쪽 위치 부호 판정 후 수선 합 <= 선분 AB 길이 및 수직 기울기 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선이 두 점 사이를 통과하도록 점을 배치해 거리 합 최댓값이 $\\overline{AB}$가 되는 기하적 구조를 명확히 했다.",
    "level": "상",
    "primaryMethod": "직선이 항상 점 $(2, 2)$를 지나고 $A, B$가 직선의 반대쪽에 있음을 보인 뒤, 수선의 길이 합이 $\\overline{AB}$ 이하이므로 $l\\perp AB$일 때 최대임을 쓴다.",
    "decisiveStep": "두 점 $A, B$를 대입한 부호가 반대여서 거리 합 $\\overline{AH_1}+\\overline{BH_2}\\le \\overline{AB}$가 성립함을 파악한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "도형의 넓이·최소거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_DISTANCE_AREA_APPLICATION",
      "why": "high1.json H1-RPM-065: 두 점 A(2,5), B(4,4)와 정점 (2,2)로 반대쪽 위치 및 alpha=1, M=sqrt(5) 도출"
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER",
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
            "quote": "최댓값 $M$"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리의 합"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$k$의 값에 관계없이",
            "evidenceType": "IMPLIED"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형"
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
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식",
    "tags": [
      "단답형",
      "삼차방정식",
      "허근"
    ],
    "content": "실수 $a$에 대하여 다항식 $P(x)=(x+a)\\{x^2+2(a-1)x-a+5\\}$가 다음 조건을 만족시킨다.<br><div class='note-box'>(가) 방정식 $P(x)=0$은 한 개의 실근과 서로 다른 두 개의 허근을 갖는다.<br>(나) 방정식 $P(x-1)=0$은 $x=2$를 근으로 갖는다.</div>이때 방정식 $P(x)=0$의 세 근의 곱을 구하시오. [4.0점]",
    "choices": [],
    "answer": "$6$",
    "solution": "조건 (나)에서 $x=2$를 $P(x-1)=0$에 대입하면 $P(1)=0$이다.\n$(1+a)\\{1+2(a-1)-a+5\\}=(a+1)(a+4)=0$이므로 $a=-1$ 또는 $a=-4$이다.\n조건 (가)에 의하여 이차방정식 $x^2+2(a-1)x-a+5=0$이 서로 다른 두 허근을 가져야 하므로 판별식 $\\dfrac{D}{4}=(a-1)^2-(-a+5)=a^2-a-4<0$이어야 한다.\n(i) $a=-1$일 때: $(-1)^2-(-1)-4=-2<0$이므로 성립한다.\n(ii) $a=-4$일 때: $(-4)^2-(-4)-4=16>0$이므로 성립하지 않는다.\n따라서 $a=-1$이고 $P(x)=(x-1)(x^2-4x+6)$이므로 방정식 $P(x)=0$의 세 근의 곱은 $1\\times 6=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식 방정식이 1실근 2허근을 가질 조건과 평행이동 근 조건으로 세 근의 곱을 구하는 순수 수식 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "P(1)=0 두 후보 중 판별식 D<0으로 유일한 a 결정 및 근과 계수의 관계 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 계수와 근 조건 $P(1)=0$을 새로 구성해 판별식으로 유일한 $a=-1$을 가려내게 했다.",
    "level": "중",
    "primaryMethod": "(나)의 $P(1)=0$에서 $a=-1, -4$를 구한 뒤 (가)의 허근 판별식 $D<0$으로 $a=-1$만 남긴다.",
    "decisiveStep": "판별식 $a^2-a-4<0$을 검사해 무연근 $a=-4$를 걸러낸다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-039: 평행이동 근 조건 P(1)=0과 판별식 필터링으로 세 근의 곱 6 도출"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "세 근의 곱"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(a-1)^2-(-a+5)=a^2-a-4<0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "서로 다른 두 개의 허근"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "한 개의 실근"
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
    "points": 5.0,
    "questionType": "단답형",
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
      "단답형",
      "원의방정식",
      "교점"
    ],
    "content": "양의 실수 $k$에 대하여 원 $(x-5)^2+(y-12)^2=k^2$과 $x$축 또는 $y$축과의 서로 다른 교점의 개수를 $f(k)$라 하자. 이때 $f(k)=3$을 만족시키는 모든 양의 실수 $k$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$12,\\ 13$",
    "solution": "원의 중심은 $(5, 12)$이고 반지름의 길이는 $k$이다.\n중심에서 $y$축까지의 거리는 $5$, $x$축까지의 거리는 $12$, 원점 $(0, 0)$까지의 거리는 $\\sqrt{5^2+12^2}=13$이다.\n$k$의 값에 따라 $x$축 및 $y$축과의 교점 개수 $f(k)$를 조사한다.\n(i) $0<k<5$: $0$개\n(ii) $k=5$: $y$축과 $1$점에서 접함 $\\implies 1$개\n(iii) $5<k<12$: $y$축과 $2$점 $\\implies 2$개\n(iv) $k=12$: $y$축과 $2$점, $x$축과 $1$점에서 접함 $\\implies 3$개\n(v) $12<k<13$: $x$축 $2$점, $y$축 $2$점 $\\implies 4$개\n(vi) $k=13$: 원이 원점 $(0, 0)$을 지나므로 $x$축과 $y$축의 교점 중 원점이 중복되어 $2+2-1=3$개\n(vii) $k>13$: $4$개\n따라서 $f(k)=3$을 만족시키는 모든 양의 실수 $k$의 값은 $12, 13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 (x-5)^2+(y-12)^2=k^2과 좌표축의 서로 다른 교점 개수가 3개가 되는 반지름 k를 구하는 순수 수식 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심의 x좌표 5, y좌표 12, 원점 거리 13을 기준으로 교점 개수 분류만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 $4$개 범위를 구하던 문제를 서로 다른 교점이 정확히 $3$개가 되는 특이 반지름 $12, 13$을 찾는 문제로 전환했다.",
    "level": "중",
    "primaryMethod": "중심 $(5, 12)$에서 $y$축 거리 $5$, $x$축 거리 $12$, 원점 거리 $13$을 기준으로 $f(k)$를 구간 분류해 $f(k)=3$인 값을 찾는다.",
    "decisiveStep": "$k=12$($x$축 접함)뿐 아니라 $k=13$(원점 중복 통과)에서도 서로 다른 교점이 $3$개가 됨을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
      "why": "high1.json H1-RPM-068: 중심 (5, 12)로 바꾸고 f(k)=4 범위 대신 f(k)=3이 되는 특이점 k=12, 13 찾기로 전환"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 교점의 개수"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "교점 개수 $f(k)$를 조사한다",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $(x-5)^2+(y-12)^2=k^2$"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "원점 $(0, 0)$까지의 거리"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식",
    "tags": [
      "서술형",
      "삼차방정식",
      "근의분리"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3-(2k-1)x^2+(k-2)x+3k-2=0$이 $1$보다 큰 서로 다른 두 실근과 $1$보다 작은 한 실근을 갖도록 하는 실수 $k$의 값의 범위를 구하는 과정을 서술하시오. [10.0점]",
    "choices": [],
    "answer": "$k \\gt 2$",
    "solution": "주어진 삼차방정식에 $x=-1$을 대입하면 $-1-(2k-1)-(k-2)+3k-2=0$이므로 $x+1$을 인수로 갖는다.\n조립제법으로 인수분해하면 $(x+1)(x^2-2kx+3k-2)=0$이다.\n실근 $x=-1$이 이미 $1$보다 작으므로, 이차방정식 $g(x)=x^2-2kx+3k-2=0$이 $1$보다 큰 서로 다른 두 실근을 가져야 한다.\n따라서 다음 세 조건을 모두 만족해야 한다.\n(i) 판별식 $D>0$: $\\dfrac{D}{4}=k^2-(3k-2)=(k-1)(k-2)>0 \\implies k<1$ 또는 $k>2$\n(ii) 대칭축의 위치: $x=k>1$\n(iii) 경계에서의 함숫값: $g(1)=1-2k+3k-2=k-1>0 \\implies k>1$\n(i), (ii), (iii)의 공통 범위를 구하면 $k>2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 k가 포함된 삼차방정식이 1보다 큰 두 근과 1보다 작은 한 근을 가질 조건을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=-1 인수분해 후 이차방정식 근의 분리 3조건 연립만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 $x=-1$ 근을 분리한 뒤 이차식의 두 근이 모두 $1$보다 큰 조건으로 $k>2$를 구하게 했다.",
    "level": "상",
    "primaryMethod": "$x=-1$로 인수분해한 뒤 이차방정식 $x^2-2kx+3k-2=0$의 두 근이 모두 $1$보다 클 근의 분리 조건을 적용한다.",
    "decisiveStep": "판별식 $D>0$, 축 $k>1$, 경계 $g(1)>0$ 세 조건의 교집합을 구해 $k>2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json H1-RPM-043: (x+1)(x^2-2kx+3k-2)=0으로 재설계해 k>2 도출"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION"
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
            "quote": "실수 $k$의 값의 범위"
          }
        ],
        "method": [
          {
            "term": "근의분리",
            "src": "solution",
            "quote": "다음 세 조건을 모두 만족해야 한다",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-(2k-1)x^2+(k-2)x+3k-2=0$"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$"
          }
        ]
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
      "서술형",
      "원의방정식",
      "현"
    ],
    "content": "원 $x^2+y^2-10tx=0$ ($t \\gt 0$)과 직선 $3x-4y=0$이 만나는 두 점을 각각 $A, B$라 하자. 삼각형 $ABP$의 넓이가 $8$이 되도록 하는 원 위의 점 $P$의 개수를 $f(t)$라 할 때, $t$에 대한 방정식 $f(t)=mt$가 서로 다른 실근을 $3$개 갖도록 하는 실수 $m$의 값을 구하는 과정을 서술하시오. [10.0점]",
    "choices": [],
    "answer": "$3$",
    "solution": "원 $x^2+y^2-10tx=0$을 표준형으로 고치면 $(x-5t)^2+y^2=25t^2$이므로 중심은 $C(5t, 0)$, 반지름은 $r=5t$이다.\n중심 $C(5t, 0)$에서 직선 $3x-4y=0$까지의 거리는 $d=\\dfrac{|15t|}{\\sqrt{3^2+(-4)^2}}=3t$이다.\n따라서 현 $AB$의 길이는 $\\overline{AB}=2\\sqrt{(5t)^2-(3t)^2}=8t$이다.\n삼각형 $ABP$의 넓이가 $8$이 되려면 점 $P$에서 직선 $AB$까지의 거리 $h$가 $\\dfrac{1}{2}\\times 8t\\times h=8$, 즉 $h=\\dfrac{2}{t}$이어야 한다.\n원 중심에서 직선 $AB$까지의 거리가 $3t$이고 반지름이 $5t$이므로 직선 $AB$의 한쪽 최대 높이는 $5t-3t=2t$, 반대쪽 최대 높이는 $5t+3t=8t$이다.\n따라서 $f(t)$의 값은 다음과 같다.\n(i) $\\dfrac{2}{t}>8t$ ($0<t<\\dfrac{1}{2}$): $f(t)=0$\n(ii) $\\dfrac{2}{t}=8t$ ($t=\\dfrac{1}{2}$): $f(t)=1$\n(iii) $2t<\\dfrac{2}{t}<8t$ ($\\dfrac{1}{2}<t<1$): $f(t)=2$\n(iv) $\\dfrac{2}{t}=2t$ ($t=1$): $f(t)=3$\n(v) $\\dfrac{2}{t}<2t$ ($t>1$): $f(t)=4$\n양수 $t$에 대하여 직선 $y=mt$가 $y=f(t)$와 서로 다른 $3$점에서 만나려면 기울기 $m>0$이어야 하며, $t=1$에서의 점 $(1, 3)$을 지나면서 $\\dfrac{1}{2}<t<1$ 구간($y=2$) 및 $t>1$ 구간($y=4$)과 각각 한 번씩 만나야 한다.\n따라서 $m=3$일 때 교점은 $t=\\dfrac{2}{3}, 1, \\dfrac{4}{3}$의 $3$개가 되어 유일하게 조건을 만족시킨다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동심 비례 원과 직선의 현 길이에 따른 삼각형 넓이 8인 원 위 점의 개수함수 f(t)와 직선 mt의 3교점 조건을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "현 길이 8t, 높이 h=2/t, 5구간 계단함수 f(t) 분류 및 직선 y=mt 교점 판정만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3:4:5$ 비를 원과 직선에 적용해 계단함수 $f(t)$의 전이점이 $t=\\frac{1}{2}, 1$이 되고 $m=3$이 나오게 설계했다.",
    "level": "최상",
    "primaryMethod": "원 $(x-5t)^2+y^2=25t^2$와 직선 $3x-4y=0$에서 $\\overline{AB}=8t$, 높이 $h=\\frac{2}{t}$를 구해 $f(t)$를 $5$구간으로 나눈 뒤 직선 $y=mt$와의 교점을 판별한다.",
    "decisiveStep": "$f(t)$가 $t=1$에서 함숫값 $3$을 갖는 계단함수이므로 직선 $y=mt$가 $(1, 3)$을 지날 때 $t=\\frac{2}{3}, 1, \\frac{4}{3}$의 $3$개 교점이 생김을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_CHORD_LENGTH",
      "why": "high1.json H1-RPM-069: 직선 3x-4y=0과 원 (x-5t)^2+y^2=25t^2으로 재설계해 유리수 교점과 정수 m=3 도출"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근을 $3$개"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$f(t)$의 값은 다음과 같다",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "원 $x^2+y^2-10tx=0$"
          }
        ],
        "condition": [
          {
            "term": "현",
            "src": "solution",
            "quote": "현 $AB$의 길이"
          }
        ]
      }
    },
    "hold": ""
  }
];
