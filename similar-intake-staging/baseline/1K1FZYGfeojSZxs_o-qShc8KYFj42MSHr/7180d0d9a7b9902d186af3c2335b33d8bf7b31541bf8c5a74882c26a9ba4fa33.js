/* 2026학년도 광양제철고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "26_광양제철고_1학기_기말_고1_유사2";
window.examDisplayTitle = "26_광양제철고_1학기_기말_고1_유사2";
window.examMeta = {
  "stem": "26_광양제철고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/2026/26_광양제철고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 19,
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
    "points": 4.3,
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
    "content": "$x$에 대한 연립부등식 $\\begin{cases}2x-5<4x+1\\\\3x+a\\le x+6\\end{cases}$을 만족시키는 정수 $x$가 $4$개일 때, 모든 정수 $a$의 값의 합을 구하면? [4.3점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "첫 번째 부등식을 풀면 $-2x<6$에서 $x>-3$이다.\n두 번째 부등식을 풀면 $2x\\le 6-a$에서 $x\\le\\dfrac{6-a}{2}$이다.\n연립부등식의 해 $-3<x\\le\\dfrac{6-a}{2}$에 속하는 정수가 $4$개이려면 그 정수는 $-2, -1, 0, 1$이어야 하므로\n$$1\\le\\frac{6-a}{2}<2$$\n$$2\\le 6-a<4 \\implies 2<a\\le 4$$\n따라서 정수 $a$는 $3, 4$이고 그 합은 $3+4=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수가 포함된 연립일차부등식의 정수해 개수 조건을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 해 범위 도출과 경계 등호 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 정수해 개수 세기에서 정수해가 4개일 때 미정계수 $a$의 범위를 역산하도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "두 부등식을 풀어 $-3<x\\le\\frac{6-a}{2}$를 얻고, 정수해가 $-2, -1, 0, 1$의 $4$개가 되는 경계 $1\\le\\frac{6-a}{2}<2$를 푼다.",
    "decisiveStep": "오른쪽 경계의 등호 포함 여부($1\\le\\frac{6-a}{2}<2$)를 정확히 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-179(DIRECT_ACTIVE): 정수해 개수가 주어진 연립일차부등식 미정계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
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
            "quote": "모든 정수 $a$의 값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "첫 번째 부등식을 풀면 $-2x<6$에서 $x>-3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 일차부등식을 각각 풀어 공통범위 경계를 설정함"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "$x$에 대한 연립부등식"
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
    "points": 4.4,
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
    "category": "행렬의 실수배와 덧셈",
    "tags": [
      "객관식",
      "행렬"
    ],
    "content": "A 공장에서 하루에 생산되는 옷의 수를 행렬로 나타내면 $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$이다(1행은 파란색, 2행은 흰색, 1열은 상의, 2열은 하의). 두 생산 라인 P, Q에서 하루에 생산되는 옷의 수를 나타내는 행렬이 각각 $\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}$, $\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$일 때, 지난주 P, Q 라인을 각각 $p$일, $q$일 가동하여 파란색 상의가 $10$개, 흰색 상의가 $11$개 생산되었다. 지난주에 생산된 흰색 하의의 수에서 파란색 하의의 수를 뺀 값은? [4.4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "지난주 총 생산량을 나타내는 행렬은\n$$p\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}+q\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}=\\begin{pmatrix}2p+q&p+2q\\\\p+2q&3p+q\\end{pmatrix}$$\n이다. 파란색 상의와 흰색 상의의 수가 각각 $10, 11$이므로\n$$2p+q=10, \\quad p+2q=11$$\n두 식을 연립하여 풀면 $p=3$, $q=4$이다.\n따라서 파란색 하의는 $p+2q=3+8=11$개, 흰색 하의는 $3p+q=9+4=13$개이므로 구하는 값은 $13-11=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 실수배와 덧셈으로 실생활 생산량 연립방정식을 푸는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 연산 및 연립일차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 한 성분의 값을 묻는 대신 두 하의 성분의 차를 구하도록 목표를 확장했다.",
    "level": "하",
    "primaryMethod": "$pP+qQ$의 $(1,1), (2,1)$ 성분으로 $p, q$를 연립해 구한 뒤 $(2,2)$ 성분과 $(1,2)$ 성분의 차를 계산한다.",
    "decisiveStep": "상수배와 덧셈으로 얻은 연립방정식에서 가동 일수 $p=3, q=4$를 구한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 연산",
      "l4": "덧셈·뺄셈·실수배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT",
      "why": "high1.json H1-RPM-200(DIRECT_ACTIVE): 행렬의 실수배와 덧셈 활용"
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
            "term": "성분",
            "src": "solution",
            "quote": "파란색 상의와 흰색 상의의 수가 각각 $10, 11$이므로"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "생산되는 옷의 수를 행렬로 나타내면",
            "evidenceType": "IMPLIED",
            "justification": "행렬의 실수배와 덧셈 후 성분 비교로 연립방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "solution",
            "quote": "두 식을 연립하여 풀면 $p=3$, $q=4$이다."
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 곱셈",
    "tags": [
      "객관식",
      "행렬"
    ],
    "content": "이차 정사각행렬 $A, B$에 대하여 $A+B=\\begin{pmatrix}3&-1\\\\2&4\\end{pmatrix}$, $A-B=\\begin{pmatrix}1&3\\\\-4&2\\end{pmatrix}$가 성립할 때, 행렬 $A^2-B^2$의 모든 성분의 합을 구하면? [4.5점]",
    "choices": [
      "$11$",
      "$15$",
      "$19$",
      "$23$",
      "$27$"
    ],
    "answer": "③",
    "solution": "두 식을 더하고 빼어 $A, B$를 각각 구하면\n$$A=\\frac{1}{2}\\begin{pmatrix}4&2\\\\-2&6\\end{pmatrix}=\\begin{pmatrix}2&1\\\\-1&3\\end{pmatrix}, \\quad B=\\frac{1}{2}\\begin{pmatrix}2&-4\\\\6&2\\end{pmatrix}=\\begin{pmatrix}1&-2\\\\3&1\\end{pmatrix}$$\n이다. 이제 $A^2$과 $B^2$을 각각 계산하면\n$$A^2=\\begin{pmatrix}2&1\\\\-1&3\\end{pmatrix}\\begin{pmatrix}2&1\\\\-1&3\\end{pmatrix}=\\begin{pmatrix}3&5\\\\-5&8\\end{pmatrix}$$\n$$B^2=\\begin{pmatrix}1&-2\\\\3&1\\end{pmatrix}\\begin{pmatrix}1&-2\\\\3&1\\end{pmatrix}=\\begin{pmatrix}-5&-4\\\\6&-5\\end{pmatrix}$$\n이므로\n$$A^2-B^2=\\begin{pmatrix}8&9\\\\-11&13\\end{pmatrix}$$\n따라서 모든 성분의 합은 $8+9-11+13=19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 정사각행렬 A, B를 구해 A^2-B^2을 직접 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 덧셈, 실수배, 곱셈 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$AB$ 계산을 $A^2-B^2$ 계산으로 바꾸어 행렬 곱셈의 비가환성($(A+B)(A-B)\\ne A^2-B^2$) 오개념을 점검하게 했다.",
    "level": "중",
    "primaryMethod": "행렬의 곱셈은 교환법칙이 성립하지 않으므로 $A, B$를 먼저 구한 뒤 $A^2$과 $B^2$을 각각 계산해 뺀다.",
    "decisiveStep": "$(A+B)(A-B)\\ne A^2-B^2$임에 주의하여 $A, B$를 직접 구해 제곱한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬의 곱셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
      "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT",
      "why": "high1.json H1-RPM-201(DIRECT_ACTIVE): 행렬의 비가환성과 A^2-B^2 계산"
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
            "term": "행렬",
            "src": "solution",
            "quote": "두 식을 더하고 빼어 $A, B$를 각각 구하면",
            "evidenceType": "IMPLIED",
            "justification": "행렬 연립 후 각각 제곱하여 A^2-B^2을 계산함"
          }
        ],
        "given": [
          {
            "term": "정사각행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $A, B$에 대하여"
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
    "points": 4.6,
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
    "category": "순열과 경우의 수",
    "tags": [
      "객관식",
      "순열",
      "경우분류"
    ],
    "content": "숫자 $1, 2, 3, 4, 5, 6$이 하나씩 적힌 $6$장의 카드 중 서로 다른 $3$장을 택하여 일렬로 나열해 세 자리 자연수를 만들 때, 세 자리의 숫자 중 어느 두 숫자의 합이 나머지 한 숫자와 같아지는 경우의 수를 구하면? [4.6점]",
    "choices": [
      "$24$",
      "$30$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "③",
    "solution": "택한 세 숫자를 $a<b<c$라 하면 $a+b=c$이어야 한다. $1\\le a<b<c\\le 6$에서 가능한 세 수의 조합 $\\{a, b, c\\}$는 다음과 같다.\n(i) $c=3$일 때: $\\{1, 2, 3\\}$ ($1$가지)\n(ii) $c=4$일 때: $\\{1, 3, 4\\}$ ($1$가지)\n(iii) $c=5$일 때: $\\{1, 4, 5\\}, \\{2, 3, 5\\}$ ($2$가지)\n(iv) $c=6$일 때: $\\{1, 5, 6\\}, \\{2, 4, 6\\}$ ($2$가지)\n모두 $6$가지 조합이 있고, 각 조합의 $3$개 숫자를 일렬로 나열하는 경우의 수는 $3!=6$가지이다.\n따라서 구하는 경우의 수는 $6\\times 6=36$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건을 만족하는 세 숫자의 조합을 분류한 뒤 순열로 세 자리 자연수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우 분류와 순열 3! 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 합이 나머지 수의 $2$배(등차수열) 조건을 두 수의 합이 나머지 수와 같은($a+b=c$) 조건으로 변형했다.",
    "level": "중",
    "primaryMethod": "$a<b<c$이고 $a+b=c$인 세 수의 조합 $6$가지를 빠짐없이 찾은 뒤 각각 $3!$을 곱한다.",
    "decisiveStep": "가장 큰 수 $c$를 기준으로 $3, 4, 5, 6$일 때의 쌍 $(a, b)$를 분류해 $6$가지 조합을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): 합 조건 a+b=c를 만족하는 세 자리 수 순열"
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
            "quote": "세 자리 자연수를 만들 때"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "일렬로 나열하는 경우의 수는 $3!=6$가지이다.",
            "evidenceType": "IMPLIED",
            "justification": "조합 6가지를 찾은 뒤 각 3개 숫자의 순열 3!을 곱함"
          }
        ],
        "given": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $c=3$일 때:"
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
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "경우의 수",
    "tags": [
      "객관식",
      "경우분류",
      "곱의법칙",
      "합의법칙"
    ],
    "content": "다음 조건을 만족시키는 세 자리 자연수 $n$의 개수를 구하면? [4.6점]\n(가) $n\\ge 400$이고 $n$은 $5$의 배수이다.\n(나) 각 자리의 숫자는 모두 다르다.",
    "choices": [
      "$72$",
      "$76$",
      "$80$",
      "$84$",
      "$88$"
    ],
    "answer": "⑤",
    "solution": "$n$이 $5$의 배수이므로 일의 자리 숫자는 $0$ 또는 $5$이다.\n(i) 일의 자리 숫자가 $0$일 때: 백의 자리에는 $4, 5, 6, 7, 8, 9$ 중 하나($6$가지)가 올 수 있고, 십의 자리에는 $0$과 백의 자리 숫자를 제외한 나머지 $8$개의 숫자 중 하나($8$가지)가 올 수 있으므로 $6\\times 8=48$개이다.\n(ii) 일의 자리 숫자가 $5$일 때: 백의 자리에는 $5$를 제외한 $4, 6, 7, 8, 9$ 중 하나($5$가지)가 올 수 있고, 십의 자리에는 $5$와 백의 자리 숫자를 제외한 나머지 $8$개의 숫자 중 하나($8$가지)가 올 수 있으므로 $5\\times 8=40$개이다.\n따라서 구하는 자연수 $n$의 개수는 $48+40=88$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일의 자리 0과 5로 경우를 나누어 세 자리 5의 배수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우 분류와 곱의 법칙·합의 법칙만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수·짝수 조건을 $5$의 배수 조건($0$과 $5$의 백의 자리 제약 차이)으로 발전시켰다.",
    "level": "중",
    "primaryMethod": "일의 자리가 $0$인 경우와 $5$인 경우로 나누어 백의 자리($\\ge 4$)에 $5$가 포함되는지 여부를 구분한다.",
    "decisiveStep": "일의 자리가 $5$일 때 백의 자리에 $5$를 쓸 수 없어 $5$가지가 됨에 유의한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-186(DIRECT_ACTIVE): 5의 배수(0과 5 끝자리 분리) 세 자리 자연수 개수"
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
            "quote": "세 자리 자연수 $n$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "따라서 구하는 자연수 $n$의 개수는 $48+40=88$이다.",
            "evidenceType": "IMPLIED",
            "justification": "일의 자리 0과 5 두 경우를 나누어 더함"
          }
        ],
        "given": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) 일의 자리 숫자가 $0$일 때:"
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
    "points": 4.7,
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
      "거듭제곱"
    ],
    "content": "행렬 $A=\\begin{pmatrix}1&a\\\\0&1\\end{pmatrix}$에 대하여 행렬 $A^n$의 모든 성분의 합이 $50$이 되도록 하는 $2$ 이상의 두 정수 $a, n$의 순서쌍 $(a, n)$의 개수를 구하면? [4.7점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$A^2=\\begin{pmatrix}1&a\\\\0&1\\end{pmatrix}\\begin{pmatrix}1&a\\\\0&1\\end{pmatrix}=\\begin{pmatrix}1&2a\\\\0&1\\end{pmatrix}$, $A^3=\\begin{pmatrix}1&3a\\\\0&1\\end{pmatrix}$이므로 $A^n=\\begin{pmatrix}1&na\\\\0&1\\end{pmatrix}$이다.\n$A^n$의 모든 성분의 합은 $2+na=50$이므로 $na=48$이다.\n$48=2^4\\times 3$의 양의 약수는 $1, 2, 3, 4, 6, 8, 12, 16, 24, 48$의 $10$개이다.\n$a\\ge 2$, $n\\ge 2$이어야 하므로 $(1, 48)$과 $(48, 1)$을 제외한 $8$개의 순서쌍이 조건을 만족시킨다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 거듭제곱 규칙을 찾고 약수 순서쌍 개수를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱 규칙 도출과 약수 개수 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 정수 조건을 $2$ 이상의 정수 조건으로 바꾸어 경계값 $(1, 48), (48, 1)$ 제외를 요구하게 했다.",
    "level": "중",
    "primaryMethod": "$A^n=\\begin{pmatrix}1&na\\\\0&1\\end{pmatrix}$을 유도해 $na=48$에서 $a\\ge 2, n\\ge 2$인 약수쌍을 센다.",
    "decisiveStep": "전체 약수 $10$개 중 $a=1$ 또는 $n=1$인 $2$개를 제외한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "곱셈의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_POWER_IDENTITY",
      "templateKey": "TPL_H1_MATRIX_POWER_PERIOD",
      "why": "high1.json H1-RPM-288(DIRECT_ACTIVE): A^n 성분 합과 2 이상 정수 조건 순서쌍 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "순서쌍",
            "src": "stem",
            "quote": "순서쌍 $(a, n)$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "이므로 $A^n=\\begin{pmatrix}1&na\\\\0&1\\end{pmatrix}$이다.",
            "evidenceType": "IMPLIED",
            "justification": "행렬 곱셈을 반복해 A^n의 일반항을 구함"
          }
        ],
        "given": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬 $A=\\begin{pmatrix}1&a\\\\0&1\\end{pmatrix}$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "$2$ 이상의 두 정수 $a, n$의"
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
    "points": 5,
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
    "content": "어느 학교의 학생들이 텐트에서 야영하려고 한다. 한 텐트에 $6$명씩 배정하면 $7$명이 남고, $8$명씩 배정하면 텐트가 $3$개 남는다. 학생 수가 최소일 때와 최대일 때의 합을 구하면? [5점]",
    "choices": [
      "$218$",
      "$224$",
      "$230$",
      "$236$",
      "$242$"
    ],
    "answer": "②",
    "solution": "텐트의 개수를 $x$라 하면 학생 수는 $6x+7$명이다.\n$8$명씩 배정할 때 텐트가 $3$개 남으므로 완전히 비어 있는 텐트는 $3$개이고, 학생이 들어 있는 마지막 텐트에는 $1$명 이상 $8$명 이하가 배정된다.\n따라서\n$$8(x-4)+1\\le 6x+7\\le 8(x-4)+8$$\n$$8x-31\\le 6x+7\\le 8x-24$$\n왼쪽 부등식에서 $2x\\le 38$, 즉 $x\\le 19$이고,\n오른쪽 부등식에서 $31\\le 2x$, 즉 $x\\ge 15.5$이다.\n$x$는 자연수이므로 $16\\le x\\le 19$이다.\n학생 수 $6x+7$의 최솟값은 $x=16$일 때 $6(16)+7=103$, 최댓값은 $x=19$일 때 $6(19)+7=121$이므로 합은 $103+121=224$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "텐트 배정 문장제를 연립일차부등식으로 모델링해 최소·최대 학생 수 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립부등식 식 세우기와 정수해 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "배정 인원($6$명/$8$명)과 남는 인원·텐트 수를 재설계해 새로운 연립부등식 구간 $16\\le x\\le 19$를 풀게 했다.",
    "level": "중",
    "primaryMethod": "텐트 $x$개 중 $3$개가 남을 때 마지막 사용 텐트의 인원을 $1\\sim 8$명으로 두고 $8(x-4)+1\\le 6x+7\\le 8(x-4)+8$을 푼다.",
    "decisiveStep": "텐트가 $3$개 남는다는 조건에서 마지막 사용 텐트가 $x-3$번째임을 정확히 식에 반영한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-178(DIRECT_ACTIVE): 과부족 텐트 연립부등식 활용"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "solution",
            "quote": "$x$는 자연수이므로 $16\\le x\\le 19$이다."
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "8(x-4)+1\\le 6x+7\\le 8(x-4)+8",
            "evidenceType": "IMPLIED",
            "justification": "마지막 텐트 인원 범위로 연립일차부등식을 세움"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "왼쪽 부등식에서 $2x\\le 38$"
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
    "category": "항상 성립하는 이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "판별식",
      "정수"
    ],
    "content": "$x$에 대한 부등식 $(a-1)x^2-2(a-1)x+4>0$이 모든 실수 $x$에 대하여 항상 성립하도록 하는 정수 $a$의 개수를 구하면? [4.9점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "(i) $a=1$일 때: 주어진 부등식은 $4>0$이 되어 모든 실수 $x$에 대하여 항상 성립한다.\n(ii) $a\\ne 1$일 때: 이차부등식이 모든 실수 $x$에 대하여 항상 성립하려면 $a-1>0$이고 판별식 $D<0$이어야 한다.\n$$\\frac{D}{4}=(a-1)^2-4(a-1)=(a-1)(a-5)<0$$\n따라서 $1<a<5$이다.\n(i), (ii)에서 $1\\le a<5$이므로 이를 만족시키는 정수 $a$는 $1, 2, 3, 4$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 계수가 미지수인 부등식이 항상 성립할 조건을 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차항 계수 0 여부 경우 분류와 판별식 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해가 없는 조건을 모든 실수 $x$에 대해 항상 성립하는 조건으로 바꾸고 $a=1$ 경계 포함을 묻도록 발전시켰다.",
    "level": "중상",
    "primaryMethod": "$a=1$일 때 성립함을 먼저 확인하고, $a>1$일 때 판별식 $D<0$을 풀어 $1\\le a<5$를 구한다.",
    "decisiveStep": "이차부등식이라는 말이 없으므로 최고차항 계수 $a-1=0$인 경우를 반드시 포함한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 최고차항 계수 0 경계 포함 절대이차부등식"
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
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "최고차항>0과 D/4<0 조건을 적용함"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "$x$에 대한 부등식 $(a-1)x^2-2(a-1)x+4>0$이"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여"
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
    "points": 4.9,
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
      "연립이차방정식",
      "최댓값"
    ],
    "content": "$x=\\alpha$, $y=\\beta$가 연립방정식 $\\begin{cases}x^2+xy+y^2=7\\\\x^2-xy+y^2=3\\end{cases}$의 실수해일 때, $\\alpha+\\beta$의 최댓값을 구하면? [4.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "두 식을 더하면 $2(x^2+y^2)=10$에서 $x^2+y^2=5$이다.\n두 식을 빼면 $2xy=4$에서 $xy=2$이다.\n따라서\n$$(\\alpha+\\beta)^2=\\alpha^2+\\beta^2+2\\alpha\\beta=5+2(2)=9$$\n이므로 $\\alpha+\\beta=\\pm 3$이다. ($\u0007lpha=2, \\beta=1$일 때 $\\alpha+\\beta=3$이 성립한다.)\n그러므로 $\\alpha+\\beta$의 최댓값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭형 연립이차방정식을 합과 곱으로 변형해 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 식의 가감과 곱셈공식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동차식 소거형 연립이차방정식을 대칭식 가감형 연립이차방정식으로 구조를 전환했다.",
    "level": "중",
    "primaryMethod": "두 식을 더하고 빼서 $x^2+y^2=5$와 $xy=2$를 구한 뒤 $(\\alpha+\\beta)^2=9$에서 최댓값을 구한다.",
    "decisiveStep": "두 식의 합과 차로 $x^2+y^2$과 $xy$를 바로 얻어 $t^2-3t+2=0$의 실수해 존재를 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "대칭식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
      "why": "high1.json H1-RPM-175(DIRECT_ACTIVE): 대칭형 연립이차방정식의 alpha+beta 최댓값"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_QUADRATIC_EXTREMUM"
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
            "term": "최댓값",
            "src": "stem",
            "quote": "$\\alpha+\\beta$의 최댓값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "연립이차방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}x^2+xy+y^2=7\\\\x^2-xy+y^2=3\\end{cases}$의 실수해일 때",
            "evidenceType": "IMPLIED",
            "justification": "대칭형 연립이차방정식의 합과 차로 x^2+y^2, xy를 구함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수해일 때"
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
    "points": 5,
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
    "category": "순열과 조합",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "등식 $2\\times {}_n\\mathrm{C}_3+{}_n\\mathrm{P}_2=16n$을 만족시키는 자연수 $n$의 값을 구하면? (단, $n\\ge 3$) [5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$2\\times {}_n\\mathrm{C}_3+{}_n\\mathrm{P}_2=2\\cdot\\dfrac{n(n-1)(n-2)}{6}+n(n-1)=16n$이다.\n$n\\ge 3$이므로 양변을 $n$으로 나누고 $3$을 곱하면\n$$(n-1)(n-2)+3(n-1)=48$$\n$$(n-1)(n-2+3)=48 \\implies (n-1)(n+1)=48$$\n따라서 $n^2-1=48$에서 $n^2=49$이고, $n\\ge 3$이므로 $n=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열과 조합의 기호를 다항방정식으로 바꾸어 자연수 n을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순열·조합 정의 대입과 이차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수값 계산에서 $n$에 대한 순열·조합 방정식을 푸는 구조로 발전시켰다.",
    "level": "중",
    "primaryMethod": "${}_n\\mathrm{C}_3$과 ${}_n\\mathrm{P}_2$를 $n$에 대한 식으로 나타낸 뒤 공통인수 $n(n-1)$로 묶어 푼다.",
    "decisiveStep": "$(n-1)(n+1)=48$로 인수분해해 $n=7$을 바로 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): nC3과 nP2 결합 방정식의 자연수 n 구하기"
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
            "quote": "등식 $2\\times {}_n\\mathrm{C}_3+{}_n\\mathrm{P}_2=16n$을 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "조합과 순열 정의식을 대입해 n의 방정식을 품"
          }
        ],
        "given": [
          {
            "term": "순열",
            "src": "stem",
            "quote": "{}_n\\mathrm{P}_2=16n"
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
    "points": 4.9,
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
      "허근",
      "거듭제곱"
    ],
    "content": "방정식 $x^3-1=0$의 한 허근을 $\\omega$라 할 때, $(1+\\omega)+(1+\\omega)^2+\\cdots+(1+\\omega)^{20}$을 간단히 하면? [4.9점]",
    "choices": [
      "$\\omega+1$",
      "$2\\omega+1$",
      "$\\omega-1$",
      "$2\\omega-1$",
      "$-2\\omega-1$"
    ],
    "answer": "②",
    "solution": "$x^3-1=(x-1)(x^2+x+1)=0$의 한 허근이 $\\omega$이므로 $\\omega^3=1$이고 $\\omega^2+\\omega+1=0$이다.\n따라서 $1+\\omega=-\\omega^2$이므로\n$$(1+\\omega)^1=-\\omega^2, \\quad (1+\\omega)^2=\\omega^4=\\omega, \\quad (1+\\omega)^3=-\\omega^6=-1$$\n$$(1+\\omega)^4=\\omega^8=\\omega^2, \\quad (1+\\omega)^5=-\\omega^{10}=-\\omega, \\quad (1+\\omega)^6=\\omega^{12}=1$$\n그러므로 연속한 $6$개 항의 합은 $(-\\omega^2+\\omega-1)+(\\omega^2-\\omega+1)=0$이다.\n$20=6\\times 3+2$이므로 구하는 합은\n$$(1+\\omega)+(1+\\omega)^2=-\\omega^2+\\omega$$\n여기서 $\\omega^2=-\\omega-1$을 대입하면 $-(-\\omega-1)+\\omega=2\\omega+1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3=1의 허근 w의 6주기 성질을 이용해 20항의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1+w=-w^2 치환과 6주기 합 소거만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3+1=0$을 $x^3-1=0$으로, 밑을 $(1+\\omega)$로 바꾸어 $6$주기 소거 후 차수를 낮추어 정리하게 했다.",
    "level": "중상",
    "primaryMethod": "$1+\\omega=-\\omega^2$으로 바꾼 뒤 $(-\\omega^2)^n$의 주기가 $6$이고 $6$항 합이 $0$임을 이용한다.",
    "decisiveStep": "남은 두 항 $-\\omega^2+\\omega$에 $\\omega^2=-\\omega-1$을 대입해 $2\\omega+1$로 정리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "삼차방정식의 허근",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
      "why": "high1.json H1-RPM-301(DIRECT_ACTIVE): x^3=1 허근의 6주기 거듭제곱 합"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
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
            "quote": "$(1+\\omega)+(1+\\omega)^2+\\cdots+(1+\\omega)^{20}$"
          }
        ],
        "method": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "방정식 $x^3-1=0$의 한 허근을 $\\omega$라 할 때",
            "evidenceType": "IMPLIED",
            "justification": "w^3=1과 w^2+w+1=0으로 거듭제곱 주기를 구함"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "solution",
            "quote": "$x^3-1=(x-1)(x^2+x+1)=0$의 한 허근이 $\\omega$이므로"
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
    "points": 5.3,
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
    "category": "이차함수 그래프와 경우의 수",
    "tags": [
      "객관식",
      "이차함수",
      "사분면",
      "원점"
    ],
    "content": "$7$개의 정수 $-3, -2, -1, 0, 1, 2, 3$ 중 서로 다른 세 수 $a, b, c$를 택하여 만든 이차함수 $y=ax^2+bx+c$의 그래프 중 원점을 지나고 제$2$사분면을 지나지 않는 함수의 개수를 구하면? [5.3점]",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$12$",
      "$18$"
    ],
    "answer": "③",
    "solution": "원점 $(0, 0)$을 지나야 하므로 $c=0$이다.\n이제 $a, b$는 $0$을 제외한 $6$개의 정수 $\\{-3, -2, -1, 1, 2, 3\\}$ 중 서로 다른 두 수이다.\n(i) $a>0$일 때: 아래로 볼록한 포물선이므로 $x<0$인 범위에서 $x$가 한없이 작아지면 $y>0$이 되어 반드시 제$2$사분면을 지난다.\n(ii) $a<0$일 때: $x<0$에서 항상 $y=ax^2+bx\\le 0$이어야 제$2$사분면을 지나지 않는다.\n$x<0$일 때 $ax^2<0$이므로, 모든 $x<0$에서 $ax^2+bx\\le 0$이려면 $b\\ge 0$이어야 한다. $b\\ne 0$이므로 $b>0$이다.\n따라서 $a\\in\\{-3, -2, -1\\}$($3$가지), $b\\in\\{1, 2, 3\\}$($3$가지)이고 자동으로 $a\\ne b$이다.\n그러므로 구하는 함수의 개수는 $3\\times 3=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원점 통과 조건과 제2사분면 미통과 조건을 만족하는 이차함수 개수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 볼록성 및 부호 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1·3사분면 통과 조건을 제2사분면 미통과 조건으로 전환해 포물선 개형과 부호 조건을 추론하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$c=0$을 확정한 뒤 아래로 볼록($a>0$)이면 항상 제$2$사분면을 지남을 파악하고, $a<0$일 때 $b>0$ 조건을 도출한다.",
    "decisiveStep": "$a<0$일 때 또 다른 $x$절편 $-\\frac{b}{a}\\ge 0$ 조건으로부터 $b>0$을 이끌어 낸다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-186(DIRECT_ACTIVE): 제2사분면 미통과 이차함수 개수 세기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "사분면",
            "src": "stem",
            "quote": "제$2$사분면을 지나지 않는 함수의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $a>0$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "이차항 계수 a의 부호로 경우를 나누어 제2사분면 통과 여부를 판별함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=ax^2+bx+c$의 그래프 중"
          }
        ],
        "condition": [
          {
            "term": "원점",
            "src": "stem",
            "quote": "원점을 지나고"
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
    "points": 5.2,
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
    "category": "도형과 조합",
    "tags": [
      "객관식",
      "조합",
      "직사각형",
      "정사각형"
    ],
    "content": "그림과 같이 첫째 줄과 둘째 줄은 각각 합동인 정사각형 $4$개, 셋째 줄은 왼쪽부터 합동인 정사각형 $3$개가 격자 모양으로 빈틈없이 이어져 합동인 정사각형 $11$개로 이루어진 도형이 있다. 이 도형의 선들로 이루어진 정사각형이 아닌 직사각형의 개수를 구하면? [5.2점]",
    "choices": [
      "$31$",
      "$33$",
      "$35$",
      "$37$",
      "$39$"
    ],
    "answer": "①",
    "solution": "전체 직사각형의 개수를 구하면 다음과 같다.\n(i) 첫째 줄과 둘째 줄로 이루어진 $2\\times 4$ 격자 내부의 직사각형: ${}_3\\mathrm{C}_2\\times {}_5\\mathrm{C}_2=3\\times 10=30$개\n(ii) 셋째 줄을 포함하는 직사각형은 가로가 왼쪽 $3$칸 이내에 있어야 하므로 세로 줄 선택이 ${}_4\\mathrm{C}_2=6$가지이고, 가로 줄 선택은 셋째 줄만($1$가지), 둘째·셋째 줄($1$가지), 첫째·둘째·셋째 줄($1$가지)로 모두 $3\\times 6=18$개이다.\n따라서 전체 직사각형은 $30+18=48$개이다.\n이 중 정사각형의 개수는 $1\\times 1$ 정사각형 $11$개, $2\\times 2$ 정사각형 $3+2=5$개, $3\\times 3$ 정사각형 $1$개로 모두 $11+5+1=17$개이다.\n그러므로 정사각형이 아닌 직사각형의 개수는 $48-17=31$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "비정형 계단식 11칸 정사각형 격자 도형은 표준 1차/2차 함수 플랜이 아니므로 구체적 작도 명세로 관리함",
      "constructionSpec": {
        "type": "stepped_unit_square_grid",
        "rows": [
          4,
          4,
          3
        ],
        "alignment": "left",
        "unitSize": 1,
        "stroke": "#111111",
        "fill": "none",
        "notes": "위에서부터 1행 4칸, 2행 4칸, 3행 3칸을 왼쪽 정렬로 빈틈없이 붙여 11개의 합동 정사각형을 그린다."
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합을 이용한 직사각형 개수에서 정사각형 개수를 빼는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형 개수를 $13$개($5,5,3$)에서 $11$개($4,4,3$)로 재설계해 포함-배제 직사각형 카운팅을 새롭게 수행하게 했다.",
    "level": "중상",
    "primaryMethod": "상단 $2\\times 4$ 직사각형과 $3$행을 포함하는 직사각형으로 나누어 전체를 센 뒤 $1\\times 1, 2\\times 2, 3\\times 3$ 정사각형을 뺀다.",
    "decisiveStep": "셋째 줄이 $3$칸뿐이므로 셋째 줄을 포함하는 직사각형의 가로폭을 $3$칸 이내로 제한해 ${}_4\\mathrm{C}_2\\times 3$으로 센다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "high1.json H1-RPM-197(DIRECT_ACTIVE): 비정형 격자에서 정사각형이 아닌 직사각형 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "정사각형이 아닌 직사각형의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_3\\mathrm{C}_2\\times {}_5\\mathrm{C}_2=3\\times 10=30",
            "evidenceType": "IMPLIED",
            "justification": "가로선·세로선 선택 조합으로 직사각형 개수를 계산함"
          }
        ],
        "given": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "합동인 정사각형 $11$개로 이루어진 도형이 있다."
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
    "points": 5.3,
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
    "category": "연립이차방정식의 활용",
    "tags": [
      "객관식",
      "연립이차방정식",
      "대각선",
      "둘레"
    ],
    "content": "대각선의 길이가 $13$인 직사각형 $ABCD$가 있다. 이 직사각형의 가로 길이는 $3$만큼 줄이고 세로 길이는 $2$만큼 늘여서 만든 직사각형의 넓이는 처음 직사각형 $ABCD$의 넓이보다 $3$만큼 크다. 처음 직사각형 $ABCD$의 둘레의 길이를 구하면? [5.3점]",
    "choices": [
      "$28$",
      "$30$",
      "$32$",
      "$34$",
      "$36$"
    ],
    "answer": "④",
    "solution": "처음 직사각형의 가로 길이를 $x$, 세로 길이를 $y$ ($x>3, y>0$)라 하면 대각선 조건에서\n$$x^2+y^2=13^2=169$$\n넓이 조건에서 $(x-3)(y+2)=xy+3$이므로\n$$xy+2x-3y-6=xy+3 \\implies 2x-3y=9$$\n$x=\\dfrac{3y+9}{2}$를 $x^2+y^2=169$에 대입하면\n$$\\frac{(3y+9)^2}{4}+y^2=169 \\implies 13y^2+54y-595=0$$\n$$(y-5)(13y+119)=0$$\n$y>0$이므로 $y=5$이고, $x=\\dfrac{15+9}{2}=12$이다.\n따라서 처음 직사각형 $ABCD$의 둘레의 길이는 $2(12+5)=34$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직사각형의 대각선과 넓이 변화 조건을 연립이차방정식으로 푸는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차식과 이차식 연립방정식 대입 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가로·세로 증감 폭이 대칭($\\pm 5$)이던 구조를 비대칭($-3, +2$)으로 바꾸어 일차·이차 연립대입을 요구하게 했다.",
    "level": "중상",
    "primaryMethod": "$x^2+y^2=169$와 넓이 변화에서 얻은 일차식 $2x-3y=9$를 연립해 $x, y$를 구한 뒤 둘레를 계산한다.",
    "decisiveStep": "$(x-3)(y+2)=xy+3$에서 $xy$항이 소거되어 일차식 $2x-3y=9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "high1.json H1-RPM-174(DIRECT_ACTIVE): 일차·이차 연립방정식 도형 활용"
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
            "term": "둘레",
            "src": "stem",
            "quote": "둘레의 길이를 구하면?"
          }
        ],
        "method": [
          {
            "term": "연립이차방정식",
            "src": "solution",
            "quote": "(x-3)(y+2)=xy+3",
            "evidenceType": "IMPLIED",
            "justification": "대각선 이차식과 넓이 변화 일차식을 연립하여 품"
          }
        ],
        "given": [
          {
            "term": "대각선",
            "src": "stem",
            "quote": "대각선의 길이가 $13$인 직사각형 $ABCD$가 있다."
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "직사각형의 넓이는 처음 직사각형 $ABCD$의 넓이보다 $3$만큼 크다."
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
    "points": 5,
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
    "category": "이웃하는 순열",
    "tags": [
      "객관식",
      "순열"
    ],
    "content": "남학생 $4$명과 여학생 $3$명을 일렬로 세우려고 한다. 여학생 $3$명은 서로 이웃하고, 남학생은 $2$명, $2$명씩 각각 이웃하지만 $4$명의 남학생이 모두 이웃하지는 않도록 세우는 방법의 수를 구하면? [5점]",
    "choices": [
      "$72$",
      "$96$",
      "$120$",
      "$128$",
      "$144$"
    ],
    "answer": "⑤",
    "solution": "여학생 $3$명을 하나로 묶어 여학생 묶음 $G$라 하면 묶음 내부를 나열하는 경우의 수는 $3!=6$가지이다.\n남학생 $4$명이 $2$명, $2$명씩 이웃하면서 $4$명 모두 이웃하지 않으려면 남학생 $2$명 묶음 둘 사이에 여학생 묶음 $G$가 들어가야 하므로 배열 순서는 반드시 `(남학생 2명) - (여학생 묶음 G) - (남학생 2명)` 형태여야 한다.\n남학생 $4$명을 앞의 $2$명 자리와 뒤의 $2$명 자리에 나열하는 경우의 수는 $4!=24$가지이다.\n따라서 구하는 방법의 수는 $24\\times 6=144$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이웃 조건과 비이웃 조건이 결합된 순열의 경우의 수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "블록 배치 구조 확정과 순열 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남학생 $6$명/여학생 $2$명에서 남학생 $4$명/여학생 $3$명으로 인원 구성을 바꾸어 블록 배치 구조를 새로 세우게 했다.",
    "level": "중",
    "primaryMethod": "두 남학생 묶음이 서로 떨어지려면 `(남학생 2명)-(여학생 3명)-(남학생 2명)` 배치뿐임을 파악해 $4!\\times 3!$을 계산한다.",
    "decisiveStep": "전체 $3$개 블록의 유일한 배치 형태를 먼저 결정한 뒤 남학생 $4!$과 여학생 $3!$을 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): 이웃·비이웃 제약 순열"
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
            "quote": "따라서 구하는 방법의 수는 $24\\times 6=144$이다."
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "남학생 $4$명을 앞의 $2$명 자리와 뒤의 $2$명 자리에 나열하는 경우의 수는 $4!=24$가지이다.",
            "evidenceType": "IMPLIED",
            "justification": "블록 배치 확정 후 남학생 4!과 여학생 3!을 곱함"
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
    "points": 5.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "경우의 수와 조합",
    "tags": [
      "객관식",
      "조합",
      "순서쌍",
      "경우분류"
    ],
    "content": "$1$부터 $6$까지의 자연수가 하나씩 적힌 $6$개의 공이 들어 있는 상자에서 공을 한 개 꺼내어 적힌 수를 확인한 뒤 다시 넣는다. 이 시행을 $5$번 반복할 때, $i$번째로 꺼낸 공에 적힌 수를 $a_i$ ($i=1, 2, 3, 4, 5$)라 하자. $a_1+a_2+a_3=5$이고 $a_3<a_4<a_5$를 만족시키는 순서쌍 $(a_1, a_2, a_3, a_4, a_5)$의 개수를 구하면? [5.4점]",
    "choices": [
      "$39$",
      "$41$",
      "$43$",
      "$45$",
      "$47$"
    ],
    "answer": "④",
    "solution": "$a_1, a_2, a_3$은 $1$ 이상 $6$ 이하의 자연수이고 $a_1+a_2+a_3=5$이므로 $a_3$은 $1, 2, 3$ 중 하나이다.\n(i) $a_3=1$일 때: $a_1+a_2=4$인 $(a_1, a_2)$는 $(1,3), (2,2), (3,1)$의 $3$가지이고, $1<a_4<a_5\\le 6$인 $(a_4, a_5)$는 ${}_5\\mathrm{C}_2=10$가지이므로 $3\\times 10=30$가지이다.\n(ii) $a_3=2$일 때: $a_1+a_2=3$인 $(a_1, a_2)$는 $(1,2), (2,1)$의 $2$가지이고, $2<a_4<a_5\\le 6$인 $(a_4, a_5)$는 ${}_4\\mathrm{C}_2=6$가지이므로 $2\\times 6=12$가지이다.\n(iii) $a_3=3$일 때: $a_1+a_2=2$인 $(a_1, a_2)$는 $(1,1)$의 $1$가지이고, $3<a_4<a_5\\le 6$인 $(a_4, a_5)$는 ${}_3\\mathrm{C}_2=3$가지이므로 $1\\times 3=3$가지이다.\n따라서 구하는 순서쌍의 개수는 $30+12+3=45$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합 조건과 크기 순서 조건이 연결된 수 a_3을 기준으로 경우를 나누어 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 a_3 기준 분류와 조합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립이던 $a_1+a_2+a_4$와 $a_1<a_3<a_5$의 연결 변수를 $a_3$($a_1+a_2+a_3=5$, $a_3<a_4<a_5$)으로 바꾸어 새로운 분류를 수행하게 했다.",
    "level": "상",
    "primaryMethod": "두 조건에 공통으로 들어 있는 $a_3$의 값($1, 2, 3$)으로 경우를 나누어 $(a_1, a_2)$와 $(a_4, a_5)$의 개수를 각각 곱해 더한다.",
    "decisiveStep": "두 조건을 연결하는 $a_3$을 기준으로 분류해 대소 조건 $(a_4, a_5)$를 조합 ${}_{6-a_3}\\mathrm{C}_2$로 처리한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합의 활용",
      "l4": "선택 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-194(DIRECT_ACTIVE): 연결 매개변수 a_3 기준 경우 분류 및 조합 카운팅"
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
            "quote": "순서쌍 $(a_1, a_2, a_3, a_4, a_5)$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_5\\mathrm{C}_2=10",
            "evidenceType": "IMPLIED",
            "justification": "a_3 값에 따라 (a_4, a_5)를 조합으로 계산함"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$1$부터 $6$까지의 자연수가"
          }
        ],
        "condition": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $a_3=1$일 때:"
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
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬 방정식",
    "tags": [
      "서술형",
      "행렬",
      "단위행렬",
      "영행렬"
    ],
    "content": "[서답형 1] 두 정수 $a, b$에 대하여 행렬 $X=\\begin{pmatrix}a&2a+b\\\\0&b\\end{pmatrix}$가 $(X-E)(X-3E)(X-5E)=O$를 만족시킬 때, 이와 같은 행렬 $X$를 모두 구하는 풀이 과정과 답을 쓰시오. (단, $E$는 이차 단위행렬, $O$는 이차 영행렬이다.) [7점]",
    "choices": [],
    "answer": "$\\begin{pmatrix}1&5\\\\0&3\\end{pmatrix}, \\begin{pmatrix}1&7\\\\0&5\\end{pmatrix}, \\begin{pmatrix}3&7\\\\0&1\\end{pmatrix}, \\begin{pmatrix}3&11\\\\0&5\\end{pmatrix}, \\begin{pmatrix}5&11\\\\0&1\\end{pmatrix}, \\begin{pmatrix}5&13\\\\0&3\\end{pmatrix}$",
    "solution": "$X-kE=\\begin{pmatrix}a-k&2a+b\\\\0&b-k\\end{pmatrix}$이므로 $(X-E)(X-3E)(X-5E)=O$의 $(1,1)$ 성분과 $(2,2)$ 성분이 $0$이어야 한다.\n따라서 $(a-1)(a-3)(a-5)=0$이고 $(b-1)(b-3)(b-5)=0$이므로 $a, b\\in\\{1, 3, 5\\}$이다.\n(i) $a=b$일 때: $2a+b=3a\\ne 0$이고 $X-aE=\\begin{pmatrix}0&3a\\\\0&0\\end{pmatrix}$이다. 나머지 두 인수는 대각성분이 $0$이 아니므로 곱의 $(1,2)$ 성분이 $0$이 될 수 없다. (예를 들어 $a=b=1$이면 $(X-E)(X-3E)(X-5E)=\\begin{pmatrix}0&3\\\\0&0\\end{pmatrix}\\begin{pmatrix}-2&3\\\\0&-2\\end{pmatrix}\\begin{pmatrix}-4&3\\\\0&-4\\end{pmatrix}=\\begin{pmatrix}0&24\\\\0&0\\end{pmatrix}\\ne O$이다.)\n(ii) $a\\ne b$일 때: $(X-aE)(X-bE)=\\begin{pmatrix}0&2a+b\\\\0&b-a\\end{pmatrix}\\begin{pmatrix}a-b&2a+b\\\\0&0\\end{pmatrix}=\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}=O$이므로 세 행렬의 곱은 항상 $O$가 된다.\n따라서 $(a, b)=(1, 3), (1, 5), (3, 1), (3, 5), (5, 1), (5, 3)$이고 구하는 행렬 $X$는\n$$\\begin{pmatrix}1&5\\\\0&3\\end{pmatrix},\\;\\begin{pmatrix}1&7\\\\0&5\\end{pmatrix},\\;\\begin{pmatrix}3&7\\\\0&1\\end{pmatrix},\\;\\begin{pmatrix}3&11\\\\0&5\\end{pmatrix},\\;\\begin{pmatrix}5&11\\\\0&1\\end{pmatrix},\\;\\begin{pmatrix}5&13\\\\0&3\\end{pmatrix}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각행렬 형태의 행렬 방정식을 만족하는 모든 행렬 X를 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대각성분 조건과 a=b, a!=b 경우 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬의 $(1,2)$ 성분을 $2a+b$로, 고유값을 $1, 3, 5$로 바꾸어 $a=b$ 배제 논증과 6개 행렬을 새로 도출하게 했다.",
    "level": "중상",
    "primaryMethod": "대각성분 조건에서 $a, b\\in\\{1, 3, 5\\}$를 구하고 $a=b$일 때 $(1,2)$ 성분이 $0$이 아님을 확인해 $a\\ne b$인 $6$개만 취한다.",
    "decisiveStep": "$a\\ne b$일 때 $(X-aE)(X-bE)=O$임을 직접 곱셈으로 확인한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 활용",
      "l4": "조건을 만족하는 행렬"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_EQUATION",
      "templateKey": "TPL_H1_MATRIX_EQUATION_STRUCTURAL",
      "why": "high1.json H1-RPM-203(DIRECT_ACTIVE): (X-E)(X-3E)(X-5E)=O 만족 상삼각행렬 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "이와 같은 행렬 $X$를 모두 구하는"
          }
        ],
        "method": [
          {
            "term": "성분",
            "src": "solution",
            "quote": "$(1,1)$ 성분과 $(2,2)$ 성분이 $0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "상삼각행렬 곱의 대각성분과 (1,2) 성분을 판별함"
          }
        ],
        "given": [
          {
            "term": "단위행렬",
            "src": "stem",
            "quote": "$E$는 이차 단위행렬"
          }
        ],
        "condition": [
          {
            "term": "영행렬",
            "src": "stem",
            "quote": "$O$는 이차 영행렬이다."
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
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "vertical",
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
      "서술형",
      "부등식",
      "절댓값"
    ],
    "content": "[서답형 2] 부등식 $2|x+1|-\\sqrt{9x^2-12x+4}<x-1$을 만족시키는 $x$의 값의 범위를 구하는 풀이 과정과 답을 쓰시오. [7점]",
    "choices": [],
    "answer": "$x<-\\dfrac{1}{4}$ 또는 $x>\\dfrac{5}{2}$",
    "solution": "$\\sqrt{9x^2-12x+4}=\\sqrt{(3x-2)^2}=|3x-2|$이므로 주어진 부등식은\n$$2|x+1|-|3x-2|<x-1$$\n절댓값 안이 $0$이 되는 $x=-1$과 $x=\\dfrac{2}{3}$를 기준으로 구간을 나눈다.\n(i) $x<-1$일 때: $-2(x+1)+(3x-2)<x-1 \\implies x-4<x-1 \\implies -4<-1$이므로 항상 성립한다. 따라서 $x<-1$.\n(ii) $-1\\le x<\\dfrac{2}{3}$일 때: $2(x+1)+(3x-2)<x-1 \\implies 5x<x-1 \\implies 4x<-1 \\implies x<-\\dfrac{1}{4}$. 따라서 $-1\\le x<-\\dfrac{1}{4}$.\n(iii) $x\\ge\\dfrac{2}{3}$일 때: $2(x+1)-(3x-2)<x-1 \\implies -x+4<x-1 \\implies 2x>5 \\implies x>\\dfrac{5}{2}$. 따라서 $x>\\dfrac{5}{2}$.\n(i), (ii), (iii)을 합치면 구하는 범위는 $x<-\\dfrac{1}{4}$ 또는 $x>\\dfrac{5}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 완전제곱식을 절댓값으로 고친 뒤 세 구간으로 나누어 푸는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 분할과 일차부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변과 계수를 재설계하여 세 구간 중 첫째·둘째 구간이 이어지고 셋째 구간이 분리되는 해집합을 구하게 했다.",
    "level": "중상",
    "primaryMethod": "$\\sqrt{(3x-2)^2}=|3x-2|$로 바꾼 뒤 $x=-1, \\frac{2}{3}$를 경계로 세 구간에서 부등식을 풀어 합친다.",
    "decisiveStep": "$x<-1$ 구간에서 $x$가 소거되며 $-4<-1$로 전 구간이 해가 됨을 정확히 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
      "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
      "why": "high1.json H1-RPM-292(DIRECT_ACTIVE): 이중 절댓값 부등식의 3구간 분할 풀이"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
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
            "term": "해",
            "src": "solution",
            "quote": "구하는 범위는 $x<-\\dfrac{1}{4}$ 또는 $x>\\dfrac{5}{2}$이다."
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "기준으로 구간을 나눈다.",
            "evidenceType": "IMPLIED",
            "justification": "x=-1과 x=2/3를 기준으로 3개 구간을 나누어 품"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "절댓값 안이 $0$이 되는 $x=-1$과 $x=\\dfrac{2}{3}$를"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $2|x+1|-\\sqrt{9x^2-12x+4}<x-1$을"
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
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-EQUATION",
    "conceptClusterKey": "H22-C-06-EQUATION",
    "category": "삼차방정식의 근과 계수의 관계",
    "tags": [
      "서술형",
      "삼차방정식",
      "근과계수의관계"
    ],
    "content": "[서답형 3] 삼차방정식 $x^3-4x^2+x+2=0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때, 삼차식 $f(x)=(x-3)^3+p(x-3)^2+q(x-3)+r$이 $f\\left(\\dfrac{\\alpha-2\\beta-2\\gamma}{\\alpha}\\right)=f\\left(\\dfrac{\\beta-2\\gamma-2\\alpha}{\\beta}\\right)=f\\left(\\dfrac{\\gamma-2\\alpha-2\\beta}{\\gamma}\\right)=0$을 만족시킨다. $p+q+r$의 값을 구하는 풀이 과정과 답을 쓰시오. (단, $p, q, r$은 상수이다.) [8점]",
    "choices": [],
    "answer": "$-388$",
    "solution": "삼차방정식 $x^3-4x^2+x+2=0$에서 근과 계수의 관계에 의하여\n$$\\alpha+\\beta+\\gamma=4, \\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=1, \\quad \\alpha\\beta\\gamma=-2$$\n이다. $\\beta+\\gamma=4-\\alpha$이므로\n$$\\frac{\\alpha-2\\beta-2\\gamma}{\\alpha}=\\frac{\\alpha-2(4-\\alpha)}{\\alpha}=3-\\frac{8}{\\alpha}$$\n같은 방법으로 $f(x)=0$의 세 근은 $3-\\dfrac{8}{\\alpha}$, $3-\\dfrac{8}{\\beta}$, $3-\\dfrac{8}{\\gamma}$이다.\n$t=x-3$이라 놓으면 $t^3+pt^2+qt+r=0$의 세 근은 $-\\dfrac{8}{\\alpha}$, $-\\dfrac{8}{\\beta}$, $-\\dfrac{8}{\\gamma}$이다.\n(i) 세 근의 합: $-8\\left(\\dfrac{1}{\\alpha}+\\dfrac{1}{\\beta}+\\dfrac{1}{\\gamma}\\right)=-8\\cdot\\dfrac{\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha}{\\alpha\\beta\\gamma}=-8\\cdot\\dfrac{1}{-2}=4=-p \\implies p=-4$\n(ii) 두 근씩 곱의 합: $64\\left(\\dfrac{1}{\\alpha\\beta}+\\dfrac{1}{\\beta\\gamma}+\\dfrac{1}{\\gamma\\alpha}\\right)=64\\cdot\\dfrac{\\alpha+\\beta+\\gamma}{\\alpha\\beta\\gamma}=64\\cdot\\dfrac{4}{-2}=-128=q$\n(iii) 세 근의 곱: $-\\dfrac{512}{\\alpha\\beta\\gamma}=-\\dfrac{512}{-2}=256=-r \\implies r=-256$\n따라서 $p+q+r=-4-128-256=-388$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 근과 계수의 관계를 이용해 치환된 삼차식의 계수를 결정하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 합 변형과 치환 방정식의 근과 계수의 관계 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식 계수와 근 변환식($3-\\frac{8}{\\alpha}$), $f(x)$의 평행이동 중심($x-3$)을 모두 새로 구성한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\beta+\\gamma=4-\\alpha$로 $f(x)=0$의 근을 $3-\\frac{8}{\\alpha}$ 꼴로 바꾼 뒤 $t=x-3$으로 치환해 근과 계수의 관계를 적용한다.",
    "decisiveStep": "$\\frac{\\alpha-2\\beta-2\\gamma}{\\alpha}=3-\\frac{8}{\\alpha}$로 정리해 $t=x-3$의 근 $-\\frac{8}{\\alpha}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-291(DIRECT_ACTIVE): 삼차방정식 세 근의 분수 변환식 계수 결정"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "삼차방정식 $x^3-4x^2+x+2=0$에서 근과 계수의 관계에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "근과 계수의 관계로 역수근의 합, 곱합, 곱을 계산함"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-4x^2+x+2=0$의 세 근을"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
