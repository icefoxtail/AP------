/* 2026학년도 매산고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "26_매산고_1학기_기말_고1_유사2";
window.examDisplayTitle = "26_매산고_1학기_기말_고1_유사2";
window.examMeta = {
  "stem": "26_매산고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/2026/26_매산고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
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
    "points": 3.8,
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
      "행렬"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}2&-1\\\\3&4\\end{pmatrix}$, $B=\\begin{pmatrix}1&3\\\\-2&1\\end{pmatrix}$에 대하여 행렬 $2A-B$를 구하면? [3.8점]",
    "choices": [
      "$\\begin{pmatrix}3&-5\\\\4&7\\end{pmatrix}$",
      "$\\begin{pmatrix}3&1\\\\8&7\\end{pmatrix}$",
      "$\\begin{pmatrix}5&-5\\\\8&7\\end{pmatrix}$",
      "$\\begin{pmatrix}3&-5\\\\8&7\\end{pmatrix}$",
      "$\\begin{pmatrix}3&-5\\\\8&9\\end{pmatrix}$"
    ],
    "answer": "④",
    "solution": "행렬의 실수배와 뺄셈을 성분별로 계산하면\n$$2A-B=\\begin{pmatrix}4&-2\\\\6&8\\end{pmatrix}-\\begin{pmatrix}1&3\\\\-2&1\\end{pmatrix}=\\begin{pmatrix}3&-5\\\\8&7\\end{pmatrix}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차 정사각행렬의 실수배와 뺄셈을 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분별 실수배와 뺄셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 덧셈 $A+B$를 실수배와 뺄셈이 결합된 $2A-B$로 발전시켰다.",
    "level": "하",
    "primaryMethod": "$A$의 각 성분을 $2$배한 뒤 $B$의 대응 성분을 빼서 $2A-B$를 구한다.",
    "decisiveStep": "$(2,1)$ 성분의 $6-(-2)=8$과 $(1,2)$ 성분의 $-2-3=-5$ 부호를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 연산",
      "l4": "덧셈·뺄셈·실수배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT",
      "why": "high1.json H1-RPM-200(DIRECT_ACTIVE): 행렬의 실수배와 뺄셈 계산"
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
            "quote": "행렬 $2A-B$를 구하면?"
          }
        ],
        "method": [
          {
            "term": "성분",
            "src": "solution",
            "quote": "행렬의 실수배와 뺄셈을 성분별로 계산하면",
            "evidenceType": "EXPLICIT",
            "justification": "대응 성분별로 실수배와 뺄셈을 수행함"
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
    "category": "순열과 조합의 계산",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "${}_6\\mathrm{P}_2-{}_7\\mathrm{C}_2+3!$의 값을 구하면? [3.8점]",
    "choices": [
      "$15$",
      "$18$",
      "$21$",
      "$24$",
      "$27$"
    ],
    "answer": "①",
    "solution": "${}_6\\mathrm{P}_2=6\\times 5=30$, ${}_7\\mathrm{C}_2=\\dfrac{7\\times 6}{2}=21$, $3!=6$이므로\n$${}_6\\mathrm{P}_2-{}_7\\mathrm{C}_2+3!=30-21+6=15$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열, 조합, 계승의 값을 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기호 정의 대입 및 사칙연산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 덧셈에 계승 $3!$과 뺄셈 부호를 결합해 혼합 계산을 수행하게 했다.",
    "level": "하",
    "primaryMethod": "${}_6\\mathrm{P}_2=30$, ${}_7\\mathrm{C}_2=21$, $3!=6$을 각각 구해 $30-21+6$을 계산한다.",
    "decisiveStep": "순열과 조합의 나눗셈 유무를 구분해 $30-21+6=15$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 순열·조합·계승 혼합 계산"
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
            "src": "stem",
            "quote": "{}_7\\mathrm{C}_2+3!"
          }
        ],
        "method": [
          {
            "term": "사칙연산",
            "src": "solution",
            "quote": "30-21+6=15",
            "evidenceType": "IMPLIED",
            "justification": "순열·조합·계승 값을 구한 뒤 뺄셈과 덧셈 수행"
          }
        ],
        "given": [
          {
            "term": "순열",
            "src": "stem",
            "quote": "{}_6\\mathrm{P}_2"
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
    "category": "경우의 수",
    "tags": [
      "객관식",
      "곱의법칙",
      "합의법칙"
    ],
    "content": "어느 동아리 회장 선거에 $2$학년 학생 $5$명과 $1$학년 학생 $3$명이 출마했다. 회장과 부회장을 각각 $1$명씩 뽑을 때, 회장과 부회장이 서로 다른 학년에서 뽑히는 경우의 수를 구하면? [3.9점]",
    "choices": [
      "$15$",
      "$20$",
      "$24$",
      "$28$",
      "$30$"
    ],
    "answer": "⑤",
    "solution": "(i) $2$학년에서 회장, $1$학년에서 부회장을 뽑는 경우: $5\\times 3=15$가지\n(ii) $1$학년에서 회장, $2$학년에서 부회장을 뽑는 경우: $3\\times 5=15$가지\n따라서 구하는 경우의 수는 $15+15=30$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 학년에서 서로 다른 학년으로 회장·부회장을 뽑는 경우의 수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우 분류와 곱의 법칙·합의 법칙만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고정된 학년 직책 배정을 '서로 다른 학년' 조건으로 바꾸어 합의 법칙을 함께 적용하게 했다.",
    "level": "하",
    "primaryMethod": "회장이 $2$학년인 경우와 $1$학년인 경우로 나누어 각각 $5\\times 3$씩 더한다.",
    "decisiveStep": "두 역할의 학년이 고정되지 않았으므로 두 경우를 모두 세어 합한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-186(DIRECT_ACTIVE): 서로 다른 학년에서 회장·부회장 선출 경우의 수"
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
            "quote": "(i) $2$학년에서 회장, $1$학년에서 부회장을 뽑는 경우:"
          }
        ],
        "method": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "따라서 구하는 경우의 수는 $15+15=30$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 배반인 경우의 수를 곱의 법칙으로 구해 더함"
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
    "category": "서로 같은 행렬",
    "tags": [
      "객관식",
      "행렬",
      "성분"
    ],
    "content": "등식 $\\begin{pmatrix}a+b&2&c-1\\\\4&a-b&5\\end{pmatrix}=\\begin{pmatrix}7&2&3\\\\4&1&d^2+1\\end{pmatrix}$을 만족시키는 상수 $a, b, c, d$에 대하여 $a+b+c+d$의 값을 구하면? (단, $d>0$) [4점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "두 행렬이 서로 같으므로 대응하는 성분을 비교하면\n$$a+b=7, \\quad a-b=1, \\quad c-1=3, \\quad d^2+1=5$$\n앞의 두 식을 더하면 $2a=8$에서 $a=4, b=3$이다.\n또 $c=4$이고, $d^2=4$에서 $d>0$이므로 $d=2$이다.\n따라서 $a+b+c+d=4+3+4+2=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2x3 두 행렬의 상등 조건으로부터 미정계수 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대응 성분 비교와 연립·이차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 일차 방정식 비교를 연립방정식($a, b$)과 양수 조건 이차방정식($d^2=4$)으로 발전시켰다.",
    "level": "하",
    "primaryMethod": "대응 성분을 비교해 $a+b=7, a-b=1$을 연립하고 $c=4$, $d=2$를 구해 더한다.",
    "decisiveStep": "$d^2=4$에서 $d>0$ 조건을 확인해 $d=2$를 선택한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 뜻",
      "l4": "같은 행렬"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_EQUALITY",
      "why": "high1.json H1-RPM-199(DIRECT_ACTIVE): 연립식·제곱식이 포함된 2x3 행렬 상등"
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
            "quote": "대응하는 성분을 비교하면"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "solution",
            "quote": "두 행렬이 서로 같으므로",
            "evidenceType": "EXPLICIT",
            "justification": "행렬 상등으로 대응 성분 방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "앞의 두 식을 더하면 $2a=8$에서 $a=4, b=3$이다."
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "조합과 곱의 법칙",
    "tags": [
      "객관식",
      "조합",
      "곱의법칙"
    ],
    "content": "어느 카페에서 서로 다른 음료 $5$가지 중 $2$가지와 서로 다른 디저트 $4$가지 중 $2$가지를 택하여 세트 메뉴를 구성할 때, 세트 메뉴를 만드는 경우의 수를 구하면? (단, 고르는 순서는 고려하지 않는다.) [4.1점]",
    "choices": [
      "$40$",
      "$50$",
      "$60$",
      "$70$",
      "$80$"
    ],
    "answer": "③",
    "solution": "음료 $5$가지 중 $2$가지를 택하는 경우의 수는 ${}_5\\mathrm{C}_2=10$가지이고,\n디저트 $4$가지 중 $2$가지를 택하는 경우의 수는 ${}_4\\mathrm{C}_2=6$가지이다.\n따라서 곱의 법칙에 의하여 구하는 경우의 수는 $10\\times 6=60$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 집단에서 각각 2개씩 조합으로 선택해 곱하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 계산과 곱의 법칙만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한쪽만 $1$개 선택하던 구조를 두 종류 모두 복수($2$개) 조합 선택 후 곱하는 구조로 발전시켰다.",
    "level": "하",
    "primaryMethod": "${}_5\\mathrm{C}_2=10$과 ${}_4\\mathrm{C}_2=6$을 각각 구한 뒤 곱의 법칙으로 $60$을 얻는다.",
    "decisiveStep": "두 종류 모두 순서를 고려하지 않고 $2$개씩 고르므로 조합의 곱으로 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 두 집합에서 각각 조합 선택 후 곱셈"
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
            "quote": "음료 $5$가지 중 $2$가지를 택하는 경우의 수는 ${}_5\\mathrm{C}_2=10$가지이고"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 곱의 법칙에 의하여 구하는 경우의 수는 $10\\times 6=60$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "두 조합 경우의 수를 곱의 법칙으로 결합함"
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
    "points": 4.2,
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
    "content": "연립부등식 $\\begin{cases}3x-4\\ge x-10\\\\2x+5<11\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합을 구하면? [4.2점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 부등식을 풀면 $2x\\ge -6$에서 $x\\ge -3$이다.\n두 번째 부등식을 풀면 $2x<6$에서 $x<3$이다.\n따라서 연립부등식의 해는 $-3\\le x<3$이므로 이를 만족시키는 정수 $x$는 $-3, -2, -1, 0, 1, 2$이다.\n구하는 합은 $(-3)+(-2)+(-1)+0+1+2=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식의 정수해를 모두 구해 합산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 풀이와 정수 나열 합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수해의 개수를 묻던 문항을 음수·양수 경계 포함 여부에 따른 정수해의 합 계산으로 전환했다.",
    "level": "하",
    "primaryMethod": "$-3\\le x<3$을 구한 뒤 음수와 양수가 대칭 소거됨을 이용해 합 $-3$을 구한다.",
    "decisiveStep": "왼쪽 경계 $-3$은 포함되고 오른쪽 경계 $3$은 제외됨을 정확히 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-179(DIRECT_ACTIVE): 연립부등식 정수해 합 계산"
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
            "quote": "모든 정수 $x$의 값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases}3x-4\\ge x-10\\\\2x+5<11\\end{cases}$을 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "두 일차부등식을 풀어 공통범위 내 정수를 합산함"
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
    "points": 4.2,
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
    "category": "교대 순열",
    "tags": [
      "객관식",
      "순열",
      "곱의법칙"
    ],
    "content": "남학생 $4$명과 여학생 $3$명을 일렬로 세울 때, 남학생과 여학생이 번갈아 서도록 세우는 경우의 수를 구하면? [4.2점]",
    "choices": [
      "$72$",
      "$96$",
      "$144$",
      "$288$",
      "$576$"
    ],
    "answer": "③",
    "solution": "남학생 $4$명과 여학생 $3$명이 번갈아 서려면 맨 앞과 맨 뒤에는 반드시 남학생이 서야 하므로 `남-여-남-여-남-여-남`의 순서로만 설 수 있다.\n남학생 $4$명을 세우는 경우의 수는 $4!=24$가지이고,\n여학생 $3$명을 세우는 경우의 수는 $3!=6$가지이다.\n따라서 구하는 경우의 수는 $24\\times 6=144$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인원수가 1명 차이 나는 두 집단의 교대 순열 경우의 수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "배치 형태 확정과 순열 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 인원수($3, 3$) 교대 순열을 $1$명 차이($4, 3$) 교대 순열로 바꾸어 $\\times 2$ 중복 오개념을 점검하게 했다.",
    "level": "중하",
    "primaryMethod": "두 집단의 인원수가 $4$명과 $3$명으로 다르므로 `남-여-남-여-남-여-남`의 $1$가지 배열만 가능함을 파악해 $4!\\times 3!$을 계산한다.",
    "decisiveStep": "인원수가 같을 때처럼 $2$를 곱하지 않고 $4!\\times 3!$만 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): 4명과 3명의 교대 배열 순열"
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
            "quote": "남학생 $4$명을 세우는 경우의 수는 $4!=24$가지이고"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 구하는 경우의 수는 $24\\times 6=144$이다.",
            "evidenceType": "IMPLIED",
            "justification": "남학생 4!과 여학생 3!을 곱함"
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
    "category": "연립부등식의 활용",
    "tags": [
      "객관식",
      "연립부등식",
      "자연수"
    ],
    "content": "민수는 초콜릿 한 상자를 먹으려고 한다. 하루에 $7$개씩 $x$일 동안 먹으면 $10$개가 남고, 하루에 $9$개씩 먹으면 $(x-4)$일째 되는 날에 모두 먹게 된다고 할 때, 자연수 $x$의 최댓값과 최솟값의 합을 구하면? [4.3점]",
    "choices": [
      "$50$",
      "$52$",
      "$54$",
      "$56$",
      "$58$"
    ],
    "answer": "①",
    "solution": "초콜릿의 총 개수는 $7x+10$개이다.\n하루에 $9$개씩 $(x-4)$일째 되는 날에 모두 먹으려면, $(x-5)$일 동안 $9(x-5)$개를 먹은 뒤 마지막 날에 $1$개 이상 $9$개 이하를 먹어야 하므로\n$$9(x-5)+1\\le 7x+10\\le 9(x-5)+9$$\n$$9x-44\\le 7x+10\\le 9x-36$$\n왼쪽 부등식에서 $2x\\le 54 \\implies x\\le 27$,\n오른쪽 부등식에서 $46\\le 2x \\implies x\\ge 23$이다.\n따라서 $23\\le x\\le 27$이므로 $x$의 최댓값은 $27$, 최솟값은 $23$이고 그 합은 $27+23=50$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "과부족 문장제를 연립일차부등식으로 세워 x의 최대·최소 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "마지막 날 소비량 범위 설정과 연립부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소재와 소비량($7$개/$9$개, $x-4$일)을 재설계해 새로운 연립부등식 구간 $23\\le x\\le 27$을 풀게 했다.",
    "level": "중",
    "primaryMethod": "$(x-4)$일째 다 먹기 위한 조건을 $9(x-5)+1\\le 7x+10\\le 9(x-5)+9$로 세워 $x$의 범위를 구한다.",
    "decisiveStep": "마지막 날에 $1$개 이상 $9$개 이하를 먹는다는 점을 부등식 양 끝으로 정확히 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-178(DIRECT_ACTIVE): 소비 일수 과부족 연립부등식 활용"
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
            "src": "stem",
            "quote": "자연수 $x$의 최댓값과 최솟값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "9(x-5)+1\\le 7x+10\\le 9(x-5)+9",
            "evidenceType": "IMPLIED",
            "justification": "마지막 날 남은 개수 1~9개 조건으로 연립부등식을 세움"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "$x$의 최댓값은 $27$"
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
    "points": 4.4,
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
    "category": "제한된 범위의 이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "이차함수",
      "최댓값"
    ],
    "content": "$-1\\le x\\le 4$에서 이차부등식 $x^2-3x+4\\le -x^2+x+k$가 항상 성립할 때, 실수 $k$의 최솟값을 구하면? [4.4점]",
    "choices": [
      "$16$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "②",
    "solution": "주어진 부등식을 정리하면 $-1\\le x\\le 4$에서\n$$2x^2-4x+4\\le k$$\n$f(x)=2x^2-4x+4=2(x-1)^2+2$라 하면 $-1\\le x\\le 4$에서 $f(x)$는 대칭축 $x=1$에서 가장 먼 $x=4$일 때 최댓값\n$$f(4)=2(4-1)^2+2=20$$\n을 갖는다. 따라서 $k\\ge 20$이어야 하므로 실수 $k$의 최솟값은 $20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간에서 이차부등식이 항상 성립할 k의 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이항 후 이차함수의 구간 최댓값 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식 계수와 구간을 재설계해 대칭축에서 가장 먼 경계 $x=4$에서의 최댓값으로 $k$를 결정하게 했다.",
    "level": "중",
    "primaryMethod": "$k\\ge 2x^2-4x+4$로 분리한 뒤 구간 $[-1, 4]$에서 우변 이차함수의 최댓값 $f(4)=20$을 구한다.",
    "decisiveStep": "부등호 방향에 맞추어 최솟값이 아닌 구간 내 최댓값을 찾아야 함에 유의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-170(DIRECT_ACTIVE): 제한 구간 절대 이차부등식의 k 최솟값"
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "실수 $k$의 최솟값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "f(x)=2x^2-4x+4=2(x-1)^2+2",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 구간 내 최댓값을 구함"
          }
        ],
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2-3x+4\\le -x^2+x+k$가"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "일 때 최댓값"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-CORE",
    "conceptClusterKey": "H22-C-09-CORE",
    "category": "행렬의 거듭제곱과 합",
    "tags": [
      "객관식",
      "행렬",
      "거듭제곱"
    ],
    "content": "이차 정사각행렬 $X=\\begin{pmatrix}-1&x\\\\0&1\\end{pmatrix}$에 대하여 $X+X^2+\\cdots+X^{30}$의 모든 성분의 합이 $75$일 때, 실수 $x$의 값을 구하면? [4.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$X^2=\\begin{pmatrix}-1&x\\\\0&1\\end{pmatrix}\\begin{pmatrix}-1&x\\\\0&1\\end{pmatrix}=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}=E$이므로 $X^{2k-1}=X$, $X^{2k}=E$이다.\n따라서\n$$X+X^2+\\cdots+X^{30}=15(X+E)=15\\begin{pmatrix}0&x\\\\0&2\\end{pmatrix}=\\begin{pmatrix}0&15x\\\\0&30\\end{pmatrix}$$\n모든 성분의 합이 $75$이므로 $15x+30=75$, 즉 $15x=45$에서 $x=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주기 2인 행렬 거듭제곱 30항의 합에서 성분 조건으로 x를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "X^2=E 확인과 짝수·홀수 항 묶기만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항 수($30$항)와 성분 합($75$)을 재구성하고 행렬 부호 배치를 바꾸어 새로운 미지수 $x$를 구하게 했다.",
    "level": "중",
    "primaryMethod": "$X^2=E$임을 확인해 $30$항의 합을 $15(X+E)$로 묶은 뒤 성분 합이 $75$임을 이용한다.",
    "decisiveStep": "두 개씩 묶은 $X+E=\\begin{pmatrix}0&x\\\\0&2\\end{pmatrix}$가 $15$번 더해짐을 이용한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "곱셈의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_POWER_IDENTITY",
      "templateKey": "TPL_H1_MATRIX_POWER_PERIOD",
      "why": "high1.json H1-RPM-288(DIRECT_ACTIVE): X^2=E인 행렬의 30항 합 성분 조건"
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
            "term": "성분",
            "src": "stem",
            "quote": "모든 성분의 합이 $75$일 때"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "이므로 $X^{2k-1}=X$, $X^{2k}=E$이다.",
            "evidenceType": "IMPLIED",
            "justification": "X^2=E 주기를 이용해 30개 항을 15(X+E)로 합산함"
          }
        ],
        "given": [
          {
            "term": "정사각행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $X=\\begin{pmatrix}-1&x\\\\0&1\\end{pmatrix}$에 대하여"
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
    "category": "조합과 배수 조건",
    "tags": [
      "객관식",
      "조합",
      "경우분류"
    ],
    "content": "$1$부터 $30$까지의 자연수 중 서로 다른 두 수를 동시에 뽑았을 때, 두 수의 곱이 $6$의 배수가 되는 경우의 수를 구하면? [4.6점]",
    "choices": [
      "$175$",
      "$185$",
      "$195$",
      "$205$",
      "$215$"
    ],
    "answer": "②",
    "solution": "$1$부터 $30$까지의 자연수 중에서\n- $6$의 배수는 $5$개,\n- $2$의 배수이면서 $6$의 배수가 아닌 수는 $15-5=10$개,\n- $3$의 배수이면서 $6$의 배수가 아닌 수는 $10-5=5$개,\n- 나머지($2$의 배수도 $3$의 배수도 아닌 수)는 $30-(5+10+5)=10$개이다.\n곱이 $6$의 배수가 되는 경우는 다음과 같다.\n(i) $6$의 배수를 적어도 하나 뽑는 경우: ${}_5\\mathrm{C}_2+5\\times 25=10+125=135$가지\n(ii) $6$의 배수 없이 ($2$의 배수) $\\times$ ($3$의 배수)로 뽑는 경우: $10\\times 5=50$가지\n따라서 구하는 경우의 수는 $135+50=185$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "1부터 30까지 중 두 수의 곱이 6의 배수가 되는 조합의 수를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "6의 배수 여부에 따른 집합 분류와 조합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "범위를 $1\\sim 30$으로 바꾸어 $6$의 배수, $2$의 배수, $3$의 배수 개수를 새로 분류·계산하게 했다.",
    "level": "중상",
    "primaryMethod": "$1\\sim 30$을 $6$의 배수($5$개), $2$의 배수 전용($10$개), $3$의 배수 전용($5$개), 나머지($10$개)로 나누어 조합으로 센다.",
    "decisiveStep": "$6$의 배수를 뽑는 경우와 $2$의 배수 전용·$3$의 배수 전용에서 하나씩 뽑는 경우를 중복 없이 더한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 곱이 6의 배수인 두 수 조합 카운팅"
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
            "quote": "$1$부터 $30$까지의 자연수 중"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_5\\mathrm{C}_2+5\\times 25=10+125=135",
            "evidenceType": "IMPLIED",
            "justification": "집합 분할 후 조합으로 경우의 수를 계산함"
          }
        ],
        "given": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "곱이 $6$의 배수가 되는 경우는 다음과 같다."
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
    "points": 4.7,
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
    "content": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 하고, $\\overline{\\omega}$는 $\\omega$의 켤레복소수라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.7점]\n<보기>\nㄱ. $\\omega^{10}-\\omega^{11}+\\omega^{12}=0$\nㄴ. $\\omega+\\overline{\\omega}=-1$\nㄷ. $2\\omega$는 이차방정식 $x^2-2x+4=0$의 한 근이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 한 허근이 $\\omega$이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$이다.\nㄱ. $\\omega^{10}=(\\omega^3)^3\\omega=-\\omega$, $\\omega^{11}=(\\omega^3)^3\\omega^2=-\\omega^2$, $\\omega^{12}=(\\omega^3)^4=1$이므로\n$$\\omega^{10}-\\omega^{11}+\\omega^{12}=-\\omega-(-\\omega^2)+1=\\omega^2-\\omega+1=0$$ (참)\nㄴ. $\\omega$와 $\\overline{\\omega}$는 $x^2-x+1=0$의 두 근이므로 근과 계수의 관계에 의하여 $\\omega+\\overline{\\omega}=1\\ne -1$이다. (거짓)\nㄷ. $x=2\\omega$를 대입하면 $(2\\omega)^2-2(2\\omega)+4=4(\\omega^2-\\omega+1)=0$이므로 $2\\omega$는 $x^2-2x+4=0$의 한 근이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3+1=0의 허근 w 성질을 <보기>의 ㄱ, ㄴ, ㄷ 명제로 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "w^3=-1과 w^2-w+1=0 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 $x^3=1$에서 $x^3+1=0$으로 바꾸고 세 명제를 모두 재구성했다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=-1$, $\\omega^2-\\omega+1=0$을 이용해 거듭제곱 차수 낮추기, 근과 계수의 관계, $2\\omega$ 대입을 판별한다.",
    "decisiveStep": "부호가 $\\omega^3=-1$과 $\\omega^2-\\omega+1=0$임을 정확히 적용해 ㄴ의 $\\omega+\\overline{\\omega}=1$을 가려낸다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "삼차방정식의 허근",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
      "why": "high1.json H1-RPM-301(DIRECT_ACTIVE): x^3+1=0 허근 w의 성질 <보기> 판별"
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
            "quote": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 하고"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\omega+\\overline{\\omega}=1\\ne -1$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "이차식 x^2-x+1=0의 두 근이 w, bar(w)임을 이용함"
          }
        ],
        "given": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{\\omega}$는 $\\omega$의 켤레복소수라 할 때"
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
    "points": 4.8,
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
    "category": "절댓값 부등식과 정수해 개수",
    "tags": [
      "객관식",
      "부등식",
      "절댓값",
      "정수"
    ],
    "content": "부등식 $|x+2|+|x-2|\\le 2a$를 만족시키는 정수 $x$의 개수가 $7$개가 되도록 하는 실수 $a$의 값의 범위를 구하면? (단, $a>2$) [4.8점]",
    "choices": [
      "$2\\le a\\lt 3$",
      "$3\\le a\\lt 4$",
      "$3\\lt a\\le 4$",
      "$3\\le a\\le 4$",
      "$4\\le a\\lt 5$"
    ],
    "answer": "②",
    "solution": "$-2\\le x\\le 2$일 때 $|x+2|+|x-2|=(x+2)-(x-2)=4<2a$이므로 항상 성립한다.\n$x>2$일 때 $2x\\le 2a \\implies x\\le a$이고,\n$x<-2$일 때 $-2x\\le 2a \\implies x\\ge -a$이다.\n따라서 부등식의 해는 $-a\\le x\\le a$이다.\n이를 만족시키는 정수 $x$가 $7$개이려면 $-3, -2, -1, 0, 1, 2, 3$이어야 하므로\n$$3\\le a<4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 부등식의 해 구간에 정수가 7개 포함될 실수 a의 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭 구간 -a<=x<=a 도출과 경계 등호 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 중심을 $0$ 대칭($\\pm 2$)으로, 목표 정수해 개수를 $7$개로 바꾸어 양 끝 경계 $3\\le a<4$를 판정하게 했다.",
    "level": "중상",
    "primaryMethod": "해가 $-a\\le x\\le a$임을 구한 뒤 정수해가 $-3, -2, -1, 0, 1, 2, 3$의 $7$개가 되는 $a$의 범위 $3\\le a<4$를 구한다.",
    "decisiveStep": "$a=3$일 때는 $-3, 3$이 포함되어 $7$개가 되지만 $a=4$일 때는 $-4, 4$까지 포함되어 $9$개가 됨을 구분한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
      "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
      "why": "high1.json H1-RPM-292(DIRECT_ACTIVE): 절댓값 부등식 정수해 7개 조건의 매개변수 범위"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_EXACT_INT_COUNT",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수가 $7$개가 되도록 하는"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "부등식 $|x+2|+|x-2|\\le 2a$를 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 구간 분할로 해 -a<=x<=a를 구함"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "solution",
            "quote": "따라서 부등식의 해는 $-a\\le x\\le a$이다."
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "구간별 정의 부등식과 정수해",
    "tags": [
      "객관식",
      "이차부등식",
      "절댓값",
      "정수"
    ],
    "content": "함수 $f(x)=x^2-x-2$에 대하여 부등식 $\\dfrac{|f(x)|+f(x)}{2}\\le a(x+1)$을 만족시키는 정수 $x$의 개수가 $5$개가 되도록 하는 양수 $a$의 값의 범위를 $p\\le a<q$라 할 때, $p+q$의 값을 구하면? [4.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$f(x)=(x+1)(x-2)$이고 $\\dfrac{|f(x)|+f(x)}{2}$는 $f(x)\\ge 0$일 때 $f(x)$, $f(x)<0$일 때 $0$이다.\n(i) $x<-1$일 때: 좌변은 $0$ 이상이고 우변 $a(x+1)<0$이므로 해가 없다.\n(ii) $-1\\le x\\le 2$일 때: $f(x)\\le 0$이므로 좌변은 $0$이고 우변 $a(x+1)\\ge 0$이므로 이 구간 전체가 해이다. (정수 $-1, 0, 1, 2$의 $4$개 포함)\n(iii) $x>2$일 때: $f(x)>0$이므로 $(x+1)(x-2)\\le a(x+1)$에서 $x+1>0$으로 나누면 $x-2\\le a$, 즉 $2<x\\le a+2$이다.\n전체 정수해가 $5$개이려면 $2<x\\le a+2$에 정수 $3$만 포함되어야 하므로\n$$3\\le a+2<4 \\implies 1\\le a<2$$\n따라서 $p=1$, $q=2$이고 $p+q=1+2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "(|f(x)|+f(x))/2 식의 구간별 의미를 해석해 정수해 5개 조건을 푸는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(x) 부호 구간 분할과 일차부등식 경계 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(x)=x^2-x-2$와 목표 정수해 $5$개로 재설계하여 $x+1$ 약분 및 경계 부등식을 새롭게 풀게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$\\frac{|f(x)|+f(x)}{2}$를 $f(x)$의 부호에 따라 나누어 $[-1, 2]$의 정수 $4$개 외에 $x=3$ 하나만 추가될 조건 $3\\le a+2<4$를 세운다.",
    "decisiveStep": "$x>2$일 때 $(x+1)$로 약분해 $x\\le a+2$를 얻고 정수 $3$만 포함될 범위 $1\\le a<2$를 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 구간별 절댓값-이차함수 부등식의 정수해 5개 조건"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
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
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수가 $5$개가 되도록 하는"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $x<-1$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "f(x)와 x+1의 부호에 따라 세 구간으로 나누어 해석함"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $\\dfrac{|f(x)|+f(x)}{2}\\le a(x+1)$을"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "$\\dfrac{|f(x)|+f(x)}{2}\\le a(x+1)$"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-CORE",
    "conceptClusterKey": "H22-C-09-CORE",
    "category": "대각행렬의 거듭제곱",
    "tags": [
      "객관식",
      "행렬",
      "거듭제곱",
      "복소수"
    ],
    "content": "이차 정사각행렬 $A=\\begin{pmatrix}a&0\\\\0&b\\end{pmatrix}$ ($a\\ne b$)가 다음 조건을 만족시킬 때, $a^2+b^2$의 값을 구하면? (단, $i=\\sqrt{-1}$) [4.9점]\n(가) 모든 자연수 $n$에 대하여 $A^n+A^{n+1}+A^{n+2}+A^{n+3}=O$\n(나) $A-A^2+A^3-A^4+\\cdots-A^{50}+A^{51}=E$",
    "choices": [
      "$-6$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$0$"
    ],
    "answer": "④",
    "solution": "대각행렬의 거듭제곱은 $A^k=\\begin{pmatrix}a^k&0\\\\0&b^k\\end{pmatrix}$이므로 대각성분 $z\\in\\{a, b\\}$는 (가)에서 $z+z^2+z^3+z^4=z(z+1)(z^2+1)=0$을 만족한다. 따라서 후보 값은 $0, -1, i, -i$이다.\n한편 (나)에서 $S(z)=z-z^2+z^3-z^4+\\cdots-z^{50}+z^{51}=1$이어야 한다.\n- $z=0$이면 $S(0)=0\\ne 1$\n- $z=-1$이면 $S(-1)=-1-1-1-\\cdots-1=-51\\ne 1$\n- $z=i$이면 $i-i^2+i^3-i^4=i+1-i-1=0$이 $12$번 반복되고 $i^{49}-i^{50}+i^{51}=i+1-i=1$이므로 $S(i)=1$이다.\n- $z=-i$이면 $-i-(-i)^2+(-i)^3-(-i)^4=-i+1+i-1=0$이 $12$번 반복되고 $(-i)^{49}-(-i)^{50}+(-i)^{51}=-i+1+i=1$이므로 $S(-i)=1$이다.\n$a\\ne b$이므로 $\\{a, b\\}=\\{i, -i\\}$이고, 따라서 $a^2+b^2=i^2+(-i)^2=-1+(-1)=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대각행렬의 거듭제곱 조건과 복소수 주기성을 결합해 a^2+b^2을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분별 방정식 후보 도출과 4개씩 묶어 합산하는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항 수를 $51$항으로 바꾸고 구하는 목표를 $a+b$에서 $a^2+b^2=-2$로 전환했다.",
    "level": "중상",
    "primaryMethod": "$z(z+1)(z^2+1)=0$의 후보 $0, -1, i, -i$ 중 $51$항 교대합이 $1$인 것이 $i, -i$뿐임을 확인해 $a^2+b^2=-2$를 구한다.",
    "decisiveStep": "$4$개 항씩 묶인 $z-z^2+z^3-z^4=0$($z=\\pm i$)을 이용해 $48$항을 소거한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "곱셈의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_POWER_IDENTITY",
      "templateKey": "TPL_H1_MATRIX_POWER_PERIOD",
      "why": "high1.json H1-RPM-288(DIRECT_ACTIVE): 대각행렬 거듭제곱 합 조건과 복소수 제곱합"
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
            "term": "거듭제곱",
            "src": "solution",
            "quote": "대각행렬의 거듭제곱은 $A^k=\\begin{pmatrix}a^k&0\\\\0&b^k\\end{pmatrix}$이므로"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $A=\\begin{pmatrix}a&0\\\\0&b\\end{pmatrix}$ ($a\\ne b$)가",
            "evidenceType": "IMPLIED",
            "justification": "대각행렬의 거듭제곱 성질로 성분별 복소수 조건을 품"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "condition": [
          {
            "term": "영행렬",
            "src": "stem",
            "quote": "$A^n+A^{n+1}+A^{n+2}+A^{n+3}=O$"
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
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 곱셈과 성분",
    "tags": [
      "단답형",
      "행렬",
      "성분"
    ],
    "content": "<단답형 1> 두 이차 정사각행렬 $A=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}$, $B=\\begin{pmatrix}1&x\\\\2&y\\end{pmatrix}$에 대하여 $AB=\\begin{pmatrix}4&10\\\\7&15\\end{pmatrix}$일 때, $x+y$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$7$",
    "solution": "$AB=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\begin{pmatrix}1&x\\\\2&y\\end{pmatrix}=\\begin{pmatrix}4&2x+y\\\\7&x+3y\\end{pmatrix}=\\begin{pmatrix}4&10\\\\7&15\\end{pmatrix}$\n따라서 $2x+y=10$, $x+3y=15$이다.\n두 번째 식을 $2$배하여 첫 번째 식을 빼면 $5y=20$에서 $y=4$이고, $x=15-3(4)=3$이다.\n그러므로 $x+y=3+4=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 곱셈 결과와 미지수 x, y를 연립하여 구하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 곱셈과 연립일차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 미지수 $x$에서 두 미지수 $x, y$의 연립방정식으로 발전시킨 단답형 문항이다.",
    "level": "중하",
    "primaryMethod": "$AB$의 $2$열 성분 $(2x+y, x+3y)$를 각각 $10, 15$와 같다고 두고 연립해 $x+y$를 구한다.",
    "decisiveStep": "두 행렬의 곱에서 $2$열만 미지수를 포함하므로 $2x+y=10, x+3y=15$를 연립한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬의 곱셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
      "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT",
      "why": "high1.json H1-RPM-201(DIRECT_ACTIVE): 행렬 곱 AB=C에서 미지수 x, y 연립 결정"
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
            "quote": "따라서 $2x+y=10$, $x+3y=15$이다."
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "두 이차 정사각행렬 $A=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}$, $B=\\begin{pmatrix}1&x\\\\2&y\\end{pmatrix}$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "행렬의 곱셈 후 2열 성분을 비교하여 연립방정식을 품"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "두 번째 식을 $2$배하여 첫 번째 식을 빼면"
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
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "삼차방정식의 근의 조건",
    "tags": [
      "단답형",
      "삼차방정식",
      "인수분해",
      "판별식"
    ],
    "content": "<단답형 2> 삼차방정식 $kx^3+(k-1)x^2+(-k-1)x-k+2=0$이 서로 다른 세 실근을 갖도록 하는 모든 실수 $k$의 값의 범위를 구하시오. [5점]",
    "choices": [],
    "answer": "$k>-\\dfrac{1}{4}$ ($k\\ne 0, \\dfrac{3}{4}$)",
    "solution": "$x=1$을 대입하면 $k+(k-1)+(-k-1)-k+2=0$이므로 좌변을 인수분해하면\n$$(x-1)\\{kx^2+(2k-1)x+k-2\\}=0$$\n서로 다른 세 실근을 가지려면 다음 세 조건을 모두 만족해야 한다.\n(i) 삼차방정식이므로 $k\\ne 0$\n(ii) 이차방정식 $kx^2+(2k-1)x+k-2=0$이 서로 다른 두 실근을 가져야 하므로\n$$D=(2k-1)^2-4k(k-2)=4k+1>0 \\implies k>-\\frac{1}{4}$$\n(iii) $x=1$이 이차방정식의 근이 아니어야 하므로\n$$k+(2k-1)+(k-2)=4k-3\\ne 0 \\implies k\\ne\\frac{3}{4}$$\n따라서 구하는 범위는 $k>-\\dfrac{1}{4}$ ($k\\ne 0, \\dfrac{3}{4}$)이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식이 서로 다른 세 실근을 가질 조건을 판별하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 인수분해, 최고차항 조건, 판별식, 중근 배제만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 새로 설계해 판별식 부등호 방향이 반대($k>-\\frac{1}{4}$)이고 제외점 $k\\ne 0, \\frac{3}{4}$이 나오도록 구성했다.",
    "level": "중상",
    "primaryMethod": "$(x-1)\\{kx^2+(2k-1)x+k-2\\}=0$으로 인수분해한 뒤 $k\\ne 0$, $D>0$, $x=1$ 대입 $\\ne 0$을 모두 확인한다.",
    "decisiveStep": "삼차방정식 조건 $k\\ne 0$과 $x=1$ 중복근 배제 조건 $k\\ne\\frac{3}{4}$을 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "high1.json H1-RPM-172(DIRECT_ACTIVE): 미정계수 포함 삼차방정식의 서로 다른 세 실근 조건"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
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
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 세 실근을 갖도록 하는"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "좌변을 인수분해하면",
            "evidenceType": "EXPLICIT",
            "justification": "x=1 인수정리로 이차 인수를 분리한 뒤 판별식과 중복근 배제를 적용함"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $kx^3+(k-1)x^2+(-k-1)x-k+2=0$이"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "D=(2k-1)^2-4k(k-2)=4k+1>0"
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
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "격자 배치 순열",
    "tags": [
      "단답형",
      "순열",
      "경우분류"
    ],
    "content": "<단답형 3> 그림과 같이 가로 $4$줄, 세로 $2$줄의 $2\\times 4$ 직사각형 모양으로 배치된 $8$개의 교실 책상에 $1$번부터 $8$번까지의 번호를 가진 학생 $8$명을 다음 조건을 만족시키도록 배치하는 경우의 수를 구하시오. [6점]\n(가) 짝수 번호의 학생끼리는 가로 또는 세로로 이웃한 자리에 앉을 수 없다.\n(나) 홀수 번호의 학생끼리도 가로 또는 세로로 이웃한 자리에 앉을 수 없다.\n(다) 빈자리는 없고 한 자리에 한 명씩 앉는다.",
    "choices": [],
    "answer": "$1152$",
    "solution": "$2\\times 4$ 격자의 $8$개 자리를 체스판처럼 흑백으로 번갈아 칠하면 검은 칸 $4$개, 흰 칸 $4$개가 되며, 가로 또는 세로로 이웃한 두 칸은 항상 서로 다른 색이다.\n짝수 번호 학생 $4$명($2, 4, 6, 8$)과 홀수 번호 학생 $4$명($1, 3, 5, 7$)이 각각 같은 종류끼리 이웃하지 않으려면 짝수 학생 $4$명이 모두 같은 색의 $4$칸에 앉고, 홀수 학생 $4$명이 다른 색의 $4$칸에 앉아야 한다.\n(i) 짝수 학생이 앉을 색을 고르는 경우의 수: $2$가지 (검은 칸 또는 흰 칸)\n(ii) 짝수 학생 $4$명을 배치하는 경우의 수: $4!=24$가지\n(iii) 홀수 학생 $4$명을 배치하는 경우의 수: $4!=24$가지\n따라서 구하는 경우의 수는 $2\\times 24\\times 24=1152$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "2x4 교실 책상 격자 배치도는 표준 함수 그래프가 아니므로 구체적 작도 명세로 관리함",
      "constructionSpec": {
        "type": "rect_grid_desks",
        "rows": 2,
        "cols": 4,
        "stroke": "#111111",
        "fill": "none",
        "notes": "2행 4열의 합동 직사각형(또는 정사각형) 책상 8개를 빈틈없이 격자로 그린다."
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "체스판 이분 그래프 착색 논리와 순열 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3\\times 3$ 격자 조건을 $2\\times 4$ 격자의 짝수·홀수 상호 비이웃 조건으로 바꾸어 이분 착색 구조를 파악하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$2\\times 4$ 격자를 흑백 $4$칸씩으로 이분할한 뒤 짝수·홀수 학생이 각각 한 색을 차지하는 $2\\times 4!\\times 4!$를 계산한다.",
    "decisiveStep": "가로·세로 이웃이 이분할 색을 바꾼다는 성질로 $2$가지 색 배정만 가능함을 파악한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): 2x4 격자 짝수·홀수 비이웃 자리 배치"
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
            "quote": "짝수 학생 $4$명을 배치하는 경우의 수: $4!=24$가지"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 구하는 경우의 수는 $2\\times 24\\times 24=1152$이다.",
            "evidenceType": "IMPLIED",
            "justification": "색 선택 2가지와 짝수·홀수 배치 4!, 4!을 곱함"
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
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "이차함수 그래프와 이차부등식",
    "tags": [
      "서술형",
      "이차함수",
      "이차부등식"
    ],
    "content": "<서술형 1> 아래로 볼록한 이차함수 $y=f(x)$의 그래프가 그림과 같이 $x$축과 두 점 $(-2, 0)$, $(4, 0)$에서 만날 때, 부등식 $f\\left(\\dfrac{x+a}{2}\\right)<0$의 해가 $-5<x<7$이 되도록 하는 상수 $a$의 값을 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$1$",
    "solution": "이차함수 $y=f(x)$의 그래프는 아래로 볼록하고 $x$축과 $(-2, 0)$, $(4, 0)$에서 만나므로 $f(t)<0$인 범위는\n$$-2<t<4$$\n이다. 여기에 $t=\\dfrac{x+a}{2}$를 대입하면\n$$-2<\\frac{x+a}{2}<4 \\implies -4<x+a<8 \\implies -4-a<x<8-a$$\n이 범위가 주어진 해 $-5<x<7$과 같으므로\n$$-4-a=-5, \\quad 8-a=7$$\n따라서 구하는 상수 $a$의 값은 $1$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "x절편 (-2, 0), (4, 0)이 표시된 아래로 볼록한 이차함수 개형 그래프는 축척 없는 개형 작도 명세로 관리함",
      "constructionSpec": {
        "type": "quadratic_sketch",
        "opens": "up",
        "xIntercepts": [
          -2,
          4
        ],
        "xAxisLabel": "x",
        "yAxis": true,
        "labels": [
          "(-2, 0) -> -2",
          "(4, 0) -> 4",
          "y=f(x)"
        ],
        "notes": "아래로 볼록한 포물선이 x축과 -2, 4에서 만나는 개형을 그린다."
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "그래프에서 읽은 부등식 해 범위를 합성 부등식에 대입해 푸는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록 $f>0$ 조건을 아래로 볼록 $f<0$과 분모 $2$ 치환식으로 바꾸어 방향성과 계수를 새로 계산하게 했다.",
    "level": "중",
    "primaryMethod": "아래로 볼록한 그래프에서 $f(t)<0$의 해가 $-2<t<4$임을 읽고 $t=\\frac{x+a}{2}$를 대입해 양 끝값을 비교한다.",
    "decisiveStep": "포물선이 아래로 볼록하므로 $f(t)<0$이 두 절편 사이의 구간 $-2<t<4$임을 정확히 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 그래프 해독과 치환 이차부등식 상수 결정"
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
            "term": "해",
            "src": "stem",
            "quote": "해가 $-5<x<7$이 되도록 하는"
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "solution",
            "quote": "$f(t)<0$인 범위는\n$$-2<t<4$$",
            "evidenceType": "IMPLIED",
            "justification": "그래프의 x축 아래 구간으로 부등식 해를 구해 치환식에 대입함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "아래로 볼록한 이차함수 $y=f(x)$의 그래프가"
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
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "연립이차부등식과 절대부등식",
    "tags": [
      "서술형",
      "이차부등식",
      "연립부등식",
      "실수"
    ],
    "content": "<서술형 2> 양의 실수 $a, b, c$에 대하여 연립부등식 $\\begin{cases}ax^2-bx+c\\le 0\\\\cx^2-bx+a\\le 0\\end{cases}$의 해가 존재하기 위한 $a, b, c$ 사이의 관계식을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$b\\ge a+c$",
    "solution": "먼저 연립부등식의 해 $x$가 존재한다고 하자. $a, b, c>0$이므로 $x\\le 0$이면 $ax^2-bx+c>0$이 되어 해가 될 수 없다. 따라서 공통해는 반드시 $x>0$이다.\n두 부등식을 변끼리 더하면\n$$(a+c)x^2-2bx+(a+c)\\le 0 \\implies (a+c)(x^2+1)\\le 2bx$$\n한편 모든 실수 $x$에 대하여 $(x-1)^2\\ge 0$, 즉 $x^2+1\\ge 2x$이고 $a+c>0$이므로\n$$2(a+c)x\\le (a+c)(x^2+1)\\le 2bx$$\n$x>0$이므로 양변을 $2x$로 나누면 $a+c\\le b$, 즉 $b\\ge a+c$가 필요하다.\n반대로 $b\\ge a+c$이면 $x=1$을 두 부등식에 대입할 때 $a-b+c\\le 0$과 $c-b+a\\le 0$이 모두 성립하므로 $x=1$이 공통해가 된다.\n따라서 구하는 필요충분조건은 $b\\ge a+c$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차부등식의 공통해 존재 필요충분조건을 절대부등식으로 증명하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x>0 판정, 두 식의 합, x^2+1>=2x 적용, x=1 충분성 확인만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호를 등호 포함($\\le 0$)으로 바꾸어 경계 $b=a+c$의 $x=1$ 충분성 검증까지 완결하게 한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x>0$임을 보인 뒤 두 부등식의 합에 $x^2+1\\ge 2x$를 적용해 $b\\ge a+c$를 얻고, $x=1$ 대입으로 충분성을 확인한다.",
    "decisiveStep": "부등호가 $\\le 0$으로 바뀌면서 등호 $b=a+c$도 $x=1$에서 성립함을 필요충분으로 논증한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 연립이차부등식 공통해 존재 필요충분조건 증명"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 존재하기 위한 $a, b, c$ 사이의 관계식을"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "모든 실수 $x$에 대하여 $(x-1)^2\\ge 0$, 즉 $x^2+1\\ge 2x$이고",
            "evidenceType": "IMPLIED",
            "justification": "두 부등식의 합과 절대부등식 x^2+1>=2x로 필요조건을 유도하고 x=1로 충분성을 보임"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases}ax^2-bx+c\\le 0\\\\cx^2-bx+a\\le 0\\end{cases}$의"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "양의 실수 $a, b, c$에 대하여"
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
    "points": 10,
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
    "category": "행렬 연산과 항등식",
    "tags": [
      "서술형",
      "행렬",
      "단위행렬",
      "성분"
    ],
    "content": "<서술형 3> 이차 정사각행렬 $A, B$가 $ABA=A+B-4E$, $A+B=BA$를 만족시킬 때, $A^2$의 모든 성분의 합을 구하는 과정을 서술하시오. (단, $E=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$이다.) [10점]",
    "choices": [],
    "answer": "$-8$",
    "solution": "$A+B=BA$를 첫 번째 식의 우변에 대입하면\n$$ABA=BA-4E \\implies (A-E)BA=-4E$$\n또 $A+B=BA$에서 $BA-B=A$, 즉 $B(A-E)=A$이다.\n$(A-E)BA=-4E$의 양변 왼쪽에 $B$를 곱하면\n$$B(A-E)BA=-4B \\implies ABA=-4B$$\n이를 $ABA=BA-4E$와 비교하면 $BA-4E=-4B$, 즉 $B(A+4E)=4E$이다.\n이제 $B(A-E)=A$와 $B(A+4E)=4E$를 변끼리 빼면\n$$B\\{(A+4E)-(A-E)\\}=4E-A \\implies 5B=4E-A \\implies B=\\frac{1}{5}(4E-A)$$\n이를 $B(A-E)=A$에 대입하면\n$$\\frac{1}{5}(4E-A)(A-E)=A$$\n$$(4E-A)(A-E)=5A \\implies 4A-4E-A^2+A=5A$$\n따라서 $A^2=-4E=\\begin{pmatrix}-4&0\\\\0&-4\\end{pmatrix}$이므로 $A^2$의 모든 성분의 합은 $-4+(-4)=-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "비가환 행렬 관계식에서 대수적 소거로 A^2을 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 인수분해와 B 소거 대수 연산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 계수를 $-4E$로 재설계해 $B=\\frac{1}{5}(4E-A)$ 소거를 거쳐 $A^2=-4E$를 구하게 한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$B(A-E)=A$와 $B(A+4E)=4E$를 유도한 뒤 두 식을 빼어 $B=\\frac{1}{5}(4E-A)$를 얻고 $A^2=-4E$를 이끌어 낸다.",
    "decisiveStep": "$B(A+4E)-B(A-E)=5B=4E-A$로 $B$를 $A$의 일차식으로 표현해 소거한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 활용",
      "l4": "조건을 만족하는 행렬"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_EQUATION",
      "templateKey": "TPL_H1_MATRIX_EQUATION_STRUCTURAL",
      "why": "high1.json H1-RPM-203(DIRECT_ACTIVE): 비가환 행렬 연립방정식에서 A^2 도출"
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
            "quote": "$A^2$의 모든 성분의 합을 구하는"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $A, B$가",
            "evidenceType": "IMPLIED",
            "justification": "행렬 곱의 순서를 유지한 채 B(A-E)=A와 B(A+4E)=4E를 연립해 B를 소거함"
          }
        ],
        "given": [
          {
            "term": "단위행렬",
            "src": "stem",
            "quote": "$E=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
