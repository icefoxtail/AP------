window.examTitle = "25_금당고_1학기_기말_고1_유사2";
window.examDisplayTitle = "25_금당고_1학기_기말_고1_유사2";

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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "행렬의 성분",
    "tags": [
      "객관식",
      "행렬",
      "행렬의 성분"
    ],
    "content": "$2\\times 3$ 행렬 $A$의 $(i, j)$ 성분 $a_{ij}$가 $a_{ij}=3i-2j$일 때, $(1, 3)$ 성분과 $(2, 1)$ 성분의 합을 $p$, 행렬 $A$의 모든 성분의 합을 $q$라 하자. 이때 $p+q$의 값은? [3.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$A$는 $2\\times 3$ 행렬이므로 $i\\in\\{1, 2\\}$, $j\\in\\{1, 2, 3\\}$이다.\n각 성분을 구하면 $a_{11}=3-2=1$, $a_{12}=3-4=-1$, $a_{13}=3-6=-3$, $a_{21}=6-2=4$, $a_{22}=6-4=2$, $a_{23}=6-6=0$이다.\n따라서 $p=a_{13}+a_{21}=-3+4=1$이고, $q=1+(-1)+(-3)+4+2+0=3$이다.\n그러므로 $p+q=1+3=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2x3 행렬의 성분 식을 대입해 부분합과 전체합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분 대입과 덧셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $2\\times 2$ 성분 합에서 $2\\times 3$ 행렬의 특정 두 성분 합과 전체 합의 결합으로 목표를 확장했다.",
    "level": "하",
    "primaryMethod": "$2\\times 3$ 행렬의 $6$개 성분을 $a_{ij}=3i-2j$로 구한 뒤 $p=a_{13}+a_{21}$과 전체 합 $q$를 더한다.",
    "decisiveStep": "$j$가 $1, 2, 3$까지 움직임을 확인해 $6$개 성분을 정확히 구하고 $p=1, q=3$을 더한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 뜻",
      "l4": "행렬의 성분"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_ENTRY_SUM",
      "templateKey": "TPL_H1_MATRIX_2X3_PARTIAL_TOTAL",
      "why": "high1.json H1-RPM-198: 2x2에서 2x3 행렬로 크기를 확장하고 특정 성분 합과 전체 합을 결합"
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
            "quote": "모든 성분의 합을 $q$라 하자"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "각 성분을 구하면",
            "evidenceType": "IMPLIED",
            "justification": "행과 열 번호를 성분 공식에 대입해 계산함"
          }
        ],
        "given": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "$2\\times 3$ 행렬 $A$"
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
    "points": 3.5,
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
    "content": "$600$의 양의 약수 중에서 짝수의 개수를 $a$, 홀수의 개수를 $b$라 할 때, $a-b$의 값은? [3.5점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$600$을 소인수분해하면 $600=2^3\\times 3^1\\times 5^2$이다.\n전체 양의 약수의 개수는 $(3+1)(1+1)(2+1)=4\\times 2\\times 3=24$개이다.\n이 중 홀수인 약수는 $2$를 인수로 가지지 않는 $3^m\\times 5^n$ 꼴이므로 $b=(1+1)(2+1)=6$개이다.\n짝수인 약수의 개수는 $a=24-6=18$개이므로 $a-b=18-6=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해를 이용해 짝수 약수와 홀수 약수의 개수 차를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해와 여사건만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 전체 약수의 개수 구하기에서 짝수·홀수 약수 개수를 각각 구해 차를 묻는 구조로 전환했다.",
    "level": "하",
    "primaryMethod": "$600=2^3\\times 3\\times 5^2$에서 홀수 약수 개수 $b=6$을 먼저 구해 짝수 약수 개수 $a=24-6=18$과 뺀다.",
    "decisiveStep": "홀수 약수가 소인수 $2$의 지수가 $0$인 경우임을 이용해 $b=(1+1)(2+1)=6$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "약수의 개수 응용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_DIVISORS",
      "templateKey": "TPL_H1_EVEN_ODD_DIVISOR_DIFF",
      "why": "high1.json H1-RPM-190: 전체 약수 개수에서 짝수·홀수 약수 분할과 차 계산으로 목표 전환"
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
            "quote": "소인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "4\\times 2\\times 3=24"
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
    "points": 3.5,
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
    "category": "연립이차방정식",
    "tags": [
      "객관식",
      "연립방정식",
      "인수분해"
    ],
    "content": "연립방정식 $\\begin{cases} x+y=3\\\\ x^2-y^2=15\\end{cases}$의 해를 $x=\\alpha$, $y=\\beta$라 할 때, $\\alpha^2+\\beta^2$의 값은? [3.5점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "⑤",
    "solution": "둘째 식을 인수분해하면 $(x+y)(x-y)=15$이다.\n첫째 식 $x+y=3$을 대입하면 $3(x-y)=15$이므로 $x-y=5$이다.\n$x+y=3$과 $x-y=5$를 연립하면 $x=4$, $y=-1$이다.\n따라서 $\\alpha=4$, $\\beta=-1$이므로 $\\alpha^2+\\beta^2=4^2+(-1)^2=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합차공식 인수분해와 일차식 대입으로 연립방정식을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차공식 인수분해와 연립일차방정식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 묶기 대신 합차공식 인수분해로 $x-y$를 구하고 목표를 $\\alpha^2+\\beta^2$으로 전환했다.",
    "level": "중",
    "primaryMethod": "$x^2-y^2=(x+y)(x-y)$에 $x+y=3$을 대입해 $x-y=5$를 얻고 연립하여 $\\alpha^2+\\beta^2$을 구한다.",
    "decisiveStep": "제곱의 차를 합차공식으로 분해해 일차연립방정식으로 즉시 환원한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "합차공식 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_QUAD_EQ",
      "templateKey": "TPL_H1_DIFF_SQUARE_SUBST_LINEAR",
      "why": "high1.json H1-RPM-149: 공통인수 x(x+y) 대신 합차공식 (x+y)(x-y)와 제곱합 구하기로 전환"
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
            "term": "합",
            "src": "solution",
            "quote": "4^2+(-1)^2=17"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "대입하면"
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
    "points": 3.5,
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
    "category": "절댓값 일차부등식",
    "tags": [
      "객관식",
      "절댓값",
      "일차부등식"
    ],
    "content": "$x$에 대한 부등식 $1<|2x-1|\\le 7$을 만족시키는 정수 $x$의 개수는? [3.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$|2x-1|\\le 7$에서 $-7\\le 2x-1\\le 7$이므로 $-6\\le 2x\\le 8$, 즉 $-3\\le x\\le 4$이다.\n$|2x-1|>1$에서 $2x-1<-1$ 또는 $2x-1>1$이므로 $x<0$ 또는 $x>1$이다.\n두 조건을 동시에 만족시키는 범위는 $-3\\le x<0$ 또는 $1<x\\le 4$이다.\n따라서 정수 $x$는 $-3, -2, -1, 2, 3, 4$의 $6$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양쪽 경계가 있는 절댓값 부등식의 정수해 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 두 부등식의 교집합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 상한 절댓값 부등식에 하한 $1<$을 추가해 열린 구간과 닫힌 구간의 교집합 정수 판별로 발전시켰다.",
    "level": "하",
    "primaryMethod": "$|2x-1|\\le 7$($-3\\le x\\le 4$)과 $|2x-1|>1$($x<0$ 또는 $x>1$)의 공통 범위에 있는 정수를 센다.",
    "decisiveStep": "가운데 구간 $0\\le x\\le 1$의 정수 $0, 1$이 $1<|2x-1|$에서 제외됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립일차부등식",
      "l4": "양쪽 경계 절댓값 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_ABS_INEQ",
      "templateKey": "TPL_H1_DOUBLE_BOUND_ABS_INT",
      "why": "high1.json H1-RPM-160: 단일 상한(|A|<=c)에서 하한과 상한이 모두 있는 부등식(a<|A|<=b)으로 전환"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수해",
            "src": "solution",
            "quote": "정수 $x$는 $-3, -2, -1, 2, 3, 4$"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "1<|2x-1|\\le 7",
            "evidenceType": "IMPLIED",
            "justification": "하한·상한 절댓값 부등식을 두 범위로 풀어 교집합을 구함"
          }
        ],
        "given": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-3\\le x<0"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고1_유사2/q04-solution.svg",
    "solutionImageAlt": "바깥 경계는 포함하고 안쪽 경계는 제외한 두 구간에서 정수만 확인한다.",
    "solutionImageCaption": "바깥 경계는 포함하고 안쪽 경계는 제외한 두 구간에서 정수만 확인한다."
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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "순열과 조합 방정식",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "등식 ${}_{n}\\mathrm{P}_{2}+{}_{n}\\mathrm{C}_{2}=45$를 만족시키는 자연수 $n$의 값은? (단, $n\\ge 2$) [3.7점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "${}_{n}\\mathrm{P}_{2}=n(n-1)$이고 ${}_{n}\\mathrm{C}_{2}=\\dfrac{n(n-1)}{2}$이다.\n주어진 등식에 대입하면 $n(n-1)+\\dfrac{n(n-1)}{2}=\\dfrac{3}{2}n(n-1)=45$이다.\n양변에 $\\dfrac{2}{3}$를 곱하면 $n(n-1)=30=6\\times 5$이다.\n$n\\ge 2$인 자연수이므로 $n=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열과 조합의 합이 주어진 등식에서 자연수 n을 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의식 대입과 연속 두 자연수 곱 분해만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 순열 계산에서 순열과 조합의 합 등식을 만족하는 자연수 $n$을 구하는 방정식으로 전환했다.",
    "level": "하",
    "primaryMethod": "${}_{n}\\mathrm{P}_{2}=2\\cdot {}_{n}\\mathrm{C}_{2}$ 관계를 이용해 $\\dfrac{3}{2}n(n-1)=45$로 정리하고 $n=6$을 찾는다.",
    "decisiveStep": "$n(n-1)=30=6\\times 5$에서 자연수 $n=6$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "순열·조합 등식 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_COMB_DEF_TF",
      "templateKey": "TPL_H1_NP2_PLUS_NC2_EQ",
      "why": "high1.json H1-RPM-192: 단순 8P2 계산을 순열과 조합이 섞인 방정식 역산으로 전환"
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
            "term": "순열",
            "src": "solution",
            "quote": "{}_{n}\\mathrm{P}_{2}=n(n-1)",
            "evidenceType": "IMPLIED",
            "justification": "순열과 조합 정의식을 대입해 n의 방정식을 품"
          }
        ],
        "given": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_{n}\\mathrm{C}_{2}=\\dfrac{n(n-1)}{2}"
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
    "points": 3.7,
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
    "category": "행렬의 상등과 연산",
    "tags": [
      "객관식",
      "행렬",
      "단위행렬"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}x&2\\\\ -1&3\\end{pmatrix}$, $B=\\begin{pmatrix}5&4\\\\ -2&y\\end{pmatrix}$에 대하여 $2A-B=E$일 때, $xy$의 값은? (단, $E$는 단위행렬이다.) [3.7점]",
    "choices": [
      "$15$",
      "$12$",
      "$10$",
      "$8$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$2A-B=2\\begin{pmatrix}x&2\\\\ -1&3\\end{pmatrix}-\\begin{pmatrix}5&4\\\\ -2&y\\end{pmatrix}=\\begin{pmatrix}2x-5&0\\\\ 0&6-y\\end{pmatrix}$이다.\n단위행렬 $E=\\begin{pmatrix}1&0\\\\ 0&1\\end{pmatrix}$과 같으므로 대응하는 성분끼리 비교하면 $2x-5=1$에서 $x=3$, $6-y=1$에서 $y=5$이다.\n따라서 $xy=3\\times 5=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "단위행렬 E가 우변에 있는 행렬 상등식을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수배·뺄셈 후 단위행렬 성분 비교만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직접 성분 비교 $A=B$에서 단위행렬 $E$를 우변에 둔 방정식 $2A-B=E$로 구조를 발전시켰다.",
    "level": "하",
    "primaryMethod": "$2A-B$를 성분별로 계산한 뒤 단위행렬 $E=\\begin{pmatrix}1&0\\\\ 0&1\\end{pmatrix}$의 $(1,1)$, $(2,2)$ 성분 $1$과 비교한다.",
    "decisiveStep": "단위행렬의 주대각성분이 $1$임을 적용해 $2x-5=1$, $6-y=1$을 푼다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 덧셈과 뺄셈",
      "l4": "단위행렬과 상등"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_EQUALITY",
      "templateKey": "TPL_H1_MATRIX_LINEAR_EQ_UNIT",
      "why": "high1.json H1-RPM-199: 두 행렬 직접 상등에서 단위행렬 E를 우변으로 둔 실수배·뺄셈 상등으로 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "xy=3\\times 5=15"
          }
        ],
        "method": [
          {
            "term": "상등",
            "src": "solution",
            "quote": "대응하는 성분끼리 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "단위행렬 성분과의 일치 조건을 적용함"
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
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
    "category": "삼차방정식의 켤레근",
    "tags": [
      "객관식",
      "삼차방정식",
      "켤레근"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3-5x^2+ax+b=0$의 한 근이 $2-i$일 때, 실수 $a, b$에 대하여 $a-b$의 값은? [3.8점]",
    "choices": [
      "$4$",
      "$6$",
      "$9$",
      "$12$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "계수가 모두 실수이므로 한 근이 $2-i$이면 켤레복소수 $2+i$도 근이다.\n나머지 한 실근을 $\\gamma$라 하면 세 근의 합이 $5$이므로 $(2-i)+(2+i)+\\gamma=5$에서 $\\gamma=1$이다.\n세 근이 $1, 2-i, 2+i$이므로 근과 계수의 관계에 의하여\n$a=1(2-i)+1(2+i)+(2-i)(2+i)=4+5=9$\n$-b=1\\cdot(2-i)(2+i)=5 \\implies b=-5$\n따라서 $a-b=9-(-5)=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실계수 삼차방정식의 한 허근으로 나머지 실근과 두 미정계수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 정리와 삼차방정식의 근과 계수의 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 한 근을 실근에서 허근 $2-i$로 바꾸어 켤레근과 근과 계수의 관계를 결합하도록 전환했다.",
    "level": "중",
    "primaryMethod": "켤레근 $2+i$를 구하고 세 근의 합 $5$로부터 실근 $\\gamma=1$을 먼저 결정한 뒤 $a, b$를 구한다.",
    "decisiveStep": "$4+\\gamma=5$에서 $\\gamma=1$을 바로 구하고 $(2-i)(2+i)=5$로 $a, b$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식 켤레근과 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_CUBIC_CONJUGATE_SUM_TO_AB",
      "why": "high1.json H1-RPM-141: 실근 2 대신 허근 2-i를 주고 세 근의 합으로 실근과 두 계수를 역산"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "나머지 한 실근을 $\\gamma$라 하면"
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
            "term": "부호",
            "src": "solution",
            "quote": "a-b=9-(-5)=14"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a, b$에 대하여"
          }
        ]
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
    "points": 3.8,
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
    "category": "조합의 응용",
    "tags": [
      "객관식",
      "경우의 수",
      "조합"
    ],
    "content": "어느 지역 배드민턴 대회에 참가한 $n$개의 팀이 다른 모든 팀과 각각 $2$번씩 리그전을 치르고, 이후 상위 $4$개 팀이 준결승 $2$경기와 결승 $1$경기를 추가로 치렀더니 대회 전체 경기 수가 $59$경기였다. 이때 $n$의 값은? (단, $n\\ge 4$) [3.8점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$n$개의 팀이 서로 다른 모든 팀과 $1$번씩 경기하는 경우의 수는 ${}_{n}\\mathrm{C}_{2}=\\dfrac{n(n-1)}{2}$이다.\n각 대진을 $2$번씩 치르고 추가 $3$경기를 합한 것이 $59$경기이므로\n$$2\\cdot\\dfrac{n(n-1)}{2}+3=59$$\n$n(n-1)=56=8\\times 7$이므로 $n=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "더블 리그전 경기 수와 토너먼트 추가 경기 수를 합산해 참가 팀 수를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합식 방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 악수/단일 리그전에서 $2$회전 리그전과 준결승·결승 $3$경기를 결합해 팀 수를 역산하도록 했다.",
    "level": "중",
    "primaryMethod": "더블 리그전 경기 수 $2\\cdot {}_{n}\\mathrm{C}_{2}=n(n-1)$에 결선 $3$경기를 더한 값이 $59$임을 방정식으로 푼다.",
    "decisiveStep": "$n(n-1)=56=8\\times 7$에서 $n=8$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "리그전과 토너먼트 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_DIVISOR_MULT",
      "templateKey": "TPL_H1_DOUBLE_LEAGUE_PLUS_FINALS",
      "why": "high1.json H1-RPM-194: 단일 리그전을 더블 리그전+결선 토너먼트 결합 방정식으로 발전"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "이때 $n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_{n}\\mathrm{C}_{2}=\\dfrac{n(n-1)}{2}",
            "evidenceType": "IMPLIED",
            "justification": "서로 다른 두 팀을 뽑는 조합으로 경기 수를 세워 방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "solution",
            "quote": "추가 $3$경기를 합한 것이 $59$경기이므로"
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
    "points": 4,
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
    "category": "절댓값의 차 부등식",
    "tags": [
      "객관식",
      "부등식",
      "절댓값"
    ],
    "content": "$x$에 대한 부등식 $|2x-1|-|x+2|<3$을 만족시키는 정수 $x$의 개수는? [4.0점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "절댓값 안이 $0$이 되는 $x=-2$, $x=\\dfrac{1}{2}$을 기준으로 구간을 나눈다.\n(i) $x<-2$일 때: $(1-2x)-(-x-2)<3 \\implies -x+3<3 \\implies x>0$이므로 해가 없다.\n(ii) $-2\\le x<\\dfrac{1}{2}$일 때: $(1-2x)-(x+2)<3 \\implies -3x-1<3 \\implies x>-\\dfrac{4}{3}$이므로 $-\\dfrac{4}{3}<x<\\dfrac{1}{2}$이다.\n(iii) $x\\ge \\dfrac{1}{2}$일 때: $(2x-1)-(x+2)<3 \\implies x-3<3 \\implies x<6$이므로 $\\dfrac{1}{2}\\le x<6$이다.\n모든 구간의 해를 합치면 $-\\dfrac{4}{3}<x<6$이므로 정수 $x$는 $-1, 0, 1, 2, 3, 4, 5$의 $7$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 절댓값의 차가 포함된 부등식을 3구간으로 나누어 정수해를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "영점 기준 3구간 분할과 합집합만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 절댓값의 합에서 두 절댓값의 차로 연산을 바꾸고 분수 영점 $\\frac{1}{2}$을 도입해 정수해 개수를 묻도록 전환했다.",
    "level": "중",
    "primaryMethod": "$x=-2, \\dfrac{1}{2}$ 기준 $3$구간으로 나누어 풀고, $x<-2$에서 해가 없음을 확인한 뒤 나머지 두 구간을 합친다.",
    "decisiveStep": "$-2\\le x<\\dfrac{1}{2}$에서 $-\\dfrac{4}{3}<x<\\dfrac{1}{2}$과 $\\dfrac{1}{2}\\le x<6$을 합쳐 $-\\dfrac{4}{3}<x<6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립일차부등식",
      "l4": "절댓값 차 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_ABS_INEQ",
      "templateKey": "TPL_H1_ABS_DIFF_3REGIONS",
      "why": "high1.json H1-RPM-161: 절댓값의 합에서 절댓값의 차 구조로 바꾸어 첫 구간 해 없음 판별 유도"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수해",
            "src": "solution",
            "quote": "정수 $x$는 $-1, 0, 1, 2, 3, 4, 5$"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "구간을 나눈다",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 안이 0이 되는 값 기준으로 3구간 분할"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|2x-1|-|x+2|<3"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고1_유사2/q09-solution.svg",
    "solutionImageAlt": "두 꺾임을 갖는 그래프가 높이 3보다 아래인 구간은 두 교점 사이의 열린 구간이다.",
    "solutionImageCaption": "두 꺾임을 갖는 그래프가 높이 3보다 아래인 구간은 두 교점 사이의 열린 구간이다."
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 곱셈과 전개",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}1&2\\\\ 0&-1\\end{pmatrix}$, $B=\\begin{pmatrix}2&-1\\\\ 1&3\\end{pmatrix}$에 대하여 행렬 $(A+B)^2-(A-B)^2$의 모든 성분의 합은? [4.0점]",
    "choices": [
      "$12$",
      "$24$",
      "$16$",
      "$20$",
      "$28$"
    ],
    "answer": "②",
    "solution": "행렬의 곱셈은 교환법칙이 성립하지 않으므로\n$$(A+B)^2-(A-B)^2=(A^2+AB+BA+B^2)-(A^2-AB-BA+B^2)=2(AB+BA)$$\n직접 곱셈을 계산하면\n$AB=\\begin{pmatrix}1&2\\\\ 0&-1\\end{pmatrix}\\begin{pmatrix}2&-1\\\\ 1&3\\end{pmatrix}=\\begin{pmatrix}4&5\\\\ -1&-3\\end{pmatrix}$\n$BA=\\begin{pmatrix}2&-1\\\\ 1&3\\end{pmatrix}\\begin{pmatrix}1&2\\\\ 0&-1\\end{pmatrix}=\\begin{pmatrix}2&5\\\\ 1&-1\\end{pmatrix}$\n따라서 $2(AB+BA)=2\\begin{pmatrix}6&10\\\\ 0&-4\\end{pmatrix}=\\begin{pmatrix}12&20\\\\ 0&-8\\end{pmatrix}$이므로 모든 성분의 합은 $12+20+0+(-8)=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "비가환 행렬에서 (A+B)^2-(A-B)^2=2(AB+BA)를 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬식 전개와 AB, BA 곱셈 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(A+B)^2-2AB$ 대신 $(A+B)^2-(A-B)^2=2(AB+BA)$를 묻어 교환법칙 미성립을 반영하도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "교환법칙이 성립하지 않음에 유의하여 $(A+B)^2-(A-B)^2=2(AB+BA)$로 정리한 뒤 $AB$와 $BA$를 모두 계산한다.",
    "decisiveStep": "$4AB$가 아니라 $2(AB+BA)$임을 놓치지 않고 $AB$의 합 $5$와 $BA$의 합 $7$을 더해 $2\\times(5+7)=24$를 구한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬식 전개와 비가환성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_CUBE_DIFF",
      "templateKey": "TPL_H1_MATRIX_SUM_SQ_MINUS_DIFF_SQ",
      "why": "high1.json H1-RPM-203: (A+B)^2-2AB(=A^2+B^2)에서 비가환 함정이 있는 (A+B)^2-(A-B)^2으로 전환"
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
            "term": "행렬곱",
            "src": "solution",
            "quote": "행렬의 곱셈은 교환법칙이 성립하지 않으므로",
            "evidenceType": "IMPLIED",
            "justification": "AB와 BA를 구별해 식을 전개한 뒤 성분 계산"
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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 근의 부호",
    "tags": [
      "객관식",
      "이차방정식",
      "근의 부호"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-(p^2-2p-3)x+p^2-5p-6=0$의 두 실근 $\\alpha, \\beta$가 $\\alpha>0>\\beta$이고 $|\\alpha|<|\\beta|$를 만족시킬 때, 모든 정수 $p$의 값의 합은? [4.0점]",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "두 근의 부호가 서로 다르므로 $\\alpha\\beta<0$이어야 한다.\n$\\alpha\\beta=p^2-5p-6=(p-6)(p+1)<0$이므로 $-1<p<6$이다. (이때 $\\alpha\\beta<0$이면 판별식 $D>0$은 항상 성립한다.)\n또한 $\\alpha>0>\\beta$이고 $|\\alpha|<|\\beta|$이므로 두 근의 합 $\\alpha+\\beta<0$이어야 한다.\n$\\alpha+\\beta=p^2-2p-3=(p-3)(p+1)<0$이므로 $-1<p<3$이다.\n두 조건을 동시에 만족시키는 범위는 $-1<p<3$이고, 정수 $p$는 $0, 1, 2$이므로 구하는 합은 $0+1+2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근의 부호와 절댓값 대소 조건을 근과 계수의 관계로 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 곱과 합의 부호 연립부등식만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$|\\alpha|>|\\beta|$($\\alpha+\\beta>0$) 조건을 $|\\alpha|<|\\beta|$($\\alpha+\\beta<0$)로 반전하고 두 이차식을 새로 구성했다.",
    "level": "중",
    "primaryMethod": "$\\alpha\\beta<0$과 $|\\alpha|<|\\beta|$에 의한 $\\alpha+\\beta<0$을 각각 인수분해 부등식으로 풀어 공통 정수를 구한다.",
    "decisiveStep": "음수 근의 절댓값이 더 크므로 두 근의 합 $\\alpha+\\beta<0$임을 정확히 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식의 근과 계수의 관계",
      "l4": "근의 부호와 절댓값 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DISCRIMINANT_SYSTEM",
      "templateKey": "TPL_H1_ROOT_SIGN_NEG_DOMINANT",
      "why": "high1.json H1-RPM-110: 양수 근 우세(|a|>|b|) 조건을 음수 근 우세(|a|<|b|)로 반전"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_ROOTS",
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 실근 $\\alpha, \\beta$"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(p-6)(p+1)<0",
            "evidenceType": "IMPLIED",
            "justification": "근과 계수 조건의 이차식을 인수분해해 범위를 구함"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|\\alpha|<|\\beta|"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "두 근의 부호가 서로 다르므로"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고1_유사2/q11-solution.svg",
    "solutionImageAlt": "두 근의 곱과 합이 모두 음수가 되는 공통 범위에서 정수를 표시한다.",
    "solutionImageCaption": "두 근의 곱과 합이 모두 음수가 되는 공통 범위에서 정수를 표시한다."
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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "삼차방정식의 허근 성질",
    "tags": [
      "객관식",
      "삼차방정식",
      "복소수"
    ],
    "content": "삼차방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때, $\\dfrac{\\omega^2}{\\omega-1}+\\dfrac{\\overline{\\omega}^2}{\\overline{\\omega}-1}+\\omega^{10}+\\overline{\\omega}^{10}$의 값은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.0점]",
    "choices": [
      "$1$",
      "$-1$",
      "$0$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 허근이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$이고, 켤레근 $\\overline{\\omega}$에 대하여 $\\overline{\\omega}^3=-1$, $\\overline{\\omega}^2-\\overline{\\omega}+1=0$, $\\omega+\\overline{\\omega}=1$이 성립한다.\n$\\omega^2-\\omega+1=0$에서 $\\omega-1=\\omega^2$이고 $\\overline{\\omega}-1=\\overline{\\omega}^2$이므로 $\\dfrac{\\omega^2}{\\omega-1}=1$, $\\dfrac{\\overline{\\omega}^2}{\\overline{\\omega}-1}=1$이다.\n또한 $\\omega^{10}=(\\omega^3)^3\\omega=-\\omega$, $\\overline{\\omega}^{10}=-\\overline{\\omega}$이다.\n따라서 구하는 식의 값은 $1+1-(\\omega+\\overline{\\omega})=2-1=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3=-1의 허근과 켤레근의 대칭식을 차수 축소해 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 관계식과 켤레근 합 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근 $\\alpha$ 단독 항 계산에서 켤레근 $\\overline{\\omega}$를 함께 도입해 $\\omega+\\overline{\\omega}=1$ 대칭성을 쓰도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "$\\omega^2=\\omega-1$ 관계로 앞 두 분수항을 $1$씩으로 약분하고, $\\omega^3=-1$로 $10$제곱 항을 차수 축소해 $\\omega+\\overline{\\omega}=1$을 대입한다.",
    "decisiveStep": "$\\omega-1=\\omega^2$을 발견해 분수항을 통분 없이 즉시 $1$로 줄인다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "허근과 켤레근 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_OMEGA_CONJUGATE_SYM_SUM",
      "why": "high1.json H1-RPM-142: 허근 단독 분수식에서 켤레근 대칭 합과 10제곱 차수 축소를 결합"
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
            "term": "대입",
            "src": "solution",
            "quote": "구하는 식의 값은 $1+1-(\\omega+\\overline{\\omega})=2-1=1$"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x+1)(x^2-x+1)=0",
            "evidenceType": "IMPLIED",
            "justification": "삼차방정식을 인수분해해 허근이 만족하는 이차식을 도출"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "solution",
            "quote": "\\omega+\\overline{\\omega}=1"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차함수와 직선의 위치 관계",
    "tags": [
      "객관식",
      "이차함수",
      "판별식"
    ],
    "content": "한 개의 주사위를 두 번 던져서 첫 번째 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라 하자. 이차함수 $y=x^2-2ax+b+4$의 그래프와 직선 $y=2x-1$이 만나지 않도록 하는 순서쌍 $(a, b)$의 개수는? [4.2점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "이차함수와 직선이 만나지 않으려면 이차방정식 $x^2-2ax+b+4=2x-1$, 즉 $x^2-2(a+1)x+b+5=0$이 실근을 갖지 않아야 한다.\n따라서 판별식 $\\dfrac{D}{4}=(a+1)^2-(b+5)<0$이므로 $b>(a+1)^2-5$이다.\n$a, b\\in\\{1, 2, 3, 4, 5, 6\\}$에 대하여 $a$의 값에 따라 가능한 $b$를 세면\n(i) $a=1$: $b>-1$이므로 $b=1, 2, 3, 4, 5, 6$의 $6$개\n(ii) $a=2$: $b>4$이므로 $b=5, 6$의 $2$개\n(iii) $a\\ge 3$: $(a+1)^2-5\\ge 11$이므로 만족시키는 주사위 눈 $b$가 없다.\n따라서 구하는 순서쌍 $(a, b)$의 개수는 $6+2=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주사위 눈 순서쌍에 대해 이차함수와 직선이 만나지 않을 판별식 조건을 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식과 주사위 눈 경우 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프와 직선이 만날 조건에서 '만나지 않도록'으로 반전하고 축 매개변수 $a$를 도입했다.",
    "level": "중",
    "primaryMethod": "방정식 $x^2-2(a+1)x+b+5=0$의 판별식 $D<0$으로부터 $b>(a+1)^2-5$를 얻고 $a=1,2,3,\\ldots$별로 센다.",
    "decisiveStep": "$a=3$일 때 $(3+1)^2-5=11$이 되어 $b\\le 6$에서 해가 없음을 바로 배제한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수와 직선의 위치 관계",
      "l4": "경우의 수와 판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DISCRIMINANT_SYSTEM",
      "templateKey": "TPL_H1_DICE_PARABOLA_DISJOINT",
      "why": "high1.json H1-RPM-128: 만날 조건(D>=0)을 만나지 않을 조건(D<0)으로 반전하고 일차항 계수에 미지수 a 배치"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2ax+b+4$"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(a+1)^2-(b+5)<0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$a$의 값에 따라"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "실근을 갖지 않아야 한다"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고1_유사2/q13-solution.svg",
    "solutionImageAlt": "첫째 눈이 1인 여섯 칸과 첫째 눈이 2이고 둘째 눈이 5 이상인 두 칸을 표시한다.",
    "solutionImageCaption": "첫째 눈이 1인 여섯 칸과 첫째 눈이 2이고 둘째 눈이 5 이상인 두 칸을 표시한다."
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "여사건과 조합",
    "tags": [
      "객관식",
      "경우의 수",
      "조합"
    ],
    "content": "$1$학년 학생 $4$명과 $2$학년 학생 $5$명의 총 $9$명 중에서 학교 축제 봉사단 $4$명을 뽑으려고 한다. $1$학년과 $2$학년 학생이 각각 적어도 $1$명씩 포함되도록 뽑는 경우의 수는? [4.2점]",
    "choices": [
      "$105$",
      "$110$",
      "$115$",
      "$120$",
      "$125$"
    ],
    "answer": "④",
    "solution": "$9$명 중 $4$명을 뽑는 전체 경우의 수는 ${}_{9}\\mathrm{C}_{4}=\\dfrac{9\\times 8\\times 7\\times 6}{4\\times 3\\times 2\\times 1}=126$이다.\n이 중 $1$학년만 $4$명 뽑는 경우는 ${}_{4}\\mathrm{C}_{4}=1$가지이고, $2$학년만 $4$명 뽑는 경우는 ${}_{5}\\mathrm{C}_{4}=5$가지이다.\n따라서 $1$학년과 $2$학년이 각각 적어도 $1$명씩 포함되도록 뽑는 경우의 수는 여사건에 의하여 $126-1-5=120$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 학년에서 각각 적어도 1명씩 뽑는 조합을 여사건으로 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전체 조합에서 한 학년만 뽑는 두 경우를 빼는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 집단 적어도 2명 조건에서 두 학년 모두 적어도 1명씩 포함되는 양측 여사건 구조로 전환했다.",
    "level": "중",
    "primaryMethod": "전체 ${}_{9}\\mathrm{C}_{4}=126$에서 $1$학년만으로 구성되는 ${}_{4}\\mathrm{C}_{4}=1$과 $2$학년만으로 구성되는 ${}_{5}\\mathrm{C}_{4}=5$를 여사건으로 뺀다.",
    "decisiveStep": "양쪽 학년 모두 적어도 $1$명 조건을 한쪽 학년만 뽑히는 두 여사건 합으로 처리한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "적어도 1명씩 포함 조합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMB_CAPACITY_ASSIGN",
      "templateKey": "TPL_H1_TWO_GROUPS_AT_LEAST_1_EACH",
      "why": "high1.json H1-RPM-194: 특정 그룹 적어도 2명에서 두 집단 모두 적어도 1명씩(양측 여사건)으로 구조 전환"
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
            "quote": "{}_{9}\\mathrm{C}_{4}=\\dfrac{9\\times 8\\times 7\\times 6}{4\\times 3\\times 2\\times 1}=126"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "solution",
            "quote": "여사건에 의하여 $126-1-5=120$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "총 $9$명 중에서"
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
    "category": "이차부등식의 해와 합성식",
    "tags": [
      "객관식",
      "이차부등식",
      "이차함수"
    ],
    "content": "이차부등식 $f(x)\\le 0$의 해가 $-2\\le x\\le 4$일 때, 부등식 $f(2x)<f(x+3)$을 만족시키는 정수 $x$의 개수는? [4.3점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$4$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$f(x)\\le 0$의 해가 $-2\\le x\\le 4$이므로 $f(x)=a(x+2)(x-4)$ ($a>0$)으로 놓을 수 있다.\n주어진 부등식 $f(2x)<f(x+3)$에 대입하면 $a(2x+2)(2x-4)<a(x+5)(x-1)$이다.\n$a>0$이므로 양변을 $a$로 나누어 정리하면\n$4x^2-4x-8<x^2+4x-5 \\implies 3x^2-8x-3<0 \\implies (3x+1)(x-3)<0$\n따라서 해는 $-\\dfrac{1}{3}<x<3$이고, 이를 만족시키는 정수 $x$는 $0, 1, 2$의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "해가 주어진 이차함수를 세워 서로 다른 일차식을 대입한 부등식을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 조건 a>0 확인 후 이차부등식 정리만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(3x)-f(2x)<0$ 대신 평행이동이 결합된 $f(2x)<f(x+3)$으로 합성식을 변형해 분수 근을 유도했다.",
    "level": "중",
    "primaryMethod": "$f(x)=a(x+2)(x-4)$ ($a>0$)을 세워 $f(2x)<f(x+3)$에 대입하고, $a>0$으로 나눈 뒤 $(3x+1)(x-3)<0$을 푼다.",
    "decisiveStep": "두 닫힌 구간 끝점에서 $a>0$ 부호를 확정해 부등호 방향을 유지한 채 $a$를 소거한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "이차부등식",
      "l4": "해가 주어진 이차부등식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DIFF_QUAD_INEQ",
      "templateKey": "TPL_H1_F2X_LT_FX_PLUS_3",
      "why": "high1.json H1-RPM-168: f(3x)<f(2x) 대신 평행이동과 확대가 섞인 f(2x)<f(x+3)으로 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $f(x)\\le 0$"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a>0$이므로 양변을 $a$로 나누어",
            "evidenceType": "IMPLIED",
            "justification": "해집합 형태로부터 최고차항 계수의 양수 부호를 결정함"
          }
        ],
        "given": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(3x+1)(x-3)<0"
          }
        ],
        "condition": [
          {
            "term": "정수해",
            "src": "solution",
            "quote": "정수 $x$는 $0, 1, 2$"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고1_유사2/q15-solution.svg",
    "solutionImageAlt": "두 경계는 제외하고 그 사이에 있는 정수 0, 1, 2만 센다.",
    "solutionImageCaption": "두 경계는 제외하고 그 사이에 있는 정수 0, 1, 2만 센다."
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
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
    "category": "행렬의 거듭제곱과 근과 계수",
    "tags": [
      "객관식",
      "행렬",
      "근과계수"
    ],
    "content": "이차방정식 $x^2-3x-2=0$의 두 실근을 $\\alpha, \\beta$라 할 때, 행렬 $X=\\begin{pmatrix}\\alpha&0\\\\ 0&\\beta\\end{pmatrix}$에 대하여 행렬 $X^3$의 모든 성분의 합은? [4.3점]",
    "choices": [
      "$45$",
      "$27$",
      "$33$",
      "$39$",
      "$51$"
    ],
    "answer": "①",
    "solution": "$X$가 대각행렬이므로 $X^2=\\begin{pmatrix}\\alpha^2&0\\\\ 0&\\beta^2\\end{pmatrix}$, $X^3=\\begin{pmatrix}\\alpha^3&0\\\\ 0&\\beta^3\\end{pmatrix}$이다.\n따라서 $X^3$의 모든 성분의 합은 $\\alpha^3+\\beta^3$이다.\n이차방정식 $x^2-3x-2=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=-2$이다.\n그러므로 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=3^3-3(-2)(3)=27+18=45$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근을 성분으로 갖는 대각행렬의 세제곱 성분 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대각행렬 거듭제곱과 세제곱 합 곱셈공식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$X^2$의 성분 합($\\alpha^2+\\beta^2$)에서 $X^3$의 성분 합($\\alpha^3+\\beta^3$)으로 차수를 높여 곱셈공식 변형을 결합했다.",
    "level": "중",
    "primaryMethod": "$X^3=\\begin{pmatrix}\\alpha^3&0\\\\ 0&\\beta^3\\end{pmatrix}$의 성분 합 $\\alpha^3+\\beta^3$을 $\\alpha+\\beta=3, \\alpha\\beta=-2$로 계산한다.",
    "decisiveStep": "세제곱 합 공식 $(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에서 $-3(-2)(3)=+18$ 부호를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "대각행렬 거듭제곱과 근과 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_CUBE_DIFF",
      "templateKey": "TPL_H1_DIAG_MATRIX_CUBE_ROOTS",
      "why": "high1.json H1-RPM-201: X^2에서 X^3으로 거듭제곱 차수를 높여 세제곱 합 곱셈공식 변형을 유도"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "X^3=\\begin{pmatrix}\\alpha^3&0\\\\ 0&\\beta^3\\end{pmatrix}"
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
    "points": 4.5,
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
    "category": "다각형과 삼각형의 개수",
    "tags": [
      "객관식",
      "경우의 수",
      "조합"
    ],
    "content": "원에 내접하는 정구각형의 꼭짓점 중 서로 다른 $3$개의 점을 택하여 삼각형을 만들 때, 정구각형의 변과 적어도 한 변을 공유하는 삼각형의 개수는? [4.5점]",
    "choices": [
      "$42$",
      "$45$",
      "$51$",
      "$54$",
      "$63$"
    ],
    "answer": "④",
    "solution": "정구각형의 변과 공유하는 변의 개수에 따라 경우를 나눈다.\n(i) 정구각형의 두 변을 공유하는 삼각형: 연속한 세 꼭짓점을 택하는 경우이므로 정구각형의 꼭짓점 수와 같은 $9$개이다.\n(ii) 정구각형의 한 변만 공유하는 삼각형: 공유할 변 $1$개를 고르는 방법은 $9$가지이고, 그 변의 양 끝점과 이웃한 두 꼭짓점을 제외한 나머지 $9-4=5$개의 꼭짓점 중 $1$개를 택해야 두 변을 공유하지 않으므로 $9\\times 5=45$개이다.\n따라서 구하는 삼각형의 개수는 $9+45=54$개이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원에 내접하는 정구각형의 9개 꼭짓점과 변 공유 삼각형 도식은 정다각형 전용 도형 엔진 작도가 필요해 발문에 정구각형 조건을 완결히 명시함",
      "constructionSpec": "단위원 위에 등간격으로 배치된 정구각형의 9개 꼭짓점과 외곽 변을 실선으로 그리고, 한 변과 두 변을 공유하는 삼각형 예시를 점선으로 구분하지 않은 기본 정구각형만 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공유 변 개수(1개, 2개) 분류와 조합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정팔각형에서 변을 공유하지 않는 삼각형을 묻던 문제를 정구각형에서 '적어도 한 변을 공유하는 삼각형'으로 반전했다.",
    "level": "중",
    "primaryMethod": "공유하는 변이 $2$개인 경우($9$개)와 정확히 $1$개인 경우($9\\times (9-4)=45$개)로 배반 분할해 합한다.",
    "decisiveStep": "한 변만 공유할 때 양 끝점의 바깥쪽 이웃 $2$개 점까지 총 $4$개를 제외해 $5$개 점을 선택한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "정다각형 변 공유 삼각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_INCL_EXCL",
      "templateKey": "TPL_H1_NONAGON_SHARE_EDGE_TRIANGLES",
      "why": "high1.json H1-RPM-196: 정팔각형 비공유 삼각형에서 정구각형 변 공유 삼각형 직접 계산으로 전환"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "조합",
            "src": "stem",
            "quote": "서로 다른 $3$개의 점을 택하여"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "공유하는 변의 개수에 따라 경우를 나눈다",
            "evidenceType": "IMPLIED",
            "justification": "공유 변 2개와 1개 경우로 배반 분할해 합산"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "solution",
            "quote": "꼭짓점 수와 같은 $9$개"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고1_유사2/q17-solution.svg",
    "solutionImageAlt": "정구각형과 한 변만 공유하는 경우와 연속한 세 점으로 두 변을 공유하는 경우를 나란히 본다.",
    "solutionImageCaption": "정구각형과 한 변만 공유하는 경우와 연속한 세 점으로 두 변을 공유하는 경우를 나란히 본다."
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "순열과 조합의 결합",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "$1$부터 $9$까지의 자연수가 하나씩 적힌 $9$장의 카드가 들어 있는 주머니에서 카드를 한 장씩 차례로 $5$번 꺼낸다. $i$번째 꺼낸 카드에 적힌 수를 $a_i$ ($i=1,2,3,4,5$)라 할 때, 다음 조건을 만족시키는 경우의 수는? (단, 꺼낸 카드는 다시 주머니에 넣지 않는다.) [4.5점]<br><div class='note-box'>(가) $a_3=6$<br>(나) $a_1<a_2<a_3$<br>(다) $a_4>a_3$, $a_5>a_3$</div>",
    "choices": [
      "$30$",
      "$45$",
      "$60$",
      "$75$",
      "$90$"
    ],
    "answer": "③",
    "solution": "조건 (가)에 의하여 $a_3=6$으로 고정된다.\n조건 (나)에서 $a_1<a_2<6$이므로 $1, 2, 3, 4, 5$의 $5$개 수 중에서 서로 다른 $2$개를 뽑아 작은 수를 $a_1$, 큰 수를 $a_2$로 정하면 되고 그 경우의 수는 ${}_{5}\\mathrm{C}_{2}=10$이다.\n조건 (다)에서 $a_4, a_5$는 $6$보다 큰 $7, 8, 9$의 $3$개 수 중에서 서로 다르게 차례로 택하면 되므로 그 경우의 수는 ${}_{3}\\mathrm{P}_{2}=3\\times 2=6$이다.\n따라서 곱의 법칙에 의하여 구하는 경우의 수는 $10\\times 6=60$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기준항 고정 후 왼쪽은 크기 순서 조합, 오른쪽은 자유 배열 순열을 적용하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합과 순열을 곱의 법칙으로 결합하는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준값 $a_3=6$ 좌우의 순서 제약(조합 vs 순열)을 원본과 반대로 배치해 선택·배열 구별을 평가했다.",
    "level": "상",
    "primaryMethod": "$a_3=6$ 양쪽에서 크기 순서가 정해진 $(a_1, a_2)$는 조합 ${}_{5}\\mathrm{C}_{2}$, 순서가 자유로운 $(a_4, a_5)$는 순열 ${}_{3}\\mathrm{P}_{2}$로 구분해 곱한다.",
    "decisiveStep": "원본과 달리 왼쪽이 조합(${}_{5}\\mathrm{C}_{2}$), 오른쪽이 순열(${}_{3}\\mathrm{P}_{2}$)임을 정확히 판별한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "순열과 조합 혼합 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DIGIT_COMB_COUNT",
      "templateKey": "TPL_H1_CARD_LEFT_COMB_RIGHT_PERM",
      "why": "high1.json H1-RPM-194: 왼쪽 순열·오른쪽 조합 구조를 왼쪽 조합·오른쪽 순열로 역전"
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
            "quote": "{}_{5}\\mathrm{C}_{2}=10"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "{}_{3}\\mathrm{P}_{2}=3\\times 2=6",
            "evidenceType": "IMPLIED",
            "justification": "대소 조건이 없는 뒤쪽 두 자리는 순열로 계산"
          }
        ],
        "given": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "곱의 법칙에 의하여"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$1$부터 $9$까지의 자연수"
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
    "points": 4.5,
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
    "category": "사차방정식의 네 근과 계수",
    "tags": [
      "객관식",
      "사차방정식",
      "근과계수"
    ],
    "content": "$x$에 대한 사차방정식 $x^4-8x^3+23x^2+px+q=0$의 서로 다른 네 근 $\\alpha, \\beta, \\gamma, \\delta$가 $\\alpha\\beta=\\alpha+\\beta$, $\\gamma\\delta=\\gamma+\\delta$를 만족시킬 때, 두 상수 $p, q$에 대하여 $p+q$의 값은? [4.5점]",
    "choices": [
      "$-20$",
      "$-18$",
      "$-15$",
      "$-12$",
      "$-10$"
    ],
    "answer": "③",
    "solution": "$s=\\alpha+\\beta=\\alpha\\beta$, $t=\\gamma+\\delta=\\gamma\\delta$라 하면 주어진 사차방정식은 두 이차식의 곱 $(x^2-sx+s)(x^2-tx+t)=0$으로 인수분해된다.\n우변을 전개하면\n$$x^4-(s+t)x^3+(s+t+st)x^2-2stx+st=0$$\n계수를 비교하면 $s+t=8$, $s+t+st=23$이므로 $st=23-8=15$이다.\n(이때 $s, t$는 $u^2-8u+15=0$의 근인 $3, 5$이고, 두 이차식 $x^2-3x+3=0$, $x^2-5x+5=0$은 서로 다른 네 복소근을 갖는다.)\n따라서 $p=-2st=-30$, $q=st=15$이므로 $p+q=-30+15=-15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 합·곱 일치 조건을 두 이차인수 전개식과 비교하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 전개와 항등식 계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 합·곱 이차 관계식을 $\\alpha\\beta=\\alpha+\\beta$로 전환해 두 매개변수 $s, t$의 대칭 계수 비교로 풀도록 발전시켰다.",
    "level": "상",
    "primaryMethod": "$\\alpha+\\beta=\\alpha\\beta=s$, $\\gamma+\\delta=\\gamma\\delta=t$로 두어 $(x^2-sx+s)(x^2-tx+t)$의 전개식 계수를 비교한다.",
    "decisiveStep": "$s+t=8$과 $s+t+st=23$에서 $st=15$를 바로 얻고 $p=-2st, q=st$를 대입한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "사차방정식 이차인수 분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_QUARTIC_SUM_EQ_PROD_PAIRS",
      "why": "high1.json H1-RPM-143: (a+b)^2=3ab 조건을 ab=a+b 조건으로 바꾸고 허근 쌍 포함 네 근 구조 설계"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x^2-sx+s)(x^2-tx+t)=0",
            "evidenceType": "IMPLIED",
            "justification": "근의 쌍 조건으로 사차식을 두 이차식의 곱으로 분해"
          }
        ],
        "given": [
          {
            "term": "근과계수의관계",
            "src": "stem",
            "quote": "서로 다른 네 근"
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
    "points": 4.5,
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
    "category": "삼차방정식 근의 위치",
    "tags": [
      "객관식",
      "삼차방정식",
      "근의 분리"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3+(2-m)x^2+(2-2m)x+4=0$이 음수인 한 근과 $1$과 $4$ 사이에 서로 다른 두 실근을 가질 때, 실수 $m$의 값의 범위가 $\\alpha<m<\\beta$이다. 이때 $\\alpha^2+\\beta$의 값은? [4.5점]",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$11$",
      "$13$"
    ],
    "answer": "④",
    "solution": "$x=-2$를 대입하면 $-8+4(2-m)-2(2-2m)+4=0$이므로 $x+2$를 인수로 갖는다.\n조립제법으로 인수분해하면 $(x+2)(x^2-mx+2)=0$이다.\n이미 음수인 근 $x=-2$를 가지므로 이차방정식 $g(x)=x^2-mx+2=0$이 $1<x<4$에서 서로 다른 두 실근을 가져야 한다.\n(i) 판별식 $D=m^2-8>0$이고 $m>0$이므로 $m>2\\sqrt{2}$이다.\n(ii) 대칭축 $1<\\dfrac{m}{2}<4$이므로 $2<m<8$이다.\n(iii) 경계 함숫값 $g(1)=3-m>0 \\implies m<3$, $g(4)=18-4m>0 \\implies m<\\dfrac{9}{2}$이다.\n(i)~(iii)의 공통 범위는 $2\\sqrt{2}<m<3$이므로 $\\alpha=2\\sqrt{2}$, $\\beta=3$이고 $\\alpha^2+\\beta=8+3=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리로 일차 인수를 분리한 뒤 이차방정식 근의 분리 조건을 적용하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 근의 분리 3조건(판별식·축·경계) 연립만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해되는 근을 $x=-2$로, 두 실근 구간을 $(1, 4)$로 바꾸어 무리수 하한 $2\\sqrt{2}$를 갖는 근의 분리로 발전시켰다.",
    "level": "상",
    "primaryMethod": "$x=-2$를 인수로 분리해 $(x+2)(x^2-mx+2)=0$을 얻고, $x^2-mx+2=0$이 $(1, 4)$에서 두 실근을 가질 조건(판별식·축·경계값)을 푼다.",
    "decisiveStep": "축 조건과 경계값 $g(1)>0, g(4)>0$에 더해 $D=m^2-8>0$에서 하한 $\\alpha=2\\sqrt{2}$를 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식의 근의 분리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_CUBIC_FACTOR_ROOT_SEPARATION",
      "why": "high1.json H1-RPM-140: x=-1 인수에서 x=-2 인수로 바꾸고 구간 (1, 4) 근의 분리를 적용"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_NEGATIVE",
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
            "justification": "인수정리로 일차인수 (x+2)를 분리해 이차방정식 문제로 환원"
          }
        ],
        "given": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=m^2-8>0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "대칭축 $1<\\dfrac{m}{2}<4$"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고1_유사2/q20-solution.svg",
    "solutionImageAlt": "아래쪽 매개변수 경계에서는 중근이 생기고, 위쪽 경계에서는 한 근이 1에 놓이므로 둘 다 제외한다.",
    "solutionImageCaption": "아래쪽 매개변수 경계에서는 중근이 생기고, 위쪽 경계에서는 한 근이 1에 놓이므로 둘 다 제외한다."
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "배수 판정법과 순열",
    "tags": [
      "서술형",
      "순열",
      "3의 배수"
    ],
    "content": "<strong>서·논술형 1.</strong><br>$5$개의 숫자 $0, 1, 2, 3, 5$가 하나씩 적혀 있는 $5$장의 카드 중에서 서로 다른 $4$장의 카드를 뽑아 일렬로 나열하여 네 자리의 자연수를 만들 때, $2000$보다 큰 $3$의 배수의 개수를 풀이과정과 함께 서술하시오. [8점]",
    "choices": [],
    "answer": "$24$",
    "solution": "$5$개 숫자의 합이 $0+1+2+3+5=11$이므로 이 중 $4$개의 숫자의 합이 $3$의 배수가 되려면 제외되는 $1$개 숫자가 $3$으로 나누었을 때 나머지가 $2$인 수여야 한다. 따라서 제외되는 숫자는 $2$ 또는 $5$이다.\n(i) 숫자 $2$를 제외하고 $\\{0, 1, 3, 5\\}$로 네 자리 자연수를 만드는 경우: $2000$보다 크려면 천의 자리 숫자는 $3$ 또는 $5$($2$가지)여야 하고, 나머지 $3$자리에 남은 $3$장을 나열하는 방법은 $3!=6$가지이므로 $2\\times 6=12$개이다.\n(ii) 숫자 $5$를 제외하고 $\\{0, 1, 2, 3\\}$으로 네 자리 자연수를 만드는 경우: $2000$보다 크려면 천의 자리 숫자는 $2$ 또는 $3$($2$가지)이어야 하고, 나머지 $3$자리에 남은 $3$장을 나열하는 방법은 $3!=6$가지이므로 $2\\times 6=12$개이다.\n따라서 구하는 $3$의 배수의 개수는 $12+12=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "5장 중 4장을 택해 2000보다 큰 3의 배수 개수를 세는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3의 배수 합 조건 분할과 천의 자리 제한 순열만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "카드 숫자 구성을 바꾸고 기준을 $2000$ 초과로 설정해 $0$ 포함 두 조합의 천의 자리 경우를 각각 판별하게 했다.",
    "level": "중",
    "primaryMethod": "전체 합 $11$에서 제외할 카드 $2, 5$를 먼저 결정하고, 각 조합마다 천의 자리가 $2$ 이상인 경우를 $2\\times 3!$로 계산한다.",
    "decisiveStep": "전체 합 $11\\equiv 2\\pmod 3$을 이용해 빠지는 숫자 $2, 5$ 두 경우를 빠짐없이 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "3의 배수 네 자리 자연수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_FIXED_ORDER",
      "templateKey": "TPL_H1_4DIGIT_GT2000_MULT3",
      "why": "high1.json H1-RPM-193: 카드 집합 {0,1,2,3,5}와 기준 2000 초과로 바꾸어 2가지 조합을 모두 쓰도록 유도"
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
            "quote": "네 자리의 자연수"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "제외되는 숫자는 $2$ 또는 $5$이다",
            "evidenceType": "IMPLIED",
            "justification": "3의 배수 자릿수 합 조건으로 가능한 4장 조합 2가지로 분류"
          }
        ],
        "given": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "3!=6"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "12+12=24"
          }
        ]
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
    "points": 12,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "사차방정식과 직각삼각형",
    "tags": [
      "서술형",
      "사차방정식",
      "피타고라스"
    ],
    "content": "<strong>서·논술형 2.</strong><br>$x$에 대한 사차방정식 $2x^4-13x^3+(28+k)x^2-(20+4k)x+4k=0$의 서로 다른 세 근이 어떤 직각삼각형의 세 변의 길이가 된다. 가능한 모든 실수 $k$의 값을 풀이과정과 함께 서술하시오. [12점]",
    "choices": [],
    "answer": "$\\dfrac{369}{200},\\ \\dfrac{9}{4}$",
    "solution": "주어진 사차방정식을 $k$에 대하여 정리하면 $(2x^4-13x^3+28x^2-20x)+k(x^2-4x+4)=0$이다.\n조립제법으로 $x=2$를 두 번 대입하여 정리하면 좌변은 $(x-2)^2(2x^2-5x+k)=0$으로 인수분해된다.\n서로 다른 세 실근을 가지므로 중근 $x=2$ 외에 이차방정식 $g(x)=2x^2-5x+k=0$이 $2$가 아닌 서로 다른 두 양의 실근 $\\alpha, \\beta$ ($\\alpha<\\beta$)를 가져야 한다.\n따라서 판별식 $D=25-8k>0 \\implies k<\\dfrac{25}{8}$, 근의 곱 $\\dfrac{k}{2}>0 \\implies k>0$, 그리고 $g(2)=8-10+k\\ne 0 \\implies k\\ne 2$이다.\n근과 계수의 관계에서 $\\alpha+\\beta=\\dfrac{5}{2}$, $\\alpha\\beta=\\dfrac{k}{2}$이다.\n(i) 가장 긴 변(빗변)이 $\\beta$인 경우 ($\\beta>2$): $\\alpha^2+2^2=\\beta^2$에서 $(\\beta-\\alpha)(\\alpha+\\beta)=4$이므로 $\\beta-\\alpha=\\dfrac{8}{5}$이다. $\\alpha+\\beta=\\dfrac{5}{2}$와 연립하면 $\\beta=\\dfrac{41}{20}>2$, $\\alpha=\\dfrac{9}{20}>0$이다. 따라서 $k=2\\alpha\\beta=2\\cdot\\dfrac{9}{20}\\cdot\\dfrac{41}{20}=\\dfrac{369}{200}$이다. ($0<\\dfrac{369}{200}<\\dfrac{25}{8}$, $k\\ne 2$ 성립)\n(ii) 가장 긴 변(빗변)이 $2$인 경우 ($\\alpha<\\beta<2$): $\\alpha^2+\\beta^2=2^2=4$에서 $(\\alpha+\\beta)^2-2\\alpha\\beta=4$이므로 $\\dfrac{25}{4}-k=4$, 즉 $k=\\dfrac{9}{4}$이다. 이때 $g(2)=\\dfrac{1}{4}>0$, 대칭축 $\\dfrac{5}{4}<2$, $0<\\dfrac{9}{4}<\\dfrac{25}{8}$이므로 $\\alpha<\\beta<2$를 만족한다.\n따라서 가능한 모든 $k$의 값은 $\\dfrac{369}{200}$, $\\dfrac{9}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 사차방정식을 인수분해한 뒤 직각삼각형 빗변 경우 분류로 k를 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 인수분해와 피타고라스 정리·근과 계수의 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-1)^2$ 대신 $(x-2)^2$와 $2x^2-5x+k$ 구조로 바꾸어 두 가지 빗변 경우가 모두 실근·구간 조건을 통과하도록 설계했다.",
    "level": "최상",
    "primaryMethod": "$(x-2)^2(2x^2-5x+k)=0$으로 인수분해한 뒤, 빗변이 $\\beta$인 경우와 $2$인 경우로 나누어 피타고라스 정리와 판별식·근의 분리 조건을 모두 검증한다.",
    "decisiveStep": "중근 $x=2$를 기준으로 빗변이 $\\beta$일 때와 $2$일 때의 두 경우 모두 $0<k<\\dfrac{25}{8}$ 및 $k\\ne 2$를 만족함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "사차방정식과 직각삼각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_QUARTIC_DOUBLE_ROOT_RIGHT_TRI",
      "why": "high1.json H1-RPM-143: (x-2)^2 중근 인수를 갖는 사차방정식에서 두 빗변 경우가 모두 유효한 k를 도출"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "서로 다른 세 실근"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-2)^2(2x^2-5x+k)=0",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 정리와 조립제법으로 중근 인수를 분리함"
          }
        ],
        "given": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "가장 긴 변(빗변)이 $\\beta$인 경우"
          }
        ],
        "condition": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_금당고_1학기_기말_고1_유사2/q22-solution.svg",
    "solutionImageAlt": "서로 다른 세 길이 중 2가 직각변인 경우와 2가 빗변인 경우를 각각 확인한다.",
    "solutionImageCaption": "서로 다른 세 길이 중 2가 직각변인 경우와 2가 빗변인 경우를 각각 확인한다."
  }
];
