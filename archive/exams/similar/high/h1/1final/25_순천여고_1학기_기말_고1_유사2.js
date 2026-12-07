window.examTitle = "25_순천여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "25_순천여고_1학기_기말_고1_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "삼차방정식의 풀이",
    "tags": [
      "객관식",
      "삼차방정식",
      "인수분해"
    ],
    "content": "삼차방정식 $x^3-9x^2+23x-15=0$의 세 근 중에서 가장 큰 근과 가장 작은 근의 차는? [3.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "계수의 합이 $1-9+23-15=0$이므로 $x=1$이 근이다.\n조립제법으로 인수분해하면 $(x-1)(x^2-8x+15)=(x-1)(x-3)(x-5)=0$이다.\n따라서 세 근은 $1, 3, 5$이므로 가장 큰 근 $5$와 가장 작은 근 $1$의 차는 $5-1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식을 인수분해해 최대 근과 최소 근의 차를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 대입과 조립제법 인수분해만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 큰 근과 가장 작은 근의 합을 묻던 원형에서 두 근의 차를 구하도록 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "계수 합이 $0$임을 이용해 $x=1$을 인수로 찾고 $(x-1)(x-3)(x-5)=0$으로 분해한 뒤 최대 근과 최소 근의 차를 구한다.",
    "decisiveStep": "합이 아닌 가장 큰 근($5$)과 가장 작은 근($1$)의 차 $4$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식 최대·최소 근의 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_ROOTS_SUM",
      "templateKey": "TPL_H1_CUBIC_3INT_ROOTS_DIFF",
      "why": "high1.json H1-RPM-140: 최대·최소 근의 합에서 차로 목표 전환"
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
            "term": "인수분해",
            "src": "solution",
            "quote": "조립제법으로 인수분해하면"
          }
        ],
        "method": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "세 근은 $1, 3, 5$",
            "evidenceType": "IMPLIED",
            "justification": "조립제법 인수분해로 세 실근을 모두 구함"
          }
        ],
        "given": [],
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "연립이차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "최솟값"
    ],
    "content": "연립부등식 $\\begin{cases} 3x+7\\ge x+1\\\\ x^2-8x+12\\ge 0\\end{cases}$을 만족시키는 실수 $x$의 최솟값은? [4점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "④",
    "solution": "첫째 부등식은 $2x\\ge -6$이므로 $x\\ge -3$이다.\n둘째 부등식은 $(x-2)(x-6)\\ge 0$이므로 $x\\le 2$ 또는 $x\\ge 6$이다.\n두 범위의 공통부분은 $-3\\le x\\le 2$ 또는 $x\\ge 6$이므로 실수 $x$의 최솟값은 $-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식과 이차부등식의 공통 범위에서 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 풀이와 교집합 구간 판독만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차부등식 방향을 반전하고 실수 $x$의 최댓값 대신 최솟값을 구하도록 전환했다.",
    "level": "중",
    "primaryMethod": "$x\\ge -3$과 $x\\le 2$ 또는 $x\\ge 6$의 공통 범위 $-3\\le x\\le 2$ 또는 $x\\ge 6$에서 최솟값 $-3$을 읽는다.",
    "decisiveStep": "두 구간 중 왼쪽 끝 닫힌 경계 $x=-3$이 최솟값임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립이차부등식",
      "l4": "연립이차부등식 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_LIN_QUAD_MAX",
      "templateKey": "TPL_H1_LINEAR_AND_OUTER_QUAD_MIN",
      "why": "high1.json H1-RPM-172: 최댓값에서 최솟값으로 부등호 방향 및 목표 반전"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "실수 $x$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-2)(x-6)\\ge 0",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 인수분해해 바깥 범위 해를 구함"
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
            "quote": "-3\\le x\\le 2"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_기말_고1_유사2/q02-solution.svg",
    "solutionImageAlt": "x≥−3과 x≤2 또는 x≥6을 겹치면 닫힌 구간 −3부터 2와 6 이상이 남는다.",
    "solutionImageCaption": "두 부등식에 동시에 속하는 구간"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "항상 성립하는 이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "판별식"
    ],
    "content": "모든 실수 $x$에 대하여 이차부등식 $x^2+2ax+3a+4>0$이 항상 성립하도록 하는 정수 $a$의 개수는? [4.3점]",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "⑤",
    "solution": "모든 실수 $x$에 대하여 $x^2+2ax+3a+4>0$이 성립하려면 판별식 $\\dfrac{D}{4}=a^2-(3a+4)<0$이어야 한다.\n$a^2-3a-4=(a-4)(a+1)<0$이므로 $-1<a<4$이다.\n따라서 이를 만족시키는 정수 $a$는 $0, 1, 2, 3$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항상 양수인 이차부등식의 판별식 조건을 만족하는 정수 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 D<0 풀이와 정수 개수 세기만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이상($\\ge 0$) 부등식의 실수 범위 구하기에서 초과($>0$) 부등식을 만족하는 정수 $a$의 개수로 전환했다.",
    "level": "중",
    "primaryMethod": "판별식 $\\dfrac{D}{4}=a^2-3a-4<0$에서 $-1<a<4$를 구해 정수 $0, 1, 2, 3$을 센다.",
    "decisiveStep": "엄격한 부등호($>0$)이므로 $D<0$이 되어 양 끝 $-1, 4$가 제외됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "이차부등식",
      "l4": "항상 양수인 이차부등식 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ALWAYS_NONNEG_INEQ",
      "templateKey": "TPL_H1_QUAD_GT0_DISC_LT0_INTS",
      "why": "high1.json H1-RPM-169: >=0 범위 구하기에서 >0 정수 개수 구하기로 목표 및 경계 전환"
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
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2+2ax+3a+4>0$"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=a^2-(3a+4)<0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(a-4)(a+1)<0"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_기말_고1_유사2/q03-solution.svg",
    "solutionImageAlt": "−1과 4를 포함하지 않으며 정수 0, 1, 2, 3만 남는다.",
    "solutionImageCaption": "양 끝을 뺀 범위 안의 정수"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "삼차방정식의 허근과 켤레근",
    "tags": [
      "객관식",
      "삼차방정식",
      "복소수"
    ],
    "content": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.5점]<br><div class='note-box'>ㄱ. $\\omega^2-\\omega+1=0$<br>ㄴ. $\\omega^6+\\omega^3+1=3$<br>ㄷ. $\\dfrac{1}{1+\\omega}+\\dfrac{1}{1+\\overline{\\omega}}=1$</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 허근이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$이고 $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\omega^2-\\omega+1=0$이 성립한다. (참)\nㄴ. $\\omega^6=(-1)^2=1$, $\\omega^3=-1$이므로 $\\omega^6+\\omega^3+1=1-1+1=1\\ne 3$이다. (거짓)\nㄷ. $\\dfrac{1}{1+\\omega}+\\dfrac{1}{1+\\overline{\\omega}}=\\dfrac{(1+\\overline{\\omega})+(1+\\omega)}{(1+\\omega)(1+\\overline{\\omega})}=\\dfrac{2+(\\omega+\\overline{\\omega})}{1+(\\omega+\\overline{\\omega})+\\omega\\overline{\\omega}}=\\dfrac{2+1}{1+1+1}=1$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3=-1의 허근과 켤레근 성질로 세 보기의 진위를 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 근과 계수 관계, 거듭제곱 대입만으로 판별되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 보기 ㄴ, ㄷ을 $\\omega^6+\\omega^3+1$과 $\\frac{1}{1+\\omega}+\\frac{1}{1+\\overline{\\omega}}$로 교체해 대칭식 계산을 유도했다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=-1, \\omega^2-\\omega+1=0$과 $\\omega+\\overline{\\omega}=1, \\omega\\overline{\\omega}=1$을 이용해 ㄱ, ㄴ, ㄷ을 검증한다.",
    "decisiveStep": "ㄴ에서 $\\omega^3=-1$ 부호에 유의하고, ㄷ에서 통분 후 합·곱 대칭식을 대입한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "x^3=-1 허근 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_OMEGA_CUBED_MINUS1_TF_V2",
      "why": "high1.json H1-RPM-142: 보기 3개를 새 등식(근의 관계, 거듭제곱 합, 1+w 역수 합)으로 교체"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "\\omega+\\overline{\\omega}=1"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x+1)(x^2-x+1)=0",
            "evidenceType": "IMPLIED",
            "justification": "삼차식을 인수분해해 허근이 만족하는 이차식을 도출"
          }
        ],
        "given": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\dfrac{2+1}{1+1+1}=1"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-INEQUALITY",
    "conceptClusterKey": "H22-C-06-INEQUALITY",
    "category": "절댓값 기호를 포함한 부등식",
    "tags": [
      "객관식",
      "일차부등식",
      "절댓값"
    ],
    "content": "부등식 $|2x+2|+|x-4|\\le 10$을 만족시키는 $x$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.7점]",
    "choices": [
      "$\\dfrac{20}{3}$",
      "$\\dfrac{14}{3}$",
      "$\\dfrac{16}{3}$",
      "$\\dfrac{17}{3}$",
      "$\\dfrac{22}{3}$"
    ],
    "answer": "①",
    "solution": "절댓값 안이 $0$이 되는 $x=-1$, $x=4$를 기준으로 구간을 나눈다.\n(i) $x<-1$일 때: $(-2x-2)+(4-x)\\le 10 \\implies -3x\\le 8 \\implies x\\ge -\\dfrac{8}{3}$이므로 $-\\dfrac{8}{3}\\le x<-1$이다.\n(ii) $-1\\le x<4$일 때: $(2x+2)+(4-x)\\le 10 \\implies x+6\\le 10 \\implies x\\le 4$이므로 $-1\\le x<4$ 전체가 해이다.\n(iii) $x\\ge 4$일 때: $(2x+2)+(x-4)\\le 10 \\implies 3x\\le 12 \\implies x\\le 4$이므로 $x=4$이다.\n세 구간의 해를 합치면 $-\\dfrac{8}{3}\\le x\\le 4$이므로 $M=4$, $m=-\\dfrac{8}{3}$이다.\n따라서 $M-m=4-\\left(-\\dfrac{8}{3}\\right)=\\dfrac{20}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계수가 다른 두 절댓값의 합 부등식을 3구간으로 나누어 해 구간의 길이를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "영점 기준 3구간 분할과 합집합만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 $2$의 위치를 앞쪽 절댓값으로 옮기고 곱 $Mm$ 대신 구간의 길이 $M-m$을 묻도록 전환했다.",
    "level": "중",
    "primaryMethod": "$x=-1, 4$ 기준 $3$구간으로 나누어 풀고, 합집합 $-\\dfrac{8}{3}\\le x\\le 4$에서 $M-m$을 구한다.",
    "decisiveStep": "왼쪽 절댓값에 계수 $2$가 붙어 비대칭 기울기가 생기고 $x\\ge 4$에서 경계값 $x=4$만 남음을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립일차부등식",
      "l4": "계수 비대칭 절댓값 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_ABS_INEQ",
      "templateKey": "TPL_H1_WEIGHTED_ABS_MAX_MINUS_MIN",
      "why": "high1.json H1-RPM-161: 계수 2를 앞 절댓값에 배치하고 목표를 Mm에서 M-m으로 전환"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL",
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
            "quote": "|2x+2|+|x-4|\\le 10"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "구간을 나눈다",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 영점 기준 3구간 분할"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_기말_고1_유사2/q05-solution.svg",
    "solutionImageAlt": "절댓값 합은 x=−1과 x=4에서 기울기가 바뀐다. 높이 10을 넘지 않는 구간은 두 교점 x=−8/3, x=4 사이이다.",
    "solutionImageCaption": "절댓값 합과 기준 높이 10"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "실수 조건 부정방정식",
    "tags": [
      "객관식",
      "방정식",
      "완전제곱식"
    ],
    "content": "방정식 $x^2y^2+x^2+4y^2=16xy-36$을 만족시키는 양수 $x, y$에 대하여 $x+y$의 값은? [4.8점]",
    "choices": [
      "$\\sqrt{3}$",
      "$2\\sqrt{3}$",
      "$\\dfrac{5\\sqrt{3}}{2}$",
      "$3\\sqrt{3}$",
      "$4\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "주어진 식을 모두 좌변으로 이항하여 $16xy=12xy+4xy$로 분리하면\n$$(x^2y^2-12xy+36)+(x^2-4xy+4y^2)=0$$\n$$(xy-6)^2+(x-2y)^2=0$$\n$x, y$가 실수이므로 $xy=6$, $x=2y$이다.\n$x=2y$를 $xy=6$에 대입하면 $2y^2=6 \\implies y^2=3$이고, $x, y$가 양수이므로 $y=\\sqrt{3}$, $x=2\\sqrt{3}$이다.\n따라서 $x+y=2\\sqrt{3}+\\sqrt{3}=3\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 조건 부정방정식을 두 완전제곱식의 합=0 꼴로 변형해 양수 x+y를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "16xy 항 분리와 완전제곱식 합=0 조건만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항과 $xy$ 계수를 새로 설계해 $(xy-6)^2+(x-2y)^2=0$의 제곱합 분해를 유도했다.",
    "level": "상",
    "primaryMethod": "$16xy$를 $12xy+4xy$로 나누어 $(xy-6)^2+(x-2y)^2=0$을 만들고, $xy=6, x=2y$를 연립해 양수 $x, y$를 구한다.",
    "decisiveStep": "두 완전제곱식의 합이 $0$이 되도록 $16xy$를 적절히 쪼개는 항 분리가 핵심이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "완전제곱식 합 부정방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYM_SYSTEM_UNIQUE_SOL",
      "templateKey": "TPL_H1_INDET_EQ_TWO_SQUARES_ZERO",
      "why": "high1.json H1-RPM-151: 상수항과 교차항 16xy 분리를 새로 구성해 √3 꼴 해 도출"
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
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(xy-6)^2+(x-2y)^2=0"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "x=2y$를 $xy=6$에 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱 영 조건에서 얻은 두 식을 연립"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y$의 값은?"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "이차방정식의 공통근",
    "tags": [
      "객관식",
      "이차방정식",
      "공통근"
    ],
    "content": "서로 다른 두 실수 $a, b$에 대하여 두 이차방정식 $x^2+ax+3b=0$, $x^2+bx+3a=0$이 오직 하나의 공통근을 갖고, 공통근이 아닌 두 근의 제곱의 합이 $17$일 때, $ab$의 값은? [4.9점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "③",
    "solution": "공통근을 $\\alpha$라 하면 $\\alpha^2+a\\alpha+3b=0$, $\\alpha^2+b\\alpha+3a=0$이다.\n두 식을 변끼리 빼면 $(a-b)\\alpha+3(b-a)=(a-b)(\\alpha-3)=0$이다.\n$a\\ne b$이므로 공통근은 $\\alpha=3$이다.\n이를 첫째 방정식에 대입하면 $9+3a+3b=0 \\implies a+b=-3$이다.\n한편 두 방정식에서 근과 계수의 관계에 의하여 공통근이 아닌 두 근은 각각 $b$, $a$이다.\n공통근이 아닌 두 근의 제곱의 합이 $17$이므로 $a^2+b^2=17$이다.\n따라서 $(a+b)^2-2ab=17$에서 $(-3)^2-2ab=17 \\implies 2ab=-8 \\implies ab=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 공통근 소거와 근과 계수의 관계, 대칭식 변형을 결합한 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 소거로 공통근 x=3 결정 후 제곱합 식 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통근이 아닌 두 근의 차 대신 제곱의 합 $17$을 주고 곱 $ab$를 구하도록 조건과 목표를 전환했다.",
    "level": "상",
    "primaryMethod": "두 식을 빼서 공통근 $\\alpha=3$과 $a+b=-3$을 구하고, 공통근이 아닌 두 근 $a, b$에 $a^2+b^2=17$을 적용해 $ab$를 구한다.",
    "decisiveStep": "두 근의 곱이 $3b, 3a$이므로 공통근 $3$을 제외한 나머지 두 근이 바로 $b$와 $a$임을 파악한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "공통근과 나머지 두 근 제곱합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_QUAD_EQ",
      "templateKey": "TPL_H1_COMMON_ROOT_REM_SQ_SUM",
      "why": "high1.json H1-RPM-151: 나머지 두 근의 차 조건을 제곱의 합 조건으로, 목표를 ab로 전환"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "첫째 방정식에 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "공통근 3을 대입해 a+b=-3을 구함"
          }
        ],
        "given": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값은?"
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "삼차방정식의 근의 위치",
    "tags": [
      "객관식",
      "삼차방정식",
      "근의 분리"
    ],
    "content": "삼차방정식 $x^3-(m+2)x^2+(1-m)x+4=0$이 $1$보다 작은 한 근과 $1$과 $4$ 사이에 서로 다른 두 실근을 갖도록 하는 실수 $m$의 값으로 알맞은 것은? [5점]",
    "choices": [
      "$0.5$",
      "$1.5$",
      "$2.2$",
      "$2.8$",
      "$3.4$"
    ],
    "answer": "②",
    "solution": "$x=-1$을 대입하면 $-1-(m+2)-(1-m)+4=0$이므로 $x+1$을 인수로 갖는다.\n조립제법으로 인수분해하면 $(x+1)\\{x^2-(m+3)x+4\\}=0$이다.\n$1$보다 작은 근 $x=-1$을 이미 가지므로 이차방정식 $g(x)=x^2-(m+3)x+4=0$이 $1<x<4$에서 서로 다른 두 실근을 가져야 한다.\n(i) 판별식 $D=(m+3)^2-16>0$이고 대칭축이 양수이므로 $m+3>4 \\implies m>1$이다.\n(ii) 대칭축 $1<\\dfrac{m+3}{2}<4$이므로 $-1<m<5$이다.\n(iii) 경계값 $g(1)=2-m>0 \\implies m<2$, $g(4)=8-4m>0 \\implies m<2$이다.\n따라서 실수 $m$의 범위는 $1<m<2$이므로 보기 중 알맞은 값은 $1.5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 인수분해 후 이차방정식의 근의 분리 조건을 적용해 유효한 실수 m을 고르는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 근의 분리 3조건(판별식·축·경계값) 연립만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 인수분해 삼차식을 구성해 양수 구간 $1<m<2$가 나오도록 근의 분리 조건을 재설계했다.",
    "level": "상",
    "primaryMethod": "$x=-1$ 인수를 분리하고, $x^2-(m+3)x+4=0$이 $(1, 4)$에서 두 실근을 가질 판별식·축·경계 조건으로 $1<m<2$를 구한다.",
    "decisiveStep": "두 경계값 $g(1)>0, g(4)>0$이 모두 $m<2$로 일치하고 $D>0$에서 $m>1$이 나옴을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식의 근의 분리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_CUBIC_X_PLUS1_ROOT_SEP_1_4",
      "why": "high1.json H1-RPM-140: 부호와 계수를 재설계해 양수 구간 1<m<2 도출"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "조립제법으로 인수분해하면",
            "evidenceType": "IMPLIED",
            "justification": "인수정리로 일차인수 분리"
          }
        ],
        "given": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(m+3)^2-16>0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "대칭축 $1<\\dfrac{m+3}{2}<4$"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_기말_고1_유사2/q08-solution.svg",
    "solutionImageAlt": "삼차식에서 x+1을 나눈 이차함수의 예이다. x=1과 x=4에서 양수이고 그 사이 꼭짓점에서 음수라 두 교점이 열린 구간에 있다.",
    "solutionImageCaption": "m=1.5일 때 1과 4 사이의 두 근"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "곱의 법칙과 경로 수",
    "tags": [
      "객관식",
      "경우의 수",
      "곱의 법칙"
    ],
    "content": "산 입구에서 중간 쉼터까지 가는 등산로는 $3$개, 중간 쉼터에서 정상까지 가는 등산로는 $4$개가 있다. 산 입구에서 출발하여 중간 쉼터를 거쳐 정상까지 올라갔다가 다시 중간 쉼터를 거쳐 내려올 때, 올라갈 때 이용한 등산로는 모두 이용하지 않고 내려오는 경우의 수는? [3.7점]",
    "choices": [
      "$36$",
      "$48$",
      "$60$",
      "$64$",
      "$72$"
    ],
    "answer": "⑤",
    "solution": "산 입구에서 정상까지 올라가는 방법의 수는 $3\\times 4=12$가지이다.\n내려올 때는 올라갈 때 이용한 입구-쉼터 길 $1$개와 쉼터-정상 길 $1$개를 모두 피해야 하므로 정상에서 쉼터까지 $3$가지, 쉼터에서 입구까지 $2$가지로 총 $3\\times 2=6$가지이다.\n따라서 구하는 왕복 경우의 수는 $12\\times 6=72$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 구간 왕복 등산로에서 올라간 두 길을 모두 피해 내려오는 곱의 법칙 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상행·하행 구간별 선택 수 곱셈만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 구간 왕복에서 중간 쉼터를 거치는 $2$구간 왕복 경로 수 계산으로 확장했다.",
    "level": "하",
    "primaryMethod": "올라가는 경로 $3\\times 4=12$가지와 두 길 모두 다른 내려오는 경로 $3\\times 2=6$가지를 곱한다.",
    "decisiveStep": "단일 구간이 아닌 두 구간 연속 왕복이므로 각 구간에서 $1$개씩 제외해 $3\\times 2$를 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "구간 왕복 경로 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_STAIRS",
      "templateKey": "TPL_H1_TWO_STAGE_ROUND_TRIP_DIFF",
      "why": "high1.json H1-RPM-189: 단일 구간 왕복을 2구간 경유 왕복으로 확장"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "3\\times 4=12"
          }
        ],
        "method": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "12\\times 6=72",
            "evidenceType": "IMPLIED",
            "justification": "올라가는 경우와 내려오는 경우를 곱의 법칙으로 계산"
          }
        ],
        "given": [],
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "합의 법칙과 주사위",
    "tags": [
      "객관식",
      "경우의 수",
      "합의 법칙"
    ],
    "content": "서로 다른 두 주사위를 동시에 던질 때, 나오는 두 눈의 수의 합이 $3$의 배수가 되는 경우의 수는? [4점]",
    "choices": [
      "$10$가지",
      "$12$가지",
      "$14$가지",
      "$15$가지",
      "$18$가지"
    ],
    "answer": "②",
    "solution": "두 눈의 수의 합은 최소 $2$, 최대 $12$이므로 $3$의 배수는 $3, 6, 9, 12$이다.\n(i) 합이 $3$: $(1,2), (2,1)$의 $2$가지\n(ii) 합이 $6$: $(1,5), (2,4), (3,3), (4,2), (5,1)$의 $5$가지\n(iii) 합이 $9$: $(3,6), (4,5), (5,4), (6,3)$의 $4$가지\n(iv) 합이 $12$: $(6,6)$의 $1$가지\n따라서 구하는 경우의 수는 $2+5+4+1=12$가지이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 주사위 눈의 합이 3의 배수가 되는 순서쌍을 합의 법칙으로 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합 3, 6, 9, 12별 순서쌍 나열과 합산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 $4$의 배수 또는 $5$의 배수였던 원형에서 $3, 6, 9, 12$ 네 경우를 세는 $3$의 배수로 변경했다.",
    "level": "하",
    "primaryMethod": "두 눈의 합이 $3, 6, 9, 12$인 경우로 나누어 순서쌍의 개수를 세어 모두 더한다.",
    "decisiveStep": "합이 $3, 6, 9, 12$인 $4$가지 배수 경우를 빠짐없이 나열해 $12$가지를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "주사위 눈의 합 3의 배수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_STAIRS",
      "templateKey": "TPL_H1_TWO_DICE_SUM_MULT3",
      "why": "high1.json H1-RPM-189: 4의 배수(3경우)에서 3의 배수(4경우)로 배수 조건 변경"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "2+5+4+1=12"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "합이 $3$:",
            "evidenceType": "IMPLIED",
            "justification": "가능한 3의 배수 합 3, 6, 9, 12별로 순서쌍 분류"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_기말_고1_유사2/q10-solution.svg",
    "solutionImageAlt": "가로는 첫째 주사위, 세로는 둘째 주사위이다. 눈의 합이 3, 6, 9, 12인 열두 순서쌍만 점으로 표시했다.",
    "solutionImageCaption": "두 주사위의 합이 3의 배수인 순서쌍"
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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "분할과 분배",
    "tags": [
      "객관식",
      "경우의 수",
      "조합"
    ],
    "content": "서로 다른 $6$개의 초콜릿을 세 명의 아이 $A, B, C$에게 남김없이 나누어 줄 때, 세 아이가 모두 $2$개씩의 초콜릿을 받도록 나누어 주는 경우의 수는? [4.3점]",
    "choices": [
      "$30$",
      "$45$",
      "$60$",
      "$75$",
      "$90$"
    ],
    "answer": "⑤",
    "solution": "$A$에게 줄 $2$개를 고르는 방법은 ${}_{6}\\mathrm{C}_{2}=15$가지,\n남은 $4$개 중 $B$에게 줄 $2$개를 고르는 방법은 ${}_{4}\\mathrm{C}_{2}=6$가지,\n나머지 $2$개를 $C$에게 주는 방법은 ${}_{2}\\mathrm{C}_{2}=1$가지이다.\n따라서 구하는 경우의 수는 $15\\times 6\\times 1=90$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "서로 다른 6개 물건을 구별되는 3명에게 2개씩 분배하는 조합 곱셈 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순차 조합 선택 6C2*4C2*2C2 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "개수가 달라 헷갈릴 여지가 없던 비균등 분배를 균등 $(2, 2, 2)$ 분배로 바꾸어 분배 개념을 정확히 묻도록 전환했다.",
    "level": "중",
    "primaryMethod": "받는 사람 $A, B, C$가 구별되므로 나누지 않고 순서대로 ${}_{6}\\mathrm{C}_{2}\\times {}_{4}\\mathrm{C}_{2}\\times {}_{2}\\mathrm{C}_{2}$를 곱한다.",
    "decisiveStep": "같은 개수($2, 2, 2$)라도 받는 사람이 구별되므로 $3!$으로 나누지 않음을 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "구별되는 3명 균등 분배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMB_TWO_GROUPS",
      "templateKey": "TPL_H1_CHOC6_TO_3KIDS_2EACH",
      "why": "high1.json H1-RPM-194: 비균등(3,1,1) 분배에서 균등(2,2,2) 분배로 바꾸어 3! 나눗셈 함정 제거 검증"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_{6}\\mathrm{C}_{2}=15"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "15\\times 6\\times 1=90",
            "evidenceType": "IMPLIED",
            "justification": "세 아이에게 차례로 배정하는 조합 수를 곱함"
          }
        ],
        "given": [],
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "조합과 불이웃 순열",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "$1$부터 $9$까지의 자연수 중에서 서로 다른 $4$개의 수를 택하여 네 자리 자연수를 만들 때, 짝수와 홀수가 각각 $2$개씩 포함되고 짝수끼리는 서로 이웃하지 않도록 만드는 경우의 수는? [4.5점]",
    "choices": [
      "$720$",
      "$480$",
      "$600$",
      "$960$",
      "$1440$"
    ],
    "answer": "①",
    "solution": "$1$부터 $9$까지 중 홀수는 $5$개($1,3,5,7,9$), 짝수는 $4$개($2,4,6,8$)이다.\n홀수 $2$개와 짝수 $2$개를 각각 뽑는 경우의 수는 ${}_{5}\\mathrm{C}_{2}\\times {}_{4}\\mathrm{C}_{2}=10\\times 6=60$가지이다.\n뽑은 홀수 $2$개를 일렬로 세우는 방법은 $2!=2$가지이고, 양 끝과 사이의 $3$개 빈자리 중 $2$곳에 짝수 $2$개를 세우는 방법은 ${}_{3}\\mathrm{P}_{2}=6$가지이다.\n따라서 구하는 경우의 수는 $60\\times 2\\times 6=720$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "홀수·짝수 2개씩 선택 후 짝수 불이웃 배열을 적용하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 선택과 빈자리 순열 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 단순 $4!$ 배열에 '짝수끼리 서로 이웃하지 않는다'는 조건을 추가해 선택과 불이웃 순열을 결합했다.",
    "level": "중",
    "primaryMethod": "홀수·짝수 $2$개씩을 조합으로 고른 뒤(${}_{5}\\mathrm{C}_{2}{}_{4}\\mathrm{C}_{2}=60$), 홀수 $2$개 사이의 $3$자리에 짝수 $2$개를 ${}_{3}\\mathrm{P}_{2}$로 배치한다.",
    "decisiveStep": "단순 $4!$ 배열이 아니라 '짝수 불이웃' 조건을 빈자리 순열 $2!\\times {}_{3}\\mathrm{P}_{2}=12$로 처리한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "선택 후 불이웃 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_FIXED_ORDER",
      "templateKey": "TPL_H1_SELECT_2ODD_2EVEN_NONADJ",
      "why": "high1.json H1-RPM-193: 단순 4! 배열에 '짝수끼리 불이웃' 조건을 결합해 2!*3P2 유도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_{5}\\mathrm{C}_{2}\\times {}_{4}\\mathrm{C}_{2}=10\\times 6=60"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "{}_{3}\\mathrm{P}_{2}=6",
            "evidenceType": "IMPLIED",
            "justification": "홀수 사이 빈자리에 짝수를 이웃하지 않게 배열"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "네 자리 자연수"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_기말_고1_유사2/q12-solution.svg",
    "solutionImageAlt": "홀수 두 개를 먼저 배치하면 양 끝과 가운데에 빈자리 세 곳이 생긴다. 두 짝수를 서로 다른 곳에 놓는 세 위치 조합을 표시했다.",
    "solutionImageCaption": "짝수가 서로 닿지 않는 세 자리 꼴"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "포함배제와 순열",
    "tags": [
      "객관식",
      "순열",
      "여사건"
    ],
    "content": "$5$명의 학생 $A, B, C, D, E$를 일렬로 세울 때, $A$는 맨 앞에 서지 않고 $B$는 맨 뒤에 서지 않도록 세우는 경우의 수는? [4.7점]",
    "choices": [
      "$72$",
      "$76$",
      "$78$",
      "$84$",
      "$96$"
    ],
    "answer": "③",
    "solution": "전체 $5$명을 일렬로 세우는 경우의 수는 $5!=120$이다.\n$A$가 맨 앞에 서는 경우는 $4!=24$가지, $B$가 맨 뒤에 서는 경우는 $4!=24$가지이고, $A$가 맨 앞에 서고 동시에 $B$가 맨 뒤에 서는 경우는 $3!=6$가지이다.\n따라서 포함배제의 원리에 의하여 구하는 경우의 수는 $120-(24+24-6)=120-42=78$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 위치 제한 조건을 여사건과 포함배제 원리로 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전체 순열에서 두 여사건 합집합을 빼는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A$를 맨 앞에 고정하던 원형에서 '$A$는 맨 앞 아님, $B$는 맨 뒤 아님'으로 바꾸어 포함배제를 적용하게 했다.",
    "level": "중",
    "primaryMethod": "전체 $5!=120$에서 ($A$ 맨 앞 $4!$) $+$ ($B$ 맨 뒤 $4!$) $-$ ($A$ 맨 앞이고 $B$ 맨 뒤 $3!$)을 뺀다.",
    "decisiveStep": "두 부정 조건($A$ 맨 앞 아님, $B$ 맨 뒤 아님)의 교집합을 여사건 합집합($24+24-6$)으로 정확히 처리한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "두 위치 금지 포함배제 순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_FIXED_ORDER",
      "templateKey": "TPL_H1_5PEOPLE_NOT_A_FIRST_NOT_B_LAST",
      "why": "high1.json H1-RPM-193: A 맨 앞 고정에서 'A 맨 앞 아님'으로 조건을 바꾸어 포함배제 유도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "5!=120"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "solution",
            "quote": "120-(24+24-6)=120-42=78",
            "evidenceType": "IMPLIED",
            "justification": "두 금지 조건의 합집합을 여사건 포함배제로 제외"
          }
        ],
        "given": [],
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "빈 좌석 조건과 순열",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "$1$번부터 $11$번까지 $11$개의 좌석이 나란히 있는 영화관에서 $A, B, C$ $3$명이 영화를 관람할 때, 어느 두 사람 사이에도 빈 좌석이 적어도 $2$개씩 놓이도록 앉는 경우의 수는? [4.9점]",
    "choices": [
      "$120$",
      "$150$",
      "$180$",
      "$210$",
      "$240$"
    ],
    "answer": "④",
    "solution": "$3$명 사이에 빈 좌석이 적어도 $2$개씩 놓여야 하므로, $3$명이 앉은 뒤 첫 번째와 두 번째 사람 사이에 빈 좌석 $2$개, 두 번째와 세 번째 사람 사이에 빈 좌석 $2$개를 미리 끼워 넣는다고 생각하면 총 $4$개의 좌석이 고정된다.\n따라서 남은 $11-4=7$개의 자리 중에서 $3$명이 앉을 $3$곳을 고르고 $A, B, C$를 배열하면 되므로 구하는 경우의 수는 ${}_{7}\\mathrm{C}_{3}\\times 3!=35\\times 6=210$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "11개 좌석에서 3명 사이에 최소 2석씩 빈 좌석을 두는 조합·순열 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "필수 빈 좌석 4개 선차감 후 7C3*3! 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "간격 해석이 갈릴 수 있는 표현을 '빈 좌석 적어도 $2$개씩'으로 명확히 하고 $11$석에서 $7$석 축소 조합을 적용했다.",
    "level": "중",
    "primaryMethod": "인접한 두 사람 사이마다 빈 좌석 $2$개씩(총 $4$석)을 미리 확보해 $11-4=7$개 중 $3$곳을 택해 $3!$을 곱한다.",
    "decisiveStep": "'빈 좌석 적어도 $2$개씩' 조건을 좌석 수 $11-4=7$로 축소해 ${}_{7}\\mathrm{C}_{3}\\times 3!$으로 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "최소 간격 좌석 배치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_FIXED_ORDER",
      "templateKey": "TPL_H1_11SEATS_3PEOPLE_GAP2_EMPTY",
      "why": "high1.json H1-RPM-193: 모호한 '2자리 이상 떨어져'를 '빈 좌석 적어도 2개씩'으로 명확화 및 11석 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_{7}\\mathrm{C}_{3}\\times 3!=35\\times 6=210"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "35\\times 6=210",
            "evidenceType": "IMPLIED",
            "justification": "선택한 3개 좌석에 3명을 배열"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_기말_고1_유사2/q14-solution.svg",
    "solutionImageAlt": "예를 들어 원래 좌석 2, 6, 11에 앉으면 뒤의 두 사람 앞에서 필수 빈 좌석 두 칸씩을 제외해 2, 4, 7이 된다. 두 번째 번호에서 2, 세 번째에서 4를 빼는 대응이다.",
    "solutionImageCaption": "필수 빈 좌석 네 칸을 뺀 한 예"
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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 덧셈과 실수배",
    "tags": [
      "객관식",
      "행렬",
      "실수배"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}-2&5\\\\ 1&3\\end{pmatrix}$, $B=\\begin{pmatrix}2&1\\\\ -1&3\\end{pmatrix}$에 대하여 $2X+A=3B$를 만족시키는 행렬 $X$의 모든 성분의 합은? [3.7점]",
    "choices": [
      "$4$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$2X=3B-A=3\\begin{pmatrix}2&1\\\\ -1&3\\end{pmatrix}-\\begin{pmatrix}-2&5\\\\ 1&3\\end{pmatrix}=\\begin{pmatrix}8&-2\\\\ -4&6\\end{pmatrix}$이다.\n따라서 $X=\\begin{pmatrix}4&-1\\\\ -2&3\\end{pmatrix}$이므로 모든 성분의 합은 $4+(-1)+(-2)+3=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차행렬방정식 2X+A=3B에서 X의 모든 성분의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수배·뺄셈과 성분 합산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $X-A=B$에서 실수배 계수가 포함된 $2X+A=3B$로 일차방정식 연산을 확장했다.",
    "level": "하",
    "primaryMethod": "$2X=3B-A$를 계산한 뒤 $2$로 나누어 $X$를 구하고 모든 성분을 더한다.",
    "decisiveStep": "$(1, 1)$ 성분 $6-(-2)=8$의 부호와 $2$ 나눗셈을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 덧셈과 뺄셈",
      "l4": "행렬 일차방정식 성분 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_SUB_SUM",
      "templateKey": "TPL_H1_MATRIX_2X_PLUS_A_EQ_3B",
      "why": "high1.json H1-RPM-200: 단순 X-A=B에서 실수배가 결합된 2X+A=3B로 연산 확장"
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
            "quote": "모든 성분의 합은?"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬 $X$의 모든 성분의 합",
            "evidenceType": "IMPLIED",
            "justification": "행렬 이항과 실수배 연산 적용"
          }
        ],
        "given": [],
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬 거듭제곱의 합과 주기성",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "행렬 $A=\\begin{pmatrix}1&1\\\\ -1&0\\end{pmatrix}$에 대하여 $E+A+A^2+\\cdots+A^n=O$를 만족시키는 $100$ 이하의 자연수 $n$의 개수는? (단, $E$는 단위행렬, $O$는 영행렬이다.) [4.5점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "$A^2=\\begin{pmatrix}1&1\\\\ -1&0\\end{pmatrix}\\begin{pmatrix}1&1\\\\ -1&0\\end{pmatrix}=\\begin{pmatrix}0&1\\\\ -1&-1\\end{pmatrix}$,\\n$A^3=\\begin{pmatrix}0&1\\\\ -1&-1\\end{pmatrix}\\begin{pmatrix}1&1\\\\ -1&0\\end{pmatrix}=\\begin{pmatrix}-1&0\\\\ 0&-1\\end{pmatrix}=-E$이다.\\n따라서 $A^4=-A$, $A^5=-A^2$, $A^6=E$이므로 $E+A+A^2+A^3+A^4+A^5=(E+A+A^2)+(-E-A-A^2)=O$이다.\\n$n=1, 2, 3, 4$일 때는 각각 $E+A\\ne O$, $E+A+A^2\\ne O$, $A+A^2\\ne O$, $A^2\\ne O$이므로 성립하지 않고, $6$개씩 묶어 영행렬이 되므로 $n=6k-1$ ($k$는 자연수) 꼴일 때만 성립한다.\\n$6k-1\\le 100$에서 $6k\\le 101$이므로 $k=1, 2, \\ldots, 16$의 $16$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "6주기 행렬의 거듭제곱 합 E+A+...+A^n=O를 만족하는 100 이하 자연수 n 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A^3=-E 확인과 6개 묶음 영행렬 조건 n=6k-1 도출만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3$주기($A^3=E$)였던 원형을 $6$주기($A^3=-E$) 행렬로 바꾸어 $E+A+A^2\\ne O$와 $n=6k-1$을 판별하게 했다.",
    "level": "중",
    "primaryMethod": "$A^3=-E$에서 $6$개 연속항의 합 $E+A+\\cdots+A^5=O$를 찾고, $n+1$이 $6$의 배수일 때만 성립함을 이용한다.",
    "decisiveStep": "항의 개수가 $n+1$개($E=A^0$ 포함)이므로 $n+1=6k$, 즉 $n=6k-1\\le 100$을 만족하는 $k$의 개수를 센다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "6주기 행렬 거듭제곱 합=O"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_POWER_PERIOD_SUM",
      "templateKey": "TPL_H1_MATRIX_6CYCLE_SUM_ZERO_N",
      "why": "high1.json H1-RPM-202: 3주기(n=3k-1)에서 6주기(n=6k-1)로 주기 확장 및 100 이하 개수 계산"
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
            "term": "행렬곱",
            "src": "solution",
            "quote": "\\begin{pmatrix}-1&0\\\\ 0&-1\\end{pmatrix}=-E"
          }
        ],
        "method": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$100$ 이하의 자연수 $n$의 개수는?"
          }
        ],
        "given": [
          {
            "term": "상등",
            "src": "solution",
            "quote": "E+A+A^2+A^3+A^4+A^5=(E+A+A^2)+(-E-A-A^2)=O",
            "evidenceType": "IMPLIED",
            "justification": "6주기 순환으로 6개 항 합이 영행렬임을 보임"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬 연산과 관계식 진위 판별",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "영행렬이 아닌 두 이차 정사각행렬 $A, B$에 대하여 $A-B=E$, $AB=O$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $E$는 단위행렬, $O$는 영행렬이다.) [4.7점]<br><div class='note-box'>ㄱ. $BA=O$<br>ㄴ. $A^2=A$<br>ㄷ. $B^2=B$</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$A-B=E$에서 $A=B+E$이므로 $AB=(B+E)B=B^2+B=O$이다.\nㄱ. $BA=B(B+E)=B^2+B=O$이므로 참이다.\nㄴ. $AB=O$에 $B=A-E$를 대입하면 $A(A-E)=A^2-A=O$이므로 $A^2=A$이다. (참)\nㄷ. $B^2+B=O$에서 $B^2=-B$이다. $B\\ne O$이므로 $-B\\ne B$여서 $B^2\\ne B$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "A-B=E와 AB=O 조건에서 BA=O, A^2=A, B^2=-B를 유도해 진위를 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 일차식 대입과 분배법칙 전개만으로 판별되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A+B=E$ 대신 $A-B=E$로 조건을 바꾸어 $A^2=A$는 참이지만 $B^2=-B\\ne B$로 ㄷ이 거짓이 되도록 설계했다.",
    "level": "중",
    "primaryMethod": "$A=B+E$와 $B=A-E$를 $AB=O$에 각각 대입하여 $BA=O$, $A^2=A$, $B^2=-B$를 도출한다.",
    "decisiveStep": "$B\\ne O$ 조건 때문에 $B^2=-B\\ne B$가 되어 ㄷ이 거짓임을 판별한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "A-B=E, AB=O 멱등성 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_PROPS_TF_COUNT",
      "templateKey": "TPL_H1_A_MINUS_B_E_AB_O_TF",
      "why": "high1.json H1-RPM-203: A+B=E에서 A-B=E로 바꾸어 A^2=A, B^2=-B 비대칭성 판별 유도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "AB=(B+E)B=B^2+B=O"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "B=A-E$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "관계식을 대입해 멱등식 A^2=A를 유도"
          }
        ],
        "given": [],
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 곱셈 실생활 응용",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "갑, 을 두 사람은 두 편의점 $A, B$에서 세 상품 $P, Q, R$을 구매하려 한다. 편의점 $A$의 $P, Q, R$ 개당 가격은 각각 $1500$원, $1200$원, $900$원이고, 편의점 $B$의 $P, Q, R$ 개당 가격은 각각 $1400$원, $1300$원, $1000$원이다. 갑은 $P, Q, R$을 각각 $2$개, $2$개, $3$개 구매하고, 을은 $P, Q, R$을 각각 $3$개, $1$개, $2$개 구매할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.9점]<br><div class='note-box'>ㄱ. 갑은 $A$편의점에서 구매하는 것이 $B$편의점에서 구매하는 것보다 $300$원 더 적게 든다.<br>ㄴ. 을은 어느 편의점에서 상품을 구매해도 비용이 같다.<br>ㄷ. 갑이 편의점 $A$에 지불해야 할 금액은 행렬 $\\begin{pmatrix}2&2&3\\\\ 3&1&2\\end{pmatrix}\\begin{pmatrix}1500&1400\\\\ 1200&1300\\\\ 900&1000\\end{pmatrix}$의 $(2, 1)$ 성분과 같다.</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "구매 수량 행렬 $\\begin{pmatrix}2&2&3\\\\ 3&1&2\\end{pmatrix}$와 가격 행렬 $\\begin{pmatrix}1500&1400\\\\ 1200&1300\\\\ 900&1000\\end{pmatrix}$을 곱하면\n$$\\begin{pmatrix}2&2&3\\\\ 3&1&2\\end{pmatrix}\\begin{pmatrix}1500&1400\\\\ 1200&1300\\\\ 900&1000\\end{pmatrix}=\\begin{pmatrix}8100&8400\\\\ 7500&7500\\end{pmatrix}$$\nㄱ. 갑이 $A$에서 구매하면 $8100$원, $B$에서 구매하면 $8400$원이므로 $300$원 더 적게 든다. (참)\nㄴ. 을은 $A, B$ 어느 곳에서 구매해도 $7500$원으로 같다. (참)\nㄷ. 갑이 $A$편의점에 지불할 금액은 $(1, 1)$ 성분인 $8100$원이다. $(2, 1)$ 성분은 을이 $A$편의점에 지불할 금액이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "가격과 구매 수량 데이터를 2x3, 3x2 행렬곱으로 계산해 비용 비교 및 성분 위치를 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬곱 계산과 각 성분 의미 대조만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단가와 구매 수량을 새로 설정하고 보기 ㄷ의 성분을 $(1,1)$에서 $(2,1)$로 바꾸어 행렬곱 위치 해석을 평가했다.",
    "level": "중",
    "primaryMethod": "$2\\times 3$ 수량 행렬과 $3\\times 2$ 가격 행렬의 곱 $\\begin{pmatrix}8100&8400\\\\ 7500&7500\\end{pmatrix}$을 구해 ㄱ, ㄴ, ㄷ을 판별한다.",
    "decisiveStep": "ㄷ에서 $(2, 1)$ 성분이 갑이 아니라 을의 $A$편의점 비용임을 행렬곱 위치 의미로 판별한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬곱 실생활 성분 해석"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_VECTOR_CHAIN",
      "templateKey": "TPL_H1_STORE_COST_MATRIX_TF",
      "why": "high1.json H1-RPM-202: 가격·수량을 새로 구성하고 ㄷ에 행·열 위치 오류 함정((2,1) 성분) 도입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "\\begin{pmatrix}2&2&3\\\\ 3&1&2\\end{pmatrix}\\begin{pmatrix}1500&1400\\\\ 1200&1300\\\\ 900&1000\\end{pmatrix}=\\begin{pmatrix}8100&8400\\\\ 7500&7500\\end{pmatrix}"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬 $\\begin{pmatrix}2&2&3\\\\ 3&1&2\\end{pmatrix}\\begin{pmatrix}1500&1400\\\\ 1200&1300\\\\ 900&1000\\end{pmatrix}$의 $(2, 1)$ 성분",
            "evidenceType": "IMPLIED",
            "justification": "행렬곱 성분의 행(사람)과 열(편의점) 의미를 대조"
          }
        ],
        "given": [],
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "조합과 적어도 조건",
    "tags": [
      "서술형",
      "경우의 수",
      "조합"
    ],
    "content": "<strong>[서·논술형 1]</strong><br>남학생 $5$명과 여학생 $5$명 중에서 $4$명의 대표를 뽑을 때, 남학생이 $2$명 이상 포함되도록 뽑는 경우의 수를 구하고, 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$155$",
    "solution": "전체 $10$명 중에서 $4$명의 대표를 뽑는 경우의 수는 ${}_{10}\\mathrm{C}_{4}=\\dfrac{10\\times 9\\times 8\\times 7}{4\\times 3\\times 2\\times 1}=210$가지이다.\n남학생이 $2$명 이상 포함되는 경우의 여사건은 남학생이 $0$명 또는 $1$명 포함되는 경우이다.\n(i) 남학생 $0$명, 여학생 $4$명: ${}_{5}\\mathrm{C}_{4}=5$가지\n(ii) 남학생 $1$명, 여학생 $3$명: ${}_{5}\\mathrm{C}_{1}\\times {}_{5}\\mathrm{C}_{3}=5\\times 10=50$가지\n따라서 구하는 경우의 수는 $210-(5+50)=155$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "남학생 5명, 여학생 5명 중 남학생 2명 이상 포함해 4명을 뽑는 조합 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전체 조합에서 여사건 2가지 경우를 빼는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선출 인원을 $4$명, 여학생을 $5$명으로 바꾸고 조건을 '남학생 $2$명 이상'으로 전환했다.",
    "level": "중",
    "primaryMethod": "전체 ${}_{10}\\mathrm{C}_{4}=210$에서 남학생 $0$명(${}_{5}\\mathrm{C}_{4}=5$)과 남학생 $1$명(${}_{5}\\mathrm{C}_{1}{}_{5}\\mathrm{C}_{3}=50$)을 여사건으로 뺀다.",
    "decisiveStep": "남학생 $2, 3, 4$명 합산 대신 여사건($0$명, $1$명)을 이용해 계산 실수를 줄인다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "여사건 이용 대표 선출"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMB_TWO_GROUPS",
      "templateKey": "TPL_H1_AT_LEAST_2_BOYS_OF_4_COMP",
      "why": "high1.json H1-RPM-194: 인원을 남5·여5 중 4명으로 바꾸어 여사건 풀이가 유리하도록 구성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_{10}\\mathrm{C}_{4}=\\dfrac{10\\times 9\\times 8\\times 7}{4\\times 3\\times 2\\times 1}=210"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "solution",
            "quote": "여사건은 남학생이 $0$명 또는 $1$명 포함되는 경우",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "남학생 $5$명과 여학생 $5$명"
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "반대칭 행렬의 제곱과 항등식",
    "tags": [
      "서술형",
      "행렬",
      "행렬곱"
    ],
    "content": "<strong>[서·논술형 2]</strong><br>다음 조건을 모두 만족시키는 이차 정사각행렬 $A$에 대하여 $(A+2E)(A-2E)=pA+qE$가 성립할 때, 정수 $p$와 $q$를 각각 구하고, 그 과정을 서술하시오. (단, $E$는 이차 단위행렬이다.) [6점]<br><div class='note-box'>(가) $(i, j)$ 성분 $a_{ij}$가 $a_{ij}+a_{ji}=0$ ($i=1, 2$, $j=1, 2$)이다.<br>(나) $A^2-2A+E$의 모든 성분의 합이 $-16$이다.<br>(다) 행렬 $A$의 $1$행의 모든 성분의 합은 음수이다.</div>",
    "choices": [],
    "answer": "$p=0,\\ q=-13$",
    "solution": "조건 (가)에 의하여 $i=j$일 때 $2a_{11}=0, 2a_{22}=0$이므로 $a_{11}=a_{22}=0$이고, $a_{21}=-a_{12}$이다.\n$a_{12}=k$라 하면 $A=\\begin{pmatrix}0&k\\\\ -k&0\\end{pmatrix}$이다.\n$A^2=\\begin{pmatrix}0&k\\\\ -k&0\\end{pmatrix}\\begin{pmatrix}0&k\\\\ -k&0\\end{pmatrix}=\\begin{pmatrix}-k^2&0\\\\ 0&-k^2\\end{pmatrix}=-k^2E$이다.\n따라서 $A^2-2A+E=(-k^2+1)E-2A=\\begin{pmatrix}-k^2+1&-2k\\\\ 2k&-k^2+1\\end{pmatrix}$이고, 모든 성분의 합은 $2(-k^2+1)=-16$이다.\n그러므로 $-k^2+1=-8 \\implies k^2=9$에서 $k=3$ 또는 $k=-3$이다.\n조건 (다)에서 $1$행의 성분의 합 $0+k<0$이므로 $k=-3$이다.\n따라서 $A^2=-9E$이므로 $(A+2E)(A-2E)=A^2-4E=-9E-4E=-13E$이다.\n그러므로 $p=0$, $q=-13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "반대칭 2x2 행렬의 성질과 제곱식 성분 합, 부호 조건으로 A^2을 결정해 (A+2E)(A-2E)를 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반대칭 조건 적용과 A^2=-k^2E 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건 (나)의 부호와 (다)의 $1$행 합 부호를 반전하고 $(A+2E)(A-2E)=A^2-4E$로 계수를 확장했다.",
    "level": "상",
    "primaryMethod": "$a_{ij}+a_{ji}=0$에서 $A=\\begin{pmatrix}0&k\\\\ -k&0\\end{pmatrix}$을 세우고 $A^2=-k^2E$와 성분 합 $-16$, (다) 음수 조건으로 $k=-3$을 구한다.",
    "decisiveStep": "$(A+2E)(A-2E)=A^2-4E=-9E-4E=-13E$에서 $p=0, q=-13$을 얻는다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "반대칭 행렬과 제곱 합차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_VECTOR_CHAIN",
      "templateKey": "TPL_H1_SKEW_SYM_MATRIX_SQ_DIFF",
      "why": "high1.json H1-RPM-202: (나) 식을 A^2-2A+E로, (다) 부호를 음수로, 곱을 (A+2E)(A-2E)로 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $A$"
          }
        ],
        "method": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "A^2=\\begin{pmatrix}0&k\\\\ -k&0\\end{pmatrix}\\begin{pmatrix}0&k\\\\ -k&0\\end{pmatrix}=\\begin{pmatrix}-k^2&0\\\\ 0&-k^2\\end{pmatrix}=-k^2E",
            "evidenceType": "IMPLIED",
            "justification": "반대칭 행렬의 제곱이 단위행렬 실수배임을 계산"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 성분의 합이 $-16$이다"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "stem",
            "quote": "합은 음수이다"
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
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "제한 범위에서 항상 양수인 이차함수",
    "tags": [
      "서술형",
      "이차함수",
      "최솟값"
    ],
    "content": "<strong>[서·논술형 3]</strong><br>이차부등식 $x^2-3x<0$을 만족시키는 실수 $x$에 대하여 함수 $f(x)=x^2-2ax+3a$의 함숫값이 항상 양수가 되도록 하는 상수 $a$의 값의 범위를 구하고, 그 과정을 서술하시오. [8점]",
    "choices": [],
    "answer": "$0\\le a\\le 3$",
    "solution": "이차부등식 $x^2-3x=x(x-3)<0$의 해는 $0<x<3$이다.\n$f(x)=(x-a)^2-a^2+3a$의 대칭축 $x=a$의 위치에 따라 경우를 나눈다.\n(i) $a\\le 0$일 때: 구간 $0<x<3$에서 $f(x)$는 증가하므로 $f(0)=3a\\ge 0$이면 $0<x<3$에서 항상 $f(x)>0$이다. 따라서 $a\\le 0$과 $a\\ge 0$의 공통부분은 $a=0$이다.\n(ii) $0<a<3$일 때: 구간 $0<x<3$에 꼭짓점이 포함되므로 최솟값 $f(a)=-a^2+3a>0$이어야 한다. $-a(a-3)>0$에서 $0<a<3$이므로 이 범위 전체가 성립한다.\n(iii) $a\\ge 3$일 때: 구간 $0<x<3$에서 $f(x)$는 감소하므로 $f(3)=9-3a\\ge 0$이면 $0<x<3$에서 항상 $f(x)>0$이다. $a\\le 3$과 $a\\ge 3$의 공통부분은 $a=3$이다.\n(i)~(iii)을 모두 합치면 구하는 상수 $a$의 값의 범위는 $0\\le a\\le 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "열린 구간 (0, 3)에서 이차함수가 항상 양수가 될 매개변수 범위를 축 분류로 푸는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축 위치 3구간 분류와 열린 구간 경계 등호(f(0)>=0, f(3)>=0) 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 구간을 $0<x<3$으로, 식을 $x^2-2ax+3a$로 바꾸어 양 끝 경계 $a=0, 3$의 포함 여부를 판정하게 했다.",
    "level": "중",
    "primaryMethod": "구간 $(0, 3)$과 대칭축 $x=a$의 위치에 따라 $3$구간으로 나누어 항상 $f(x)>0$일 조건(경계는 $\\ge 0$, 내부 꼭짓점은 $>0$)을 푼다.",
    "decisiveStep": "열린 구간 $0<x<3$이므로 경계 $a=0$일 때 $f(0)=0$이라도 $x>0$에서 $f(x)>0$이 성립해 $a=0, 3$이 포함됨을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대, 최소",
      "l4": "열린 구간 항상 양수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_MOVING_AXIS_MIN",
      "templateKey": "TPL_H1_OPEN_0_3_QUAD_ALWAYS_POS",
      "why": "high1.json H1-RPM-133: 구간을 (0, 3)으로 확장하고 상수항 3a로 경계 등호 a=0, a=3 판별 유도"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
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
            "term": "이차함수",
            "src": "stem",
            "quote": "함수 $f(x)=x^2-2ax+3a$"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "대칭축 $x=a$의 위치에 따라 경우를 나눈다",
            "evidenceType": "IMPLIED",
            "justification": "대칭축과 열린 구간 (0, 3)의 위치 관계로 3분할"
          }
        ],
        "given": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(x-a)^2-a^2+3a"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "0\\le a\\le 3"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천여고_1학기_기말_고1_유사2/q21-solution.svg",
    "solutionImageAlt": "a=0과 a=3에서 각각 x²와 (x−3)²이다. 두 곡선은 x=0 또는 x=3에서만 축에 닿으며, 그 두 x값은 원래 범위에서 빠져 있다. 경계 a는 둘 다 허용된다.",
    "solutionImageCaption": "열린 구간의 양쪽 경계 예시"
  }
];
