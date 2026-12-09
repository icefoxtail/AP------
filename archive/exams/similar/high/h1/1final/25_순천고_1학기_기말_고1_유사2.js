window.examTitle = "25_순천고_1학기_기말_고1_유사2";
window.examDisplayTitle = "25_순천고_1학기_기말_고1_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.2,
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
      "이차부등식"
    ],
    "content": "연립부등식 $0<x^2-3x\\le 10$을 만족시키는 모든 정수 $x$의 값의 합은? [3.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$0<x^2-3x$에서 $x(x-3)>0$이므로 $x<0$ 또는 $x>3$이다.\n$x^2-3x\\le 10$에서 $(x-5)(x+2)\\le 0$이므로 $-2\\le x\\le 5$이다.\n두 해의 공통 범위는 $-2\\le x<0$ 또는 $3<x\\le 5$이다.\n이를 만족시키는 정수 $x$는 $-2, -1, 4, 5$이므로 합은 $(-2)+(-1)+4+5=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "A<B<=C 꼴 연립이차부등식의 공통 범위 속 정수해의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 공통 구간 정수 합산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 해 구간을 고르던 원형에서 공통 구간의 정수해 합을 구하도록 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "$x(x-3)>0$과 $(x-5)(x+2)\\le 0$의 공통 범위를 구해 속하는 정수 $-2, -1, 4, 5$를 더한다.",
    "decisiveStep": "열린 경계 $0, 3$은 제외하고 닫힌 경계 $-2, 5$만 포함해 정수해를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립이차부등식",
      "l4": "연립이차부등식 정수해 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_QUAD_INEQ_CHAIN",
      "templateKey": "TPL_H1_QUAD_SANDWICH_INT_SUM",
      "why": "high1.json H1-RPM-172: 해집합 자체를 고르는 대신 정수해의 합을 구하도록 목표 전환"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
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
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $0<x^2-3x\\le 10$"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-5)(x+2)\\le 0",
            "evidenceType": "IMPLIED",
            "justification": "두 이차식을 각각 인수분해해 공통 구간을 구함"
          }
        ],
        "given": [
          {
            "term": "정수해",
            "src": "solution",
            "quote": "정수 $x$는 $-2, -1, 4, 5$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_기말_고1_유사2/q01-solution.svg",
    "solutionImageAlt": "두 조건의 공통 구간에서 −2, −1, 4, 5가 남는다.",
    "solutionImageCaption": "두 조건의 공통 구간에서 −2, −1, 4, 5가 남는다."
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.2,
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
    "category": "약수의 개수",
    "tags": [
      "객관식",
      "경우의 수",
      "소인수분해"
    ],
    "content": "$180$의 양의 약수 중에서 $2$의 배수가 아닌 수의 개수는? [3.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$180=2^2\\times 3^2\\times 5^1$이다.\n양의 약수 중에서 $2$의 배수가 아닌 수는 소인수 $2$를 포함하지 않는 $3^b\\times 5^c$ ($0\\le b\\le 2$, $0\\le c\\le 1$) 꼴이다.\n따라서 구하는 개수는 $(2+1)\\times(1+1)=3\\times 2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 후 특정 소인수를 제외한 약수의 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해와 지수 조합 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 약수 개수 구하기에 '$2$의 배수가 아닌' 조건을 추가해 소인수 $2$를 제외하도록 전환했다.",
    "level": "하",
    "primaryMethod": "$180=2^2\\times 3^2\\times 5$에서 $2$의 지수를 $0$으로 고정하고 남은 $3^b\\cdot 5^c$의 약수 개수를 센다.",
    "decisiveStep": "$2$의 배수가 아닌 수(홀수)는 소인수 $2$가 없어야 함을 파악해 $(2+1)(1+1)=6$을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "비배수 약수의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_DIVISORS",
      "templateKey": "TPL_H1_ODD_DIVISOR_COUNT",
      "why": "high1.json H1-RPM-190: 전체 약수의 개수에서 '2의 배수가 아닌' 제한 조건을 추가"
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
            "term": "자연수",
            "src": "stem",
            "quote": "양의 약수 중에서"
          }
        ],
        "method": [
          {
            "term": "소인수분해",
            "src": "solution",
            "quote": "180=2^2\\times 3^2\\times 5^1",
            "evidenceType": "IMPLIED",
            "justification": "소인수분해 후 소인수 2를 제외한 지수로 개수 계산"
          }
        ],
        "given": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "3\\times 2=6"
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
    "points": 3.2,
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
    "category": "조합의 계산",
    "tags": [
      "객관식",
      "경우의 수",
      "조합"
    ],
    "content": "학생자치회에서 교내 버스킹 프로그램을 구성하려고 한다. 지원한 $8$개의 팀 중에서 공연할 $4$개의 팀을 뽑되, 특정 $1$개 팀은 반드시 포함하여 뽑는 경우의 수는? [3.2점]",
    "choices": [
      "$35$",
      "$21$",
      "$56$",
      "$70$",
      "$210$"
    ],
    "answer": "①",
    "solution": "특정 $1$개 팀을 이미 뽑아 두었으므로 나머지 $7$개의 팀 중에서 $3$개의 팀을 더 뽑으면 된다.\n따라서 구하는 경우의 수는 ${}_{7}\\mathrm{C}_{3}=\\dfrac{7\\times 6\\times 5}{3\\times 2\\times 1}=35$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특정 1개 팀을 반드시 포함하여 뽑는 조합의 수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 공식 7C3 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 조합 선택에 '특정 $1$개 팀 반드시 포함' 조건을 추가해 선택 대상 수를 줄이도록 발전시켰다.",
    "level": "하",
    "primaryMethod": "특정 $1$개 팀을 제외하고 남은 $7$개 팀 중에서 $3$개 팀을 뽑는 조합 ${}_{7}\\mathrm{C}_{3}$을 계산한다.",
    "decisiveStep": "필수 포함 팀 $1$개를 전체 인원과 뽑는 인원에서 모두 $1$씩 빼서 ${}_{7}\\mathrm{C}_{3}$으로 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "특정 원소 포함 조합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMBINATION_CALC",
      "templateKey": "TPL_H1_COMB_INCLUDE_ONE",
      "why": "high1.json H1-RPM-194: 단순 조합에 '특정 1개 팀 필수 포함' 조건 추가"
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
            "quote": "{}_{7}\\mathrm{C}_{3}=\\dfrac{7\\times 6\\times 5}{3\\times 2\\times 1}=35"
          }
        ],
        "method": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "지원한 $8$개의 팀",
            "evidenceType": "IMPLIED",
            "justification": "1개 팀 고정 후 남은 7개 팀에서 3개 팀을 조합으로 선택"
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
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "행렬의 실수배와 상등",
    "tags": [
      "객관식",
      "행렬",
      "실수배"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}a+1&3\\\\ -1&b\\end{pmatrix}$, $B=\\begin{pmatrix}b+5&6\\\\ -2&4-a\\end{pmatrix}$에 대하여 $2A=B$일 때, 두 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [3.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$2A=\\begin{pmatrix}2a+2&6\\\\ -2&2b\\end{pmatrix}=\\begin{pmatrix}b+5&6\\\\ -2&4-a\\end{pmatrix}=B$이다.\n대응하는 성분끼리 비교하면 $2a+2=b+5 \\implies 2a-b=3$, $2b=4-a \\implies a+2b=4$이다.\n$2a-b=3$에서 $b=2a-3$을 $a+2b=4$에 대입하면 $a+2(2a-3)=4 \\implies 5a=10 \\implies a=2$이다.\n따라서 $b=2(2)-3=1$이므로 $a^2+b^2=2^2+1^2=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수배를 포함한 행렬 상등 조건으로 a, b를 연립해 a^2+b^2을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분 비교 연립일차방정식과 제곱합 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직접 상등 $A=B$를 실수배 상등 $2A=B$로 바꾸고 구하는 값을 $a^2+b^2$으로 전환했다.",
    "level": "하",
    "primaryMethod": "$2A=B$의 $(1,1), (2,2)$ 성분을 비교해 $2a-b=3, a+2b=4$를 연립한 뒤 $a^2+b^2$을 구한다.",
    "decisiveStep": "실수배 $2$를 먼저 곱해 성분 연립방정식을 세우고 $a=2, b=1$을 구한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 뜻",
      "l4": "실수배와 서로 같은 행렬"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_EQUALITY",
      "templateKey": "TPL_H1_MATRIX_2A_EQ_B_SQ_SUM",
      "why": "high1.json H1-RPM-199: 단순 A=B에서 2A=B 실수배 상등과 a^2+b^2 목표로 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "상등",
            "src": "stem",
            "quote": "$2A=B$일 때"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "b=2a-3$을 $a+2b=4$에 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "대응 성분 연립방정식을 대입법으로 풀이"
          }
        ],
        "given": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "두 행렬"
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
    "points": 3.6,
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
    "category": "삼차방정식의 근과 계수",
    "tags": [
      "객관식",
      "삼차방정식",
      "근과계수"
    ],
    "content": "삼차방정식 $x^3-5x^2+ax+6=0$의 한 근이 $2$일 때, 나머지 두 근의 제곱의 합은? (단, $a$는 상수이다.) [3.6점]",
    "choices": [
      "$9$",
      "$15$",
      "$12$",
      "$18$",
      "$21$"
    ],
    "answer": "②",
    "solution": "한 근이 $2$이므로 $x=2$를 대입하면 $8-20+2a+6=0 \\implies 2a=6 \\implies a=3$이다.\n나머지 두 근을 $\\alpha, \\beta$라 하면 삼차방정식의 근과 계수의 관계에 의하여 세 근의 합 $2+\\alpha+\\beta=5 \\implies \\alpha+\\beta=3$, 세 근의 곱 $2\\alpha\\beta=-6 \\implies \\alpha\\beta=-3$이다.\n따라서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=3^2-2(-3)=9+6=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 한 근이 주어졌을 때 나머지 두 근의 제곱의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 곱셈공식 변형만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 두 근의 합을 묻던 원형에서 세 근의 합과 곱을 모두 구해 $\\alpha^2+\\beta^2$을 구하도록 확장했다.",
    "level": "중",
    "primaryMethod": "세 근의 합과 곱으로 나머지 두 근의 합 $\\alpha+\\beta=3$, 곱 $\\alpha\\beta=-3$을 구해 $\\alpha^2+\\beta^2$을 계산한다.",
    "decisiveStep": "세 근의 곱이 $-6$임을 이용해 $\\alpha\\beta=-3$을 구하고 제곱합을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식 두 근 제곱합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_CONJUGATE_VIETA",
      "templateKey": "TPL_H1_CUBIC_ONE_ROOT_REM_SQ_SUM",
      "why": "high1.json H1-RPM-141: 나머지 두 근의 합에서 나머지 두 근의 제곱의 합으로 목표 확장"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "x=2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "주어진 근 대입 후 근과 계수 관계 적용"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "나머지 두 근의 제곱의 합은?"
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
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "연립이차방정식의 유일해",
    "tags": [
      "객관식",
      "연립방정식",
      "판별식"
    ],
    "content": "연립방정식 $\\begin{cases} x+y=k\\\\ x^2-xy+y^2=9\\end{cases}$가 오직 한 쌍의 해를 갖도록 하는 양수 $k$의 값은? [3.6점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "첫째 식에서 $y=k-x$를 둘째 식에 대입하면\n$$x^2-x(k-x)+(k-x)^2=9 \\implies 3x^2-3kx+k^2-9=0$$\n연립방정식이 오직 한 쌍의 해를 가지려면 이 $x$에 대한 이차방정식이 중근을 가져야 한다.\n판별식 $D=(-3k)^2-4\\cdot 3(k^2-9)=9k^2-12k^2+108=-3k^2+108=0$에서 $k^2=36$이다.\n$k>0$이므로 $k=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차식과 이차식의 연립방정식이 오직 한 쌍의 해를 가질 판별식 조건을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 소거 후 판별식 D=0 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식과 이차식의 부호를 모두 반전하고 음수 $k$ 대신 양수 $k$를 구하도록 전환했다.",
    "level": "중",
    "primaryMethod": "$y=k-x$를 $x^2-xy+y^2=9$에 대입해 얻은 이차방정식의 판별식 $D=0$을 풀어 양수 $k=6$을 구한다.",
    "decisiveStep": "$-3k^2+108=0$에서 $k=\\pm 6$ 중 양수 조건으로 $k=6$을 택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "연립방정식 중근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYM_SYSTEM_UNIQUE_SOL",
      "templateKey": "TPL_H1_SUM_K_MINUS_XY_UNIQUE",
      "why": "high1.json H1-RPM-150: x-y=k와 x^2+xy+y^2을 x+y=k와 x^2-xy+y^2으로 부호 반전"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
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
            "term": "중근",
            "src": "solution",
            "quote": "중근을 가져야 한다"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(-3k)^2-4\\cdot 3(k^2-9)",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "둘째 식에 대입하면"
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
    "points": 3.6,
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
    "category": "순열과 조합의 관계",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "등식 ${}_{10}\\mathrm{C}_{3}=2\\times {}_{n}\\mathrm{P}_{3}$을 만족시키는 자연수 $n$의 값은? (단, $n\\ge 3$) [3.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "${}_{10}\\mathrm{C}_{3}=\\dfrac{10\\times 9\\times 8}{3\\times 2\\times 1}=120$이다.\n따라서 $2\\times {}_{n}\\mathrm{P}_{3}=120$에서 ${}_{n}\\mathrm{P}_{3}=60$이다.\n$n(n-1)(n-2)=60=5\\times 4\\times 3$이므로 자연수 $n=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합과 순열의 등식에서 자연수 n을 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 계산과 연속 세 자연수 곱 분해만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식으로 바로 $n$이 읽히던 원형에서 실제 값을 계산해 연속 세 자연수의 곱으로 $n$을 찾도록 전환했다.",
    "level": "하",
    "primaryMethod": "${}_{10}\\mathrm{C}_{3}=120$을 $2$로 나누어 ${}_{n}\\mathrm{P}_{3}=60$을 얻고, $5\\times 4\\times 3=60$에서 $n=5$를 구한다.",
    "decisiveStep": "단순 항등식 ${}_{n}\\mathrm{C}_{r}\\times r!={}_{n}\\mathrm{P}_{r}$이 아닌 계수 $2$가 포함된 등식에서 직접 값을 구해 비교한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "순열·조합 등식 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_COMB_DEF_TF",
      "templateKey": "TPL_H1_10C3_EQ_2_NP3",
      "why": "high1.json H1-RPM-194: 항등식(7C4*3!=nP3)이 아닌 수치 계산이 필요한 10C3=2*nP3으로 전환"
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
            "quote": "자연수 $n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_{10}\\mathrm{C}_{3}=\\dfrac{10\\times 9\\times 8}{3\\times 2\\times 1}=120",
            "evidenceType": "IMPLIED",
            "justification": "조합 값을 계산한 뒤 순열 정의식에 대입"
          }
        ],
        "given": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "{}_{n}\\mathrm{P}_{3}=60"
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
    "points": 3.6,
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
    "category": "행렬의 일차방정식",
    "tags": [
      "객관식",
      "행렬",
      "실수배"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}2&-1&3\\\\ 1&0&-2\\end{pmatrix}$, $B=\\begin{pmatrix}-1&8&0\\\\ 4&3&-5\\end{pmatrix}$에 대하여 등식 $3X-2A=B$를 만족시키는 행렬 $X$는? [3.6점]",
    "choices": [
      "$\\begin{pmatrix}1&2&2\\\\ 2&1&-3\\end{pmatrix}$",
      "$\\begin{pmatrix}1&2&-2\\\\ 2&1&3\\end{pmatrix}$",
      "$\\begin{pmatrix}0&2&2\\\\ 2&0&-3\\end{pmatrix}$",
      "$\\begin{pmatrix}1&-2&2\\\\ 2&1&-3\\end{pmatrix}$",
      "$\\begin{pmatrix}3&6&6\\\\ 6&3&-9\\end{pmatrix}$"
    ],
    "answer": "①",
    "solution": "$3X=B+2A=\\begin{pmatrix}-1&8&0\\\\ 4&3&-5\\end{pmatrix}+2\\begin{pmatrix}2&-1&3\\\\ 1&0&-2\\end{pmatrix}=\\begin{pmatrix}3&6&6\\\\ 6&3&-9\\end{pmatrix}$이다.\n양변에 $\\dfrac{1}{3}$을 곱하면 $X=\\begin{pmatrix}1&2&2\\\\ 2&1&-3\\end{pmatrix}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2x3 행렬의 일차방정식 3X-2A=B를 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이항, 실수배, 덧셈만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 $2$ 소거형에서 $3X=B+2A$의 계수 $3$ 나눗셈 및 이항 덧셈 구조로 변형했다.",
    "level": "하",
    "primaryMethod": "$3X=B+2A$로 정리해 각 성분을 계산한 뒤 $3$으로 나누어 $X$를 구한다.",
    "decisiveStep": "$(2, 3)$ 성분 $-5+2(-2)=-9$를 $3$으로 나눈 $-3$의 부호를 확인한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 덧셈과 뺄셈",
      "l4": "2×3 행렬 일차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_SUB_SUM",
      "templateKey": "TPL_H1_MATRIX_3X_MINUS_2A_EQ_B",
      "why": "high1.json H1-RPM-200: 2X+B=2A(2로 나누기)에서 3X-2A=B(3으로 나누기)로 연산 구조 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬 $X$는?"
          }
        ],
        "method": [
          {
            "term": "상등",
            "src": "stem",
            "quote": "등식 $3X-2A=B$를 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "행렬의 이항과 실수배를 이용해 X를 구함"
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
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.9,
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
    "category": "이중 절댓값 부등식",
    "tags": [
      "객관식",
      "일차부등식",
      "절댓값"
    ],
    "content": "부등식 $\\big||x+2|-3\\big|<2$를 만족시키는 정수 $x$는 $n$개이다. 가능한 정수 $x$의 총합을 $m$이라 할 때, $m+n$의 값은? [3.9점]",
    "choices": [
      "$-18$",
      "$-12$",
      "$-9$",
      "$-8$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "$\\big||x+2|-3\\big|<2$에서 $-2<|x+2|-3<2$이므로 $1<|x+2|<5$이다.\n따라서 $-5<x+2<-1$ 또는 $1<x+2<5$이므로 각 변에서 $2$를 빼면\n$$-7<x<-3 \\quad \\text{또는} \\quad -1<x<3$$\n이를 만족시키는 정수 $x$는 $-6, -5, -4, 0, 1, 2$의 $n=6$개이고, 총합은 $m=(-6)+(-5)+(-4)+0+1+2=-12$이다.\n그러므로 $m+n=-12+6=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이중 절댓값 엄격 부등식을 풀어 정수해 개수와 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 두 번 해제와 정수 나열 합산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "닫힌 부등호($\\le$)를 열린 부등호($<$)로 바꾸고 절댓값 중심을 $-2$로 옮겨 음수 합 $m=-12$를 유도했다.",
    "level": "중",
    "primaryMethod": "바깥 절댓값을 먼저 풀어 $1<|x+2|<5$를 얻고, 양쪽 경계가 열린 두 구간 $(-7,-3)$, $(-1,3)$의 정수를 센다.",
    "decisiveStep": "엄격한 부등호($<$)이므로 경계 $-7, -3, -1, 3$이 모두 제외됨을 정확히 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립일차부등식",
      "l4": "이중 절댓값 엄격 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_ABS_INEQ",
      "templateKey": "TPL_H1_DOUBLE_ABS_STRICT_LT",
      "why": "high1.json H1-RPM-161: <=1 닫힌 구간에서 <2 열린 구간으로 바꾸고 중심 음수(-2) 이동"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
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
            "term": "절댓값",
            "src": "stem",
            "quote": "\\big||x+2|-3\\big|<2"
          }
        ],
        "method": [
          {
            "term": "정수해",
            "src": "solution",
            "quote": "정수 $x$는 $-6, -5, -4, 0, 1, 2$",
            "evidenceType": "IMPLIED",
            "justification": "이중 절댓값을 단계적으로 풀어 열린 구간의 정수를 구함"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "solution",
            "quote": "m+n=-12+6=-6"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_기말_고1_유사2/q09-solution.svg",
    "solutionImageAlt": "절댓값을 풀어 얻은 두 열린 구간에서 경계와 내부 정수를 구별한다.",
    "solutionImageCaption": "절댓값을 풀어 얻은 두 열린 구간에서 경계와 내부 정수를 구별한다."
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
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
    "category": "지불 방법의 수와 금액의 수",
    "tags": [
      "객관식",
      "경우의 수",
      "곱의 법칙"
    ],
    "content": "$10$원짜리 동전 $5$개, $50$원짜리 동전 $3$개, $100$원짜리 동전 $2$개가 있다. 이 동전의 일부 또는 전부를 사용하여 지불할 수 있는 방법의 수를 $a$, 지불할 수 있는 금액의 수를 $b$라 할 때, $a-b$의 값은? (단, $0$원을 지불하는 경우는 제외한다.) [3.9점]",
    "choices": [
      "$25$",
      "$27$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "④",
    "solution": "지불 방법의 수 $a$는 각 동전을 $0$개부터 최대 개수까지 선택하는 경우에서 모두 $0$개인 경우를 빼면 되므로 $a=(5+1)(3+1)(2+1)-1=6\\times 4\\times 3-1=71$이다.\n한편 $10$원짜리 $5$개($50$원)로 $50$원짜리를 대체할 수 있고, $50$원짜리 $3$개($150$원)로 $100$원짜리를 대체할 수 있으므로 모든 금액을 $10$원짜리 동전만으로 환산할 수 있다.\n총 금액이 $10\\times 5+50\\times 3+100\\times 2=400$원이므로 $10$원부터 $400$원까지 $10$원 단위의 모든 금액을 만들 수 있어 $b=40$이다.\n따라서 $a-b=71-40=31$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동전 지불 방법의 수와 중복 금액을 통합한 지불 금액의 수의 차를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱의 법칙과 상위 화폐 단위 환산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 지불 금액 수에서 지불 방법 수 $a$와 금액 수 $b$를 모두 구해 $a-b$를 묻도록 목표를 확장했다.",
    "level": "중",
    "primaryMethod": "방법의 수 $a=(5+1)(3+1)(2+1)-1=71$을 구하고, $10$원 $5$개·$50$원 $3$개로 인해 전액 $10$원 단위로 환산되는 금액의 수 $b=40$을 뺀다.",
    "decisiveStep": "$10$원 $5$개=$50$원이므로 $50$원 단위뿐 아니라 $100$원 단위까지 모두 $10$원 단위로 통합됨을 파악한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "지불 방법과 금액의 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_STAIRS",
      "templateKey": "TPL_H1_COIN_WAYS_MINUS_AMOUNTS",
      "why": "high1.json H1-RPM-189: 지불 금액 수만 묻던 원형에서 지불 방법 수와 금액 수의 차로 확장"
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
            "quote": "6\\times 4\\times 3-1=71"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "모든 금액을 $10$원짜리 동전만으로 환산할 수 있다",
            "evidenceType": "IMPLIED",
            "justification": "하위 동전 합이 상위 동전 이상일 때 단일 단위로 환산"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$10$원짜리 동전 $5$개"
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
    "points": 3.9,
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
    "category": "행렬의 성분 정의와 거듭제곱",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "$2\\times 2$ 행렬 $A$의 $(i, j)$ 성분 $a_{ij}$가 $a_{ij}=\\begin{cases} 1 & (i<j)\\\\ 1 & (i=j)\\\\ -1 & (i>j)\\end{cases}$일 때, 행렬 $A^7$의 모든 성분의 합은? [3.9점]",
    "choices": [
      "$8$",
      "$16$",
      "$24$",
      "$32$",
      "$64$"
    ],
    "answer": "②",
    "solution": "주어진 조건에 따라 행렬 $A$를 구하면 $A=\\begin{pmatrix}1&1\\\\ -1&1\\end{pmatrix}$이다.\n거듭제곱을 계산하면 $A^2=\\begin{pmatrix}1&1\\\\ -1&1\\end{pmatrix}\\begin{pmatrix}1&1\\\\ -1&1\\end{pmatrix}=\\begin{pmatrix}0&2\\\\ -2&0\\end{pmatrix}$이고,\n$A^4=\\begin{pmatrix}0&2\\\\ -2&0\\end{pmatrix}\\begin{pmatrix}0&2\\\\ -2&0\\end{pmatrix}=\\begin{pmatrix}-4&0\\\\ 0&-4\\end{pmatrix}=-4E$이다.\n따라서 $A^7=A^4\\cdot A^2\\cdot A=(-4E)\\begin{pmatrix}0&2\\\\ -2&0\\end{pmatrix}\\begin{pmatrix}1&1\\\\ -1&1\\end{pmatrix}=-4\\begin{pmatrix}-2&2\\\\ -2&-2\\end{pmatrix}=\\begin{pmatrix}8&-8\\\\ 8&8\\end{pmatrix}$이다.\n그러므로 $A^7$의 모든 성분의 합은 $8+(-8)+8+8=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 성분 정의로 구한 회전-확대 2x2 행렬의 7제곱 성분 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A^2, A^4=-4E 계산과 거듭제곱 분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상삼각행렬이던 원형을 반대각 부호가 다른 $\\begin{pmatrix}1&1\\\\ -1&1\\end{pmatrix}$로 바꾸어 $A^4=-4E$를 이용하게 했다.",
    "level": "중",
    "primaryMethod": "$A=\\begin{pmatrix}1&1\\\\ -1&1\\end{pmatrix}$에서 $A^2=\\begin{pmatrix}0&2\\\\ -2&0\\end{pmatrix}$, $A^4=-4E$를 구해 $A^7=-4A^3$을 계산한다.",
    "decisiveStep": "$A^4=-4E$의 스칼라배 성질을 발견해 $7$제곱을 $A^4\\cdot A^2\\cdot A$로 빠르게 축소한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬 거듭제곱 A^4=-4E"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_POWER_PERIOD_SUM",
      "templateKey": "TPL_H1_MATRIX_ROTATION_SCALE_POW7",
      "why": "high1.json H1-RPM-202: 상삼각행렬에서 회전-확대 행렬(A^4=-4E)로 행렬 구조를 완전히 교체"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "$2\\times 2$ 행렬 $A$"
          }
        ],
        "method": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "A^4=\\begin{pmatrix}0&2\\\\ -2&0\\end{pmatrix}\\begin{pmatrix}0&2\\\\ -2&0\\end{pmatrix}=\\begin{pmatrix}-4&0\\\\ 0&-4\\end{pmatrix}=-4E",
            "evidenceType": "IMPLIED",
            "justification": "행렬 거듭제곱으로 단위행렬의 실수배를 도출해 차수 축소"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 성분의 합은?"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수 그래프와 부등식",
    "tags": [
      "객관식",
      "이차함수",
      "이차부등식"
    ],
    "content": "아래로 볼록한 이차함수 $y=f(x)$의 그래프가 $x$축과 두 점 $(q, 0)$, $(r, 0)$에서 만나고 직선 $y=2$와 두 점 $(p, 2)$, $(s, 2)$에서 만날 때($p<q<r<s$), <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.2점]<br><div class='note-box'>ㄱ. 부등식 $f(x)-2\\ge 0$의 해는 $x\\le p$ 또는 $x\\ge s$이다.<br>ㄴ. $q-p=r-s$<br>ㄷ. 부등식 $f(2x-1)<0$의 해는 $\\dfrac{q+1}{2}<x<\\dfrac{r+1}{2}$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. $y=f(x)$는 아래로 볼록하므로 직선 $y=2$보다 위쪽에 있거나 만나는 구간은 $x\\le p$ 또는 $x\\ge s$이다. 따라서 $f(x)-2\\ge 0$의 해는 $x\\le p$ 또는 $x\\ge s$이다. (참)\nㄴ. 이차함수의 그래프는 대칭축에 대하여 대칭이므로 $\\dfrac{p+s}{2}=\\dfrac{q+r}{2}$, 즉 $p+s=q+r$에서 $q-p=s-r$이다. 그런데 $p<q<r<s$이므로 $q-p>0$이고 $r-s<0$이어서 $q-p\\ne r-s$이다. (거짓)\nㄷ. $f(x)<0$의 해가 $q<x<r$이므로 $f(2x-1)<0$은 $q<2x-1<r$과 같고, 이를 풀면 $\\dfrac{q+1}{2}<x<\\dfrac{r+1}{2}$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "미지수 교점 p, q, r, s를 갖는 아래로 볼록 포물선과 수평선 y=2 도식은 고정 계수 곡선 엔진 미지원으로 발문에 대소 관계 p<q<r<s와 볼록성을 완결히 명시함",
      "constructionSpec": "x축과 (q,0), (r,0)에서 만나고 수평선 y=2와 (p,2), (s,2)에서 만나는 아래로 볼록한 포물선 y=f(x) 및 수직 점선 p, q, r, s를 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "포물선의 볼록성과 대칭성, 일차식 합성 부등식 변환만으로 판별되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "보기 ㄴ에 부호 반전 함정($q-p=r-s$)을 넣고 ㄷ을 $f(2x-1)<0$으로 바꾸어 합답형 판별을 강화했다.",
    "level": "중",
    "primaryMethod": "아래로 볼록성으로 ㄱ을, 대칭축 식 $q-p=s-r>0$으로 ㄴ의 부호 오류를, $q<2x-1<r$ 변환으로 ㄷ을 판별한다.",
    "decisiveStep": "ㄴ에서 $r-s<0$임을 대소 관계 $p<q<r<s$로 즉시 간파해 거짓임을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차부등식과 이차함수의 관계",
      "l4": "포물선 그래프 진위 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_INEQ_GRAPH_READ",
      "templateKey": "TPL_H1_PARABOLA_PQRS_TF_V2",
      "why": "high1.json H1-RPM-166: 부호 함정(q-p=r-s)과 평행이동·축소 결합(f(2x-1)<0)으로 보기 재구성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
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
            "quote": "이차함수 $y=f(x)$"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "solution",
            "quote": "f(x)-2\\ge 0$의 해는 $x\\le p$ 또는 $x\\ge s$",
            "evidenceType": "IMPLIED",
            "justification": "포물선의 아래로 볼록성과 직선 교점을 이용해 부등식 해를 판독"
          }
        ],
        "given": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "q-p>0$이고 $r-s<0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_기말_고1_유사2/q12-solution.svg",
    "solutionImageAlt": "대표 포물선에서 두 구간 p에서 s, q에서 r은 같은 중심에 대해 좌우로 대칭이다.",
    "solutionImageCaption": "대표 포물선에서 두 구간 p에서 s, q에서 r은 같은 중심에 대해 좌우로 대칭이다."
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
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
    "category": "행렬 연산 성질의 진위 판별",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "두 $2\\times 2$ 행렬 $A, B$에 대하여 <보기>에서 항상 옳은 것만을 있는 대로 고른 것은? (단, $O=\\begin{pmatrix}0&0\\\\ 0&0\\end{pmatrix}$, $I=\\begin{pmatrix}1&0\\\\ 0&1\\end{pmatrix}$이다.) [4.2점]<br><div class='note-box'>ㄱ. $A^2=A$이면 $A=O$ 또는 $A=I$이다.<br>ㄴ. $A+B=I$이면 $AB=BA$이다.<br>ㄷ. $(A+B)^2=A^2+2AB+B^2$이면 $AB=BA$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. $A=\\begin{pmatrix}1&0\\\\ 0&0\\end{pmatrix}$이면 $A^2=A$이지만 $A\\ne O$이고 $A\\ne I$이다. (거짓)\nㄴ. $A+B=I$에서 $B=I-A$이므로 $AB=A(I-A)=A-A^2$이고 $BA=(I-A)A=A-A^2$이다. 따라서 $AB=BA$이다. (참)\nㄷ. $(A+B)^2=A^2+AB+BA+B^2$이므로 주어진 등식에서 $AB+BA=2AB$, 즉 $BA=AB$가 성립한다. (참)\n따라서 항상 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 정사각행렬의 멱등 반례와 교환법칙 성립 조건을 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반례 제시와 분배법칙 전개만으로 판별되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 3개 명제를 멱등행렬 반례(ㄱ), $A+B=I$ 교환성(ㄴ), 완전제곱식 교환성(ㄷ)으로 새로 구성했다.",
    "level": "중",
    "primaryMethod": "ㄱ은 멱등행렬 반례 $\\begin{pmatrix}1&0\\\\ 0&0\\end{pmatrix}$을 들고, ㄴ은 $B=I-A$ 대입으로, ㄷ은 $(A+B)^2$ 전개 소거로 참임을 보인다.",
    "decisiveStep": "ㄱ에서 $A(A-I)=O$이어도 영인자 성질 때문에 $A=O$ 또는 $A=I$가 아님을 반례로 확인한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬 명제 참거짓 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_PROPS_TF_COUNT",
      "templateKey": "TPL_H1_MATRIX_3STATEMENTS_TF_V2",
      "why": "high1.json H1-RPM-203: 멱등행렬 반례와 A+B=I 교환성 증명 명제로 3개 보기 전면 교체"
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
            "quote": "AB=A(I-A)=A-A^2"
          }
        ],
        "method": [
          {
            "term": "상등",
            "src": "solution",
            "quote": "BA=AB$가 성립한다",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식 전개 후 양변 소거로 교환법칙 유도"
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
    "points": 4.2,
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
    "category": "제한 범위에서 항상 성립하는 이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "이차함수"
    ],
    "content": "$1\\le x\\le 4$인 모든 실수 $x$가 부등식 $ax<x^2+4x+4$를 만족시킬 때, 실수 $a$의 값의 범위는? [4.2점]",
    "choices": [
      "$a<6$",
      "$a<\\dfrac{25}{4}$",
      "$6<a<8$",
      "$a<8$",
      "$a<9$"
    ],
    "answer": "④",
    "solution": "$f(x)=x^2+(4-a)x+4=\\left(x-\\dfrac{a-4}{2}\\right)^2+4-\\dfrac{(a-4)^2}{4}$이라 하면 $1\\le x\\le 4$에서 $f(x)$의 최솟값이 $0$보다 커야 한다.\n(i) $\\dfrac{a-4}{2}\\le 1$ ($a\\le 6$)일 때: 최솟값은 $f(1)=1+(4-a)+4=9-a>0 \\implies a<9$이므로 $a\\le 6$ 모두 성립한다.\n(ii) $1<\\dfrac{a-4}{2}<4$ ($6<a<12$)일 때: 최솟값은 꼭짓점의 $y$좌표 $4-\\dfrac{(a-4)^2}{4}>0 \\implies (a-4)^2<16 \\implies 0<a<8$이므로 $6<a<8$이다.\n(iii) $\\dfrac{a-4}{2}\\ge 4$ ($a\\ge 12$)일 때: 최솟값은 $f(4)=16+4(4-a)+4=36-4a>0 \\implies a<9$이므로 모순이다.\n(i)~(iii)을 합치면 구하는 범위는 $a<8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 [1, 4]에서 이차함수가 항상 양수일 매개변수 a의 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 위치에 따른 3구간 최솟값 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 방향을 반전하고 $1\\le x\\le 4$에서 $f(x)>0$이 되도록 축 위치 $3$분류 풀이를 유도했다.",
    "level": "중",
    "primaryMethod": "$f(x)=x^2+(4-a)x+4$의 대칭축 $\\dfrac{a-4}{2}$가 $[1, 4]$의 왼쪽·내부·오른쪽에 있을 때로 나누어 최솟값$>0$을 푼다.",
    "decisiveStep": "축이 구간 내부($6<a<12$)에 있을 때 꼭짓점 최솟값 조건으로 상한 $a<8$이 나옴을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "이차부등식",
      "l4": "제한 범위 항상 성립 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_MOVING_AXIS_MIN",
      "templateKey": "TPL_H1_QUAD_INTERVAL_1_4_ALWAYS_POS",
      "why": "high1.json H1-RPM-133: 부등호 방향 반전(ax < x^2+4x+4) 및 구간 내 꼭짓점 최솟값 조건 판별"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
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
            "src": "solution",
            "quote": "f(x)=x^2+(4-a)x+4"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "\\dfrac{a-4}{2}\\le 1",
            "evidenceType": "IMPLIED",
            "justification": "대칭축과 구간 [1, 4]의 위치 관계로 3분할"
          }
        ],
        "given": [
          {
            "term": "최솟값",
            "src": "solution",
            "quote": "f(x)$의 최솟값이 $0$보다 커야 한다"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "\\left(x-\\dfrac{a-4}{2}\\right)^2+4-\\dfrac{(a-4)^2}{4}"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_기말_고1_유사2/q14-solution.svg",
    "solutionImageAlt": "a가 8이면 x=2에서 접해 엄격부등식이 성립하지 않는다.",
    "solutionImageCaption": "a가 8이면 x=2에서 접해 엄격부등식이 성립하지 않는다."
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-INEQUALITY",
    "conceptClusterKey": "H22-C-06-INEQUALITY",
    "category": "미지계수 연립일차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "부호"
    ],
    "content": "연립부등식 $\\begin{cases} ax-b\\le 0\\\\ cx+d>0\\end{cases}$에서 첫째 부등식의 해는 $x\\le 2$이고 둘째 부등식의 해는 $x<-1$이다. 이때 연립부등식 $\\begin{cases} bx-a\\le 0\\\\ dx-c>0\\end{cases}$의 해는? (단, $a, b, c, d$는 상수이다.) [4.5점]",
    "choices": [
      "$x\\le \\dfrac{1}{2}$",
      "$\\dfrac{1}{2}\\le x<1$",
      "$x<1$",
      "$x\\ge \\dfrac{1}{2}$",
      "해가 없다."
    ],
    "answer": "①",
    "solution": "$ax\\le b$의 해가 $x\\le 2$이므로 $a>0$이고 $\\dfrac{b}{a}=2$, 즉 $b=2a>0$이다.\n$cx>-d$의 해가 $x<-1$이므로 $c<0$이고 $-\\dfrac{d}{c}=-1$, 즉 $d=c<0$이다.\n이를 새 연립부등식에 대입하면\n(i) $bx-a\\le 0 \\implies 2ax-a\\le 0$: $a>0$이므로 $2x-1\\le 0 \\implies x\\le \\dfrac{1}{2}$이다.\n(ii) $dx-c>0 \\implies cx-c>0$: $c<0$이므로 양변을 $c$로 나누면 $x-1<0 \\implies x<1$이다.\n따라서 두 부등식의 공통 해는 $x\\le \\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "수직선 위 두 부등식의 해 도식은 텍스트로도 해 구간 x<=2, x<-1을 명확히 제시 가능하므로 발문에 해를 완결히 명시함",
      "constructionSpec": "수직선 위에 2 이하(채운 점, 왼쪽 화살표)와 -1 미만(빈 점, 왼쪽 화살표)의 공통 범위를 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 해로부터 계수 부호와 비를 결정해 새 연립부등식을 푸는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 $a, b$와 $c, d$로 맞바꾼 새 연립부등식을 구성해 해가 공집합이 아닌 $x\\le \\frac{1}{2}$이 되도록 전환했다.",
    "level": "중",
    "primaryMethod": "해의 부등호 방향으로부터 $a>0, c<0$과 $b=2a, d=c$를 구한 뒤 새 연립부등식에 대입해 부호에 맞게 나눈다.",
    "decisiveStep": "$c<0$이므로 $cx-c>0$을 $c$로 나눌 때 부등호 방향이 바뀌어 $x<1$이 됨을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립일차부등식",
      "l4": "계수 부호와 비율 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_LINEAR_INEQ_COUNT",
      "templateKey": "TPL_H1_COEFF_SIGN_SWAP_INEQ",
      "why": "high1.json H1-RPM-157: 해가 공집합이 되던 원형에서 계수 자리 교체(bx-a, dx-c) 후 실제 구간 해가 나오도록 변경"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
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
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases} ax-b\\le 0\\\\ cx+d>0\\end{cases}$"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "c<0$이므로 양변을 $c$로 나누면",
            "evidenceType": "IMPLIED",
            "justification": "부등호 방향 변화로부터 계수의 음수 부호를 결정"
          }
        ],
        "given": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "새 연립부등식에 대입하면"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_기말_고1_유사2/q15-solution.svg",
    "solutionImageAlt": "1보다 작은 범위가 2분의 1 이하를 모두 포함하므로 공통해는 2분의 1 이하이다.",
    "solutionImageCaption": "1보다 작은 범위가 2분의 1 이하를 모두 포함하므로 공통해는 2분의 1 이하이다."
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "두 이차함수의 그래프와 부등식",
    "tags": [
      "객관식",
      "이차함수",
      "이차부등식"
    ],
    "content": "아래로 볼록한 이차함수 $y=f(x)$의 그래프는 $x$축과 두 점 $(a, 0)$, $(c, 0)$에서 만나고, 위로 볼록한 이차함수 $y=g(x)$의 그래프는 $x$축과 두 점 $(b, 0)$, $(d, 0)$에서 만난다($a<b<c<d$). 두 그래프가 $x$좌표가 각각 $p, q$ ($a<p<b<c<q<d$)인 두 점에서 만나고 $p<x<q$에서 $g(x)>f(x)$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.5점]<br><div class='note-box'>ㄱ. $f(x)-g(x)>0$의 해는 $x<p$ 또는 $x>q$이다.<br>ㄴ. $f(x)g(x)>0$의 해는 $a<x<b$ 또는 $c<x<d$이다.<br>ㄷ. $x<a$일 때 $f(x)g(x)<0$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $p<x<q$에서 $g(x)>f(x)$이고 $x=p, q$에서 만나므로 $f(x)>g(x)$ 즉 $f(x)-g(x)>0$의 해는 $x<p$ 또는 $x>q$이다. (참)\nㄴ. $f(x)$는 $x<a$ 또는 $x>c$에서 양수, $a<x<c$에서 음수이고, $g(x)$는 $b<x<d$에서 양수, $x<b$ 또는 $x>d$에서 음수이다. 따라서 두 함숫값의 부호가 같은 구간($f(x)g(x)>0$)은 둘 다 음수인 $a<x<b$와 둘 다 양수인 $c<x<d$이다. (참)\nㄷ. $x<a$일 때 $f(x)>0$이고 $g(x)<0$이므로 $f(x)g(x)<0$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "x절편이 각각 (a,c), (b,d)이고 교점이 (p,q)인 두 포물선 도식은 고정 계수 곡선 엔진 미지원으로 발문에 교점과 절편 순서를 완결히 명시함",
      "constructionSpec": "아래로 볼록 포물선 y=f(x)(x절편 a, c)와 위로 볼록 포물선 y=g(x)(x절편 b, d)가 교점 x좌표 p, q에서 만나는 개형을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 f(x), g(x)의 부호 판별과 교점 대소 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선의 $x$절편이 엇갈리는($a<b<c<d$) 구조에서 $f(x)g(x)>0$의 두 구간을 판별하도록 보기를 재설계했다.",
    "level": "중",
    "primaryMethod": "두 포물선의 볼록성과 $x$절편으로부터 각 구간별 $f(x), g(x)$의 부호를 표로 정리해 ㄱ, ㄴ, ㄷ의 참거짓을 판별한다.",
    "decisiveStep": "$a<x<b$에서는 둘 다 음수, $c<x<d$에서는 둘 다 양수이므로 곱이 양수임을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "이차부등식",
      "l4": "두 이차함수 곱 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_INEQ_GRAPH_READ",
      "templateKey": "TPL_H1_TWO_PARABOLA_PROD_SIGN_TF",
      "why": "high1.json H1-RPM-166: x절편 배치를 a<b<c<d로 엇갈리게 구성해 곱 부등식 구간 판별 유도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "두 함숫값의 부호가 같은 구간",
            "evidenceType": "IMPLIED",
            "justification": "구간별 f(x)와 g(x)의 부호 조합으로 곱의 부호 판정"
          }
        ],
        "given": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 점에서 만나고"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_기말_고1_유사2/q16-solution.svg",
    "solutionImageAlt": "두 포물선의 교점과 서로 다른 x절편을 비교하여 위아래 관계 및 각 함수 부호를 구별한다.",
    "solutionImageCaption": "두 포물선의 교점과 서로 다른 x절편을 비교하여 위아래 관계 및 각 함수 부호를 구별한다."
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "category": "행렬의 실생활 응용",
    "tags": [
      "객관식",
      "행렬",
      "실수배"
    ],
    "content": "2024년 $P$지역에서 생산한 사과와 배의 개당 생산 비용은 각각 $3000$원, $4000$원이고 이익금은 각각 $500$원, $1000$원이다. $Q$지역에서 생산한 사과와 배의 개당 생산 비용은 각각 $2500$원, $3500$원이고 이익금은 각각 $500$원, $700$원이다. 2025년에는 두 지역 모두 두 과일의 개당 생산 비용과 판매 가격이 각각 $10\\%$씩 인상될 때, 두 지역 $P, Q$의 2025년 개당 이익금을 행렬 $\\begin{pmatrix}P\\text{사과}&P\\text{배}\\\\ Q\\text{사과}&Q\\text{배}\\end{pmatrix}$로 나타낸 것은? (단, 판매 가격은 생산 비용과 이익금의 합이다.) [4.5점]",
    "choices": [
      "$\\begin{pmatrix}250&700\\\\ 300&420\\end{pmatrix}$",
      "$\\begin{pmatrix}500&1000\\\\ 500&700\\end{pmatrix}$",
      "$\\begin{pmatrix}550&1000\\\\ 550&700\\end{pmatrix}$",
      "$\\begin{pmatrix}600&1200\\\\ 600&840\\end{pmatrix}$",
      "$\\begin{pmatrix}550&1100\\\\ 550&770\\end{pmatrix}$"
    ],
    "answer": "⑤",
    "solution": "2024년 생산 비용 행렬 $C=\\begin{pmatrix}3000&4000\\\\ 2500&3500\\end{pmatrix}$, 이익금 행렬 $M=\\begin{pmatrix}500&1000\\\\ 500&700\\end{pmatrix}$이라 하면 판매 가격 행렬은 $S=C+M$이다.\n2025년에 생산 비용과 판매 가격이 각각 $10\\%$씩 인상되므로 새로운 생산 비용은 $1.1C$, 새로운 판매 가격은 $1.1S=1.1(C+M)$이다.\n따라서 2025년 이익금 행렬은 $1.1S-1.1C=1.1M=1.1\\begin{pmatrix}500&1000\\\\ 500&700\\end{pmatrix}=\\begin{pmatrix}550&1100\\\\ 550&770\\end{pmatrix}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "생산비용과 판매가격의 동률 인상 조건을 행렬의 실수배와 뺄셈으로 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 실수배 분배법칙 1.1(C+M)-1.1C=1.1M만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판매 가격을 동결하던 원형에서 판매 가격도 $10\\%$ 인상되도록 바꾸어 행렬의 실수배 성질을 활용하게 했다.",
    "level": "중",
    "primaryMethod": "생산 비용과 판매 가격을 행렬 $C, S=C+M$으로 두고 $1.1S-1.1C=1.1M$을 이용해 이익금 행렬에 $1.1$을 실수배한다.",
    "decisiveStep": "판매 가격과 생산 비용이 모두 $10\\%$ 인상되면 이익금 행렬도 그대로 $1.1$배가 됨을 이용한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 실수배",
      "l4": "행렬 실생활 이익금 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_EQUALITY",
      "templateKey": "TPL_H1_MATRIX_PROFIT_10PCT_UP",
      "why": "high1.json H1-RPM-199: 판매가격 동결에서 판매가격도 10% 인상으로 조건을 바꾸어 1.1M 실수배 유도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "이익금을 행렬"
          }
        ],
        "method": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "1.1\begin{pmatrix}500&1000\\ 500&700\\end{pmatrix}=\begin{pmatrix}550&1100\\ 550&770\\end{pmatrix}",
            "evidenceType": "IMPLIED",
            "justification": "행렬 실수배 1.1을 각 성분에 곱함"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "이익금의 합이다"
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
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "실수해 조건과 이차함수 최대최소",
    "tags": [
      "단답형",
      "연립방정식",
      "이차함수"
    ],
    "content": "<strong>단답형 1. [5점]</strong><br>$x, y$에 대한 연립방정식 $\\begin{cases} x+y=2a\\\\ x^2+y^2=4a+16\\end{cases}$의 해 중에서 $x$와 $y$의 값이 모두 실수인 해가 존재할 때, $p\\le a^2-4a+5\\le q$가 성립한다. $q-p$의 최솟값을 구하시오. (단, $a$는 실수이다.) [5점]",
    "choices": [],
    "answer": "$16$",
    "solution": "$2xy=(x+y)^2-(x^2+y^2)=4a^2-(4a+16)$이므로 $xy=2a^2-2a-8$이다.\n$x, y$는 $t$에 대한 이차방정식 $t^2-2at+(2a^2-2a-8)=0$의 두 근이므로 실수 $x, y$가 존재하려면 판별식 $\\dfrac{D}{4}=a^2-(2a^2-2a-8)=-a^2+2a+8\\ge 0$이어야 한다.\n$a^2-2a-8=(a-4)(a+2)\\le 0$이므로 $-2\\le a\\le 4$이다.\n$f(a)=a^2-4a+5=(a-2)^2+1$이라 하면 $-2\\le a\\le 4$에서 대칭축 $a=2$가 구간에 포함되므로 최솟값은 $f(2)=1$, 최댓값은 $f(-2)=(-2-2)^2+1=17$이다.\n따라서 $1\\le a^2-4a+5\\le 17$이므로 $q-p$의 최솟값은 $17-1=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식의 실근 존재 조건으로 매개변수 범위를 구한 뒤 제한 범위 이차식의 최대최소 차를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 D>=0과 제한 구간 이차함수 최대최소만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립방정식과 목표 이차식의 부호를 모두 바꾸어 대칭축 $a=2$가 포함된 구간에서의 치역 폭을 구하게 했다.",
    "level": "상",
    "primaryMethod": "$xy=2a^2-2a-8$을 구해 이차방정식의 판별식 $D\\ge 0$에서 $-2\\le a\\le 4$를 얻고, $f(a)=(a-2)^2+1$의 최댓값과 최솟값 차를 구한다.",
    "decisiveStep": "$-2\\le a\\le 4$에서 $(a-2)^2+1$의 최댓값 $17$($a=-2$)과 최솟값 $1$($a=2$)을 정확히 구해 $17-1=16$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "실수해 조건과 이차함수 치역"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYM_SYSTEM_UNIQUE_SOL",
      "templateKey": "TPL_H1_REAL_SYM_PARAM_RANGE_QUAD",
      "why": "high1.json H1-RPM-150: 부호 변경으로 -2<=a<=4 도출 및 (a-2)^2+1 치역 길이 16 계산"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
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
            "term": "최솟값",
            "src": "stem",
            "quote": "$q-p$의 최솟값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=a^2-(2a^2-2a-8)=-a^2+2a+8\\ge 0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(a-2)^2+1"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "모두 실수인 해가 존재할 때"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_기말_고1_유사2/q18-solution.svg",
    "solutionImageAlt": "주어진 매개변수 구간에서 가장 낮은 값은 꼭짓점, 가장 높은 값은 왼쪽 끝점에서 얻는다.",
    "solutionImageCaption": "주어진 매개변수 구간에서 가장 낮은 값은 꼭짓점, 가장 높은 값은 왼쪽 끝점에서 얻는다."
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "자릿수의 합 조건과 순열",
    "tags": [
      "단답형",
      "경우의 수",
      "순열"
    ],
    "content": "<strong>단답형 2. [5점]</strong><br>$0$부터 $9$까지의 정수가 각각 하나씩 적힌 $10$장의 카드 중에서 서로 다른 $3$장의 카드를 택하여 세 자리 자연수를 만들려고 한다. 각 자리의 수의 합이 $9$가 되는 세 자리 자연수의 개수를 구하시오. [5점]",
    "choices": [],
    "answer": "$34$",
    "solution": "고른 세 수를 $0\\le a<b<c\\le9$라 하면 $a+b+c=9$이다.\n① $a=0$을 포함하는 경우\n$b+c=9$이므로 세 수의 묶음은 $(0,1,8)$, $(0,2,7)$, $(0,3,6)$, $(0,4,5)$의 $4$가지이다.\n각 묶음에서 백의 자리에는 $0$이 아닌 두 수 중 하나를 놓는다.\n나머지 두 수를 배열하는 방법은 $2$가지이므로 한 묶음당 $2\\times2=4$개이다.\n이 경우의 수는 $4\\times4=16$개이다.\n② $a\\ge1$인 경우\n$a=1$이면 $b+c=8$이므로 $(1,2,6)$, $(1,3,5)$의 $2$가지이다.\n$a=2$이면 $b+c=7$이므로 $(2,3,4)$의 $1$가지이다.\n$a\\ge3$이면 최소 합이 $3+4+5=12>9$이므로 불가능하다.\n$0$이 없는 세 묶음은 각각 $3!=6$개의 세 자리 자연수를 만든다.\n이 경우의 수는 $3\\times6=18$개이다.\n따라서 구하는 개수는 $16+18=34$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "0~9 중 서로 다른 3개 숫자의 합이 9인 세 자리 자연수 개수를 0 포함 여부로 나누어 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합이 9인 3원소 부분집합 나열과 0 포함/미포함 순열 합산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자릿수 합을 만족하는 묶음을 빠짐없이 나열하고 맨 앞의 0을 제외하는 두 경우를 연결한다.",
    "level": "상",
    "primaryMethod": "세 수의 합이 9인 묶음을 0 포함 여부로 나누고 각 묶음을 배열한다.",
    "decisiveStep": "0이 든 네 묶음은 4개씩, 0이 없는 세 묶음은 6개씩 세어 34를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "합이 9인 세 자리 자연수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "H1-RPM-189 DIRECT_ACTIVE와 실제 풀이의 결정 단계 일치"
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
            "term": "자연수",
            "src": "stem",
            "quote": "세 자리 자연수의 개수를 구하시오."
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$a=0$을 포함하는 경우",
            "evidenceType": "IMPLIED",
            "justification": "0 포함 여부에 따라 세 자리 자연수 배열 수 구분"
          }
        ],
        "given": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "2\\times2=4"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "16+18=34"
          }
        ]
      }
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-189",
    "rpmPrimaryPath": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "특정 조건 배열"
    },
    "subUnit": "순열",
    "legacyLevelCompatibility": "BORDERLINE_ACCEPTABLE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 세제곱과 항등식",
    "tags": [
      "단답형",
      "행렬",
      "행렬곱"
    ],
    "content": "<strong>단답형 3. [5점]</strong><br>$2\\times 2$ 행렬 $A=\\begin{pmatrix}x&-2\\\\ 0&-1\\end{pmatrix}$에 대하여 $A^3$의 모든 성분의 합이 $1$이 되게 하는 실수 $x$의 값을 $a$, 등식 $A^3=7A+6I$가 성립하게 하는 양수 $x$의 값을 $b$라 할 때, $a+b$의 값을 구하시오. (단, $I=\\begin{pmatrix}1&0\\\\ 0&1\\end{pmatrix}$이다.) [5점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$A^2=\\begin{pmatrix}x&-2\\\\ 0&-1\\end{pmatrix}\\begin{pmatrix}x&-2\\\\ 0&-1\\end{pmatrix}=\\begin{pmatrix}x^2&-2x+2\\\\ 0&1\\end{pmatrix}$이고,\n$A^3=\\begin{pmatrix}x^2&-2x+2\\\\ 0&1\\end{pmatrix}\\begin{pmatrix}x&-2\\\\ 0&-1\\end{pmatrix}=\\begin{pmatrix}x^3&-2x^2+2x-2\\\\ 0&-1\\end{pmatrix}$이다.\n(i) $A^3$의 모든 성분의 합이 $1$이므로 $x^3-2x^2+2x-3=1 \\implies x^3-2x^2+2x-4=0$이다.\n인수분해하면 $(x-2)(x^2+2)=0$이고 $x^2+2>0$이므로 유일한 실수 $a=2$이다.\n(ii) $A^3=7A+6I$에 대입하면 $\\begin{pmatrix}x^3&-2x^2+2x-2\\\\ 0&-1\\end{pmatrix}=\\begin{pmatrix}7x+6&-14\\\\ 0&-1\\end{pmatrix}$이다.\n$(1, 2)$ 성분을 비교하면 $-2x^2+2x-2=-14 \\implies x^2-x-6=(x-3)(x+2)=0$이다. $x>0$이므로 $b=3$이고, 이때 $(1, 1)$ 성분도 $3^3=27=7(3)+6$으로 성립한다.\n따라서 $a+b=2+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상삼각행렬의 세제곱 성분 합 방정식과 행렬 다항식 상등 조건을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 세제곱 계산과 인수분해·성분 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "성분 합 방정식에서 허근 인수를 갖는 삼차방정식 $(x-2)(x^2+2)=0$이 나오도록 행렬을 새로 설계했다.",
    "level": "상",
    "primaryMethod": "$A^3$을 직접 구해 성분 합 $=1$ 방정식 $(x-2)(x^2+2)=0$에서 $a=2$를 구하고, $A^3=7A+6I$ 성분 비교에서 양수 $b=3$을 찾는다.",
    "decisiveStep": "$(1, 2)$ 성분 비교에서 얻은 $x=3, -2$가 $(1, 1)$ 성분 $x^3=7x+6$도 만족함을 확인한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬 세제곱 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_VECTOR_CHAIN",
      "templateKey": "TPL_H1_UPPER_TRI_CUBE_EQ_AB",
      "why": "high1.json H1-RPM-202: 행렬 성분을 (x,-2; 0,-1)로 바꾸고 정수해 a=2, b=3 도출"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "A^3=\begin{pmatrix}x^2&-2x+2\\ 0&1\\end{pmatrix}\begin{pmatrix}x&-2\\ 0&-1\\end{pmatrix}"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-2)(x^2+2)=0",
            "evidenceType": "IMPLIED",
            "justification": "고차방정식 인수분해로 유일 실근 a=2 결정"
          }
        ],
        "given": [
          {
            "term": "상등",
            "src": "solution",
            "quote": "$(1, 2)$ 성분을 비교하면"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 성분의 합이 $1$"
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "허근과 켤레복소수 식의 값",
    "tags": [
      "서술형",
      "복소수",
      "삼차방정식"
    ],
    "content": "<strong>서술형 1. [6점]</strong><br>허수 $x$가 방정식 $x+\\dfrac{4}{x}=2$를 만족시킬 때, 다음 물음에 답하시오.<br>(1) $x^3$의 값이 되는 실수를 구하는 풀이과정과 답을 서술하시오.<br>(2) $\\dfrac{x^2}{x-2}+x\\bar{x}-(x+\\bar{x})$의 값을 구하는 풀이과정과 답을 서술하시오. (단, $\\bar{x}$는 $x$의 켤레복소수이다.)",
    "choices": [],
    "answer": "(1) $-8$, (2) $4$",
    "solution": "(1) $x+\\dfrac{4}{x}=2$의 양변에 $x$를 곱해 정리하면 $x^2-2x+4=0$이다.\n양변에 $x+2$를 곱하면 $(x+2)(x^2-2x+4)=x^3+8=0$이므로 $x^3=-8$이다.\n(2) $x^2-2x+4=0$에서 $x-2=-\\dfrac{4}{x}$이므로 $\\dfrac{x^2}{x-2}=\\dfrac{x^2}{-4/x}=-\\dfrac{x^3}{4}=-\\dfrac{-8}{4}=2$이다.\n한편 $x$와 $\\bar{x}$는 실계수 이차방정식 $t^2-2t+4=0$의 두 근이므로 근과 계수의 관계에 의하여 $x+\\bar{x}=2$, $x\\bar{x}=4$이다.\n따라서 $\\dfrac{x^2}{x-2}+x\\bar{x}-(x+\\bar{x})=2+4-2=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x+4/x=2를 만족하는 허근의 세제곱과 켤레근 대칭식의 값을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 변형과 x^3=-8, 근과 계수의 관계 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 $x+\frac{1}{x}=1$을 $x+\frac{4}{x}=2$로 바꾸어 $x^3=-8$과 $x\bar{x}=4$를 결합하도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "(1) $x^2-2x+4=0$에서 $x^3=-8$을 구하고, (2) $x-2=-\\dfrac{4}{x}$로 첫 항을 $2$로 줄인 뒤 $x+\bar{x}=2, x\bar{x}=4$를 대입한다.",
    "decisiveStep": "$x-2=-\\dfrac{4}{x}$를 대입해 $\\dfrac{x^2}{x-2}=-\\dfrac{x^3}{4}=2$로 간단히 만든다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "분수방정식 허근과 켤레근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_X_PLUS_4_OVER_X_EQ_2",
      "why": "high1.json H1-RPM-142: x+4/x=2 (x^3=-8)로 주기·크기를 변경하고 대칭식 조합 구성"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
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
            "term": "대입",
            "src": "solution",
            "quote": "x-2=-\\dfrac{4}{x}$이므로"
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
            "term": "이차방정식",
            "src": "solution",
            "quote": "실계수 이차방정식 $t^2-2t+4=0$"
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
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "연립부등식의 정수해와 매개변수",
    "tags": [
      "서술형",
      "연립부등식",
      "절댓값"
    ],
    "content": "<strong>서술형 2. [7점]</strong><br>연립부등식 $\\begin{cases} x^2-3x-4\\le 0 & \\cdots\\\\ (a)\\\\ |x-3|<k & \\cdots\\\\ (b)\\end{cases}$에 대하여 다음 물음에 답하시오.<br>(1) 부등식 $(a)$의 해를 구하는 풀이과정과 답을 서술하시오.<br>(2) 부등식 $(b)$의 해를 구하는 풀이과정과 답을 서술하시오.<br>(3) 연립부등식을 만족시키는 정수 $x$의 개수가 $4$가 되도록 하는 실수 $k$의 값의 범위를 구하는 풀이과정과 답을 서술하시오.",
    "choices": [],
    "answer": "(1) $-1\\le x\\le 4$, (2) $k>0$일 때 $3-k<x<3+k$, $k\\le 0$일 때 해가 없다, (3) $2<k\\le 3$",
    "solution": "(1) $x^2-3x-4=(x-4)(x+1)\\le 0$이므로 해는 $-1\\le x\\le 4$이다.\n(2) 절댓값은 항상 $0$ 이상이므로 $k\\le 0$일 때 $|x-3|<k$는 해가 없다. $k>0$일 때 $-k<x-3<k$이므로 $3-k<x<3+k$이다.\n(3) 연립부등식의 해가 존재해야 하므로 $k>0$이다. $x=3$을 중심으로 양쪽으로 퍼지는 구간 $(3-k, 3+k)$와 $[-1, 4]$의 교집합에 속하는 정수의 개수를 $k$에 따라 조사한다.\n- $0<k\\le 1$이면 정수해는 $3$뿐($1$개)이다.\n- $1<k\\le 2$이면 $3+k>4$이므로 오른쪽은 $4$까지 포함되고 왼쪽은 $2$만 포함되어 정수해는 $2, 3, 4$($3$개)이다.\n- $2<k\\le 3$이면 $0\\le 3-k<1$이므로 정수해는 $1, 2, 3, 4$($4$개)이다.\n- $k>3$이면 $3-k<0$이므로 $0$ 이상으로 정수해가 $5$개 이상이 된다.\n따라서 정수 $x$의 개수가 $4$가 되도록 하는 실수 $k$의 범위는 $2<k\\le 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식과 절댓값 부등식의 교집합에 속한 정수 개수가 4개가 될 매개변수 범위를 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k<=0 예외 확인과 비대칭 경계 막힘에 따른 정수해 개수 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 중심을 $x=3$으로 이동해 상한 $4$에 막히게 함으로써 홀수 개가 아닌 $4$개의 정수해 조건을 풀게 했다.",
    "level": "중",
    "primaryMethod": "(1) $[-1, 4]$, (2) $k>0$과 $k\\le 0$ 분류, (3) 중심 $3$에서 오른쪽이 $4$로 막히는 비대칭을 이용해 정수 $1, 2, 3, 4$가 들어가는 $2<k\\le 3$을 구한다.",
    "decisiveStep": "중심이 $3$이고 상한이 $4$로 막혀 있어 $1<k$부터는 왼쪽으로만 정수해가 늘어나 짝수 개($4$개)가 가능함을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립이차부등식",
      "l4": "비대칭 경계 정수해 4개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_INEQ_NO_SOL",
      "templateKey": "TPL_H1_QUAD_ABS_ASYM_4INTS",
      "why": "high1.json H1-RPM-173: 대칭 중심을 한쪽으로 치우치게(x=3) 설계해 짝수 개(4개) 정수해 유도"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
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
            "term": "절댓값",
            "src": "stem",
            "quote": "|x-3|<k"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "k\\le 0$일 때",
            "evidenceType": "IMPLIED",
            "justification": "매개변수 k의 부호와 정수해 개수별 구간 분류"
          }
        ],
        "given": [
          {
            "term": "정수해",
            "src": "solution",
            "quote": "정수해는 $1, 2, 3, 4$"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "2<k\\le 3"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_순천고_1학기_기말_고1_유사2/q22-solution.svg",
    "solutionImageAlt": "경계 k=2에서는 1이 제외되고, k=3에서는 0이 제외된 채 1부터 4까지 남는다.",
    "solutionImageCaption": "경계 k=2에서는 1이 제외되고, k=3에서는 0이 제외된 채 1부터 4까지 남는다."
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "영역 색칠 경우의 수",
    "tags": [
      "서술형",
      "경우의 수",
      "색칠하기"
    ],
    "content": "<strong>서술형 3. [7점]</strong><br>$6$개의 영역 $A, B, C, D, E, F$로 이루어진 도형이 있다. 영역 $A$와 $F$는 서로 인접하지 않지만 각각 $B, C, D, E$ 모두와 인접하고, 네 영역 $B, C, D, E$는 시계 방향으로 고리 모양을 이루며 인접한다($B$-$C$, $C$-$D$, $D$-$E$, $E$-$B$가 인접). 서로 다른 $4$가지 색을 사용하여 같은 색을 중복하여 칠할 수 있으나 이웃하는 영역은 서로 다른 색을 칠할 때, 칠하는 방법의 수를 구하는 풀이과정과 답을 서술하시오. (네 가지 색을 모두 사용할 필요는 없다.) [7점]",
    "choices": [],
    "answer": "$96$",
    "solution": "먼저 영역 $A$를 칠하는 방법은 $4$가지이다. 영역 $A$와 $F$는 인접하지 않으므로 두 영역의 색이 같은 경우와 다른 경우로 나눈다.\n(i) $A$와 $F$의 색이 같은 경우($1$가지): $B, C, D, E$는 모두 $A$와 인접하므로 $A$의 색을 제외한 나머지 $3$가지 색으로 $4$-고리($B$-$C$-$D$-$E$)를 칠해야 한다.\n- $B$와 $D$의 색이 같은 경우: $B$($3$가지), $D$($1$가지), $C$($2$가지), $E$($2$가지)이므로 $3\\times 1\\times 2\\times 2=12$가지\n- $B$와 $D$의 색이 다른 경우: $B$($3$가지), $D$($2$가지), $C$($1$가지), $E$($1$가지)이므로 $3\\times 2\\times 1\\times 1=6$가지\n따라서 (i)의 경우는 $4\\times 1\\times(12+6)=72$가지이다.\n(ii) $A$와 $F$의 색이 다른 경우($3$가지): $B, C, D, E$는 $A, F$의 두 색을 모두 피해야 하므로 남은 $2$가지 색으로 $4$-고리를 칠해야 한다. $B$와 $D$가 다르면 $C, E$를 칠할 색이 없으므로 반드시 $B$와 $D$가 같고 $C$와 $E$가 같아야 한다. 따라서 $2\\times 1=2$가지뿐이다.\n그러므로 (ii)의 경우는 $4\\times 3\\times 2=24$가지이다.\n따라서 구하는 칠하는 방법의 수는 $72+24=96$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "양 끝 영역 A, F가 중앙 4개 고리 영역 B, C, D, E 모두와 인접한 6영역 도식은 지도 그래프 전용 도형 엔진 미지원으로 발문에 인접 관계를 완결히 명시함",
      "constructionSpec": "상단 영역 A, 하단 영역 F, 그 사이에 가로로 4개의 인접 영역 B, C, D, E가 고리형으로 배치되어 A·F와 각각 접하는 도식을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A, F 동색·이색 분류와 4-사이클 색칠 경우의 수 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사용 가능한 색을 $5$가지에서 $4$가지로 줄여 $A\ne F$인 경우 남은 $2$색으로 교대 칠하는 경계 상황을 유도했다.",
    "level": "최상",
    "primaryMethod": "$A$와 $F$의 색이 같은 경우($3$색으로 $4$-고리 칠하기)와 다른 경우($2$색으로 $4$-고리 칠하기)로 배반 분할해 계산한다.",
    "decisiveStep": "색이 $4$가지뿐이므로 $A\ne F$일 때 $4$-고리에 남은 색이 $2$가지만 있어 대각선 영역이 반드시 같아야 함($2$가지)을 파악한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "4색 6영역 색칠하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COLORING_CYCLE4",
      "templateKey": "TPL_H1_AF_RING4_4COLORS",
      "why": "high1.json H1-RPM-191: 5색에서 4색으로 축소해 A!=F일 때 2색 교대 색칠이 되도록 구조 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "두 영역의 색이 같은 경우와 다른 경우로 나눈다",
            "evidenceType": "IMPLIED",
            "justification": "비인접 양끝 영역 A, F의 동색 여부로 2분할"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "4\times 1\times(12+6)=72"
          }
        ],
        "given": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "72+24=96"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "서로 다른 $4$가지 색"
          }
        ]
      }
    },
    "hold": "",
    "image": "assets/images/25_순천고_1학기_기말_고1_유사2/q23-problem.svg",
    "imageAlt": "영역은 글자 점으로 표시한다. 선으로 직접 연결된 두 글자는 서로 인접한 영역이다."
  }
];
