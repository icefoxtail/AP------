window.examTitle = "26_효천고_1학기_기말_고1_유사2";
window.examDisplayTitle = "26_효천고_1학기_기말_고1_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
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
    "category": "행렬의 뜻과 성분",
    "tags": [
      "객관식",
      "행렬",
      "행과 열"
    ],
    "content": "행렬 $A=\\begin{pmatrix}2&-1&0&3\\\\ 1&4&-2&5\\end{pmatrix}$이 $m\\times n$ 행렬이고, 행렬 $A$의 $(1, 3)$ 성분과 $(2, 4)$ 성분의 합을 $k$라 할 때, $m+n-k$의 값은? [3점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "행렬 $A$는 행이 $2$개, 열이 $4$개이므로 $m=2$, $n=4$이다.\n행렬 $A$의 $(1, 3)$ 성분은 $0$, $(2, 4)$ 성분은 $5$이므로 $k=0+5=5$이다.\n따라서 $m+n-k=2+4-5=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 꼴과 특정 성분을 읽어 연산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행과 열의 수 및 성분 판독만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 행·열 개수 차에서 행·열 수와 특정 성분 합의 차로 묻는 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "$2\\times 4$ 행렬 $A$에서 $m=2, n=4$와 $(1,3), (2,4)$ 성분을 읽어 $m+n-k$를 계산한다.",
    "decisiveStep": "$a_{13}=0$과 $a_{24}=5$를 정확히 읽어 $m+n-k=2+4-5=1$을 구한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 뜻",
      "l4": "행렬의 성분"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_ORDER",
      "templateKey": "TPL_H1_MATRIX_ENTRY_COMBINE",
      "why": "high1.json H1-RPM-198: 행렬의 크기(m×n)와 특정 성분 판독을 결합한 확인 문항"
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
            "quote": "성분의 합을 $k$라 할 때"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬 $A=\\begin{pmatrix}2&-1&0&3\\\\ 1&4&-2&5\\end{pmatrix}$이 $m\\times n$ 행렬이고",
            "evidenceType": "IMPLIED",
            "justification": "행렬의 크기와 성분을 순서쌍으로 판독함"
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
    "points": 3,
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
    "category": "순열과 조합의 성질",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "다음 <보기>의 등식 중 옳은 것의 개수는? [3점]<br><div class='note-box'>ㄱ. ${}_{7}\\mathrm{C}_{0}+{}_{7}\\mathrm{P}_{0}=2$<br>ㄴ. ${}_{6}\\mathrm{P}_{2}=2\\times {}_{6}\\mathrm{C}_{2}$<br>ㄷ. $0!\\times 3!=0$<br>ㄹ. ${}_{8}\\mathrm{C}_{5}={}_{8}\\mathrm{C}_{3}$</div>",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "④",
    "solution": "ㄱ. ${}_{7}\\mathrm{C}_{0}=1$, ${}_{7}\\mathrm{P}_{0}=1$이므로 ${}_{7}\\mathrm{C}_{0}+{}_{7}\\mathrm{P}_{0}=1+1=2$이다. (참)\nㄴ. ${}_{6}\\mathrm{P}_{2}=6\\times 5=30$, $2\\times {}_{6}\\mathrm{C}_{2}=2\\times\\dfrac{6\\times 5}{2\\times 1}=30$이므로 성립한다. (참)\nㄷ. $0!=1$, $3!=6$이므로 $0!\\times 3!=1\\times 6=6\\ne 0$이다. (거짓)\nㄹ. ${}_{8}\\mathrm{C}_{5}={}_{8}\\mathrm{C}_{8-5}={}_{8}\\mathrm{C}_{3}$이므로 성립한다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계승·순열·조합 등식의 참거짓을 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의식 대입만으로 참거짓이 판별되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 거짓 선지 고르기에서 4개 등식의 참거짓 개수 판별로 형식을 전환했다.",
    "level": "하",
    "primaryMethod": "${}_{n}\\mathrm{C}_{0}={}_{n}\\mathrm{P}_{0}=0!=1$ 및 ${}_{n}\\mathrm{P}_{r}=r!\\cdot {}_{n}\\mathrm{C}_{r}$, ${}_{n}\\mathrm{C}_{r}={}_{n}\\mathrm{C}_{n-r}$ 성질로 각 보기를 검증한다.",
    "decisiveStep": "ㄷ에서 $0!=1$이므로 $0!\\times 3!=6\\ne 0$임을 판별한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "순열과 조합의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_COMB_DEF_TF",
      "templateKey": "TPL_H1_COMB_COUNT_TF",
      "why": "high1.json H1-RPM-194: 순열·조합·계승의 0 관련 정의를 묶어 개수형으로 전환"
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
            "quote": "등식 중 옳은 것의 개수는?"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "${}_{8}\\mathrm{C}_{5}={}_{8}\\mathrm{C}_{8-5}={}_{8}\\mathrm{C}_{3}$",
            "evidenceType": "IMPLIED",
            "justification": "조합의 대칭 성질과 0! 정의를 적용함"
          }
        ],
        "given": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "${}_{6}\\mathrm{P}_{2}=6\\times 5=30$"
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
    "points": 3,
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
    "category": "행렬의 연산과 상등",
    "tags": [
      "객관식",
      "행렬",
      "실수배"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}a&-2\\\\ 3&1\\end{pmatrix}$, $B=\\begin{pmatrix}1&b\\\\ -1&2\\end{pmatrix}$에 대하여 $2A-B=\\begin{pmatrix}5&-7\\\\ 7&0\\end{pmatrix}$일 때, $ab$의 값은? [3점]",
    "choices": [
      "$9$",
      "$6$",
      "$3$",
      "$-3$",
      "$-9$"
    ],
    "answer": "①",
    "solution": "$2A-B=2\\begin{pmatrix}a&-2\\\\ 3&1\\end{pmatrix}-\\begin{pmatrix}1&b\\\\ -1&2\\end{pmatrix}=\\begin{pmatrix}2a-1&-4-b\\\\ 7&0\\end{pmatrix}$이다.\n같은 위치의 성분끼리 비교하면 $2a-1=5$에서 $a=3$이고, $-4-b=-7$에서 $b=3$이다.\n따라서 $ab=3\\times 3=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 행렬의 실수배와 뺄셈, 상등 조건으로 미지수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 성분 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 실수배 상등에서 일차결합 $2A-B$와 곱 $ab$로 연산 구조를 확장했다.",
    "level": "하",
    "primaryMethod": "$2A-B$를 성분별로 계산해 우변 행렬의 대응 성분과 같다고 놓고 $a, b$를 구해 곱한다.",
    "decisiveStep": "$(1, 1)$ 성분 $2a-1=5$와 $(1, 2)$ 성분 $-4-b=-7$에서 $a=3, b=3$을 얻는다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 덧셈과 뺄셈",
      "l4": "서로 같은 행렬"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_EQUALITY",
      "templateKey": "TPL_H1_MATRIX_LINEAR_EQUAL",
      "why": "high1.json H1-RPM-199: 실수배와 뺄셈을 결합한 행렬 상등 확인 문항"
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
            "quote": "ab=3\\times 3=9"
          }
        ],
        "method": [
          {
            "term": "상등",
            "src": "solution",
            "quote": "같은 위치의 성분끼리 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "서로 같은 행렬의 성분 일치 조건을 적용함"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3,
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
    "category": "이차함수와 x축의 교점",
    "tags": [
      "객관식",
      "이차함수",
      "x절편"
    ],
    "content": "이차함수 $y=x^2-6x+k$의 그래프가 $x$축과 두 점 $(a, 0)$, $(b, 0)$에서 만나고 $b-a=4$일 때, 실수 $k$의 값은? (단, $a<b$) [3점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-6x+k=0$의 두 근이 $a, b$이므로 근과 계수의 관계에 의하여 $a+b=6$, $ab=k$이다.\n$b-a=4$와 $a+b=6$을 연립하면 $2b=10$에서 $b=5$, $a=1$이다.\n따라서 $k=ab=1\\times 5=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 x축 교점 차가 주어졌을 때 상수항 k를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 연립만으로 풀리는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 좌표의 합을 묻던 원형에서 두 교점의 거리를 주고 계수 $k$를 역산하도록 전환했다.",
    "level": "하",
    "primaryMethod": "$x$절편의 합 $a+b=6$과 주어진 차 $b-a=4$를 연립해 두 근 $1, 5$를 찾고 곱으로 $k$를 구한다.",
    "decisiveStep": "$a+b=6$과 $b-a=4$를 연립해 $a=1, b=5$를 구한 뒤 $k=ab=5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수와 이차방정식",
      "l4": "그래프와 x축의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_X_INTERCEPT_SUM",
      "templateKey": "TPL_H1_QUAD_DIFF_TO_CONST",
      "why": "high1.json H1-RPM-125: x절편 합을 구하는 대신 x절편 차로 상수항 k를 역산"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_SIMULTANEOUS_EQUATION"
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
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-6x+k$"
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
            "term": "x절편",
            "src": "solution",
            "quote": "이차방정식 $x^2-6x+k=0$의 두 근"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값은?"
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
    "points": 3,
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
    "category": "이차함수의 그래프와 부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "교점"
    ],
    "content": "아래로 볼록한 이차함수 $y=f(x)$의 그래프와 위로 볼록한 이차함수 $y=g(x)$의 그래프가 $x$좌표가 각각 $-1$, $5$인 두 점에서 만난다. 이차부등식 $f(x)\\le g(x)$를 만족시키는 모든 정수 $x$의 값의 합은? [3점]",
    "choices": [
      "$14$",
      "$12$",
      "$10$",
      "$9$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$y=f(x)$는 아래로 볼록하고 $y=g(x)$는 위로 볼록하며 두 그래프가 $x=-1$, $x=5$에서 만나므로 $-1\\le x\\le 5$에서 $y=f(x)$의 그래프가 $y=g(x)$의 그래프보다 아래쪽에 있거나 만난다.\n따라서 $f(x)\\le g(x)$의 해는 $-1\\le x\\le 5$이고, 이를 만족시키는 정수 $x$는 $-1, 0, 1, 2, 3, 4, 5$이다.\n구하는 합은 $(-1)+0+1+2+3+4+5=14$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "고정 식이 없는 두 이차함수(아래로 볼록 f(x), 위로 볼록 g(x))의 교점 x=-1, 5 도식은 고정 계수 곡선 엔진 미지원으로 발문에 위치 관계를 완결히 서술함",
      "constructionSpec": "좌표평면 위에 x=-1과 x=5에서 만나는 아래로 볼록한 포물선 y=f(x)와 위로 볼록한 포물선 y=g(x)를 교점 점선 수직선(-1, 5 라벨)과 함께 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "볼록성과 교점 x좌표로부터 부등식 해집합을 바로 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "엄격한 부등식($<$)의 정수 개수에서 등호 포함($\\le$) 정수해의 합으로 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "아래로 볼록한 $f(x)$와 위로 볼록한 $g(x)$의 상하 관계로 $f(x)\\le g(x)$의 해 $-1\\le x\\le 5$를 구하고 정수를 합산한다.",
    "decisiveStep": "등호가 포함된 구간 $-1\\le x\\le 5$ 안의 정수 $-1$부터 $5$까지를 빠짐없이 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "이차부등식",
      "l4": "이차부등식과 이차함수의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_INEQ_GRAPH_READ",
      "templateKey": "TPL_H1_TWO_PARABOLA_INEQ_SUM",
      "why": "high1.json H1-RPM-166: 두 이차함수의 상하 관계에서 등호 포함 정수해 합 계산"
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
            "term": "합",
            "src": "stem",
            "quote": "모든 정수 $x$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "두 점에서 만난다",
            "evidenceType": "IMPLIED",
            "justification": "두 포물선의 볼록성과 교점으로부터 상하 위치 구간을 판별함"
          }
        ],
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $f(x)\\le g(x)$"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "stem",
            "quote": "f(x)\\le g(x)"
          }
        ]
      }
    },
    "hold": "",
    "image": "assets/images/26_효천고_1학기_기말_고1_유사2/q05-problem.svg",
    "imageAlt": "아래로 볼록한 f와 위로 볼록한 g가 가로 위치 −1과 5에서 만난다. 세로 값과 축척은 주어지지 않아 표시하지 않았다.",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고1_유사2/q05-solution.svg",
    "solutionImageAlt": "두 끝점 −1과 5는 포함된다. −1부터 5까지 정수점 일곱 개를 한 눈금에 표시한다.",
    "solutionImageCaption": "닫힌 교점 사이 정수 7개"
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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱과 주기성",
    "tags": [
      "객관식",
      "복소수",
      "거듭제곱"
    ],
    "content": "$z=\\dfrac{1-i}{\\sqrt{2}}$일 때, $z^2+z^4+z^6+\\cdots+z^{48}+z^{50}$의 값은? [3.5점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$i$",
      "$-i$"
    ],
    "answer": "⑤",
    "solution": "$z^2=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{1-2i-1}{2}=-i$이다.\n따라서 구하는 식은 $(-i)+(-i)^2+(-i)^3+\\cdots+(-i)^{25}$이다.\n$(-i)+(-i)^2+(-i)^3+(-i)^4=-i-1+i+1=0$이므로 연속한 $4$개 항의 합이 $0$이다.\n총 $25=4\\times 6+1$개 항이므로 남는 첫 항 $(-i)^1=-i$가 구하는 값이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 z^2=-i를 구해 짝수 차수 25개 항의 주기 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4주기 소거만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속 자연수 지수 합에서 짝수 지수만 모은 합으로 표현 형식을 전환했다.",
    "level": "중",
    "primaryMethod": "$z^2=-i$임을 먼저 구해 주어진 합을 $(-i)$의 $1$제곱부터 $25$제곱까지의 합($4$주기)으로 바꾼다.",
    "decisiveStep": "연속한 $4$항의 합이 $0$이고 항이 $25$개이므로 $4\\times 6$개를 소거해 $(-i)^1=-i$만 남긴다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수와 이차방정식",
      "l3": "복소수와 그 연산",
      "l4": "거듭제곱의 주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_SUM",
      "templateKey": "TPL_H1_COMPLEX_EVEN_POWER_SUM",
      "why": "high1.json H1-RPM-097: z^2=-i 치환을 통해 짝수 지수 합을 4주기 합으로 축약"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "z^2=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "(-i)+(-i)^2+(-i)^3+(-i)^4=-i-1+i+1=0",
            "evidenceType": "IMPLIED",
            "justification": "복소수 거듭제곱의 4주기 순환을 이용함"
          }
        ],
        "given": [],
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_ROOT",
    "conceptClusterKey": "H22-C-04-COMPLEX_ROOT",
    "category": "이차방정식의 판별식",
    "tags": [
      "객관식",
      "이차방정식",
      "판별식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-4x+a+1=0$은 서로 다른 두 실근을 갖고, $x$에 대한 이차방정식 $x^2+2ax+3a+4=0$은 중근을 갖도록 하는 실수 $a$의 값은? [3.5점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$4$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "첫째 이차방정식이 서로 다른 두 실근을 가지므로 판별식 $\\dfrac{D_1}{4}=(-2)^2-(a+1)=3-a>0$에서 $a<3$이다.\n둘째 이차방정식이 중근을 가지므로 판별식 $\\dfrac{D_2}{4}=a^2-(3a+4)=(a-4)(a+1)=0$에서 $a=4$ 또는 $a=-1$이다.\n$a<3$을 만족시키는 값은 $a=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 판별식 부등식과 등식을 연립하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 계산과 범위 필터링만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건과 허근 조건의 조합을 서로 다른 두 실근과 중근 조건의 조합으로 전환했다.",
    "level": "중",
    "primaryMethod": "서로 다른 두 실근 조건 $D_1>0$으로 $a<3$을 얻고, 중근 조건 $D_2=0$의 두 후보 중 조건에 맞는 $a=-1$을 고른다.",
    "decisiveStep": "$a=4, -1$ 중 $3-a>0$을 만족시키는 $a=-1$을 선택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수와 이차방정식",
      "l3": "이차방정식의 판별식",
      "l4": "근의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DISCRIMINANT_SYSTEM",
      "templateKey": "TPL_H1_REAL_AND_DOUBLE_ROOT_COND",
      "why": "high1.json H1-RPM-107: 중근과 실근 조건의 위치를 맞바꾼 판별식 연립 문항"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+a+1=0$"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D_1}{4}=(-2)^2-(a+1)=3-a>0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 갖도록"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근"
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
    "points": 3.6,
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
    "category": "제한 범위 이차함수의 최대최소",
    "tags": [
      "객관식",
      "이차함수",
      "최댓값"
    ],
    "content": "$0\\le x\\le 2$에서 이차함수 $f(x)=x^2-2ax+a^2-5$의 최댓값이 $4$일 때, 모든 실수 $a$의 값의 합은? [3.6점]",
    "choices": [
      "$2$",
      "$-1$",
      "$3$",
      "$4$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$f(x)=(x-a)^2-5$는 아래로 볼록하므로 구간 $[0, 2]$에서의 최댓값은 대칭축 $x=a$로부터 더 먼 끝점의 함숫값이다.\n(i) $a\\le 1$일 때, 최댓값은 $f(2)=(2-a)^2-5=a^2-4a-1=4$이므로 $a^2-4a-5=(a-5)(a+1)=0$이다. $a\\le 1$이므로 $a=-1$이다.\n(ii) $a>1$일 때, 최댓값은 $f(0)=a^2-5=4$이므로 $a^2=9$이다. $a>1$이므로 $a=3$이다.\n따라서 가능한 모든 실수 $a$의 값의 합은 $(-1)+3=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축이 미지수인 이차함수의 제한 범위 최댓값 조건을 경우 분류로 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 중점 x=1 기준 경우 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값 조건과 $a>0$ 제한을 없애고 최댓값 조건으로 바꾸어 구간 중점 기준 두 해의 합을 구하게 했다.",
    "level": "중",
    "primaryMethod": "구간 $[0, 2]$의 중점 $x=1$을 기준으로 $a\\le 1$과 $a>1$로 나누어 최댓값 $f(2)=4$, $f(0)=4$를 각각 푼다.",
    "decisiveStep": "아래로 볼록일 때 최댓값은 축에서 가장 먼 끝점에서 나옴을 이용해 $a=-1$과 $a=3$을 모두 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대, 최소",
      "l4": "축이 미지수인 최대, 최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_MOVING_AXIS_MIN",
      "templateKey": "TPL_H1_QUAD_AXIS_SPLIT_MAX",
      "why": "high1.json H1-RPM-133: 최솟값 대신 최댓값을 주고 양수 조건을 제거해 양쪽 구간해를 모두 합산"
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
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 $4$일 때"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$a\\le 1$일 때",
            "evidenceType": "IMPLIED",
            "justification": "대칭축과 구간 중점의 위치 비교로 경우를 나눔"
          }
        ],
        "given": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(x-a)^2-5"
          }
        ],
        "condition": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-2ax+a^2-5$"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고1_유사2/q08-solution.svg",
    "solutionImageAlt": "매개변수 a가 1 이하일 때 오른쪽 끝점, 1 이상일 때 왼쪽 끝점이 최대를 정한다. 두 최대값 식을 이은 그래프와 높이 4의 교점은 a=−1, 3이다.",
    "solutionImageCaption": "끝점에 따라 달라지는 최댓값 m과 기준 m=4"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.6,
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
    "category": "약수의 개수와 곱의 법칙",
    "tags": [
      "객관식",
      "경우의 수",
      "소인수분해"
    ],
    "content": "$1260$의 양의 약수 중에서 $6$의 배수이지만 $4$의 배수는 아닌 수의 개수는? [3.6점]",
    "choices": [
      "$4$",
      "$6$",
      "$7$",
      "$8$",
      "$16$"
    ],
    "answer": "④",
    "solution": "$1260=2^2\\times 3^2\\times 5^1\\times 7^1$이므로 양의 약수는 $2^a\\times 3^b\\times 5^c\\times 7^d$ ($0\\le a\\le 2$, $0\\le b\\le 2$, $0\\le c\\le 1$, $0\\le d\\le 1$) 꼴이다.\n$6$의 배수이면서 $4$의 배수가 아니려면 $a=1$($1$가지), $b\\in\\{1, 2\\}$($2$가지), $c\\in\\{0, 1\\}$($2$가지), $d\\in\\{0, 1\\}$($2$가지)이어야 한다.\n따라서 곱의 법칙에 의하여 $1\\times 2\\times 2\\times 2=8$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 후 지수 범위를 제한해 약수의 개수를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해와 곱의 법칙만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 소수의 배수 약수 개수에서 '$6$의 배수이고 $4$의 배수가 아닌' 복합 지수 조건으로 전환했다.",
    "level": "하",
    "primaryMethod": "$1260=2^2\\times 3^2\\times 5\\times 7$에서 $6$의 배수($a\\ge 1, b\\ge 1$)와 $4$의 배수 제외($a<2$) 조건을 결합해 $a=1$로 고정한다.",
    "decisiveStep": "$a=1$로 유일 결정되고 $b$만 $1, 2$($2$가지)가 가능함을 파악해 $1\\times 2\\times 2\\times 2=8$을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "특정 배수인 약수의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_DIVISOR_MULT",
      "templateKey": "TPL_H1_DIVISOR_INCL_EXCL_EXP",
      "why": "high1.json H1-RPM-190: 배수 조건과 비배수 조건을 동시에 지수에 반영하는 확인 문항"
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
            "quote": "1260=2^2\\times 3^2\\times 5^1\\times 7^1",
            "evidenceType": "IMPLIED",
            "justification": "소인수 지수 제한으로 개수 계산"
          }
        ],
        "given": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "곱의 법칙에 의하여"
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
    "category": "합의 법칙과 곱의 법칙",
    "tags": [
      "객관식",
      "경우의 수",
      "징검다리"
    ],
    "content": "출발 지점에서 도착 지점까지 총 $9$칸을 건너야 하는 징검다리가 있다. 한 번에 $1$칸 또는 $2$칸을 건널 수 있다고 할 때, 출발 지점에서 $4$칸 떨어진 위치의 돌은 미끄러워 밟지 않고 도착 지점까지 가는 방법의 수는? [3.7점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$13$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$n$칸을 건너는 방법의 수를 $a_n$이라 하면 $a_0=1$, $a_1=1$, $a_n=a_{n-1}+a_{n-2}$ ($n\\ge 2$)이므로 $a_2=2$, $a_3=3$, $a_4=5$이다.\n$4$칸째 위치를 밟지 않고 지나가려면 반드시 $3$칸째 위치까지 간 뒤 한 번에 $2$칸을 건너 $5$칸째 위치로 이동해야 한다.\n이후 남은 $9-5=4$칸을 건너는 방법은 $a_4=5$가지이므로 전체 방법의 수는 $a_3\\times 1\\times a_4=3\\times 5=15$가지이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "징검다리 경로 및 금지 지점 도식은 기하/그래프 엔진 지원 대상이 아니므로 발문에 이동 칸 수와 금지 위치를 텍스트로 완결히 명시함",
      "constructionSpec": "출발(0)부터 도착(9)까지 10개 지점을 일렬 원형 노드로 배치하고 4번 노드에 X 표식을 넣어 경로 제한을 시각화한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "금지 지점 전후의 피보나치 구간 경우의 수를 곱하는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 피보나치 점화식 나열에서 특정 돌 회피를 위한 강제 점프 구간 분할로 구조를 발전시켰다.",
    "level": "중",
    "primaryMethod": "$4$번 위치를 피하기 위해 $3\\to 5$ 점프($2$칸)를 필수로 고정하고, $0\\to 3$($a_3$)과 $5\\to 9$($a_4$)의 경우의 수를 곱한다.",
    "decisiveStep": "금지 지점 직전 $3$번에서 직후 $5$번으로 건너뛰는 유일한 경로로 구간을 분할한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "계단 오르기 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_STAIRS",
      "templateKey": "TPL_H1_STEPPING_STONE_FORBIDDEN",
      "why": "high1.json H1-RPM-189: 특정 지점 회피 조건을 추가해 구간 분할 곱의 법칙을 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "총 $9$칸을 건너야"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "a_3\\times 1\\times a_4=3\\times 5=15",
            "evidenceType": "IMPLIED",
            "justification": "금지 지점 전후 독립 구간의 경우의 수를 곱함"
          }
        ],
        "given": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "a_n=a_{n-1}+a_{n-2}"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고1_유사2/q10-solution.svg",
    "solutionImageAlt": "0에서 3까지와 5에서 9까지의 두 구간을 나누어 세고, 3에서 5로 가는 화살표가 금지 점 4를 건넌다.",
    "solutionImageCaption": "금지 돌을 피하는 유일한 가운데 도약"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.7,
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
      "정수해"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}x^2-(a-3)x-3a\\le 0\\\\ x^2+(a-1)x-a\\le 0\\end{cases}$을 만족시키는 정수 $x$가 오직 $3$개 존재하도록 하는 양수 $a$의 값의 범위가 $p\\le a<q$일 때, $p+q$의 값은? [3.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "첫째 부등식은 $(x+3)(x-a)\\le 0$이므로 $a>0$에서 $-3\\le x\\le a$이다.\n둘째 부등식은 $(x+a)(x-1)\\le 0$이고 $a>0$이므로 $-a\\le x\\le 1$이다.\n따라서 연립부등식의 해는 $\\max(-3, -a)\\le x\\le \\min(a, 1)$이다.\n(i) $0<a<1$이면 $-a\\le x\\le a$이므로 정수 $x$는 $0$뿐($1$개)이다.\n(ii) $1\\le a<2$이면 $-a\\le x\\le 1$이고 $-2<-a\\le -1$이므로 정수 $x$는 $-1, 0, 1$의 $3$개이다.\n(iii) $a\\ge 2$이면 $-2\\le x\\le 1$이 포함되어 정수 $x$가 $4$개 이상이다.\n따라서 $1\\le a<2$이므로 $p=1, q=2$이고 $p+q=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 a가 포함된 두 이차부등식의 교집합 속 정수 개수 조건을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 매개변수 구간 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해가 공집합일 조건에서 교집합 구간 안의 정수 개수가 $3$개일 매개변수 범위 구하기로 전환했다.",
    "level": "중",
    "primaryMethod": "두 부등식을 인수분해해 $[-3, a]$와 $[-a, 1]$의 교집합을 구하고, $a$의 범위에 따라 포함된 정수 개수를 센다.",
    "decisiveStep": "$1\\le a<2$일 때 교집합이 $[-a, 1]$이 되어 $-1, 0, 1$만 포함하고 $a=2$에서 $-2$가 추가됨을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립이차부등식",
      "l4": "정수해가 주어진 연립이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_INEQ_NO_SOL",
      "templateKey": "TPL_H1_TWO_CLOSED_INTERVALS_3INTS",
      "why": "high1.json H1-RPM-173: 해가 없는 조건에서 정수해가 정확히 3개일 조건으로 목표 전환"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_POSITIVE_REAL",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수해",
            "src": "stem",
            "quote": "정수 $x$가 오직 $3$개"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x+3)(x-a)\\le 0",
            "evidenceType": "IMPLIED",
            "justification": "매개변수를 포함한 이차식을 인수분해해 해구간을 구함"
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
            "src": "stem",
            "quote": "p\\le a<q"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고1_유사2/q11-solution.svg",
    "solutionImageAlt": "a=1의 교집합은 닫힌 구간 [−1,1]로 정수점이 −1, 0, 1이다. a=2의 교집합은 닫힌 구간 [−2,1]로 정수점 −2가 추가된다.",
    "solutionImageCaption": "경계 a=1과 a=2에서 달라지는 정수점"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.8,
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
    "category": "조건이 있는 순열",
    "tags": [
      "객관식",
      "순열",
      "이웃하지 않는 순열"
    ],
    "content": "밴드 $1$팀, 노래 $2$팀, 댄스 $2$팀의 서로 다른 $5$개 공연팀의 순서를 정하려고 한다. 댄스 공연 $2$팀은 모두 밴드 공연 후에 오고, 노래 공연 $2$팀은 서로 이웃하지 않도록 순서를 정하는 경우의 수는? [3.8점]",
    "choices": [
      "$16$",
      "$24$",
      "$32$",
      "$36$",
      "$40$"
    ],
    "answer": "②",
    "solution": "밴드 $1$팀과 댄스 $2$팀이 순서 조건(밴드 뒤 댄스)을 만족하도록 일렬로 세우는 방법은 댄스 $2$팀의 순서를 정하는 $2!=2$가지이다.\n세 팀을 세우면 양 끝과 사이사이에 $4$개의 빈자리가 생긴다.\n이 $4$개의 빈자리 중 $2$곳을 택하여 노래 $2$팀을 배치하면 서로 이웃하지 않으므로 ${}_{4}\\mathrm{P}_{2}=4\\times 3=12$가지이다.\n따라서 구하는 경우의 수는 $2\\times 12=24$가지이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순서 지정 순열과 이웃하지 않는 순열을 결합한 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "빈자리 배치 곱의 법칙으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 상대 순서 제한에 '노래 2팀 불이웃' 조건을 결합해 빈자리 배치 전략을 쓰도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "상대 순서가 정해진 밴드·댄스 $3$팀을 먼저 배열($2!$가지)한 뒤, 생긴 $4$개의 빈자리에 노래 $2$팀을 ${}_{4}\\mathrm{P}_{2}$로 배치한다.",
    "decisiveStep": "두 조건을 순차 배치(밴드-댄스 먼저, 사이사이에 노래)로 분리해 중복 없이 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "이웃하지 않는 조건과 순서 지정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_FIXED_ORDER",
      "templateKey": "TPL_H1_PERM_ORDER_AND_NONADJACENT",
      "why": "high1.json H1-RPM-193: 순서 고정 조건에 이웃하지 않는 조건을 결합한 2단계 순열"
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
            "quote": "{}_{4}\\mathrm{P}_{2}=4\\times 3=12"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "2\\times 12=24",
            "evidenceType": "IMPLIED",
            "justification": "기본 배열과 빈자리 배치를 곱함"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "서로 다른 $5$개"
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
    "points": 3.9,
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
    "category": "두 이차함수의 차와 부등식",
    "tags": [
      "객관식",
      "이차함수",
      "이차부등식"
    ],
    "content": "최고차항의 계수가 각각 $a$, $1$ ($a>1$)인 두 이차함수 $f(x)$, $g(x)$에 대하여 이차부등식 $f(x)\\le g(x)$의 해가 $-1\\le x\\le 5$이고 $g(2)-f(2)=18$일 때, $f(6)-g(6)$의 값은? [3.9점]",
    "choices": [
      "$7$",
      "$10$",
      "$12$",
      "$14$",
      "$18$"
    ],
    "answer": "④",
    "solution": "$h(x)=f(x)-g(x)$라 하면 $h(x)$는 최고차항의 계수가 $a-1$ ($a-1>0$)인 이차함수이고 $h(x)\\le 0$의 해가 $-1\\le x\\le 5$이므로 $h(x)=(a-1)(x+1)(x-5)$이다.\n$g(2)-f(2)=-h(2)=-(a-1)(3)(-3)=9(a-1)=18$이므로 $a-1=2$이다.\n따라서 $h(x)=2(x+1)(x-5)$이므로 $f(6)-g(6)=h(6)=2\\times 7\\times 1=14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "차함수의 최고차항 계수 미지수를 함숫값 조건으로 결정하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차함수 인수분해식 작성과 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어졌던 최고차항 계수를 미지수 $a$로 돌리고 함숫값 차이 조건으로 역산하도록 구조를 전환했다.",
    "level": "중",
    "primaryMethod": "차함수 $h(x)=(a-1)(x+1)(x-5)$를 세운 뒤 $-h(2)=18$에서 $a-1=2$를 구해 $h(6)$을 계산한다.",
    "decisiveStep": "두 함수의 대칭축 정보 대신 주어진 $g(2)-f(2)=18$로 미지수 계수 $a-1$을 직접 역산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "이차부등식",
      "l4": "해가 주어진 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DIFF_QUAD_INEQ",
      "templateKey": "TPL_H1_FX_MINUS_GX_UNKNOWN_COEFF",
      "why": "high1.json H1-RPM-168: 최고차항 계수 미지수와 함숫값 차이를 결합한 역산형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $f(x)$, $g(x)$"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $f(x)\\le g(x)$",
            "evidenceType": "IMPLIED",
            "justification": "차함수의 부등식 해로부터 인수식을 세움"
          }
        ],
        "given": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "h(6)=2\\times 7\\times 1=14"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "a-1>0"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고1_유사2/q13-solution.svg",
    "solutionImageAlt": "차함수 h가 x=−1과 5에서 x축을 만나고, x=2에서 −18, x=6에서 14의 높이를 갖는다.",
    "solutionImageCaption": "차함수 h의 두 영점과 함수값"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "자릿수 조건과 경우의 수",
    "tags": [
      "객관식",
      "경우의 수",
      "조합"
    ],
    "content": "$0$부터 $7$까지의 정수가 하나씩 적혀 있는 $8$개의 공이 들어 있는 상자에서 공을 한 개 꺼내어 적힌 수를 확인한 후 다시 넣는 과정을 $5$번 반복하여 다섯 자리 자연수 $a_1a_2a_3a_4a_5$를 만들려고 한다. ($a_i$는 $i$번째 꺼낸 공에 적힌 수) 다음 조건을 만족시키는 다섯 자리 자연수의 개수는? [4.0점]<br><div class='note-box'>(가) $a_1=a_3$<br>(나) $a_2\\le a_4$<br>(다) $a_5$는 $3$의 배수이다.</div>",
    "choices": [
      "$588$",
      "$672$",
      "$756$",
      "$840$",
      "$924$"
    ],
    "answer": "③",
    "solution": "다섯 자리 자연수이므로 $a_1\\ne 0$이다. 따라서 조건 (가)를 만족시키는 $(a_1, a_3)$의 경우의 수는 $a_1=a_3\\in\\{1,2,\\ldots,7\\}$의 $7$가지이다.\n조건 (나)에서 $a_2\\le a_4$는 $a_2<a_4$인 ${}_{8}\\mathrm{C}_{2}=28$가지와 $a_2=a_4$인 $8$가지의 합이므로 $28+8=36$가지이다.\n조건 (다)에서 $0$부터 $7$까지의 정수 중 $3$의 배수는 $0, 3, 6$의 $3$가지이다.\n따라서 구하는 다섯 자리 자연수의 개수는 $7\\times 36\\times 3=756$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다섯 자리 자연수의 각 자리 조건을 조합과 곱의 법칙으로 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등호 포함 부등호 경우 분할과 곱의 법칙으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "엄격한 부등호($<$)를 등호 포함($\\le$)으로 바꾸고 일의 자리 조건을 $3$의 배수로 전환해 $0$ 포함 함정을 넣었다.",
    "level": "중",
    "primaryMethod": "만 자리 $a_1\\ne 0$($7$가지), 등호 포함 순서 쌍 $a_2\\le a_4$($28+8=36$가지), $0$ 포함 $3$의 배수 $a_5$($3$가지)를 곱한다.",
    "decisiveStep": "$a_2\\le a_4$에서 등호 성립 $8$가지를 빠뜨리지 않고, $0$이 $3$의 배수에 포함됨을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "자릿수 조건 순열조합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DIGIT_COMB_COUNT",
      "templateKey": "TPL_H1_5DIGIT_WEAK_INEQ_MULT3",
      "why": "high1.json H1-RPM-194: 등호 포함 대소 비교(a2<=a4)와 0 포함 3의 배수 판정 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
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
            "quote": "다섯 자리 자연수의 개수는?"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_{8}\\mathrm{C}_{2}=28",
            "evidenceType": "IMPLIED",
            "justification": "서로 다른 두 수를 뽑아 크기순 배정 후 같은 경우를 합산"
          }
        ],
        "given": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "7\\times 36\\times 3=756"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "stem",
            "quote": "a_2\\le a_4"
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
    "points": 4.1,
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
    "category": "경우분류와 자릿수 경우의 수",
    "tags": [
      "객관식",
      "경우의 수",
      "세 자리 자연수"
    ],
    "content": "다음 조건을 만족시키는 세 정수 $a, b, c$에 대하여 일의 자리의 수가 $a$, 십의 자리의 수가 $b$, 백의 자리의 수가 $c$인 세 자리 짝수의 개수는? [4.1점]<br><div class='note-box'>(가) $(a-b)(b-c)(c-a)\\ne 0$<br>(나) $0\\le a\\le 4$, $1\\le b\\le 5$, $2\\le c\\le 6$</div>",
    "choices": [
      "$39$",
      "$43$",
      "$45$",
      "$47$",
      "$51$"
    ],
    "answer": "④",
    "solution": "세 자리 자연수가 짝수이고 $0\\le a\\le 4$이므로 $a$는 $0, 2, 4$ 중 하나이다. 조건 (가)는 $a, b, c$가 모두 서로 다름을 뜻한다.\n(i) $a=0$일 때: $b\\in\\{1,2,3,4,5\\}$($5$가지), $c\\in\\{2,3,4,5,6\\}$($5$가지)에서 $b=c$인 경우($2,3,4,5$의 $4$가지)를 빼면 $5\\times 5-4=21$가지이다.\n(ii) $a=2$일 때: $b\\in\\{1,3,4,5\\}$($4$가지), $c\\in\\{3,4,5,6\\}$($4$가지)에서 $b=c$인 경우($3,4,5$의 $3$가지)를 빼면 $4\\times 4-3=13$가지이다.\n(iii) $a=4$일 때: $b\\in\\{1,2,3,5\\}$($4$가지), $c\\in\\{2,3,5,6\\}$($4$가지)에서 $b=c$인 경우($2,3,5$의 $3$가지)를 빼면 $4\\times 4-3=13$가지이다.\n따라서 구하는 개수는 $21+13+13=47$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자릿수 범위와 짝수 조건, 서로 다른 세 수 조건을 경우 분류로 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 일의 자리별 경우 분류와 중복 제거만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 자리 자연수 전체 개수에서 '짝수' 조건을 추가해 $a=0$과 $a=2,4$의 대칭·비대칭 분할을 유도했다.",
    "level": "중",
    "primaryMethod": "일의 자리 $a\\in\\{0,2,4\\}$로 경우를 나누어 각 경우마다 $b\\ne c$인 쌍의 개수를 여사건으로 계산한다.",
    "decisiveStep": "$a=0$은 $b,c$ 범위에 속하지 않아 $21$가지이고, $a=2, 4$는 각각 $b,c$에서 제외되어 $13$가지씩임을 구분한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "서로 다른 숫자 짝수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_INCL_EXCL",
      "templateKey": "TPL_H1_3DIGIT_EVEN_DISTINCT",
      "why": "high1.json H1-RPM-189: 짝수 조건을 결합해 일의 자리 기준 경우분류로 구조를 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "solution",
            "quote": "세 자리 자연수가 짝수"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$a=0$일 때",
            "evidenceType": "IMPLIED",
            "justification": "일의 자리 짝수 값에 따라 3가지 경우로 배반 분할"
          }
        ],
        "given": [
          {
            "term": "여사건",
            "src": "solution",
            "quote": "b=c$인 경우($2,3,4,5$의 $4$가지)를 빼면"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "21+13+13=47"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 곱셈 성질과 진위 판별",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "이차 정사각행렬 $A, B, C$와 단위행렬 $E$에 대하여 다음 <보기> 중 항상 **거짓**이 될 수 있는(항상 옳다고 할 수 **없는**) 것의 개수는? [4.1점]<br><div class='note-box'>ㄱ. $(A-B)(A+B)=A^2-B^2$<br>ㄴ. $A^2=E$이면 $A=E$ 또는 $A=-E$이다.<br>ㄷ. $A(B+C)=AB+AC$<br>ㄹ. $A^2-A-E=O$이면 $(A-E)A=E$이다.<br>ㅁ. $AB=BA=E$이고 $AC=CA=E$이면 $B=C$이다.<br>ㅂ. $AB=E$이면 $(BA)^2=BA$이다.</div>",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "③",
    "solution": "ㄱ. $(A-B)(A+B)=A^2+AB-BA-B^2$이고 일반적으로 $AB\\ne BA$이므로 항상 옳다고 할 수 없다.\nㄴ. $A=\\begin{pmatrix}1&0\\\\ 0&-1\\end{pmatrix}$이면 $A^2=E$이지만 $A\\ne E$이고 $A\\ne -E$이므로 거짓이 될 수 있다.\nㄷ. 행렬의 곱셈에 대한 분배법칙이므로 항상 옳다.\nㄹ. $A^2-A=E$에서 $AE=EA=A$이므로 $(A-E)A=A^2-EA=A^2-A=E$가 항상 성립한다.\nㅁ. $B=BE=B(AC)=(BA)C=EC=C$이므로 항상 옳다.\nㅂ. $(BA)^2=(BA)(BA)=B(AB)A=BEA=BA$이므로 항상 옳다.\n따라서 항상 옳다고 할 수 없는 것은 ㄱ, ㄴ의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 정사각행렬의 연산 성질과 역관계·멱등성 명제의 참거짓을 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반례 제시와 결합·분배법칙 전개만으로 판별되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "옳은 것의 개수 대신 '항상 옳다고 할 수 없는 것의 개수'로 묻는 목표를 반전하고 ㄹ, ㅁ, ㅂ 명제를 새로 구성했다.",
    "level": "상",
    "primaryMethod": "비가환성 반례(ㄱ)와 $A^2=E$ 반례(ㄴ)를 찾고, 결합법칙·단위행렬 성질로 ㄹ, ㅁ, ㅂ의 참임을 증명한다.",
    "decisiveStep": "ㅂ에서 $AB=E$만으로도 결합법칙 $(BA)(BA)=B(AB)A=BA$가 항상 성립함을 판별한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬 곱셈의 성질과 반례"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_PROPS_TF_COUNT",
      "templateKey": "TPL_H1_MATRIX_FALSE_COUNT",
      "why": "high1.json H1-RPM-203: 참인 개수가 아닌 거짓이 될 수 있는 개수와 새로운 멱등 명제(ㅂ) 도입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "이차 정사각행렬"
          }
        ],
        "method": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "(BA)^2=(BA)(BA)=B(AB)A=BEA=BA",
            "evidenceType": "IMPLIED",
            "justification": "행렬 곱셈의 결합법칙으로 멱등성을 증명"
          }
        ],
        "given": [
          {
            "term": "상등",
            "src": "solution",
            "quote": "B=BE=B(AC)=(BA)C=EC=C"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 곱셈과 항등식",
    "tags": [
      "객관식",
      "행렬",
      "세제곱의 합"
    ],
    "content": "두 이차 정사각행렬 $A, B$에 대하여 $A+B=2E$, $A^3+B^3=\\begin{pmatrix}38&12\\\\ 24&14\\end{pmatrix}$일 때, 행렬 $AB$의 모든 성분의 합은? (단, $E$는 단위행렬이다.) [4.2점]",
    "choices": [
      "$-14$",
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$"
    ],
    "answer": "②",
    "solution": "$A=2E-B$이므로 $AB=(2E-B)B=2B-B^2=B(2E-B)=BA$이다.\n$AB=BA$이므로 세제곱의 합 공식 $A^3+B^3=(A+B)(A^2-AB+B^2)$가 성립한다.\n또한 $A^2-AB+B^2=(A+B)^2-3AB=(2E)^2-3AB=4E-3AB$이다.\n따라서 $A^3+B^3=2E(4E-3AB)=8E-6AB=\\begin{pmatrix}38&12\\\\ 24&14\\end{pmatrix}$이다.\n$6AB=8E-\\begin{pmatrix}38&12\\\\ 24&14\\end{pmatrix}=\\begin{pmatrix}-30&-12\\\\ -24&-6\\end{pmatrix}$이므로 $AB=\\begin{pmatrix}-5&-2\\\\ -4&-1\\end{pmatrix}$이다.\n그러므로 $AB$의 모든 성분의 합은 $(-5)+(-2)+(-4)+(-1)=-12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "A+B=2E로부터 교환법칙을 유도해 A^3+B^3을 AB와 E로 표현하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 변형과 행렬 성분 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A-B=E$와 $A^3-B^3$ 대신 $A+B=2E$와 $A^3+B^3$을 주어 $(A+B)^2-3AB$ 변형을 유도했다.",
    "level": "상",
    "primaryMethod": "$A=2E-B$로 $AB=BA$임을 보인 뒤 $A^3+B^3=(A+B)((A+B)^2-3AB)=8E-6AB$로 변형해 $AB$를 역산한다.",
    "decisiveStep": "$A^3+B^3=8E-6AB$ 식을 세워 $6AB=8E-(A^3+B^3)$의 부호를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "곱셈 공식과 행렬"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_CUBE_DIFF",
      "templateKey": "TPL_H1_MATRIX_A_PLUS_B_kE",
      "why": "high1.json H1-RPM-203: 차(A-B=E)에서 합(A+B=2E)과 A^3+B^3 구조로 전환"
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
            "quote": "AB=(2E-B)B=2B-B^2=B(2E-B)=BA",
            "evidenceType": "IMPLIED",
            "justification": "단위행렬 일차식으로 표현해 교환성립을 증명"
          }
        ],
        "given": [
          {
            "term": "상등",
            "src": "solution",
            "quote": "8E-6AB=\\begin{pmatrix}38&12\\\\ 24&14\\end{pmatrix}"
          }
        ],
        "condition": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "A=2E-B"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차함수의 최대최소와 접선",
    "tags": [
      "객관식",
      "이차함수",
      "접선"
    ],
    "content": "두 이차함수 $f(x), g(x)$가 다음 조건을 만족시킨다.<br><div class='note-box'>(가) 모든 실수 $x$에 대하여 $f(x)\\le 0\\le g(x)$이다.<br>(나) $k-3\\le x\\le k+3$의 범위에서 함수 $f(x)$의 최댓값과 함수 $g(x)$의 최솟값이 같게 되도록 하는 실수 $k$의 범위는 $0\\le k\\le 2$이다.<br>(다) 직선 $y=4x$가 두 이차함수 $y=f(x), y=g(x)$의 그래프에 동시에 접한다.</div>이때 $f(0)+g(0)$의 값은? [4.3점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "모든 실수 $x$에 대하여 $f(x)\\le 0\\le g(x)$이므로 (나)의 공통값은 $0$이어야 하고, 두 이차함수의 꼭짓점 $(p, 0), (q, 0)$이 모두 $[k-3, k+3]$에 속해야 한다.\n따라서 $\\max(p, q)-3\\le k\\le \\min(p, q)+3$이 $0\\le k\\le 2$와 같으므로 $\\max(p, q)=3$, $\\min(p, q)=-1$, 즉 $\\{p, q\\}=\\{-1, 3\\}$이다.\n만약 $p=-1, q=3$이면 $f(x)=-u(x+1)^2$ ($u>0$)과 $y=4x$가 접할 때 $ux^2+(2u+4)x+u=0$의 판별식 $\\dfrac{D}{4}=(u+2)^2-u^2=4u+4=0$에서 $u=-1$이 되어 $u>0$에 모순이다.\n따라서 $p=3, q=-1$이므로 $f(x)=-u(x-3)^2$, $g(x)=v(x+1)^2$ ($u, v>0$)이다.\n$-u(x-3)^2=4x \\implies ux^2+(-6u+4)x+9u=0$의 판별식 $(-3u+2)^2-9u^2=-12u+4=0$에서 $u=\\dfrac{1}{3}$이다.\n$v(x+1)^2=4x \\implies vx^2+(2v-4)x+v=0$의 판별식 $(v-2)^2-v^2=-4v+4=0$에서 $v=1$이다.\n따라서 $f(x)=-\\dfrac{1}{3}(x-3)^2$, $g(x)=(x+1)^2$이므로 $f(0)+g(0)=-3+1=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부호 조건과 제한 범위 최대최소 일치, 공통접선 판별식을 결합한 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점 후보 확정과 판별식 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 기울기 접선을 양수 기울기 $y=4x$로 바꾸고 구하고자 하는 함숫값을 $f(0)+g(0)$으로 전환했다.",
    "level": "상",
    "primaryMethod": "(가), (나)로 꼭짓점 집합 $\\{-1, 3\\}$을 구한 뒤, 양의 기울기 접선 $y=4x$의 접점 부호(판별식)로 $(p,q)=(3,-1)$을 확정한다.",
    "decisiveStep": "$p=-1$일 때 판별식 $4u+4=0$이 $u>0$에 모순임을 밝혀 $p=3, q=-1$로 유일 결정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수와 직선의 위치 관계",
      "l4": "공통 접선과 최대최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_QUAD_COMMON_TANGENT",
      "templateKey": "TPL_H1_QUAD_POS_SLOPE_TANGENT",
      "why": "high1.json H1-RPM-128: 양수 기울기 접선(y=4x)과 비대칭 k범위로 꼭짓점 역배정 유도"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "두 이차함수의 꼭짓점"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(u+2)^2-u^2=4u+4=0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "동시에 접한다"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고1_유사2/q18-solution.svg",
    "solutionImageAlt": "f는 (3,0)을 꼭짓점으로 아래로 열리며 (−3,−12)에서 y=4x에 접한다. g는 (−1,0)을 꼭짓점으로 위로 열리며 (1,4)에서 같은 직선에 접한다.",
    "solutionImageCaption": "두 꼭짓점과 공통접선의 접점"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 3,
    "questionType": "단답형",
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
      "단답형",
      "행렬",
      "실수배"
    ],
    "content": "<strong>단답형 1. [3점]</strong><br>두 행렬 $A=\\begin{pmatrix}3\\\\ -1\\end{pmatrix}$, $B=\\begin{pmatrix}-1\\\\ 7\\end{pmatrix}$에 대하여 등식 $A+2X=B$를 만족시키는 행렬 $X$를 구하시오.",
    "choices": [],
    "answer": "$\\begin{pmatrix}-2\\\\ 4\\end{pmatrix}$",
    "solution": "$2X=B-A=\\begin{pmatrix}-1\\\\ 7\\end{pmatrix}-\\begin{pmatrix}3\\\\ -1\\end{pmatrix}=\\begin{pmatrix}-4\\\\ 8\\end{pmatrix}$이다.\n양변에 $\\dfrac{1}{2}$을 곱하면 $X=\\dfrac{1}{2}\\begin{pmatrix}-4\\\\ 8\\end{pmatrix}=\\begin{pmatrix}-2\\\\ 4\\end{pmatrix}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "열행렬의 일차방정식 A+2X=B를 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 뺄셈과 실수배만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 열행렬의 합 계산에서 일차방정식 $A+2X=B$를 풀어 $X$를 구하도록 전환했다.",
    "level": "하",
    "primaryMethod": "$2X=B-A$로 이항한 뒤 양변에 $\\dfrac{1}{2}$을 실수배하여 행렬 $X$를 구한다.",
    "decisiveStep": "$7-(-1)=8$에서 부호 실수 없이 $X=\\begin{pmatrix}-2\\\\ 4\\end{pmatrix}$를 얻는다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 덧셈과 뺄셈",
      "l4": "행렬 일차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_COL_ADD",
      "templateKey": "TPL_H1_MATRIX_LINEAR_SOLVE_X",
      "why": "high1.json H1-RPM-200: 단순 행렬 덧셈에서 등식 A+2X=B의 미지 행렬 X 역산으로 전환"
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
            "quote": "행렬 $X$를 구하시오."
          }
        ],
        "method": [
          {
            "term": "상등",
            "src": "stem",
            "quote": "등식 $A+2X=B$를 만족시키는",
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "음수의 제곱근 계산",
    "tags": [
      "단답형",
      "복소수",
      "음수의 제곱근"
    ],
    "content": "<strong>단답형 2. [4점]</strong><br>다음 두 식의 값을 각각 $a+bi$ ($a, b$는 실수) 꼴로 나타내시오.<br>1) $\\sqrt{-4}\\sqrt{-25}+\\dfrac{\\sqrt{27}}{\\sqrt{-3}}$ [2점]<br>2) $\\sqrt{-2}\\sqrt{8}-\\dfrac{\\sqrt{-18}}{\\sqrt{-2}}$ [2점]",
    "choices": [],
    "answer": "1) $-10-3i$, 2) $-3+4i$",
    "solution": "1) $\\sqrt{-4}=2i$, $\\sqrt{-25}=5i$, $\\sqrt{27}=3\\sqrt{3}$, $\\sqrt{-3}=i\\sqrt{3}$이므로\n$$\\sqrt{-4}\\sqrt{-25}+\\dfrac{\\sqrt{27}}{\\sqrt{-3}}=(2i)(5i)+\\dfrac{3\\sqrt{3}}{i\\sqrt{3}}=10i^2+\\dfrac{3}{i}=-10-3i$$\n2) $\\sqrt{-2}=i\\sqrt{2}$, $\\sqrt{8}=2\\sqrt{2}$, $\\sqrt{-18}=3i\\sqrt{2}$이므로\n$$\\sqrt{-2}\\sqrt{8}-\\dfrac{\\sqrt{-18}}{\\sqrt{-2}}=(i\\sqrt{2})(2\\sqrt{2})-\\dfrac{3i\\sqrt{2}}{i\\sqrt{2}}=4i-3=-3+4i$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 곱셈과 나눗셈이 혼합된 복소수 사칙연산 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 i 변환 및 분모 실수화만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 곱셈·나눗셈 분리 계산에서 혼합식을 계산해 $a+bi$ 꼴로 나타내도록 구조를 발전시켰다.",
    "level": "중",
    "primaryMethod": "모든 음수의 제곱근을 $i\\sqrt{|k|}$ 꼴로 바꾼 뒤 $i^2=-1$과 $\\dfrac{1}{i}=-i$를 적용해 $a+bi$ 꼴로 정리한다.",
    "decisiveStep": "1)에서 $\\dfrac{3}{i}=-3i$ 부호를 정확히 변환하고, 2)에서 $i$ 약분 후 실수부 $-3$과 허수부 $4i$를 순서대로 정리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수와 이차방정식",
      "l3": "복소수와 그 연산",
      "l4": "음수의 제곱근 혼합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_NEG_SQRT_CALC",
      "templateKey": "TPL_H1_NEG_SQRT_MIXED_AB_I",
      "why": "high1.json H1-RPM-098: 곱셈·나눗셈 혼합 및 a+bi 표준형 정리"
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
            "term": "대입",
            "src": "solution",
            "quote": "\\sqrt{-4}=2i"
          }
        ],
        "method": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "10i^2+\\dfrac{3}{i}=-10-3i",
            "evidenceType": "IMPLIED",
            "justification": "음수 제곱근의 곱과 나눗셈 부호 변환 적용"
          }
        ],
        "given": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "(2i)(5i)"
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
    "points": 3,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "삼차방정식의 켤레근과 계수",
    "tags": [
      "단답형",
      "삼차방정식",
      "켤레근"
    ],
    "content": "<strong>단답형 3. [3점]</strong><br>삼차방정식 $x^3+ax^2+bx+15=0$의 한 근이 $2+i$일 때, 실수 $a, b$에 대하여 $a+b$의 값과 나머지 두 근을 구하시오.",
    "choices": [],
    "answer": "$a+b=-8$, 나머지 두 근: $-3,\\ 2-i$",
    "solution": "계수가 모두 실수이므로 한 근이 $2+i$이면 켤레복소수 $2-i$도 근이다.\n두 근 $2+i$, $2-i$의 합은 $4$, 곱은 $4+1=5$이므로 이 두 수를 근으로 갖는 이차방정식은 $x^2-4x+5=0$이다.\n남은 한 실근을 $\\alpha$라 하면 삼차방정식 좌변은 $(x-\\alpha)(x^2-4x+5)$이고, 상수항이 $-5\\alpha=15$이므로 $\\alpha=-3$이다.\n전개하면 $(x+3)(x^2-4x+5)=x^3-x^2-7x+15=0$이므로 $a=-1$, $b=-7$이고 $a+b=-8$이다.\n따라서 $a+b=-8$, 나머지 두 근은 $-3$, $2-i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실계수 삼차방정식의 한 허근으로부터 켤레근과 미정계수, 나머지 실근을 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 정리와 다항식 항등식 전개만으로 풀리는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식이 주어지고 근을 구하는 방향에서 한 허근을 주고 계수 합 $a+b$와 나머지 두 근을 역산하도록 전환했다.",
    "level": "중",
    "primaryMethod": "실계수 조건에서 켤레근 $2-i$를 찾고, 두 허근이 만드는 이차식 $x^2-4x+5$와 상수항 $15$로 남은 실근 $-3$을 구한다.",
    "decisiveStep": "상수항 $-5\\alpha=15$에서 남은 실근 $\\alpha=-3$을 바로 결정한 뒤 전개해 $a, b$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식의 켤레근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_CUBIC_CONJUGATE_TO_COEFF",
      "why": "high1.json H1-RPM-140: 주어진 한 허근으로 계수(a+b)와 나머지 두 근을 역산"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "남은 한 실근을 $\\alpha$라 하면"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x+3)(x^2-4x+5)=x^3-x^2-7x+15=0",
            "evidenceType": "IMPLIED",
            "justification": "켤레근 이차인수와 일차인수의 곱으로 전개 비교"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "solution",
            "quote": "a+b=-8"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-5\\alpha=15"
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
    "points": 4,
    "questionType": "단답형",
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
      "단답형",
      "일차부등식",
      "절댓값"
    ],
    "content": "<strong>단답형 4. [4점]</strong><br>부등식 $|x-1|+2|x+2|<9$의 해가 $a<x<b$일 때, $ab$의 값을 구하시오.",
    "choices": [],
    "answer": "$-8$",
    "solution": "절댓값 기호 안이 $0$이 되는 $x=-2$, $x=1$을 기준으로 구간을 나누어 푼다.\n(i) $x<-2$일 때: $(1-x)+2(-x-2)<9 \\implies -3x-3<9 \\implies x>-4$이므로 $-4<x<-2$이다.\n(ii) $-2\\le x<1$일 때: $(1-x)+2(x+2)<9 \\implies x+5<9 \\implies x<4$이므로 $-2\\le x<1$이다.\n(iii) $x\\ge 1$일 때: $(x-1)+2(x+2)<9 \\implies 3x+3<9 \\implies x<2$이므로 $1\\le x<2$이다.\n세 구간의 해를 모두 합치면 $-4<x<2$이므로 $a=-4$, $b=2$이고 $ab=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계수가 다른 두 절댓값의 합 부등식을 3구간으로 나누어 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "영점 기준 3구간 분할과 합집합만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $|x-p|+|x-q|<c$ 구조에 계수 $2$를 붙여 중간 구간에서도 부등식을 풀도록 발전시키고 목표를 $ab$로 바꿨다.",
    "level": "중",
    "primaryMethod": "$x=-2, 1$ 기준 $3$구간으로 나누어 각 구간의 해를 구하고 합집합 $-4<x<2$를 얻는다.",
    "decisiveStep": "두 번째 절댓값에 계수 $2$가 곱해져 있어 $-2\\le x<1$ 구간에서도 상수가 아닌 일차식 $x+5<9$가 됨을 처리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립일차부등식",
      "l4": "계수가 다른 두 절댓값 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_ABS_INEQ",
      "templateKey": "TPL_H1_WEIGHTED_TWO_ABS_LT",
      "why": "high1.json H1-RPM-161: 절댓값 하나에 계수 2를 부여해 중간 구간 상수 소거를 방지"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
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
            "quote": "|x-1|+2|x+2|<9"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "구간을 나누어 푼다",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 영점 기준 3구간 분할"
          }
        ],
        "given": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "ab=-8"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-2\\le x<1"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고1_유사2/q22-solution.svg",
    "solutionImageAlt": "세 직선 조각은 x=−2와 1에서 이어지고 높이 9인 점선과 x=−4, 2에서 교차한다. 높이가 9보다 작은 구간은 −4와 2 사이이며 끝점들은 제외한다.",
    "solutionImageCaption": "두 절댓값의 합과 높이 9"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-INEQUALITY",
    "conceptClusterKey": "H22-C-06-INEQUALITY",
    "category": "연립일차부등식의 정수해",
    "tags": [
      "서술형",
      "연립부등식",
      "정수해"
    ],
    "content": "<strong>서술형 1. [5점]</strong><br>연립부등식 $4x+3\\le 5x<3x+a+1$을 만족시키는 정수 $x$가 $4$개가 되도록 하는 실수 $a$의 값의 범위를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$11<a\\le 13$",
    "solution": "주어진 연립부등식을 두 부등식으로 나누면 다음과 같다.\n(i) $4x+3\\le 5x$에서 $x\\ge 3$이다.\n(ii) $5x<3x+a+1$에서 $2x<a+1$이므로 $x<\\dfrac{a+1}{2}$이다.\n따라서 연립부등식의 해는 $3\\le x<\\dfrac{a+1}{2}$이다.\n이 범위에 속하는 정수 $x$가 $4$개이려면 그 정수는 $3, 4, 5, 6$이어야 하므로 $6<\\dfrac{a+1}{2}\\le 7$이어야 한다.\n양변에 $2$를 곱하면 $12<a+1\\le 14$이므로 구하는 실수 $a$의 값의 범위는 $11<a\\le 13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "한쪽 등호가 포함된 연쇄 일차부등식의 정수해 개수 조건을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립 분리와 상한 경계 등호 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양쪽 열린 부등식($<, <$)에서 왼쪽 등호 포함($\\le, <$)과 정수해 $4$개 조건으로 경계 구조를 변경했다.",
    "level": "중",
    "primaryMethod": "해 $3\\le x<\\dfrac{a+1}{2}$에 정수 $3, 4, 5, 6$만 포함되도록 $6<\\dfrac{a+1}{2}\\le 7$을 세워 $a$의 범위를 구한다.",
    "decisiveStep": "왼쪽 끝 $x\\ge 3$이 닫혀 있으므로 $4$개 정수가 $3,4,5,6$이고 상한 $\\dfrac{a+1}{2}$가 $7$일 때 $7$이 제외됨을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립일차부등식",
      "l4": "정수해 개수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHAIN_INEQ_INT_COUNT",
      "templateKey": "TPL_H1_HALF_OPEN_CHAIN_4INTS",
      "why": "high1.json H1-RPM-158: 한쪽 등호 포함 및 정수해 4개 조건으로 경계 판별 변형"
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
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수해",
            "src": "stem",
            "quote": "정수 $x$가 $4$개가 되도록"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $4x+3\\le 5x<3x+a+1$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "6<\\dfrac{a+1}{2}\\le 7"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고1_유사2/q23-solution.svg",
    "solutionImageAlt": "윗줄은 정수해 x=3, 4, 5, 6을 보여 준다. 아래 줄은 상한 t=(a+1)/2가 6보다 크고 7 이하임을 보여 준다.",
    "solutionImageCaption": "마지막 포함 정수 6과 최초 제외 정수 7"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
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
    "category": "차함수의 최대와 최소",
    "tags": [
      "서술형",
      "이차함수",
      "최솟값"
    ],
    "content": "<strong>서술형 2. [5점]</strong><br>위로 볼록한 이차함수 $y=f(x)$의 그래프와 직선 $y=g(x)$가 만나는 두 점의 $x$좌표는 $-1$, $3$이다. $h(x)=f(x)-g(x)$라 할 때, $0\\le x\\le 5$에서 이차함수 $h(x)$의 최댓값이 $8$이다. $0\\le x\\le 5$에서 $h(x)$의 최솟값과 그때의 $x$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "최솟값 $-24$, $x=5$",
    "solution": "$y=f(x)$가 위로 볼록하고 $y=g(x)$는 직선이므로 차함수 $h(x)=f(x)-g(x)$도 위로 볼록한 이차함수이다.\n두 그래프가 만나는 두 점의 $x$좌표가 $-1, 3$이므로 $h(x)=-c(x+1)(x-3)$ ($c>0$)으로 놓을 수 있다.\n$h(x)$의 대칭축은 $x=\\dfrac{-1+3}{2}=1$이고 $1$은 구간 $[0, 5]$에 속하므로 최댓값은 $h(1)=-c(2)(-2)=4c=8$에서 $c=2$이다.\n따라서 $h(x)=-2(x+1)(x-3)=-2(x-1)^2+8$이다.\n구간 $0\\le x\\le 5$에서 대칭축 $x=1$로부터 가장 먼 끝점은 $x=5$이므로 최솟값은 $h(5)=-2(5-1)^2+8=-24$이고 그때의 $x$의 값은 $5$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "최고차항 계수 c가 미지수인 위로 볼록 포물선과 직선의 교점 도식은 고정 계수 곡선 엔진 미지원으로 발문에 볼록성과 교점 x좌표를 완결히 명시함",
      "constructionSpec": "x=-1과 x=3에서 만나는 위로 볼록 포물선 y=f(x)와 직선 y=g(x)의 교점 수직 점선 및 라벨 -1, 3을 표시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 기반 차함수 설정과 대칭축 거리 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록+최솟값 조건을 위로 볼록+최댓값 조건으로 반전하여 최솟값과 그때의 $x$를 구하게 했다.",
    "level": "중",
    "primaryMethod": "위로 볼록한 차함수 $h(x)=-c(x+1)(x-3)$ ($c>0$)을 세워 최댓값 $h(1)=8$로 $c=2$를 구한 뒤 축에서 가장 먼 $x=5$에서 최솟값을 구한다.",
    "decisiveStep": "축 $x=1$로부터의 거리가 $|0-1|=1$, $|5-1|=4$이므로 $x=5$에서 최솟값이 나옴을 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대, 최소",
      "l4": "차함수의 제한 범위 최대최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DIFF_QUAD_EXTREMUM",
      "templateKey": "TPL_H1_FX_MINUS_GX_MAX_TO_MIN",
      "why": "high1.json H1-RPM-132: 볼록성을 위로 볼록으로 바꾸고 최댓값으로부터 최솟값을 역산"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값과 그때의 $x$의 값을"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "-2(x-1)^2+8",
            "evidenceType": "IMPLIED",
            "justification": "차함수를 표준형으로 바꾸어 축으로부터의 거리로 최솟값을 구함"
          }
        ],
        "given": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "만나는 두 점의 $x$좌표"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 $8$이다"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고1_유사2/q24-solution.svg",
    "solutionImageAlt": "h의 꼭짓점은 (1,8), 두 영점은 −1과 3이다. 비교할 구간 양끝 (0,6)과 (5,−24) 가운데 오른쪽 끝값이 더 작다.",
    "solutionImageCaption": "차함수 h의 꼭짓점과 구간 양 끝 비교",
    "image": "assets/images/26_효천고_1학기_기말_고1_유사2/q24-problem.svg",
    "imageAlt": "포물선 f와 직선 g가 가로 위치 −1과 3에서 만나는 대표 모양이다. 세로 축척은 표시하지 않았다."
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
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
    "category": "행렬의 곱셈과 자연수 조건",
    "tags": [
      "서술형",
      "행렬",
      "행렬곱"
    ],
    "content": "<strong>서술형 3. [5점]</strong><br>$3$ 이상의 홀수인 자연수 $n$에 대하여 $A_n=\\begin{pmatrix}1&n\\\\ 0&(-1)^n\\end{pmatrix}$, $B_n=\\begin{pmatrix}1&0\\\\ 0&(n-1)!\\end{pmatrix}$이라 정의하자. $X=\\begin{pmatrix}-x^2\\\\ y\\end{pmatrix}$에 대하여 $A_nB_nX=\\begin{pmatrix}-5\\\\ -1\\end{pmatrix}$이 성립할 때, $x$가 $2$보다 큰 자연수가 되도록 하는 $n$의 값 중 최솟값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$11$",
    "solution": "$n$이 홀수이므로 $(-1)^n=-1$이다.\n$B_nX=\\begin{pmatrix}1&0\\\\ 0&(n-1)!\\end{pmatrix}\\begin{pmatrix}-x^2\\\\ y\\end{pmatrix}=\\begin{pmatrix}-x^2\\\\ (n-1)!y\\end{pmatrix}$이므로\n$$A_nB_nX=\\begin{pmatrix}1&n\\\\ 0&-1\\end{pmatrix}\\begin{pmatrix}-x^2\\\\ (n-1)!y\\end{pmatrix}=\\begin{pmatrix}-x^2+n(n-1)!y\\\\ -(n-1)!y\\end{pmatrix}=\\begin{pmatrix}-5\\\\ -1\\end{pmatrix}$$\n둘째 성분에서 $-(n-1)!y=-1$, 즉 $(n-1)!y=1$이다.\n이를 첫째 성분에 대입하면 $-x^2+n=-5$이므로 $x^2=n+5$이다.\n$n$이 $3$ 이상의 홀수이므로 $n+5$는 $8$ 이상의 짝수이고, $x$는 $2$보다 큰 짝수인 자연수여야 한다.\n따라서 $x$의 최솟값은 $4$이고, 이때 $n+5=4^2=16$이므로 구하는 $n$의 최솟값은 $11$이다. (이때 $y=\\dfrac{1}{10!}$로 실수 $y$가 존재한다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 행렬곱 등식에서 (n-1)!y를 소거해 제곱수 조건을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬곱과 홀짝성·제곱수 조건만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 $n$과 $(-1)^n=1$ 구조를 홀수 $n$과 $(-1)^n=-1$로 전환해 부호 소거 및 짝수 제곱수 추론을 유도했다.",
    "level": "상",
    "primaryMethod": "$n$이 홀수일 때 $(-1)^n=-1$을 적용해 $A_nB_nX$를 계산하고, $(n-1)!y=1$을 대입해 $x^2=n+5$의 짝수 제곱 조건을 푼다.",
    "decisiveStep": "$(-1)^n=-1$과 우변 둘째 성분 $-1$에서 $(n-1)!y=1$을 얻고, $n+5$가 짝수이므로 최소 짝수 $x=4$를 찾는다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬곱과 자연수 제곱 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_FACTORIAL_EQ",
      "templateKey": "TPL_H1_MATRIX_AX_EQ_B_ODD_PARITY",
      "why": "high1.json H1-RPM-202: 짝수 n 조건을 홀수 n으로 바꾸어 (-1)^n=-1 부호 처리와 짝수 제곱수 조건 유도"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$n$의 값 중 최솟값을"
          }
        ],
        "method": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "A_nB_nX=\\begin{pmatrix}1&n\\\\ 0&-1\\end{pmatrix}\\begin{pmatrix}-x^2\\\\ (n-1)!y\\end{pmatrix}",
            "evidenceType": "IMPLIED",
            "justification": "결합법칙 순서대로 B_nX를 먼저 계산한 뒤 A_n을 곱함"
          }
        ],
        "given": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "첫째 성분에 대입하면"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "홀수인 자연수 $n$"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "정원 제약과 조합 분할",
    "tags": [
      "서술형",
      "경우의 수",
      "조합"
    ],
    "content": "<strong>서술형 4. [6점]</strong><br>순천랜드 놀이공원의 놀이기구 $A, B, C$는 최대 탑승 인원이 각각 $3$명, $3$명, $4$명이다. 모든 놀이기구에 어른 없이 어린이만 탑승할 수 없고, 탑승 순서와 자리 배치는 고려하지 않을 때, 어른 $3$명과 어린이 $4$명이 동시에 놀이기구에 탑승하는 방법의 수를 구하는 과정을 서술하시오. (단, 비어 있는 놀이기구가 있을 수 있다.)",
    "choices": [],
    "answer": "$432$",
    "solution": "놀이기구 $A, B, C$에 탑승하는 어른의 수를 각각 $a, b, c$라 하면 $a+b+c=3$이고, 어른이 탄 기구들의 남은 좌석 합이 $4$ 이상이어야 어린이 $4$명이 모두 탈 수 있다.\n어른이 $1$개 기구에 모두 타면($a=3$, $b=3$, $c=3$ 중 하나) 남은 좌석이 최대 $1$석뿐이므로 불가능하다.\n또 $C$에 어른이 없고 $A,B$에만 나누어 타는 $(1,2,0)$, $(2,1,0)$도 불가능하다.\n$C$에는 어린이만 탈 수 없고, $A,B$의 전체 정원 $3+3=6$에서 어른 $3$명의 자리를 빼면 어린이 좌석은 $3$개뿐이기 때문이다.\n따라서 가능한 어른 인원 분포 $(a, b, c)$는 다음 $5$가지이다.\n(i) $(0, 1, 2)$: 어른 배치는 ${}_{3}\\mathrm{C}_{1}=3$가지이고, 남은 좌석 $(0, 2, 2)$에 어린이 $4$명을 배정하면 $B, C$에 $2$명씩 타야 하므로 ${}_{4}\\mathrm{C}_{2}=6$가지이다. 따라서 $3\\times 6=18$가지이다.\n(ii) $(1, 0, 2)$: 대칭에 의해 $18$가지이다.\n(iii) $(0, 2, 1)$: 어른 배치는 ${}_{3}\\mathrm{C}_{2}=3$가지이고, 남은 좌석 $(0, 1, 3)$에 어린이 $4$명을 배정하면 $B$에 $1$명, $C$에 $3$명이 타야 하므로 ${}_{4}\\mathrm{C}_{1}=4$가지이다. 따라서 $3\\times 4=12$가지이다.\n(iv) $(2, 0, 1)$: 대칭에 의해 $12$가지이다.\n(v) $(1, 1, 1)$: 어른 배치는 $3!=6$가지이고, 남은 좌석은 $(2, 2, 3)$이다. 어린이 $4$명을 $A, B, C$에 제한 없이 배정하는 $3^4=81$가지에서 정원 초과를 뺀다. 한 기구에 $4$명이 타는 경우는 $3$가지이고, $A$ 또는 $B$에 $3$명이 타는 경우는 각각 ${}_{4}\\mathrm{C}_{3}\\times 2=8$가지씩 $16$가지이므로 어린이를 배정하는 방법은 $81-3-16=62$가지이다. 따라서 $6\\times 62=372$가지이다.\n그러므로 구하는 방법의 수는 $18+18+12+12+372=432$가지이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정원 제한과 어른 동승 조건을 어른 인원수 분포별 경우 분류와 조합·여사건으로 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "5개 분포별 조합 계산과 합산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "어른 4명·어린이 3명 구조를 어른 3명·어린이 4명과 정원 $(3, 3, 4)$로 역전시켜 $(1,1,1)$ 여사건 정원 초과 판별을 핵심 단계로 만들었다.",
    "level": "최상",
    "primaryMethod": "어른 $3$명의 탑승 분포 $(a,b,c)$ 중 어린이 $4$명을 수용할 수 있는 $5$가지 분포로 나누어 조합과 여사건으로 각 경우를 계산해 합산한다.",
    "decisiveStep": "$(1, 1, 1)$ 분포에서 남은 좌석 $(2, 2, 3)$에 $4$명을 넣을 때 전체 $3^4$에서 정원 초과($4$명 몰림 $3$가지, $A$·$B$에 $3$명 $16$가지)를 여사건으로 뺀다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "정원 제약 탑승 배정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMB_CAPACITY_ASSIGN",
      "templateKey": "TPL_H1_ADULT3_CHILD4_RIDE_ASSIGN",
      "why": "high1.json H1-RPM-194: 어른 3명·어린이 4명 및 정원 (3,3,4)로 인원 역할을 교차 전환"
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
            "quote": "어른 $3$명과 어린이 $4$명"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "가능한 어른 인원 분포 $(a, b, c)$는 다음 $5$가지이다.",
            "evidenceType": "IMPLIED",
            "justification": "어른 인원수 분포에 따른 5가지 배반 분할"
          }
        ],
        "given": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_{4}\\mathrm{C}_{2}=6"
          }
        ],
        "condition": [
          {
            "term": "여사건",
            "src": "solution",
            "quote": "81-3-16=62"
          }
        ]
      }
    },
    "hold": ""
  }
];
