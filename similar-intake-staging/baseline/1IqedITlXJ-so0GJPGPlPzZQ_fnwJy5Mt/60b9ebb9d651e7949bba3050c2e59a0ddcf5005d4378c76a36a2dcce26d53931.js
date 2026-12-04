/* 2026학년도 복성고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "26_복성고_1학기_기말_고1_유사2";
window.examDisplayTitle = "26_복성고_1학기_기말_고1_유사2";
window.examMeta = {
  "stem": "26_복성고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/2026/26_복성고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "generatedAt": "2026-12-03"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.4,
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
      "조합"
    ],
    "content": "등식 $4!+{}_n\\mathrm{C}_2=52$를 만족시키는 자연수 $n$의 값을 구하면? (단, $n\\ge 2$) [3.4점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$4!=24$이므로 ${}_n\\mathrm{C}_2=52-24=28$이다.\n$$\\frac{n(n-1)}{2}=28 \\implies n(n-1)=56$$\n$8\\times 7=56$이고 $n\\ge 2$인 자연수이므로 $n=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계승과 조합이 포함된 등식에서 자연수 n을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 정의 대입과 이차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 수치 계산을 미지수 $n$을 역산하는 조합 방정식으로 전환했다.",
    "level": "하",
    "primaryMethod": "$4!=24$를 이항해 ${}_n\\mathrm{C}_2=28$을 얻고 $n(n-1)=56$에서 $n=8$을 구한다.",
    "decisiveStep": "$n(n-1)=56=8\\times 7$에서 $n=8$을 즉시 찾는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 4!+nC2=52 방정식의 자연수 n 결정"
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
            "quote": "자연수 $n$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "stem",
            "quote": "등식 $4!+{}_n\\mathrm{C}_2=52$를 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "조합 정의식을 대입해 n(n-1)=56을 품"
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
    "points": 3.4,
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
    "category": "제한 조건 순열",
    "tags": [
      "객관식",
      "순열",
      "곱의법칙"
    ],
    "content": "남학생 $4$명과 여학생 $3$명이 일렬로 설 때, 여학생 $3$명이 서로 이웃하고 특정한 남학생 $2$명이 양 끝에 서도록 세우는 경우의 수를 구하면? [3.4점]",
    "choices": [
      "$24$",
      "$36$",
      "$48$",
      "$60$",
      "$72$"
    ],
    "answer": "⑤",
    "solution": "특정한 남학생 $2$명을 양 끝에 세우는 경우의 수는 $2!=2$가지이다.\n여학생 $3$명을 한 묶음으로 생각하면 남은 남학생 $2$명과 함께 모두 $3$개를 일렬로 나열하는 경우의 수는 $3!=6$가지이고, 여학생 묶음 내부의 순서는 $3!=6$가지이다.\n따라서 구하는 경우의 수는 $2\\times 6\\times 6=72$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양 끝 제한 조건과 이웃 조건이 결합된 순열 경우의 수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양 끝 배치와 묶음 순열 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 이웃 조건에 특정한 $2$명의 양 끝 고정 조건을 추가해 복합 제약 순열을 세게 했다.",
    "level": "하",
    "primaryMethod": "양 끝 $2!$가지, 여학생 묶음과 남은 남학생 $2$명 배열 $3!$가지, 여학생 내부 배열 $3!$가지를 곱한다.",
    "decisiveStep": "양 끝에 서는 특정 남학생 $2$명의 자리 교환 $2!$을 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): 양 끝 고정과 이웃 조건 결합 순열"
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
            "quote": "여학생 묶음 내부의 순서는 $3!=6$가지이다."
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 구하는 경우의 수는 $2\\times 6\\times 6=72$이다.",
            "evidenceType": "IMPLIED",
            "justification": "양 끝 2!, 블록 3!, 내부 3!을 곱함"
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
    "points": 3.6,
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
    "category": "행렬의 상등",
    "tags": [
      "객관식",
      "행렬",
      "성분",
      "영행렬"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}4&a\\\\-6&2\\end{pmatrix}$, $B=\\begin{pmatrix}b&-3\\\\3&-1\\end{pmatrix}$에 대하여 $A+kB=O$가 성립할 때, $a+b+k$의 값을 구하면? (단, $k$는 상수이고 $O$는 이차 영행렬이다.) [3.6점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$A+kB=\\begin{pmatrix}4+kb&a-3k\\\\-6+3k&2-k\\end{pmatrix}=\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}$이므로\n$(2,2)$ 성분에서 $2-k=0 \\implies k=2$이다.\n$(1,1)$ 성분에서 $4+2b=0 \\implies b=-2$이고,\n$(1,2)$ 성분에서 $a-3(2)=0 \\implies a=6$이다.\n따라서 $a+b+k=6+(-2)+2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "A+kB=O 조건에서 미지수와 실수배 상수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분별 일차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A=kB$ 형태를 $A+kB=O$ 형태로 바꾸어 부호 처리를 점검하게 했다.",
    "level": "하",
    "primaryMethod": "$A+kB=O$의 $(2,2)$ 성분에서 $k=2$를 먼저 구한 뒤 $(1,1), (1,2)$ 성분으로 $b, a$를 결정한다.",
    "decisiveStep": "$(2,2)$ 성분 $2-k=0$으로 $k$를 먼저 확정하고 나머지 성분에 대입한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 뜻",
      "l4": "같은 행렬"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_EQUALITY",
      "why": "high1.json H1-RPM-199(DIRECT_ACTIVE): A+kB=O 조건의 성분 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "성분",
            "src": "solution",
            "quote": "$(2,2)$ 성분에서 $2-k=0 \\implies k=2$이다."
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "solution",
            "quote": "A+kB=\\begin{pmatrix}4+kb&a-3k\\\\-6+3k&2-k\\end{pmatrix}",
            "evidenceType": "IMPLIED",
            "justification": "실수배와 덧셈 후 영행렬 성분과 비교함"
          }
        ],
        "given": [
          {
            "term": "영행렬",
            "src": "stem",
            "quote": "$O$는 이차 영행렬이다."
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
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "합의 법칙과 곱의 법칙",
    "tags": [
      "객관식",
      "다항식",
      "전개",
      "합의법칙",
      "곱의법칙"
    ],
    "content": "다항식 $(a+b+c)(x+y+z)+(p+q)(u+v+w+t)$를 전개했을 때 생기는 서로 다른 항의 개수를 구하면? [3.6점]",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "⑤",
    "solution": "$(a+b+c)(x+y+z)$를 전개하면 서로 다른 항이 $3\\times 3=9$개 생기고,\n$(p+q)(u+v+w+t)$를 전개하면 서로 다른 항이 $2\\times 4=8$개 생긴다.\n두 식에 공통으로 쓰인 문자가 없어 동류항이 생기지 않으므로 전체 서로 다른 항의 개수는 $9+8=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 다항식 곱의 합을 전개할 때 항의 개수를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱의 법칙과 합의 법칙 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 곱 전개 항 수 세기를 두 곱의 합으로 확장해 곱의 법칙과 합의 법칙을 함께 쓰게 했다.",
    "level": "하",
    "primaryMethod": "각 곱의 전개 항 수 $3\\times 3=9$와 $2\\times 4=8$을 구한 뒤 동류항이 없으므로 더한다.",
    "decisiveStep": "두 항 묶음이 서로 다른 문자로 이루어져 동류항 소거가 없음을 확인하고 합한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-186(DIRECT_ACTIVE): 다항식 전개 항 개수 합의 법칙·곱의 법칙 결합"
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
            "quote": "다항식 $(a+b+c)(x+y+z)+(p+q)(u+v+w+t)$를"
          }
        ],
        "method": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "전체 서로 다른 항의 개수는 $9+8=17$이다.",
            "evidenceType": "IMPLIED",
            "justification": "각 곱을 곱의 법칙으로 구한 뒤 동류항이 없으므로 합의 법칙으로 더함"
          }
        ],
        "given": [
          {
            "term": "전개",
            "src": "stem",
            "quote": "전개했을 때 생기는 서로 다른 항의 개수를 구하면?"
          }
        ],
        "condition": [
          {
            "term": "동류항",
            "src": "solution",
            "quote": "동류항이 생기지 않으므로"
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
    "category": "이차부등식의 정수해",
    "tags": [
      "객관식",
      "이차부등식",
      "정수"
    ],
    "content": "이차부등식 $6x^2+x-12\\le 0$을 만족시키는 정수 $x$의 개수를 구하면? [3.7점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "좌변을 인수분해하면 $(2x+3)(3x-4)\\le 0$이므로\n$$-\\frac{3}{2}\\le x\\le\\frac{4}{3}$$\n이를 만족시키는 정수 $x$는 $-1, 0, 1$의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계수가 정수가 아닌 분수 경계를 갖는 이차부등식의 정수해 개수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 인수분해와 분수 경계 사이 정수 나열만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모가 $2$와 $3$인 서로 다른 분수 경계를 갖도록 식을 재구성했다.",
    "level": "하",
    "primaryMethod": "$(2x+3)(3x-4)\\le 0$에서 $-1.5\\le x\\le 1.33\\cdots$을 구하고 정수 $-1, 0, 1$을 센다.",
    "decisiveStep": "양 끝 분수 경계 $-\\frac{3}{2}$과 $\\frac{4}{3}$ 사이의 정수를 정확히 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 분수 근을 갖는 이차부등식 정수해 개수"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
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
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "좌변을 인수분해하면 $(2x+3)(3x-4)\\le 0$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "이차식을 인수분해해 해 구간을 구함"
          }
        ],
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $6x^2+x-12\\le 0$을"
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
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 연산",
    "tags": [
      "객관식",
      "행렬",
      "성분"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}1&3\\\\-2&5\\end{pmatrix}$, $B=\\begin{pmatrix}2&-1\\\\4&1\\end{pmatrix}$에 대하여 행렬 $3A-2B$의 $(1, 2)$ 성분을 $a$, $(2, 1)$ 성분을 $b$라 할 때, $a-b$의 값을 구하면? [3.7점]",
    "choices": [
      "$21$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "③",
    "solution": "$3A-2B=\\begin{pmatrix}3&9\\\\-6&15\\end{pmatrix}-\\begin{pmatrix}4&-2\\\\8&2\\end{pmatrix}=\\begin{pmatrix}-1&11\\\\-14&13\\end{pmatrix}$\n따라서 $a=11$, $b=-14$이므로 $a-b=11-(-14)=25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 실수배와 뺄셈 결과에서 두 성분의 차를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 연산 및 성분 추출만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 서로 다른 행렬식의 성분을 묻던 형태를 단일 식 $3A-2B$의 $(1,2), (2,1)$ 성분 차로 재구성했다.",
    "level": "하",
    "primaryMethod": "$3A-2B$를 계산해 $(1,2)$ 성분 $11$과 $(2,1)$ 성분 $-14$를 구한 뒤 차 $25$를 계산한다.",
    "decisiveStep": "$(2,1)$ 성분 $-6-8=-14$의 음수 부호와 뺄셈 $11-(-14)$을 정확히 처리한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 연산",
      "l4": "덧셈·뺄셈·실수배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT",
      "why": "high1.json H1-RPM-200(DIRECT_ACTIVE): 3A-2B의 특정 성분 차 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "성분",
            "src": "stem",
            "quote": "$(1, 2)$ 성분을 $a$, $(2, 1)$ 성분을 $b$라 할 때"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬 $3A-2B$의",
            "evidenceType": "IMPLIED",
            "justification": "실수배와 뺄셈으로 3A-2B를 계산해 성분을 추출함"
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "연립일차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "정수"
    ],
    "content": "부등식 $3x-5<4x-1\\le 2x+7$을 만족시키는 정수 $x$의 최댓값과 최솟값의 곱을 구하면? [3.7점]",
    "choices": [
      "$-18$",
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$"
    ],
    "answer": "④",
    "solution": "주어진 부등식은 연립부등식 $\\begin{cases}3x-5<4x-1\\\\4x-1\\le 2x+7\\end{cases}$과 같다.\n첫 번째 부등식에서 $-x<4 \\implies x>-4$이고,\n두 번째 부등식에서 $2x\\le 8 \\implies x\\le 4$이다.\n따라서 해는 $-4<x\\le 4$이므로 정수 $x$의 최댓값은 $4$, 최솟값은 $-3$이다.\n그러므로 구하는 곱은 $4\\times (-3)=-12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "A<B<=C 꼴의 연립일차부등식을 풀어 정수해의 최대·최소 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립부등식 분리 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 등호 조건을 비대칭($<, \\le$)으로 바꾸고 정수해의 최대·최소 곱을 묻도록 전환했다.",
    "level": "하",
    "primaryMethod": "$3x-5<4x-1$과 $4x-1\\le 2x+7$로 나누어 $-4<x\\le 4$를 얻고 정수 최댓값 $4$, 최솟값 $-3$을 곱한다.",
    "decisiveStep": "왼쪽 부등호에 등호가 없으므로 정수 최솟값이 $-3$임에 유의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-179(DIRECT_ACTIVE): A<B<=C 연립일차부등식 정수해 최대·최소 곱"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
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
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 최댓값과 최솟값의 곱을 구하면?"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "주어진 부등식은 연립부등식 $\\begin{cases}3x-5<4x-1\\\\4x-1\\le 2x+7\\end{cases}$과 같다.",
            "evidenceType": "EXPLICIT",
            "justification": "연립부등식으로 분리하여 각각 풀어 공통범위를 구함"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "solution",
            "quote": "따라서 해는 $-4<x\\le 4$이므로"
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
    "category": "삼차방정식의 켤레근",
    "tags": [
      "객관식",
      "삼차방정식",
      "켤레복소수",
      "근과계수의관계"
    ],
    "content": "삼차방정식 $x^3+ax^2+bx+10=0$의 한 근이 $1+2i$일 때, 실수 $a, b$에 대하여 $a+b$의 값을 구하면? (단, $i=\\sqrt{-1}$) [4점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "계수가 모두 실수이므로 한 근이 $1+2i$이면 켤레복소수 $1-2i$도 근이다. 나머지 한 근을 $r$이라 하면 삼차방정식의 근과 계수의 관계에서 세 근의 곱은\n$$(1+2i)(1-2i)r=5r=-10 \\implies r=-2$$\n따라서 세 근은 $1+2i, 1-2i, -2$이므로\n$$-a=(1+2i)+(1-2i)+(-2)=0 \\implies a=0$$\n$$b=(1+2i)(1-2i)+(1+2i)(-2)+(1-2i)(-2)=5-4=1$$\n그러므로 $a+b=0+1=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상수항이 주어진 실계수 삼차방정식의 켤레근과 나머지 실근을 구해 계수 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 성질과 삼차방정식 근과 계수의 관계 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 주어지던 구조를 상수항이 주어진 구조로 바꾸어 세 근의 곱부터 풀게 했다.",
    "level": "중",
    "primaryMethod": "상수항 $10$과 두 켤레근의 곱 $5$로부터 나머지 근 $r=-2$를 먼저 구한 뒤 $a, b$를 계산한다.",
    "decisiveStep": "세 근의 곱 $(1+2i)(1-2i)r=-10$을 이용해 나머지 실근을 먼저 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-300(DIRECT_ACTIVE): 상수항이 주어진 삼차방정식 켤레근 계수 결정"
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
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a, b$에 대하여 $a+b$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "삼차방정식의 근과 계수의 관계에서 세 근의 곱은",
            "evidenceType": "EXPLICIT",
            "justification": "세 근의 곱, 합, 곱합 공식으로 r, a, b를 순차 결정함"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3+ax^2+bx+10=0$의 한 근이 $1+2i$일 때"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "켤레복소수 $1-2i$도 근이다."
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
    "points": 4,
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
      "조합",
      "경우분류"
    ],
    "content": "$1$부터 $8$까지의 자연수가 하나씩 적힌 $8$개의 공 중에서 $3$개의 공을 동시에 꺼낸다. 소수가 적힌 공을 적어도 $2$개 꺼내는 경우의 수를 $a$, 꺼낸 세 수의 곱이 홀수인 경우의 수를 $b$라 할 때, $a+b$의 값을 구하면? [4점]",
    "choices": [
      "$28$",
      "$30$",
      "$32$",
      "$34$",
      "$36$"
    ],
    "answer": "③",
    "solution": "$1$부터 $8$까지의 자연수 중 소수는 $2, 3, 5, 7$의 $4$개이고 소수가 아닌 수는 $1, 4, 6, 8$의 $4$개이다.\n소수가 적힌 공을 적어도 $2$개 꺼내는 경우는 소수 $2$개와 소수 아님 $1$개를 꺼내거나 소수 $3$개를 꺼내는 경우이므로\n$$a={}_4\\mathrm{C}_2\\times {}_4\\mathrm{C}_1+{}_4\\mathrm{C}_3=6\\times 4+4=28$$\n한편 세 수의 곱이 홀수이려면 $3$개의 공이 모두 홀수($1, 3, 5, 7$ 중 $3$개)여야 하므로\n$$b={}_4\\mathrm{C}_3=4$$\n따라서 $a+b=28+4=32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소수 적어도 2개 조건과 세 수의 곱이 홀수일 조건의 조합을 각각 구해 합하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "집합 분류 후 조합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수 $2$개 고정을 '적어도 $2$개'로, 합 홀수 조건을 '곱 홀수' 조건으로 전환했다.",
    "level": "중",
    "primaryMethod": "소수($4$개) 분류로 $a={}_4\\mathrm{C}_2\\cdot {}_4\\mathrm{C}_1+{}_4\\mathrm{C}_3$을 구하고, 곱이 홀수인 경우는 모두 홀수인 ${}_4\\mathrm{C}_3$으로 구한다.",
    "decisiveStep": "적어도 $2$개 조건에 소수 $3$개 뽑는 경우를 포함하고, 곱이 홀수이려면 $3$수 모두 홀수여야 함을 파악한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 적어도 조건과 곱의 홀짝 조합 카운팅"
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
            "quote": "$1$부터 $8$까지의 자연수가"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "a={}_4\\mathrm{C}_2\\times {}_4\\mathrm{C}_1+{}_4\\mathrm{C}_3=6\\times 4+4=28",
            "evidenceType": "IMPLIED",
            "justification": "경우를 나누어 조합의 곱과 합으로 계산함"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "행렬의 꼴과 곱셈",
    "tags": [
      "객관식",
      "행렬",
      "단위행렬"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}2&-1\\end{pmatrix}$, $B=\\begin{pmatrix}1&2\\\\-1&3\\end{pmatrix}$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $E$는 이차 단위행렬이다.) [4점]\n<보기>\n(가) 행렬 $AB$는 $1\\times 2$ 행렬이다.\n(나) 행렬 $BA$가 정의된다.\n(다) 행렬 $B-2E$의 모든 성분의 합은 $3$이다.",
    "choices": [
      "(가)",
      "(나)",
      "(다)",
      "(가), (나)",
      "(가), (다)"
    ],
    "answer": "①",
    "solution": "$A$는 $1\\times 2$ 행렬이고 $B$는 $2\\times 2$ 행렬이다.\n(가) $A$의 열의 수($2$)와 $B$의 행의 수($2$)가 같으므로 $AB$가 정의되고, $AB$는 $1\\times 2$ 행렬이다. (참)\n(나) $B$의 열의 수($2$)와 $A$의 행의 수($1$)가 다르므로 $BA$는 정의되지 않는다. (거짓)\n(다) $B-2E=\\begin{pmatrix}1&2\\\\-1&3\\end{pmatrix}-\\begin{pmatrix}2&0\\\\0&2\\end{pmatrix}=\\begin{pmatrix}-1&2\\\\-1&1\\end{pmatrix}$이므로 모든 성분의 합은 $-1+2+(-1)+1=1\\ne 3$이다. (거짓)\n따라서 옳은 것은 (가)뿐이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "1x2 행렬과 2x2 행렬의 곱셈 정의 여부 및 연산 성질을 <보기>로 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 크기 조건 확인과 B-2E 성분 합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A$를 $1\\times 2$ 행렬로 바꾸고 $BA$ 정의 여부와 $B-2E$ 연산 명제로 <보기>를 재구성했다.",
    "level": "중하",
    "primaryMethod": "$A$가 $1\\times 2$, $B$가 $2\\times 2$ 행렬임을 확인해 $AB$ 정의 가능, $BA$ 정의 불가 및 $B-2E$ 성분 합을 판별한다.",
    "decisiveStep": "행렬 곱셈 정의 조건(앞 행렬 열 수 = 뒤 행렬 행 수)을 정확히 적용한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 뜻",
      "l4": "행·열·성분"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT",
      "why": "high1.json H1-RPM-198(DIRECT_ACTIVE): 행렬 곱셈 정의 조건 및 B-2E 연산 판별"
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
            "quote": "행렬 $AB$는 $1\\times 2$ 행렬이다."
          }
        ],
        "method": [
          {
            "term": "성분",
            "src": "stem",
            "quote": "모든 성분의 합은 $3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "B-2E를 계산해 모든 성분의 합이 1임을 확인함"
          }
        ],
        "given": [
          {
            "term": "단위행렬",
            "src": "stem",
            "quote": "$E$는 이차 단위행렬이다."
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-INEQUALITY",
    "conceptClusterKey": "H22-C-06-INEQUALITY",
    "category": "절댓값 기호를 포함한 부등식",
    "tags": [
      "객관식",
      "부등식",
      "절댓값"
    ],
    "content": "부등식 $|2x+1|+|x-2|\\le 6$의 해가 $a\\le x\\le b$일 때, $b-a$의 값을 구하면? [4점]",
    "choices": [
      "$4$",
      "$\\dfrac{13}{3}$",
      "$\\dfrac{14}{3}$",
      "$5$",
      "$\\dfrac{16}{3}$"
    ],
    "answer": "①",
    "solution": "절댓값 안이 $0$이 되는 $x=-\\dfrac{1}{2}$과 $x=2$를 기준으로 구간을 나눈다.\n(i) $x<-\\dfrac{1}{2}$일 때: $-(2x+1)-(x-2)\\le 6 \\implies -3x+1\\le 6 \\implies x\\ge -\\dfrac{5}{3}$. 따라서 $-\\dfrac{5}{3}\\le x<-\\dfrac{1}{2}$.\n(ii) $-\\dfrac{1}{2}\\le x<2$일 때: $(2x+1)-(x-2)\\le 6 \\implies x+3\\le 6 \\implies x\\le 3$. 따라서 $-\\dfrac{1}{2}\\le x<2$.\n(iii) $x\\ge 2$일 때: $(2x+1)+(x-2)\\le 6 \\implies 3x-1\\le 6 \\implies x\\le\\dfrac{7}{3}$. 따라서 $2\\le x\\le\\dfrac{7}{3}$.\n(i), (ii), (iii)을 합치면 해는 $-\\dfrac{5}{3}\\le x\\le\\dfrac{7}{3}$이므로 $a=-\\dfrac{5}{3}$, $b=\\dfrac{7}{3}$이다.\n따라서 $b-a=\\dfrac{7}{3}-\\left(-\\dfrac{5}{3}\\right)=\\dfrac{12}{3}=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 절댓값 항을 포함한 부등식을 구간 분할로 풀어 해 구간의 길이를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3개 구간 분할과 일차부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 $2$를 앞 절댓값에 두고 구하는 목표를 양 끝 합 $a+b$에서 구간 길이 $b-a$로 전환했다.",
    "level": "중",
    "primaryMethod": "$x=-\\frac{1}{2}, 2$를 경계로 세 구간을 나누어 $-\\frac{5}{3}\\le x\\le\\frac{7}{3}$을 구한 뒤 구간의 길이 $b-a$를 계산한다.",
    "decisiveStep": "가운데 구간에서 $x\\le 3$이 항상 성립해 전 구간이 해에 포함됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
      "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
      "why": "high1.json H1-RPM-292(DIRECT_ACTIVE): 이중 절댓값 부등식 해 구간의 길이 계산"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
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
            "term": "해",
            "src": "stem",
            "quote": "해가 $a\\le x\\le b$일 때"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "기준으로 구간을 나눈다.",
            "evidenceType": "IMPLIED",
            "justification": "x=-1/2, 2를 경계로 세 구간으로 나누어 품"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "절댓값 안이 $0$이 되는 $x=-\\dfrac{1}{2}$과 $x=2$를"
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
    "points": 4,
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
    "category": "조합과 이웃 순열",
    "tags": [
      "객관식",
      "조합",
      "순열",
      "곱의법칙"
    ],
    "content": "OTT 플랫폼의 액션 영화 $4$편, 로맨스 영화 $4$편, 공포 영화 $3$편 중에서 액션 $2$편, 로맨스 $1$편, 공포 $1$편을 선택한 뒤, 선택한 $4$편의 영화를 액션 영화 $2$편이 서로 연속되도록 시청 순서를 정하는 경우의 수를 구하면? [4점]",
    "choices": [
      "$720$",
      "$864$",
      "$1080$",
      "$1440$",
      "$1728$"
    ],
    "answer": "②",
    "solution": "각 장르에서 영화를 선택하는 경우의 수는\n$${}_4\\mathrm{C}_2\\times {}_4\\mathrm{C}_1\\times {}_3\\mathrm{C}_1=6\\times 4\\times 3=72$$\n선택한 $4$편을 액션 영화 $2$편이 서로 이웃하도록 배열하는 경우의 수는 액션 묶음과 로맨스, 공포의 $3$개를 나열하는 $3!=6$가지와 액션 묶음 내부 순서 $2!=2$가지를 곱한 $3!\\times 2!=12$가지이다.\n따라서 구하는 경우의 수는 $72\\times 12=864$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "장르별 조합 선택 후 특정 장르 연속 시청 순열을 곱하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 선택과 이웃 순열 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 전체 나열($5!$)에 '액션 영화 2편 연속 시청'이라는 이웃 순열 제약을 추가했다.",
    "level": "중",
    "primaryMethod": "조합 ${}_4\\mathrm{C}_2\\cdot {}_4\\mathrm{C}_1\\cdot {}_3\\mathrm{C}_1=72$로 영화를 뽑은 뒤 액션 $2$편 이웃 배열 $3!\\times 2!=12$를 곱한다.",
    "decisiveStep": "선택 단계(조합)와 이웃 조건이 있는 배열 단계($3!\\times 2!$)를 분리해 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 조합 선택 후 이웃 조건 순열 배열"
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
            "quote": "{}_4\\mathrm{C}_2\\times {}_4\\mathrm{C}_1\\times {}_3\\mathrm{C}_1=6\\times 4\\times 3=72"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "액션 묶음과 로맨스, 공포의 $3$개를 나열하는 $3!=6$가지와",
            "evidenceType": "IMPLIED",
            "justification": "선택 후 이웃 조건 순열 3!*2!을 곱함"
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
    "points": 4.1,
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
    "category": "삼차방정식의 허근",
    "tags": [
      "객관식",
      "삼차방정식",
      "허근",
      "켤레복소수"
    ],
    "content": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때, $\\dfrac{1}{\\omega-1}+\\dfrac{1}{\\overline{\\omega}-1}+\\dfrac{2}{\\omega^{15}}$의 값을 구하면? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.1점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 한 허근이 $\\omega$이므로 $\\omega^3=-1$이고 $\\omega$와 $\\overline{\\omega}$는 $x^2-x+1=0$의 두 근이다.\n근과 계수의 관계에 의하여 $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.\n따라서\n$$\\frac{1}{\\omega-1}+\\frac{1}{\\overline{\\omega}-1}=\\frac{(\\omega+\\overline{\\omega})-2}{\\omega\\overline{\\omega}-(\\omega+\\overline{\\omega})+1}=\\frac{1-2}{1-1+1}=-1$$\n또한 $\\omega^{15}=(\\omega^3)^5=(-1)^5=-1$이므로 $\\dfrac{2}{\\omega^{15}}=-2$이다.\n그러므로 구하는 값은 $-1+(-2)=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3+1=0의 허근과 켤레복소수의 대칭식 값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분 후 근과 계수의 관계 대입과 w^3=-1 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 $x^3+1=0$으로, 분모를 $\\omega-1$로 바꾸어 부호와 거듭제곱 값을 새로 계산하게 했다.",
    "level": "중",
    "primaryMethod": "$\\omega+\\overline{\\omega}=1, \\omega\\overline{\\omega}=1$을 통분식에 대입하고 $\\omega^{15}=-1$을 계산해 더한다.",
    "decisiveStep": "통분 시 분모 $\\omega\\overline{\\omega}-(\\omega+\\overline{\\omega})+1=1$임을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "삼차방정식의 허근",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
      "why": "high1.json H1-RPM-301(DIRECT_ACTIVE): x^3+1=0 허근 분수 대칭식 계산"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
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
            "quote": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "이차방정식 x^2-x+1=0의 두 근 합·곱을 통분식에 대입함"
          }
        ],
        "given": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{\\omega}$는 $\\omega$의 켤레복소수이다."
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
    "category": "이차부등식의 해 조건",
    "tags": [
      "객관식",
      "이차부등식",
      "판별식",
      "정수"
    ],
    "content": "이차부등식 $x^2-2(k-2)x+7\\le 0$에 대한 설명으로 <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.2점]\n<보기>\n(가) $k=6$일 때, 이차부등식의 해는 $1\\le x\\le 7$이다.\n(나) 해가 존재하도록 하는 실수 $k$의 값의 범위는 $2-\\sqrt{7}\\le k\\le 2+\\sqrt{7}$이다.\n(다) 해가 존재하지 않도록 하는 모든 정수 $k$의 값의 합은 $12$이다.",
    "choices": [
      "(가)",
      "(나)",
      "(가), (나)",
      "(가), (다)",
      "(가), (나), (다)"
    ],
    "answer": "①",
    "solution": "(가) $k=6$을 대입하면 $x^2-8x+7=(x-1)(x-7)\\le 0$이므로 해는 $1\\le x\\le 7$이다. (참)\n(나) 최고차항의 계수가 양수($1>0$)이므로 $x^2-2(k-2)x+7\\le 0$의 해가 존재하려면 판별식 $D\\ge 0$이어야 한다.\n$$\\frac{D}{4}=(k-2)^2-7\\ge 0 \\implies k\\le 2-\\sqrt{7} \\text{ 또는 } k\\ge 2+\\sqrt{7}$$ (거짓)\n(다) 해가 존재하지 않으려면 $D<0$, 즉 $2-\\sqrt{7}<k<2+\\sqrt{7}$이어야 한다.\n$2<\\sqrt{7}<3$이므로 $-1<2-\\sqrt{7}<0$, $4<2+\\sqrt{7}<5$이다. 따라서 정수 $k$는 $0, 1, 2, 3, 4$이고 그 합은 $0+1+2+3+4=10\\ne 12$이다. (거짓)\n따라서 옳은 것은 (가)뿐이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 k를 포함한 이차부등식의 해 존재·비존재 조건을 <보기>로 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 판별식 부호 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수와 상수항($7$)을 재구성하고 (나)에 해 존재/비존재 방향 함정을 배치했다.",
    "level": "중상",
    "primaryMethod": "해 존재 조건이 $D\\ge 0$이고 비존재 조건이 $D<0$임을 이용해 (가), (나), (다)의 참·거짓을 판별한다.",
    "decisiveStep": "(나)의 부등식 방향($D\\ge 0$)과 (다)의 무리수 근삿값 범위($0, 1, 2, 3, 4$)를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 이차부등식 해 존재 조건 <보기> 판별"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "이차부등식의 해는 $1\\le x\\le 7$이다."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D\\ge 0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "최고차항>0인 이차부등식의 해 존재 조건 D>=0 적용"
          }
        ],
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2-2(k-2)x+7\\le 0$에 대한"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $k$의 값의 합은 $12$이다."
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
    "points": 4.2,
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
    "category": "경우의 수와 배수 판정",
    "tags": [
      "객관식",
      "주사위",
      "곱의법칙",
      "자연수"
    ],
    "content": "한 개의 주사위를 세 번 던져 나온 눈의 수를 차례로 백의 자리, 십의 자리, 일의 자리 숫자로 하여 세 자리 자연수를 만든다. 백의 자리 숫자가 홀수이고 이 세 자리 자연수가 $4$의 배수인 것의 개수를 구하면? [4.2점]",
    "choices": [
      "$24$",
      "$27$",
      "$30$",
      "$33$",
      "$36$"
    ],
    "answer": "②",
    "solution": "백의 자리 숫자는 $1, 3, 5$ 중 하나이므로 $3$가지이다.\n$4$의 배수가 되려면 끝의 두 자리 수가 $4$의 배수여야 하므로 $1\\sim 6$의 숫자로 만들 수 있는 $4$의 배수인 두 자리 수는\n$$12, 16, 24, 32, 36, 44, 52, 56, 64$$\n의 $9$가지이다.\n따라서 구하는 세 자리 자연수의 개수는 $3\\times 9=27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "백의 자리 홀수 조건과 4의 배수 판정법을 결합해 세 자리 자연수 개수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4의 배수 끝 두 자리 나열과 곱의 법칙만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $4$의 배수 조건에 '백의 자리 숫자가 홀수'라는 조건을 추가해 자릿수별 제약을 결합했다.",
    "level": "중",
    "primaryMethod": "백의 자리 홀수 $3$가지와 끝 두 자리가 $4$의 배수인 $9$가지를 곱해 $27$을 구한다.",
    "decisiveStep": "$44$처럼 같은 숫자가 반복될 수 있음(주사위 중복 허용)을 빠뜨리지 않고 $9$가지를 센다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-186(DIRECT_ACTIVE): 백의 자리 홀수·4의 배수 세 자리 자연수 개수"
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
            "quote": "세 자리 자연수를 만든다."
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 구하는 세 자리 자연수의 개수는 $3\\times 9=27$이다.",
            "evidenceType": "IMPLIED",
            "justification": "백의 자리 3가지와 끝 두 자리 9가지를 곱함"
          }
        ],
        "given": [
          {
            "term": "주사위",
            "src": "stem",
            "quote": "한 개의 주사위를 세 번 던져"
          }
        ],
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
    "points": 4.3,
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
    "category": "복이차방정식의 정수해",
    "tags": [
      "객관식",
      "인수분해",
      "정수",
      "자연수"
    ],
    "content": "자연수 $n$에 대하여 사차방정식 $16x^4-8(n^2+9)x^2+(n^2-9)^2=0$이 서로 다른 네 개의 정수해를 갖도록 하는 $25$ 이하의 자연수 $n$의 개수를 구하면? [4.3점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "주어진 사차방정식은 $(4x^2)^2-8(n^2+9)x^2+(n+3)^2(n-3)^2=0$이고,\n$2\\{(n+3)^2+(n-3)^2\\}=4(n^2+9)$이므로\n$$\\{4x^2-(n+3)^2\\}\\{4x^2-(n-3)^2\\}=0$$\n따라서 $x=\\pm\\dfrac{n+3}{2}$ 또는 $x=\\pm\\dfrac{n-3}{2}$이다.\n네 근이 모두 정수가 되려면 $n+3$과 $n-3$이 모두 짝수여야 하므로 $n$은 홀수여야 한다.\n또한 네 근이 서로 다르려면 $n-3\\ne 0$, 즉 $n\\ne 3$이어야 한다. ($n$이 홀수이고 $n\\ne 3$이면 $n+3>|n-3|>0$이므로 네 근이 모두 다르다.)\n$25$ 이하의 홀수는 $1, 3, 5, \\ldots, 25$의 $13$개이고 $n=3$을 제외하면 $12$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차방정식을 인수분해해 서로 다른 네 정수해를 가질 자연수 n의 개수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식 인수분해와 홀수 조건·중근 배제 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 $(n^2-4)^2$ 계수를 $(n^2-9)^2$로, 상한을 $25$로 바꾸어 $n=3$ 중근 배제를 판정하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\{4x^2-(n+3)^2\\}\\{4x^2-(n-3)^2\\}=0$으로 인수분해한 뒤 $n$이 홀수이고 $n\\ne 3$인 조건을 찾는다.",
    "decisiveStep": "$n=3$일 때 $x=0$이 중근이 되어 서로 다른 네 근이 되지 못함을 반드시 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "high1.json H1-RPM-173(DIRECT_ACTIVE): 복이차방정식 서로 다른 네 정수해 조건"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수해",
            "src": "stem",
            "quote": "서로 다른 네 개의 정수해를 갖도록 하는"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "\\{4x^2-(n+3)^2\\}\\{4x^2-(n-3)^2\\}=0",
            "evidenceType": "IMPLIED",
            "justification": "x^2에 대한 이차식으로 보고 두 합차 인수로 분해함"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$25$ 이하의 자연수 $n$의 개수를 구하면?"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-CORE",
    "conceptClusterKey": "H22-C-09-CORE",
    "category": "행렬의 거듭제곱과 합",
    "tags": [
      "객관식",
      "행렬",
      "거듭제곱",
      "성분"
    ],
    "content": "이차 정사각행렬 $A$의 $(i, j)$ 성분 $a_{ij}$가 $a_{ij}=0\\ (i>j)$, $a_{ij}=1\\ (i\\le j)$일 때, $A^2+A^4+A^6+\\cdots+A^{20}$의 모든 성분의 합을 구하면? [4.3점]",
    "choices": [
      "$110$",
      "$115$",
      "$120$",
      "$130$",
      "$140$"
    ],
    "answer": "④",
    "solution": "$A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$이다.\n$A^2=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$, $A^3=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}$이므로 $A^k=\\begin{pmatrix}1&k\\\\0&1\\end{pmatrix}$이다.\n$A^k$의 모든 성분의 합은 $k+2$이므로\n$A^2+A^4+A^6+\\cdots+A^{20}$의 모든 성분의 합은\n$$(2+2)+(4+2)+(6+2)+\\cdots+(20+2)=(2+4+\\cdots+20)+2\\times 10=110+20=130$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "성분 정의로 주어진 상삼각행렬의 짝수 거듭제곱 10개 항의 성분 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A^k 일반항 도출과 등차수열 합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "하삼각행렬의 연속 합을 상삼각행렬($i\\le j$)의 짝수 거듭제곱 $10$개 합으로 구조를 변형했다.",
    "level": "중",
    "primaryMethod": "$A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$에서 $A^k=\\begin{pmatrix}1&k\\\\0&1\\end{pmatrix}$을 유도해 $k=2, 4, \\ldots, 20$의 성분 합 $(k+2)$를 더한다.",
    "decisiveStep": "짝수 거듭제곱 $10$개 항의 합에서 상수 $2$가 $10$번 더해짐을 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "곱셈의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_POWER_IDENTITY",
      "templateKey": "TPL_H1_MATRIX_POWER_PERIOD",
      "why": "high1.json H1-RPM-288(DIRECT_ACTIVE): 상삼각행렬의 짝수 거듭제곱 합 성분 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "성분",
            "src": "stem",
            "quote": "모든 성분의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "이므로 $A^k=\\begin{pmatrix}1&k\\\\0&1\\end{pmatrix}$이다.",
            "evidenceType": "IMPLIED",
            "justification": "행렬 곱셈 반복으로 A^k의 일반항을 구해 짝수항을 합산함"
          }
        ],
        "given": [
          {
            "term": "정사각행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $A$의"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "입체도형 겉넓이와 이차방정식",
    "tags": [
      "객관식",
      "이차방정식",
      "넓이"
    ],
    "content": "밑면의 반지름의 길이가 $a$이고 높이가 $b$인 원기둥 모양의 입체도형이 있다. 이 입체도형의 위아래 밑면을 수직으로 관통하도록 한 모서리의 길이가 $b$인 정사각기둥 모양의 구멍을 뚫었다. 남아 있는 입체도형의 겉넓이가 $80\\pi+18$일 때, 두 유리수 $a, b$에 대하여 $a+b$의 값을 구하면? (단, $b<\\sqrt{2}a$) [4.4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$b<\\sqrt{2}a$이므로 구멍의 대각선 길이 $b\\sqrt{2}$는 밑면의 지름 $2a$보다 작다.\n남아 있는 입체도형의 겉넓이는 (바깥 원기둥 옆넓이) $+$ (구멍을 뺀 위아래 두 밑면의 넓이) $+$ (뚫린 정사각기둥 안쪽 네 면의 넓이)이므로\n$$2\\pi ab+2(\\pi a^2-b^2)+4b^2=2\\pi(ab+a^2)+2b^2=80\\pi+18$$\n$a, b$가 유리수이므로 $\\pi$가 포함된 항과 유리수 항을 각각 비교하면\n$$2b^2=18 \\implies b^2=9 \\implies b=3\\ (b>0)$$\n$$2(a^2+3a)=80 \\implies a^2+3a-40=(a+8)(a-5)=0 \\implies a=5\\ (a>0)$$\n$3<5\\sqrt{2}$이므로 조건을 만족시킨다. 따라서 $a+b=5+3=8$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "정사각기둥 구멍이 관통한 원기둥 입체도형은 3차원 투시도이므로 구체적 작도 명세로 관리함",
      "constructionSpec": {
        "type": "cylinder_with_square_hole",
        "radius": "a",
        "height": "b",
        "holeSide": "b",
        "notes": "반지름 a, 높이 b인 원기둥 중앙을 위아래로 관통하는 밑면 한 변 길이 b인 정사각기둥 구멍을 3D 투시도로 그린다."
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "입체도형 겉넓이 식 세우기와 무리수 상등·이차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "겉넓이 수치를 $80\\pi+18$로, 구하는 목표를 $a-b$에서 $a+b$로 바꾸어 이차방정식 근을 새로 풀게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "겉넓이 $2\\pi(ab+a^2)+2b^2=80\\pi+18$을 세우고 $a, b$가 유리수임을 이용해 $b=3, a=5$를 구한다.",
    "decisiveStep": "위아래 밑면에서 $2b^2$가 빠지고 안쪽 네 면 $+4b^2$가 더해져 유리수 부분이 $+2b^2$가 됨을 정확히 세운다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-136(DIRECT_ACTIVE): 구멍 뚫린 원기둥 겉넓이와 유리수 상등"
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
            "quote": "남아 있는 입체도형의 겉넓이는"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "a^2+3a-40=(a+8)(a-5)=0",
            "evidenceType": "IMPLIED",
            "justification": "무리수 상등으로 b를 구한 뒤 a의 이차방정식을 품"
          }
        ],
        "given": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "두 유리수 $a, b$에 대하여"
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
    "category": "색칠하기 경우의 수",
    "tags": [
      "객관식",
      "경우분류",
      "곱의법칙"
    ],
    "content": "그림과 같이 $A$와 $C$는 서로 인접하고, $B$와 $D$는 각각 $A, C$와 모두 인접하지만 $B$와 $D$는 서로 인접하지 않는 $4$개의 영역 $A, B, C, D$가 있다. 서로 다른 $k$가지($k\\ge 4$)의 색을 사용하여 인접한 영역은 서로 다른 색으로 칠할 때, 칠하는 방법의 수가 $2016$이 되도록 하는 자연수 $k$의 값을 구하면? (단, 같은 색을 여러 번 사용할 수 있고, 각 영역에는 한 가지 색만 칠한다.) [4.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "먼저 인접한 두 영역 $A$에 $k$가지, $C$에 $k-1$가지 색을 칠할 수 있다.\n$B$는 서로 다른 색이 칠해진 $A, C$와 모두 달라야 하므로 $k-2$가지이고,\n$D$도 $A, C$와 모두 달라야 하며 $B$와는 인접하지 않으므로 $k-2$가지이다.\n따라서 칠하는 방법의 수는 $k(k-1)(k-2)^2=2016$이다.\n$k=8$을 대입하면 $8\\times 7\\times 6^2=56\\times 36=2016$이므로 $k=8$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "4개 영역 색칠 평면도는 그래프/영역 분할 도식이므로 구체적 작도 명세로 관리함",
      "constructionSpec": {
        "type": "planar_4_regions_coloring",
        "regions": [
          "A",
          "B",
          "C",
          "D"
        ],
        "adjacencies": [
          [
            "A",
            "C"
          ],
          [
            "A",
            "B"
          ],
          [
            "C",
            "B"
          ],
          [
            "A",
            "D"
          ],
          [
            "C",
            "D"
          ]
        ],
        "notes": "가운데 A와 C가 경계를 맞대고, 위쪽 B와 아래쪽 D가 각각 A, C와 경계를 공유하며 B와 D는 만나지 않도록 4개 영역을 그린다."
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "영역별 색칠 가짓수 곱셈 방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방법의 수를 $2016$으로 재설계해 $k=8$을 방정식 $k(k-1)(k-2)^2=2016$에서 구하게 했다.",
    "level": "중",
    "primaryMethod": "$A, C$를 먼저 칠하고 $B, D$가 각각 $A, C$만 피하면 되므로 $k(k-1)(k-2)^2=2016$을 세워 $k=8$을 구한다.",
    "decisiveStep": "$B$와 $D$가 인접하지 않으므로 둘 다 $(k-2)$가지씩 독립 선택됨을 파악한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "단계별 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_GRAPH_PATH_COLOR",
      "why": "high1.json H1-RPM-296(DIRECT_ACTIVE): 4영역 색칠 방법 수 2016의 색 수 k 역산"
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
            "quote": "자연수 $k$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 칠하는 방법의 수는 $k(k-1)(k-2)^2=2016$이다.",
            "evidenceType": "IMPLIED",
            "justification": "영역별 선택 가능한 색의 수를 차례로 곱해 방정식을 세움"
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
    "category": "행렬의 연산과 성분의 합",
    "tags": [
      "객관식",
      "행렬",
      "성분"
    ],
    "content": "세 이차 정사각행렬 $A=\\begin{pmatrix}a&0\\\\0&0\\end{pmatrix}$, $B$, $C$가 다음 조건을 만족시킨다.\n(가) $AB=CA$\n(나) 행렬 $B$의 모든 성분의 합은 $-3$이다.\n$2B+C=\\begin{pmatrix}1&-3\\\\2&4\\end{pmatrix}$일 때, 행렬 $C$의 모든 성분의 합을 구하면? (단, $a\\ne 0$) [4.7점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "행렬 $2B+C$의 모든 성분의 합은 행렬 $B$의 모든 성분의 합의 $2$배와 행렬 $C$의 모든 성분의 합을 더한 것과 같다.\n$2B+C=\\begin{pmatrix}1&-3\\\\2&4\\end{pmatrix}$의 모든 성분의 합은 $1+(-3)+2+4=4$이다.\n행렬 $C$의 모든 성분의 합을 $s$라 하면 행렬 $B$의 모든 성분의 합이 $-3$이므로\n$$2(-3)+s=4 \\implies s=10$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 실수배와 덧셈의 선형성을 이용해 모든 성분의 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분 합 선형성 적용만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$B+C$를 $2B+C$로 바꾸어 실수배까지 포함한 성분 합 선형성을 적용하게 했다.",
    "level": "중",
    "primaryMethod": "행렬 합의 성분의 합이 각 행렬 성분의 합의 선형결합임을 이용해 $2(-3)+s=4$에서 $s=10$을 구한다.",
    "decisiveStep": "조건 (가)에 얽매이지 않고 $2B+C$의 성분 합 선형성을 바로 적용한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 연산",
      "l4": "덧셈·뺄셈·실수배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT",
      "why": "high1.json H1-RPM-200(DIRECT_ACTIVE): 2B+C의 모든 성분 합 선형성 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "성분",
            "src": "stem",
            "quote": "행렬 $C$의 모든 성분의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "solution",
            "quote": "행렬 $2B+C$의 모든 성분의 합은 행렬 $B$의 모든 성분의 합의 $2$배와",
            "evidenceType": "IMPLIED",
            "justification": "행렬 덧셈과 실수배의 성분 합 선형성을 이용함"
          }
        ],
        "given": [
          {
            "term": "정사각행렬",
            "src": "stem",
            "quote": "세 이차 정사각행렬 $A=\\begin{pmatrix}a&0\\\\0&0\\end{pmatrix}$"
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
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "조합과 부등식",
    "tags": [
      "단답형",
      "조합",
      "자연수"
    ],
    "content": "<서논술형 1> $1$부터 $n$($n\\ge 9$)까지의 자연수 중에서 서로 다른 $5$개의 수를 뽑으려고 한다. 뽑은 $5$개의 수를 작은 것부터 크기 순서대로 나열했을 때 $3$번째에 놓이는 수가 $7$인 경우의 수가 $300$ 이상이 되도록 하는 자연수 $n$의 최솟값을 풀이 과정과 함께 구하시오. [5점]",
    "choices": [],
    "answer": "$14$",
    "solution": "$3$번째 수가 $7$이려면 $7$을 반드시 뽑고, $7$보다 작은 수 $1, 2, 3, 4, 5, 6$의 $6$개 중 $2$개, $7$보다 큰 수 $8, 9, \\ldots, n$의 $n-7$개 중 $2$개를 뽑아야 한다.\n따라서 조건을 만족하는 경우의 수는\n$${}_6\\mathrm{C}_2\\times {}_{n-7}\\mathrm{C}_2=15\\times\\frac{(n-7)(n-8)}{2}\\ge 300$$\n양변을 $15$로 나누고 $2$를 곱하면\n$$(n-7)(n-8)\\ge 40$$\n$n=13$일 때 $6\\times 5=30<40$, $n=14$일 때 $7\\times 6=42\\ge 40$이므로 구하는 자연수 $n$의 최솟값은 $14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "크기 순서 조건이 있는 조합의 수가 300 이상이 될 최소 자연수 n을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 부등식 세우기와 자연수 대입 확인만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3$번째 수를 $7$로, 하한을 $300$으로 바꾸어 새로운 조합 부등식을 풀게 했다.",
    "level": "중상",
    "primaryMethod": "$7$보다 작은 $6$개 중 $2$개, 큰 $(n-7)$개 중 $2$개를 뽑는 ${}_6\\mathrm{C}_2\\cdot {}_{n-7}\\mathrm{C}_2\\ge 300$을 푼다.",
    "decisiveStep": "$(n-7)(n-8)\\ge 40$을 만족하는 최소 자연수 $n=14$를 찾는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 중앙값 7인 5개 수 선택 조합 부등식"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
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
            "quote": "자연수 $n$의 최솟값을 풀이 과정과 함께 구하시오."
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_6\\mathrm{C}_2\\times {}_{n-7}\\mathrm{C}_2=15\\times\\frac{(n-7)(n-8)}{2}\\ge 300",
            "evidenceType": "IMPLIED",
            "justification": "7보다 작은 수와 큰 수에서 2개씩 뽑는 조합의 곱으로 부등식을 세움"
          }
        ],
        "given": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "자연수 $n$의 최솟값을"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "연립부등식과 정수해의 합",
    "tags": [
      "서술형",
      "연립부등식",
      "절댓값",
      "이차부등식",
      "정수"
    ],
    "content": "<서논술형 2> $x$에 대한 연립부등식 $\\begin{cases}|x-k|<3\\\\x^2-x-6\\le 0\\end{cases}$을 만족시키는 정수 $x$가 존재할 때, 이 연립부등식을 만족시키는 모든 정수 $x$의 값의 합을 $p$라 하자. $p=5$가 되도록 하는 모든 정수 $k$의 값의 합을 풀이 과정과 함께 구하시오. [7점]",
    "choices": [],
    "answer": "$5$",
    "solution": "두 번째 부등식을 풀면 $(x-3)(x+2)\\le 0$이므로 $-2\\le x\\le 3$이고, 이 안의 정수는 $-2, -1, 0, 1, 2, 3$이다.\n첫 번째 부등식은 $k-3<x<k+3$이므로 $k$가 정수일 때 이 안의 정수는 $k-2, k-1, k, k+1, k+2$의 $5$개이다.\n두 집합의 공통 정수의 합 $p$가 $5$가 되는 정수 $k$를 조사하면 다음과 같다.\n- $k\\le -4$일 때: 공통 정수가 없거나 $\\{-2\\}$뿐이므로 $p<0$\n- $k=-3$일 때: $\\{-2, -1\\}$, $p=-3$\n- $k=-2$일 때: $\\{-2, -1, 0\\}$, $p=-3$\n- $k=-1$일 때: $\\{-2, -1, 0, 1\\}$, $p=-2$\n- $k=0$일 때: $\\{-2, -1, 0, 1, 2\\}$, $p=0$\n- $k=1$일 때: $\\{-1, 0, 1, 2, 3\\}$, $p=5$\n- $k=2$일 때: $\\{0, 1, 2, 3\\}$, $p=6$\n- $k=3$일 때: $\\{1, 2, 3\\}$, $p=6$\n- $k=4$일 때: $\\{2, 3\\}$, $p=5$\n- $k\\ge 5$일 때: $\\{3\\}$이거나 공집합이므로 $p\\le 3$\n따라서 $p=5$가 되도록 하는 정수 $k$는 $1$과 $4$이고, 구하는 합은 $1+4=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립부등식 공통 정수해 집합의 원소 합이 5가 되는 모든 정수 k를 찾는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 풀이와 이동 창 구간별 정수 합 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식을 $x^2-x-6\\le 0$으로, 목표 합을 $p=5$로 바꾸어 $k=1$과 $k=4$ 두 해를 모두 찾게 한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$-2\\le x\\le 3$과 $(k-3, k+3)$의 교집합 원소를 $k$값에 따라 조사해 합이 $5$가 되는 $k=1, 4$를 찾는다.",
    "decisiveStep": "$k=1$일 때 $5$개 원소 $\\{-1,0,1,2,3\\}$의 합도 $5$이고, $k=4$일 때 $2$개 원소 $\\{2,3\\}$의 합도 $5$임을 빠짐없이 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 이동 절댓값 구간과 이차부등식 공통 정수해 합"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $k$의 값의 합을 풀이 과정과 함께 구하시오."
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "두 집합의 공통 정수의 합 $p$가 $5$가 되는 정수 $k$를 조사하면 다음과 같다.",
            "evidenceType": "IMPLIED",
            "justification": "정수 k의 위치에 따라 공통 정수 집합을 분류해 합 p=5를 찾음"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases}|x-k|<3\\\\x^2-x-6\\le 0\\end{cases}$을"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|x-k|<3"
          }
        ]
      }
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 곱셈과 경로의 수",
    "tags": [
      "서술형",
      "행렬",
      "성분"
    ],
    "content": "<서논술형 3> 어느 여행사에서 두 지점 $1$과 $2$ 사이에 다음 다섯 개의 관광 코스 $A, B, C, D, E$를 운영하고 있다. (같은 코스를 여러 번 이용할 수 있다.) [총 8점]\n- 코스 $A$: 출발 $1$ $\\to$ 도착 $1$\n- 코스 $B, C$: 출발 $1$ $\\to$ 도착 $2$\n- 코스 $D$: 출발 $2$ $\\to$ 도착 $1$\n- 코스 $E$: 출발 $2$ $\\to$ 도착 $2$\n$i$지점에서 출발하여 $j$지점에 도착하는 코스의 수를 $(i, j)$ 성분으로 하는 이차 정사각행렬을 $M$이라 할 때, 다음 물음에 답하시오.\n(1) 행렬 $M$을 구하시오. [2점]\n(2) 행렬 $M$을 이용하여 어떤 지점에서 출발하여 세 코스를 이어서 관광하고 어떤 지점에 도착하는 모든 경우의 수의 합을 구하시오. [6점]",
    "choices": [],
    "answer": "$M=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}$, $29$",
    "solution": "(1) $1\\to 1$은 $1$개($A$), $1\\to 2$는 $2$개($B, C$), $2\\to 1$은 $1$개($D$), $2\\to 2$는 $1$개($E$)이므로\n$$M=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}$$\n(2) $i$지점에서 출발해 세 코스를 이어서 $j$지점에 도착하는 경우의 수는 행렬 $M^3$의 $(i, j)$ 성분과 같다.\n$$M^2=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}=\\begin{pmatrix}3&4\\\\2&3\\end{pmatrix}$$\n$$M^3=M^2 M=\\begin{pmatrix}3&4\\\\2&3\\end{pmatrix}\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}=\\begin{pmatrix}7&10\\\\5&7\\end{pmatrix}$$\n따라서 구하는 모든 경우의 수의 합은 $M^3$의 모든 성분의 합이므로 $7+10+5+7=29$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유향 그래프 인접행렬 M을 구성하고 M^3의 모든 성분 합으로 3단계 경로 수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 구성과 M^2, M^3 행렬 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코스 구성을 바꾸어 $1\\to 1$ 자가 루프가 있는 행렬 $M=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}$의 $M^3$ 성분 합을 구하게 했다.",
    "level": "상",
    "primaryMethod": "코스 수로 행렬 $M=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}$을 세운 뒤 $M^3$의 모든 성분의 합 $29$를 계산한다.",
    "decisiveStep": "세 코스를 이어서 이동하는 경우의 수가 $M^3$의 각 성분임을 연결해 행렬 곱셈을 수행한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬의 곱셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
      "templateKey": "TPL_H1_MATRIX_PRODUCT_MODEL",
      "why": "high1.json H1-RPM-297(DIRECT_ACTIVE): 관광 코스 인접행렬 M과 M^3 경로 수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "성분",
            "src": "stem",
            "quote": "$(i, j)$ 성분으로 하는 이차 정사각행렬을 $M$이라 할 때"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "solution",
            "quote": "행렬 $M^3$의 $(i, j)$ 성분과 같다.",
            "evidenceType": "EXPLICIT",
            "justification": "3단계 경로 수를 인접행렬의 세제곱 M^3으로 모델링하여 계산함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "M^3=M^2 M"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
