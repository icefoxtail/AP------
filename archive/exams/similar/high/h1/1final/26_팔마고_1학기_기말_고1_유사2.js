window.examTitle = "26_팔마고_1학기_기말_고1_유사2";
window.examDisplayTitle = "26_팔마고_1학기_기말_고1_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "category": "순열의 계산",
    "tags": [
      "객관식",
      "순열",
      "자연수"
    ],
    "content": "등식 ${}_n\\mathrm{P}_2+4!=66$을 만족시키는 자연수 $n$의 값을 구하면? (단, $n\\ge 2$) [3.9점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$4!=24$이므로 ${}_n\\mathrm{P}_2=66-24=42$이다.\n$$n(n-1)=42=7\\times 6$$\n$n\\ge 2$인 자연수이므로 $n=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열과 계승의 합이 주어진 등식에서 자연수 n을 역산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순열 정의 대입과 연속 두 자연수 곱 분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 수치 계산을 순열 값이 주어졌을 때 $n$을 역산하는 방정식으로 전환했다.",
    "level": "하",
    "primaryMethod": "$4!=24$를 빼서 $n(n-1)=42$를 얻고 연속한 두 자연수의 곱으로 $n=7$을 구한다.",
    "decisiveStep": "$n(n-1)=42=7\\times 6$에서 $n=7$을 즉시 찾는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): nP2+4!=66 방정식의 자연수 n 결정"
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
            "quote": "자연수 $n$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "stem",
            "quote": "등식 ${}_n\\mathrm{P}_2+4!=66$을 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "순열 정의식을 대입해 n(n-1)=42를 품"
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
    "conceptClusterKey": null,
    "category": "행렬의 연산",
    "tags": [
      "객관식",
      "행렬",
      "성분"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}2&-1\\\\3&5\\end{pmatrix}$, $B=\\begin{pmatrix}1&4\\\\-2&2\\end{pmatrix}$에 대하여 $2A-B=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$일 때, $a-b+c-d$의 값을 구하면? [4점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "①",
    "solution": "$2A-B=\\begin{pmatrix}4&-2\\\\6&10\\end{pmatrix}-\\begin{pmatrix}1&4\\\\-2&2\\end{pmatrix}=\\begin{pmatrix}3&-6\\\\8&8\\end{pmatrix}$\n따라서 $a=3, b=-6, c=8, d=8$이므로\n$$a-b+c-d=3-(-6)+8-8=9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "행렬의 실수배와 뺄셈으로 각 성분을 구해 교대합을 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "성분별 실수배와 뺄셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $A+B$ 성분 합 계산을 실수배와 뺄셈 $2A-B$ 및 성분 교대합으로 발전시켰다.",
    "level": "하",
    "primaryMethod": "$2A-B$를 성분별로 계산해 $a, b, c, d$를 구한 뒤 $a-b+c-d$를 계산한다.",
    "decisiveStep": "$(1,2)$ 성분 $b=-6$을 뺄 때 부호에 유의한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 연산",
      "l4": "덧셈·뺄셈·실수배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
      "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT",
      "why": "high1.json H1-RPM-200(DIRECT_ACTIVE): 2A-B 행렬의 성분 교대합 계산"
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
            "quote": "$a-b+c-d$의 값을 구하면?"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "두 행렬 $A=\\begin{pmatrix}2&-1\\\\3&5\\end{pmatrix}$, $B=\\begin{pmatrix}1&4\\\\-2&2\\end{pmatrix}$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "실수배와 뺄셈으로 대응 성분을 계산함"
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": null,
    "category": "이차함수와 x축의 교점",
    "tags": [
      "객관식",
      "이차함수",
      "근과계수의관계"
    ],
    "content": "이차함수 $y=x^2+ax+b$의 그래프가 $x$축과 두 점 $A(-3, 0)$, $B(4, 0)$에서 만날 때, 실수 $a, b$에 대하여 $a-b$의 값을 구하면? [4점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2+ax+b=0$의 두 근이 $-3, 4$이므로 근과 계수의 관계에 의하여\n$$-a=-3+4=1 \\implies a=-1$$\n$$b=(-3)\\times 4=-12$$\n따라서 $a-b=-1-(-12)=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x절편 두 점이 주어진 이차함수의 두 계수 차를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대입만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항까지 미지수 $b$로 두고 $a-b$를 구하도록 미지수를 확장했다.",
    "level": "하",
    "primaryMethod": "두 $x$절편 $-3, 4$로부터 $a=-1, b=-12$를 구해 $a-b=11$을 계산한다.",
    "decisiveStep": "두 근의 합 부호와 음수 뺄셈을 정확히 처리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 x축",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-166(DIRECT_ACTIVE): 두 x절편으로 이차함수 두 계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
            "justification": "x절편을 두 근으로 보고 계수 a, b를 결정함"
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
    "conceptClusterKey": null,
    "category": "제한 범위 이차함수의 최대·최소",
    "tags": [
      "객관식",
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$1\\le x\\le 5$일 때, 이차함수 $y=-x^2+4x+3$의 최댓값과 최솟값의 합을 구하면? [4.1점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$y=-x^2+4x+3=-(x-2)^2+7$이므로 위로 볼록하고 대칭축은 $x=2$이다.\n$1\\le x\\le 5$에서 대칭축 $x=2$가 구간에 포함되므로 최댓값은 $x=2$일 때 $7$이고,\n대칭축에서 가장 먼 $x=5$일 때 최솟값은 $-(5-2)^2+7=-2$이다.\n따라서 최댓값과 최솟값의 합은 $7+(-2)=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간에서 이차함수의 최댓값과 최솟값의 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 구간 끝값 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값만 묻던 문항을 최댓값과 최솟값의 합 계산으로 확장했다.",
    "level": "하",
    "primaryMethod": "표준형 $-(x-2)^2+7$을 구해 대칭축 $x=2$에서 최댓값 $7$, 먼 끝점 $x=5$에서 최솟값 $-2$를 얻는다.",
    "decisiveStep": "최댓값뿐 아니라 최솟값까지 함께 구해 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-170(DIRECT_ACTIVE): 제한 구간 이차함수 최대·최소 합"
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
            "quote": "최댓값과 최솟값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "y=-x^2+4x+3=-(x-2)^2+7",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 구간 내 최대·최소를 구함"
          }
        ],
        "given": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값의 합을 구하면?"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q04-solution.svg",
    "solutionImageAlt": "구간 안 꼭짓점의 높이가 7, 대칭축에서 더 먼 오른쪽 끝점의 높이가 −2이다.",
    "solutionImageCaption": "구간 안 꼭짓점의 높이가 7, 대칭축에서 더 먼 오른쪽 끝점의 높이가 −2이다."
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
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": null,
    "category": "약수의 개수",
    "tags": [
      "객관식",
      "곱의법칙",
      "자연수"
    ],
    "content": "$1080$의 양의 약수 중 $3$의 배수의 개수를 구하면? [4.1점]",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "$1080=2^3\\times 3^3\\times 5$이다.\n$3$의 배수이려면 소인수 $3$을 적어도 $1$개 포함해야 하므로 $3$의 지수는 $1, 2, 3$ ($3$가지)이고,\n$2$의 지수는 $0, 1, 2, 3$ ($4$가지), $5$의 지수는 $0, 1$ ($2$가지)이다.\n따라서 구하는 약수의 개수는 $4\\times 3\\times 2=24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "1080의 양의 약수 중 3의 배수의 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 후 지수 선택 곱의 법칙만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 약수 개수 세기에 '$3$의 배수' 조건을 추가해 지수 선택 제약을 적용하게 했다.",
    "level": "하",
    "primaryMethod": "$1080=2^3\\times 3^3\\times 5$에서 $3$의 지수를 $1$ 이상으로 제한해 $4\\times 3\\times 2=24$를 구한다.",
    "decisiveStep": "$3$의 지수에서 $0$을 제외해 $3$가지임을 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "합의 법칙과 곱의 법칙",
      "l3": "경우의 수",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-186(DIRECT_ACTIVE): 1080의 약수 중 3의 배수 개수"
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
            "quote": "$1080=2^3\\times 3^3\\times 5$이다."
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 구하는 약수의 개수는 $4\\times 3\\times 2=24$이다.",
            "evidenceType": "IMPLIED",
            "justification": "소인수별 지수 선택 가짓수를 곱함"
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
    "subUnitKey": "H22-C-06-INEQUALITY",
    "conceptClusterKey": null,
    "category": "절댓값 부등식",
    "tags": [
      "객관식",
      "부등식",
      "절댓값",
      "정수"
    ],
    "content": "부등식 $|2x+3|<9$를 만족시키는 모든 정수 $x$의 값의 합을 구하면? [4.2점]",
    "choices": [
      "$-20$",
      "$-18$",
      "$-15$",
      "$-14$",
      "$-12$"
    ],
    "answer": "⑤",
    "solution": "$-9<2x+3<9$의 각 변에서 $3$을 빼면 $-12<2x<6$이고, $2$로 나누면\n$$-6<x<3$$\n이를 만족시키는 정수 $x$는 $-5, -4, -3, -2, -1, 0, 1, 2$이므로 그 합은\n$$(-5)+(-4)+(-3)+(-2)+(-1)+0+1+2=-12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차 절댓값 부등식의 정수해 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 해제와 정수 합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호를 등호 없는 $<$로 바꾸고 정수해의 합을 구하도록 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "$-6<x<3$을 구한 뒤 $-2\\sim 2$가 상쇄되어 $(-5)+(-4)+(-3)=-12$임을 계산한다.",
    "decisiveStep": "등호가 없는 부등식이므로 양 끝 $-6$과 $3$을 제외한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
      "templateKey": "TPL_H1_ABSOLUTE_DIRECT_INTERVAL",
      "why": "high1.json H1-RPM-290(DIRECT_ACTIVE): |2x+3|<9 정수해의 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
            "term": "절댓값",
            "src": "stem",
            "quote": "부등식 $|2x+3|<9$를 만족시키는",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 부등식을 연립부등식으로 풀어 정수해를 구함"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q06-solution.svg",
    "solutionImageAlt": "높이 9와 만나는 x=−6,3을 제외하고 수직선에서 −5부터 2까지의 정수만 센다.",
    "solutionImageCaption": "높이 9와 만나는 x=−6,3을 제외하고 수직선에서 −5부터 2까지의 정수만 센다."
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
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": null,
    "category": "행렬 방정식과 제곱",
    "tags": [
      "객관식",
      "행렬",
      "성분",
      "거듭제곱"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}1&-1\\\\2&4\\end{pmatrix}$, $B=\\begin{pmatrix}4&5\\\\-1&1\\end{pmatrix}$에 대하여 등식 $2(X-A)=B-X$를 만족시키는 행렬 $X$를 구할 때, 행렬 $X^2$의 모든 성분의 합을 구하면? [4.3점]",
    "choices": [
      "$25$",
      "$27$",
      "$29$",
      "$31$",
      "$33$"
    ],
    "answer": "①",
    "solution": "주어진 등식을 정리하면 $2X-2A=B-X$, 즉 $3X=2A+B$이다.\n$$2A+B=\\begin{pmatrix}2&-2\\\\4&8\\end{pmatrix}+\\begin{pmatrix}4&5\\\\-1&1\\end{pmatrix}=\\begin{pmatrix}6&3\\\\3&9\\end{pmatrix}$$\n따라서 $X=\\dfrac{1}{3}(2A+B)=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}$이다.\n이제 $X^2$을 계산하면\n$$X^2=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}=\\begin{pmatrix}5&5\\\\5&10\\end{pmatrix}$$\n그러므로 행렬 $X^2$의 모든 성분의 합은 $5+5+5+10=25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차 행렬 방정식에서 행렬 X를 구한 뒤 X^2의 성분 합을 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행렬 일차방정식 정리와 행렬 제곱 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$X$의 성분 합 대신 $X^2$의 모든 성분의 합을 묻도록 한 단계 더 발전시켰다.",
    "level": "중",
    "primaryMethod": "$3X=2A+B$에서 $X$를 구한 뒤 $X^2$을 직접 곱하여 모든 성분의 합 $25$를 구한다.",
    "decisiveStep": "$X$의 성분 합을 구하는 대신 $X^2$을 계산해야 함에 유의한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "행렬의 곱셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
      "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT",
      "why": "high1.json H1-RPM-201(DIRECT_ACTIVE): 행렬 방정식 해 X의 제곱 X^2 성분 합"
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
            "quote": "행렬 $X^2$의 모든 성분의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "행렬",
            "src": "solution",
            "quote": "이제 $X^2$을 계산하면",
            "evidenceType": "IMPLIED",
            "justification": "3X=2A+B로 X를 구한 뒤 X^2을 곱셈으로 계산함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "행렬 $X^2$의"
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
    "conceptClusterKey": null,
    "category": "연립이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "연립부등식",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases}x^2+5x+6>0\\\\x^2-3x-10\\le 0\\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합을 구하면? [4.3점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "①",
    "solution": "첫 번째 부등식에서 $(x+2)(x+3)>0$이므로 $x<-3$ 또는 $x>-2$이다.\n두 번째 부등식에서 $(x-5)(x+2)\\le 0$이므로 $-2\\le x\\le 5$이다.\n따라서 연립부등식의 해는 $-2<x\\le 5$이고, 이를 만족시키는 정수 $x$는 $-1, 0, 1, 2, 3, 4, 5$이므로 그 합은 $14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차부등식의 공통범위 안의 정수해 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 공통범위 도출만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통 경계점 $-2$에서 한쪽은 $>0$, 다른 쪽은 $\\le 0$이 되도록 식을 설계해 경계 판정을 점검하게 했다.",
    "level": "중",
    "primaryMethod": "$x<-3$ 또는 $x>-2$와 $-2\\le x\\le 5$의 교집합 $-2<x\\le 5$에서 정수 합 $14$를 구한다.",
    "decisiveStep": "경계 $x=-2$가 첫 번째 부등식($>0$)에서 제외됨을 정확히 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 경계 -2 포함 여부를 판정하는 연립이차부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
            "quote": "연립부등식 $\\begin{cases}x^2+5x+6>0\\\\x^2-3x-10\\le 0\\end{cases}$을",
            "evidenceType": "IMPLIED",
            "justification": "두 이차부등식을 인수분해하여 공통범위를 구함"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q08-solution.svg",
    "solutionImageAlt": "−2는 둘째에 포함되지만 첫째에 포함되지 않는다. 5는 둘 다 포함되므로 공통 정수는 −1부터 5까지이다.",
    "solutionImageCaption": "−2는 둘째에 포함되지만 첫째에 포함되지 않는다. 5는 둘 다 포함되므로 공통 정수는 −1부터 5까지이다."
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
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": null,
    "category": "연립부등식의 활용",
    "tags": [
      "객관식",
      "연립부등식",
      "자연수"
    ],
    "content": "한 자루에 $1500$원인 연필과 한 개에 $800$원인 지우개를 합하여 $15$개를 사려고 한다. 연필을 지우개보다 많거나 같게 사고, 전체 금액을 $20000$원 이하로 하려고 할 때, 살 수 있는 연필 개수의 최솟값과 최댓값의 합을 구하면? [4.4점]",
    "choices": [
      "$17$",
      "$18$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "③",
    "solution": "연필을 $x$자루 산다고 하면 지우개는 $(15-x)$개 산다.\n연필이 지우개보다 많거나 같으므로 $x\\ge 15-x \\implies 2x\\ge 15 \\implies x\\ge 7.5$\n전체 금액이 $20000$원 이하이므로\n$$1500x+800(15-x)\\le 20000 \\implies 700x+12000\\le 20000 \\implies 700x\\le 8000 \\implies x\\le\\frac{80}{7}=11.\\cdots$$\n$x$는 자연수이므로 $8\\le x\\le 11$이다.\n따라서 최솟값 $8$과 최댓값 $11$의 합은 $8+11=19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "물건 개수와 가격 상한 조건을 연립일차부등식으로 풀어 범위의 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립부등식 세우기와 자연수 범위 양 끝값 합 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "품목과 가격을 재구성하고 최댓값과 최솟값의 합을 묻도록 확장했다.",
    "level": "중",
    "primaryMethod": "$x\\ge 15-x$와 $1500x+800(15-x)\\le 20000$을 연립해 $8\\le x\\le 11$을 구한 뒤 $8+11$을 계산한다.",
    "decisiveStep": "최댓값만 구하는 것이 아니라 최솟값과 최댓값의 합을 묻고 있음에 유의한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-178(DIRECT_ACTIVE): 구매 개수·금액 연립부등식 최대·최소 합"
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
            "quote": "$x$는 자연수이므로 $8\\le x\\le 11$이다."
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "전체 금액이 $20000$원 이하이므로",
            "evidenceType": "IMPLIED",
            "justification": "개수 비교 부등식과 금액 상한 부등식을 연립하여 품"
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
    "category": "이웃·비이웃 혼합 순열",
    "tags": [
      "객관식",
      "순열",
      "곱의법칙"
    ],
    "content": "$A, B, C$를 포함한 $6$명의 학생이 일렬로 설 때, $A$와 $B$는 서로 이웃하고 $C$는 $A, B$ 어느 누구와도 이웃하지 않도록 세우는 경우의 수를 구하면? [4.5점]",
    "choices": [
      "$72$",
      "$96$",
      "$108$",
      "$120$",
      "$144$"
    ],
    "answer": "⑤",
    "solution": "$A, B$를 하나로 묶어 묶음 $M$이라 하면 묶음 내부 순서는 $2!=2$가지이다.\n$A, B, C$를 제외한 나머지 $3$명을 먼저 일렬로 나열하는 경우의 수는 $3!=6$가지이다.\n$C$가 $A, B$와 이웃하지 않으려면 먼저 세운 $3$명의 양 끝과 사이사이의 $4$자리 중에서 $2$자리를 택해 묶음 $M$과 $C$를 배치하면 되므로 ${}_4\\mathrm{P}_2=12$가지이다.\n따라서 구하는 경우의 수는 $2\\times 6\\times 12=144$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "A, B 이웃 조건과 C의 비이웃 조건이 결합된 순열 경우의 수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "묶음 처리 후 빈 자리 삽입 순열 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 명 비이웃 순열에 $A, B$ 이웃 및 $C$와의 비이웃 복합 조건을 결합했다.",
    "level": "중",
    "primaryMethod": "$A, B$ 묶음($2!$)과 나머지 $3$명 배열($3!$) 사이·양 끝 $4$자리에 묶음과 $C$를 배치(${}_4\\mathrm{P}_2$)한다.",
    "decisiveStep": "나머지 $3$명을 먼저 세우고 그 사이 $4$곳에 $AB$ 묶음과 $C$를 넣으면 $C$와 $A, B$가 절대 이웃하지 않는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): AB 이웃 및 C 비이웃 6명 일렬 배열"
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
            "quote": "묶음 $M$과 $C$를 배치하면 되므로 ${}_4\\mathrm{P}_2=12$가지이다."
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 구하는 경우의 수는 $2\\times 6\\times 12=144$이다.",
            "evidenceType": "IMPLIED",
            "justification": "내부 순서 2!, 나머지 3명 3!, 삽입 순열 4P2를 곱함"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q10-solution.svg",
    "solutionImageAlt": "D, E, F를 먼저 세운 한 예다. 두 끝과 사람 사이에 생긴 네 자리 G₁~G₄ 중 서로 다른 두 자리에 AB 묶음과 학생 C를 넣는다.",
    "solutionImageCaption": "D, E, F를 먼저 세운 한 예다. 두 끝과 사람 사이에 생긴 네 자리 G₁~G₄ 중 서로 다른 두 자리에 AB 묶음과 학생 C를 넣는다."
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
    "conceptClusterKey": null,
    "category": "순열과 조합의 성질",
    "tags": [
      "객관식",
      "순열",
      "조합"
    ],
    "content": "다음은 순열과 조합에 관한 설명이다. 옳은 것만을 <보기>에서 있는 대로 고른 것은? (단, $n, r$은 $1\\le r\\le n-1$인 자연수이다.) [4.6점]\n<보기>\nㄱ. ${}_8\\mathrm{C}_2={}_8\\mathrm{C}_6$\nㄴ. ${}_n\\mathrm{P}_r={}_n\\mathrm{C}_r\\times r!$\nㄷ. ${}_n\\mathrm{C}_r={}_{n-1}\\mathrm{C}_r+{}_{n-1}\\mathrm{C}_{r+1}$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. ${}_n\\mathrm{C}_r={}_n\\mathrm{C}_{n-r}$이므로 ${}_8\\mathrm{C}_2={}_8\\mathrm{C}_6$이다. (참)\nㄴ. $n$개에서 $r$개를 택해 일렬로 배열하는 순열의 수는 $r$개를 고르는 조합의 수 ${}_n\\mathrm{C}_r$에 $r$개를 나열하는 $r!$을 곱한 것과 같으므로 ${}_n\\mathrm{P}_r={}_n\\mathrm{C}_r\\times r!$이다. (참)\nㄷ. 파스칼의 항등식은 ${}_n\\mathrm{C}_r={}_{n-1}\\mathrm{C}_r+{}_{n-1}\\mathrm{C}_{r-1}$이므로 주어진 등식은 거짓이다. (반례: $n=4, r=2$일 때 좌변 ${}_4\\mathrm{C}_2=6$, 우변 ${}_3\\mathrm{C}_2+{}_3\\mathrm{C}_3=3+1=4$)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열과 조합의 기본 항등식 진위를 <보기>로 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조합 대칭성, 순열·조합 관계식, 파스칼 항등식 반례만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 명제의 수와 형태를 재구성해 파스칼 항등식의 첨자 오류를 판별하게 했다.",
    "level": "중하",
    "primaryMethod": "조합의 대칭성(${}_8\\mathrm{C}_2={}_8\\mathrm{C}_6$), 순열·조합 관계(${}_n\\mathrm{P}_r={}_n\\mathrm{C}_r\\cdot r!$), 파스칼 항등식의 첨자를 확인한다.",
    "decisiveStep": "ㄷ의 마지막 항 첨자가 $r-1$이 아닌 $r+1$임을 반례로 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "순열과 조합 구별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-193(RPM_ONLY): 순열과 조합 기본 항등식 <보기> 판별"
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
            "quote": "다음은 순열과 조합에 관한 설명이다."
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "순열의 수는 $r$개를 고르는 조합의 수 ${}_n\\mathrm{C}_r$에",
            "evidenceType": "IMPLIED",
            "justification": "순열·조합 정의식과 반례로 각 명제를 검증함"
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
    "conceptClusterKey": null,
    "category": "연립부등식과 정수해 개수",
    "tags": [
      "객관식",
      "연립부등식",
      "이차부등식",
      "절댓값",
      "정수"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}|x-7|\\le 3\\\\x^2-(4a+3)x+3a^2+3a\\le 0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $3$일 때, 모든 정수 $a$의 값의 합을 구하면? [4.7점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "첫 번째 부등식에서 $-3\\le x-7\\le 3 \\implies 4\\le x\\le 10$이다.\n두 번째 부등식을 인수분해하면 $(x-a)\\{x-(3a+3)\\}\\le 0$이다.\n- $a\\le 0$이면 $3a+3\\le 3<4$이므로 $4\\le x\\le 10$과 겹치는 정수가 없다.\n- $a\\ge 1$이면 $a<3a+3$이므로 해는 $a\\le x\\le 3a+3$이다.\n$[4, 10]$과 $[a, 3a+3]$의 교집합에 정수가 $3$개 포함되는 경우를 조사하면:\n- $a=1$: $[1, 6]\\cap [4, 10]=[4, 6]$ (정수 $4, 5, 6$의 $3$개)\n- $a=2$: $[2, 9]\\cap [4, 10]=[4, 9]$ ($6$개)\n- $a=3, 4$: $[4, 10]$ ($7$개), $a=5$: $6$개, $a=6$: $5$개, $a=7$: $4$개\n- $a=8$: $[8, 27]\\cap [4, 10]=[8, 10]$ (정수 $8, 9, 10$의 $3$개)\n- $a\\ge 9$: $2$개 이하\n따라서 정수 $a$는 $1, 8$이고 그 합은 $1+8=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 부등식과 매개변수 포함 이차부등식의 공통 정수해가 3개인 정수 a를 찾는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 정수 a 대입 구간 교집합 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "목표 정수해 개수를 $3$개로, 첫째 부등식 구간을 $[4, 10]$으로 바꾸어 양 끝 해 $a=1, 8$을 찾게 했다.",
    "level": "중상",
    "primaryMethod": "첫째 부등식 해 $[4, 10]$과 둘째 부등식 해 $[a, 3a+3]$ ($a\\ge 1$)의 교집합 원소가 $3$개인 $a=1, 8$을 찾는다.",
    "decisiveStep": "왼쪽 끝이 걸리는 $a=1$과 오른쪽 끝이 걸리는 $a=8$을 모두 찾아 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): [4, 10]과 [a, 3a+3] 공통 정수해 3개 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수가 $3$일 때, 모든 정수 $a$의 값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "두 번째 부등식을 인수분해하면 $(x-a)\\{x-(3a+3)\\}\\le 0$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "둘째 부등식을 인수분해해 [4, 10]과의 교집합 원소 개수를 조사함"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "$x$에 대한 연립부등식"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|x-7|\\le 3"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q12-solution.svg",
    "solutionImageAlt": "a=1에서는 왼쪽에서 정수 4,5,6이, a=8에서는 오른쪽에서 8,9,10이 겹친다.",
    "solutionImageCaption": "a=1에서는 왼쪽에서 정수 4,5,6이, a=8에서는 오른쪽에서 8,9,10이 겹친다."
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": null,
    "category": "이차함수 그래프와 삼각형 넓이",
    "tags": [
      "객관식",
      "이차함수",
      "넓이",
      "최댓값",
      "최솟값"
    ],
    "content": "그림과 같이 $1\\le a\\le 3$인 실수 $a$에 대하여 이차함수 $f(x)=x^2-2(a+3)x+a^2+6a$의 그래프가 $x$축과 만나는 서로 다른 두 점을 각각 $A, B$라 하고, $y$축과 만나는 점을 $C$라 하자. 삼각형 $ABC$의 넓이의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값을 구하면? [4.7점]",
    "choices": [
      "$48$",
      "$54$",
      "$60$",
      "$66$",
      "$72$"
    ],
    "answer": "③",
    "solution": "$f(x)=(x-a)\\{x-(a+6)\\}$이므로 $x$축과의 두 교점은 $A(a, 0)$, $B(a+6, 0)$이고 밑변의 길이는 $\\overline{AB}=6$이다.\n$y$축과의 교점은 $C(0, a^2+6a)$이고 $1\\le a\\le 3$에서 $a^2+6a>0$이므로 삼각형 $ABC$의 넓이 $S(a)$는\n$$S(a)=\\frac{1}{2}\\times 6\\times (a^2+6a)=3a^2+18a=3(a+3)^2-27$$\n$1\\le a\\le 3$에서 $S(a)$는 $a$가 커질수록 증가하므로\n- 최댓값: $M=S(3)=3(9)+18(3)=81$\n- 최솟값: $m=S(1)=3(1)+18(1)=21$\n따라서 $M-m=81-21=60$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "매개변수 a에 의존하는 포물선의 x축 교점 A, B와 y축 교점 C로 만든 삼각형 ABC 개형도는 작도 명세로 관리함",
      "constructionSpec": {
        "type": "parabola_triangle_ABC",
        "opens": "up",
        "xIntercepts": [
          "A(a, 0)",
          "B(a+6, 0)"
        ],
        "yIntercept": "C(0, a^2+6a)",
        "highlightTriangle": [
          "A",
          "B",
          "C"
        ],
        "notes": "제1사분면 쪽에 두 x절편 A, B와 양의 y절편 C를 갖는 아래로 볼록 포물선과 삼각형 ABC를 그린다."
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해로 밑변 AB=6을 구한 뒤 이차함수 넓이 S(a)의 최대·최소 차를 구하는 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a$의 범위를 $1\\le a\\le 3$으로, 밑변을 $6$으로 바꾸고 $M+m$ 대신 $M-m$을 구하게 했다.",
    "level": "중",
    "primaryMethod": "$f(x)=(x-a)(x-a-6)$에서 $\\overline{AB}=6$과 높이 $a^2+6a$를 구해 $S(a)=3a^2+18a$의 $M-m$을 계산한다.",
    "decisiveStep": "밑변 $\\overline{AB}=6$이 $a$에 관계없이 일정함을 먼저 파악한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-171(DIRECT_ACTIVE): 포물선 x절편·y절편 삼각형 넓이의 M-m"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABC$의 넓이의 최댓값을 $M$, 최솟값을 $m$이라 할 때"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "f(x)=(x-a)\\{x-(a+6)\\}",
            "evidenceType": "IMPLIED",
            "justification": "f(x)를 인수분해해 밑변 길이 6과 넓이 S(a)를 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-2(a+3)x+a^2+6a$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "넓이의 최댓값을 $M$, 최솟값을 $m$이라 할 때"
          }
        ]
      }
    },
    "hold": "",
    "image": "assets/images/26_팔마고_1학기_기말_고1_유사2/q13-problem.svg",
    "imageAlt": "대표 매개변수 a=2에서 두 x절편 A,B와 y절편 C를 실제 곡선 위에 표시하고 삼각형 ABC의 세 변을 잇는다.",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q13-solution.svg",
    "solutionImageAlt": "가로축 a에서 정의역은 1 이상 3 이하이다. 넓이는 a=1에서 최솟값 21, a=3에서 최댓값 81이다.",
    "solutionImageCaption": "1≤a≤3에서 증가하는 넓이 S(a): 최솟값 21, 최댓값 81."
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": null,
    "category": "연립부등식과 정수해의 합",
    "tags": [
      "객관식",
      "연립부등식",
      "절댓값",
      "이차부등식",
      "정수"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}|x-k|<3\\\\x^2-x-2\\le 0\\end{cases}$을 만족시키는 정수 $x$가 존재할 때, 이 연립부등식을 만족시키는 모든 정수 $x$의 값의 합을 $p$라 하자. $|p|=2$가 되도록 하는 모든 정수 $k$의 개수를 구하면? [4.7점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "두 번째 부등식에서 $(x-2)(x+1)\\le 0$이므로 $-1\\le x\\le 2$이고 정수는 $-1, 0, 1, 2$이다.\n첫 번째 부등식은 $k-3<x<k+3$이므로 $k$가 정수일 때 이 안의 정수는 $k-2, k-1, k, k+1, k+2$이다.\n정수 $k$의 값에 따른 공통 정수해의 합 $p$를 조사하면 다음과 같다.\n- $k\\le -4$: 공통 정수 없음 ($k=-4$일 때 공집합)\n- $k=-3$: $\\{-1\\}$, $p=-1$\n- $k=-2$: $\\{-1, 0\\}$, $p=-1$\n- $k=-1$: $\\{-1, 0, 1\\}$, $p=0$\n- $k=0$: $\\{-1, 0, 1, 2\\}$, $p=2$\n- $k=1$: $\\{-1, 0, 1, 2\\}$, $p=2$\n- $k=2$: $\\{0, 1, 2\\}$, $p=3$\n- $k=3$: $\\{1, 2\\}$, $p=3$\n- $k=4$: $\\{2\\}$, $p=2$\n- $k\\ge 5$: 공통 정수 없음\n따라서 $|p|=2$가 되는 정수 $k$는 $0, 1, 4$의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립부등식의 공통 정수해 합 p의 절댓값이 2가 되는 정수 k의 개수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수 k 이동에 따른 교집합 원소 합 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식을 $x^2-x-2\\le 0$으로, 조건을 $|p|=2$로 바꾸어 새로운 정수 $k$ 개수를 세게 했다.",
    "level": "중상",
    "primaryMethod": "$-1\\le x\\le 2$와 $(k-3, k+3)$의 교집합 합 $p$를 정수 $k$별로 구해 $|p|=2$인 $k=0, 1, 4$를 센다.",
    "decisiveStep": "$k=0, 1$에서 전체 합 $2$가 되고, $k=4$에서 단독 원소 $\\{2\\}$의 합 $2$가 됨을 모두 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 이동 절댓값 구간과 [-1, 2] 공통 정수해 합 |p|=2"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $x$의 값의 합을 $p$라 하자."
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "정수 $k$의 값에 따른 공통 정수해의 합 $p$를 조사하면 다음과 같다.",
            "evidenceType": "IMPLIED",
            "justification": "정수 k의 위치별로 교집합을 분류해 합 p를 계산함"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "$x$에 대한 연립부등식 $\\begin{cases}|x-k|<3\\\\x^2-x-2\\le 0\\end{cases}$을"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|p|=2"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q14-solution.svg",
    "solutionImageAlt": "k=0,1에서는 고정 구간의 네 정수가 모두 겹치고, k=4에는 정수 2만 겹친다. 세 경우 모두 합이 2이다.",
    "solutionImageCaption": "k=0,1에서는 고정 구간의 네 정수가 모두 겹치고, k=4에는 정수 2만 겹친다. 세 경우 모두 합이 2이다."
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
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
    "category": "좌석 배치 순열",
    "tags": [
      "객관식",
      "순열",
      "곱의법칙"
    ],
    "content": "그림과 같이 한 줄에 $3$개씩 모두 $6$개의 좌석이 앞줄과 뒷줄로 나란히 배치된 케이블카가 있다. 네 학생 $A, B, C, D$를 포함한 $6$명의 학생이 이 케이블카에 탑승하여 $A, B$는 같은 줄에 앉되 서로 이웃하지 않고, $C, D$는 서로 다른 줄에 앉도록 $6$개의 좌석에 앉는 경우의 수를 구하면? (단, 같은 줄에서 양 끝 좌석은 서로 이웃하지 않는 것으로 본다.) [4.8점]",
    "choices": [
      "$24$",
      "$32$",
      "$36$",
      "$48$",
      "$64$"
    ],
    "answer": "④",
    "solution": "$A, B$가 같은 줄에 앉으면서 이웃하지 않으려면 한 줄의 양 끝 좌석에 앉아야 한다.\n줄을 고르는 경우 $2$가지, 양 끝에 $A, B$를 앉히는 경우 $2!=2$가지이므로 $A, B$의 좌석 배치는 $2\\times 2=4$가지이다.\n이때 $A, B$가 앉은 줄에는 가운데 $1$자리만 남고, 다른 줄에는 $3$자리가 남는다.\n$C, D$가 서로 다른 줄에 앉으려면 한 명은 $A, B$가 앉은 줄의 가운데 자리에, 다른 한 명은 반대쪽 줄의 $3$자리 중 한 자리에 앉아야 하므로\n$C, D$ 중 $A, B$와 같은 줄에 앉을 학생을 고르는 경우 $2$가지, 다른 줄에 앉는 학생의 자리 선택 $3$가지로 $2\\times 3=6$가지이다.\n나머지 $2$명의 학생이 남은 $2$자리에 앉는 경우는 $2!=2$가지이다.\n따라서 구하는 경우의 수는 $4\\times 6\\times 2=48$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "한 줄에 3개씩 2줄로 배치된 6좌석 케이블카 좌석표 도식은 격자 좌석도이므로 작도 명세로 관리함",
      "constructionSpec": {
        "type": "cable_car_2x3_seats",
        "rows": 2,
        "cols": 3,
        "notes": "위아래 마주보는 2줄에 각 줄당 3개씩 총 6개의 사각형 좌석을 그린다."
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A, B 양 끝 배치와 C, D 다른 줄 배치의 순열 곱셈만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A, B$를 '같은 줄 비이웃'으로, $C, D$를 '서로 다른 줄' 조건으로 전면 재구성했다.",
    "level": "중상",
    "primaryMethod": "$A, B$를 한 줄의 양 끝에 배치($2\\times 2=4$)하고, $C, D$를 서로 다른 줄에 배치($2\\times 3=6$)한 뒤 나머지 $2$명을 배열($2!$)한다.",
    "decisiveStep": "같은 줄에서 비이웃이 양 끝 $2$자리뿐임을 파악하면 $C, D$의 자리가 즉시 구조화된다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): 2x3 케이블카 좌석 비이웃·이줄 배치"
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
            "quote": "양 끝에 $A, B$를 앉히는 경우 $2!=2$가지이므로"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "따라서 구하는 경우의 수는 $4\\times 6\\times 2=48$이다.",
            "evidenceType": "IMPLIED",
            "justification": "A, B 배치와 C, D 배치, 나머지 2명 배치를 곱함"
          }
        ],
        "given": [],
        "condition": []
      }
    },
    "hold": "",
    "image": "assets/images/26_팔마고_1학기_기말_고1_유사2/q15-problem.svg",
    "imageAlt": "두 줄에 세 자리씩 배치된 좌석이다. 각 줄의 좌석만 이웃 관계를 표시하며 사람은 배치하지 않았다.",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q15-solution.svg",
    "solutionImageAlt": "A와 B가 윗줄 양 끝, C가 같은 줄 가운데에 있는 한 예다. D는 아랫줄의 세 자리 중 한 곳에 앉는다. C와 D의 역할을 바꾸는 경우도 같은 구조이다.",
    "solutionImageCaption": "A와 B가 윗줄 양 끝, C가 같은 줄 가운데에 있는 한 예다. D는 아랫줄의 세 자리 중 한 곳에 앉는다. C와 D의 역할을 바꾸는 경우도 같은 구조이다."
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": null,
    "category": "조합과 분할·분배",
    "tags": [
      "객관식",
      "조합",
      "경우분류"
    ],
    "content": "놀이기구 $A, B, C$의 최대 탑승 인원이 각각 $2$명, $3$명, $4$명이다. 모든 놀이기구에는 어른 없이 어린이만 탑승할 수는 없고, 탑승 순서와 자리 배치는 고려하지 않는다. 어른 $3$명과 어린이 $3$명이 동시에 놀이기구에 탑승하는 방법의 수를 구하면? (단, 빈 놀이기구가 있을 수 있다.) [4.8점]",
    "choices": [
      "$126$",
      "$144$",
      "$156$",
      "$168$",
      "$180$"
    ],
    "answer": "③",
    "solution": "놀이기구 $A, B, C$에 탑승하는 어른의 수를 $(p, q, r)$라 하면 $p+q+r=3$ ($0\\le p\\le 2$, $0\\le q, r\\le 3$)이고, 어른이 탄 놀이기구의 남은 좌석 합이 $3$ 이상이어야 한다.\n(i) $(1, 1, 1)$: 어른 배치 $3!=6$가지, 남은 좌석 $(1, 2, 3)$에 어린이 $3$명 배치는 전체 $3^3=27$에서 $A$에 $2$명 이상($3\\cdot 2+1=7$)과 $B$에 $3$명($1$)을 뺀 $19$가지 $\\implies 6\\times 19=114$가지\n(ii) $(2, 0, 1)$: 어른 ${}_3\\mathrm{C}_2=3$가지, 남은 좌석 $C(3)$에 어린이 모두 배정 $1$가지 $\\implies 3$가지\n(iii) $(1, 0, 2)$: 어른 ${}_3\\mathrm{C}_1=3$가지, 남은 좌석 $A(1), C(2)$에 어린이 배정 ${}_3\\mathrm{C}_1=3$가지 $\\implies 9$가지\n(iv) $(0, 2, 1)$: 어른 ${}_3\\mathrm{C}_2=3$가지, 남은 좌석 $B(1), C(3)$에 어린이 배정 $(0,3)$ 또는 $(1,2)$로 $1+3=4$가지 $\\implies 12$가지\n(v) $(0, 1, 2)$: 어른 ${}_3\\mathrm{C}_1=3$가지, 남은 좌석 $B(2), C(2)$에 어린이 배정 $(1,2)$ 또는 $(2,1)$로 $3+3=6$가지 $\\implies 18$가지\n($(2,1,0), (1,2,0), (0,3,0), (0,0,3)$은 남은 좌석 부족으로 불가능)\n따라서 구하는 방법의 수는 $114+3+9+12+18=156$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정원이 다른 놀이기구 A(2), B(3), C(4)에 어른 3명과 어린이 3명을 배분하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "어른 인원수 분포별 경우 분류와 조합 분배 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정원을 $(2, 3, 4)$로 늘려 $(1,1,1)$ 외에 $4$가지 추가 분포를 모두 계산하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "어른 수 $(p, q, r)$별로 가능한 $5$가지 분포를 분류하고, $(1,1,1)$의 어린이 배정은 여사건 $3^3-7-1=19$로 계산한다.",
    "decisiveStep": "$(1,1,1)$에서 $A$ 정원 $1$자리 초과($7$가지)와 $B$ 정원 $2$자리 초과($1$가지)를 정확히 뺀다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-192(DIRECT_ACTIVE): 정원 (2, 3, 4) 놀이기구 어른·어린이 분배"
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
            "quote": "어른이 탄 놀이기구의 남은 좌석 합이 $3$ 이상이어야 한다."
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "{}_3\\mathrm{C}_2=3",
            "evidenceType": "IMPLIED",
            "justification": "어른 분포별로 어른 조합과 어린이 잔여 좌석 배치를 곱해 더함"
          }
        ],
        "given": [
          {
            "term": "여사건",
            "src": "solution",
            "quote": "전체 $3^3=27$에서 $A$에 $2$명 이상($3\\cdot 2+1=7$)과 $B$에 $3$명($1$)을 뺀 $19$가지"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q16-solution.svg",
    "solutionImageCaption": "먼저 어른이 타는 기구 조합을 나눈다. 두 기구만 쓰면 해당 기구의 어른 수, 세 기구를 모두 쓰면 A에 타는 어린이 수로 나눈다."
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.9,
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
    "category": "매개변수 연립이차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "이차부등식",
      "정수",
      "순서쌍"
    ],
    "content": "$1\\le |m|\\le 3$, $1\\le n\\le 7$인 두 정수 $m, n$에 대하여 연립부등식 $\\begin{cases}(mx-3)(x+m)\\ge 0\\\\ (x-n)(x-5)<0\\end{cases}$을 만족시키는 정수 $x$의 개수가 $1$이 되도록 하는 모든 순서쌍 $(m, n)$의 개수를 구하면? [4.9점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "두 번째 부등식 $(x-n)(x-5)<0$을 만족시키는 정수 $x$의 후보는:\n$n=1$: $\\{2, 3, 4\\}$, $n=2$: $\\{3, 4\\}$, $n=3$: $\\{4\\}$, $n=4, 5, 6$: 없음, $n=7$: $\\{6\\}$ (모두 $x\\ge 2$).\n이제 첫 번째 부등식 $(mx-3)(x+m)\\ge 0$을 $m$의 부호로 나누어 조사하면:\n(i) $m\\in\\{1, 2, 3\\}$일 때: $x\\ge 2$에서 $x+m>0$이므로 $mx-3\\ge 0 \\implies x\\ge\\dfrac{3}{m}$.\n$m=1, 2, 3$일 때 각각 $x\\ge 3, 1.5, 1$이므로 위 후보 중 정수가 $1$개만 남는 경우는 $n=3$ ($\\{4\\}$), $n=7$ ($\\{6\\}$)의 $2$가지씩 총 $3\\times 2=6$개이다.\n(ii) $m\\in\\{-1, -2, -3\\}$일 때: $\\dfrac{3}{m}\\le x\\le -m$이므로 $x\\ge 2$에서는 $x\\le -m$이다.\n- $m=-1$: $x\\le 1$ (없음)\n- $m=-2$: $x\\le 2$ ($n=1$일 때 $\\{2\\}$로 $1$개) $\\implies 1$개\n- $m=-3$: $x\\le 3$ ($n=2$일 때 $\\{3\\}$으로 $1$개) $\\implies 1$개\n따라서 구하는 순서쌍 $(m, n)$의 개수는 $6+1+1=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 정수 매개변수 m, n에 따른 연립이차부등식의 유일 정수해 순서쌍 개수를 세는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "n별 정수 후보 추출과 m 부호 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$m, n$ 범위와 기준 근을 $3, 5$로 재설계하여 $m>0$과 $m<0$의 모든 경계 쌍을 찾게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "둘째 부등식에서 $n$별 정수해 후보를 먼저 뽑은 뒤, $m>0$($x\\ge\\frac{3}{m}$)과 $m<0$($x\\le -m$)으로 나누어 유일 정수해 쌍을 센다.",
    "decisiveStep": "$m<0$일 때 $(mx-3)(x+m)\\ge 0$의 부등호 방향이 뒤집혀 $\\frac{3}{m}\\le x\\le -m$이 됨을 정확히 푼다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 매개변수 m, n 연립이차부등식 유일 정수해 순서쌍"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "순서쌍",
            "src": "stem",
            "quote": "모든 순서쌍 $(m, n)$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "이제 첫 번째 부등식 $(mx-3)(x+m)\\ge 0$을 $m$의 부호로 나누어 조사하면:",
            "evidenceType": "IMPLIED",
            "justification": "n별 후보와 m 부호별 해 범위를 교차 분류함"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases}(mx-3)(x+m)\\ge 0\\\\ (x-n)(x-5)<0\\end{cases}$을"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 개수가 $1$이 되도록 하는"
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q17-solution.svg",
    "solutionImageAlt": "m=−3에서 양의 후보는 x≤3을 만족해야 한다. n=1에서는 2와 3이 남고 n=2에서는 3만 남는다.",
    "solutionImageCaption": "m=−3에서 양의 후보는 x≤3을 만족해야 한다. n=1에서는 2와 3이 남고 n=2에서는 3만 남는다."
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": null,
    "category": "이차함수 최솟값 조건과 최대·최소",
    "tags": [
      "객관식",
      "이차함수",
      "최솟값",
      "최댓값"
    ],
    "content": "$0\\le x\\le 2$에서 이차함수 $f(x)=(x-p)^2+q$의 최솟값이 $4$일 때, 두 실수 $p, q$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? [5점]\n<보기>\nㄱ. $p=3$일 때, $q=4$이다.\nㄴ. $p\\ge 2$일 때, $q=-p^2+4p$이다.\nㄷ. $p+q$의 최댓값은 $\\dfrac{25}{4}$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$0\\le x\\le 2$에서 $f(x)=(x-p)^2+q$의 최솟값은 $p$의 범위에 따라 다음과 같다.\n- $p\\le 0$일 때: $f(0)=p^2+q=4 \\implies q=4-p^2$\n- $0\\le p\\le 2$일 때: $f(p)=q=4$\n- $p\\ge 2$일 때: $f(2)=(2-p)^2+q=4 \\implies q=4-(p-2)^2=-p^2+4p$\nㄱ. $p=3\\ge 2$이므로 $q=-9+12=3\\ne 4$이다. (거짓)\nㄴ. 위에서 $p\\ge 2$일 때 $q=-p^2+4p$이다. (참)\nㄷ. 각 구간에서 $p+q$의 최댓값을 구하면:\n- $p\\le 0$: $p+q=-p^2+p+4\\le 4$\n- $0\\le p\\le 2$: $p+q=p+4\\le 6$\n- $p\\ge 2$: $p+q=-p^2+5p=-\\left(p-\\dfrac{5}{2}\\right)^2+\\dfrac{25}{4}$이므로 $p=\\dfrac{5}{2}$일 때 최댓값 $\\dfrac{25}{4}$를 갖는다. (참)\n따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수의 최솟값 조건으로부터 p, q의 관계식과 p+q 최댓값을 판별하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 p 구간 분류와 이차함수 최댓값 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간을 $[0, 2]$, 최솟값을 $4$로 바꾸고 ㄱ, ㄴ, ㄷ 명제를 모두 새로 구성한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$p$를 $0, 2$ 기준으로 나누어 $q$를 $p$로 나타낸 뒤, 세 구간에서의 $p+q$ 최댓값을 비교한다.",
    "decisiveStep": "$p\\ge 2$ 구간에서 $p+q=-p^2+5p$의 꼭짓점 $p=\\frac{5}{2}$가 구간 안에 들어감을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-170(DIRECT_ACTIVE): 대칭축 p 위치별 q(p) 함수와 p+q 최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "이차함수 $f(x)=(x-p)^2+q$의 최솟값이 $4$일 때"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "각 구간에서 $p+q$의 최댓값을 구하면:",
            "evidenceType": "IMPLIED",
            "justification": "대칭축 p의 범위에 따라 q(p)를 3구간으로 나누어 판별함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=(x-p)^2+q$의"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$p+q$의 최댓값은 $\\dfrac{25}{4}$이다."
          }
        ]
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q18-solution.svg",
    "solutionImageCaption": "세 조각을 합쳐 비교하면 p=5/2인 오른쪽 조각의 꼭짓점에서 p+q=25/4로 가장 높다."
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": null,
    "category": "사전식 배열",
    "tags": [
      "단답형",
      "사전식배열",
      "순열",
      "자연수"
    ],
    "content": "$5$개의 숫자 $0, 1, 2, 3, 4$를 한 번씩만 사용하여 만들 수 있는 다섯 자리 자연수를 크기가 작은 수부터 크기 순으로 모두 나열할 때, $32410$은 $n$번째 수이다. 자연수 $n$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$66$",
    "solution": "$32410$보다 작은 다섯 자리 수의 개수를 앞자리부터 차례로 세면 다음과 같다.\n- $1\\square\\square\\square\\square$: $4!=24$개\n- $2\\square\\square\\square\\square$: $4!=24$개\n- $30\\square\\square\\square$: $3!=6$개\n- $31\\square\\square\\square$: $3!=6$개\n- $320\\square\\square$: $2!=2$개\n- $321\\square\\square$: $2!=2$개\n- $32401$: $1$개\n지금까지 모두 $24+24+6+6+2+2+1=65$개이므로 $32410$은 $66$번째 수이다. 따라서 $n=66$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "0을 포함한 5자리 자연수의 오름차순에서 32410의 순서를 구하는 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "앞자리별 순열 개수 합산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대상 수를 $32410$으로 바꾸어 앞자리별 순열 누적을 새로 계산하게 했다.",
    "level": "중",
    "primaryMethod": "만 자리부터 한 자리씩 고정하며 $32410$보다 작은 수의 개수를 순열로 누적해 $65+1=66$을 구한다.",
    "decisiveStep": "$32401$ 다음 수가 $32410$임을 빠뜨리지 않고 $+1$한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "사전식배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-188(DIRECT_ACTIVE): 0 포함 다섯 자리 수 사전식 배열 순서 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "사전식배열",
            "src": "stem",
            "quote": "크기가 작은 수부터 크기 순으로 모두 나열할 때"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "$1\\square\\square\\square\\square$: $4!=24$개",
            "evidenceType": "IMPLIED",
            "justification": "고정된 자릿수 뒤의 순열 개수를 누적 합산함"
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
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q19-solution.svg",
    "solutionImageAlt": "처음 다른 자리를 기준으로 1·2 시작, 30·31 시작, 320·321 시작, 32401 네 묶음으로 나눈다.",
    "solutionImageCaption": "처음 다른 자리를 기준으로 1·2 시작, 30·31 시작, 320·321 시작, 32401 네 묶음으로 나눈다."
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
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": null,
    "category": "이차함수와 직선의 접선",
    "tags": [
      "단답형",
      "이차함수",
      "직선",
      "판별식"
    ],
    "content": "이차함수 $f(x)=x^2+ax+2$의 그래프와 직선 $y=3x-2$가 접하고 $f(-1)<0$일 때, $f(3)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$32$",
    "solution": "이차함수와 직선이 접하므로 방정식 $x^2+ax+2=3x-2$, 즉 $x^2+(a-3)x+4=0$의 판별식 $D=0$이어야 한다.\n$$D=(a-3)^2-16=0 \\implies a-3=\\pm 4 \\implies a=7 \\text{ 또는 } a=-1$$\n한편 $f(-1)=1-a+2=3-a<0$에서 $a>3$이므로 $a=7$이다.\n따라서 $f(x)=x^2+7x+2$이므로 $f(3)=9+21+2=32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 접선 조건 D=0과 부등식 조건 f(-1)<0으로 f(3)을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 D=0과 부호 필터링만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선 방정식과 함숫값 계산 지점($f(3)$)을 모두 새로 구성했다.",
    "level": "중",
    "primaryMethod": "접선 조건 $D=(a-3)^2-16=0$에서 $a=7, -1$을 구한 뒤 $f(-1)<0$으로 $a=7$을 택한다.",
    "decisiveStep": "두 후보 $a=7, -1$ 중 $f(-1)=3-a<0$을 만족하는 $a=7$만 취한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-168(DIRECT_ACTIVE): 접선 조건과 함숫값 부호로 이차함수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2+ax+2$의 그래프와"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "접할 조건 D=0과 f(-1)<0으로 a를 결정함"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=3x-2$가 접하고"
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
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": null,
    "category": "이차부등식의 활용",
    "tags": [
      "단답형",
      "이차부등식"
    ],
    "content": "한정판 상품 $A$의 총판매 수량이 $x$ ($0\\le x\\le 1400$)개로 예상될 때, 판매 단가는 $(14-0.01x)$만 원, 설비 투자 비용은 $800$만 원, 상품 $1$개 생산 비용은 $4$만 원이다. 총이익을 $f(x)$만 원이라 할 때, 다음 물음에 답하시오. [총 5점]\n1) 총이익이 $1300$만 원 이상일 때, $x$에 대한 부등식을 세우시오. [3점]\n2) 1)에서 세운 부등식을 풀어 $x$의 값의 범위를 구하고, 총이익이 $1300$만 원 이상일 때 최소로 판매할 수 있는 총판매 수량을 구하시오. [2점]",
    "choices": [],
    "answer": "1) $-0.01x^2+10x-800\\ge 1300$ 2) $300\\le x\\le 700$, 최소 $300$개",
    "solution": "1) 총수입은 $x(14-0.01x)$만 원, 총비용은 $(800+4x)$만 원이므로\n$$f(x)=x(14-0.01x)-(800+4x)=-0.01x^2+10x-800$$\n총이익이 $1300$만 원 이상일 조건은 $-0.01x^2+10x-800\\ge 1300$이다.\n2) 부등식을 정리하면 $-0.01x^2+10x-2100\\ge 0$, 양변에 $-100$을 곱하면\n$$x^2-1000x+210000=(x-300)(x-700)\\le 0$$\n따라서 $x$의 값의 범위는 $300\\le x\\le 700$이고, 최소 판매 수량은 $300$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "단가와 비용 조건으로 총이익 이차부등식을 세워 판매량 범위를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이익 식 세우기와 이차부등식 인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판매 단가와 고정·단위 비용, 목표 이익($1300$만 원)을 재설계해 새로운 구간 $[300, 700]$을 구하게 했다.",
    "level": "중",
    "primaryMethod": "$f(x)=x(14-0.01x)-(800+4x)\\ge 1300$을 세운 뒤 $-100$을 곱해 $(x-300)(x-700)\\le 0$을 푼다.",
    "decisiveStep": "소수 계수 $-0.01$을 없애기 위해 $-100$을 곱할 때 부등호 방향을 바꾼다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-180(DIRECT_ACTIVE): 총이익 이차부등식 모델링 및 최소 판매 수량"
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
            "src": "solution",
            "quote": "부등식을 정리하면 $-0.01x^2+10x-2100\\ge 0$"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "x^2-1000x+210000=(x-300)(x-700)\\le 0",
            "evidenceType": "IMPLIED",
            "justification": "양변에 -100을 곱해 정수 계수 이차부등식으로 인수분해함"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "$x$에 대한 부등식을 세우시오."
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q21-solution.svg",
    "solutionImageAlt": "총이익이 1300만 원에 닿는 두 판매량은 300개와 700개로, 그 사이에서 조건을 만족한다.",
    "solutionImageCaption": "총이익이 1300만 원에 닿는 두 판매량은 300개와 700개로, 그 사이에서 조건을 만족한다."
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "vertical",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": null,
    "category": "도형 넓이의 합 최솟값",
    "tags": [
      "단답형",
      "정사각형",
      "이차함수",
      "넓이",
      "최솟값"
    ],
    "content": "그림과 같이 한 변의 길이가 $2$인 정사각형 $ABCD$에서 선분 $BC$의 연장선 위에 $\\overline{BF}=\\overline{CG}$가 되도록 두 점 $F, G$를 잡는다. 선분 $FG$를 한 변으로 하고 점 $E$를 꼭짓점으로 갖는 정삼각형 $EFG$가 선분 $AD$와 두 점 $H, J$에서 만난다(단, $H$는 선분 $EF$ 위, $J$는 선분 $EG$ 위에 있다). 선분 $EF$가 선분 $AB$와 만나는 점을 $I$라 할 때, 삼각형 $EHJ$의 넓이와 삼각형 $AIH$의 넓이의 합의 최솟값을 구하시오. (단, $\\dfrac{2\\sqrt{3}}{3}-1\\le\\overline{BF}<\\dfrac{2\\sqrt{3}}{3}$) [6점]",
    "choices": [],
    "answer": "$\\dfrac{\\sqrt{3}}{3}$",
    "solution": "$B(0, 0), C(2, 0), A(0, 2), D(2, 2)$로 좌표축을 잡고 $\\overline{BF}=\\overline{CG}=t$라 하자. 그러면 $F(-t, 0)$, $G(2+t, 0)$이므로 $\\overline{FG}=2+2t$이고, 정삼각형 $EFG$의 꼭짓점은 $E(1, \\sqrt{3}(t+1))$이다.\n선분 $EF$의 기울기는 $\\tan 60^\\circ=\\sqrt{3}$이므로 직선 $EF$의 방정식은 $y=\\sqrt{3}(x+t)$이다.\n- $x=0$을 대입하면 $I(0, \\sqrt{3}t)$이므로 $\\overline{AI}=2-\\sqrt{3}t$이다.\n- $y=2$를 대입하면 $x_H=\\dfrac{2}{\\sqrt{3}}-t$이므로 $\\overline{AH}=\\dfrac{2}{\\sqrt{3}}-t$이다.\n따라서 삼각형 $AIH$의 넓이는\n$$\\triangle AIH=\\frac{1}{2}\\left(\\frac{2}{\\sqrt{3}}-t\\right)(2-\\sqrt{3}t)=\\frac{\\sqrt{3}}{2}\\left(\\frac{2}{\\sqrt{3}}-t\\right)^2$$\n한편 정삼각형 $EFG$와 닮음인 정삼각형 $EHJ$의 높이는 $h=\\sqrt{3}(t+1)-2$이므로 넓이는\n$$\\triangle EHJ=\\frac{h^2}{\\sqrt{3}}=\\frac{\\{\\sqrt{3}(t+1)-2\\}^2}{\\sqrt{3}}=\\sqrt{3}\\left(t+1-\\frac{2}{\\sqrt{3}}\\right)^2$$\n$u=\\dfrac{2}{\\sqrt{3}}-t$라 놓으면 $0<u<1$이다. $u=1$이면 $H=J$가 되어 발문의 서로 다른 두 점 조건에 맞지 않는다. 두 넓이의 합 $S(u)$는\n$$S(u)=\\sqrt{3}(1-u)^2+\\frac{\\sqrt{3}}{2}u^2=\\sqrt{3}\\left(\\frac{3}{2}u^2-2u+1\\right)=\\frac{3\\sqrt{3}}{2}\\left(u-\\frac{2}{3}\\right)^2+\\frac{\\sqrt{3}}{3}$$\n$u=\\dfrac{2}{3}$는 $0<u<1$에 포함되므로 구하는 넓이의 합의 최솟값은 $\\dfrac{\\sqrt{3}}{3}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "정사각형 ABCD와 연장선 위 정삼각형 EFG의 겹침 기하 도식은 작도 명세로 관리함",
      "constructionSpec": {
        "type": "square_equilateral_overlap",
        "square": {
          "A": [
            0,
            2
          ],
          "B": [
            0,
            0
          ],
          "C": [
            2,
            0
          ],
          "D": [
            2,
            2
          ]
        },
        "extensions": {
          "F": "on left extension of BC",
          "G": "on right extension of BC",
          "BF": "equal to CG"
        },
        "equilateralTriangle": "EFG above FG",
        "intersections": {
          "H": "EF & AD",
          "I": "EF & AB",
          "J": "EG & AD"
        },
        "notes": "한 변 길이 2인 정사각형 ABCD와 BC 연장선 위 BF=CG가 되도록 잡은 정삼각형 EFG 및 교점 H, I, J를 그린다."
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 설정 후 두 삼각형 넓이를 u에 대한 이차함수로 표현해 최솟값을 구하는 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각형 한 변의 길이를 $2$로 바꾸어 새로운 좌표·치환식을 세워 최솟값을 구하게 한 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$B(0,0)$ 기준 좌표를 잡아 두 삼각형의 넓이를 $u=\\frac{2}{\\sqrt{3}}-t$의 이차함수로 나타내어 최솟값을 구한다.",
    "decisiveStep": "$u=\\frac{2}{\\sqrt{3}}-t$로 치환하면 두 넓이의 합이 $\\frac{3\\sqrt{3}}{2}(u-\\frac{2}{3})^2+\\frac{\\sqrt{3}}{3}$으로 간단히 정리된다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-171(DIRECT_ACTIVE): 정사각형·정삼각형 겹침 넓이 합 최솟값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "넓이의 합의 최솟값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "S(u)=\\sqrt{3}(1-u)^2+\\frac{\\sqrt{3}}{2}u^2",
            "evidenceType": "IMPLIED",
            "justification": "좌표 설정 후 넓이 합을 u에 대한 이차함수 표준형으로 구함"
          }
        ],
        "given": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "한 변의 길이가 $2$인 정사각형 $ABCD$에서"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $EHJ$의 넓이와 삼각형 $AIH$의 넓이의 합의"
          }
        ]
      }
    },
    "hold": "",
    "image": "assets/images/26_팔마고_1학기_기말_고1_유사2/q22-problem.svg",
    "imageAlt": "정사각형과 정삼각형의 배치 및 H, I, J의 이름만 표시한다. 물은 최솟값이나 그때의 위치는 표시하지 않는다.",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고1_유사2/q22-solution.svg",
    "solutionImageAlt": "허용되는 한 배치에서 AH=u이고 AI=√3u이다. EHJ의 밑변은 2−2u이고 높이는 h=√3(1−u)이다. 그림의 배치는 최솟값을 주는 배치가 아니다.",
    "solutionImageCaption": "허용되는 한 배치에서 AH=u이고 AI=√3u이다. EHJ의 밑변은 2−2u이고 높이는 h=√3(1−u)이다. 그림의 배치는 최솟값을 주는 배치가 아니다."
  }
];
