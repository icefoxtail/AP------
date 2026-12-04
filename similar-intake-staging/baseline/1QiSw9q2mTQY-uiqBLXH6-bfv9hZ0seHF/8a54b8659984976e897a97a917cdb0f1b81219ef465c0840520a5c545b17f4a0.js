/* 2025학년도 매산고 고1 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "25_매산고_1학기_기말_고1_유사2";
window.examDisplayTitle = "25_매산고_1학기_기말_고1_유사2";
window.examMeta = {
  stem: "25_매산고_1학기_기말_고1_유사2",
  sourceArchiveFile: "original/high/h1/1final/2025/25_매산고_1학기_기말_고1_기출c.js",
  examFolder: "1final",
  grade: "고1",
  curriculum: "2022",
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
    "category": "순열과 계승",
    "tags": [
      "객관식",
      "순열",
      "자연수"
    ],
    "content": "등식 ${}_{n}\\mathrm{P}_{2}-3!=50$을 만족시키는 자연수 $n$의 값은? (단, $n\\ge 2$) [3.8점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$3!=3\\times 2\\times 1=6$이므로 ${}_{n}\\mathrm{P}_{2}=50+6=56$이다.\n$n(n-1)=56=8\\times 7$이고 $n\\ge 2$인 자연수이므로 $n=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열과 계승의 차가 주어진 등식에서 자연수 n을 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순열 정의식과 연속 두 자연수 곱 분해만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 식 값 계산에서 순열과 계승의 차가 주어졌을 때 미지수 $n$을 역산하는 방정식으로 전환했다.",
    "level": "하",
    "primaryMethod": "$3!=6$을 우변으로 이항해 $n(n-1)=56$을 얻고 연속한 두 자연수의 곱 $8\\times 7$로 $n=8$을 구한다.",
    "decisiveStep": "$n(n-1)=56=8\\times 7$에서 $n=8$을 즉시 찾는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "순열의 수 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERMUTATION_CALC",
      "templateKey": "TPL_H1_NP2_MINUS_FACT_EQ",
      "why": "high1.json H1-RPM-192: 단순 순열·계승 합 계산에서 자연수 n 역산 방정식으로 전환"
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
            "src": "stem",
            "quote": "등식 ${}_{n}\\mathrm{P}_{2}-3!=50$을 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "순열 정의식을 대입해 이차방정식을 품"
          }
        ],
        "given": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "8\\times 7"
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
      "행렬의 성분"
    ],
    "content": "행렬 $A=\\begin{pmatrix}1&0\\\\ 2&-1\\\\ 3&4\\end{pmatrix}$이 $m\\times n$ 행렬이고, 행렬 $A$의 $(3, 2)$ 성분을 $k$라 할 때, $m+n+k$의 값은? [3.8점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "행렬 $A$는 행이 $3$개, 열이 $2$개이므로 $m=3$, $n=2$이다.\n또한 $3$행 $2$열의 성분은 $k=4$이다.\n따라서 $m+n+k=3+2+4=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "3x2 행렬의 크기와 특정 성분을 읽어 더하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행·열 개수와 성분 판독만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $m\\times n$ 꼴 표기에서 행 수, 열 수, 특정 성분의 합을 구하도록 목표를 확장했다.",
    "level": "하",
    "primaryMethod": "$3\\times 2$ 행렬에서 $m=3, n=2$와 $(3, 2)$ 성분 $k=4$를 읽어 $m+n+k$를 계산한다.",
    "decisiveStep": "행($3$)과 열($2$)의 순서를 헷갈리지 않고 $(3,2)$ 성분 $4$를 더한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 뜻",
      "l4": "m×n 행렬과 성분"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_ORDER",
      "templateKey": "TPL_H1_MATRIX_DIM_PLUS_ENTRY",
      "why": "high1.json H1-RPM-198: 행·열 크기 판독에 특정 성분 판독을 결합한 확인 문항"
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
            "src": "solution",
            "quote": "m+n+k=3+2+4=9"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬 $A=\\begin{pmatrix}1&0\\\\ 2&-1\\\\ 3&4\\end{pmatrix}$이 $m\\times n$ 행렬이고",
            "evidenceType": "IMPLIED",
            "justification": "행렬 크기와 특정 성분 위치를 순서쌍으로 판독"
          }
        ],
        "given": [],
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
    "points": 3.9,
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
    "category": "행렬의 실수배와 뺄셈",
    "tags": [
      "객관식",
      "행렬",
      "실수배"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}2&-1\\\\ 3&0\\end{pmatrix}$, $B=\\begin{pmatrix}1&3\\\\ -2&4\\end{pmatrix}$에 대하여 행렬 $2A-B$의 모든 성분의 합은? [3.9점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$2A-B=2\\begin{pmatrix}2&-1\\\\ 3&0\\end{pmatrix}-\\begin{pmatrix}1&3\\\\ -2&4\\end{pmatrix}=\\begin{pmatrix}4-1&-2-3\\\\ 6-(-2)&0-4\\end{pmatrix}=\\begin{pmatrix}3&-5\\\\ 8&-4\\end{pmatrix}$이다.\n따라서 모든 성분의 합은 $3+(-5)+8+(-4)=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 실수배와 뺄셈 후 모든 성분의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대응 성분 연산과 덧셈만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $A-B$ 성분 합에서 실수배를 결합한 $2A-B$ 성분 합으로 연산 단계를 확장했다.",
    "level": "하",
    "primaryMethod": "$A$에 $2$를 실수배한 뒤 $B$의 성분을 빼서 $2A-B$를 구하고 네 성분을 더한다.",
    "decisiveStep": "$(2, 1)$ 성분 $6-(-2)=8$의 부호 계산을 정확히 처리해 합을 구한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 덧셈과 뺄셈",
      "l4": "실수배와 뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_SUB_SUM",
      "templateKey": "TPL_H1_MATRIX_2A_MINUS_B_SUM",
      "why": "high1.json H1-RPM-200: 단순 A-B에서 실수배가 결합된 2A-B의 성분 합으로 전환"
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
            "quote": "두 행렬",
            "evidenceType": "IMPLIED",
            "justification": "실수배와 대응 성분 뺄셈 적용"
          }
        ],
        "given": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "6-(-2)"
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
    "points": 4.0,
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
    "category": "조건이 있는 조합",
    "tags": [
      "객관식",
      "경우의 수",
      "조합"
    ],
    "content": "수학 동아리의 회원 모집에 남학생 $5$명, 여학생 $5$명이 지원하였다. 이 지원자 중에서 남학생 $2$명, 여학생 $3$명을 뽑되, 특정 여학생 A는 반드시 포함하여 뽑는 경우의 수는? [4.0점]",
    "choices": [
      "$30$",
      "$40$",
      "$45$",
      "$50$",
      "$60$"
    ],
    "answer": "⑤",
    "solution": "남학생 $5$명 중에서 $2$명을 뽑는 경우의 수는 ${}_{5}\\mathrm{C}_{2}=\\dfrac{5\\times 4}{2\\times 1}=10$이다.\n여학생은 특정 여학생 A를 이미 포함하였으므로 나머지 $4$명 중에서 $2$명을 뽑으면 되고, 그 경우의 수는 ${}_{4}\\mathrm{C}_{2}=\\dfrac{4\\times 3}{2\\times 1}=6$이다.\n따라서 곱의 법칙에 의하여 구하는 경우의 수는 $10\\times 6=60$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "남학생 조합과 특정 1명을 포함한 여학생 조합을 곱하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 계산과 곱의 법칙만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 집단 뽑기에 '특정 여학생 A 필수 포함' 조건을 추가해 선택 인원 축소를 적용하도록 발전시켰다.",
    "level": "하",
    "primaryMethod": "남학생 ${}_{5}\\mathrm{C}_{2}=10$과 여학생 A를 미리 뽑아두고 남은 $4$명 중 $2$명을 뽑는 ${}_{4}\\mathrm{C}_{2}=6$을 곱한다.",
    "decisiveStep": "특정 $1$명이 이미 선택되었으므로 여학생 선택을 ${}_{5}\\mathrm{C}_{3}$이 아닌 ${}_{4}\\mathrm{C}_{2}$로 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "특정 원소 포함 조합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMB_TWO_GROUPS",
      "templateKey": "TPL_H1_SELECT_BOYS_GIRLS_FIXED_1",
      "why": "high1.json H1-RPM-194: 단순 남녀 조합 곱에 특정 학생 1명 필수 포함 조건 추가"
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
            "quote": "{}_{5}\\mathrm{C}_{2}=\\dfrac{5\\times 4}{2\\times 1}=10"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "곱의 법칙에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "남학생 $5$명, 여학생 $5$명"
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
    "points": 4.1,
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
    "category": "연립일차부등식과 정수해",
    "tags": [
      "객관식",
      "연립부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases} 3x-1\\ge x-5\\\\ 5-x>2x-4\\end{cases}$을 만족시키는 모든 정수 $x$의 제곱의 합은? [4.1점]",
    "choices": [
      "$10$",
      "$5$",
      "$6$",
      "$8$",
      "$14$"
    ],
    "answer": "①",
    "solution": "첫째 부등식은 $2x\\ge -4$이므로 $x\\ge -2$이다.\n둘째 부등식은 $9>3x$이므로 $x<3$이다.\n따라서 공통 범위는 $-2\\le x<3$이고, 이를 만족시키는 정수 $x$는 $-2, -1, 0, 1, 2$이다.\n구하는 제곱의 합은 $(-2)^2+(-1)^2+0^2+1^2+2^2=4+1+0+1+4=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 일차부등식의 공통 범위 속 정수들의 제곱합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식 풀이와 정수 제곱합 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수해의 개수를 묻던 원형에서 모든 정수해의 제곱의 합을 구하도록 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "두 부등식을 풀어 $-2\\le x<3$을 얻고, 속하는 정수 $-2, -1, 0, 1, 2$의 제곱을 더한다.",
    "decisiveStep": "$-2$ 포함, $3$ 제외를 구분해 $5$개 정수의 제곱합 $10$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립일차부등식",
      "l4": "연립부등식 정수해 제곱합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_LINEAR_INEQ_COUNT",
      "templateKey": "TPL_H1_TWO_LINEAR_INEQ_INT_SQ_SUM",
      "why": "high1.json H1-RPM-157: 정수 개수에서 정수 제곱의 합으로 목표 전환"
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
            "term": "정수해",
            "src": "solution",
            "quote": "정수 $x$는 $-2, -1, 0, 1, 2$"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-2\\le x<3"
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
    "points": 4.2,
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
    "category": "대칭형 연립이차방정식",
    "tags": [
      "객관식",
      "연립방정식",
      "판별식"
    ],
    "content": "연립방정식 $\\begin{cases} x+y+xy=5k\\\\ 2(x+y)-xy=4k\\end{cases}$가 오직 한 쌍의 실수 해를 갖도록 하는 양수 $k$의 값이 $\\dfrac{q}{p}$일 때, $p+q$의 값은? (단, $p, q$는 서로소인 자연수이다.) [4.2점]",
    "choices": [
      "$17$",
      "$13$",
      "$15$",
      "$19$",
      "$21$"
    ],
    "answer": "①",
    "solution": "두 식을 변끼리 더하면 $3(x+y)=9k$이므로 $x+y=3k$이다.\n이를 첫째 식에 대입하면 $3k+xy=5k$이므로 $xy=2k$이다.\n$x, y$는 $t$에 대한 이차방정식 $t^2-3kt+2k=0$의 두 근이므로 연립방정식이 오직 한 쌍의 해를 가지려면 이 이차방정식이 중근을 가져야 한다.\n판별식 $D=(-3k)^2-4\\cdot 1\\cdot 2k=9k^2-8k=k(9k-8)=0$이고 $k>0$이므로 $k=\\dfrac{8}{9}$이다.\n따라서 $p=9$, $q=8$이므로 $p+q=9+8=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 연립방정식에서 x+y, xy를 구해 이차방정식 중근 조건을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "가감법 치환과 판별식 D=0 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 일차결합 계수로 $x+y=3k, xy=2k$를 유도해 유일해 조건을 판별하도록 구성했다.",
    "level": "중",
    "primaryMethod": "두 식을 더해 $x+y=3k, xy=2k$를 구한 뒤 $t^2-3kt+2k=0$의 판별식 $D=9k^2-8k=0$을 푼다.",
    "decisiveStep": "유일한 실수 해가 $x=y$인 중근 조건 $D=0$과 동치임을 이용해 $k=\\dfrac{8}{9}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "대칭식 연립방정식 유일해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYM_SYSTEM_UNIQUE_SOL",
      "templateKey": "TPL_H1_SUM_PROD_DISC_ZERO_V2",
      "why": "high1.json H1-RPM-150: 계수 조합 변경으로 9k^2-8k=0 도출"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_NATURAL_NUMBER",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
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
            "quote": "판별식 $D=(-3k)^2-4\\cdot 1\\cdot 2k",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "첫째 식에 대입하면 $3k+xy=5k$"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "서로소인 자연수"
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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-INEQUALITY",
    "conceptClusterKey": "H22-C-06-INEQUALITY",
    "category": "연립일차부등식과 정수해의 합",
    "tags": [
      "객관식",
      "연립부등식",
      "정수해"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases} \\dfrac{x+2}{3}\\le \\dfrac{1}{4}\\\\ 3x>x-a\\end{cases}$을 만족시키는 모든 정수 $x$의 합이 $-9$가 되도록 하는 모든 자연수 $a$의 값의 합은? [4.3점]",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "③",
    "solution": "첫째 부등식은 $4(x+2)\\le 3$에서 $4x\\le -5$, 즉 $x\\le -\\dfrac{5}{4}$이므로 만족시키는 가장 큰 정수는 $-2$이다.\n둘째 부등식은 $2x>-a$에서 $x>-\\dfrac{a}{2}$이다.\n$-2$부터 아래로 연속된 정수들의 합이 $-9$가 되려면 정수해는 $-2, -3, -4$의 $3$개뿐이어야 한다. ($-2+(-3)+(-4)=-9$)\n따라서 $-5\\le -\\dfrac{a}{2}<-4$이므로 양변에 $-2$를 곱하면 $8<a\\le 10$이다.\n이를 만족시키는 자연수 $a$는 $9, 10$이므로 구하는 합은 $9+10=19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고정 상한과 미지수 하한이 있는 연립일차부등식의 정수해 합 조건을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수해 목록 확정과 음수 하한 경계 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "하한이 고정되었던 원형과 반대로 상한을 $x\\le -\\frac{5}{4}$로 고정하고 하한 $-\\frac{a}{2}$의 경계 등호를 판정하게 했다.",
    "level": "중",
    "primaryMethod": "상한 $x\\le -\\dfrac{5}{4}$에서 최대 정수가 $-2$임을 찾고, 합이 $-9$가 되는 정수해 $-2,-3,-4$로부터 $-5\\le -\\dfrac{a}{2}<-4$를 세운다.",
    "decisiveStep": "음수 곱셈 시 부등호 방향이 바뀌어 $8<a\\le 10$이 됨을 정확히 처리해 $a=9, 10$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립일차부등식",
      "l4": "음수 방향 정수해 합 경계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_LINEAR_INT_SUM",
      "templateKey": "TPL_H1_UPPER_FIXED_LOWER_PARAM_SUM",
      "why": "high1.json H1-RPM-158: 하한 고정·상한 미지수 구조를 상한 고정·하한 미지수로 반전"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL_NUMBER",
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
            "quote": "정수해는 $-2, -3, -4$"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-5\\le -\\dfrac{a}{2}<-4"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 $a$"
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
    "points": 4.4,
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
    "category": "절댓값 기호를 포함한 이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "절댓값"
    ],
    "content": "부등식 $|2x+1|\\ge |x^2-4x+7|$을 만족시키는 모든 정수 $x$의 값의 합은? [4.4점]",
    "choices": [
      "$9$",
      "$5$",
      "$7$",
      "$12$",
      "$14$"
    ],
    "answer": "①",
    "solution": "$x^2-4x+7=(x-2)^2+3>0$이므로 모든 실수 $x$에 대하여 $|x^2-4x+7|=x^2-4x+7$이다.\n따라서 부등식은 $|2x+1|\\ge x^2-4x+7$과 같다.\n(i) $2x+1\\ge x^2-4x+7$일 때: $x^2-6x+6\\le 0$이므로 근의 공식에서 $3-\\sqrt{3}\\le x\\le 3+\\sqrt{3}$이다. $1<\\sqrt{3}<2$이므로 이 범위의 정수 $x$는 $2, 3, 4$이다.\n(ii) $2x+1\\le -(x^2-4x+7)$일 때: $x^2-2x+8\\le 0$이고 판별식 $\\dfrac{D}{4}=1-8=-7<0$이므로 해가 없다.\n따라서 만족시키는 정수 $x$는 $2, 3, 4$이므로 합은 $2+3+4=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항상 양수인 이차식의 절댓값을 벗겨 무리수 근 이차부등식의 정수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 부호 판별과 근의 공식·무리수 범위 추정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 인수분해되던 원형에서 근의 공식으로 무리수 경계 $3\\pm\\sqrt{3}$ 사이의 정수를 찾도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "$x^2-4x+7>0$을 확인해 $|2x+1|\\ge x^2-4x+7$을 두 부등식으로 나누어 풀고 $3\\pm\\sqrt{3}$ 사이의 정수를 구한다.",
    "decisiveStep": "근의 공식 해 $3-\\sqrt{3}\\le x\\le 3+\\sqrt{3}$에서 $1.7<\\sqrt{3}<1.8$을 이용해 정수 $2, 3, 4$를 가려낸다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "이차부등식",
      "l4": "항양수 이차식과 절댓값 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABS_QUAD_INEQ",
      "templateKey": "TPL_H1_ABS_LIN_GE_POS_QUAD_IRR",
      "why": "high1.json H1-RPM-167: 인수분해 해 대신 무리수 근 3±√3 범위 정수 판별을 결합"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_INTEGER",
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
            "quote": "|2x+1|\\ge |x^2-4x+7|"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(x-2)^2+3>0",
            "evidenceType": "IMPLIED",
            "justification": "우변 이차식이 항상 양수임을 보여 절댓값을 제거"
          }
        ],
        "given": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=1-8=-7<0$"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "2+3+4=9"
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
    "points": 4.4,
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
    "category": "항상 성립하는 부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "판별식"
    ],
    "content": "부등식 $(k-3)x^2-2(k-3)x-k-1<0$이 모든 실수 $x$에 대하여 성립하도록 하는 정수 $k$의 최댓값과 최솟값의 합은? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "(i) $k=3$일 때: 주어진 부등식은 $-4<0$이 되어 모든 실수 $x$에 대하여 항상 성립한다.\n(ii) $k\\ne 3$일 때: 이차부등식이 항상 음수가 되려면 최고차항 계수 $k-3<0$ ($k<3$)이고 판별식 $\\dfrac{D}{4}=(k-3)^2-(k-3)(-k-1)=(k-3)(2k-2)<0$이어야 한다.\n따라서 $1<k<3$이다.\n(i), (ii)를 합치면 $1<k\\le 3$이므로 정수 $k$는 $2, 3$이다.\n그러므로 최댓값 $3$과 최솟값 $2$의 합은 $3+2=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 계수 0 여부 분류와 항상 음수인 이차부등식 조건을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k=3 예외 확인과 판별식 인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 실수에 대해 $>0$이던 원형을 $<0$으로 반전해 최고차항 음수 조건과 상수부등식 예외를 판별하게 했다.",
    "level": "중",
    "primaryMethod": "$k=3$일 때 $-4<0$으로 성립함을 확인하고, $k<3$일 때 $\\dfrac{D}{4}<0$을 풀어 $1<k\\le 3$을 얻는다.",
    "decisiveStep": "부등호 방향이 $<0$이므로 $k-3<0$과 $D<0$을 적용하고 $k=3$을 누락 없이 포함한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "이차부등식",
      "l4": "항상 음수인 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ALWAYS_TRUE_INEQ",
      "templateKey": "TPL_H1_ALWAYS_NEG_LEAD_ZERO",
      "why": "high1.json H1-RPM-169: 항상 양수(>0) 조건을 항상 음수(<0) 조건으로 반전"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_INTEGER",
      "COND_NEGATIVE",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(k-3)^2-(k-3)(-k-1)"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$k=3$일 때",
            "evidenceType": "IMPLIED",
            "justification": "이차항 계수가 0인 경우와 0이 아닌 경우로 분류"
          }
        ],
        "given": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(k-3)(2k-2)<0"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합은?"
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
    "points": 4.5,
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
      "자릿수"
    ],
    "content": "'3·6·9 게임'은 참가자들이 돌아가며 자연수를 $1$부터 차례로 말하되 숫자 $3, 6, 9$가 들어가 있는 수는 말하지 않는 게임이다. $1$부터 $500$까지의 자연수 중에서 **말해야 하는** 수의 개수는? [4.5점]",
    "choices": [
      "$190$",
      "$192$",
      "$194$",
      "$196$",
      "$198$"
    ],
    "answer": "④",
    "solution": "말해야 하는 수는 숫자 $3, 6, 9$가 전혀 들어가지 않는 수이므로 사용 가능한 숫자는 $0, 1, 2, 4, 5, 7, 8$의 $7$개이다.\n(i) 한 자리 수($1\\sim 9$): $0$을 제외한 $6$개\n(ii) 두 자리 수($10\\sim 99$): 십의 자리 $6$가지, 일의 자리 $7$가지이므로 $6\\times 7=42$개\n(iii) $100\\sim 299$: 백의 자리 $\\{1, 2\\}$($2$가지) $\\times 7\\times 7=98$개\n(iv) $300\\sim 399$: 백의 자리가 $3$이므로 $0$개\n(v) $400\\sim 499$: 백의 자리 $\\{4\\}$($1$가지) $\\times 7\\times 7=49$개\n(vi) $500$: $5, 0, 0$ 모두 해당하므로 $1$개\n따라서 말해야 하는 수의 개수는 $6+42+98+49+1=196$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "1부터 500까지 중 3, 6, 9를 포함하지 않는 자연수를 자릿수별로 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "자릿수 구간별 경우 분류와 곱의 법칙 합산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "말하지 않아야 하는 수 대신 직접 말해야 하는 수를 세도록 질문을 바꾸고 상한을 $500$으로 설정했다.",
    "level": "중",
    "primaryMethod": "사용 가능한 $7$개 숫자 $\\{0,1,2,4,5,7,8\\}$로 $1\\sim 500$ 범위를 한 자리, 두 자리, $100\\sim 299$, $400\\sim 499$, $500$으로 나누어 직접 센다.",
    "decisiveStep": "$300$번대 전체가 제외됨과 $500$ 단독 $1$개를 정확히 구분해 합산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "금지 숫자 제외 자연수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_369_COMPLEMENT",
      "templateKey": "TPL_H1_ALLOWED_DIGITS_UP_TO_500",
      "why": "high1.json H1-RPM-189: 말하지 않아야 하는 수에서 말해야 하는 수로 질문 방향 전환"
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
            "quote": "$1$부터 $500$까지의 자연수"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$100\\sim 299$:",
            "evidenceType": "IMPLIED",
            "justification": "자릿수와 300번대 공백을 기준으로 구간 분할"
          }
        ],
        "given": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "6\\times 7=42"
          }
        ],
        "condition": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "6+42+98+49+1=196"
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
    "points": 4.6,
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
    "category": "행렬의 교환법칙과 거듭제곱",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "두 실수 $x, y$에 대하여 두 행렬 $A=\\begin{pmatrix}1&x\\\\ -1&0\\end{pmatrix}$, $B=\\begin{pmatrix}0&y\\\\ 1&x\\end{pmatrix}$가 $(A+B)^2=A^2+2AB+B^2$을 만족시킬 때, 행렬 $A^3+B^3$의 모든 성분의 합은? [4.6점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "③",
    "solution": "$(A+B)^2=A^2+AB+BA+B^2=A^2+2AB+B^2$이므로 $AB=BA$가 성립한다.\n$AB=\\begin{pmatrix}1&x\\\\ -1&0\\end{pmatrix}\\begin{pmatrix}0&y\\\\ 1&x\\end{pmatrix}=\\begin{pmatrix}x&y+x^2\\\\ 0&-y\\end{pmatrix}$, $BA=\\begin{pmatrix}0&y\\\\ 1&x\\end{pmatrix}\\begin{pmatrix}1&x\\\\ -1&0\\end{pmatrix}=\\begin{pmatrix}-y&0\\\\ 1-x&x\\end{pmatrix}$이다.\n성분 비교에서 $0=1-x \\implies x=1$이고, $x=-y \\implies y=-1$이다.\n따라서 $A=\\begin{pmatrix}1&1\\\\ -1&0\\end{pmatrix}$, $B=\\begin{pmatrix}0&-1\\\\ 1&1\\end{pmatrix}$이다.\n$A^2=\\begin{pmatrix}0&1\\\\ -1&-1\\end{pmatrix}$, $A^3=\\begin{pmatrix}-1&0\\\\ 0&-1\\end{pmatrix}=-E$이고, $B^2=\\begin{pmatrix}-1&-1\\\\ 1&0\\end{pmatrix}$, $B^3=\\begin{pmatrix}-1&0\\\\ 0&-1\\end{pmatrix}=-E$이다.\n그러므로 $A^3+B^3=-2E=\\begin{pmatrix}-2&0\\\\ 0&-2\\end{pmatrix}$이고, 모든 성분의 합은 $-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 곱셈 공식 성립 조건에서 AB=BA를 유도하고 A^3+B^3을 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교환성 조건 연립방정식과 세제곱 행렬 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식 조건을 완전제곱식 $(A+B)^2=A^2+2AB+B^2$으로 바꾸고 $A^3+B^3$의 합을 구하게 했다.",
    "level": "상",
    "primaryMethod": "$(A+B)^2=A^2+2AB+B^2$에서 $AB=BA$를 유도해 $x=1, y=-1$을 구하고 $A^3=-E, B^3=-E$를 계산한다.",
    "decisiveStep": "$A^3=-E$와 $B^3=-E$를 직접 구해 $A^3+B^3=-2E$로 단순화한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "교환법칙 조건과 세제곱 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_COMMUTE_CUBE",
      "templateKey": "TPL_H1_MATRIX_SUM_SQ_COMMUTE_CUBE",
      "why": "high1.json H1-RPM-203: 합차공식 대신 완전제곱식 조건과 A^3+B^3=-2E 구조로 전환"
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
            "term": "행렬곱",
            "src": "solution",
            "quote": "AB=BA$가 성립한다"
          }
        ],
        "method": [
          {
            "term": "상등",
            "src": "solution",
            "quote": "성분 비교에서",
            "evidenceType": "IMPLIED",
            "justification": "AB와 BA의 대응 성분을 비교해 x, y 결정"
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
    "points": 4.6,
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
    "category": "행렬의 곱셈과 이차식",
    "tags": [
      "객관식",
      "행렬",
      "최솟값"
    ],
    "content": "실수 $x, y$가 $\\begin{cases} \\begin{pmatrix}x&y\\end{pmatrix}\\begin{pmatrix}2&1\\\\ 2&-2\\end{pmatrix}\\begin{pmatrix}x\\\\ y\\end{pmatrix}=0\\\\ \\begin{pmatrix}x&y\\end{pmatrix}\\begin{pmatrix}1&2\\\\ -1&3\\end{pmatrix}\\begin{pmatrix}x\\\\ y\\end{pmatrix}=45\\end{cases}$을 만족시킬 때, $x^2+y^2$의 최솟값은? [4.6점]",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$15$",
      "$45$"
    ],
    "answer": "④",
    "solution": "첫째 식을 전개하면 $\\begin{pmatrix}x&y\\end{pmatrix}\\begin{pmatrix}2x+y\\\\ 2x-2y\\end{pmatrix}=2x^2+3xy-2y^2=(2x-y)(x+2y)=0$이므로 $y=2x$ 또는 $x=-2y$이다.\n둘째 식을 전개하면 $\\begin{pmatrix}x&y\\end{pmatrix}\\begin{pmatrix}x+2y\\\\ -x+3y\\end{pmatrix}=x^2+xy+3y^2=45$이다.\n(i) $y=2x$일 때: $x^2+2x^2+12x^2=15x^2=45 \\implies x^2=3$이므로 $x^2+y^2=5x^2=15$이다.\n(ii) $x=-2y$일 때: $4y^2-2y^2+3y^2=5y^2=45 \\implies y^2=9$이므로 $x^2+y^2=5y^2=45$이다.\n따라서 $x^2+y^2$의 최솟값은 $15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 행렬곱 이차형식을 전개해 인수분해와 대입으로 x^2+y^2의 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬곱 전개와 경우별 최솟값 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값을 묻던 원형에서 $x^2+y^2$의 최솟값을 구하도록 목표를 전환하고 두 행렬 성분을 새로 구성했다.",
    "level": "중",
    "primaryMethod": "첫째 행렬곱을 $(2x-y)(x+2y)=0$으로 인수분해한 뒤 $y=2x$와 $x=-2y$를 둘째 식 $x^2+xy+3y^2=45$에 대입해 비교한다.",
    "decisiveStep": "두 경우의 $x^2+y^2$ 값 $15$와 $45$를 비교해 최솟값 $15$를 고른다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "이차형식 행렬곱 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_QUAD_FORM_SYSTEM",
      "templateKey": "TPL_H1_MATRIX_BILINEAR_MIN_R2",
      "why": "high1.json H1-RPM-202: 최댓값에서 최솟값으로 목표를 전환하고 비대칭 계수 행렬 구성"
    },
    "crossConceptKeys": [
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
            "quote": "$x^2+y^2$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "첫째 식을 전개하면",
            "evidenceType": "IMPLIED",
            "justification": "행벡터-행렬-열벡터 곱을 이차식으로 전개함"
          }
        ],
        "given": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(2x-y)(x+2y)=0"
          }
        ],
        "condition": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$y=2x$일 때"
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
    "points": 4.7,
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
    "category": "색칠하는 경우의 수",
    "tags": [
      "객관식",
      "경우의 수",
      "색칠하기"
    ],
    "content": "여섯 개의 영역 ㉮, ㉯, ㉰, ㉱, ㉲, ㉳로 이루어진 지도가 있다. 중앙의 원형 영역 ㉮를 네 개의 영역 ㉯, ㉰, ㉱, ㉲가 시계 방향으로 고리 모양을 이루며 둘러싸고(㉯-㉰, ㉰-㉱, ㉱-㉲, ㉲-㉯가 인접), 바깥쪽 영역 ㉳는 ㉯, ㉰, ㉱, ㉲ 모두와 인접하지만 ㉮와는 인접하지 않는다. 서로 다른 $5$가지 색의 전부 또는 일부를 사용하여 다음 조건을 만족시키도록 칠하는 경우의 수는? [4.7점]<br><div class='note-box'>(가) 한 영역에는 한 가지 색만 칠하며, 인접한 영역은 서로 다른 색으로 칠한다.<br>(나) 영역 ㉮와 영역 ㉳에는 **같은 색**을 칠한다.</div>",
    "choices": [
      "$360$",
      "$380$",
      "$400$",
      "$420$",
      "$440$"
    ],
    "answer": "④",
    "solution": "영역 ㉮와 영역 ㉳에 같은 색을 칠하는 방법은 $5$가지이다.\n나머지 네 영역 ㉯, ㉰, ㉱, ㉲는 모두 ㉮, ㉳와 인접하므로 ㉮·㉳에 칠한 색을 제외한 $4$가지 색으로 고리 모양을 칠해야 한다.\n(i) ㉯와 ㉱의 색이 같은 경우: ㉯($4$가지), ㉱($1$가지), ㉰($3$가지), ㉲($3$가지)이므로 $4\\times 1\\times 3\\times 3=36$가지이다.\n(ii) ㉯와 ㉱의 색이 다른 경우: ㉯($4$가지), ㉱($3$가지), ㉰($2$가지), ㉲($2$가지)이므로 $4\\times 3\\times 2\\times 2=48$가지이다.\n따라서 구하는 경우의 수는 $5\\times (36+48)=5\\times 84=420$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "6개 영역의 인접 지도(중앙 원형 ㉮, 둘러싼 4개 고리 영역 ㉯·㉰·㉱·㉲, 외곽 영역 ㉳) 도식은 지도 그래프 전용 도형 엔진 미지원으로 발문에 인접 관계를 완결히 서술함",
      "constructionSpec": "동심원 내부 중앙 영역 ㉮, 이를 둘러싼 고리를 4등분한 부채꼴 고리 영역 ㉯, ㉰, ㉱, ㉲, 그리고 외부 영역 ㉳의 경계선과 한글 원문자 라벨을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동색 영역 고정 후 4-고리 영역의 마주보는 두 영역 동색·이색 분류로 푸는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "㉮의 색을 배제하던 조건 (나)를 '㉮와 ㉳가 같은 색'으로 바꾸어 $4$색 고리 색칠로 구조를 전환했다.",
    "level": "중",
    "primaryMethod": "㉮와 ㉳를 같은 색($5$가지)으로 칠하고 남은 $4$가지 색으로 $4$-고리(㉯㉰㉱㉲)를 ㉯·㉱의 동색/이색으로 나누어 칠한다.",
    "decisiveStep": "㉮와 ㉳가 같은 색이므로 고리 영역에서 사용할 수 있는 색이 $4$가지로 줄어듦을 반영한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "동색 조건이 있는 색칠하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COLORING_CYCLE4",
      "templateKey": "TPL_H1_CENTER_OUTER_SAME_RING4",
      "why": "high1.json H1-RPM-191: 배제 조건(나)을 '㉮와 ㉳ 동색' 조건으로 전환"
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
            "quote": "5\\times (36+48)=5\\times 84=420"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "㉯와 ㉱의 색이 같은 경우",
            "evidenceType": "IMPLIED",
            "justification": "대각 영역 동색 여부에 따른 2분할"
          }
        ],
        "given": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "36+48"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "서로 다른 $5$가지 색"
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
    "points": 4.8,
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
    "category": "행렬의 곱셈과 연립방정식",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "이차 정사각행렬 $A$에 대하여 $A\\begin{pmatrix}1\\\\ -1\\end{pmatrix}=\\begin{pmatrix}1\\\\ -2\\end{pmatrix}$, $A^2\\begin{pmatrix}1\\\\ -1\\end{pmatrix}=\\begin{pmatrix}0\\\\ -5\\end{pmatrix}$일 때, 행렬 $A^2-2A$의 모든 성분의 합은? [4.8점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "$A=\\begin{pmatrix}a&b\\\\ c&d\\end{pmatrix}$라 하면 $A\\begin{pmatrix}1\\\\ -1\\end{pmatrix}=\\begin{pmatrix}a-b\\\\ c-d\\end{pmatrix}=\\begin{pmatrix}1\\\\ -2\\end{pmatrix}$이므로 $a-b=1$, $c-d=-2$이다.\n또 $A^2\\begin{pmatrix}1\\\\ -1\\end{pmatrix}=A\\begin{pmatrix}1\\\\ -2\\end{pmatrix}=\\begin{pmatrix}a-2b\\\\ c-2d\\end{pmatrix}=\\begin{pmatrix}0\\\\ -5\\end{pmatrix}$이므로 $a-2b=0$, $c-2d=-5$이다.\n두 식을 연립해 빼면 $b=1, a=2$이고, $d=3, c=1$이므로 $A=\\begin{pmatrix}2&1\\\\ 1&3\\end{pmatrix}$이다.\n$A^2=\\begin{pmatrix}2&1\\\\ 1&3\\end{pmatrix}\\begin{pmatrix}2&1\\\\ 1&3\\end{pmatrix}=\\begin{pmatrix}5&5\\\\ 5&10\\end{pmatrix}$, $2A=\\begin{pmatrix}4&2\\\\ 2&6\\end{pmatrix}$이므로 $A^2-2A=\\begin{pmatrix}1&3\\\\ 3&4\\end{pmatrix}$이다.\n따라서 모든 성분의 합은 $1+3+3+4=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 열벡터 상 조건으로 미정 행렬 A를 연립방정식으로 구한 뒤 A^2-2A를 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 풀이와 행렬 다항식 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준 열벡터를 $\\begin{pmatrix}1\\\\ -1\\end{pmatrix}$로 바꾸고 목표를 행렬 다항식 $A^2-2A$의 성분 합으로 전환했다.",
    "level": "상",
    "primaryMethod": "$A=\\begin{pmatrix}a&b\\\\ c&d\\end{pmatrix}$로 놓고 $A\\begin{pmatrix}1\\\\ -1\\end{pmatrix}$과 $A\\begin{pmatrix}1\\\\ -2\\end{pmatrix}$로 네 성분을 구해 $A^2-2A$를 계산한다.",
    "decisiveStep": "$a-b=1, a-2b=0$과 $c-d=-2, c-2d=-5$를 각각 연립해 $A$를 유일 결정한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬 역산과 이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_VECTOR_CHAIN",
      "templateKey": "TPL_H1_FIND_A_V1_MINUS1_QUAD",
      "why": "high1.json H1-RPM-202: 기준 벡터 (1,-1)로 변경하고 A^3 대신 A^2-2A 성분 합 계산"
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
            "term": "행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $A$"
          }
        ],
        "method": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "A^2=\\begin{pmatrix}2&1\\\\ 1&3\\end{pmatrix}\\begin{pmatrix}2&1\\\\ 1&3\\end{pmatrix}=\\begin{pmatrix}5&5\\\\ 5&10\\end{pmatrix}",
            "evidenceType": "IMPLIED",
            "justification": "행렬을 연립방정식으로 복원한 뒤 제곱 계산"
          }
        ],
        "given": [
          {
            "term": "상등",
            "src": "solution",
            "quote": "a-b=1"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 성분의 합은?"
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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "절댓값 이차함수와 직선의 교점",
    "tags": [
      "객관식",
      "이차함수",
      "절댓값"
    ],
    "content": "$x, y$에 대한 연립방정식 $\\begin{cases} y=x^2-6|x|+5\\\\ y=x+k\\end{cases}$의 서로 다른 실근의 개수가 $4$가 되도록 하는 실수 $k$의 값의 범위가 $\\alpha<k<\\beta$일 때, $\\alpha+\\beta$의 값은? [4.9점]",
    "choices": [
      "$\\dfrac{13}{4}$",
      "$\\dfrac{15}{4}$",
      "$\\dfrac{17}{4}$",
      "$\\dfrac{19}{4}$",
      "$\\dfrac{21}{4}$"
    ],
    "answer": "②",
    "solution": "서로 다른 $4$개의 실근을 가지려면 $x>0$에서 서로 다른 두 실근, $x<0$에서 서로 다른 두 실근을 가져야 한다. ($x=0$이 근이면 교점이 최대 $3$개뿐이다.)\n(i) $x>0$일 때: $x^2-6x+5=x+k \\implies x^2-7x+5-k=0$이 서로 다른 두 양근을 가져야 하므로 $D_1=49-4(5-k)=29+4k>0 \\implies k>-\\dfrac{29}{4}$, 두 근의 곱 $5-k>0 \\implies k<5$이다.\n(ii) $x<0$일 때: $x^2+6x+5=x+k \\implies x^2+5x+5-k=0$이 서로 다른 두 음근을 가져야 하므로 $D_2=25-4(5-k)=5+4k>0 \\implies k>-\\dfrac{5}{4}$, 두 근의 곱 $5-k>0 \\implies k<5$이다.\n두 조건의 공통 범위는 $-\\dfrac{5}{4}<k<5$이므로 $\\alpha=-\\dfrac{5}{4}$, $\\beta=5$이고 $\\alpha+\\beta=-\\dfrac{5}{4}+5=\\dfrac{15}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값을 포함한 이차함수와 직선이 서로 다른 4점에서 만날 실근 조건을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 구간별 판별식과 근의 곱 조건 연립만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축에 접하던 W자 그래프를 $y$축 아래로 내려 음수 하한 $-\\frac{5}{4}$가 나오도록 구조를 변형했다.",
    "level": "상",
    "primaryMethod": "$x>0$과 $x<0$ 각각의 이차방정식이 서로 다른 두 양근·두 음근을 가질 판별식과 두 근의 곱 조건을 연립한다.",
    "decisiveStep": "$x=0$을 지나는 $k=5$를 상한으로, $x<0$ 쪽 접선 조건 $D_2=0$($k=-\\dfrac{5}{4}$)을 하한으로 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수와 직선의 위치 관계",
      "l4": "W자 그래프와 직선 4교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABS_QUAD_LINE_4ROOTS",
      "templateKey": "TPL_H1_W_PARABOLA_LINE_4ROOTS_V2",
      "why": "high1.json H1-RPM-128: 두 극소점이 x축 아래로 내려간 x^2-6|x|+5와 음수 하한 도출"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_VARIABLE_SIGN",
      "CC_SIMULTANEOUS_EQUATION"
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
            "term": "절댓값",
            "src": "stem",
            "quote": "y=x^2-6|x|+5"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "D_2=25-4(5-k)=5+4k>0",
            "evidenceType": "IMPLIED",
            "justification": "음의 구간 포물선과 직선의 접선 조건을 판별식으로 구함"
          }
        ],
        "given": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근의 개수가 $4$"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "두 근의 곱 $5-k>0"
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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "조합의 성질과 방정식",
    "tags": [
      "단답형",
      "조합",
      "자연수"
    ],
    "content": "〈단답형 1〉<br>댄스 경연 대회에 참가 신청서를 제출한 $n$개 팀 중에서 본선 무대에 오를 $n-2$개 팀을 뽑는 경우의 수가 $45$일 때, 자연수 $n$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$10$",
    "solution": "$n$개 팀 중 $n-2$개 팀을 뽑는 경우의 수는 조합의 성질에 의하여 ${}_{n}\\mathrm{C}_{n-2}={}_{n}\\mathrm{C}_{2}=\\dfrac{n(n-1)}{2}$이다.\n$\\dfrac{n(n-1)}{2}=45$에서 $n(n-1)=90=10\\times 9$이므로 자연수 $n=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합의 대칭성을 이용해 nC_{n-2}=45에서 자연수 n을 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 대칭 성질과 연속 두 자연수 곱 분해만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "팀 수와 뽑는 수를 주던 원형에서 뽑는 경우의 수 $45$를 주고 전체 팀 수 $n$을 역산하도록 전환했다.",
    "level": "하",
    "primaryMethod": "조합의 성질 ${}_{n}\\mathrm{C}_{n-2}={}_{n}\\mathrm{C}_{2}$를 적용해 $n(n-1)=90$을 풀어 $n=10$을 구한다.",
    "decisiveStep": "${}_{n}\\mathrm{C}_{n-2}$를 ${}_{n}\\mathrm{C}_{2}$로 바꾸어 $n(n-1)=90=10\\times 9$를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합의 대칭성 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMBINATION_CALC",
      "templateKey": "TPL_H1_COMB_SYMMETRY_FIND_N",
      "why": "high1.json H1-RPM-194: 단순 8C6 계산에서 nC_{n-2}=45의 n 역산으로 전환"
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
            "quote": "자연수 $n$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_{n}\\mathrm{C}_{n-2}={}_{n}\\mathrm{C}_{2}=\\dfrac{n(n-1)}{2}",
            "evidenceType": "IMPLIED",
            "justification": "조합의 여사건 대칭 성질을 적용해 미지수 n을 구함"
          }
        ],
        "given": [],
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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬 거듭제곱의 주기성",
    "tags": [
      "단답형",
      "행렬",
      "행렬곱"
    ],
    "content": "〈단답형 2〉<br>이차 정사각행렬 $A$의 $(i, j)$ 성분 $a_{ij}$가 $a_{ij}=\begin{cases} 1 & (i=1)\\ j-2 & (i=2)\\end{cases}$ ($i=1, 2$, $j=1, 2$)일 때, 행렬 $A+A^2+A^3+\\cdots+A^{2025}$의 모든 성분의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$-2$",
    "solution": "성분 조건에 따라 $a_{11}=1$, $a_{12}=1$, $a_{21}=1-2=-1$, $a_{22}=2-2=0$이므로 $A=\begin{pmatrix}1&1\\ -1&0\\end{pmatrix}$이다.\n거듭제곱을 계산하면 $A^2=\begin{pmatrix}0&1\\ -1&-1\\end{pmatrix}$, $A^3=\begin{pmatrix}-1&0\\ 0&-1\\end{pmatrix}=-E$이다.\n따라서 $A^4=-A$, $A^5=-A^2$, $A^6=E$이므로 $A+A^2+A^3+A^4+A^5+A^6=(A+A^2-E)+(-A-A^2+E)=O$이다.\n$2025=6\times 337+3$이므로 구하는 합은 $A+A^2+A^3=\begin{pmatrix}1&1\\ -1&0\\end{pmatrix}+\begin{pmatrix}0&1\\ -1&-1\\end{pmatrix}+\begin{pmatrix}-1&0\\ 0&-1\\end{pmatrix}=\begin{pmatrix}0&2\\ -2&-2\\end{pmatrix}$이다.\n그러므로 모든 성분의 합은 $0+2+(-2)+(-2)=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 성분 정의로 만든 2x2 행렬의 6주기 거듭제곱 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A^3=-E 도출과 6주기 소거, 나머지 3항 합산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4주기 영행렬($A^2=-E$)이 아닌 6주기($A^3=-E$) 행렬과 $2025$항($\\equiv 3\\pmod 6$) 합을 결합해 나머지 항을 직접 계산하게 했다.",
    "level": "중",
    "primaryMethod": "성분 식으로 $A=\begin{pmatrix}1&1\\ -1&0\\end{pmatrix}$을 구하고 $A^3=-E$로부터 $6$주기 영행렬 소거를 적용해 $A+A^2+A^3$을 구한다.",
    "decisiveStep": "$2025=6\times 337+3$임을 확인해 처음 $3$항 $A+A^2+A^3$만 남긴다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "6주기 행렬 거듭제곱 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_POWER_PERIOD_SUM",
      "templateKey": "TPL_H1_MATRIX_6CYCLE_REM3_SUM",
      "why": "high1.json H1-RPM-202: 4주기(합 0)에서 6주기(나머지 3항) 구조로 확장"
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
            "quote": "이차 정사각행렬 $A$"
          }
        ],
        "method": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "A^3=\begin{pmatrix}-1&0\\ 0&-1\\end{pmatrix}=-E",
            "evidenceType": "IMPLIED",
            "justification": "행렬 거듭제곱을 통해 6주기 순환성을 도출"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 성분의 합을 구하시오."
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
    "points": 6.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "절댓값 이차함수와 부등식",
    "tags": [
      "단답형",
      "이차함수",
      "이차부등식"
    ],
    "content": "〈단답형 3〉<br>최고차항의 계수가 양수인 이차함수 $f(x)$와 최고차항의 계수가 음수인 이차함수 $g(x)$가 다음 조건을 만족시킨다.<br><div class='note-box'>(가) 연립방정식 $\begin{cases} |f(x)|=1\\ |g(x)|=1\\end{cases}$의 서로 다른 실근의 개수는 $3$이고, 세 근의 합은 $9$이다.<br>(나) 방정식 $\\{|f(x)|-1\\}\\{|g(x)|-1\\}=0$의 서로 다른 실근의 개수는 $4$이고, 네 근의 합은 $16$이다.</div>$f(4)<f(3)$일 때, 부등식 $f(x)\\le g(x)$의 해를 구하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{5}{3}\\le x\\le 5$",
    "solution": "$S_f=\\{x:|f(x)|=1\\}$, $S_g=\\{x:|g(x)|=1\\}$이라 하면 $|S_f|+|S_g|=|S_f\\cup S_g|+|S_f\\cap S_g|=4+3=7$이다.\n두 집합의 원소 개수는 각각 $4$ 이하이고 $3$ 이상이므로 $\\{|S_f|, |S_g|\\}=\\{3, 4\\}$이다.\n만약 $|S_f|=3$이면 $f$의 최솟값이 $-1$이고 $f$의 대칭축 $h_f$에 대하여 $3h_f=9 \\implies h_f=3$이므로 $f(4)>f(3)$이 되어 $f(4)<f(3)$에 모순이다.\n따라서 $|S_f|=4$, $|S_g|=3$이고 $S_g\\subset S_f$이다.\n$S_f$의 네 근의 합이 $16$이므로 $f$의 대칭축은 $h_f=\\dfrac{16}{4}=4$이고, $S_f\\setminus S_g$의 유일한 원소는 $16-9=7$이다.\n대칭축 $x=4$에 대하여 $7$과 대칭인 근은 $1$이므로 $1\\in S_g$이다.\n한편 $|S_g|=3$이고 세 근의 합이 $9$이므로 $g$의 대칭축은 $h_g=\\dfrac{9}{3}=3$이고 $3\\in S_g$이다. 따라서 $S_g=\\{1, 3, 5\\}$, $S_f=\\{1, 3, 5, 7\\}$이다.\n$f(x)=a(x-4)^2+c$ ($a>0$)라 하면 $f(7)=9a+c=1$, $f(5)=a+c=-1$이므로 $8a=2 \\implies a=\\dfrac{1}{4}$, $c=-\\dfrac{5}{4}$이다.\n$g(x)=b(x-3)^2+1$ ($b<0$)라 하면 $g(1)=4b+1=-1$이므로 $b=-\\dfrac{1}{2}$이다.\n$f(x)\\le g(x)$는 $\\dfrac{1}{4}(x-4)^2-\\dfrac{5}{4}\\le -\\dfrac{1}{2}(x-3)^2+1$이고 양변에 $4$를 곱하면\n$$(x-4)^2-5\\le -2(x-3)^2+4 \\implies 3x^2-20x+25\\le 0 \\implies (3x-5)(x-5)\\le 0$$\n따라서 구하는 해는 $\\dfrac{5}{3}\\le x\\le 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 방정식 해집합의 포함배제와 이차함수 대칭성을 결합해 부등식을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해집합 크기 판별과 대칭축 복원, 이차부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 대칭축을 $x=4, x=3$으로, 근 집합을 $\\{1, 3, 5, 7\\}$로 새로 역설계하고 $f(4)<f(3)$으로 집합 크기를 확정하도록 구성했다.",
    "level": "최상",
    "primaryMethod": "$|S_f|+|S_g|=7$과 $f(4)<f(3)$으로 $|S_f|=4, |S_g|=3$을 확정하고, 두 대칭축 $h_f=4, h_g=3$으로 $S_f, S_g$와 두 식을 복원한다.",
    "decisiveStep": "$S_f\\setminus S_g=\\{16-9\\}=\\{7\\}$과 $h_f=4$ 대칭점 $1\\in S_g$로부터 $S_g=\\{1, 3, 5\\}$를 결정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차부등식",
      "l4": "절댓값 해집합 대칭성 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABS_QUAD_SET_SYMMETRY",
      "templateKey": "TPL_H1_TWO_QUAD_ABS1_3AND4_ROOTS_V2",
      "why": "high1.json H1-RPM-166: 대칭축 위치와 단조성 조건 f(4)<f(3)을 새로 설계해 두 함수 완전 재구성"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_POSITIVE_REAL",
      "COND_NEGATIVE",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차부등식",
            "src": "solution",
            "quote": "3x^2-20x+25\\le 0"
          }
        ],
        "method": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "대칭축은 $h_f=\\dfrac{16}{4}=4$",
            "evidenceType": "IMPLIED",
            "justification": "이차함수 대칭성을 이용해 해집합 원소를 복원"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|f(x)|=1"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(3x-5)(x-5)\\le 0"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_BASIC",
    "conceptClusterKey": "H22-C-04-COMPLEX_BASIC",
    "category": "사차방정식의 켤레근",
    "tags": [
      "서술형",
      "사차방정식",
      "켤레근"
    ],
    "content": "〈서술형 1〉<br>사차방정식 $x^4+ax^3+bx^2+cx+d=0$이 $\\sqrt{2}+\\sqrt{3}i$를 근으로 가질 때, 유리수 $a, b, c, d$에 대하여 $a+b+c+d$의 값을 구하는 과정을 서술하시오. (단, $i=\\sqrt{-1}$) [10점]",
    "choices": [],
    "answer": "$27$",
    "solution": "계수 $a, b, c, d$가 모두 유리수이므로 한 근이 $\\sqrt{2}+\\sqrt{3}i$이면 복소수 켤레근 성질에 의하여 $\\sqrt{2}-\\sqrt{3}i$도 근이다.\n또한 유리수 계수 방정식에서 무리수 $\\sqrt{2}$에 대한 켤레근 성질에 의하여 $-\\sqrt{2}+\\sqrt{3}i$, $-\\sqrt{2}-\\sqrt{3}i$도 모두 근이다.\n$\\sqrt{2}\\pm\\sqrt{3}i$를 두 근으로 하는 이차식은 $(x-\\sqrt{2})^2+3=x^2-2\\sqrt{2}x+5$이고, $-\\sqrt{2}\\pm\\sqrt{3}i$를 두 근으로 하는 이차식은 $(x+\\sqrt{2})^2+3=x^2+2\\sqrt{2}x+5$이다.\n따라서 사차방정식 좌변은\n$$(x^2-2\\sqrt{2}x+5)(x^2+2\\sqrt{2}x+5)=(x^2+5)^2-8x^2=x^4+2x^2+25$$\n계수를 비교하면 $a=0$, $b=2$, $c=0$, $d=25$이므로 $a+b+c+d=0+2+0+25=27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 계수 사차방정식의 무리수·복소수 4개 켤레근으로 계수 합을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4개 켤레근 이차식 곱과 합차공식 전개만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수부가 정수 $i$였던 원형에서 실수부·허수부 모두 무리수인 $\\sqrt{2}+\\sqrt{3}i$로 확장했다.",
    "level": "중",
    "primaryMethod": "유리수 계수 조건에서 네 켤레근 $\\pm\\sqrt{2}\\pm\\sqrt{3}i$를 구해 두 이차식 $(x^2+5\\mp 2\\sqrt{2}x)$의 곱을 합차공식으로 전개한다.",
    "decisiveStep": "$(x^2+5)^2-8x^2$으로 전개해 유리수 계수 $a=0, b=2, c=0, d=25$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "유리수 계수 사차방정식 켤레근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUARTIC_CONJUGATE_ROOTS",
      "templateKey": "TPL_H1_SURD_COMPLEX_4CONJUGATES_V2",
      "why": "high1.json H1-RPM-143: 허수부에도 무리수(√3i)를 도입한 4켤레근 사차식 복원"
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
            "term": "곱",
            "src": "solution",
            "quote": "(x^2-2\\sqrt{2}x+5)(x^2+2\\sqrt{2}x+5)=(x^2+5)^2-8x^2",
            "evidenceType": "IMPLIED",
            "justification": "네 켤레근이 만드는 두 이차식의 곱을 합차공식으로 전개"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "solution",
            "quote": "a+b+c+d=0+2+0+25=27"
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
    "points": 10.0,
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
    "category": "포함배제와 서로소 조합",
    "tags": [
      "서술형",
      "조합",
      "서로소"
    ],
    "content": "〈서술형 2〉<br>$1$부터 $90$까지의 자연수가 각각 하나씩 적힌 $90$장의 카드가 들어 있는 주머니에서 두 장의 카드를 동시에 꺼낼 때, 다음 조건을 만족시키는 경우의 수를 구하는 과정을 서술하시오. [10점]<br><div class='note-box'>(가) 카드에 적힌 두 수는 서로소이다.<br>(나) 카드에 적힌 두 수는 각각 $42$와 서로소이다.</div>",
    "choices": [],
    "answer": "$312$",
    "solution": "$42=2\times 3\times 7$이므로 $42$와 서로소인 수는 $2, 3, 7$의 배수가 아닌 수이다.\n$1$부터 $90$까지의 자연수 중 $2$의 배수는 $45$개, $3$의 배수는 $30$개, $7$의 배수는 $12$개이고, $6$의 배수는 $15$개, $14$의 배수는 $6$개, $21$의 배수는 $4$개, $42$의 배수는 $2$개이다.\n포함배제의 원리에 의하여 $2, 3, 7$ 중 적어도 하나의 배수인 수는 $45+30+12-15-6-4+2=64$개이므로 $42$와 서로소인 수는 $90-64=26$개이다.\n이 $26$개의 수 중에서 $2$장을 고르는 전체 경우의 수는 ${}_{26}\\mathrm{C}_{2}=\\dfrac{26\times 25}{2}=325$가지이다.\n이제 이 $26$개의 수($1$과 $5$ 또는 $11$ 이상의 소수들의 곱) 중에서 서로소가 아닌 두 수의 쌍을 제외한다. 두 수의 공약수가 되려면 $5$ 이상의 소인수를 공유해야 하고, $5\times 19=95>90$, $11^2=121>90$이므로 공유 가능한 소인수는 $5, 11, 13, 17$뿐이다.\n(i) 공약수 $5$를 갖는 쌍: $5$의 배수인 $5, 25, 55, 65, 85$($5$개) 중에서 $2$개를 뽑는 ${}_{5}\\mathrm{C}_{2}=10$쌍\n(ii) 공약수 $11$을 갖는 쌍: $(11, 55)$의 $1$쌍\n(iii) 공약수 $13$을 갖는 쌍: $(13, 65)$의 $1$쌍\n(iv) 공약수 $17$을 갖는 쌍: $(17, 85)$의 $1$쌍\n따라서 서로소가 아닌 쌍은 모두 $10+1+1+1=13$쌍이므로 구하는 경우의 수는 $325-13=312$가지이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포함배제로 42와 서로소인 수 26개를 구하고 비서로소 쌍 13개를 여사건으로 제외하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 기반 포함배제와 5 이상 소인수 공유 쌍 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준 수를 $42$($2\times 3\times 7$)로, 범위를 $1\\sim 90$으로 바꾸어 소인수 $5$의 합성수 $25, 55, 65, 85$가 비서로소 쌍을 이루도록 설계했다.",
    "level": "최상",
    "primaryMethod": "포함배제로 $90$ 이하의 $42$와 서로소인 수 $26$개를 구하고, ${}_{26}\\mathrm{C}_{2}=325$에서 $5, 11, 13, 17$을 공약수로 갖는 $13$쌍을 여사건으로 뺀다.",
    "decisiveStep": "공유 가능한 최소 소인수가 $5$임을 파악해 $5$의 배수 $5$개에서 ${}_{5}\\mathrm{C}_{2}=10$쌍과 $(11,55),(13,65),(17,85)$ $3$쌍을 빠짐없이 센다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "42와 서로소인 두 수 쌍"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMB_COPRIME_PAIRS",
      "templateKey": "TPL_H1_COPRIME_TO_42_UP_TO_90",
      "why": "high1.json H1-RPM-194: 42(=2*3*7)와 서로소인 수로 바꾸어 소인수 5, 11, 13, 17 공유 13쌍 제외 유도"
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
            "quote": "{}_{26}\\mathrm{C}_{2}=\\dfrac{26\times 25}{2}=325"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "solution",
            "quote": "325-13=312",
            "evidenceType": "IMPLIED",
            "justification": "공약수를 갖는 비서로소 쌍 13가지를 여사건으로 제외"
          }
        ],
        "given": [
          {
            "term": "소인수분해",
            "src": "solution",
            "quote": "42=2\times 3\times 7"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$1$부터 $90$까지의 자연수"
          }
        ]
      }
    },
    "hold": ""
  }
];
