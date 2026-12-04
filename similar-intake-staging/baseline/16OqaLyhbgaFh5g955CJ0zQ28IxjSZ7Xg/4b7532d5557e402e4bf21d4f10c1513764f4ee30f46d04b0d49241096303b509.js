/* 2026학년도 순천여고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "26_순천여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "26_순천여고_1학기_기말_고1_유사2";
window.examMeta = {
  "stem": "26_순천여고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/2026/26_순천여고_1학기_기말_고1_기출.js",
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
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "곱의 법칙",
    "tags": [
      "객관식",
      "곱의법칙"
    ],
    "content": "$4$종류의 메인 요리, $3$종류의 사이드 메뉴, $5$종류의 음료 중에서 메인 요리와 사이드 메뉴를 각각 $1$종류씩 고르고, 음료는 $1$종류를 고르거나 고르지 않을 때 주문하는 방법의 수를 구하면? [3.4점]",
    "choices": [
      "$48$",
      "$56$",
      "$60$",
      "$72$",
      "$84$"
    ],
    "answer": "④",
    "solution": "메인 요리를 고르는 경우는 $4$가지, 사이드 메뉴를 고르는 경우는 $3$가지이다.\n음료는 $5$종류 중 $1$종류를 고르거나 고르지 않는 경우가 있으므로 $5+1=6$가지이다.\n따라서 곱의 법칙에 의하여 구하는 방법의 수는 $4\\times 3\\times 6=72$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "메뉴 선택에 선택 안 함 옵션이 포함된 곱의 법칙 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단계별 선택 수 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $3$단 곱셈에 '고르지 않음' 선택지를 추가해 $5+1$가지로 판단하게 했다.",
    "level": "하",
    "primaryMethod": "음료를 고르지 않는 경우까지 포함해 $6$가지로 두고 $4\\times 3\\times 6=72$를 계산한다.",
    "decisiveStep": "음료 선택지가 $5$가 아니라 $5+1=6$가지임을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-186(DIRECT_ACTIVE): 선택 안 함 포함 메뉴 주문 곱의 법칙"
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
            "quote": "따라서 곱의 법칙에 의하여 구하는 방법의 수는 $4\\times 3\\times 6=72$이다."
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "음료는 $5$종류 중 $1$종류를 고르거나 고르지 않는 경우가 있으므로",
            "evidenceType": "IMPLIED",
            "justification": "음료 선택 여부를 5+1가지로 정리해 곱함"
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
    "points": 3.5,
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
      "조합",
      "자연수"
    ],
    "content": "등식 ${}_n\\mathrm{C}_3=84$를 만족시키는 자연수 $n$의 값을 구하면? (단, $n\\ge 3$) [3.5점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "${}_n\\mathrm{C}_3=\\dfrac{n(n-1)(n-2)}{6}=84$이므로\n$$n(n-1)(n-2)=504=9\\times 8\\times 7$$\n$n\\ge 3$인 자연수이므로 $n=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합 값이 주어졌을 때 자연수 n을 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연속 세 자연수의 곱 분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 조합 값 계산을 조합 값이 주어졌을 때 $n$을 역산하는 방정식으로 전환했다.",
    "level": "하",
    "primaryMethod": "$n(n-1)(n-2)=504$를 연속한 세 자연수의 곱 $9\\times 8\\times 7$로 분해해 $n=9$를 구한다.",
    "decisiveStep": "$84\\times 6=504=9\\times 8\\times 7$을 이용한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): nC3=84 방정식의 자연수 n 역산"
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
            "quote": "등식 ${}_n\\mathrm{C}_3=84$를 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "조합 정의식을 세워 연속 세 자연수 곱으로 n을 구함"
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
    "category": "부등식 영역 순서쌍",
    "tags": [
      "객관식",
      "순서쌍",
      "자연수",
      "경우분류"
    ],
    "content": "두 자연수 $x, y$에 대하여 $2x+y\\le 7$을 만족시키는 순서쌍 $(x, y)$의 개수를 구하면? [3.5점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "①",
    "solution": "$x$는 자연수이므로 $2x<7$에서 $x$는 $1, 2, 3$만 가능하다.\n(i) $x=1$일 때: $y\\le 5$이므로 $y\\in\\{1, 2, 3, 4, 5\\}$ ($5$개)\n(ii) $x=2$일 때: $y\\le 3$이므로 $y\\in\\{1, 2, 3\\}$ ($3$개)\n(iii) $x=3$일 때: $y\\le 1$이므로 $y\\in\\{1\\}$ ($1$개)\n따라서 구하는 순서쌍의 개수는 $5+3+1=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식을 만족하는 자연수 순서쌍의 개수를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수가 큰 변수 x 기준 경우 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭식 $x+y\\le 3$을 계수가 다른 $2x+y\\le 7$로 바꾸어 계수가 큰 변수 기준으로 분류하게 했다.",
    "level": "하",
    "primaryMethod": "계수가 큰 $x$를 기준으로 $x=1, 2, 3$일 때 가능한 자연수 $y$의 개수를 세어 더한다.",
    "decisiveStep": "자연수 조건이므로 $x, y\\ge 1$임에 유의해 $x=1, 2, 3$만 분류한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-186(DIRECT_ACTIVE): 2x+y<=7 만족 자연수 순서쌍 개수"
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
            "term": "순서쌍",
            "src": "stem",
            "quote": "순서쌍 $(x, y)$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $x=1$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "x 값에 따라 가능한 자연수 y를 나누어 셈"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 자연수 $x, y$에 대하여"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬 곱셈의 정의",
    "tags": [
      "객관식",
      "행렬"
    ],
    "content": "네 행렬 $A=\\begin{pmatrix}1&2&-1\\end{pmatrix}$, $B=\\begin{pmatrix}3\\\\-2\\end{pmatrix}$, $C=\\begin{pmatrix}2&0\\\\1&-1\\\\3&2\\end{pmatrix}$, $D=\\begin{pmatrix}1&0&2\\\\-1&3&1\\end{pmatrix}$에 대하여 다음 중 곱이 정의되는 것의 개수를 구하면? [3.6점]\n$AB\\qquad BC\\qquad DB\\qquad DA\\qquad AC\\qquad BD$",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "각 행렬의 크기는 $A: 1\\times 3$, $B: 2\\times 1$, $C: 3\\times 2$, $D: 2\\times 3$이다.\n행렬의 곱 $XY$는 $X$의 열의 수와 $Y$의 행의 수가 같을 때 정의되므로\n- $AB$: $3\\ne 2$ (정의 안 됨)\n- $BC$: $1\\ne 3$ (정의 안 됨)\n- $DB$: $3\\ne 2$ (정의 안 됨)\n- $DA$: $3\\ne 1$ (정의 안 됨)\n- $AC$: $3=3$ (정의됨, $1\\times 2$ 행렬)\n- $BD$: $1\\ne 2$ (정의 안 됨)\n따라서 곱이 정의되는 것은 $AC$의 $1$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 크기를 비교해 곱셈이 정의되는 쌍의 개수를 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 행렬의 행과 열의 수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 행렬의 크기와 후보 곱 $6$개를 모두 재설계해 곱셈 정의 조건을 판별하게 했다.",
    "level": "하",
    "primaryMethod": "네 행렬의 크기를 먼저 적은 뒤 앞 행렬의 열의 수와 뒤 행렬의 행의 수가 같은 곱만 고른다.",
    "decisiveStep": "$AC$만 $A$의 열 수 $3$과 $C$의 행 수 $3$이 일치함을 확인한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬의 곱셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
      "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT",
      "why": "high1.json H1-RPM-201(DIRECT_ACTIVE): 행렬 크기 비교를 통한 곱셈 정의 판별"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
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
            "quote": "네 행렬 $A=\\begin{pmatrix}1&2&-1\\end{pmatrix}$"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "solution",
            "quote": "각 행렬의 크기는 $A: 1\\times 3$, $B: 2\\times 1$, $C: 3\\times 2$, $D: 2\\times 3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "각 행렬의 행과 열의 크기를 비교해 곱 정의 여부를 판정함"
          }
        ],
        "given": [],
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
    "subUnitKey": "H22-C-06-INEQUALITY",
    "conceptClusterKey": "H22-C-06-INEQUALITY",
    "category": "절댓값 기호를 포함한 부등식",
    "tags": [
      "객관식",
      "부등식",
      "절댓값",
      "정수"
    ],
    "content": "부등식 $|2x-3|\\le 7$을 만족시키는 모든 정수 $x$의 값의 합을 구하면? [3.6점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$15$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$-7\\le 2x-3\\le 7$의 각 변에 $3$을 더하면 $-4\\le 2x\\le 10$이고, $2$로 나누면\n$$-2\\le x\\le 5$$\n이를 만족시키는 정수 $x$는 $-2, -1, 0, 1, 2, 3, 4, 5$이므로 그 합은\n$$(-2)+(-1)+0+1+2+3+4+5=12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차 절댓값 부등식을 풀어 정수해의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 해제 및 정수 합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$ 계수를 $2$로 두고 구하는 목표를 개수에서 정수해의 합으로 전환했다.",
    "level": "하",
    "primaryMethod": "$-7\\le 2x-3\\le 7$을 풀어 $-2\\le x\\le 5$를 구하고 정수의 합 $12$를 계산한다.",
    "decisiveStep": "$-2\\sim 2$가 대칭 소거되고 $3+4+5=12$만 남음을 이용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
      "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL",
      "why": "high1.json H1-RPM-290(DIRECT_ACTIVE): |2x-3|<=7 정수해의 합 계산"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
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
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $x$의 값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "부등식 $|2x-3|\\le 7$을 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 부등식을 연립부등식으로 풀어 정수해를 구함"
          }
        ],
        "given": [],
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 x축의 교점",
    "tags": [
      "객관식",
      "이차함수",
      "근과계수의관계"
    ],
    "content": "이차함수 $y=x^2+ax+b$의 그래프가 $x$축과 두 점 $(-2, 0)$, $(5, 0)$에서 만날 때, $a^2+b^2$의 값을 구하면? (단, $a, b$는 실수이다.) [3.6점]",
    "choices": [
      "$91$",
      "$97$",
      "$103$",
      "$109$",
      "$115$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2+ax+b=0$의 두 근이 $-2, 5$이므로 근과 계수의 관계에 의하여\n$$-a=-2+5=3 \\implies a=-3$$\n$$b=(-2)\\times 5=-10$$\n따라서 $a^2+b^2=(-3)^2+(-10)^2=9+100=109$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x절편이 주어진 이차함수의 두 계수를 구해 제곱합을 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근만 주던 형태를 두 $x$절편을 주고 미지수 $a, b$를 모두 구해 $a^2+b^2$을 계산하게 했다.",
    "level": "하",
    "primaryMethod": "두 $x$절편 $-2, 5$를 이차방정식 $x^2+ax+b=0$의 두 근으로 보고 $a=-3, b=-10$을 구한다.",
    "decisiveStep": "두 근의 합 부호 $-a=-2+5$에 유의해 $a=-3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 x축",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-166(DIRECT_ACTIVE): x절편으로 이차함수 두 계수 결정"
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
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+ax+b$의 그래프가"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "x절편을 두 근으로 보고 계수 a, b를 구함"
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
    "category": "행렬의 곱셈",
    "tags": [
      "객관식",
      "행렬",
      "성분"
    ],
    "content": "이차 정사각행렬 $A$에 대하여 $A\\begin{pmatrix}1\\\\0\\end{pmatrix}=\\begin{pmatrix}2\\\\-1\\end{pmatrix}$, $A\\begin{pmatrix}0\\\\1\\end{pmatrix}=\\begin{pmatrix}-1\\\\3\\end{pmatrix}$이 성립할 때, 행렬 $A\\begin{pmatrix}2\\\\1\\end{pmatrix}$의 두 성분의 제곱의 합을 구하면? [3.9점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "$A\\begin{pmatrix}1\\\\0\\end{pmatrix}$은 행렬 $A$의 $1$열이고 $A\\begin{pmatrix}0\\\\1\\end{pmatrix}$은 행렬 $A$의 $2$열이므로\n$$A=\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}$$\n따라서 $A\\begin{pmatrix}2\\\\1\\end{pmatrix}=\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}\\begin{pmatrix}2\\\\1\\end{pmatrix}=\\begin{pmatrix}3\\\\1\\end{pmatrix}$이므로 두 성분의 제곱의 합은 $3^2+1^2=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "단위열벡터와의 곱으로 행렬 A를 구해 선형결합 결과의 성분 제곱합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 열 구성과 곱셈 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "목표를 성분의 곱에서 성분의 제곱의 합으로 바꾸고 행렬 성분을 재구성했다.",
    "level": "중하",
    "primaryMethod": "$A=\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}$을 구하거나 $A\\begin{pmatrix}2\\\\1\\end{pmatrix}=2A\\begin{pmatrix}1\\\\0\\end{pmatrix}+A\\begin{pmatrix}0\\\\1\\end{pmatrix}$을 이용한다.",
    "decisiveStep": "두 단위열벡터의 상이 $A$의 $1$열과 $2$열임을 바로 파악한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬의 곱셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
      "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT",
      "why": "high1.json H1-RPM-201(DIRECT_ACTIVE): 단위벡터 곱으로 행렬 결정 및 성분 제곱합"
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
            "quote": "두 성분의 제곱의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "정사각행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $A$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "1열, 2열을 결합해 행렬 A를 구하고 곱셈을 수행함"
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
    "points": 3.9,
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
    "category": "연립부등식의 정수해",
    "tags": [
      "객관식",
      "연립부등식",
      "절댓값",
      "이차부등식",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases}|x+2|+|x-1|\\le 5\\\\-x^2+2x+3\\le 0\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합을 구하면? [3.9점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "③",
    "solution": "첫 번째 부등식 $|x+2|+|x-1|\\le 5$에서:\n- $x<-2$일 때: $-2x-1\\le 5 \\implies x\\ge -3$\n- $-2\\le x<1$일 때: $3\\le 5$ (항상 성립)\n- $x\\ge 1$일 때: $2x+1\\le 5 \\implies x\\le 2$\n따라서 첫 번째 부등식의 해는 $-3\\le x\\le 2$이다.\n두 번째 부등식은 $x^2-2x-3=(x-3)(x+1)\\ge 0$이므로 $x\\le -1$ 또는 $x\\ge 3$이다.\n두 해의 공통범위는 $-3\\le x\\le -1$이므로 정수 $x$는 $-3, -2, -1$이고 그 합은 $-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 부등식과 이차부등식의 연립부등식 정수해 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 분할 풀이와 이차부등식 인수분해 교집합만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 부등식을 재설계해 공통 정수해가 음수 구간($-3, -2, -1$)에서 나오도록 구성했다.",
    "level": "중",
    "primaryMethod": "첫째 부등식의 해 $-3\\le x\\le 2$와 둘째 부등식의 해 $x\\le -1$ 또는 $x\\ge 3$의 공통 정수 $-3, -2, -1$을 더한다.",
    "decisiveStep": "두 번째 부등식의 최고차항 음수 부호를 바꾸어 $(x-3)(x+1)\\ge 0$으로 정확히 푼다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 절댓값·이차 연립부등식 정수해 합"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "INTERDEPENDENT",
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
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases}|x+2|+|x-1|\\le 5\\\\-x^2+2x+3\\le 0\\end{cases}$을",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 부등식과 이차부등식을 각각 풀어 교집합을 구함"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|x+2|+|x-1|\\le 5"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-CORE",
    "conceptClusterKey": "H22-C-09-CORE",
    "category": "행렬의 거듭제곱",
    "tags": [
      "객관식",
      "행렬",
      "거듭제곱",
      "성분"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}1&2\\\\3&0\\end{pmatrix}$, $B=\\begin{pmatrix}0&-2\\\\1&1\\end{pmatrix}$에 대하여 행렬 $(A+B)^n$의 모든 성분의 합이 $38$이 되도록 하는 자연수 $n$의 값을 구하면? [4점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$A+B=\\begin{pmatrix}1&0\\\\4&1\\end{pmatrix}$이다.\n$(A+B)^2=\\begin{pmatrix}1&0\\\\4&1\\end{pmatrix}\\begin{pmatrix}1&0\\\\4&1\\end{pmatrix}=\\begin{pmatrix}1&0\\\\8&1\\end{pmatrix}$이므로 $(A+B)^n=\\begin{pmatrix}1&0\\\\4n&1\\end{pmatrix}$이다.\n모든 성분의 합이 $38$이므로 $4n+2=38 \\implies 4n=36 \\implies n=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 합 A+B의 n제곱 일반항을 찾아 성분 합으로 n을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 덧셈과 거듭제곱 규칙 확인만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상삼각 대신 하삼각행렬 $A+B$가 나오도록 행렬을 재설계했다.",
    "level": "중하",
    "primaryMethod": "$A+B=\\begin{pmatrix}1&0\\\\4&1\\end{pmatrix}$의 거듭제곱 $(A+B)^n=\\begin{pmatrix}1&0\\\\4n&1\\end{pmatrix}$을 유도해 $4n+2=38$을 푼다.",
    "decisiveStep": "$A+B$가 하삼각행렬이 됨을 확인하고 $(2,1)$ 성분이 $4n$임을 구한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "곱셈의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_POWER_IDENTITY",
      "templateKey": "TPL_H1_MATRIX_POWER_PERIOD",
      "why": "high1.json H1-RPM-288(DIRECT_ACTIVE): (A+B)^n 성분 합으로 자연수 n 결정"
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
            "term": "거듭제곱",
            "src": "solution",
            "quote": "이므로 $(A+B)^n=\\begin{pmatrix}1&0\\\\4n&1\\end{pmatrix}$이다.",
            "evidenceType": "IMPLIED",
            "justification": "하삼각행렬 거듭제곱 규칙으로 4n+2=38을 품"
          }
        ],
        "given": [
          {
            "term": "성분",
            "src": "stem",
            "quote": "모든 성분의 합이 $38$이 되도록 하는"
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "치환을 이용한 최대·최소",
    "tags": [
      "객관식",
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$0\\le x\\le 3$일 때, 함수 $y=(x^2-2x)^2-4(x^2-2x)+1$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M-m$의 값을 구하면? [4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$t=x^2-2x=(x-1)^2-1$이라 하면 $0\\le x\\le 3$에서 $x=1$일 때 $t$의 최솟값은 $-1$, $x=3$일 때 $t$의 최댓값은 $3^2-2(3)=3$이므로\n$$-1\\le t\\le 3$$\n주어진 함수는 $y=t^2-4t+1=(t-2)^2-3$이다.\n$-1\\le t\\le 3$에서 $t=2$일 때 최솟값 $m=-3$, $t=-1$일 때 최댓값 $M=(-1-2)^2-3=6$이다.\n따라서 $M-m=6-(-3)=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공통부분 치환 후 새 변수의 구간을 구해 사차함수의 M-m을 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이중 표준형 변형과 구간 최대·최소 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 $-4(x^2-2x)+1$로 재설계해 꼭짓점 $t=2$가 구간 내부에 오도록 구성했다.",
    "level": "중",
    "primaryMethod": "$t=x^2-2x$의 범위 $-1\\le t\\le 3$을 먼저 구한 뒤 $y=(t-2)^2-3$의 최댓값 $6$과 최솟값 $-3$의 차를 구한다.",
    "decisiveStep": "부호에 유의하여 $M-m=6-(-3)=9$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-170(DIRECT_ACTIVE): 치환형 사차함수 제한 구간 최대·최소 차"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$, 최솟값을 $m$이라 하자."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "주어진 함수는 $y=t^2-4t+1=(t-2)^2-3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "치환 변수 t의 범위와 y의 표준형을 차례로 구함"
          }
        ],
        "given": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$이라 하자."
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
    "points": 4.1,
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
    "category": "제한된 범위의 이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$-2\\le x\\le 2$에서 이차부등식 $x^2-2ax+3a+4\\ge 0$이 항상 성립하도록 하는 실수 $a$의 최솟값과 최댓값의 합을 구하면? [4.1점]",
    "choices": [
      "$5$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$f(x)=x^2-2ax+3a+4=(x-a)^2-a^2+3a+4$라 하자.\n(i) $a<-2$일 때: 최솟값은 $f(-2)=4+4a+3a+4=7a+8\\ge 0 \\implies a\\ge -\\dfrac{8}{7}$ (해 없음)\n(ii) $-2\\le a\\le 2$일 때: 최솟값은 $f(a)=-a^2+3a+4\\ge 0 \\implies (a-4)(a+1)\\le 0 \\implies -1\\le a\\le 4$. 따라서 $-1\\le a\\le 2$.\n(iii) $a>2$일 때: 최솟값은 $f(2)=4-4a+3a+4=8-a\\ge 0 \\implies a\\le 8$. 따라서 $2<a\\le 8$.\n(i), (ii), (iii)에서 $-1\\le a\\le 8$이므로 $a$의 최솟값 $-1$과 최댓값 $8$의 합은 $-1+8=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 a의 위치에 따라 구간 [-2, 2]에서의 최솟값>=0 조건을 푸는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 위치별 3구간 분류와 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값만 묻던 문항을 최솟값과 최댓값의 합까지 구하도록 확장해 $a>2$ 구간까지 끝까지 풀게 했다.",
    "level": "중상",
    "primaryMethod": "대칭축 $x=a$를 $-2, 2$ 기준으로 $3$개 범위로 나누어 최솟값 $\\ge 0$ 조건을 풀어 $-1\\le a\\le 8$을 얻는다.",
    "decisiveStep": "세 경우를 모두 조사해 최솟값 $-1$과 최댓값 $8$을 함께 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-170(DIRECT_ACTIVE): 대칭축 미지수 제한 구간 절대 이차부등식"
    },
    "crossConceptKeys": [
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
            "term": "최솟값",
            "src": "stem",
            "quote": "실수 $a$의 최솟값과 최댓값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $a<-2$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "대칭축 a와 구간 [-2, 2]의 위치 관계로 3가지 분류함"
          }
        ],
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2-2ax+3a+4\\ge 0$이"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값의 합을 구하면?"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "절댓값이 포함된 이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "절댓값",
      "최댓값",
      "최솟값"
    ],
    "content": "$-3\\le x\\le 4$에서 함수 $y=x^2-4|x|+1$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값을 구하면? [4.1점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$|x|=t$라 놓으면 $-3\\le x\\le 4$에서 $0\\le t\\le 4$이고 $x^2=|x|^2=t^2$이므로\n$$y=t^2-4t+1=(t-2)^2-3$$\n$0\\le t\\le 4$에서 $t=2$ ($x=\\pm 2$)일 때 최솟값 $m=-3$이고,\n$t=4$ ($x=4$)일 때 최댓값 $M=(4-2)^2-3=1$이다.\n따라서 $M+m=1+(-3)=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^2=|x|^2을 이용해 절댓값 포함 이차함수의 최대·최소를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "|x|=t 치환과 표준형 변환만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간을 $[-3, 4]$로 바꾸고 계수를 $x^2-4|x|+1$로 재구성했다.",
    "level": "중",
    "primaryMethod": "$|x|=t$ ($0\\le t\\le 4$)로 치환해 $y=(t-2)^2-3$의 최댓값 $1$과 최솟값 $-3$을 구한다.",
    "decisiveStep": "$-3\\le x\\le 4$에서 $|x|$의 최댓값이 $4$임을 정확히 잡는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-170(DIRECT_ACTIVE): 절댓값 포함 이차함수 제한 구간 최대·최소"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$, 최솟값을 $m$이라 할 때"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "$|x|=t$라 놓으면 $-3\\le x\\le 4$에서 $0\\le t\\le 4$이고",
            "evidenceType": "IMPLIED",
            "justification": "|x|=t 치환으로 이차함수 표준형에서 최대·최소를 구함"
          }
        ],
        "given": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$이라 할 때"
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "순서가 정해진 순열",
    "tags": [
      "객관식",
      "조합",
      "순열"
    ],
    "content": "$6$개의 문자 $a, b, c, d, e, f$를 일렬로 나열하려고 한다. 모음($a, e$)끼리는 알파벳 순서대로 나열하고, 자음($b, c, d, f$)끼리도 알파벳 순서대로 나열할 때, $6$개의 문자를 일렬로 세우는 방법의 수를 구하면? [4.2점]",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$20$",
      "$30$"
    ],
    "answer": "③",
    "solution": "모음 $a, e$와 자음 $b, c, d, f$의 내부 순서는 각각 $1$가지로 고정되어 있으므로 $6$개의 자리 중 모음 $a, e$가 들어갈 $2$개의 자리를 고르면 나머지 $4$자리에는 자음 $b, c, d, f$가 알파벳 순서대로 자동 배치된다.\n따라서 구하는 방법의 수는 ${}_6\\mathrm{C}_2=\\dfrac{6\\times 5}{2}=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 문자 집합 각각의 상대적 순서가 고정된 순열을 조합으로 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "자리 선택 조합 6C2 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자음만 순서 고정에서 모음과 자음 모두 알파벳 순서 고정 조건으로 발전시켰다.",
    "level": "중",
    "primaryMethod": "모음 $2$개와 자음 $4$개의 순서가 모두 고정되어 있으므로 $6$자리 중 모음이 들어갈 $2$자리를 고르는 ${}_6\\mathrm{C}_2$를 구한다.",
    "decisiveStep": "양쪽 집단 모두 순서가 정해져 있어 자리 선택 조합 ${}_6\\mathrm{C}_2$만으로 해결됨을 파악한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 모음·자음 각각 순서 고정 일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "따라서 구하는 방법의 수는 ${}_6\\mathrm{C}_2=\\dfrac{6\\times 5}{2}=15$이다."
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "stem",
            "quote": "$6$개의 문자를 일렬로 세우는 방법의 수를 구하면?",
            "evidenceType": "IMPLIED",
            "justification": "상대 순서가 고정된 두 그룹의 배열을 자리 선택 조합으로 환원함"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-CORE",
    "conceptClusterKey": "H22-C-09-CORE",
    "category": "행렬과 근과 계수의 관계",
    "tags": [
      "객관식",
      "행렬",
      "이차방정식",
      "근과계수의관계"
    ],
    "content": "이차방정식 $x^2-5x+k=0$의 두 실근을 각각 $\\alpha, \\beta$라 하고 행렬 $A$를 $A=\\begin{pmatrix}\\alpha&k\\\\k&\\beta\\end{pmatrix}$라 하자. 행렬 $A^2$의 모든 성분의 합이 $89$일 때, 자연수 $k$의 값을 구하면? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$A^2=\\begin{pmatrix}\\alpha&k\\\\k&\\beta\\end{pmatrix}\\begin{pmatrix}\\alpha&k\\\\k&\\beta\\end{pmatrix}=\\begin{pmatrix}\\alpha^2+k^2&k(\\alpha+\\beta)\\\\k(\\alpha+\\beta)&\\beta^2+k^2\\end{pmatrix}$\n근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=k$이므로\n$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=25-2k$이다.\n따라서 $A^2$의 모든 성분의 합은\n$$(\\alpha^2+\\beta^2)+2k^2+2k(\\alpha+\\beta)=(25-2k)+2k^2+10k=2k^2+8k+25=89$$\n$$2k^2+8k-64=0 \\implies k^2+4k-32=(k+8)(k-4)=0$$\n$k$는 자연수이므로 $k=4$이다. ($k=4$일 때 판별식 $D=25-16=9>0$으로 두 실근을 갖는다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근으로 구성된 행렬 A^2의 성분 합 조건으로 상수 k를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 제곱과 근과 계수의 관계 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 계수($5$)와 성분 합($89$)을 재구성해 $k=4$를 도출하게 했다.",
    "level": "중",
    "primaryMethod": "$A^2$의 성분 합을 $\\alpha^2+\\beta^2+2k^2+2k(\\alpha+\\beta)$로 정리한 뒤 $\\alpha+\\beta=5, \\alpha\\beta=k$를 대입한다.",
    "decisiveStep": "자연수 $k=4$가 두 실근 조건($D\\ge 0$)을 만족하는지 마지막에 확인한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬의 곱셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
      "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT",
      "why": "high1.json H1-RPM-201(DIRECT_ACTIVE): 이차방정식 근 행렬 A^2의 성분 합 조건"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=k$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "A^2의 성분 합 식에 두 근의 합과 곱을 대입함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-5x+k=0$의 두 실근을"
          }
        ],
        "condition": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬 $A^2$의 모든 성분의 합이 $89$일 때"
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
    "points": 4.3,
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
    "content": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.3점]\n<보기>\nㄱ. $\\overline{\\omega}^{\\,6}=1$\nㄴ. $\\dfrac{1}{\\omega}+\\left(\\dfrac{1}{\\omega}\\right)^2=\\dfrac{1}{\\overline{\\omega}}+\\left(\\dfrac{1}{\\overline{\\omega}}\\right)^2$\nㄷ. $(-\\omega-1)^n=\\left(\\dfrac{\\omega}{\\omega+\\overline{\\omega}}\\right)^n$을 만족시키는 $30$ 이하의 자연수 $n$의 개수는 $10$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$\\omega^3=1$, $\\omega^2+\\omega+1=0$이고 $\\overline{\\omega}=\\omega^2$, $\\omega+\\overline{\\omega}=-1$이다.\nㄱ. $\\overline{\\omega}^{\\,3}=(\\omega^2)^3=(\\omega^3)^2=1$이므로 $\\overline{\\omega}^{\\,6}=1$이다. (참)\nㄴ. $\\dfrac{1}{\\omega}=\\omega^2$, $\\dfrac{1}{\\omega^2}=\\omega$이고 $\\dfrac{1}{\\overline{\\omega}}=\\omega$, $\\dfrac{1}{\\overline{\\omega}^{\\,2}}=\\omega^2$이므로 양변은 모두 $\\omega^2+\\omega=-1$로 같다. (참)\nㄷ. $-\\omega-1=\\omega^2$이고 $\\dfrac{\\omega}{\\omega+\\overline{\\omega}}=-\\omega$이므로 주어진 식은 $\\omega^{2n}=(-\\omega)^n$, 즉 $\\omega^n=(-1)^n$이다. 이를 만족시키려면 $\\omega^n=1$이고 $(-1)^n=1$이어야 하므로 $n$은 $6$의 배수이다. $30$ 이하의 $6$의 배수는 $5$개($\\ne 10$)이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3=1의 허근 성질과 주기 방정식을 <보기>로 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "w^3=1과 w^2+w+1=0 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄷ의 우변 분자를 $\\omega$로, 상한을 $30$으로 바꾸어 $6$의 배수 주기 판정을 요구하게 했다.",
    "level": "중상",
    "primaryMethod": "ㄷ에서 $(-\\omega-1)^n=(\\omega^2)^n$과 $(-\\omega)^n$이 같을 조건이 $\\omega^n=(-1)^n$, 즉 $6$의 배수임을 파악한다.",
    "decisiveStep": "$\\omega^n$이 $-1$이 될 수 없으므로 $\\omega^n=(-1)^n=1$, 즉 $6\\mid n$만 가능함을 보인다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "삼차방정식의 허근",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
      "why": "high1.json H1-RPM-301(DIRECT_ACTIVE): x^3=1 허근 주기 방정식 <보기> 판별"
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.",
            "evidenceType": "IMPLIED",
            "justification": "bar(w)=w^2과 w+bar(w)=-1을 적용해 판별함"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$30$ 이하의 자연수 $n$의 개수는 $10$이다."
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "사전식 배열",
    "tags": [
      "객관식",
      "사전식배열",
      "순열",
      "자연수"
    ],
    "content": "$5$개의 숫자 $0, 1, 2, 3, 4$를 한 번씩만 사용하여 만든 다섯 자리 자연수를 큰 수부터 순서대로 나열할 때, $37$번째 수를 구하면? [4.3점]",
    "choices": [
      "$31042$",
      "$31204$",
      "$31240$",
      "$31402$",
      "$31420$"
    ],
    "answer": "⑤",
    "solution": "큰 수부터 나열하면:\n- $4\\square\\square\\square\\square$ 꼴: $4!=24$개 ($1$번째$\\sim 24$번째)\n- $34\\square\\square\\square$ 꼴: $3!=6$개 ($25$번째$\\sim 30$번째)\n- $32\\square\\square\\square$ 꼴: $3!=6$개 ($31$번째$\\sim 36$번째)\n따라서 $37$번째 수는 $31\\square\\square\\square$ 꼴 중 가장 큰 수이므로 $31420$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "0을 포함한 5개 숫자로 만든 다섯 자리 수의 내림차순 37번째 수를 찾는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "앞자리별 순열 개수 누적만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "오름차순을 내림차순(큰 수부터 나열)으로 방향을 전환해 $37$번째 수를 찾게 했다.",
    "level": "중",
    "primaryMethod": "가장 큰 자리부터 $4!$개, 다음 자리부터 $3!$개씩 누적해 $36$번째까지 센 뒤 $37$번째 수 $31420$을 찾는다.",
    "decisiveStep": "작은 수부터가 아닌 큰 수부터 내림차순 나열임에 유의한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "사전식배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): 0 포함 다섯 자리 수 내림차순 37번째 수"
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
            "term": "사전식배열",
            "src": "stem",
            "quote": "큰 수부터 순서대로 나열할 때"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "$4\\square\\square\\square\\square$ 꼴: $4!=24$개",
            "evidenceType": "IMPLIED",
            "justification": "앞자리 고정 후 남은 자리 순열 개수를 누적함"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "다섯 자리 자연수를"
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
    "points": 4.4,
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
    "category": "이차함수와 판별식·경우의 수",
    "tags": [
      "객관식",
      "이차함수",
      "판별식",
      "주사위",
      "순서쌍"
    ],
    "content": "서로 다른 두 개의 주사위 $A, B$를 동시에 던져서 나오는 눈의 수를 각각 $a, b$라 하자. 이차함수 $y=x^2+(a+b)x+ab+3$의 그래프가 $x$축과 서로 다른 두 점에서 만나도록 하는 순서쌍 $(a, b)$의 개수를 구하면? [4.4점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$x$축과 서로 다른 두 점에서 만나려면 이차방정식 $x^2+(a+b)x+ab+3=0$의 판별식 $D>0$이어야 한다.\n$$D=(a+b)^2-4(ab+3)=(a-b)^2-12>0$$\n$(a-b)^2>12$이고 $a, b$는 $1$ 이상 $6$ 이하의 자연수이므로 $|a-b|\\ge 4$이다.\n- $|a-b|=4$: $(1, 5), (2, 6), (5, 1), (6, 2)$ ($4$개)\n- $|a-b|=5$: $(1, 6), (6, 1)$ ($2$개)\n따라서 구하는 순서쌍의 개수는 $4+2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주사위 두 눈으로 만든 이차함수가 x축과 두 점에서 만날 판별식 조건을 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 변형과 주사위 눈 순서쌍 나열만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축과 만나지 않는 조건을 서로 다른 두 점에서 만나는 조건($D>0$)으로 반전시켰다.",
    "level": "중",
    "primaryMethod": "판별식 $D=(a-b)^2-12>0$에서 $|a-b|\\ge 4$를 얻고 주사위 순서쌍 $(a, b)$를 센다.",
    "decisiveStep": "만나지 않을 조건($D<0$)과 반대인 두 점 교차 조건($D>0$)의 순서쌍을 직접 센다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 x축",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-166(DIRECT_ACTIVE): 주사위 두 눈 이차함수의 x축 두 교점 조건"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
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
            "term": "순서쌍",
            "src": "stem",
            "quote": "순서쌍 $(a, b)$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "x축 두 교점 조건 D>0을 (a-b)^2>12로 정리함"
          }
        ],
        "given": [
          {
            "term": "주사위",
            "src": "stem",
            "quote": "서로 다른 두 개의 주사위 $A, B$를"
          }
        ],
        "condition": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+(a+b)x+ab+3$의 그래프가"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 계수 비교",
    "tags": [
      "객관식",
      "다항식",
      "항등식"
    ],
    "content": "다항식 $f(x)=x^3-3x^2+2x+1$에 대하여 등식 $f(x+a)=x^3+3x^2+bx+c$가 $x$의 값에 관계없이 항상 성립할 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값을 구하면? [4.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$f(x+a)=(x+a)^3-3(x+a)^2+2(x+a)+1$을 전개할 때 $x^2$의 계수는 $3a-3$이다.\n우변의 $x^2$의 계수가 $3$이므로 $3a-3=3 \\implies a=2$이다.\n$a=2$를 대입하여 전개하면\n$$f(x+2)=(x+2)^3-3(x+2)^2+2(x+2)+1$$\n$$=(x^3+6x^2+12x+8)-(3x^2+12x+12)+(2x+4)+1=x^3+3x^2+2x+1$$\n따라서 $b=2$, $c=1$이므로 $a+b+c=2+2+1=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 삼차다항식의 항등식 계수 비교로 세 상수의 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x^2 계수 비교로 a를 구한 뒤 전개하여 b, c를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항까지 미지수 $c$로 두고 $a+b+c$를 구하도록 미지수를 $3$개로 확장했다.",
    "level": "중",
    "primaryMethod": "$f(x+a)$의 $x^2$ 계수 $3a-3=3$에서 $a=2$를 먼저 구한 뒤 $f(x+2)$를 전개해 $b, c$를 구한다.",
    "decisiveStep": "상수항 $c$까지 미지수로 두어 $f(x+2)$ 전체를 정확히 전개하게 한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "나머지정리와 인수분해",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "high1.json H1-RPM-140(DIRECT_ACTIVE): f(x+a) 항등식 계수 비교"
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "우변의 $x^2$의 계수가 $3$이므로"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "solution",
            "quote": "$a=2$를 대입하여 전개하면",
            "evidenceType": "EXPLICIT",
            "justification": "x^2 계수 비교 후 f(x+2)를 전개해 b, c를 구함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$의 값에 관계없이 항상 성립할 때"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^3-3x^2+2x+1$에 대하여"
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "실근 조건과 제곱합 최솟값",
    "tags": [
      "객관식",
      "이차방정식",
      "판별식",
      "근과계수의관계",
      "최솟값"
    ],
    "content": "이차방정식 $x^2-(m+2)x+\\dfrac{1}{4}m^2-m+2=0$의 두 실근이 $\\alpha, \\beta$일 때, $\\alpha^2+\\beta^2$의 최솟값을 구하면? (단, $m$은 실수이다.) [4.5점]",
    "choices": [
      "$\\dfrac{17}{8}$",
      "$\\dfrac{19}{8}$",
      "$\\dfrac{21}{8}$",
      "$\\dfrac{25}{8}$",
      "$\\dfrac{27}{8}$"
    ],
    "answer": "④",
    "solution": "두 실근을 가지므로 판별식 $D\\ge 0$이어야 한다.\n$$D=(m+2)^2-4\\left(\\frac{1}{4}m^2-m+2\\right)=m^2+4m+4-m^2+4m-8=8m-4\\ge 0 \\implies m\\ge\\frac{1}{2}$$\n근과 계수의 관계에 의하여 $\\alpha+\\beta=m+2$, $\\alpha\\beta=\\dfrac{1}{4}m^2-m+2$이므로\n$$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=(m+2)^2-2\\left(\\frac{1}{4}m^2-m+2\\right)=\\frac{1}{2}m^2+6m=\\frac{1}{2}(m+6)^2-18$$\n$m\\ge\\dfrac{1}{2}$에서 이 이차식은 $m=\\dfrac{1}{2}$일 때 최솟값을 가지므로 구하는 최솟값은\n$$\\frac{1}{2}\\left(\\frac{1}{2}\\right)^2+6\\left(\\frac{1}{2}\\right)=\\frac{1}{8}+3=\\frac{25}{8}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 실근 조건 D>=0에서 얻은 m의 범위 위에서 alpha^2+beta^2의 최솟값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 범위 도출과 이차식 최솟값 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 새로 설계해 $m\\ge\\frac{1}{2}$ 경계에서 최솟값 $\\frac{25}{8}$을 구하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "판별식 $D\\ge 0$에서 $m\\ge\\frac{1}{2}$을 먼저 구하고, $\\alpha^2+\\beta^2=\\frac{1}{2}(m+6)^2-18$의 최솟값을 $m=\\frac{1}{2}$에서 계산한다.",
    "decisiveStep": "실근 조건 $m\\ge\\frac{1}{2}$을 무시하고 꼭짓점 $m=-6$을 대입하는 함정을 피한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-162(DIRECT_BINDING_GAP): 실근 판별식 범위 내 alpha^2+beta^2 최솟값"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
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
            "quote": "$\\alpha^2+\\beta^2$의 최솟값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D\\ge 0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "실근 조건 D>=0으로 m의 범위를 제한한 뒤 최솟값을 구함"
          }
        ],
        "given": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 실근이 $\\alpha, \\beta$일 때"
          }
        ],
        "condition": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-EQUATION_APPLICATION",
    "conceptClusterKey": "H22-C-06-EQUATION_APPLICATION",
    "category": "삼차방정식 실근의 위치",
    "tags": [
      "객관식",
      "삼차방정식",
      "인수분해",
      "이차함수",
      "판별식"
    ],
    "content": "$x$에 대한 삼차방정식 $x^3-(2k-1)x^2+(4-2k)x+4=0$이 $0$보다 작은 한 근과 $1$과 $4$ 사이에 서로 다른 두 실근을 갖도록 하는 정수 $k$의 개수를 구하면? [4.5점]",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "①",
    "solution": "주어진 삼차방정식을 인수분해하면\n$$(x+1)(x^2-2kx+4)=0$$\n$x=-1$은 $0$보다 작은 근이므로 이차방정식 $h(x)=x^2-2kx+4=0$이 $1<x<4$에서 서로 다른 두 실근을 가져야 한다.\n(i) $\\dfrac{D}{4}=k^2-4>0 \\implies k<-2$ 또는 $k>2$\n(ii) 대칭축의 위치: $1<k<4$\n(iii) 경계 함숫값: $h(1)=5-2k>0 \\implies k<\\dfrac{5}{2}$, $h(4)=20-8k>0 \\implies k<\\dfrac{5}{2}$\n(i), (ii), (iii)의 공통범위는 $2<k<\\dfrac{5}{2}$이므로 이를 만족시키는 정수 $k$는 $0$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식을 인수분해한 뒤 이차방정식 근의 분리 조건으로 정수 개수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 판별식·대칭축·경계 함숫값 3조건 연립만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항과 근의 구간을 $(1, 4)$로 바꾸어 $2<k<\\frac{5}{2}$ 범위에서 정수 개수를 판별하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$(x+1)(x^2-2kx+4)=0$으로 인수분해한 뒤 $h(x)=x^2-2kx+4=0$의 두 근이 $(1, 4)$에 있을 조건을 연립한다.",
    "decisiveStep": "판별식 $k>2$와 경계값 $h(1)>0$ ($k<\\frac{5}{2}$) 사이의 정수 유무를 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "고차방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-176(RPM_ONLY): 삼차방정식 실근의 위치 분리 조건"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "주어진 삼차방정식을 인수분해하면",
            "evidenceType": "EXPLICIT",
            "justification": "x=-1 인수로 분리한 뒤 이차식 근의 위치 조건 적용"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "$x$에 대한 삼차방정식 $x^3-(2k-1)x^2+(4-2k)x+4=0$이"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "\\dfrac{D}{4}=k^2-4>0"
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
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "삼차방정식의 서로 다른 세 실근",
    "tags": [
      "서술형",
      "삼차방정식",
      "인수분해",
      "판별식"
    ],
    "content": "서술형 1. $x$에 대한 방정식 $x^3+(6+a)x^2+(a^2+6a)x+a^3=0$이 서로 다른 세 실근을 갖기 위한 실수 $a$의 값의 범위를 구하고, 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$-3<a<0$ 또는 $0<a<3$",
    "solution": "좌변을 $x=-a$를 대입하거나 내림차순으로 묶어 인수분해하면\n$$x^3+ax^2+6x^2+6ax+a^2x+a^3=(x+a)(x^2+6x+a^2)=0$$\n서로 다른 세 실근을 가지려면 이차방정식 $x^2+6x+a^2=0$이 $x=-a$가 아닌 서로 다른 두 실근을 가져야 한다.\n(i) 판별식 조건: $\\dfrac{D}{4}=3^2-a^2=9-a^2>0 \\implies -3<a<3$\n(ii) $x=-a$가 이차방정식의 근이 아니어야 하므로\n$$(-a)^2+6(-a)+a^2=2a(a-3)\\ne 0 \\implies a\\ne 0,\\ a\\ne 3$$\n(i), (ii)에서 구하는 실수 $a$의 값의 범위는 $-3<a<0$ 또는 $0<a<3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식을 (x+a)로 인수분해한 뒤 서로 다른 세 실근 조건을 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해, 판별식 D>0, 중근 배제만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 구조를 $+a$ 인수로 바꾸어 새로운 판별식과 중근 배제 조건을 구하게 했다.",
    "level": "중상",
    "primaryMethod": "$(x+a)(x^2+6x+a^2)=0$으로 인수분해한 뒤 $D>0$과 $x=-a$ 대입 $\\ne 0$ 조건을 연립한다.",
    "decisiveStep": "$a=0$일 때 $(x^2+6x)x=x^2(x+6)=0$으로 중근 $x=0$이 생김을 반드시 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-172(DIRECT_ACTIVE): (x+a)(x^2+6x+a^2)=0 서로 다른 세 실근 조건"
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
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값의 범위를 구하고"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "내림차순으로 묶어 인수분해하면",
            "evidenceType": "EXPLICIT",
            "justification": "(x+a)(x^2+6x+a^2)=0으로 인수분해 후 판별식과 중복근 배제 적용"
          }
        ],
        "given": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 세 실근을 갖기 위한"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 조건:"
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
    "points": 6,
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
    "category": "연립이차부등식과 정수해 개수",
    "tags": [
      "서술형",
      "이차부등식",
      "연립부등식",
      "자연수",
      "정수"
    ],
    "content": "서술형 2. $x$에 대한 연립이차부등식 $\\begin{cases}x^2-7x+10\\le 0\\\\x^2-(2n-3)x+n^2-3n\\ge 0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $2$가 되도록 하는 모든 자연수 $n$의 값을 구하고, 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$n=4, 5, 6$",
    "solution": "첫 번째 부등식에서 $(x-2)(x-5)\\le 0$이므로 $2\\le x\\le 5$이고, 이 안의 정수는 $2, 3, 4, 5$의 $4$개이다.\n두 번째 부등식을 인수분해하면\n$$\\{x-(n-3)\\}(x-n)\\ge 0 \\implies x\\le n-3 \\quad \\text{또는} \\quad x\\ge n$$\n즉, 두 번째 부등식은 열린구간 $(n-3, n)$에 속하는 정수 $n-2, n-1$ 두 개만 제외한다.\n$\\{2, 3, 4, 5\\}$에서 정확히 $2$개의 정수가 남아야 하므로 제외되는 두 정수 $n-2, n-1$이 모두 $\\{2, 3, 4, 5\\}$에 속해야 한다.\n따라서 $2\\le n-2$이고 $n-1\\le 5$, 즉 $4\\le n\\le 6$이므로 구하는 자연수 $n$은 $4, 5, 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차부등식의 교집합에 정수가 2개 남도록 하는 자연수 n을 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차식 인수분해와 여집합 정수 2개 포함 조건만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘째 부등식을 간격 $3$의 인수분해식으로 바꾸어 정수 $4$개 중 $2$개가 남는 조건을 새로 추론하게 했다.",
    "level": "상",
    "primaryMethod": "$[2, 5]$의 $4$개 정수 중 둘째 부등식의 여집합 $(n-3, n)$이 $n-2, n-1$을 모두 제거할 조건 $4\\le n\\le 6$을 구한다.",
    "decisiveStep": "열린구간 $(n-3, n)$ 안의 정수가 정확히 $n-2, n-1$의 $2$개임을 이용해 포함 조건을 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): [2, 5]와 (x-n+3)(x-n)>=0 정수해 2개 조건"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_NATURAL_NUMBER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모든 자연수 $n$의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "두 번째 부등식을 인수분해하면",
            "evidenceType": "EXPLICIT",
            "justification": "두 이차부등식을 인수분해해 제외되는 정수를 파악함"
          }
        ],
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "$x$에 대한 연립이차부등식"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수가 $2$가 되도록 하는"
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
    "points": 9,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "포물선 접선과 도형의 넓이",
    "tags": [
      "서술형",
      "이차함수",
      "직선",
      "판별식",
      "넓이"
    ],
    "content": "서술형 3. 그림과 같이 폭이 $4\\,\\mathrm{m}$, 높이가 $4\\,\\mathrm{m}$인 포물선 모양의 조형물이 지면과 만나는 두 지점을 각각 $A, B$라 하자. $A$지점에 높이가 $9\\,\\mathrm{m}$인 조명이 지면과 수직으로 설치되어 있고 조명의 꼭대기를 $C$라 하자. 점 $C$에서 나온 빛이 조형물과 접하는 점을 $E$, 지면과 만나는 그림자의 끝을 $D$라 할 때, 삼각형 $BDE$의 넓이를 구하고 그 과정을 서술하시오. (단, 조형물의 두께는 생각하지 않는다.) [9점]",
    "choices": [],
    "answer": "$\\dfrac{3}{4}\\,\\mathrm{m}^2$",
    "solution": "지면을 $x$축으로 두고 $A(0, 0)$, $B(4, 0)$이라 하면 포물선의 꼭짓점은 $(2, 4)$이므로 포물선의 방정식을 $y=p(x-2)^2+4$라 놓을 수 있다.\n$A(0, 0)$을 지나므로 $0=4p+4 \\implies p=-1$, 따라서 포물선의 방정식은\n$$y=-(x-2)^2+4=-x^2+4x$$\n조명의 꼭대기 $C(0, 9)$를 지나는 직선의 방정식을 $y=mx+9$라 하면 포물선과 접하므로\n$$-x^2+4x=mx+9 \\implies x^2+(m-4)x+9=0$$\n판별식 $D=(m-4)^2-36=0$에서 $m-4=\\pm 6$이고, 직선이 오른쪽 아래로 향하므로 $m<0$, 즉 $m=-2$이다.\n따라서 직선 $CD$의 방정식은 $y=-2x+9$이다.\n접점 $E$의 $x$좌표는 $x^2-6x+9=(x-3)^2=0$에서 $x=3$이므로 $E(3, 3)$이고,\n그림자 끝 $D$의 $x$좌표는 $-2x+9=0$에서 $x=\\dfrac{9}{2}$이므로 $D\\left(\\dfrac{9}{2}, 0\\right)$이다.\n따라서 삼각형 $BDE$의 밑변 $\\overline{BD}=\\dfrac{9}{2}-4=\\dfrac{1}{2}\\,\\mathrm{m}$, 높이는 $3\\,\\mathrm{m}$이므로 넓이는\n$$\\frac{1}{2}\\times\\frac{1}{2}\\times 3=\\frac{3}{4}\\,\\mathrm{m}^2$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선 아치 조형물, 수직 조명 기둥, 접선 그림자 삼각형 BDE 도식은 기하 상황도이므로 작도 명세로 관리함",
      "constructionSpec": {
        "type": "parabola_arch_shadow_geometry",
        "ground": "x-axis from A(0,0) to D(4.5,0)",
        "arch": {
          "A": [
            0,
            0
          ],
          "B": [
            4,
            0
          ],
          "vertex": [
            2,
            4
          ]
        },
        "lightPole": {
          "base": "A(0,0)",
          "top": "C(0,9)"
        },
        "tangentLine": {
          "from": "C(0,9)",
          "tangentPoint": "E(3,3)",
          "groundHit": "D(4.5,0)"
        },
        "highlightTriangle": [
          "B",
          "D",
          "E"
        ],
        "notes": "폭 4m, 높이 4m의 포물선 아치 AB와 A 위 높이 9m의 조명 C, C에서 포물선에 그은 접선 CD(접점 E) 및 삼각형 BDE를 그린다."
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 설정 후 포물선과 접선 판별식 D=0, 삼각형 넓이 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조형물 폭·높이($4\\text{m}$)와 조명 높이($9\\text{m}$)를 재설계해 새로운 접점 $E(3,3)$과 넓이 $\\frac{3}{4}$을 구하게 했다.",
    "level": "상",
    "primaryMethod": "$A(0,0), B(4,0)$ 좌표축을 잡아 $y=-x^2+4x$와 $y=mx+9$의 접선 조건 $D=0$으로 $E(3,3), D(\\frac{9}{2},0)$을 구한다.",
    "decisiveStep": "두 근 $m-4=\\pm 6$ 중 조형물 오른쪽으로 그림자가 지는 $m=-2$를 선택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-168(DIRECT_ACTIVE): 포물선 아치 접선 그림자 삼각형 넓이"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE",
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
            "quote": "삼각형 $BDE$의 넓이를 구하고"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(m-4)^2-36=0$에서",
            "evidenceType": "EXPLICIT",
            "justification": "포물선과 직선의 접선 조건 D=0으로 접점과 x절편을 구함"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "solution",
            "quote": "조명의 꼭대기 $C(0, 9)$를 지나는 직선의 방정식을"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
