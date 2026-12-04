/* 2026학년도 금당고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "26_금당고_1학기_기말_고1_유사2";
window.examDisplayTitle = "26_금당고_1학기_기말_고1_유사2";
window.examMeta = {
  "stem": "26_금당고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/2026/26_금당고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 20,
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
    "category": "삼차방정식의 풀이",
    "tags": [
      "객관식",
      "삼차방정식",
      "인수분해"
    ],
    "content": "삼차방정식 $x^3-3x^2-4x=0$의 가장 큰 근과 가장 작은 근의 차를 구하면? [4.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "좌변을 인수분해하면\n$$x(x^2-3x-4)=x(x-4)(x+1)=0$$\n따라서 근은 $x=-1$, $x=0$, $x=4$이다.\n가장 큰 근은 $4$, 가장 작은 근은 $-1$이므로 구하는 차는 $4-(-1)=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식을 인수분해하여 근의 차를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 묶기와 이차식 인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 나열 대신 이차항을 포함한 삼차방정식의 가장 큰 근과 가장 작은 근의 차를 구하게 했다.",
    "level": "하",
    "primaryMethod": "$x$로 묶어 $x(x-4)(x+1)=0$으로 인수분해한 뒤 최댓근 $4$와 최솟근 $-1$의 차를 구한다.",
    "decisiveStep": "세 근 $-1, 0, 4$에서 가장 큰 근과 가장 작은 근의 차 $4-(-1)=5$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-172(DIRECT_ACTIVE): 삼차방정식 인수분해 후 근의 차 계산"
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
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-3x^2-4x=0$의"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "좌변을 인수분해하면",
            "evidenceType": "EXPLICIT",
            "justification": "공통인수 x를 묶어 세 일차식의 곱으로 인수분해함"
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
    "points": 4.5,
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
    "content": "연립부등식 $\\begin{cases}3x-5\\le 2x+1\\\\4x+3>x-6\\end{cases}$을 만족시키는 정수 $x$의 최댓값과 최솟값의 곱을 구하면? [4.5점]",
    "choices": [
      "$-18$",
      "$-15$",
      "$-14$",
      "$-12$",
      "$-6$"
    ],
    "answer": "④",
    "solution": "첫 번째 부등식을 풀면 $x\\le 6$이다.\n두 번째 부등식을 풀면 $3x>-9$에서 $x>-3$이다.\n따라서 연립부등식의 해는 $-3<x\\le 6$이다.\n정수 $x$의 최댓값은 $6$, 최솟값은 $-2$이므로 구하는 곱은 $6\\times (-2)=-12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식을 풀어 정수해의 최댓값과 최솟값의 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 풀이 및 경계 정수 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 해의 범위 선택을 정수해의 최댓값·최솟값 곱 계산으로 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "두 부등식의 공통범위 $-3<x\\le 6$을 구한 뒤 최댓값 $6$과 최솟값 $-2$를 곱한다.",
    "decisiveStep": "등호 포함 여부를 구분해 정수 최솟값이 $-3$이 아닌 $-2$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-179(DIRECT_ACTIVE): 연립부등식 정수해 최대·최소 곱"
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
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases}3x-5\\le 2x+1\\\\4x+3>x-6\\end{cases}$을 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "두 일차부등식을 풀어 공통범위를 구함"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "정수 $x$의 최댓값은 $6$"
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
    "category": "절댓값 기호를 포함한 부등식",
    "tags": [
      "객관식",
      "부등식",
      "절댓값",
      "정수"
    ],
    "content": "부등식 $2<|x-3|\\le 5$를 만족시키는 모든 정수 $x$의 값의 합을 구하면? [4.5점]",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "①",
    "solution": "$2<|x-3|\\le 5$에서\n$$-5\\le x-3<-2 \\quad \\text{또는} \\quad 2<x-3\\le 5$$\n각 변에 $3$을 더하면\n$$-2\\le x<1 \\quad \\text{또는} \\quad 5<x\\le 8$$\n이를 만족시키는 정수 $x$는 $-2, -1, 0, 6, 7, 8$이므로 그 합은\n$$(-2)+(-1)+0+6+7+8=18$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이중 절댓값 부등식을 만족하는 정수해의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 부등식 풀이와 정수 나열만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 절댓값 부등식 $|2x-7|\\ge 3$을 양쪽 경계가 있는 $2<|x-3|\\le 5$의 정수해 합으로 발전시켰다.",
    "level": "하",
    "primaryMethod": "$2<|x-3|\\le 5$를 $-5\\le x-3<-2$ 또는 $2<x-3\\le 5$로 풀어 정수 $x$를 모두 더한다.",
    "decisiveStep": "양쪽 부등호의 등호 유무를 정확히 구분해 $-2, -1, 0, 6, 7, 8$을 추출한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
      "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL",
      "why": "high1.json H1-RPM-290(DIRECT_ACTIVE): 연립 절댓값 부등식 정수해 합"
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
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $x$의 값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "부등식 $2<|x-3|\\le 5$를 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "절댓값의 기하적 범위로 두 구간 부등식을 세움"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $2<|x-3|\\le 5$를"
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
    "points": 4.5,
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
    "category": "이차부등식의 해",
    "tags": [
      "객관식",
      "이차부등식"
    ],
    "content": "이차부등식 $x^2-ax+b<0$의 해가 $-2<x<5$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값을 구하면? [4.5점]",
    "choices": [
      "$-13$",
      "$-7$",
      "$7$",
      "$10$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "해가 $-2<x<5$이고 $x^2$의 계수가 $1$인 이차부등식은\n$$(x+2)(x-5)<0$$\n$$x^2-3x-10<0$$\n이므로 $a=3$, $b=-10$이다.\n따라서 $a-b=3-(-10)=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "해의 범위가 주어진 이차부등식의 계수를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해로부터 이차식 작성 및 계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식을 직접 푸는 방향에서 해가 주어졌을 때 계수를 역산하는 구조로 전환했다.",
    "level": "하",
    "primaryMethod": "해 $-2<x<5$로부터 $(x+2)(x-5)<0$을 전개해 $a=3, b=-10$을 구한다.",
    "decisiveStep": "부호에 유의하여 $a-b=3-(-10)=13$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 해가 주어진 이차부등식의 계수 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 $-2<x<5$일 때"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "solution",
            "quote": "(x+2)(x-5)<0",
            "evidenceType": "IMPLIED",
            "justification": "해의 경계로 인수를 세워 전개하고 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2-ax+b<0$의"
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
    "points": 4.6,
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
    "category": "순열과 조합의 계산",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "등식 ${}_n\\mathrm{P}_2+{}_n\\mathrm{C}_2=45$를 만족시키는 자연수 $n$의 값을 구하면? (단, $n\\ge 2$) [4.6점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "${}_n\\mathrm{P}_2=n(n-1)$, ${}_n\\mathrm{C}_2=\\dfrac{n(n-1)}{2}$이므로\n$$n(n-1)+\\frac{n(n-1)}{2}=\\frac{3}{2}n(n-1)=45$$\n양변에 $\\dfrac{2}{3}$를 곱하면 $n(n-1)=30$이다.\n$6\\times 5=30$이고 $n\\ge 2$인 자연수이므로 $n=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열과 조합의 합이 주어진 방정식에서 자연수 n을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순열·조합 공식 대입과 방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 수치 계산을 미지수 $n$에 대한 순열·조합 방정식 풀이로 전환했다.",
    "level": "하",
    "primaryMethod": "${}_n\\mathrm{P}_2=2\\cdot {}_n\\mathrm{C}_2$임을 이용해 $\\frac{3}{2}n(n-1)=45$에서 $n=6$을 구한다.",
    "decisiveStep": "$n(n-1)=30$에서 연속한 두 자연수의 곱으로 $n=6$을 즉시 찾는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): nP2+nC2=45 방정식의 자연수 n 구하기"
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
            "quote": "등식 ${}_n\\mathrm{P}_2+{}_n\\mathrm{C}_2=45$를 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "순열과 조합 정의식을 대입해 n(n-1)=30을 품"
          }
        ],
        "given": [
          {
            "term": "순열",
            "src": "stem",
            "quote": "${}_n\\mathrm{P}_2+{}_n\\mathrm{C}_2=45$"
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
    "points": 4.6,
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
    "category": "서로 같은 행렬",
    "tags": [
      "객관식",
      "행렬",
      "성분"
    ],
    "content": "등식 $\\begin{pmatrix}a+b&3\\\\2a-b&c^2\\end{pmatrix}=\\begin{pmatrix}5&3\\\\4&2c+3\\end{pmatrix}$이 성립할 때, $a+b+c$의 값을 구하면? (단, $a, b$는 상수이고 $c>0$이다.) [4.6점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "두 행렬이 서로 같으므로 대응하는 성분이 각각 같다.\n$$a+b=5, \\quad 2a-b=4, \\quad c^2=2c+3$$\n앞의 두 식을 더하면 $3a=9$에서 $a=3$이고, $b=2$이다.\n또 $c^2-2c-3=(c-3)(c+1)=0$이고 $c>0$이므로 $c=3$이다.\n따라서 $a+b+c=3+2+3=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 행렬이 서로 같을 조건을 연립방정식과 이차방정식으로 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분 비교와 방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 1:1 비교에서 $a, b$ 연립방정식과 $c$의 이차방정식($c>0$)이 결합된 상등 조건으로 발전시켰다.",
    "level": "중하",
    "primaryMethod": "대응 성분 비교로 $a+b=5, 2a-b=4$를 연립해 $a, b$를 구하고, $c^2=2c+3$의 양수 근 $c=3$을 구한다.",
    "decisiveStep": "이차방정식 $c^2-2c-3=0$의 두 근 중 $c>0$ 조건에 맞는 $c=3$을 선택한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 뜻",
      "l4": "같은 행렬"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_EQUALITY",
      "why": "high1.json H1-RPM-199(DIRECT_ACTIVE): 연립·이차방정식이 결합된 행렬 상등 조건"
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
            "quote": "대응하는 성분이 각각 같다."
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "solution",
            "quote": "두 행렬이 서로 같으므로",
            "evidenceType": "EXPLICIT",
            "justification": "행렬 상등 조건으로 성분별 방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "앞의 두 식을 더하면 $3a=9$에서 $a=3$이고, $b=2$이다."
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
    "category": "행렬의 곱셈",
    "tags": [
      "객관식",
      "행렬",
      "성분"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}2&-1\\\\3&4\\end{pmatrix}$, $B=\\begin{pmatrix}x\\\\2\\end{pmatrix}$에 대하여 행렬 $AB$의 모든 성분의 합이 $16$일 때, 상수 $x$의 값을 구하면? [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "행렬의 곱 $AB$를 계산하면\n$$AB=\\begin{pmatrix}2&-1\\\\3&4\\end{pmatrix}\\begin{pmatrix}x\\\\2\\end{pmatrix}=\\begin{pmatrix}2x-2\\\\3x+8\\end{pmatrix}$$\n모든 성분의 합이 $16$이므로\n$$(2x-2)+(3x+8)=5x+6=16$$\n따라서 $5x=10$이므로 $x=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 곱 AB의 모든 성분 합 조건으로부터 미지수 x를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 곱셈과 일차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "성분 합 계산에서 $B$에 미지수 $x$를 배치해 성분 합 조건으로 $x$를 역산하게 했다.",
    "level": "중하",
    "primaryMethod": "$AB=\\begin{pmatrix}2x-2\\\\3x+8\\end{pmatrix}$을 계산한 뒤 두 성분의 합 $5x+6=16$을 푼다.",
    "decisiveStep": "$2\\times 2$ 행렬과 $2\\times 1$ 행렬의 곱을 구해 성분 합 방정식을 세운다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬의 곱셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
      "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT",
      "why": "high1.json H1-RPM-201(DIRECT_ACTIVE): 행렬 곱셈 결과의 성분 합으로 미지수 역산"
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
            "quote": "모든 성분의 합이 $16$일 때"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬 $AB$의 모든 성분의 합이 $16$일 때",
            "evidenceType": "IMPLIED",
            "justification": "행렬의 곱 AB를 계산한 뒤 성분 합을 16으로 둠"
          }
        ],
        "given": [],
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
    "points": 4.7,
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
    "category": "연립이차방정식과 대칭식",
    "tags": [
      "객관식",
      "연립이차방정식",
      "곱셈공식"
    ],
    "content": "연립방정식 $\\begin{cases}x+y=5\\\\x^2+y^2=17\\end{cases}$을 만족시키는 $x, y$에 대하여 $|x^3-y^3|$의 값을 구하면? [4.7점]",
    "choices": [
      "$63$",
      "$65$",
      "$67$",
      "$69$",
      "$71$"
    ],
    "answer": "①",
    "solution": "$(x+y)^2=x^2+y^2+2xy$에서 $25=17+2xy$이므로 $xy=4$이다.\n따라서 $(x-y)^2=x^2+y^2-2xy=17-8=9$이므로 $|x-y|=3$이다.\n그러므로\n$$|x^3-y^3|=|x-y|(x^2+xy+y^2)=3\\times (17+4)=63$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식의 합과 제곱합에서 |x^3-y^3|을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 세제곱 차 인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$|x+y|$ 계산을 $|x^3-y^3|$ 계산으로 확장해 $xy$와 $|x-y|$를 모두 구하게 했다.",
    "level": "중",
    "primaryMethod": "$xy=4$와 $|x-y|=3$을 먼저 구한 뒤 $|x^3-y^3|=|x-y|(x^2+xy+y^2)$에 대입한다.",
    "decisiveStep": "$(x-y)^2=9$에서 $|x-y|=3$을 얻고 세제곱 차 인수분해 공식을 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "대칭식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
      "why": "high1.json H1-RPM-175(DIRECT_ACTIVE): 대칭형 연립방정식에서 |x^3-y^3| 계산"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$|x^3-y^3|$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "(x+y)^2=x^2+y^2+2xy",
            "evidenceType": "IMPLIED",
            "justification": "곱셈공식 변형으로 xy와 |x-y|를 구하고 x^3-y^3을 계산함"
          }
        ],
        "given": [
          {
            "term": "연립이차방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}x+y=5\\\\x^2+y^2=17\\end{cases}$을 만족시키는"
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
    "category": "절댓값 기호를 두 개 포함한 부등식",
    "tags": [
      "객관식",
      "부등식",
      "절댓값"
    ],
    "content": "부등식 $|x+1|+2|x-2|\\le 7$의 해가 $a\\le x\\le b$일 때, $a+b$의 값을 구하면? (단, $a, b$는 상수이다.) [4.7점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "절댓값 안이 $0$이 되는 $x=-1$과 $x=2$를 기준으로 구간을 나눈다.\n(i) $x<-1$일 때: $-(x+1)-2(x-2)\\le 7 \\implies -3x+3\\le 7 \\implies x\\ge -\\dfrac{4}{3}$. 따라서 $-\\dfrac{4}{3}\\le x<-1$.\n(ii) $-1\\le x<2$일 때: $(x+1)-2(x-2)\\le 7 \\implies -x+5\\le 7 \\implies x\\ge -2$. 따라서 $-1\\le x<2$.\n(iii) $x\\ge 2$일 때: $(x+1)+2(x-2)\\le 7 \\implies 3x-3\\le 7 \\implies x\\le\\dfrac{10}{3}$. 따라서 $2\\le x\\le\\dfrac{10}{3}$.\n(i), (ii), (iii)을 합치면 해는 $-\\dfrac{4}{3}\\le x\\le\\dfrac{10}{3}$이므로 $a=-\\dfrac{4}{3}$, $b=\\dfrac{10}{3}$이다.\n따라서 $a+b=-\\dfrac{4}{3}+\\dfrac{10}{3}=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값이 두 개인 일차부등식을 구간 분할로 풀어 해의 양 끝값 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3개 구간 분할과 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수 위치와 상수항을 바꾸어 분수 경계 $-\\frac{4}{3}\\le x\\le\\frac{10}{3}$의 양 끝값 합을 구하게 했다.",
    "level": "중",
    "primaryMethod": "$x=-1, 2$를 경계로 $3$개 구간을 나누어 부등식을 푼 뒤 합집합을 구해 $a+b$를 계산한다.",
    "decisiveStep": "가운데 구간 $-1\\le x<2$에서 전 구간이 해에 포함됨을 확인해 하나의 연결된 구간을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
      "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
      "why": "high1.json H1-RPM-292(DIRECT_ACTIVE): 이중 절댓값 일차부등식 구간 분할 풀이"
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
            "justification": "x=-1, 2를 경계로 세 구간으로 나누어 품"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "절댓값 안이 $0$이 되는 $x=-1$과 $x=2$를"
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
    "points": 4.7,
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
    "category": "연립부등식의 활용",
    "tags": [
      "객관식",
      "연립부등식",
      "자연수"
    ],
    "content": "연속하는 다섯 홀수의 합이 $98$보다 크고 $112$보다 작을 때, 이 다섯 홀수 중 가장 작은 수를 구하면? [4.7점]",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "①",
    "solution": "다섯 홀수 중 가운데 수를 $x$라 하면 다섯 홀수는 $x-4, x-2, x, x+2, x+4$이고 그 합은 $5x$이다.\n$$98<5x<112$$\n$$19.6<x<22.4$$\n$x$는 홀수이므로 $x=21$이다.\n따라서 다섯 홀수는 $17, 19, 21, 23, 25$이고 가장 작은 수는 $17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속하는 다섯 홀수의 합 범위를 연립부등식으로 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "가운데 홀수 설정과 연립부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속 네 자연수에서 연속 다섯 홀수 조건으로 바꾸어 홀수 조건에 따른 유일해 결정과 최솟값을 묻게 했다.",
    "level": "중하",
    "primaryMethod": "다섯 홀수의 합을 가운데 수 $x$를 이용해 $5x$로 나타낸 뒤 $98<5x<112$에서 홀수 $x=21$을 구한다.",
    "decisiveStep": "부등식 범위 $19.6<x<22.4$ 안의 유일한 홀수 $x=21$로부터 가장 작은 수 $21-4=17$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-179(DIRECT_ACTIVE): 연속 다섯 홀수 합 연립부등식 활용"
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
            "src": "solution",
            "quote": "$x$는 홀수이므로 $x=21$이다."
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "98<5x<112",
            "evidenceType": "IMPLIED",
            "justification": "연속 다섯 홀수 합을 5x로 두고 연립부등식을 품"
          }
        ],
        "given": [],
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
    "points": 4.7,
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
    "category": "순열과 조합의 구분",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "서로 다른 $5$개의 상자 $A, B, C, D, E$에 공 $3$개를 넣으려고 한다. 각 상자에 많아야 공 $1$개를 넣고 상자 $A$에는 반드시 공을 넣을 때, 서로 다른 공 $3$개를 넣는 경우의 수를 $a$, 똑같은 공 $3$개를 넣는 경우의 수를 $b$라 하자. $a+b$의 값을 구하면? [4.7점]",
    "choices": [
      "$36$",
      "$38$",
      "$40$",
      "$42$",
      "$44$"
    ],
    "answer": "④",
    "solution": "(i) 서로 다른 공 $3$개를 넣는 경우: 먼저 상자 $A$에 넣을 공을 고르는 경우가 $3$가지이고, 남은 공 $2$개를 나머지 $4$개의 상자 $B, C, D, E$ 중 서로 다른 $2$개에 넣는 경우가 ${}_4\\mathrm{P}_2=12$가지이므로\n$$a=3\\times 12=36$$\n(ii) 똑같은 공 $3$개를 넣는 경우: 상자 $A$에 공 $1$개를 넣고, 나머지 $4$개의 상자 중 공을 넣을 $2$개의 상자를 고르면 되므로\n$$b={}_4\\mathrm{C}_2=6$$\n따라서 $a+b=36+6=42$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특정 상자 포함 조건이 있는 순열과 조합의 차이를 비교해 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순열과 조합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상자 $A$에 반드시 공을 넣어야 하는 조건을 추가해 순열과 조합의 차이를 정밀하게 판별하게 했다.",
    "level": "중",
    "primaryMethod": "상자 $A$에 공을 먼저 배정한 뒤, 서로 다른 공은 $3\\times {}_4\\mathrm{P}_2$, 똑같은 공은 ${}_4\\mathrm{C}_2$로 센다.",
    "decisiveStep": "서로 다른 공일 때 상자 $A$에 어떤 공을 넣는지 선택하는 $3$가지를 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "순열과 조합 구별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-193(RPM_ONLY): 특정 상자 필수 포함 조건의 순열·조합 비교"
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
            "quote": "남은 공 $2$개를 나머지 $4$개의 상자 $B, C, D, E$ 중 서로 다른 $2$개에 넣는 경우가 ${}_4\\mathrm{P}_2=12$가지이므로"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "b={}_4\\mathrm{C}_2=6",
            "evidenceType": "IMPLIED",
            "justification": "구별 여부에 따라 순열과 조합을 각각 적용함"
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
    "points": 4.8,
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
    "category": "경우의 수와 도로망",
    "tags": [
      "객관식",
      "경우분류",
      "곱의법칙",
      "합의법칙"
    ],
    "content": "그림과 같이 네 지역 $A, B, C, D$를 연결하는 도로망에서 $A$와 $B$ 사이에는 $2$개, $A$와 $D$ 사이에는 $3$개, $B$와 $D$ 사이에는 $2$개, $B$와 $C$ 사이에는 $2$개, $D$와 $C$ 사이에는 $1$개의 도로가 있다. $A$지역을 출발하여 각 지역을 두 번 이상 지나지 않으면서 $C$지역으로 가는 방법의 수를 구하면? [4.8점]",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "⑤",
    "solution": "$A$에서 $C$로 가는 경로를 중복 없이 나누어 세면 다음과 같다.\n(i) $A \\to B \\to C$: $2\\times 2=4$가지\n(ii) $A \\to D \\to C$: $3\\times 1=3$가지\n(iii) $A \\to B \\to D \\to C$: $2\\times 2\\times 1=4$가지\n(iv) $A \\to D \\to B \\to C$: $3\\times 2\\times 2=12$가지\n따라서 구하는 방법의 수는 $4+3+4+12=23$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "네 정점 A, B, C, D 사이의 다중 곡선 도로망은 표준 1차/2차 함수 플랜 범위 밖이므로 작도 명세로 관리함",
      "constructionSpec": {
        "type": "multi_edge_network_graph",
        "nodes": [
          {
            "id": "A",
            "pos": [
              0,
              0
            ]
          },
          {
            "id": "B",
            "pos": [
              2,
              1.5
            ]
          },
          {
            "id": "D",
            "pos": [
              2,
              -1.5
            ]
          },
          {
            "id": "C",
            "pos": [
              4,
              0
            ]
          }
        ],
        "edges": [
          {
            "from": "A",
            "to": "B",
            "count": 2
          },
          {
            "from": "A",
            "to": "D",
            "count": 3
          },
          {
            "from": "B",
            "to": "D",
            "count": 2
          },
          {
            "from": "B",
            "to": "C",
            "count": 2
          },
          {
            "from": "D",
            "to": "C",
            "count": 1
          }
        ],
        "notes": "각 정점 사이에 지정된 개수만큼 서로 겹치지 않는 부드러운 곡선 도로를 그린다."
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4가지 경로 분류와 곱의 법칙·합의 법칙 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 구간 도로 수를 재구성해 $A\\to D\\to B\\to C$ 경로 비중이 크게 나타나도록 변형했다.",
    "level": "중",
    "primaryMethod": "경유 지역 순서에 따라 $A\\to B\\to C$, $A\\to D\\to C$, $A\\to B\\to D\\to C$, $A\\to D\\to B\\to C$의 $4$가지로 분류해 더한다.",
    "decisiveStep": "$B$와 $D$ 사이 도로가 $2$개이므로 $4$지역을 모두 지나는 두 경로 $A\\to B\\to D\\to C$와 $A\\to D\\to B\\to C$를 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-186(DIRECT_ACTIVE): 다중 도로망에서 중복 없는 경로의 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$A$에서 $C$로 가는 경로를 중복 없이 나누어 세면 다음과 같다."
          }
        ],
        "method": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "따라서 구하는 방법의 수는 $4+3+4+12=23$이다.",
            "evidenceType": "IMPLIED",
            "justification": "4가지 서로 다른 경로의 경우의 수를 곱의 법칙으로 구한 뒤 합함"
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
    "points": 4.8,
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
    "category": "조합의 활용",
    "tags": [
      "객관식",
      "조합"
    ],
    "content": "남학생 $6$명, 여학생 $5$명 중에서 $4$명의 임원을 선출하려고 한다. 다음 각 경우의 수 $a, b, c$에 대하여 $a+b+c$의 값을 구하면? [4.8점]\n(가) 남학생 $2$명, 여학생 $2$명을 뽑는 경우의 수는 $a$이다.\n(나) 남학생과 여학생을 각각 적어도 $1$명씩 뽑는 경우의 수는 $b$이다.\n(다) 남학생 중 특정한 $1$명은 반드시 포함되고, 여학생 중 특정한 $1$명은 포함되지 않도록 선출하는 경우의 수는 $c$이다.",
    "choices": [
      "$544$",
      "$548$",
      "$552$",
      "$556$",
      "$560$"
    ],
    "answer": "①",
    "solution": "(가) $a={}_6\\mathrm{C}_2\\times {}_5\\mathrm{C}_2=15\\times 10=150$\n(나) 전체 $11$명 중 $4$명을 뽑는 경우의 수에서 모두 남학생이거나 모두 여학생인 경우를 빼면\n$$b={}_{11}\\mathrm{C}_4-({}_6\\mathrm{C}_4+{}_5\\mathrm{C}_4)=330-(15+5)=310$$\n(다) 특정 남학생 $1$명을 미리 뽑고 특정 여학생 $1$명을 제외한 $9$명 중에서 나머지 $3$명을 뽑으면 되므로\n$$c={}_9\\mathrm{C}_3=\\frac{9\\times 8\\times 7}{6}=84$$\n따라서 $a+b+c=150+310+84=544$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 가지 조합 조건(정원 배분, 적어도 1명, 특정 포함·배제)을 계산해 합하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 공식과 여사건 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남녀 인원을 $6$명·$5$명으로 바꾸고 (다)를 특정 $1$명 포함 및 특정 $1$명 제외 조건으로 발전시켰다.",
    "level": "중",
    "primaryMethod": "남녀 조합, 여사건을 이용한 적어도 조건, 포함·배제 조건을 각각 ${}_n\\mathrm{C}_r$로 계산해 합한다.",
    "decisiveStep": "(다)에서 특정 남학생 $1$명을 고정하고 특정 여학생 $1$명을 제외해 남은 $9$명에서 $3$명을 뽑는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 복합 조합 조건 (가)(나)(다) 합 계산"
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
            "quote": "a={}_6\\mathrm{C}_2\\times {}_5\\mathrm{C}_2=15\\times 10=150"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "solution",
            "quote": "전체 $11$명 중 $4$명을 뽑는 경우의 수에서 모두 남학생이거나 모두 여학생인 경우를 빼면",
            "evidenceType": "IMPLIED",
            "justification": "적어도 1명 조건을 여사건으로 계산함"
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "연립이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "연립부등식",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases}x^2-3x-10\\ge 0\\\\x^2-(2a+1)x+a^2+a<0\\end{cases}$이 해를 갖지 않도록 하는 정수 $a$의 개수를 구하면? [4.9점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "첫 번째 부등식을 풀면 $(x-5)(x+2)\\ge 0$이므로 $x\\le -2$ 또는 $x\\ge 5$이다.\n두 번째 부등식을 인수분해하면\n$$(x-a)\\{x-(a+1)\\}<0 \\implies a<x<a+1$$\n연립부등식이 해를 갖지 않으려면 구간 $(a, a+1)$이 $(-\\infty, -2]\\cup [5, \\infty)$와 만나지 않아야 하므로\n$$-2\\le a \\quad \\text{이고} \\quad a+1\\le 5$$\n따라서 $-2\\le a\\le 4$이고 이를 만족시키는 정수 $a$는 $-2, -1, 0, 1, 2, 3, 4$의 $7$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차부등식의 해가 겹치지 않도록 하는 정수 a의 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 수직선 경계 조건 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘째 부등식을 인수분해 가능한 $(x-a)(x-a-1)<0$ 형태로 새로 구성해 양 끝 등호 경계를 판정하게 했다.",
    "level": "중상",
    "primaryMethod": "두 번째 부등식을 $(x-a)(x-a-1)<0$으로 인수분해한 뒤 $(a, a+1)$이 $[-2, 5]$ 안에 포함될 조건을 세운다.",
    "decisiveStep": "열린구간 $(a, a+1)$이므로 경계 $-2\\le a$와 $a+1\\le 5$에 등호가 모두 들어감에 유의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 해가 없는 연립이차부등식의 매개변수 정수 개수"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_SIMULTANEOUS_EQUATION"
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
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "두 번째 부등식을 인수분해하면",
            "evidenceType": "EXPLICIT",
            "justification": "이차식을 (x-a)(x-a-1)로 인수분해해 해의 구간을 구함"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases}x^2-3x-10\\ge 0\\\\x^2-(2a+1)x+a^2+a<0\\end{cases}$이"
          }
        ],
        "condition": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해를 갖지 않도록 하는"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-CORE",
    "conceptClusterKey": "H22-C-09-CORE",
    "category": "행렬의 거듭제곱 주기성",
    "tags": [
      "객관식",
      "행렬",
      "거듭제곱",
      "영행렬"
    ],
    "content": "행렬 $A=\\begin{pmatrix}1&-1\\\\1&0\\end{pmatrix}$과 이차 단위행렬 $E$에 대하여 다음 조건을 만족시키는 자연수 $m, n$의 모든 순서쌍 $(m, n)$의 개수를 구하면? [4.9점]\n(가) $A^m+A^n=O$ (단, $O$는 이차 영행렬이다.)\n(나) $m, n$은 $60$ 이하의 자연수이다.",
    "choices": [
      "$500$",
      "$600$",
      "$700$",
      "$800$",
      "$900$"
    ],
    "answer": "②",
    "solution": "$A^2=\\begin{pmatrix}1&-1\\\\1&0\\end{pmatrix}\\begin{pmatrix}1&-1\\\\1&0\\end{pmatrix}=\\begin{pmatrix}0&-1\\\\1&-1\\end{pmatrix}=A-E$이다.\n따라서\n$$A^3=(A-E)A=A^2-A=(A-E)-A=-E$$\n$$A^4=-A, \\quad A^5=-A^2=E-A, \\quad A^6=E$$\n이므로 $A^k$는 주기 $6$으로 반복되며, $A^{k+3}=-A^k$가 성립한다.\n$A^m+A^n=O$, 즉 $A^n=-A^m$이 되려면 $m$과 $n$을 $6$으로 나눈 나머지의 차가 $3$이어야 한다.\n$1$부터 $60$까지의 자연수 중 $6$으로 나눈 나머지가 $0, 1, 2, 3, 4, 5$인 수는 각각 $10$개씩 있다.\n따라서 임의의 $m\\in\\{1, 2, \\ldots, 60\\}$ ($60$가지)에 대하여 조건을 만족시키는 $n$은 항상 $10$개씩 존재하므로 구하는 순서쌍의 개수는 $60\\times 10=600$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주기 6인 행렬 거듭제곱에 대해 A^m+A^n=O를 만족하는 순서쌍 개수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A^3=-E 주기성 도출과 나머지 쌍 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변을 $E$에서 영행렬 $O$로, 상한을 $60$으로 바꾸어 $A^{k+3}=-A^k$의 대칭 주기 성질을 활용하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$A^3=-E$, $A^6=E$를 유도해 $A^m+A^n=O$가 $n\\equiv m+3\\pmod 6$과 동치임을 파악하고 순서쌍을 센다.",
    "decisiveStep": "합 조건을 $E$에서 영행렬 $O$로 바꾸어 모든 나머지류 $m$에 대해 $n$이 $10$개씩 대칭 대응함을 이용한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "곱셈의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_POWER_IDENTITY",
      "templateKey": "TPL_H1_MATRIX_POWER_PERIOD",
      "why": "high1.json H1-RPM-288(DIRECT_ACTIVE): A^m+A^n=O 만족 6주기 행렬 순서쌍 개수"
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
            "term": "순서쌍",
            "src": "stem",
            "quote": "순서쌍 $(m, n)$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$A^k$는 주기 $6$으로 반복되며",
            "evidenceType": "IMPLIED",
            "justification": "A^3=-E, A^6=E의 6주기를 찾아 나머지 3 차이 쌍을 셈"
          }
        ],
        "given": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬 $A=\\begin{pmatrix}1&-1\\\\1&0\\end{pmatrix}$과"
          }
        ],
        "condition": [
          {
            "term": "영행렬",
            "src": "stem",
            "quote": "$A^m+A^n=O$ (단, $O$는 이차 영행렬이다.)"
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "사차방정식과 복소수 근",
    "tags": [
      "객관식",
      "복소수",
      "켤레복소수",
      "최솟값"
    ],
    "content": "실수 $a, b, c, d$에 대하여 사차방정식 $x^4+ax^3+bx^2+cx+d=0$의 두 근 $\\alpha, \\beta$가 다음 조건을 만족시킬 때, $a+b+c+d$의 최솟값을 구하면? [5점]\n(가) $\\alpha+\\overline{\\alpha}=2$, $\\beta-\\overline{\\beta}=-4i$\n(나) $\\alpha-\\beta$는 $2$가 아닌 실수이다.",
    "choices": [
      "$11$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "④",
    "solution": "$\\alpha=u+yi$, $\\beta=t+zi$ ($u, y, t, z$는 실수)라 하면\n(가)에서 $\\alpha+\\overline{\\alpha}=2u=2 \\implies u=1$, $\\beta-\\overline{\\beta}=2zi=-4i \\implies z=-2$이다.\n따라서 $\\alpha=1+yi$, $\\beta=t-2i$이다.\n(나)에서 $\\alpha-\\beta=(1-t)+(y+2)i$가 실수이므로 허수부분 $y+2=0$, 즉 $y=-2$이다.\n그러므로 $\\alpha=1-2i$, $\\beta=t-2i$이고, $a, b, c, d$가 실수이므로 켤레복소수 $1+2i$와 $t+2i$도 방정식의 근이다. ($t\\ne -1$이므로 네 근이 모두 실근이 아닌 허근 쌍을 이룬다.)\n따라서\n$$x^4+ax^3+bx^2+cx+d=\\{(x-1)^2+4\\}\\{(x-t)^2+4\\}$$\n양변에 $x=1$을 대입하면\n$$1+a+b+c+d=(0+4)\\{(1-t)^2+4\\}=4(1-t)^2+16$$\n$t=1$일 때 $(1-t)^2=0$($\\alpha-\\beta=0\\ne 2$)으로 최솟값이 $16$이므로, $a+b+c+d$의 최솟값은 $16-1=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식의 복소수 근 조건으로부터 켤레근 인수를 세워 계수 합의 최솟값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 성분 결정, 켤레근 인수분해, x=1 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수부와 실수부 조건 수치를 재설계해 $\\alpha=1-2i, \\beta=t-2i$의 켤레근 4차식 최솟값을 구하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\u0007lpha=1-2i, \\beta=t-2i$와 그 켤레근들로 사차식을 $\\{(x-1)^2+4\\}\\{(x-t)^2+4\\}$로 세우고 $x=1$을 대입한다.",
    "decisiveStep": "$1+a+b+c+d=P(1)=4\\{(1-t)^2+4\\}$임을 이용해 $t=1$일 때의 최솟값을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 조건",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-159(DIRECT_ACTIVE): 복소수 조건을 만족하는 실계수 사차방정식 계수 합 최솟값"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$a+b+c+d$의 최솟값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "켤레복소수 $1+2i$와 $t+2i$도 방정식의 근이다.",
            "evidenceType": "EXPLICIT",
            "justification": "실계수 사차방정식의 켤레근 성질로 4개의 근을 모두 구함"
          }
        ],
        "given": [
          {
            "term": "실수부분",
            "src": "solution",
            "quote": "$\\alpha=u+yi$, $\\beta=t+zi$ ($u, y, t, z$는 실수)라 하면"
          }
        ],
        "condition": [
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "허수부분 $y+2=0$, 즉 $y=-2$이다."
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
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "상태 전이 경우의 수",
    "tags": [
      "객관식",
      "경우분류",
      "곱의법칙"
    ],
    "content": "$1$부터 $5$까지 번호가 각각 하나씩 매겨진 $5$개의 바구니가 있다. $1$부터 $5$까지의 눈이 있는 정오각뿔 형태 주사위를 던져 나온 눈의 수가 $n$일 때, $n$번 바구니가 비어 있으면 공을 $1$개 넣고, 공이 들어 있으면 그 공을 꺼내는 시행을 한다. 모든 바구니가 비어 있는 상태에서 주사위를 던지기 시작할 때, $5$회째 시행에서 처음으로 공이 들어 있는 바구니가 $3$개가 되는 경우의 수를 구하면? [5점]",
    "choices": [
      "$720$",
      "$740$",
      "$750$",
      "$760$",
      "$780$"
    ],
    "answer": "⑤",
    "solution": "매 시행마다 공이 들어 있는 바구니의 개수는 $1$만큼 늘어나거나 줄어든다. 처음 $0$개이므로 $1, 3, 5$회 후에는 홀수 개, $2, 4$회 후에는 짝수 개이다.\n$5$회째에 처음으로 $3$개가 되려면 $3$회 후에는 $1$개여야 하고($3$회 후 $3$개이면 조건 위반), $4$회 후에는 $2$개여야 한다($0$개이면 $5$회에 $3$개가 될 수 없음).\n(i) $3$회 후 공이 든 바구니가 $1$개인 경우의 수:\n- 세 번 모두 같은 번호가 나오는 경우: $5$가지\n- 두 번 같은 번호, 한 번 다른 번호가 나오는 경우: 두 번 나올 번호 $5$가지 $\\times$ 한 번 나올 번호 $4$가지 $\\times$ 순서 배치 $3$가지 $=60$가지\n따라서 $3$회 후 $1$개인 경우는 $5+60=65$가지이다.\n(ii) $3$회 후 $1$개에서 $4$회 후 $2$개가 되려면 비어 있는 $4$개의 바구니 중 하나가 나와야 하므로 $4$가지이다.\n(iii) $4$회 후 $2$개에서 $5$회 후 $3$개가 되려면 비어 있는 $3$개의 바구니 중 하나가 나와야 하므로 $3$가지이다.\n따라서 구하는 경우의 수는 $65\\times 4\\times 3=780$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매회 바구니 상태 개수가 +-1씩 변하는 시행의 최초 도달 경우의 수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 상태 개수 조건 분류와 곱의 법칙만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주사위와 바구니 개수를 $6$개에서 $5$개로 바꾸어 새로운 상태 전이 경우의 수($780$)를 계산하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "홀짝성과 '최초 $3$개' 조건으로부터 $3$회 후 $1$개, $4$회 후 $2$개 상태를 확정한 뒤 $65\\times 4\\times 3$을 계산한다.",
    "decisiveStep": "$3$회 후 공이 든 바구니가 $1$개인 경우($5+60=65$가지)를 빠짐없이 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-186(DIRECT_ACTIVE): 5개 바구니 토글 시행 5회 최초 3개 도달 경우의 수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $3$회 후 공이 든 바구니가 $1$개인 경우의 수:"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 구하는 경우의 수는 $65\\times 4\\times 3=780$이다.",
            "evidenceType": "IMPLIED",
            "justification": "3회, 4회, 5회 상태 전이 경우의 수를 곱함"
          }
        ],
        "given": [
          {
            "term": "주사위",
            "src": "stem",
            "quote": "주사위를 던져 나온 눈의 수가 $n$일 때"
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
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 성분과 연산",
    "tags": [
      "서술형",
      "행렬",
      "단위행렬",
      "성분"
    ],
    "content": "<서·논술형 1> $2\\times 2$ 행렬 $A$의 $(i, j)$ 성분 $a_{ij}$가 $a_{ij}=2i-j+1$이고, $B=\\begin{pmatrix}2&-1\\\\1&3\\end{pmatrix}$이라 하자. 등식 $3A-2B+2E=X$를 만족시키는 행렬 $X$와 행렬 $X$의 모든 성분의 합을 구하시오. (단, $E$는 이차 단위행렬이다.) [5점]",
    "choices": [],
    "answer": "$X=\\begin{pmatrix}4&5\\\\10&5\\end{pmatrix}$, 성분의 합 $24$",
    "solution": "행렬 $A$의 각 성분을 구하면\n$a_{11}=2(1)-1+1=2$, $a_{12}=2(1)-2+1=1$, $a_{21}=2(2)-1+1=4$, $a_{22}=2(2)-2+1=3$이므로\n$$A=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$$\n따라서\n$$X=3A-2B+2E=3\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}-2\\begin{pmatrix}2&-1\\\\1&3\\end{pmatrix}+2\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$$\n$$=\\begin{pmatrix}6&3\\\\12&9\\end{pmatrix}-\\begin{pmatrix}4&-2\\\\2&6\\end{pmatrix}+\\begin{pmatrix}2&0\\\\0&2\\end{pmatrix}=\\begin{pmatrix}4&5\\\\10&5\\end{pmatrix}$$\n그러므로 행렬 $X$의 모든 성분의 합은 $4+5+10+5=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "성분 일반항으로 행렬 A를 구하고 일차 행렬식을 계산하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분 대입과 행렬의 실수배·덧셈·뺄셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_{ij}$ 정의식과 행렬 방정식 계수($3A-2B+2E=X$)를 모두 새로 구성한 서술형 문항이다.",
    "level": "중하",
    "primaryMethod": "$a_{ij}=2i-j+1$로 행렬 $A$를 구한 뒤 $3A-2B+2E$를 성분별로 계산한다.",
    "decisiveStep": "$(i, j)$ 성분 정의에서 $a_{12}$와 $a_{21}$의 행·열 번호를 혼동하지 않고 $A$를 구한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 연산",
      "l4": "덧셈·뺄셈·실수배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT",
      "why": "high1.json H1-RPM-200(DIRECT_ACTIVE): 성분 정의 행렬 A와 3A-2B+2E 계산"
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
            "quote": "행렬 $X$의 모든 성분의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "등식 $3A-2B+2E=X$를 만족시키는 행렬 $X$와",
            "evidenceType": "IMPLIED",
            "justification": "성분 정의로 A를 구한 뒤 실수배와 덧셈·뺄셈으로 X를 계산함"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "조합과 분할·분배",
    "tags": [
      "서술형",
      "조합",
      "경우분류"
    ],
    "content": "<서·논술형 2> 어느 캠핑장의 텐트 $A, B, C$는 최대 수용 인원이 각각 $2$명, $3$명, $3$명이다. 모든 텐트에는 어른 없이 어린이만 들어갈 수 없고, 들어가는 순서와 자리 배치는 고려하지 않을 때, 어른 $4$명과 어린이 $2$명이 동시에 각 텐트에 들어가는 방법의 수를 풀이와 함께 상세하게 서술하시오. (단, 비어 있는 텐트가 있을 수 있다.) [7점]",
    "choices": [],
    "answer": "$236$",
    "solution": "텐트 $A, B, C$에 들어가는 어른의 수를 각각 $(p, q, r)$라 하면 $p+q+r=4$, $0\\le p\\le 2$, $0\\le q\\le 3$, $0\\le r\\le 3$이다. 어른이 있는 텐트의 남은 자리에만 어린이가 들어갈 수 있으므로 남은 자리 합이 $2$ 이상인 경우만 가능하다.\n(i) $(p, q, r)=(2, 1, 1)$일 때: 어른 배치는 ${}_4\\mathrm{C}_2\\times {}_2\\mathrm{C}_1\\times {}_1\\mathrm{C}_1=12$가지이고, $A$는 만석이며 $B, C$에 각각 $2$자리씩 남아 어린이 $2$명을 $B, C$에 배정하는 경우는 $2^2=4$가지이므로 $12\\times 4=48$가지이다.\n(ii) $(p, q, r)=(1, 2, 1)$ 또는 $(1, 1, 2)$일 때: 각 경우 어른 배치는 ${}_4\\mathrm{C}_1\\times {}_3\\mathrm{C}_2\\times {}_1\\mathrm{C}_1=12$가지이고, 세 텐트 모두 어른이 있으며 남은 자리는 $(1, 1, 2)$ 또는 $(1, 2, 1)$이므로 어린이 $2$명이 한 텐트(정원 $1$자리 남은 두 텐트 중 하나)에 몰리는 $2$가지를 제외한 $3^2-2=7$가지이다. 따라서 $2\\times (12\\times 7)=168$가지이다.\n(iii) $(p, q, r)=(0, 2, 2)$일 때: 어른 배치는 ${}_4\\mathrm{C}_2=6$가지이고, $B, C$에 각각 $1$자리씩 남으므로 어린이 $2$명을 $B, C$에 $1$명씩 넣는 경우는 $2!=2$가지여서 $6\\times 2=12$가지이다.\n(iv) $(p, q, r)=(0, 3, 1)$ 또는 $(0, 1, 3)$일 때: 각 경우 어른 배치는 ${}_4\\mathrm{C}_3=4$가지이고, 남은 $2$자리가 있는 한 텐트에 어린이 $2$명을 모두 넣어야 하므로 $1$가지씩여서 $2\\times (4\\times 1)=8$가지이다.\n따라서 구하는 방법의 수는 $48+168+12+8=236$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "텐트 정원 제한과 어른 동반 조건 하에서 인원 분배 경우의 수를 세는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "어른 인원수 분포별 경우 분류와 조합 분배 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "텐트 정원 $(2, 3, 3)$과 어른 $4$명·어린이 $2$명 구성으로 바꾸어 잔여 좌석 제약에 따른 경우 분류를 새로 수행하게 했다.",
    "level": "중상",
    "primaryMethod": "텐트별 어른 수 $(p, q, r)$를 기준으로 가능한 경우를 분류하고, 어른이 있는 텐트의 잔여 좌석에 어린이를 배정한다.",
    "decisiveStep": "어른이 없는 텐트에는 어린이가 들어갈 수 없으므로 $(2,2,0), (2,0,2), (1,3,0), (1,0,3)$이 불가능함을 가려낸다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 텐트 정원·어른 동반 인원 분배 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "남은 자리 합이 $2$ 이상인 경우만 가능하다."
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_4\\mathrm{C}_2\\times {}_2\\mathrm{C}_1\\times {}_1\\mathrm{C}_1=12",
            "evidenceType": "IMPLIED",
            "justification": "어른 분배 조합과 잔여 좌석 어린이 배치를 경우별로 곱해 합함"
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
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "연립이차부등식과 매개변수",
    "tags": [
      "서술형",
      "이차부등식",
      "연립부등식",
      "절댓값"
    ],
    "content": "<서·논술형 3> $2<k<10$인 실수 $k$에 대하여 연립부등식 $\\begin{cases}x^2-4x+6<k\\\\-x^2+10x-15>k\\end{cases}$의 해가 $a<x<b$이고, 연립부등식 $-x^2+10x-15<k<x^2-4x+6$의 해가 $x<c$ 또는 $x>d$이다. $|b-c|=\\sqrt{3}|a-d|$일 때, $k$의 값을 풀이 과정과 함께 상세하게 서술하시오. (단, $a, b, c, d$는 상수이고, $a<b$, $c<d$이다.) [8점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$u=\\sqrt{k-2}$, $v=\\sqrt{10-k}$라 놓으면 $2<k<10$이므로 $0<u<2\\sqrt{2}$, $0<v<2\\sqrt{2}$이고\n$$u^2+v^2=(k-2)+(10-k)=8$$\n이다. 첫 번째 연립부등식의 각 부등식을 풀면\n$$x^2-4x+6<k \\implies (x-2)^2<k-2=u^2 \\implies 2-u<x<2+u$$\n$$-x^2+10x-15>k \\implies (x-5)^2<10-k=v^2 \\implies 5-v<x<5+v$$\n여기서 $(5-v)-(2-u)=3-v+u>3-2\\sqrt{2}>0$이고 $(5+v)-(2+u)=3+v-u>3-2\\sqrt{2}>0$이므로\n$$2-u<5-v<2+u<5+v$$\n이다. 따라서 첫 번째 연립부등식의 해는 $5-v<x<2+u$이므로 $a=5-v$, $b=2+u$이고,\n두 번째 연립부등식 $-x^2+10x-15<k<x^2-4x+6$은 $(x<2-u\\text{ 또는 }x>2+u)$와 $(x<5-v\\text{ 또는 }x>5+v)$의 공통범위이므로 해는 $x<2-u$ 또는 $x>5+v$, 즉 $c=2-u$, $d=5+v$이다.\n그러므로 $|b-c|=(2+u)-(2-u)=2u$, $|a-d|=(5+v)-(5-v)=2v$이다.\n$|b-c|=\\sqrt{3}|a-d|$에서 $2u=\\sqrt{3}(2v)$, 즉 $u^2=3v^2$이다.\n$u^2+v^2=8$에 대입하면 $4v^2=8$에서 $v^2=2$이므로 $10-k=2$, 따라서 $k=8$이다.\n($k=8$일 때 $u=\\sqrt{6}, v=\\sqrt{2}$이고 $5-v=5-\\sqrt{2}<2+\\sqrt{6}=2+u$가 성립한다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 k에 따른 두 연립이차부등식의 경계점 대소를 비교해 k를 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "u, v 치환과 경계점 순서 증명, u^2+v^2=8 연립만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식의 꼭짓점과 $k$ 범위($2<k<10$), 거리 비 조건($\\sqrt{3}$)을 모두 새로 구성한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$u=\\sqrt{k-2}, v=\\sqrt{10-k}$로 치환해 네 경계점의 대소 $2-u<5-v<2+u<5+v$를 보인 뒤 $|b-c|=2u, |a-d|=2v$를 이용한다.",
    "decisiveStep": "$u^2+v^2=8$과 $u=\\sqrt{3}v$를 연립해 $v^2=2$, 즉 $k=8$을 구하고 $a<b$ 성립을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 치환 u, v를 이용한 이중 연립이차부등식 경계 추론"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "연립부등식 $-x^2+10x-15<k<x^2-4x+6$의 해가"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(x-2)^2<k-2=u^2",
            "evidenceType": "IMPLIED",
            "justification": "두 이차식을 완전제곱식으로 변형해 u, v로 치환함"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "실수 $k$에 대하여 연립부등식"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "$|b-c|=\\sqrt{3}|a-d|$일 때"
          }
        ]
      }
    },
    "hold": ""
  }
];
