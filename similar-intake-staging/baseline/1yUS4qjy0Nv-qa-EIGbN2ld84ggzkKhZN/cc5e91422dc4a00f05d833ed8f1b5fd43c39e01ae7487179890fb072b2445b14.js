/* 2026학년도 순천고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "26_순천고_1학기_기말_고1_유사2";
window.examDisplayTitle = "26_순천고_1학기_기말_고1_유사2";
window.examMeta = {
  "stem": "26_순천고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/2026/26_순천고_1학기_기말_고1_기출.js",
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
    "category": "약수의 개수",
    "tags": [
      "객관식",
      "곱의법칙",
      "자연수"
    ],
    "content": "$3600$의 양의 약수 중 $6$의 배수의 개수를 구하면? [3.4점]",
    "choices": [
      "$18$",
      "$24$",
      "$27$",
      "$30$",
      "$36$"
    ],
    "answer": "②",
    "solution": "$3600=2^4\\times 3^2\\times 5^2$이다.\n$6=2\\times 3$의 배수이려면 소인수 $2$와 $3$을 각각 적어도 $1$개씩 포함해야 하므로\n$2$의 지수는 $1, 2, 3, 4$ ($4$가지), $3$의 지수는 $1, 2$ ($2$가지), $5$의 지수는 $0, 1, 2$ ($3$가지)이다.\n따라서 구하는 약수의 개수는 $4\\times 2\\times 3=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해를 이용해 특정 배수인 양의 약수 개수를 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 후 지수 선택 곱의 법칙만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5$의 배수 조건을 두 소인수 $2, 3$을 모두 포함해야 하는 $6$의 배수 조건으로 발전시켰다.",
    "level": "하",
    "primaryMethod": "$3600=2^4\\times 3^2\\times 5^2$에서 $2$와 $3$의 지수를 $1$ 이상으로 제한해 $4\\times 2\\times 3$을 계산한다.",
    "decisiveStep": "$6=2\\times 3$의 배수 조건으로 $2$와 $3$의 지수 $0$을 제외한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-186(DIRECT_ACTIVE): 3600의 약수 중 6의 배수 개수"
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
            "quote": "$3600=2^4\\times 3^2\\times 5^2$이다."
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 구하는 약수의 개수는 $4\\times 2\\times 3=24$이다.",
            "evidenceType": "IMPLIED",
            "justification": "각 소인수의 지수 선택 가짓수를 곱함"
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 곱셈",
    "tags": [
      "객관식",
      "행렬",
      "성분"
    ],
    "content": "두 이차 정사각행렬 $A, B$에 대하여 $A=\\begin{pmatrix}2&-1\\\\1&1\\end{pmatrix}$, $AB=\\begin{pmatrix}3&-5\\\\3&2\\end{pmatrix}$일 때, 행렬 $B$의 모든 성분의 합을 구하면? [3.4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$B=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$라 하면\n$$AB=\\begin{pmatrix}2&-1\\\\1&1\\end{pmatrix}\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=\\begin{pmatrix}2a-c&2b-d\\\\a+c&b+d\\end{pmatrix}=\\begin{pmatrix}3&-5\\\\3&2\\end{pmatrix}$$\n$2a-c=3, a+c=3$을 연립하면 $3a=6$에서 $a=2, c=1$이고,\n$2b-d=-5, b+d=2$를 연립하면 $3b=-3$에서 $b=-1, d=3$이다.\n따라서 $B=\\begin{pmatrix}2&-1\\\\1&3\\end{pmatrix}$이므로 모든 성분의 합은 $2+(-1)+1+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "A와 AB가 주어졌을 때 연립방정식으로 행렬 B를 구해 성분 합을 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 곱셈 및 열별 연립일차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬 $A$와 $B$의 성분을 새롭게 구성해 두 쌍의 연립방정식을 풀어 $B$를 구하게 했다.",
    "level": "중하",
    "primaryMethod": "$B=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$로 두고 $AB$의 $1$열과 $2$열을 각각 연립해 $B$를 구한다.",
    "decisiveStep": "$1$열 연립으로 $(a, c)=(2, 1)$, $2$열 연립으로 $(b, d)=(-1, 3)$을 분리해 푼다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬의 곱셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
      "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT",
      "why": "high1.json H1-RPM-201(DIRECT_ACTIVE): A와 AB로부터 미지 행렬 B 결정"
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
            "src": "stem",
            "quote": "모든 성분의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬 $B$의 모든 성분의 합을 구하면?",
            "evidenceType": "IMPLIED",
            "justification": "AB 곱셈식을 세워 각 열의 성분을 연립함"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "$2a-c=3, a+c=3$을 연립하면"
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "조합과 여사건",
    "tags": [
      "객관식",
      "조합",
      "여사건"
    ],
    "content": "남학생 $5$명과 여학생 $4$명 중에서 대표 $3$명을 뽑을 때, 남학생과 여학생이 각각 적어도 $1$명씩 포함되도록 뽑는 경우의 수를 구하면? [3.5점]",
    "choices": [
      "$60$",
      "$65$",
      "$70$",
      "$75$",
      "$80$"
    ],
    "answer": "③",
    "solution": "전체 $9$명 중에서 $3$명을 뽑는 경우의 수는 ${}_9\\mathrm{C}_3=\\dfrac{9\\times 8\\times 7}{6}=84$이다.\n모두 남학생만 뽑는 경우는 ${}_5\\mathrm{C}_3=10$가지, 모두 여학생만 뽑는 경우는 ${}_4\\mathrm{C}_3=4$가지이므로\n구하는 경우의 수는 $84-(10+4)=70$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "적어도 1명씩 포함 조건을 여사건 조합으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전체 조합에서 동성만 뽑는 경우를 빼는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직책이 있는 $2$명 선출(순열)을 대표 $3$명 선출(조합)과 양쪽 적어도 $1$명 조건으로 발전시켰다.",
    "level": "하",
    "primaryMethod": "전체 ${}_9\\mathrm{C}_3=84$에서 모두 남학생(${}_5\\mathrm{C}_3$)과 모두 여학생(${}_4\\mathrm{C}_3$)인 경우를 뺀다.",
    "decisiveStep": "순서 없는 대표 $3$명 선출이므로 순열이 아닌 조합을 사용한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 남녀 적어도 1명씩 대표 3명 선출 조합"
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
            "quote": "전체 $9$명 중에서 $3$명을 뽑는 경우의 수는 ${}_9\\mathrm{C}_3=\\dfrac{9\\times 8\\times 7}{6}=84$이다."
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "solution",
            "quote": "구하는 경우의 수는 $84-(10+4)=70$이다.",
            "evidenceType": "IMPLIED",
            "justification": "모두 남학생 또는 모두 여학생인 여사건을 전체에서 뺌"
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
    "category": "행렬의 성분",
    "tags": [
      "객관식",
      "행렬",
      "성분"
    ],
    "content": "이차 정사각행렬 $A$의 $(i, j)$ 성분 $a_{ij}$를 $a_{ij}=\\begin{cases}2i+j&(i\\le j)\\\\i^2-j&(i>j)\\end{cases}$ ($i=1, 2,\\ j=1, 2$)라 할 때, 행렬 $A$의 모든 성분의 합을 구하면? [3.6점]",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "④",
    "solution": "주어진 조건에 따라 각 성분을 구하면\n$a_{11}=2(1)+1=3$, $a_{12}=2(1)+2=4$,\n$a_{21}=2^2-1=3$, $a_{22}=2(2)+2=6$\n이므로 $A=\\begin{pmatrix}3&4\\\\3&6\\end{pmatrix}$이다.\n따라서 모든 성분의 합은 $3+4+3+6=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 일반항으로 정의된 2x2 행렬의 성분 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분별 대입 계산과 덧셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호 경계($i\\le j$)와 성분 식($2i+j, i^2-j$)을 새로 구성해 각 성분을 계산하게 했다.",
    "level": "하",
    "primaryMethod": "$i\\le j$와 $i>j$의 경계를 구분하여 $a_{11}, a_{12}, a_{21}, a_{22}$를 각각 구해 더한다.",
    "decisiveStep": "등호가 $i\\le j$에 있으므로 $a_{11}, a_{22}$에 $2i+j$를 대입한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 뜻",
      "l4": "행·열·성분"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT",
      "why": "high1.json H1-RPM-198(DIRECT_ACTIVE): 조건부 성분 정의 행렬 A의 성분 합"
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
            "quote": "행렬 $A$의 모든 성분의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "정사각행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $A$의",
            "evidenceType": "IMPLIED",
            "justification": "2x2 행렬의 4개 성분을 조건에 따라 대입 계산함"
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
    "category": "순열의 성질",
    "tags": [
      "객관식",
      "순열",
      "자연수"
    ],
    "content": "$4$ 이상인 자연수 $n$에 대하여 ${}_n\\mathrm{P}_3=3\\times {}_{n-1}\\mathrm{P}_2+{}_8\\mathrm{P}_3$을 만족시키는 $n$의 값을 구하면? [3.7점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "${}_n\\mathrm{P}_3=n(n-1)(n-2)$, ${}_{n-1}\\mathrm{P}_2=(n-1)(n-2)$이므로\n$${}_n\\mathrm{P}_3-3\\times {}_{n-1}\\mathrm{P}_2=(n-1)(n-2)(n-3)={}_{n-1}\\mathrm{P}_3$$\n따라서 ${}_{n-1}\\mathrm{P}_3={}_8\\mathrm{P}_3$이므로 $n-1=8$, 즉 $n=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 기호 항등식을 인수분해로 축약해 자연수 n을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통인수 (n-1)(n-2) 묶기만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$r=4$를 $r=3$으로 바꾸고 계수 구조를 맞추어 ${}_{n-1}\\mathrm{P}_3={}_8\\mathrm{P}_3$을 도출하게 했다.",
    "level": "중하",
    "primaryMethod": "${}_n\\mathrm{P}_3-3\\cdot {}_{n-1}\\mathrm{P}_2=(n-1)(n-2)(n-3)={}_{n-1}\\mathrm{P}_3$으로 정리해 $n-1=8$을 얻는다.",
    "decisiveStep": "공통인수 $(n-1)(n-2)$로 묶어 좌변의 차가 ${}_{n-1}\\mathrm{P}_3$이 됨을 이용한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): 순열 점화 항등식을 이용한 자연수 n 결정"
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
            "quote": "$4$ 이상인 자연수 $n$에 대하여"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "{}_n\\mathrm{P}_3-3\\times {}_{n-1}\\mathrm{P}_2=(n-1)(n-2)(n-3)={}_{n-1}\\mathrm{P}_3",
            "evidenceType": "IMPLIED",
            "justification": "순열 정의식을 공통인수로 묶어 축약함"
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
    "points": 3.8,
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
    "category": "행렬 곱셈의 활용",
    "tags": [
      "객관식",
      "행렬",
      "성분"
    ],
    "content": "아래 표는 A 식당과 B 식당의 김밥과 라면 $1$그릇당 가격(단위: 천 원)을 나타낸 것이다. A 식당에서 김밥 $2$줄과 라면 $3$그릇을 주문할 때 지불해야 할 총 금액을 행렬의 곱으로 바르게 나타낸 것은? [3.8점]\n- A 식당: 김밥 $4$, 라면 $5$\n- B 식당: 김밥 $5$, 라면 $6$",
    "choices": [
      "$\\begin{pmatrix}4&5\\\\5&6\\end{pmatrix}\\begin{pmatrix}2\\\\3\\end{pmatrix}$의 $(2,1)$ 성분",
      "$\\begin{pmatrix}4&5\\\\5&6\\end{pmatrix}\\begin{pmatrix}2\\\\3\\end{pmatrix}$의 $(1,1)$ 성분",
      "$\\begin{pmatrix}4&5\\\\5&6\\end{pmatrix}\\begin{pmatrix}3\\\\2\\end{pmatrix}$의 $(1,1)$ 성분",
      "$\\begin{pmatrix}2&3\\end{pmatrix}\\begin{pmatrix}4&5\\\\5&6\\end{pmatrix}$의 $(1,2)$ 성분",
      "$\\begin{pmatrix}3&2\\end{pmatrix}\\begin{pmatrix}4&5\\\\5&6\\end{pmatrix}$의 $(1,1)$ 성분"
    ],
    "answer": "②",
    "solution": "A 식당의 김밥과 라면 가격은 가격 행렬 $P=\\begin{pmatrix}4&5\\\\5&6\\end{pmatrix}$의 $1$행이다.\n따라서 $P$의 오른쪽에 주문 개수 열행렬 $\\begin{pmatrix}2\\\\3\\end{pmatrix}$을 곱하면\n$$\\begin{pmatrix}4&5\\\\5&6\\end{pmatrix}\\begin{pmatrix}2\\\\3\\end{pmatrix}=\\begin{pmatrix}4\\times 2+5\\times 3\\\\5\\times 2+6\\times 3\\end{pmatrix}$$\n의 $(1, 1)$ 성분이 A 식당에서 김밥 $2$줄, 라면 $3$그릇을 주문한 금액이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "가격표 행렬과 주문 개수 열행렬의 곱에서 특정 성분을 해석하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 곱셈의 행·열 내적 대응 확인만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행-열 전치 형태($1\\times 2$ 왼쪽 곱)에서 열행렬 오른쪽 곱 형태로 구조를 전환했다.",
    "level": "중하",
    "primaryMethod": "A 식당의 가격이 $1$행이므로 가격 행렬 오른쪽에 $\\begin{pmatrix}2\\\\3\\end{pmatrix}$을 곱한 결과의 $(1,1)$ 성분을 찾는다.",
    "decisiveStep": "행이 식당, 열이 메뉴인 경우 주문 개수를 $2\\times 1$ 열행렬로 오른쪽에 곱해야 함을 구분한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬의 곱셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
      "templateKey": "TPL_H1_MATRIX_PRODUCT_MODEL",
      "why": "high1.json H1-RPM-297(DIRECT_ACTIVE): 식당 가격표 행렬과 주문 열행렬의 곱 해석"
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
            "quote": "의 $(1, 1)$ 성분이 A 식당에서"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "행렬의 곱으로 바르게 나타낸 것은?",
            "evidenceType": "EXPLICIT",
            "justification": "1행과 열행렬의 곱이 (1,1) 성분이 됨을 확인함"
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-EQUATION",
    "conceptClusterKey": "H22-C-06-EQUATION",
    "category": "삼차방정식의 근과 계수의 관계",
    "tags": [
      "객관식",
      "삼차방정식",
      "근과계수의관계"
    ],
    "content": "삼차방정식 $x^3-3x^2+2x+5=0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때, $(\\alpha+\\beta)(\\beta+\\gamma)(\\gamma+\\alpha)$의 값을 구하면? [4점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "삼차방정식의 근과 계수의 관계에 의하여\n$$\\alpha+\\beta+\\gamma=3, \\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=2, \\quad \\alpha\\beta\\gamma=-5$$\n$\\alpha+\\beta=3-\\gamma$, $\\beta+\\gamma=3-\\alpha$, $\\gamma+\\alpha=3-\\beta$이므로\n$$(\\alpha+\\beta)(\\beta+\\gamma)(\\gamma+\\alpha)=(3-\\alpha)(3-\\beta)(3-\\gamma)$$\n$$=27-9(\\alpha+\\beta+\\gamma)+3(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)-\\alpha\\beta\\gamma$$\n$$=27-9(3)+3(2)-(-5)=11$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 근과 계수의 관계로 대칭식을 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 근의 합 치환과 전개·대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호가 반대인 상수항과 계수로 새로운 삼차방정식을 구성해 양수 결과($11$)를 얻게 했다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=3-\\gamma$ 꼴로 변형해 $(3-\\alpha)(3-\\beta)(3-\\gamma)$를 전개한 뒤 근과 계수의 관계를 대입한다.",
    "decisiveStep": "$(3-\\alpha)(3-\\beta)(3-\\gamma)$를 전개하거나 $x^3-3x^2+2x+5=(x-\\alpha)(x-\\beta)(x-\\gamma)$에 $x=3$을 대입해 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "high1.json H1-RPM-300(DIRECT_ACTIVE): 삼차방정식 세 근의 두 근 합 곱 계산"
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
            "term": "대칭식",
            "src": "stem",
            "quote": "$(\\alpha+\\beta)(\\beta+\\gamma)(\\gamma+\\alpha)$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "삼차방정식의 근과 계수의 관계에 의하여",
            "evidenceType": "EXPLICIT",
            "justification": "세 근의 합·곱합·곱을 (3-alpha)(3-beta)(3-gamma)에 대입함"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-3x^2+2x+5=0$의 세 근을"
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
    "content": "삼차방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4점]\n<보기>\nㄱ. $\\dfrac{1}{\\omega}+\\dfrac{1}{\\overline{\\omega}}=1$\nㄴ. $\\omega\\overline{\\omega}^{\\,2}+\\omega^2\\overline{\\omega}=1$\nㄷ. $1-\\omega+\\omega^2-\\omega^3+\\cdots-\\omega^{2025}=1$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 한 허근이 $\\omega$이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$이고 $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\dfrac{1}{\\omega}+\\dfrac{1}{\\overline{\\omega}}=\\dfrac{\\omega+\\overline{\\omega}}{\\omega\\overline{\\omega}}=\\dfrac{1}{1}=1$ (참)\nㄴ. $\\omega\\overline{\\omega}^{\\,2}+\\omega^2\\overline{\\omega}=\\omega\\overline{\\omega}(\\overline{\\omega}+\\omega)=1\\cdot 1=1$ (참)\nㄷ. $(-\\omega)^3=-\\omega^3=1$이고 $1-\\omega+\\omega^2=0$이므로 연속한 $3$항씩 묶으면 $0$이 된다. 처음 $2025$개 항($1$부터 $+\\omega^{2024}$까지)이 $3\\times 675$개로 묶여 $0$이 되고, 마지막 항 $-\\omega^{2025}=-(\\omega^3)^{675}=-(-1)^{675}=1$만 남는다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3+1=0의 허근 w 성질을 <보기>로 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 3주기 교대합 소거만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$을 $x^3+1=0$으로 바꾸어 부호와 $3$주기 교대합 소거를 새롭게 검증하게 했다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=-1, \\omega^2-\\omega+1=0$과 $\\omega+\\overline{\\omega}=\\omega\\overline{\\omega}=1$을 이용해 ㄱ, ㄴ, ㄷ을 판별한다.",
    "decisiveStep": "ㄷ에서 $1-\\omega+\\omega^2=0$의 $3$항 주기를 이용해 $2025$항을 소거하고 마지막 항 $-\\omega^{2025}=1$을 남긴다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "삼차방정식의 허근",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
      "why": "high1.json H1-RPM-301(DIRECT_ACTIVE): x^3+1=0 허근 w의 성질 및 2026항 교대합"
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
            "term": "허근",
            "src": "stem",
            "quote": "삼차방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.",
            "evidenceType": "IMPLIED",
            "justification": "실계수 이차식의 켤레근 합과 곱을 이용함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "-\\omega^{2025}=-(\\omega^3)^{675}=-(-1)^{675}=1"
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
    "points": 4.1,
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
      "연립부등식"
    ],
    "content": "식품 A, B 각각의 $100\\,\\mathrm{g}$당 열량은 A가 $200\\,\\mathrm{cal}$, B가 $80\\,\\mathrm{cal}$이고, 단백질은 A가 $12\\,\\mathrm{g}$, B가 $4\\,\\mathrm{g}$이다. 식품 A, B를 합하여 $250\\,\\mathrm{g}$을 섭취할 때, 열량은 $320\\,\\mathrm{cal}$ 이하, 단백질은 $16\\,\\mathrm{g}$ 이상이 되도록 하려고 한다. 섭취해야 할 식품 A의 무게의 최솟값과 최댓값의 합을 구하면? [4.1점]",
    "choices": [
      "$150\\,\\mathrm{g}$",
      "$160\\,\\mathrm{g}$",
      "$165\\,\\mathrm{g}$",
      "$175\\,\\mathrm{g}$",
      "$180\\,\\mathrm{g}$"
    ],
    "answer": "④",
    "solution": "식품 A의 무게를 $x\\,\\mathrm{g}$이라 하면 식품 B의 무게는 $(250-x)\\,\\mathrm{g}$이다.\n열량 조건에서\n$$\\frac{200x+80(250-x)}{100}\\le 320 \\implies 120x+20000\\le 32000 \\implies 120x\\le 12000 \\implies x\\le 100$$\n단백질 조건에서\n$$\\frac{12x+4(250-x)}{100}\\ge 16 \\implies 8x+1000\\ge 1600 \\implies 8x\\ge 600 \\implies x\\ge 75$$\n따라서 $75\\le x\\le 100$이므로 최솟값 $75\\,\\mathrm{g}$과 최댓값 $100\\,\\mathrm{g}$의 합은 $75+100=175\\,\\mathrm{g}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "열량과 단백질 조건을 연립일차부등식으로 세워 섭취량 범위의 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "총 섭취량과 성분 함량을 재설계하고 최솟값만 묻던 문제를 최솟값과 최댓값의 합으로 확장했다.",
    "level": "중",
    "primaryMethod": "A의 무게를 $x\\,\\mathrm{g}$, B를 $(250-x)\\,\\mathrm{g}$으로 두고 열량 $\\le 320$, 단백질 $\\ge 16$ 연립부등식을 푼다.",
    "decisiveStep": "$100\\,\\mathrm{g}$당 함량에 비례식을 세워 $75\\le x\\le 100$을 구한 뒤 양 끝값을 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-178(DIRECT_ACTIVE): 영양 성분 연립일차부등식 활용"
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
            "quote": "최솟값과 최댓값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "열량 조건에서",
            "evidenceType": "IMPLIED",
            "justification": "열량 상한과 단백질 하한 두 일차부등식을 연립하여 품"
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
    "category": "연립부등식과 정수해의 합",
    "tags": [
      "객관식",
      "연립부등식",
      "정수"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}4x+5>6x-1\\\\x-3\\ge -2x+a\\end{cases}$를 만족시키는 모든 정수 $x$의 값의 합이 $0$이 되도록 하는 정수 $a$의 최댓값을 구하면? [4.2점]",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "②",
    "solution": "첫 번째 부등식에서 $-2x>-6 \\implies x<3$이다.\n두 번째 부등식에서 $3x\\ge a+3 \\implies x\\ge\\dfrac{a+3}{3}$이다.\n따라서 연립부등식의 해는 $\\dfrac{a+3}{3}\\le x<3$이다.\n$3$보다 작은 정수는 $2, 1, 0, -1, -2, -3, \\ldots$이므로 모든 정수해의 합이 $0$이 되려면 정수해가 $-2, -1, 0, 1, 2$이어야 한다.\n따라서\n$$-3<\\frac{a+3}{3}\\le -2 \\implies -9<a+3\\le -6 \\implies -12<a\\le -9$$\n그러므로 정수 $a$의 최댓값은 $-9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식의 정수해 합이 0이 될 정수 a의 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해 범위 도출과 정수해 대칭 소거 경계 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합 조건을 $-7$에서 $0$으로, 부등호 방향에 등호를 포함해 새로운 경계 부등식을 풀게 했다.",
    "level": "중상",
    "primaryMethod": "$\\frac{a+3}{3}\\le x<3$에서 정수해 합이 $0$이 되는 집합 $\\{-2, -1, 0, 1, 2\\}$의 경계 $-3<\\frac{a+3}{3}\\le -2$를 푼다.",
    "decisiveStep": "왼쪽 경계가 닫힌구간이므로 $-3<\\frac{a+3}{3}\\le -2$에서 등호 위치에 유의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-179(DIRECT_ACTIVE): 정수해 합이 0인 연립부등식 정수 a 최댓값"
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
            "quote": "정수 $a$의 최댓값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "$x$에 대한 연립부등식 $\\begin{cases}4x+5>6x-1\\\\x-3\\ge -2x+a\\end{cases}$를",
            "evidenceType": "IMPLIED",
            "justification": "두 부등식을 풀어 정수해 합=0 조건의 경계를 구함"
          }
        ],
        "given": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "정수 $a$의 최댓값을 구하면?"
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
    "points": 4.3,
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
    "category": "이차함수와 직선의 위치 관계",
    "tags": [
      "객관식",
      "이차함수",
      "직선",
      "최댓값"
    ],
    "content": "최고차항의 계수가 $a$ ($a>0$)인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(5)$의 값을 구하면? [4.3점]\n(가) 직선 $y=2ax-8$과 함수 $y=f(x)$의 그래프가 만나는 두 점의 $x$좌표는 $1$과 $4$이다.\n(나) $-2\\le x\\le 3$에서 $f(x)$의 최댓값은 $34$이다.",
    "choices": [
      "$28$",
      "$31$",
      "$34$",
      "$37$",
      "$40$"
    ],
    "answer": "③",
    "solution": "조건 (가)에 의하여 $f(x)-(2ax-8)=a(x-1)(x-4)$이므로\n$$f(x)=a(x^2-5x+4)+2ax-8=ax^2-3ax+4a-8$$\n$f(x)=a\\left(x-\\dfrac{3}{2}\\right)^2+\\dfrac{7}{4}a-8$이고 $a>0$이므로 $-2\\le x\\le 3$에서 최댓값은 대칭축 $x=\\dfrac{3}{2}$에서 가장 먼 $x=-2$일 때 갖는다.\n$$f(-2)=4a+6a+4a-8=14a-8=34 \\implies 14a=42 \\implies a=3$$\n따라서 $f(x)=3x^2-9x+4$이므로 $f(5)=3(25)-9(5)+4=34$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과의 교점 조건과 제한 구간 최댓값으로 이차함수를 결정하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 정리 식 설정과 대칭축 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 $x$좌표를 $1, 4$로, 직선 기울기를 $2a$로 바꾸어 새로운 이차함수를 세우게 했다.",
    "level": "중",
    "primaryMethod": "$f(x)=a(x-1)(x-4)+2ax-8$로 식을 세운 뒤 $[-2, 3]$에서 최댓값 $f(-2)=34$로 $a=3$을 구한다.",
    "decisiveStep": "교점 $1, 4$가 원점이 아니므로 상수항 $+4a-8$까지 정확히 전개해 대칭축 $x=\\frac{3}{2}$을 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-171(DIRECT_ACTIVE): 직선과의 교점과 구간 최댓값으로 이차함수 결정"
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
            "quote": "$-2\\le x\\le 3$에서 $f(x)$의 최댓값은 $34$이다."
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$가 다음 조건을 만족시킬 때",
            "evidenceType": "IMPLIED",
            "justification": "교점 인수로 f(x)를 세운 뒤 구간 최댓값으로 a를 결정함"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2ax-8$과"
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
    "points": 4.4,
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
    "category": "조합과 경우의 수",
    "tags": [
      "객관식",
      "조합",
      "경우분류",
      "자연수"
    ],
    "content": "$1$부터 $9$까지의 자연수가 하나씩 적혀 있는 $9$개의 공이 들어 있는 주머니가 있다. 이 주머니에서 $3$개의 공을 동시에 꺼내어 공에 적힌 수 중에서 가장 작은 수를 백의 자리, 가장 큰 수를 일의 자리에 두어 세 자리 자연수를 만들 때, 짝수의 개수를 구하면? [4.4점]",
    "choices": [
      "$34$",
      "$36$",
      "$38$",
      "$40$",
      "$42$"
    ],
    "answer": "①",
    "solution": "만든 세 자리 자연수가 짝수이려면 일의 자리 숫자(꺼낸 세 수 중 가장 큰 수)가 짝수이어야 한다. 또한 나머지 두 수는 일의 자리 숫자보다 작아야 하므로 가장 큰 수는 $4, 6, 8$만 가능하다.\n(i) 가장 큰 수가 $4$일 때: $1, 2, 3$ 중에서 $2$개를 고르는 ${}_3\\mathrm{C}_2=3$가지\n(ii) 가장 큰 수가 $6$일 때: $1\\sim 5$ 중에서 $2$개를 고르는 ${}_5\\mathrm{C}_2=10$가지\n(iii) 가장 큰 수가 $8$일 때: $1\\sim 7$ 중에서 $2$개를 고르는 ${}_7\\mathrm{C}_2=21$가지\n따라서 구하는 짝수의 개수는 $3+10+21=34$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최댓값이 일의 자리에 오는 세 자리 짝수의 개수를 조합으로 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최댓값 4, 6, 8 기준 경우 분류와 조합 합산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 조건을 짝수 조건으로 전환하여 $4, 6, 8$의 세 경우를 조합으로 계산하게 했다.",
    "level": "중",
    "primaryMethod": "가장 큰 수(일의 자리)가 $4, 6, 8$인 경우로 나누어 각각 그보다 작은 수에서 $2$개를 뽑는 조합을 더한다.",
    "decisiveStep": "가장 큰 수가 $2$일 때는 그보다 작은 수가 $1$개뿐이라 $3$개를 뽑을 수 없음을 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 최댓값 짝수 조건 세 자리 자연수 조합"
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
            "term": "조합",
            "src": "solution",
            "quote": "{}_3\\mathrm{C}_2=3",
            "evidenceType": "IMPLIED",
            "justification": "일의 자리 짝수 값에 따라 나머지 두 수를 조합으로 선택함"
          }
        ],
        "given": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) 가장 큰 수가 $4$일 때:"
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
    "category": "연립이차부등식의 해 조건",
    "tags": [
      "객관식",
      "이차부등식",
      "연립부등식",
      "실수"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}(x+a)(x-6)<0\\\\ (x-a)(x-2)>0\\end{cases}$의 해가 $2<x<6$일 때, 실수 $a$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값을 구하면? [4.5점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "③",
    "solution": "해가 $2<x<6$이 되려면 첫 번째 부등식 $(x+a)(x-6)<0$의 해가 구간 $(2, 6)$을 포함해야 하므로 $-a\\le 2$, 즉 $a\\ge -2$이다.\n두 번째 부등식 $(x-a)(x-2)>0$에 대하여:\n- $a>2$이면 해는 $x<2$ 또는 $x>a$이므로 $(2, 6)$과 겹치는 부분이 $2<x<6$이 될 수 없다.\n- $0<a\\le 2$이면 첫 번째 부등식의 해 $(-a, 6)$이 $(-a, a)$를 포함하여 $(2, 6)$ 외의 해가 추가로 생긴다.\n- $-2\\le a\\le 0$이면 $-a\\ge 0\\ge a$이므로 첫 번째 부등식의 해 $(-a, 6)$은 $(a, 2]$와 겹치지 않고 $(2, 6)$만 공통범위가 된다.\n따라서 $-2\\le a\\le 0$이므로 $M=0$, $m=-2$이고 $M+m=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 a에 따른 두 이차부등식의 교집합이 2<x<6이 될 a의 범위를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 교집합 범위 경우 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계를 $2, 6$으로 바꾸어 $(-a, a)$ 추가 해 배제 조건까지 정밀하게 판정하게 했다.",
    "level": "중상",
    "primaryMethod": "$-a\\le 2$에서 $a\\ge -2$를 얻고, $(-a, a)$ 구간에 추가 해가 생기지 않는 조건 $-a\\ge a$에서 $a\\le 0$을 도출한다.",
    "decisiveStep": "$0<a\\le 2$일 때 $(-a, a)$가 두 번째 부등식의 $x<a$ 부분과 겹쳐 추가 해가 생김을 정확히 배제한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 연립이차부등식 해가 2<x<6이 될 실수 a 범위"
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
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 $2<x<6$일 때"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "두 번째 부등식 $(x-a)(x-2)>0$에 대하여:",
            "evidenceType": "IMPLIED",
            "justification": "a의 범위에 따라 두 부등식의 교집합을 분류함"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "$x$에 대한 연립부등식 $\\begin{cases}(x+a)(x-6)<0\\\\ (x-a)(x-2)>0\\end{cases}$의"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 최댓값을 $M$, 최솟값을 $m$이라 하자."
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
    "category": "조합과 비이웃 순열",
    "tags": [
      "객관식",
      "조합",
      "순열",
      "곱의법칙"
    ],
    "content": "두 팀 A, B를 포함한 서로 다른 $7$개의 공연 팀 중에서 두 팀 A, B를 포함하여 서로 다른 $5$개의 팀을 뽑아 공연 순서를 정할 때, 두 팀 A, B가 연달아 공연하지 않도록 정하는 경우의 수를 구하면? [4.6점]",
    "choices": [
      "$360$",
      "$480$",
      "$540$",
      "$600$",
      "$720$"
    ],
    "answer": "⑤",
    "solution": "A, B를 제외한 나머지 $5$개 팀 중에서 $3$개 팀을 뽑는 경우의 수는 ${}_5\\mathrm{C}_3=10$가지이다.\n뽑은 $3$개 팀을 먼저 일렬로 나열하는 경우의 수는 $3!=6$가지이고,\n이 $3$개 팀의 사이와 양 끝의 $4$자리 중 $2$자리에 A, B를 배치하는 경우의 수는 ${}_4\\mathrm{P}_2=12$가지이다.\n따라서 구하는 경우의 수는 $10\\times 6\\times 12=720$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특정 두 팀 포함 선택 후 두 팀이 이웃하지 않게 배열하는 경우의 수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 선택과 이웃하지 않는 순열 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "팀 규모를 $7$팀 중 $5$팀 선발로 바꾸어 새로운 조합·순열 곱셈 값을 구하게 했다.",
    "level": "중",
    "primaryMethod": "나머지 $5$팀 중 $3$팀을 뽑고(${}_5\\mathrm{C}_3$), $3$팀 배열($3!$) 사이와 양 끝 $4$자리에 A, B를 배치(${}_4\\mathrm{P}_2$)한다.",
    "decisiveStep": "전체 인원을 $7$팀 중 $5$팀으로 조정해 빈틈 배치 순열을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): 특정 두 팀 비이웃 공연 순서 정하기"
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
            "quote": "나머지 $5$개 팀 중에서 $3$개 팀을 뽑는 경우의 수는 ${}_5\\mathrm{C}_3=10$가지이다."
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "A, B를 배치하는 경우의 수는 ${}_4\\mathrm{P}_2=12$가지이다.",
            "evidenceType": "IMPLIED",
            "justification": "나머지 3팀 배열 후 4곳의 빈 자리에 A, B를 순열로 배치함"
          }
        ],
        "given": [],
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
    "points": 4.7,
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
    "category": "이차부등식의 자연수해",
    "tags": [
      "객관식",
      "이차부등식",
      "자연수"
    ],
    "content": "$x$에 대한 이차부등식 $-x^2+(n+4)x-4n>0$을 만족시키는 자연수 $x$가 최소 $1$개, 최대 $2$개가 되도록 하는 모든 자연수 $n$의 값의 합을 구하면? [4.7점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "양변에 $-1$을 곱하여 인수분해하면 $(x-4)(x-n)<0$이다.\n(i) $n<4$일 때: 해는 $n<x<4$이다. 자연수 $x$가 $1$개 또는 $2$개이려면 $n=1$ ($x=2, 3$) 또는 $n=2$ ($x=3$)이어야 한다.\n(ii) $n=4$일 때: $(x-4)^2<0$이므로 해가 없다.\n(iii) $n>4$일 때: 해는 $4<x<n$이다. 자연수 $x$가 $1$개 또는 $2$개이려면 $n=6$ ($x=5$) 또는 $n=7$ ($x=5, 6$)이어야 한다.\n따라서 조건을 만족하는 자연수 $n$은 $1, 2, 6, 7$이고 그 합은 $1+2+6+7=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 n의 크기에 따라 해 구간의 방향이 바뀌는 이차부등식의 자연수해 개수를 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "n=4 기준 대소 분류와 자연수 나열만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최대 개수를 $3$개에서 $2$개로, 기준 근을 $4$로 바꾸어 양쪽 대칭 $n=1, 2, 6, 7$을 찾게 했다.",
    "level": "중상",
    "primaryMethod": "$(x-4)(x-n)<0$에서 $n<4$와 $n>4$로 나누어 자연수 $x$가 $1$개 또는 $2$개인 $n$을 모두 찾는다.",
    "decisiveStep": "두 근 $4$와 $n$의 대소 관계에 따라 구간 $(n, 4)$와 $(4, n)$을 모두 빠짐없이 조사한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): (x-4)(x-n)<0의 자연수해 개수 조건"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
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
            "quote": "모든 자연수 $n$의 값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $n<4$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "근 n과 4의 대소에 따라 세 경우로 나누어 품"
          }
        ],
        "given": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "$x$에 대한 이차부등식 $-x^2+(n+4)x-4n>0$을"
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "제한 범위 이차함수의 최대·최소",
    "tags": [
      "객관식",
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$0\\le x\\le a$ ($a>0$)에서 이차함수 $y=x^2-4x+5$의 최댓값과 최솟값의 합이 $7$이 되도록 하는 모든 양수 $a$의 값의 합을 구하면? [4.8점]",
    "choices": [
      "$3+\\sqrt{5}$",
      "$3+\\sqrt{3}$",
      "$4+\\sqrt{5}$",
      "$4+\\sqrt{3}$",
      "$5+\\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "$y=x^2-4x+5=(x-2)^2+1$이므로 대칭축은 $x=2$이다.\n(i) $0<a\\le 2$일 때: 최댓값은 $x=0$에서 $5$, 최솟값은 $x=a$에서 $a^2-4a+5$이다.\n$$5+(a^2-4a+5)=7 \\implies a^2-4a+3=(a-1)(a-3)=0$$\n$0<a\\le 2$이므로 $a=1$이다.\n(ii) $2<a\\le 4$일 때: 최솟값은 $x=2$에서 $1$, 최댓값은 $x=0$에서 $5$이므로 합은 $1+5=6\\ne 7$이다.\n(iii) $a>4$일 때: 최솟값은 $x=2$에서 $1$, 최댓값은 $x=a$에서 $a^2-4a+5$이다.\n$$1+(a^2-4a+5)=7 \\implies a^2-4a-1=0 \\implies a=2\\pm\\sqrt{5}$$\n$a>4$이므로 $a=2+\\sqrt{5}$이다.\n따라서 구하는 모든 양수 $a$의 값의 합은 $1+(2+\\sqrt{5})=3+\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간의 오른쪽 끝점 a의 위치에 따라 최댓값·최솟값이 달라지는 이차함수 문제임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 기준 3개 구간 분류와 이차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항과 목표 합($7$)을 새로 구성해 $a=1$과 $a=2+\\sqrt{5}$ 두 해를 구하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "대칭축 $x=2$를 기준으로 $0<a\\le 2$, $2<a\\le 4$, $a>4$로 나누어 최댓값$+$최솟값 $=7$을 만족하는 $a$를 구한다.",
    "decisiveStep": "가운데 구간 $2<a\\le 4$에서 최댓값이 $x=0$의 $5$로 고정되어 합이 $6$으로 일정함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-170(DIRECT_ACTIVE): 미지 구간 [0, a] 이차함수 최대+최소 조건"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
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
            "quote": "최댓값과 최솟값의 합이 $7$이 되도록 하는"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(i) $0<a\\le 2$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "대칭축 x=2 기준 구간 분류로 최대·최소식을 세움"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+5$의"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합이 $7$이 되도록 하는"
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
    "points": 3,
    "questionType": "단답형",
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
      "단답형",
      "부등식",
      "절댓값",
      "정수"
    ],
    "content": "서답형 1. 부등식 $|x+2|+|x-3|\\le 9$를 만족시키는 모든 정수 $x$의 값의 합을 구하시오. [3점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$-2\\le x\\le 3$일 때 $|x+2|+|x-3|=(x+2)-(x-3)=5\\le 9$이므로 항상 성립한다.\n$x>3$일 때 $2x-1\\le 9 \\implies x\\le 5$이고,\n$x<-2$일 때 $-2x+1\\le 9 \\implies x\\ge -4$이다.\n따라서 부등식의 해는 $-4\\le x\\le 5$이므로 정수 $x$는 $-4, -3, -2, -1, 0, 1, 2, 3, 4, 5$이고 그 합은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 절댓값의 합 부등식을 풀어 정수해의 합을 구하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 분할 풀이와 대칭 소거 합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "개수 세기 대신 정수해의 합을 묻고 경계점을 $-2, 3$으로 이동시켰다.",
    "level": "중하",
    "primaryMethod": "해가 $-4\\le x\\le 5$임을 구한 뒤 $-4\\sim 4$가 상쇄되어 합이 $5$임을 계산한다.",
    "decisiveStep": "가운데 구간 $-2\\le x\\le 3$에서 좌변이 상수 $5\\le 9$임을 확인해 연결된 해 구간을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
      "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
      "why": "high1.json H1-RPM-292(DIRECT_ACTIVE): 절댓값 부등식 정수해의 합 계산"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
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
            "quote": "모든 정수 $x$의 값의 합을 구하시오."
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "부등식 $|x+2|+|x-3|\\le 9$를 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 구간 분할로 -4<=x<=5를 구함"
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
    "points": 3,
    "questionType": "단답형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "피타고라스 정리와 비례식",
    "tags": [
      "단답형",
      "직사각형",
      "둘레"
    ],
    "content": "서답형 2. 지름의 길이가 $50$인 원에 내접하는 직사각형의 가로와 세로의 길이의 비가 $4:3$일 때, 이 직사각형의 둘레의 길이를 구하시오. [3점]",
    "choices": [],
    "answer": "$140$",
    "solution": "직사각형의 가로와 세로의 길이를 각각 $4k, 3k$ ($k>0$)라 하면 원에 내접하는 직사각형의 대각선의 길이가 원의 지름 $50$과 같으므로\n$$(4k)^2+(3k)^2=50^2 \\implies 25k^2=2500 \\implies k=10$$\n따라서 가로의 길이는 $40$, 세로의 길이는 $30$이므로 둘레의 길이는 $2(40+30)=140$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원에 내접하는 직사각형의 대각선이 지름임을 이용해 둘레를 구하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "비례 상수 설정과 피타고라스 정리 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지름을 $50$으로, 구하는 목표를 넓이에서 둘레의 길이로 전환했다.",
    "level": "하",
    "primaryMethod": "대각선이 지름 $50$과 같으므로 $(4k)^2+(3k)^2=50^2$에서 $k=10$을 구해 둘레 $140$을 계산한다.",
    "decisiveStep": "넓이가 아닌 둘레 $2(40+30)$을 구하도록 목표를 정확히 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "high1.json H1-RPM-174(DIRECT_ACTIVE): 원에 내접하는 직사각형 둘레 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "이 직사각형의 둘레의 길이를 구하시오."
          }
        ],
        "method": [
          {
            "term": "대각선",
            "src": "solution",
            "quote": "직사각형의 대각선의 길이가 원의 지름 $50$과 같으므로",
            "evidenceType": "IMPLIED",
            "justification": "대각선=지름 조건으로 피타고라스 방정식을 세움"
          }
        ],
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "원에 내접하는 직사각형의"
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
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "그래프를 이용한 부등식",
    "tags": [
      "단답형",
      "이차함수",
      "이차부등식",
      "정수"
    ],
    "content": "서답형 3. 두 이차함수 $y=f(x)$, $y=g(x)$의 그래프가 그림과 같을 때(아래로 볼록한 포물선 $y=f(x)$는 $x$축과 두 점 $(-2, 0)$, $(0, 0)$에서 만나고, 위로 볼록한 포물선 $y=g(x)$는 $y=f(x)$와 두 점 $(-4, f(-4))$, $(0, 0)$에서 만나며 $-4<x<0$에서 $g(x)>f(x)$이다), 부등식 $0<f(x)<g(x)$를 만족시키는 정수 $x$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$-3$",
    "solution": "그래프에서 아래로 볼록한 $y=f(x)$가 $x$축과 $(-2, 0)$, $(0, 0)$에서 만나므로 $f(x)>0$인 범위는\n$$x<-2 \\quad \\text{또는} \\quad x>0$$\n이다. 또한 $f(x)<g(x)$인 범위는 $-4<x<0$이다.\n따라서 $0<f(x)<g(x)$를 만족시키는 $x$의 범위는 두 조건의 공통부분인 $-4<x<-2$이고, 이 범위에 속하는 정수 $x$는 $-3$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 이차함수 y=f(x), y=g(x)의 교점 및 x절편 개형 그래프는 축척 없는 개형 작도 명세로 관리함",
      "constructionSpec": {
        "type": "two_parabolas_intersection",
        "f": {
          "opens": "up",
          "xIntercepts": [
            -2,
            0
          ]
        },
        "g": {
          "opens": "down",
          "intersectionsWithF": [
            -4,
            0
          ]
        },
        "notes": "아래로 볼록한 y=f(x)는 (-2,0), (0,0)을 지나고, 위로 볼록한 y=g(x)는 y=f(x)와 x=-4, x=0에서 만나며 -4<x<0에서 g(x)가 위에 있도록 그린다."
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 포물선 그래프의 위치 관계로 연립부등식 해를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편과 두 포물선 교점을 $(-2, 0), (-4, f(-4))$로 재설계해 새로운 구간 $-4<x<-2$의 정수를 찾게 했다.",
    "level": "중",
    "primaryMethod": "그래프에서 $f(x)>0$($x<-2$ 또는 $x>0$)과 $f(x)<g(x)$($-4<x<0$)의 공통부분 $-4<x<-2$를 구해 정수 $-3$을 찾는다.",
    "decisiveStep": "두 포물선의 교점 구간과 $x$축 위쪽 구간의 교집합에서 유일한 정수 $-3$을 읽는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 두 이차함수 그래프 교점·부호 연립부등식"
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
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "부등식 $0<f(x)<g(x)$를 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "f(x)>0과 f(x)<g(x)의 공통 구간을 그래프로 판독함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $y=f(x)$, $y=g(x)$의 그래프가"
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
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 최대·최소 활용",
    "tags": [
      "단답형",
      "이차함수",
      "최댓값"
    ],
    "content": "서답형 4. 원가가 $400$원인 연필을 $500$원에 팔면 하루에 $400$개가 팔리고, 판매 가격을 $10$원 올릴 때마다 하루에 $20$개씩 덜 팔린다. 하루의 이익이 최대가 되도록 하는 연필 한 개의 판매 가격을 구하시오. [5점]",
    "choices": [],
    "answer": "$550$원",
    "solution": "판매 가격을 $500+10x$원이라 하면 개당 이익은 $(500+10x)-400=100+10x$원이고 하루 판매량은 $400-20x$개이다. ($-10<x<20$)\n하루의 이익을 $P(x)$원이라 하면\n$$P(x)=(100+10x)(400-20x)=200(10+x)(20-x)=-200(x-5)^2+45000$$\n따라서 $x=5$일 때 하루의 이익이 최대가 되므로 구하는 판매 가격은 $500+10\\times 5=550$원이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "판매 가격 인상에 따른 하루 이익을 이차함수로 모델링해 최댓값을 구하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 식 세우기와 대칭축 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원가, 기준 가격, 판매량 감소 폭($10$원당 $20$개)을 전면 재설계해 새로운 이익 최대 가격을 구하게 했다.",
    "level": "중",
    "primaryMethod": "가격을 $500+10x$원으로 두고 이익 $P(x)=(100+10x)(400-20x)$의 대칭축 $x=5$를 구한다.",
    "decisiveStep": "두 일차식의 근 $-10$과 $20$의 중점 $x=5$가 최댓값 지점임을 이용해 판매 가격 $550$원을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-171(DIRECT_ACTIVE): 판매 가격과 이익 최대화 이차함수 활용"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "따라서 $x=5$일 때 하루의 이익이 최대가 되므로"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "P(x)=(100+10x)(400-20x)=200(10+x)(20-x)",
            "evidenceType": "IMPLIED",
            "justification": "개당 이익과 판매량의 곱을 이차함수로 나타내어 대칭축에서 최댓값을 구함"
          }
        ],
        "given": [],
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "연립이차방정식",
    "tags": [
      "서술형",
      "연립이차방정식",
      "인수분해"
    ],
    "content": "서답형 5. 연립방정식 $\\begin{cases}x^2-4y^2=0\\\\2x^2-3xy+y^2=18\\end{cases}$의 해 중 $a>0, b>0$인 해를 $x=a$, $y=b$라 할 때, $a+b$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$3\\sqrt{6}$",
    "solution": "첫 번째 방정식을 인수분해하면 $(x-2y)(x+2y)=0$이므로 $x=2y$ 또는 $x=-2y$이다.\n$a>0, b>0$이므로 $x$와 $y$는 부호가 같아야 하고, 따라서 $x=2y$만 가능하다.\n$x=2y$를 두 번째 방정식에 대입하면\n$$2(2y)^2-3(2y)y+y^2=8y^2-6y^2+y^2=3y^2=18$$\n$$y^2=6$$\n$b>0$이므로 $y=b=\\sqrt{6}$이고, $x=a=2\\sqrt{6}$이다.\n따라서 $a+b=2\\sqrt{6}+\\sqrt{6}=3\\sqrt{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상수항이 0인 이차방정식을 인수분해하여 연립이차방정식을 푸는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 인수분해, 양수 부호 조건 필터링, 대입 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2-y^2=0$을 $x^2-4y^2=0$으로 비대칭화하여 $a=2b$ 비율의 양수해 합을 구하게 했다.",
    "level": "중상",
    "primaryMethod": "$x^2-4y^2=0$을 인수분해한 뒤 $a>0, b>0$ 조건으로 $x=2y$만 취하여 두 번째 식에 대입한다.",
    "decisiveStep": "$x=-2y$는 $x, y$의 부호가 반대이므로 $a>0, b>0$ 조건에 어긋남을 명시한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "high1.json H1-RPM-174(DIRECT_ACTIVE): x^2-4y^2=0 연립이차방정식 양수해 합"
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
            "term": "실수",
            "src": "solution",
            "quote": "$b>0$이므로 $y=b=\\sqrt{6}$이고"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "첫 번째 방정식을 인수분해하면 $(x-2y)(x+2y)=0$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "첫 식을 일차식으로 인수분해해 둘째 식에 대입함"
          }
        ],
        "given": [
          {
            "term": "연립이차방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}x^2-4y^2=0\\\\2x^2-3xy+y^2=18\\end{cases}$의"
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
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "다항식 나눗셈과 정수근",
    "tags": [
      "서술형",
      "다항식",
      "나머지",
      "인수분해",
      "정수"
    ],
    "content": "서답형 6. 최고차항의 계수가 $1$인 다항식 $f(x)$가 다음 두 조건을 만족시킨다. [7점]\n(가) 다항식 $f(x)$를 다항식 $g(x)$로 나눈 몫과 나머지는 모두 $g(x)-x^2$이다.\n(나) 방정식 $f(x)=0$은 서로 다른 세 정수근 $2, \\alpha, \\beta$를 가진다.\n$\\alpha, \\beta$의 값을 구하는 과정과 정답을 서술하시오. (단, $\\alpha>\\beta$)",
    "choices": [],
    "answer": "$\\alpha=7,\\ \\beta=-3$",
    "solution": "조건 (가)에 의하여\n$$f(x)=g(x)\\{g(x)-x^2\\}+\\{g(x)-x^2\\}=\\{g(x)+1\\}\\{g(x)-x^2\\}$$\n나머지 $g(x)-x^2$의 차수는 나누는 식 $g(x)$의 차수보다 작아야 하므로, $g(x)$의 최고차항은 $x^2$이어야 한다. (만약 $\\deg g>2$이면 나머지의 차수가 $\\deg g$와 같고, $\\deg g<2$이면 나머지의 차수가 $2$가 되어 모순이다.)\n따라서 $g(x)=x^2+ax+b$라 놓으면 $g(x)-x^2=ax+b$이고,\n$$f(x)=(x^2+ax+b+1)(ax+b)$$\n$f(x)$의 최고차항의 계수가 $1$이므로 $a=1$이다. 즉 $f(x)=(x^2+x+b+1)(x+b)$이다.\n조건 (나)에서 $f(2)=0$이므로:\n(i) $2+b=0$이면 $b=-2$이고 $x^2+x-1=0$의 근이 정수가 아니므로 조건 (나)에 모순이다.\n(ii) $2^2+2+b+1=0$이면 $b=-7$이고, $f(x)=(x^2+x-6)(x-7)=(x-2)(x+3)(x-7)$이므로 세 근이 $2, -3, 7$로 서로 다른 세 정수이다.\n$\\alpha>\\beta$이므로 $\\alpha=7$, $\\beta=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈의 차수 조건으로 g(x)를 결정하고 정수근 조건으로 미지수를 구하는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 모순 논증, 최고차항 계수 결정, f(2)=0 경우 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫과 나머지를 $g(x)-x^2$로, 주어진 근을 $2$로 바꾸어 새로운 정수근 $-3, 7$을 도출하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "나머지 차수 조건으로 $g(x)=x^2+ax+b$임을 보이고 최고차항 계수 $1$에서 $a=1$을 얻은 뒤 $f(2)=0$을 푼다.",
    "decisiveStep": "나머지 $g(x)-x^2$의 차수가 $\\deg g$보다 작기 위해 $g(x)$가 최고차항 계수 $1$인 이차식이어야 함을 논증한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "나머지정리와 인수분해",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-143(FAMILY_ACTIVE): 나눗셈 차수 조건과 정수근 결합 서술형"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지는 모두 $g(x)-x^2$이다."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "f(x)=(x^2+x-6)(x-7)=(x-2)(x+3)(x-7)",
            "evidenceType": "IMPLIED",
            "justification": "차수 조건으로 g(x)를 결정한 뒤 f(2)=0에서 삼차식을 인수분해함"
          }
        ],
        "given": [
          {
            "term": "최고차항",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 다항식 $f(x)$가"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 다항식 $g(x)$로 나눈"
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
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "분할과 분배 경우의 수",
    "tags": [
      "서술형",
      "조합",
      "순열",
      "경우분류"
    ],
    "content": "서답형 7. 서로 다른 종류의 음료 $3$개와 같은 종류의 빵 $3$개를 $5$명의 학생에게 나누어 주려고 한다. 아무것도 받지 못하는 학생이 없도록 음료와 빵을 나누어 주는 경우의 수를 다음 물음의 조건에 따라 구하는 과정과 정답을 서술하시오. [총 7점]\n(1) $1$명의 학생이 빵을 $2$개 받는 경우 [2점]\n(2) $1$명의 학생이 음료 $1$개와 빵 $1$개를 받는 경우 [2점]\n(3) $1$명의 학생이 음료 $2$개를 받는 경우 [3점]",
    "choices": [],
    "answer": "(1) $120$, (2) $180$, (3) $60$",
    "solution": "물건이 총 $6$개이고 학생이 $5$명이므로 아무도 받지 못하는 학생이 없으려면 $1$명이 $2$개를 받고 나머지 $4$명은 각각 $1$개씩 받아야 한다.\n(1) 빵 $2$개를 받을 학생 $1$명을 고르는 경우는 $5$가지이고, 남은 빵 $1$개를 받을 학생을 나머지 $4$명 중 고르는 경우는 $4$가지, 남은 학생 $3$명에게 서로 다른 음료 $3$개를 나누어 주는 경우는 $3!=6$가지이다.\n따라서 $5\\times 4\\times 6=120$가지이다.\n(2) 음료 $1$개와 빵 $1$개를 받을 학생을 고르는 경우는 $5$가지, 그 학생이 받을 음료를 고르는 경우는 $3$가지이다. 남은 $4$명의 학생 중 남은 빵 $2$개를 $1$개씩 받을 학생 $2$명을 고르는 경우는 ${}_4\\mathrm{C}_2=6$가지, 남은 학생 $2$명에게 남은 음료 $2$개를 나누어 주는 경우는 $2!=2$가지이다.\n따라서 $5\\times 3\\times 6\\times 2=180$가지이다.\n(3) 음료 $2$개를 받을 학생을 고르는 경우는 $5$가지, 그 학생이 받을 음료 $2$개를 고르는 경우는 ${}_3\\mathrm{C}_2=3$가지이다. 남은 $4$명 중 남은 음료 $1$개를 받을 학생을 고르는 경우는 $4$가지, 나머지 $3$명에게 같은 빵 $3$개를 $1$개씩 주는 경우는 $1$가지이다.\n따라서 $5\\times 3\\times 4\\times 1=60$가지이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "서로 다른 3개와 같은 3개 물건을 5명에게 빈 사람 없이 나누어 주는 경우를 세는 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "2개 받는 학생의 구성별 경우 분류와 조합·순열 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "총 물건 $6$개와 학생 $5$명 분배로 규모를 바꾸어 새로운 소문항 분배 값을 계산하게 한 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "총 $6$개를 $5$명에게 빈 사람 없이 나누므로 $(2, 1, 1, 1, 1)$ 배분임을 파악하고 (1), (2), (3)의 경우를 순차 계산한다.",
    "decisiveStep": "서로 다른 음료와 같은 빵의 구별 여부를 정확히 반영하여 조합과 순열을 적용한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 서로 다른 음료 3개와 같은 빵 3개의 5명 분배"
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
            "quote": "아무도 받지 못하는 학생이 없으려면 $1$명이 $2$개를 받고 나머지 $4$명은 각각 $1$개씩 받아야 한다."
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "남은 빵 $2$개를 $1$개씩 받을 학생 $2$명을 고르는 경우는 ${}_4\\mathrm{C}_2=6$가지",
            "evidenceType": "IMPLIED",
            "justification": "같은 빵 분배는 조합, 서로 다른 음료 분배는 순열로 계산함"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": ""
  }
];
