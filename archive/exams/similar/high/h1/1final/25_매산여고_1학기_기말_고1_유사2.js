window.examTitle = "25_매산여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "25_매산여고_1학기_기말_고1_유사2";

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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": null,
    "category": "해가 주어진 이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "계수"
    ],
    "content": "이차부등식 $x^2-ax+b\\le 0$의 해가 $-1\\le x\\le 6$일 때, 실수 $a, b$에 대하여 $a+b$의 값은? [3.5점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$5$",
      "$11$"
    ],
    "answer": "②",
    "solution": "해가 $-1\\le x\\le 6$이고 최고차항 계수가 $1$인 이차부등식은 $(x+1)(x-6)\\le 0$이다.\n좌변을 전개하면 $x^2-5x-6\\le 0$이므로 $-a=-5 \\implies a=5$, $b=-6$이다.\n따라서 $a+b=5+(-6)=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "해가 주어진 이차부등식의 계수를 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해식 전개와 계수 비교만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식의 해를 구하던 원형에서 해 $-1\\le x\\le 6$을 주고 계수 합 $a+b$를 역산하도록 전환했다.",
    "level": "하",
    "primaryMethod": "해 $-1\\le x\\le 6$으로부터 $(x+1)(x-6)\\le 0$을 세워 전개한 뒤 계수 $a, b$를 비교해 더한다.",
    "decisiveStep": "$(x+1)(x-6)=x^2-5x-6$에서 부호에 유의해 $a=5, b=-6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "이차부등식",
      "l4": "해가 주어진 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_INEQ_BASIC",
      "templateKey": "TPL_H1_QUAD_SOL_TO_COEFF_SUM",
      "why": "high1.json H1-RPM-168: 이차부등식을 푸는 방향에서 해를 주고 계수 합을 역산하는 방향으로 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식 $x^2-ax+b\\le 0$"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "-a=-5 \\implies a=5$, $b=-6$",
            "evidenceType": "IMPLIED",
            "justification": "해로부터 만든 이차식의 계수를 비교해 미정계수를 결정"
          }
        ],
        "given": [
          {
            "term": "등호조건",
            "src": "stem",
            "quote": "-1\\le x\\le 6"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산여고_1학기_기말_고1_유사2/q01-solution.svg",
    "solutionImageAlt": "포물선이 x축에 닿거나 그 아래에 있는 부분만 진하게 표시했다. x=−1과 6이 두 근이고 두 끝도 해에 포함된다.",
    "solutionImageCaption": "포물선이 x축에 닿거나 그 아래에 있는 부분만 진하게 표시했다. x=−1과 6이 두 근이고 두 끝도 해에 포함된다."
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": null,
    "category": "켤레복소수와 곱셈공식",
    "tags": [
      "객관식",
      "복소수",
      "세제곱의 합"
    ],
    "content": "두 복소수 $\\alpha=1-3i$, $\\beta=1+3i$에 대하여 $\\alpha^3+\\beta^3$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$-52$",
      "$-48$",
      "$-12$",
      "$52$",
      "$68$"
    ],
    "answer": "①",
    "solution": "두 복소수는 서로 켤레복소수이므로 $\\alpha+\\beta=(1-3i)+(1+3i)=2$, $\\alpha\\beta=(1-3i)(1+3i)=1+9=10$이다.\n따라서 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=2^3-3\\times 10\\times 2=8-60=-52$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수의 합과 곱으로 세제곱의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 인수분해 식 $\\alpha^2\\beta+\\beta^2\\alpha$에서 곱셈공식 변형이 필요한 $\\alpha^3+\\beta^3$으로 식을 발전시켰다.",
    "level": "하",
    "primaryMethod": "$\\alpha+\\beta=2$, $\\alpha\\beta=10$을 구한 뒤 곱셈공식 변형 $(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에 대입한다.",
    "decisiveStep": "$(1-3i)(1+3i)=1+9=10$과 $8-60=-52$ 부호를 정확히 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수와 이차방정식",
      "l3": "복소수와 그 연산",
      "l4": "켤레복소수와 세제곱 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CONJUGATE_SYM_VAL",
      "templateKey": "TPL_H1_CONJUGATE_CUBE_SUM",
      "why": "high1.json H1-RPM-094: a^2b+ab^2에서 세제곱 합 a^3+b^3으로 곱셈공식 변형을 한 단계 확장"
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
            "quote": "2^3-3\\times 10\\times 2=8-60=-52"
          }
        ],
        "method": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "\\alpha\\beta=(1-3i)(1+3i)=1+9=10",
            "evidenceType": "IMPLIED",
            "justification": "켤레복소수의 합과 곱을 구해 대칭식에 대입"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "solution",
            "quote": "\\alpha+\\beta=(1-3i)+(1+3i)=2"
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": null,
    "category": "삼차방정식의 켤레근",
    "tags": [
      "객관식",
      "삼차방정식",
      "켤레근"
    ],
    "content": "방정식 $x^3+ax^2+bx-26=0$의 한 근이 $3+2i$일 때, 실수 $a, b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "⑤",
    "solution": "계수가 모두 실수이므로 한 근이 $3+2i$이면 켤레복소수 $3-2i$도 근이다.\n나머지 한 실근을 $k$라 하면 세 근의 곱이 $26$이므로 $(3+2i)(3-2i)k=13k=26 \\implies k=2$이다.\n세 근이 $2, 3+2i, 3-2i$이므로 삼차방정식의 근과 계수의 관계에 의하여\n$a=-(2+(3+2i)+(3-2i))=-8$, $b=(3+2i)(3-2i)+2(3+2i+3-2i)=13+12=25$이다.\n따라서 $a+b=-8+25=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실계수 삼차방정식의 한 허근으로부터 켤레근과 나머지 실근, 두 계수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근 성질과 삼차방정식 근과 계수의 관계만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 구조를 바꾸고 허근을 $3+2i$로 변경해 실근 $k=2$와 계수 $a, b$를 구하도록 구성했다.",
    "level": "중",
    "primaryMethod": "켤레근 $3-2i$와 세 근의 곱 $13k=26$으로 실근 $k=2$를 찾은 뒤 근과 계수의 관계로 $a, b$를 구한다.",
    "decisiveStep": "이차항 계수 $a$의 부호($-$세 근의 합)를 정확히 판별해 $a=-8, b=25$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식의 켤레근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_CONJUGATE_VIETA",
      "templateKey": "TPL_H1_CUBIC_COMPLEX_ROOT_AB_V2",
      "why": "high1.json H1-RPM-143: 2ax^2 대신 ax^2으로 부호·배수 변환 및 3+2i 켤레근 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "나머지 한 실근을 $k$라 하면"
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
            "term": "합",
            "src": "solution",
            "quote": "a+b=-8+25=17"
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": null,
    "category": "순열과 조합의 계산",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "등식 ${}_{n}\\mathrm{C}_{2}+{}_{5}\\mathrm{P}_{2}=48$을 만족시키는 자연수 $n$의 값은? (단, $n\\ge 2$) [3.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "${}_{5}\\mathrm{P}_{2}=5\\times 4=20$이므로 ${}_{n}\\mathrm{C}_{2}=48-20=28$이다.\n$\\dfrac{n(n-1)}{2}=28$에서 $n(n-1)=56=8\\times 7$이므로 $n=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합과 순열의 합이 주어진 등식에서 자연수 n을 역산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의식 대입과 연속 두 자연수 곱 분해만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 순열·조합 덧셈 계산에서 합이 $48$일 때 미지수 $n$을 역산하는 방정식으로 전환했다.",
    "level": "하",
    "primaryMethod": "${}_{5}\\mathrm{P}_{2}=20$을 빼서 ${}_{n}\\mathrm{C}_{2}=28$을 얻고 $n(n-1)=56$에서 $n=8$을 찾는다.",
    "decisiveStep": "$\\dfrac{n(n-1)}{2}=28$에서 양변에 $2$를 곱해 $n(n-1)=56=8\\times 7$을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "순열과 조합 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_COMB_DEF_TF",
      "templateKey": "TPL_H1_NC2_PLUS_5P2_EQ",
      "why": "high1.json H1-RPM-194: 단순 값 계산을 n 역산 방정식으로 전환"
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
            "quote": "자연수 $n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "stem",
            "quote": "{}_{n}\\mathrm{C}_{2}+{}_{5}\\mathrm{P}_{2}=48",
            "evidenceType": "IMPLIED",
            "justification": "조합 정의식을 대입해 자연수 n 방정식을 품"
          }
        ],
        "given": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "{}_{5}\\mathrm{P}_{2}=5\\times 4=20"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": null,
    "category": "자연수 순서쌍의 개수",
    "tags": [
      "객관식",
      "경우의 수",
      "부등식"
    ],
    "content": "부등식 $2x+3y\\le 14$를 만족시키는 자연수 $x, y$의 순서쌍 $(x, y)$의 개수는? [3.8점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "④",
    "solution": "계수가 큰 $y$의 값에 따라 경우를 나눈다. ($x, y$는 자연수)\n(i) $y=1$일 때: $2x\\le 11$이므로 $x=1, 2, 3, 4, 5$의 $5$개\n(ii) $y=2$일 때: $2x\\le 8$이므로 $x=1, 2, 3, 4$의 $4$개\n(iii) $y=3$일 때: $2x\\le 5$이므로 $x=1, 2$의 $2$개\n(iv) $y=4$일 때: $2x\\le 2$이므로 $x=1$의 $1$개\n(v) $y\\ge 5$일 때: $3y\\ge 15>14$이므로 만족시키는 자연수 $x$가 없다.\n따라서 구하는 순서쌍 $(x, y)$의 개수는 $5+4+2+1=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식을 만족시키는 자연수 순서쌍의 개수를 계수가 큰 문자 기준으로 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y 값별 경우 분류와 합산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$의 계수가 $1$이던 원형에서 $2x+3y\\le 14$로 두 변수 모두 계수를 부여해 나눗셈 경계를 판별하게 했다.",
    "level": "중",
    "primaryMethod": "계수가 큰 $y=1, 2, 3, 4$로 경우를 나누어 각 경우마다 $2x\\le 14-3y$를 만족하는 자연수 $x$의 개수를 합산한다.",
    "decisiveStep": "두 변수 모두 계수가 $1$이 아닐 때 큰 계수 $3$의 문자 $y$를 기준으로 나누어 누락 없이 센다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙과 곱의 법칙",
      "l4": "일차부등식 자연수 순서쌍"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_STAIRS",
      "templateKey": "TPL_H1_2X_PLUS_3Y_LE_14_PAIRS",
      "why": "high1.json H1-RPM-189: x 계수를 1에서 2로 높여 2x+3y<=14의 자연수 해 세기"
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
            "quote": "자연수 $x, y$의 순서쌍"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "계수가 큰 $y$의 값에 따라 경우를 나눈다",
            "evidenceType": "IMPLIED",
            "justification": "계수가 큰 y의 자연수 값별로 x 개수를 분류"
          }
        ],
        "given": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "5+4+2+1=12"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산여고_1학기_기말_고1_유사2/q05-solution.svg",
    "solutionImageAlt": "자연수는 x와 y가 모두 1 이상인 격자점만 센다. 색칠한 삼각형에서 y=1,2,3,4인 행의 점은 각각 5,4,2,1개이다.",
    "solutionImageCaption": "자연수는 x와 y가 모두 1 이상인 격자점만 센다. 색칠한 삼각형에서 y=1,2,3,4인 행의 점은 각각 5,4,2,1개이다."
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
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": null,
    "category": "행렬의 일차방정식",
    "tags": [
      "객관식",
      "행렬",
      "실수배"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}1&-2\\\\ 3&4\\end{pmatrix}$, $B=\\begin{pmatrix}5&-1\\\\ 2&9\\end{pmatrix}$에 대하여 $2(X-A)=3X-B$를 만족시키는 행렬 $X$의 모든 성분의 합은? [3.8점]",
    "choices": [
      "$-3$",
      "$0$",
      "$3$",
      "$6$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$2X-2A=3X-B$를 정리하면 $X=B-2A$이다.\n$X=\\begin{pmatrix}5&-1\\\\ 2&9\\end{pmatrix}-2\\begin{pmatrix}1&-2\\\\ 3&4\\end{pmatrix}=\\begin{pmatrix}5-2&-1+4\\\\ 2-6&9-8\\end{pmatrix}=\\begin{pmatrix}3&3\\\\ -4&1\\end{pmatrix}$이다.\n따라서 행렬 $X$의 모든 성분의 합은 $3+3+(-4)+1=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차행렬방정식을 X에 대해 정리한 뒤 모든 성분의 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이항 정리와 성분별 연산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 특정 성분 $(2, 1)$ 찾기에서 괄호가 포함된 일차방정식을 정리해 모든 성분의 합을 구하도록 전환했다.",
    "level": "하",
    "primaryMethod": "$2(X-A)=3X-B$를 정리해 $X=B-2A$를 얻은 뒤 네 성분을 계산해 합한다.",
    "decisiveStep": "$(1, 2)$ 성분 $-1-(-4)=3$의 부호 계산을 정확히 처리한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 덧셈과 뺄셈",
      "l4": "일차행렬방정식 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_SUB_SUM",
      "templateKey": "TPL_H1_MATRIX_EQ_ALL_ENTRY_SUM",
      "why": "high1.json H1-RPM-200: 괄호 포함 일차방정식 정리 및 (2,1) 성분에서 모든 성분의 합으로 목표 전환"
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
            "quote": "행렬 $X$의 모든 성분의 합",
            "evidenceType": "IMPLIED",
            "justification": "행렬의 이항·실수배·뺄셈으로 X를 구함"
          }
        ],
        "given": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-1+4"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": null,
    "category": "절댓값 합 방정식과 연립방정식",
    "tags": [
      "객관식",
      "연립방정식",
      "절댓값"
    ],
    "content": "방정식 $|x^2-xy-6y^2|+|x^2+y^2-40|=0$을 만족시키는 정수 $x, y$에 대하여 $x+y$의 최댓값은? [3.9점]",
    "choices": [
      "$-8$",
      "$-4$",
      "$0$",
      "$4$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "절댓값의 합이 $0$이므로 $x^2-xy-6y^2=0$이고 $x^2+y^2-40=0$이다.\n첫째 식을 인수분해하면 $(x-3y)(x+2y)=0$이므로 $x=3y$ 또는 $x=-2y$이다.\n(i) $x=3y$일 때: $9y^2+y^2=10y^2=40 \\implies y^2=4$이므로 $y=\\pm 2$이다. 따라서 $(x, y)=(6, 2)$ 또는 $(-6, -2)$이다.\n(ii) $x=-2y$일 때: $4y^2+y^2=5y^2=40 \\implies y^2=8$이므로 정수 $y$가 존재하지 않는다.\n그러므로 가능한 정수 순서쌍은 $(6, 2), (-6, -2)$이고 $x+y$의 최댓값은 $6+2=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 절댓값의 합이 0인 조건을 연립이차방정식으로 바꾸어 x+y의 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 영 조건 분리와 인수분해, 정수 조건 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유일한 곱 $xy$를 구하던 원형에서 두 부호 쌍 중 $x+y$의 최댓값을 구하도록 목표를 전환했다.",
    "level": "중",
    "primaryMethod": "$|A|+|B|=0 \\iff A=0, B=0$으로 연립이차방정식을 세우고, $(x-3y)(x+2y)=0$의 두 경우 중 정수해를 갖는 $(6,2), (-6,-2)$에서 $x+y$의 최댓값을 고른다.",
    "decisiveStep": "$y^2=8$에서 정수 $y$가 없음을 배제하고 $(6, 2)$와 $(-6, -2)$ 중 최댓값 $8$을 선택한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "절댓값 합=0 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_QUAD_EQ",
      "templateKey": "TPL_H1_ABS_SUM_ZERO_INT_MAX_SUM",
      "why": "high1.json H1-RPM-151: 단일 값 xy에서 두 정수 쌍 중 x+y의 최댓값으로 목표 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$x+y$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-3y)(x+2y)=0",
            "evidenceType": "IMPLIED",
            "justification": "동차 이차식을 인수분해해 일차 관계식을 도출"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|x^2-xy-6y^2|+|x^2+y^2-40|=0"
          }
        ],
        "condition": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "$x=3y$일 때"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산여고_1학기_기말_고1_유사2/q07-solution.svg",
    "solutionImageAlt": "두 절댓값이 모두 0이면 원과 두 직선의 교점 중 하나이다. 직선 l의 교점 A,B만 두 좌표가 정수이고, 직선 m의 두 교점은 정수 좌표가 아니다.",
    "solutionImageCaption": "두 절댓값이 모두 0이면 원과 두 직선의 교점 중 하나이다. 직선 l의 교점 A,B만 두 좌표가 정수이고, 직선 m의 두 교점은 정수 좌표가 아니다."
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": null,
    "category": "연립부등식의 자연수해",
    "tags": [
      "객관식",
      "연립부등식",
      "자연수"
    ],
    "content": "연립부등식 $\\begin{cases} x^2-5x+4>0\\\\ 3x-a<3\\end{cases}$을 만족시키는 자연수 $x$가 $3$개가 되도록 하는 실수 $a$의 값의 범위는? [4.1점]",
    "choices": [
      "$18<a\\le 21$",
      "$18\\le a<21$",
      "$15<a\\le 18$",
      "$21<a\\le 24$",
      "$18\\le a\\le 21$"
    ],
    "answer": "①",
    "solution": "첫째 부등식은 $(x-1)(x-4)>0$이므로 $x<1$ 또는 $x>4$이다.\n$x<1$을 만족시키는 자연수는 없으므로 가능한 자연수 $x$는 $5, 6, 7, 8, \\ldots$이다.\n둘째 부등식은 $3x<a+3$에서 $x<\\dfrac{a+3}{3}$이다.\n연립부등식을 만족시키는 자연수 $x$가 $3$개이려면 그 자연수는 $5, 6, 7$이어야 하므로 $7<\\dfrac{a+3}{3}\\le 8$이어야 한다.\n각 변에 $3$을 곱하면 $21<a+3\\le 24$이므로 구하는 범위는 $18<a\\le 21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식과 일차부등식 연립에서 자연수해 3개 조건으로 매개변수 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "자연수해 목록 확정과 상한 등호 경계 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수해 $2$개 조건을 $3$개로, 일차항 계수를 $3$으로 바꾸어 경계 $18<a\\le 21$을 판정하게 했다.",
    "level": "중",
    "primaryMethod": "$x>4$에서 자연수해가 $5, 6, 7$이 되도록 $7<\\dfrac{a+3}{3}\\le 8$의 양 끝 등호 포함 여부를 판정한다.",
    "decisiveStep": "$\\dfrac{a+3}{3}=8$일 때 $x<8$이 되어 $7$까지 정확히 $3$개가 포함되므로 오른쪽에만 등호가 들어간다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립이차부등식",
      "l4": "자연수해 개수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHAIN_INEQ_INT_COUNT",
      "templateKey": "TPL_H1_QUAD_LIN_3NAT_SOLS",
      "why": "high1.json H1-RPM-173: 자연수해 2개에서 3개로 바꾸고 일차부등식 계수를 3으로 변경"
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
            "quote": "자연수 $x$가 $3$개가 되도록"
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
            "term": "인수분해",
            "src": "solution",
            "quote": "(x-1)(x-4)>0"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "7<\\dfrac{a+3}{3}\\le 8"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산여고_1학기_기말_고1_유사2/q08-solution.svg",
    "solutionImageAlt": "첫째 부등식은 포물선이 x축 위에 있는 부분이다. 자연수는 5부터 가능하다. 둘째 부등식의 경계는 7보다 커야 7을 포함하며, 8 이하여야 8을 제외한다.",
    "solutionImageCaption": "첫째 부등식은 포물선이 x축 위에 있는 부분이다. 자연수는 5부터 가능하다. 둘째 부등식의 경계는 7보다 커야 7을 포함하며, 8 이하여야 8을 제외한다."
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
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": null,
    "category": "치환을 이용한 사차방정식",
    "tags": [
      "객관식",
      "사차방정식",
      "허근"
    ],
    "content": "사차방정식 $(x^2+2x)^2-2(x^2+2x)-15=0$의 한 허근을 $\\alpha$라 할 때, $(\\alpha+1)^2$의 값은? [4.0점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$t=x^2+2x$로 치환하면 $t^2-2t-15=(t-5)(t+3)=0$이므로 $x^2+2x=5$ 또는 $x^2+2x=-3$이다.\n(i) $x^2+2x-5=0$의 판별식 $\\dfrac{D_1}{4}=1+5=6>0$이므로 두 근은 모두 실근이다.\n(ii) $x^2+2x+3=0$의 판별식 $\\dfrac{D_2}{4}=1-3=-2<0$이므로 두 근은 모두 허근이다.\n따라서 한 허근 $\\alpha$는 $\\alpha^2+2\\alpha=-3$을 만족시키므로 $(\\alpha+1)^2=\\alpha^2+2\\alpha+1=-3+1=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공통부분 치환 후 판별식으로 허근이 나오는 이차식을 가려내어 (a+1)^2을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 인수분해와 판별식 판별, 완전제곱 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환된 식 $\\alpha^2+2\\alpha$ 자체를 묻지 않고 완전제곱식 $(\\alpha+1)^2$의 값을 묻도록 목표를 전환했다.",
    "level": "중",
    "primaryMethod": "$t=x^2+2x$로 치환해 $t=5, -3$을 얻고, 판별식 $D<0$인 $x^2+2x=-3$에서 $(\\alpha+1)^2=-3+1$을 계산한다.",
    "decisiveStep": "두 인수 중 어느 쪽이 허근을 갖는지 판별식으로 확인한 뒤 $(\\alpha+1)^2=\\alpha^2+2\\alpha+1$로 변환한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "치환 사차방정식의 허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_QUARTIC_SUB_IMAG_SQUARE",
      "why": "high1.json H1-RPM-142: a^2-3a 대신 완전제곱식 (a+1)^2의 값을 구하도록 목표 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D_2}{4}=1-3=-2<0$"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(t-5)(t+3)=0",
            "evidenceType": "IMPLIED",
            "justification": "공통부분 치환 후 이차식을 인수분해"
          }
        ],
        "given": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "\\alpha^2+2\\alpha+1=-3+1=-2"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산여고_1학기_기말_고1_유사2/q09-solution.svg",
    "solutionImageAlt": "치환값 5의 수평선은 포물선과 두 번 만나지만 −3의 수평선은 꼭짓점보다 아래라 실수 교점이 없다. 허근은 치환값 −3에서 나온다.",
    "solutionImageCaption": "치환값 5의 수평선은 포물선과 두 번 만나지만 −3의 수평선은 꼭짓점보다 아래라 실수 교점이 없다. 허근은 치환값 −3에서 나온다."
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": null,
    "category": "삼차방정식 허근 식의 값",
    "tags": [
      "객관식",
      "이차방정식",
      "복소수"
    ],
    "content": "이차방정식 $x^2-2x+4=0$의 한 허근을 $\\omega$라 할 때, $\\dfrac{\\omega^5}{16}-\\dfrac{8}{\\omega^2}$의 값은? [4.0점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$\\omega^2-2\\omega+4=0$의 양변에 $\\omega+2$를 곱하면 $\\omega^3+8=0$이므로 $\\omega^3=-8$이다.\n따라서 $\\dfrac{\\omega^5}{16}=\\dfrac{\\omega^3\\cdot \\omega^2}{16}=\\dfrac{-8\\omega^2}{16}=-\\dfrac{\\omega^2}{2}$이고, $\\dfrac{8}{\\omega^2}=\\dfrac{-\\omega^3}{\\omega^2}=-\\omega$이다.\n그러므로 구하는 식의 값은 $-\\dfrac{\\omega^2}{2}-(-\\omega)=\\dfrac{-\\omega^2+2\\omega}{2}$이다.\n$\\omega^2-2\\omega=-4$이므로 $-\\omega^2+2\\omega=4$이고, 따라서 $\\dfrac{4}{2}=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^2-2x+4=0의 허근에 대해 w^3=-8을 이용해 분수식을 차수 축소하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "w^3=-8 도출과 차수 축소, 이차식 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2+2x+4=0$($\\omega^3=8$)을 $x^2-2x+4=0$($\\omega^3=-8$)으로 바꾸고 분수항 차수를 $\\omega^5, \\omega^{-2}$로 변형했다.",
    "level": "중",
    "primaryMethod": "$(\\omega+2)(\\omega^2-2\\omega+4)=\\omega^3+8=0$에서 $\\omega^3=-8$을 얻고 두 분수항을 차수 축소해 $-\\omega^2+2\\omega=4$를 대입한다.",
    "decisiveStep": "$\\dfrac{8}{\\omega^2}=\\dfrac{-\\omega^3}{\\omega^2}=-\\omega$로 분모를 없애고 빼기 부호에 유의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "w^3=-8 허근 차수 축소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_OMEGA_CUBED_MINUS8_FRAC",
      "why": "high1.json H1-RPM-142: w^3=8에서 w^3=-8로 부호를 바꾸고 5제곱·-2제곱 분수식으로 변형"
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
            "quote": "\\omega^2-2\\omega=-4$이므로"
          }
        ],
        "method": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "양변에 $\\omega+2$를 곱하면 $\\omega^3+8=0$",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 합 공식을 유도해 고차항과 분수항을 축소"
          }
        ],
        "given": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-\\dfrac{\\omega^2}{2}-(-\\omega)"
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": null,
    "category": "이웃하는 순열과 교대 순열",
    "tags": [
      "객관식",
      "순열",
      "교대 순열"
    ],
    "content": "남자 $3$명과 여자 $3$명을 일렬로 세울 때, 여자 $3$명이 모두 이웃하여 서는 경우의 수를 $a$, 남자와 여자가 교대로 서는 경우의 수를 $b$라 하자. 이때 $a-b$의 값은? [3.9점]",
    "choices": [
      "$36$",
      "$72$",
      "$108$",
      "$144$",
      "$216$"
    ],
    "answer": "②",
    "solution": "여자 $3$명이 모두 이웃하여 서는 경우의 수는 여자 $3$명을 하나로 묶어 남자 $3$명과 함께 배열하는 $4!$에 묶음 내부 배열 $3!$을 곱한 것이므로 $a=4!\\times 3!=24\\times 6=144$이다.\n남자와 여자가 교대로 서는 경우의 수는 (남-여-남-여-남-여) 또는 (여-남-여-남-여-남)의 $2$가지 배치 형태마다 각각 남녀를 배열하는 $3!\\times 3!$을 곱하므로 $b=2\\times 3!\\times 3!=2\\times 6\\times 6=72$이다.\n따라서 $a-b=144-72=72$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이웃하는 순열의 수와 교대 순열의 수의 차를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "묶기 순열과 교대 배치 순열 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 '남자 불이웃' 조건을 '남녀 교대 서기'로 전환해 동수 교대 배치의 $2$배수를 적용하도록 했다.",
    "level": "중",
    "primaryMethod": "여자 $3$명 묶음 순열 $a=4!\\times 3!=144$와 남녀 동수 교대 순열 $b=2\\times 3!\\times 3!=72$를 각각 구해 뺀다.",
    "decisiveStep": "인원수가 $3$명, $3$명으로 같을 때 교대 배치가 (남 시작)과 (여 시작) $2$가지 모두 가능함을 반영한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "이웃 순열과 교대 순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_FIXED_ORDER",
      "templateKey": "TPL_H1_ADJACENT_MINUS_ALTERNATING",
      "why": "high1.json H1-RPM-193: 불이웃 조건 b를 남녀 교대 조건으로 바꾸어 2가지 시작 위치 고려 유도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "a=4!\\times 3!=24\\times 6=144"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "(남-여-남-여-남-여) 또는 (여-남-여-남-여-남)",
            "evidenceType": "IMPLIED",
            "justification": "교대 배치의 시작 성별에 따른 2가지 분할"
          }
        ],
        "given": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "b=2\\times 3!\\times 3!=2\\times 6\\times 6=72"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산여고_1학기_기말_고1_유사2/q11-solution.svg",
    "solutionImageAlt": "맨 위에서는 이웃한 여자 세 명을 한 묶음으로 센다. 아래 두 줄은 남자부터 시작하거나 여자부터 시작하는 두 교대 배치이다.",
    "solutionImageCaption": "맨 위에서는 이웃한 여자 세 명을 한 묶음으로 센다. 아래 두 줄은 남자부터 시작하거나 여자부터 시작하는 두 교대 배치이다."
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": null,
    "category": "사전식 배열",
    "tags": [
      "객관식",
      "순열",
      "자연수"
    ],
    "content": "$4$개의 숫자 $0, 1, 2, 3$을 모두 사용하여 네 자리의 자연수를 만들어 **큰 수부터** 차례로 나열할 때, $10$번째에 오는 자연수는? [3.9점]",
    "choices": [
      "$2013$",
      "$2031$",
      "$2130$",
      "$2301$",
      "$2103$"
    ],
    "answer": "⑤",
    "solution": "천의 자리에는 $0$이 올 수 없다.\n(i) $3\\square\\square\\square$ 꼴의 네 자리 자연수: $3!=6$개 ($1$번째~$6$번째)\n(ii) $2\\square\\square\\square$ 꼴의 네 자리 자연수: $3!=6$개 ($7$번째~$12$번째)\n$2\\square\\square\\square$ 꼴을 큰 수부터 나열하면 $7$번째 $2310$, $8$번째 $2301$, $9$번째 $2130$, $10$번째 $2103$이다.\n따라서 $10$번째에 오는 자연수는 $2103$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "0을 포함한 4개 숫자로 만든 네 자리 자연수를 큰 수부터 나열해 10번째 수를 찾는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "천의 자리별 개수 합산과 내림차순 나열만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "작은 수부터 세던 원형에서 '큰 수부터' 나열할 때 $10$번째 수를 찾도록 배열 방향을 반전했다.",
    "level": "중",
    "primaryMethod": "$3\\square\\square\\square$($6$개) 다음 $2\\square\\square\\square$ 구간에서 $7$번째부터 내림차순으로 $10$번째 수 $2103$을 찾는다.",
    "decisiveStep": "작은 수부터가 아닌 '큰 수부터' 나열임에 유의해 $2310, 2301, 2130, 2103$ 순서로 센다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "내림차순 사전식 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_FIXED_ORDER",
      "templateKey": "TPL_H1_4DIGIT_DESCENDING_RANK",
      "why": "high1.json H1-RPM-193: 오름차순 15번째에서 내림차순 10번째로 배열 방향 전환"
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
            "quote": "네 자리의 자연수"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "3!=6$개",
            "evidenceType": "IMPLIED",
            "justification": "천의 자리 고정 후 나머지 3자리 순열로 블록 크기 계산"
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
    "conceptClusterKey": null,
    "category": "조합과 조건 선택",
    "tags": [
      "객관식",
      "경우의 수",
      "조합"
    ],
    "content": "티셔츠 $4$종류와 바지 $5$종류 중에서 서로 다른 $4$벌을 구매하려고 할 때, 티셔츠를 적어도 $2$종류 포함하여 구매하는 경우의 수는? [4.0점]",
    "choices": [
      "$81$",
      "$76$",
      "$85$",
      "$90$",
      "$96$"
    ],
    "answer": "①",
    "solution": "구매할 $4$벌 중 티셔츠의 종류 수에 따라 경우를 나눈다.\n(i) 티셔츠 $2$종류, 바지 $2$종류: ${}_{4}\\mathrm{C}_{2}\\times {}_{5}\\mathrm{C}_{2}=6\\times 10=60$가지\n(ii) 티셔츠 $3$종류, 바지 $1$종류: ${}_{4}\\mathrm{C}_{3}\\times {}_{5}\\mathrm{C}_{1}=4\\times 5=20$가지\n(iii) 티셔츠 $4$종류, 바지 $0$종류: ${}_{4}\\mathrm{C}_{4}=1$가지\n따라서 구하는 경우의 수는 $60+20+1=81$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 종류 의류 중 한 종류를 적어도 2개 포함해 4벌을 고르는 조합을 세는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "티셔츠 개수별 경우 분류와 조합 곱셈 합산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양쪽 적어도 $1$개씩 조건에서 '티셔츠 적어도 $2$종류'로 조건을 바꾸어 개수 분할 합산을 유도했다.",
    "level": "중",
    "primaryMethod": "티셔츠 $2$벌·$3$벌·$4$벌인 경우로 나누어 ${}_{4}\\mathrm{C}_{2}{}_{5}\\mathrm{C}_{2}+{}_{4}\\mathrm{C}_{3}{}_{5}\\mathrm{C}_{1}+{}_{4}\\mathrm{C}_{4}$를 계산한다.",
    "decisiveStep": "티셔츠 $4$벌 모두 고르는 $1$가지를 빠뜨리지 않고 더한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "적어도 2개 포함 조합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMB_TWO_GROUPS",
      "templateKey": "TPL_H1_AT_LEAST_2_SHIRTS_OF_4",
      "why": "high1.json H1-RPM-194: 각 적어도 1개씩 조건에서 한 품목 적어도 2개 조건으로 전환"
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
            "quote": "{}_{4}\\mathrm{C}_{2}\\times {}_{5}\\mathrm{C}_{2}=6\\times 10=60"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "티셔츠의 종류 수에 따라 경우를 나눈다",
            "evidenceType": "IMPLIED",
            "justification": "적어도 2종류 조건을 개수별 배반 분할로 계산"
          }
        ],
        "given": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "60+20+1=81"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": null,
    "category": "행렬 거듭제곱의 주기성",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "행렬 $A=\\begin{pmatrix}2&a\\\\ 3&-1\\end{pmatrix}$이 $A^2-A+E=O$를 만족시킬 때, $A^{2026}$의 모든 성분의 합은? (단, $E$는 단위행렬, $O$는 영행렬이다.) [4.1점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$0$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$A^2=\\begin{pmatrix}2&a\\\\ 3&-1\\end{pmatrix}\\begin{pmatrix}2&a\\\\ 3&-1\\end{pmatrix}=\\begin{pmatrix}4+3a&a\\\\ 3&3a+1\\end{pmatrix}$이다.\n$A^2-A+E=\\begin{pmatrix}4+3a-2+1&a-a\\\\ 3-3&3a+1-(-1)+1\\end{pmatrix}=\\begin{pmatrix}3a+3&0\\\\ 0&3a+3\\end{pmatrix}=O$이므로 $a=-1$이다.\n한편 $A^2-A+E=O$의 양변에 $A+E$를 곱하면 $(A+E)(A^2-A+E)=A^3+E=O$이므로 $A^3=-E$, $A^6=E$이다.\n$2026=6\\times 337+4$이므로 $A^{2026}=A^4=A^3\\cdot A=-A=\\begin{pmatrix}-2&1\\\\ -3&1\\end{pmatrix}$이다.\n따라서 $A^{2026}$의 모든 성분의 합은 $-2+1+(-3)+1=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "A^2-A+E=O 조건으로 미지수 a를 결정하고 A^3=-E, A^6=E 주기로 A^2026을 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 상등으로 a 결정 후 6주기 차수 축소만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3주기 $A^2+A+E=O$를 6주기 $A^2-A+E=O$로 바꾸어 부호 반전($A^3=-E$)을 판별하게 했다.",
    "level": "중",
    "primaryMethod": "$A^2-A+E=O$에서 $a=-1$을 구하고, $A^3=-E, A^6=E$ 주기를 이용해 $A^{2026}=A^4=-A$를 계산한다.",
    "decisiveStep": "$3$주기가 아닌 $6$주기($A^3=-E$)임에 유의해 $2026\\equiv 4\\pmod 6$, 즉 $A^4=-A$임을 정확히 구한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "6주기 행렬 고차거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_POWER_PERIOD_SUM",
      "templateKey": "TPL_H1_MATRIX_6CYCLE_POW_2026",
      "why": "high1.json H1-RPM-202: 3주기(A^2+A+E=O)에서 6주기(A^2-A+E=O)로 주기 구조 발전"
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
            "quote": "A^3+E=O$이므로 $A^3=-E$"
          }
        ],
        "method": [
          {
            "term": "상등",
            "src": "solution",
            "quote": "3a+3",
            "evidenceType": "IMPLIED",
            "justification": "영행렬과 같아질 성분 조건으로 a=-1을 구함"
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": null,
    "category": "삼차방정식의 실근의 개수",
    "tags": [
      "객관식",
      "삼차방정식",
      "판별식"
    ],
    "content": "삼차방정식 $x^3+(k+1)x^2+(3k-3)x+2k-3=0$이 오직 하나의 실근(중근 포함)을 갖도록 하는 자연수 $k$의 개수는? [4.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$3$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$x=-1$을 대입하면 $-1+(k+1)-(3k-3)+2k-3=0$이므로 $x+1$을 인수로 갖는다.\n조립제법으로 인수분해하면 $(x+1)(x^2+kx+2k-3)=0$이다.\n오직 하나의 실근만 가지려면 이차방정식 $x^2+kx+2k-3=0$이 허근을 갖거나 $x=-1$을 중근으로 가져야 한다.\n(i) 허근을 갖는 경우: 판별식 $D=k^2-4(2k-3)=k^2-8k+12=(k-2)(k-6)<0$에서 $2<k<6$이므로 자연수 $k=3, 4, 5$이다.\n(ii) $x=-1$을 중근으로 갖는 경우: $k=2$를 대입하면 $(x+1)(x^2+2x+1)=(x+1)^3=0$이 되어 삼중근 $x=-1$을 가지므로 오직 하나의 실근을 갖는다.\n따라서 만족시키는 자연수 $k$는 $2, 3, 4, 5$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식을 인수분해해 허근 조건과 삼중근 예외를 함께 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 인수분해와 판별식·삼중근 확인만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 세 실근 조건을 '오직 하나의 실근'으로 반전하고 $k=2$ 삼중근 예외까지 판별하도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "$(x+1)(x^2+kx+2k-3)=0$으로 인수분해한 뒤, 이차식이 허근을 갖는 경우($D<0$)와 삼중근이 되는 $k=2$를 모두 포함한다.",
    "decisiveStep": "$k=2$일 때 $(x+1)^3=0$으로 삼중근을 가져 실근이 $x=-1$ 하나뿐임을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식 단일 실근 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_EQ_COMPLEX_ROOTS",
      "templateKey": "TPL_H1_CUBIC_SINGLE_REAL_TRIPLE_CASE",
      "why": "high1.json H1-RPM-140: 서로 다른 세 실근에서 오직 하나의 실근 조건으로 반전 및 삼중근 k=2 포함"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "오직 하나의 실근"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "조립제법으로 인수분해하면",
            "evidenceType": "IMPLIED",
            "justification": "인수정리로 일차인수 분리"
          }
        ],
        "given": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=k^2-4(2k-3)=k^2-8k+12=(k-2)(k-6)<0$"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "삼중근 $x=-1$"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산여고_1학기_기말_고1_유사2/q15-solution.svg",
    "solutionImageAlt": "가로를 k로 읽으면 판별식이 0 아래인 자연수는 3,4,5이다. 경계 2에서는 이차인수의 중근이 원래 근 −1과 겹치므로 따로 포함되고, 경계 6에서는 겹치지 않는다.",
    "solutionImageCaption": "가로를 k로 읽으면 판별식이 0 아래인 자연수는 3,4,5이다. 경계 2에서는 이차인수의 중근이 원래 근 −1과 겹치므로 따로 포함되고, 경계 6에서는 겹치지 않는다."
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
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": null,
    "category": "연립이차부등식의 정수해 개수",
    "tags": [
      "객관식",
      "연립부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases} x^2-x-6>0\\\\ 2x^2-3ax+a^2+a-2<0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $1$이 되도록 하는 실수 $a$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값은? [4.3점]",
    "choices": [
      "$3$",
      "$5$",
      "$4$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "첫째 부등식은 $(x+2)(x-3)>0$이므로 $x<-2$ 또는 $x>3$이다.\n둘째 부등식은 $(2x-a-2)(x-a+1)<0$이므로 두 경계는 $\\dfrac{a+2}{2}$와 $a-1$이다.\n$a=-3$일 때 둘째 부등식의 해는 $-4<x<-1/2$이므로 첫째 부등식까지 만족하는 정수는 $-3$ 하나이다. $a<-3$에서 $a\\le -8$이면 열린구간 $(a-1,(a+2)/2)$의 길이가 $6$ 이상이고 오른쪽 끝이 $-3$ 이하이므로 정수해가 둘 이상이다. $-8<a<-3$이면 $a-1<-4<-3<(a+2)/2$이므로 $-4,-3$이 모두 해이다. 따라서 $m=-3$이다.\n$a=8$일 때 둘째 부등식의 해는 $5<x<7$이므로 정수해는 $6$ 하나이다. $a>8$이면 열린구간 $((a+2)/2,a-1)$의 길이가 $(a-4)/2>2$이고 왼쪽 끝이 $5$보다 크므로 정수해가 둘 이상이다. 따라서 $M=8$이고 $M+m=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 크기에 따라 두 근의 대소가 바뀌는 연립이차부등식의 정수해 1개 조건을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 대소 분류와 양끝 경계 등호 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘째 이차부등식을 $2x^2-3ax+a^2+a-2<0$으로 바꾸어 경계 대소 비교와 최댓값·최솟값 경계를 새로 설계했다.",
    "level": "상",
    "primaryMethod": "$(2x-a-2)(x-a+1)<0$에서 $a<4$와 $a>4$로 구간 방향을 나눈 뒤, 음수 쪽 최솟값 $m=-3$과 양수 쪽 최댓값 $M=8$을 구한다.",
    "decisiveStep": "$a=8$일 때 $5<x<7$이 되어 정수 $6$만 포함하고 $a>8$이면 $6, 7$이 모두 포함됨을 판별해 $M=8$을 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립이차부등식",
      "l4": "매개변수 구간 반전 정수해 1개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_INEQ_NO_SOL",
      "templateKey": "TPL_H1_QUAD_PARAM_FLIP_1INT",
      "why": "high1.json H1-RPM-173: 이차항 계수 2를 도입해 2x-(a+2)와 x-(a-1)의 대소 역전을 유도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수해",
            "src": "stem",
            "quote": "정수 $x$의 개수가 $1$"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(2x-a-2)(x-a+1)<0",
            "evidenceType": "IMPLIED",
            "justification": "매개변수를 포함한 이차식을 일차인수 두 개로 인수분해"
          }
        ],
        "given": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "즉 $a<4$일 때"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-4\\le a-1<-3"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산여고_1학기_기말_고1_유사2/q16-solution.svg",
    "solutionImageAlt": "왼쪽은 a=−3에서 x<−2도 만족하는 정수 −3 하나만 남는다. 오른쪽은 a=8에서 5와 7이 열린 끝점이므로 정수 6만 남는다.",
    "solutionImageCaption": "왼쪽은 a=−3에서 x<−2도 만족하는 정수 −3 하나만 남는다. 오른쪽은 a=8에서 5와 7이 열린 끝점이므로 정수 6만 남는다."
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
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": null,
    "category": "이웃·불이웃 조건 순열",
    "tags": [
      "객관식",
      "순열",
      "같은 것이 있는 순열"
    ],
    "content": "서로 다른 흰 구슬 $4$개와 같은 종류의 검은 구슬 $4$개가 있다. $8$개의 구슬을 일렬로 나열할 때, 검은 구슬 중 $3$개는 서로 이웃하고 나머지 $1$개는 어느 검은 구슬과도 이웃하지 않도록 나열하는 경우의 수는? [4.5점]",
    "choices": [
      "$240$",
      "$360$",
      "$420$",
      "$480$",
      "$540$"
    ],
    "answer": "④",
    "solution": "서로 다른 흰 구슬 $4$개를 일렬로 나열하는 경우의 수는 $4!=24$이다.\n흰 구슬 $4$개의 양 끝과 사이사이에 생기는 $5$개의 빈자리 중에서 $2$곳을 골라 한 곳에는 검은 구슬 $3$개 묶음을, 다른 한 곳에는 나머지 검은 구슬 $1$개를 넣으면 된다.\n검은 구슬 $3$개 묶음과 $1$개는 서로 개수가 달라 구별되므로 $5$개의 빈자리에 배치하는 경우의 수는 ${}_{5}\\mathrm{P}_{2}=5\\times 4=20$이다.\n따라서 구하는 경우의 수는 $24\\times 20=480$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "서로 다른 흰 구슬 사이에 같은 검은 구슬 3개 묶음과 1개를 분리 배치하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "흰 구슬 배열 후 빈자리 순열 곱셈만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "검은 구슬 $3$개($2+1$) 구조를 $4$개($3+1$)로, 흰 구슬을 $4$개로 확장해 빈자리 순열을 적용하게 했다.",
    "level": "중",
    "primaryMethod": "서로 다른 흰 구슬 $4$개를 먼저 세우고($4!$), $5$개의 빈자리에 (검은 구슬 $3$개 묶음)과 ($1$개)를 ${}_{5}\\mathrm{P}_{2}$로 배치한다.",
    "decisiveStep": "검은 구슬 묶음의 크기($3$개 vs $1$개)가 다르므로 빈자리 선택에 순서가 있음을 ${}_{5}\\mathrm{P}_{2}$로 반영한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "묶음과 낱개 분리 배치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_FIXED_ORDER",
      "templateKey": "TPL_H1_WHITE4_BLACK3_1_SPLIT",
      "why": "high1.json H1-RPM-193: 흰 구슬 4개·검은 구슬 4개(3개 이웃+1개 분리)로 개수 및 묶음 크기 확장"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "{}_{5}\\mathrm{P}_{2}=5\times 4=20"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "24\times 20=480",
            "evidenceType": "IMPLIED",
            "justification": "흰 구슬 배열과 검은 구슬 빈자리 배치를 곱함"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$8$개의 구슬"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": null,
    "category": "조합과 집합 선택 조건",
    "tags": [
      "객관식",
      "경우의 수",
      "조합"
    ],
    "content": "어느 학교 축제에서 수학·과학 탐구반 동아리 학생들이 서로 다른 $4$개의 수학 체험과 서로 다른 $3$개의 과학 체험을 준비하였다. 두 학생 A와 B가 이 $7$개의 체험 중에서 다음 조건을 만족시키도록 체험을 선택하는 경우의 수는? [4.3점]<br><div class='note-box'>(가) A와 B는 각각 $1$개 이상의 수학 체험과 $1$개 이상의 과학 체험을 포함한 서로 다른 $3$개의 체험을 선택한다.<br>(나) A는 선택하고 B는 선택하지 않은 체험의 개수는 적어도 $1$이다.</div>",
    "choices": [
      "$780$",
      "$840$",
      "$870$",
      "$900$",
      "$930$"
    ],
    "answer": "③",
    "solution": "한 학생이 조건 (가)를 만족시키도록 $3$개의 체험을 선택하는 경우의 수는\n(i) 수학 $2$개, 과학 $1$개: ${}_{4}\\mathrm{C}_{2}\\times {}_{3}\\mathrm{C}_{1}=6\\times 3=18$가지\n(ii) 수학 $1$개, 과학 $2$개: ${}_{4}\\mathrm{C}_{1}\\times {}_{3}\\mathrm{C}_{2}=4\\times 3=12$가지\n이므로 각각 $18+12=30$가지이다.\n조건 (나)에서 A가 선택하고 B가 선택하지 않은 체험이 적어도 $1$개이려면, 두 학생 모두 $3$개씩 선택하므로 A와 B의 선택 집합이 서로 달라야 한다.\n따라서 구하는 경우의 수는 $30\\times (30-1)=30\\times 29=870$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 학생이 3개씩 고르는 조합 중 선택 집합이 일치하지 않는 경우의 수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1명의 선택 경우의 수 계산과 여사건(동일 집합 제외) 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "과학 체험을 $3$개로 늘려 두 가지 유형(수2과1, 수1과2)이 대칭적으로 나오도록 조합 구조를 발전시켰다.",
    "level": "상",
    "primaryMethod": "한 학생의 유효 선택 수 $30$가지를 구하고, 조건 (나)가 '두 선택 집합이 다름'과 동치임을 파악해 $30\times 29$를 계산한다.",
    "decisiveStep": "크기가 $3$으로 같은 두 집합에서 $A\\setminus B\ne \\emptyset$이 $A\ne B$와 동치임을 간파한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조건 (나) 여사건 집합 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMB_CAPACITY_ASSIGN",
      "templateKey": "TPL_H1_TWO_STUDENTS_DIFF_3CHOICES",
      "why": "high1.json H1-RPM-194: 과학 체험 3개로 늘려 1인당 30가지로 확장하고 집합 차 해석 적용"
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
            "quote": "{}_{4}\\mathrm{C}_{2}\times {}_{3}\\mathrm{C}_{1}=6\times 3=18"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "solution",
            "quote": "30\times (30-1)=30\times 29=870",
            "evidenceType": "IMPLIED",
            "justification": "두 학생의 선택이 완전히 같은 경우를 제외해 계산"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "서로 다른 $3$개의 체험"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산여고_1학기_기말_고1_유사2/q18-solution.svg",
    "solutionImageAlt": "각 학생이 선택하는 수가 같은 세 개이므로, 선택이 다르면 A만 고른 체험이 반드시 생긴다. 왼쪽처럼 모두 공통인 경우만 조건 (나)를 만족하지 않는다.",
    "solutionImageCaption": "각 학생이 선택하는 수가 같은 세 개이므로, 선택이 다르면 A만 고른 체험이 반드시 생긴다. 왼쪽처럼 모두 공통인 경우만 조건 (나)를 만족하지 않는다."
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": null,
    "category": "행렬의 이차관계식과 행렬곱",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "다음 조건을 만족시키는 이차 정사각행렬 $A$에 대하여 $A+A^2=\\begin{pmatrix}a&b\\\\ c&d\\end{pmatrix}$일 때, $a+b+c+d$의 값은? (단, $E$는 단위행렬이다.) [4.5점]<br><div class='note-box'>(가) $A^2=2A-3E$<br>(나) $A\\begin{pmatrix}1\\\\ 0\\end{pmatrix}=\\begin{pmatrix}3\\\\ -1\\end{pmatrix}$</div>",
    "choices": [
      "$15$",
      "$12$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "①",
    "solution": "$A=\\begin{pmatrix}p&q\\\\ r&s\\end{pmatrix}$라 하면 조건 (나)에서 $A\\begin{pmatrix}1\\\\ 0\\end{pmatrix}=\\begin{pmatrix}p\\\\ r\\end{pmatrix}=\\begin{pmatrix}3\\\\ -1\\end{pmatrix}$이므로 $p=3$, $r=-1$이다.\n조건 (가) $A^2=2A-3E$의 양변 오른쪽에 $\\begin{pmatrix}1\\\\ 0\\end{pmatrix}$을 곱하면\n$$A^2\\begin{pmatrix}1\\\\ 0\\end{pmatrix}=A\\begin{pmatrix}3\\\\ -1\\end{pmatrix}=\\begin{pmatrix}9-q\\\\ -3-s\\end{pmatrix}$$,\n$$(2A-3E)\\begin{pmatrix}1\\\\ 0\\end{pmatrix}=2\\begin{pmatrix}3\\\\ -1\\end{pmatrix}-3\\begin{pmatrix}1\\\\ 0\\end{pmatrix}=\\begin{pmatrix}3\\\\ -2\\end{pmatrix}$$\n이므로 $9-q=3 \\implies q=6$, $-3-s=-2 \\implies s=-1$이다.\n따라서 $A=\\begin{pmatrix}3&6\\\\ -1&-1\\end{pmatrix}$이고, $A+A^2=A+(2A-3E)=3A-3E=\\begin{pmatrix}6&18\\\\ -3&-6\\end{pmatrix}$이다.\n그러므로 $a+b+c+d=6+18+(-3)+(-6)=15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 이차식과 첫 번째 열벡터 조건으로 행렬 A를 복원해 A+A^2의 성분 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "열벡터 곱셈 성분 비교와 차수 축소 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준 벡터를 $\begin{pmatrix}1\\ 0\\end{pmatrix}$으로, 관계식을 $A^2=2A-3E$로 바꾸어 행렬 복원과 차수 축소를 결합했다.",
    "level": "상",
    "primaryMethod": "조건 (나)로 $A$의 $1$열을 구하고, (가)의 양변에 $\begin{pmatrix}1\\ 0\\end{pmatrix}$을 곱해 $2$열 성분 $q, s$를 결정한 뒤 $3A-3E$를 계산한다.",
    "decisiveStep": "$A^2=2A-3E$의 양변에 $\begin{pmatrix}1\\ 0\\end{pmatrix}$을 곱해 $A\begin{pmatrix}3\\ -1\\end{pmatrix}=\begin{pmatrix}3\\ -2\\end{pmatrix}$로 $2$열을 바로 구한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "이차관계식과 열벡터 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_VECTOR_CHAIN",
      "templateKey": "TPL_H1_MATRIX_QUAD_REL_COL1_VEC",
      "why": "high1.json H1-RPM-202: 2열 벡터에서 1열 벡터로 바꾸고 A^2=2A-3E 관계식으로 새 행렬 구성"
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
            "quote": "양변 오른쪽에 $\begin{pmatrix}1\\ 0\\end{pmatrix}$을 곱하면",
            "evidenceType": "IMPLIED",
            "justification": "이차관계식에 기준 열벡터를 곱해 미지 성분을 구함"
          }
        ],
        "given": [
          {
            "term": "합",
            "src": "solution",
            "quote": "6+18+(-3)+(-6)=15"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": null,
    "category": "행렬 곱셈 항등식",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "두 이차 정사각행렬 $A, B$가 $AB+BA=\\begin{pmatrix}4&-2\\\\ 1&2\\end{pmatrix}$를 만족시킨다. $B=\\begin{pmatrix}2&1\\\\ 0&-1\\end{pmatrix}$일 때, $AB^2-B^2A$의 모든 성분의 합은? [4.3점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "④",
    "solution": "$C=AB+BA=\\begin{pmatrix}4&-2\\\\ 1&2\\end{pmatrix}$라 두면\n$$CB-BC=(AB+BA)B-B(AB+BA)=AB^2+BAB-BAB-B^2A=AB^2-B^2A$$\n가 성립한다.\n직접 곱셈을 계산하면\n$CB=\\begin{pmatrix}4&-2\\\\ 1&2\\end{pmatrix}\\begin{pmatrix}2&1\\\\ 0&-1\\end{pmatrix}=\\begin{pmatrix}8&6\\\\ 2&-1\\end{pmatrix}$,\n$BC=\\begin{pmatrix}2&1\\\\ 0&-1\\end{pmatrix}\\begin{pmatrix}4&-2\\\\ 1&2\\end{pmatrix}=\\begin{pmatrix}9&-2\\\\ -1&-2\\end{pmatrix}$이다.\n따라서 $AB^2-B^2A=CB-BC=\\begin{pmatrix}-1&8\\\\ 3&1\\end{pmatrix}$이고, 모든 성분의 합은 $(-1)+8+3+1=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 A를 직접 구하지 않고 항등식 AB^2-B^2A=(AB+BA)B-B(AB+BA)를 이용하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "결합법칙 항등식 도출과 두 2x2 행렬곱 뺄셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "성분 합이 $0$으로 소거되던 원형과 달리 $B$와 $AB+BA$의 성분 합 차가 $0$이 되지 않도록 구성했다.",
    "level": "상",
    "primaryMethod": "$AB^2-B^2A=(AB+BA)B-B(AB+BA)$ 항등식을 유도해 주어진 $AB+BA$와 $B$만으로 값을 계산한다.",
    "decisiveStep": "중간항 $BAB$를 더하고 빼서 $(AB+BA)B-B(AB+BA)$로 인수분해하는 항등식을 찾아낸다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬 곱셈 항등식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_CUBE_DIFF",
      "templateKey": "TPL_H1_AB2_MINUS_B2A_NONZERO",
      "why": "high1.json H1-RPM-203: 결과가 0으로 소거되던 원형과 달리 0이 아닌 행렬 CB-BC가 나오도록 설계"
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
            "quote": "AB^2+BAB-BAB-B^2A=AB^2-B^2A"
          }
        ],
        "method": [
          {
            "term": "상등",
            "src": "solution",
            "quote": "AB^2-B^2A=CB-BC=\begin{pmatrix}-1&8\\ 3&1\\end{pmatrix}",
            "evidenceType": "IMPLIED",
            "justification": "행렬 항등식 변형 후 성분 계산"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": null,
    "category": "항상 성립하는 이차부등식과 절댓값",
    "tags": [
      "단답형",
      "이차부등식",
      "절댓값"
    ],
    "content": "<strong>단답형 1. [6점]</strong><br>모든 실수 $x$에 대하여 부등식 $x^2-(a+1)x+4\\ge 0$이 성립할 때, $a$에 대한 부등식 $2|a-3|+|a+5|<2a+15$의 해를 구하시오.",
    "choices": [],
    "answer": "$-\\dfrac{4}{3}<a\\le 3$",
    "solution": "모든 실수 $x$에 대하여 $x^2-(a+1)x+4\\ge 0$이 성립하려면 판별식 $D=(a+1)^2-16\\le 0$이어야 한다.\n$(a+1-4)(a+1+4)=(a-3)(a+5)\\le 0$이므로 $-5\\le a\\le 3$이다.\n이 범위에서 $a-3\\le 0$, $a+5\\ge 0$이므로 $|a-3|=-(a-3)=3-a$, $|a+5|=a+5$이다.\n주어진 부등식에 대입하면\n$$2(3-a)+(a+5)<2a+15 \\implies 11-a<2a+15 \\implies 3a>-4 \\implies a>-\\dfrac{4}{3}$$\n따라서 $-5\\le a\\le 3$과 $a>-\\dfrac{4}{3}$의 공통 범위는 $-\\dfrac{4}{3}<a\\le 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항상 성립하는 이차부등식으로 a의 범위를 구해 절댓값 부호를 결정한 뒤 일차부등식을 푸는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 조건 D<=0과 절댓값 부호 판정, 공통 범위 도출만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "엄격한 부등식($>0$)을 $\\ge 0$으로 바꾸고 일차항 계수 $a+1$을 도입해 반열린 구간 해가 나오도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "$D\\le 0$에서 $-5\\le a\\le 3$을 구해 $|a-3|$과 $|a+5|$의 부호를 결정한 뒤 일차부등식을 풀어 공통 범위를 구한다.",
    "decisiveStep": "판별식에서 얻은 조건 $-5\\le a\\le 3$과의 교집합을 마지막에 반드시 취해 상한 $a\\le 3$을 남긴다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "이차부등식",
      "l4": "판별식 범위와 절댓값 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ALWAYS_TRUE_INEQ",
      "templateKey": "TPL_H1_DISC_LE0_TO_ABS_INEQ",
      "why": "high1.json H1-RPM-169: 등호 포함(>=0) 판별식과 비대칭 절댓값 (a-3), (a+5) 조합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(a+1)^2-16\\le 0$"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "2|a-3|+|a+5|<2a+15",
            "evidenceType": "IMPLIED",
            "justification": "판별식 범위로 절댓값 기호 안의 부호를 결정해 전개"
          }
        ],
        "given": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-5\\le a\\le 3"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/25_매산여고_1학기_기말_고1_유사2/q21-solution.svg",
    "solutionImageAlt": "판별식 조건과 절댓값 조건의 두 범위 및 공통 부분을 수직선에 나타낸 그림.",
    "solutionImageCaption": "t=3a로 두 범위의 교집합을 읽는다."
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": null,
    "category": "행렬의 제곱과 근과 계수",
    "tags": [
      "단답형",
      "행렬",
      "근과계수"
    ],
    "content": "<strong>단답형 2. [6점]</strong><br>이차방정식 $x^2-4x+1=0$의 두 실근을 $\\alpha, \\beta$라 하자. 행렬 $A=\\begin{pmatrix}\\alpha&1\\\\ 1&\\beta\\end{pmatrix}$에 대하여 $A^2=\\begin{pmatrix}a&b\\\\ c&d\\end{pmatrix}$일 때, $a+b+c+d$의 값을 구하시오. (단, $a, b, c, d$는 상수이다.)",
    "choices": [],
    "answer": "$24$",
    "solution": "$A^2=\\begin{pmatrix}\\alpha&1\\\\ 1&\\beta\\end{pmatrix}\\begin{pmatrix}\\alpha&1\\\\ 1&\\beta\\end{pmatrix}=\\begin{pmatrix}\\alpha^2+1&\\alpha+\\beta\\\\ \\alpha+\\beta&\\beta^2+1\\end{pmatrix}$이다.\n따라서 $a=\\alpha^2+1$, $b=\\alpha+\\beta$, $c=\\alpha+\\beta$, $d=\\beta^2+1$이다.\n이차방정식 $x^2-4x+1=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=1$이므로\n$$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4^2-2\\times 1=14$$\n그러므로 $a+b+c+d=(\\alpha^2+\\beta^2+2)+2(\\alpha+\\beta)=(14+2)+2\\times 4=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 두 근을 포함한 2x2 행렬의 제곱 성분 합을 근과 계수의 관계로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬곱 전개와 근과 계수의 관계 대입만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일부 성분 합($a+b+d$)에서 전체 성분 합($a+b+c+d$)으로 목표를 전환하고 대칭행렬 성분을 새로 구성했다.",
    "level": "중",
    "primaryMethod": "$A^2$을 직접 전개해 $a+b+c+d=\u0007lpha^2+\beta^2+2+2(\u0007lpha+\beta)$로 정리하고 근과 계수의 관계를 대입한다.",
    "decisiveStep": "비대각성분 $b=c=\u0007lpha+\beta$가 모두 합산됨을 확인한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "이차방정식 근과 행렬 제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_CUBE_DIFF",
      "templateKey": "TPL_H1_SYM_MATRIX_SQ_VIETA_4SUM",
      "why": "high1.json H1-RPM-202: a+b+d에서 전체 4성분 합 a+b+c+d로 전환 및 비대각성분 1 설정"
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
            "quote": "A^2=\begin{pmatrix}\u0007lpha&1\\ 1&\beta\\end{pmatrix}\begin{pmatrix}\u0007lpha&1\\ 1&\beta\\end{pmatrix}"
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
            "term": "합",
            "src": "solution",
            "quote": "a+b+c+d=(\u0007lpha^2+\beta^2+2)+2(\u0007lpha+\beta)"
          }
        ],
        "condition": []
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
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": null,
    "category": "조건이 있는 좌석 배열 순열",
    "tags": [
      "단답형",
      "순열",
      "경우의 수"
    ],
    "content": "<strong>단답형 3. [8점]</strong><br>앞줄에 $2$개(왼쪽이 운전석), 가운데 줄에 $3$개, 뒷줄에 $2$개의 총 $7$개 좌석이 배열된 차량이 있다. 이 차량에 남자 $2$명과 여자 $2$명이 앉으려고 할 때, 다음 조건을 만족시키도록 좌석을 배정하는 모든 경우의 수를 구하시오.<br><div class='note-box'>(가) 같은 줄에는 남자와 여자가 서로 이웃하여 앉지 않는다.<br>(나) 운전석에는 반드시 여자 $1$명이 앉아야 한다.</div>",
    "choices": [],
    "answer": "$92$",
    "solution": "운전석에 앉을 여자 $1$명을 고르는 방법은 $2$가지이다. 운전석 옆의 앞줄 조수석에는 조건 (가)에 의해 남자가 앉을 수 없다.\n(i) 앞줄 조수석에 나머지 여자 $1$명이 앉는 경우: 남자 $2$명은 가운데 줄 $3$석과 뒷줄 $2$석의 총 $5$석 중 $2$곳에 자유롭게 앉을 수 있으므로 ${}_{5}\\mathrm{P}_{2}=5\\times 4=20$가지이다. 따라서 $2\\times 20=40$가지이다.\n(ii) 앞줄 조수석이 비어 있는 경우: 나머지 여자 $1$명과 남자 $2$명이 가운데 줄($3$석)과 뒷줄($2$석)의 $5$석에 남녀가 이웃하지 않도록 앉아야 한다. 여자의 위치에 따라 분류하면\n- 여자가 가운데 줄 양 끝 $2$석 중 한 곳에 앉는 경우($2$가지): 옆 자리 $1$석을 제외한 $3$석에 남자 $2$명이 앉으므로 ${}_{3}\\mathrm{P}_{2}=6$가지, 즉 $2\\times 6=12$가지\n- 여자가 가운데 줄 가운데 좌석에 앉는 경우($1$가지): 양옆 $2$석을 제외한 뒷줄 $2$석에 남자 $2$명이 앉으므로 $2!=2$가지\n- 여자가 뒷줄 $2$석 중 한 곳에 앉는 경우($2$가지): 뒷줄 나머지 $1$석을 제외한 가운데 줄 $3$석에 남자 $2$명이 앉으므로 ${}_{3}\\mathrm{P}_{2}=6$가지, 즉 $2\\times 6=12$가지\n따라서 (ii)의 경우는 $2\\times (12+2+12)=52$가지이다.\n그러므로 구하는 모든 경우의 수는 $40+52=92$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "앞줄 2석(운전석 포함), 가운데 줄 3석, 뒷줄 2석의 차량 좌석 배치도는 기하/그래프 엔진 지원 대상이 아니므로 발문에 줄별 좌석 구조를 텍스트로 완결히 명시함",
      "constructionSpec": "세 줄로 배치된 직사각형 좌석 도식: 1열(앞줄) 2좌석(왼쪽 운전석 핸들 아이콘), 2열(가운데 줄) 3좌석, 3열(뒷줄) 2좌석을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조수석 착석 여부와 가운데 줄 3석의 중앙/양끝 위치 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 2-2-3 좌석을 2-3-2로 바꾸고 운전석에 여자 $1$명을 고정해 가운데 $3$석의 중앙·양끝 이웃 차이를 판별하게 했다.",
    "level": "최상",
    "primaryMethod": "운전석에 여자 $1$명을 고정($2$가지)한 뒤 조수석에 여자가 앉는 경우($40$)와 비어 있는 경우($52$)로 나누어 가운데 줄 $3$석의 인접 조건을 세밀히 센다.",
    "decisiveStep": "가운데 줄이 $3$석이므로 여자가 중앙에 앉으면 $2$석이 막히고, 양 끝에 앉으면 $1$석만 막힘을 정확히 구분한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "좌석 배치와 불이웃 순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_FIXED_ORDER",
      "templateKey": "TPL_H1_CAR_2_3_2_DRIVER_WOMAN",
      "why": "high1.json H1-RPM-193: 좌석 배열을 2-3-2로 바꾸고 운전석 여자 착석 조건을 부여해 비대칭 분류 유도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "여자의 위치에 따라 분류하면",
            "evidenceType": "IMPLIED",
            "justification": "운전석 외 1명의 여자의 위치별 남녀 불이웃 좌석 수 분류"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "{}_{5}\\mathrm{P}_{2}=5\times 4=20"
          }
        ],
        "given": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "40+52=92"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "image": "assets/images/25_매산여고_1학기_기말_고1_유사2/q23-problem.svg",
    "imageAlt": "위에서부터 앞줄 두 자리, 가운데 줄 세 자리, 뒷줄 두 자리이다. 앞줄 왼쪽이 운전석이다.",
    "solutionImage": "assets/images/25_매산여고_1학기_기말_고1_유사2/q23-solution.svg",
    "solutionImageAlt": "운전석을 고정하고 나머지 여학생이 앉는 위치를 네 종류로 나눴다. 가능 표시는 남학생을 배정할 수 있는 자리이고, 제외 표시는 같은 줄의 여학생 옆에 있어 앉힐 수 없는 자리이다. 가운데 줄 끝과 뒷줄은 좌우를 바꾸는 경우도 있다.",
    "solutionImageCaption": "운전석을 고정하고 나머지 여학생이 앉는 위치를 네 종류로 나눴다. 가능 표시는 남학생을 배정할 수 있는 자리이고, 제외 표시는 같은 줄의 여학생 옆에 있어 앉힐 수 없는 자리이다. 가운데 줄 끝과 뒷줄은 좌우를 바꾸는 경우도 있다."
  }
];
