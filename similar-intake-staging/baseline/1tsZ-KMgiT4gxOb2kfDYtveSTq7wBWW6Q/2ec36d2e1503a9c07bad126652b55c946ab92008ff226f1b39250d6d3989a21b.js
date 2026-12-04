/* 2025학년도 제일고 고1 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "25_제일고_1학기_기말_고1_유사2";
window.examDisplayTitle = "25_제일고_1학기_기말_고1_유사2";
window.examMeta = {
  stem: "25_제일고_1학기_기말_고1_유사2",
  sourceArchiveFile: "original/high/h1/1final/2025/25_제일고_1학기_기말_고1_기출c.js",
  examFolder: "1final",
  grade: "고1",
  curriculum: "2022",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 22,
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
    "points": 4.0,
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
    "category": "여러 가지 방정식과 부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "정수"
    ],
    "content": "연립부등식 $3(x-1) \\lt 5x+3 \\le 2(x+6)$을 만족시키는 정수 $x$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "주어진 연립부등식을 두 개의 부등식으로 나누어 각각 푼다.\n첫째, $3(x-1)<5x+3$에서 $3x-3<5x+3$이므로 $-2x<6$, 즉 $x>-3$이다.\n둘째, $5x+3\\le 2(x+6)$에서 $5x+3\\le 2x+12$이므로 $3x\\le 9$, 즉 $x\\le 3$이다.\n두 범위의 공통부분은 $-3<x\\le 3$이므로 이를 만족시키는 정수 $x$는 $-2, -1, 0, 1, 2, 3$이다.\n따라서 최댓값 $M=3$, 최솟값 $m=-2$이므로 $M-m=3-(-2)=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "A<B<=C 꼴의 연립일차부등식을 풀어 정수 해의 최댓값과 최솟값의 차를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 일차부등식의 해와 공통 범위 내 정수 경계 확인만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 개수 세기에서 양 끝 정수 최댓값 $M$과 최솟값 $m$의 차를 구하는 구조로 전환했다.",
    "level": "하",
    "primaryMethod": "$A<B\\le C$ 꼴을 $A<B$와 $B\\le C$로 분리해 공통 구간을 구한 뒤 정수 최댓값과 최솟값의 차를 계산한다.",
    "decisiveStep": "공통 범위 $-3<x\\le 3$에서 정수 최솟값 $-2$와 최댓값 $3$을 정확히 판별한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립일차부등식",
      "l4": "A<B<=C 꼴의 연립일차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHAIN_LINEAR_INEQ_EXTREMUM",
      "templateKey": "TPL_H1_CHAIN_INEQ_MAX_MINUS_MIN",
      "why": "high1.json H1-RPM-162: 괄호형 연립부등식의 정수 최댓값과 최솟값의 차를 구하도록 구조 변형"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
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
            "term": "최댓값",
            "src": "stem",
            "quote": "정수 $x$의 최댓값을 $M$"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "연립부등식을 두 개의 부등식으로 나누어",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "$3(x-1) \\lt 5x+3 \\le 2(x+6)$"
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "src": "solution",
            "quote": "-3<x\\le 3"
          }
        ]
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
    "category": "여러 가지 방정식과 부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "절댓값"
    ],
    "content": "연립부등식 $\\begin{cases} |x-2| \\le 3 \\\\ -x^2+2x+3 \\lt 0 \\end{cases}$을 만족시키는 모든 정수 $x$의 값의 곱은? [4.1점]",
    "choices": [
      "$12$",
      "$15$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "첫 번째 부등식 $|x-2|\\le 3$에서 $-3\\le x-2\\le 3$이므로 $-1\\le x\\le 5$이다.\n두 번째 부등식 $-x^2+2x+3<0$의 양변에 $-1$을 곱하면 $x^2-2x-3>0$이고, 인수분해하면 $(x-3)(x+1)>0$이므로 $x<-1$ 또는 $x>3$이다.\n두 해의 공통부분은 $3<x\\le 5$이므로 만족시키는 정수 $x$는 $4, 5$이다.\n따라서 구하는 모든 정수의 곱은 $4\\times 5=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 일차부등식과 이차부등식의 연립해에서 정수 해의 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 구간 변환과 이차식 인수분해만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 부등식과 바깥 구간 이차부등식의 교집합에서 정수의 곱을 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "절댓값 부등식과 최고차항 부호가 음수인 이차부등식을 각각 푼 뒤 공통 구간의 정수 해를 곱한다.",
    "decisiveStep": "공통 구간 $3<x\\le 5$에서 $x=3$ 제외, $x=5$ 포함 여부를 가려 $4, 5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립이차부등식",
      "l4": "절댓값과 이차부등식의 연립"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_ABS_QUAD_PROD",
      "templateKey": "TPL_H1_ABS_LE_AND_OUTER_QUAD",
      "why": "high1.json H1-RPM-172: 일차부등식을 절댓값 부등식으로, 합을 곱으로 바꾼 구조 변형"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_VARIABLE_SIGN",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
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
            "term": "곱",
            "src": "stem",
            "quote": "모든 정수 $x$의 값의 곱"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "인수분해하면 $(x-3)(x+1)>0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "|x-2| \\le 3"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "공통부분은 $3<x\\le 5$"
          }
        ]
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
    "category": "여러 가지 방정식과 부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "판별식"
    ],
    "content": "부등식 $(a-2)x^2+2(a-2)x+4 \\gt 0$이 모든 실수 $x$에 대하여 성립하도록 하는 정수 $a$의 개수는? [4.2점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "최고차항의 계수가 $0$인 경우와 $0$이 아닌 경우로 나누어 생각한다.\n(i) $a-2=0$, 즉 $a=2$일 때, 주어진 부등식은 $4>0$이 되어 모든 실수 $x$에 대하여 항상 성립한다.\n(ii) $a\\ne 2$일 때, 모든 실수 $x$에 대하여 이차부등식이 성립하려면 $a-2>0$이고 이차방정식 $(a-2)x^2+2(a-2)x+4=0$의 판별식 $D<0$이어야 한다.\n$\\dfrac{D}{4}=(a-2)^2-4(a-2)=(a-2)(a-6)<0$이므로 $2<a<6$이다.\n(i), (ii)에 의하여 $2\\le a<6$이므로 정수 $a$는 $2, 3, 4, 5$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미정계수가 최고차항에 포함된 부등식이 모든 실수에 대해 성립할 조건을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 계수 0 여부 경우분류와 판별식 부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수에 미지수 $a-2$를 배치해 $a=2$ 경계 포함 여부를 판별하도록 진화시켰다.",
    "level": "중",
    "primaryMethod": "최고차항 계수 $a-2=0$인 경우를 먼저 확인하고, $a-2>0$일 때 판별식 $D<0$ 조건을 적용한다.",
    "decisiveStep": "$a=2$일 때 $4>0$이 항등적으로 성립함을 놓치지 않고 $2\\le a<6$을 도출한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "이차부등식",
      "l4": "항상 성립하는 부등식의 계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_ALWAYS_POS_PARAM",
      "templateKey": "TPL_H1_LEADING_PARAM_ZERO_CHECK",
      "why": "high1.json H1-RPM-170: 해가 존재할 조건을 모든 실수 성립 및 최고차항 계수 0 판별 구조로 변형"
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
            "quote": "정수 $a$의 개수"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$"
          }
        ],
        "condition": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "최고차항의 계수가 $0$인 경우와 $0$이 아닌 경우로 나누어"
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
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "여러 가지 방정식과 부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases} x^2-5x+4 \\le 0 \\\\ x^2-4ax+3a^2 \\lt 0 \\end{cases}$을 만족시키는 정수 $x$가 오직 $1$개 존재하도록 하는 모든 자연수 $a$의 값의 합은? [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "첫 번째 부등식 $(x-1)(x-4)\\le 0$의 해는 $1\\le x\\le 4$이다.\n두 번째 부등식 $(x-a)(x-3a)<0$에서 $a$는 자연수이므로 $a<x<3a$이다.\n자연수 $a$의 값에 따라 공통 범위 내 정수 해의 개수를 조사한다.\n(i) $a=1$일 때, $1<x<3$과 $1\\le x\\le 4$의 공통부분은 $1<x<3$이므로 정수 $x$는 $2$의 $1$개이다.\n(ii) $a=2$일 때, $2<x<6$과 $1\\le x\\le 4$의 공통부분은 $2<x\\le 4$이므로 정수 $x$는 $3, 4$의 $2$개이다.\n(iii) $a=3$일 때, $3<x<9$와 $1\\le x\\le 4$의 공통부분은 $3<x\\le 4$이므로 정수 $x$는 $4$의 $1$개이다.\n(iv) $a\\ge 4$일 때, $4<a<x<3a$이므로 $1\\le x\\le 4$와 공통부분이 없다.\n따라서 조건을 만족시키는 자연수 $a$는 $1, 3$이므로 합은 $1+3=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차부등식의 연립해에 정수가 오직 1개 포함될 자연수 매개변수를 찾는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 부등식 인수분해 후 자연수 a 값별 교집합 정수 개수를 대조하는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해가 없는 조건에서 벗어나 자연수 $a$에 따라 열린 구간과 닫힌 구간의 교집합 속 정수 $1$개를 가려내는 문제로 발전시켰다.",
    "level": "중",
    "primaryMethod": "두 이차부등식을 인수분해한 뒤 자연수 $a$ 값에 따라 공통 구간 안의 정수 개수를 직접 판별한다.",
    "decisiveStep": "$a=1$일 때 $x=2$, $a=3$일 때 $x=4$로 각각 정수 해가 $1$개씩 나옴을 모두 찾는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "연립이차부등식",
      "l4": "정수 해가 k개 존재하는 연립부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_QUAD_UNIQUE_INT",
      "templateKey": "TPL_H1_QUAD_INTERSECT_EXACT_1_INT",
      "why": "high1.json H1-RPM-172: 해가 없을 조건을 정수 해가 오직 1개 존재할 조건으로 구조 변형"
    },
    "crossConceptKeys": [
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
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 $a$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "자연수 $a$의 값에 따라"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $a$"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$가 오직 $1$개"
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
    "category": "여러 가지 방정식과 부등식",
    "tags": [
      "객관식",
      "절댓값",
      "정수"
    ],
    "content": "부등식 $|x-1|+2|x+2| \\le 9$를 만족시키는 정수 $x$의 개수는? [4.5점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "절댓값 기호 안의 식이 $0$이 되는 $x=-2, 1$을 기준으로 구간을 나눈다.\n(i) $x<-2$일 때: $-(x-1)-2(x+2)\\le 9 \\implies -3x-3\\le 9 \\implies x\\ge -4$이므로 $-4\\le x<-2$이다.\n(ii) $-2\\le x<1$일 때: $-(x-1)+2(x+2)\\le 9 \\implies x+5\\le 9 \\implies x\\le 4$이므로 $-2\\le x<1$이다.\n(iii) $x\\ge 1$일 때: $(x-1)+2(x+2)\\le 9 \\implies 3x+3\\le 9 \\implies x\\le 2$이므로 $1\\le x\\le 2$이다.\n(i)~(iii)을 합치면 부등식의 해는 $-4\\le x\\le 2$이다.\n따라서 만족시키는 정수 $x$는 $-4, -3, -2, -1, 0, 1, 2$의 $7$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 절댓값의 가중합 일차부등식을 구간 분할로 풀어 정수 해 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=-2, 1 기준 3개 구간 분할 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 절댓값에 서로 다른 계수를 두고 닫힌 구간 해의 정수 개수를 묻도록 구조를 바꾸었다.",
    "level": "중",
    "primaryMethod": "절댓값 내부의 영점 $x=-2, 1$을 기준으로 세 구간으로 나누어 풀고 해의 합집합을 구한다.",
    "decisiveStep": "중간 구간 $-2\\le x<1$에서 부등식 $x\\le 4$가 구간 전체를 포함하므로 $-2\\le x<1$이 그대로 해가 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "일차부등식",
      "l4": "절댓값 기호를 포함한 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ABS_WEIGHTED_SUM_LE",
      "templateKey": "TPL_H1_THREE_REGIONS_ABS_COUNT",
      "why": "high1.json H1-RPM-163: 절댓값 차 부등식을 계수가 다른 두 절댓값의 합 부등식으로 변형"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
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
            "quote": "정수 $x$의 개수"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "구간을 나눈다",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "$|x-1|+2|x+2| \\le 9$"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "해는 $-4\\le x\\le 2$"
          }
        ]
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
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수",
    "tags": [
      "객관식",
      "근의분리",
      "이차방정식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2kx+k+2=0$의 서로 다른 두 실근이 모두 $0$과 $3$ 사이에 있을 때, 실수 $k$의 값의 범위는? [4.6점]",
    "choices": [
      "$k \\gt 2$",
      "$0 \\lt k \\lt \\dfrac{11}{5}$",
      "$-1 \\lt k \\lt 2$",
      "$2 \\lt k \\lt \\dfrac{11}{5}$",
      "$1 \\lt k \\lt \\dfrac{11}{5}$"
    ],
    "answer": "④",
    "solution": "$f(x)=x^2-2kx+k+2$라 하면 이차방정식 $f(x)=0$의 서로 다른 두 실근이 모두 $0<x<3$에 있어야 하므로 다음 세 조건을 동시에 만족해야 한다.\n(i) 판별식 $D>0$: $\\dfrac{D}{4}=k^2-(k+2)=(k-2)(k+1)>0$에서 $k<-1$ 또는 $k>2$이다.\n(ii) 축의 위치: 대칭축 $x=k$가 $0<k<3$을 만족한다.\n(iii) 경계에서의 함숫값: $f(0)=k+2>0 \\implies k>-2$, $f(3)=9-6k+k+2=11-5k>0 \\implies k<\\dfrac{11}{5}$이다.\n(i), (ii), (iii)의 공통 범위를 구하면 $2<k<\\dfrac{11}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 서로 다른 두 실근이 열린 구간 (0, 3)에 놓일 매개변수 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식, 축의 위치, 경계 함숫값 부호 세 조건의 연립만으로 풀리는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 경계 부호 대입에서 판별식·대칭축·양 끝 함숫값의 세 조건을 모두 점검하는 근의 분리 유형으로 진화시켰다.",
    "level": "중",
    "primaryMethod": "근의 분리 원리에 따라 판별식 $D>0$, 축의 위치 $0<k<3$, 경계 함숫값 $f(0)>0, f(3)>0$을 모두 연립한다.",
    "decisiveStep": "$k>2$와 $k<\\frac{11}{5}$를 결합해 $2<k<\\frac{11}{5}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식의 실근의 위치",
      "l4": "두 근이 모두 열린 구간에 있을 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_LOC_BOTH_IN_OPEN",
      "templateKey": "TPL_H1_DISCR_AXIS_BOUNDARY_0_3",
      "why": "high1.json H1-RPM-173: 한 근 기준 근의 분리를 두 근이 모두 (0, 3) 사이에 있을 조건으로 변형"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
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
            "term": "범위",
            "src": "stem",
            "quote": "실수 $k$의 값의 범위"
          }
        ],
        "method": [
          {
            "term": "근의분리",
            "src": "solution",
            "quote": "판별식 $D>0$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2kx+k+2=0$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근이 모두 $0$과 $3$ 사이에"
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
    "category": "여러 가지 방정식과 부등식",
    "tags": [
      "객관식",
      "절댓값",
      "부등식"
    ],
    "content": "부등식 $||x-2|-3| \\le 2$를 만족시키는 정수 $x$의 개수는? [4.7점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "④",
    "solution": "바깥쪽 절댓값을 먼저 풀면 $-2\\le |x-2|-3\\le 2$이므로 각 변에 $3$을 더하면 $1\\le |x-2|\\le 5$이다.\n(i) $|x-2|\\ge 1$에서 $x-2\\le -1$ 또는 $x-2\\ge 1$이므로 $x\\le 1$ 또는 $x\\ge 3$이다.\n(ii) $|x-2|\\le 5$에서 $-5\\le x-2\\le 5$이므로 $-3\\le x\\le 7$이다.\n(i), (ii)의 공통 범위는 $-3\\le x\\le 1$ 또는 $3\\le x\\le 7$이다.\n따라서 정수 $x$는 $-3, -2, -1, 0, 1$의 $5$개와 $3, 4, 5, 6, 7$의 $5$개를 합쳐 총 $10$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이중 절댓값 부등식 ||x-2|-3|<=2를 단계적으로 풀어 정수 해 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "바깥 절댓값 해제 후 연립 절댓값 부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 절댓값 내부에 상수 $-3$을 두어 가운데 구간이 파이는 두 닫힌 구간의 합집합이 되게 구성했다.",
    "level": "중",
    "primaryMethod": "바깥 절댓값을 먼저 풀어 $1\\le |x-2|\\le 5$로 정리한 뒤 양쪽 부등식의 교집합을 구한다.",
    "decisiveStep": "$-3\\le x\\le 7$에서 $1<x<3$ 구간을 제외해 $-3\\le x\\le 1$ 또는 $3\\le x\\le 7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "부등식",
      "l3": "일차부등식",
      "l4": "이중 절댓값 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_NESTED_ABS_INEQ_COUNT",
      "templateKey": "TPL_H1_DOUBLE_ABS_BAND_INT_COUNT",
      "why": "high1.json H1-RPM-163: |2x-|x||<=3을 상수 이동이 들어간 이중 절댓값 ||x-2|-3|<=2로 변형"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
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
            "quote": "정수 $x$의 개수"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "바깥쪽 절댓값을 먼저 풀면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "$||x-2|-3| \\le 2$"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "공통 범위는 $-3\\le x\\le 1$ 또는 $3\\le x\\le 7$"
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
    "points": 4.8,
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
    "category": "여러 가지 방정식과 부등식",
    "tags": [
      "객관식",
      "삼차방정식",
      "허근"
    ],
    "content": "방정식 $x^2+x+1=0$의 한 허근을 $\\omega$라 하자. 자연수 $n$에 대하여 $f(n)$을 $f(n)=\\dfrac{\\omega}{1+\\omega^2}+\\dfrac{\\omega^2}{1+\\omega^4}+\\dfrac{\\omega^3}{1+\\omega^6}+\\cdots+\\dfrac{\\omega^n}{1+\\omega^{2n}}$으로 정의할 때, 보기에서 옳은 것만을 있는 대로 고른 것은? [4.8점]<br>&lt;보기&gt;<br>ㄱ. $f(3)=-\\dfrac{3}{2}$<br>ㄴ. 모든 자연수 $k$에 대하여 $f(3k+2)-f(3k)=-2$이다.<br>ㄷ. $f(n)$이 정수가 되도록 하는 $50$ 이하의 자연수 $n$의 개수는 $26$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "$\\omega$는 $x^2+x+1=0$의 한 허근이므로 $\\omega^2+\\omega+1=0$이고 $\\omega^3=1$이다.\n일반항 $a_k=\\dfrac{\\omega^k}{1+\\omega^{2k}}$의 값을 $k$를 $3$으로 나눈 나머지에 따라 구한다.\n(i) $k=3m-2$일 때: $\\omega^k=\\omega$, $\\omega^{2k}=\\omega^2$이므로 $a_k=\\dfrac{\\omega}{1+\\omega^2}=\\dfrac{\\omega}{-\\omega}=-1$이다.\n(ii) $k=3m-1$일 때: $\\omega^k=\\omega^2$, $\\omega^{2k}=\\omega^4=\\omega$이므로 $a_k=\\dfrac{\\omega^2}{1+\\omega}=\\dfrac{\\omega^2}{-\\omega^2}=-1$이다.\n(iii) $k=3m$일 때: $\\omega^k=1$, $\\omega^{2k}=1$이므로 $a_k=\\dfrac{1}{1+1}=\\dfrac{1}{2}$이다.\nㄱ. $f(3)=-1-1+\\dfrac{1}{2}=-\\dfrac{3}{2}$이므로 참이다.\nㄴ. $f(3k+2)-f(3k)=a_{3k+1}+a_{3k+2}=-1+(-1)=-2$이므로 참이다.\nㄷ. $f(3m)=-\\dfrac{3}{2}m$, $f(3m+1)=-\\dfrac{3}{2}m-1$, $f(3m+2)=-\\dfrac{3}{2}m-2$이므로 어느 경우든 $m$이 $0$ 또는 짝수일 때만 $f(n)$이 정수이다.\n$50$ 이하에서 $m$이 짝수인 경우를 세면 $n=3m$은 $6, 12, \\dots, 48$ ($8$개), $n=3m+1$은 $1, 7, \\dots, 49$ ($9$개), $n=3m+2$는 $2, 8, \\dots, 50$ ($9$개)으로 총 $8+9+9=26$개이므로 참이다.\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^2+x+1=0의 허근 omega에 대한 분수 합 f(n)의 주기성과 정수 조건을 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "omega^3=1 및 1+omega^2=-omega 치환과 3주기 나머지 분류만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 $1+\\omega^{2k}$를 $\\omega^2+\\omega+1=0$으로 축약한 뒤 주기의 짝수 배수에서만 정수가 되는 정수론적 조건을 결합했다.",
    "level": "상",
    "primaryMethod": "$\\omega^3=1$과 $\\omega^2+\\omega+1=0$을 이용해 일반항 $\\dfrac{\\omega^k}{1+\\omega^{2k}}$를 $3$주기($-1, -1, \\frac{1}{2}$)로 환원한다.",
    "decisiveStep": "$3$항의 합이 $-\\frac{3}{2}$이므로 $n$의 $3$으로 나눈 몫 $m$이 $0$ 또는 짝수일 때만 $f(n)$이 정수가 됨을 파악한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 허근의 성질",
      "l4": "허근 유리식 합의 주기와 정수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_OMEGA_RATIONAL_SUM_TF",
      "templateKey": "TPL_H1_OMEGA_3CYCLE_HALF_INT",
      "why": "high1.json H1-RPM-155: 단순 역수 합을 1+omega^{2k} 분모 형태의 주기 합과 정수 판별 ㄷ 선지로 고도화"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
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
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$"
          }
        ],
        "method": [
          {
            "term": "나머지",
            "src": "solution",
            "quote": "$3$으로 나눈 나머지에 따라",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "단위근",
            "src": "solution",
            "quote": "\\omega^3=1"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "$f(n)$이 정수가 되도록"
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
    "points": 4.8,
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
    "category": "여러 가지 방정식과 부등식",
    "tags": [
      "객관식",
      "사차방정식",
      "근과계수의관계"
    ],
    "content": "$x$에 대한 사차방정식 $x^4-20x^2+k=0$ ($k>0$)의 서로 다른 네 실근을 크기 순으로 $\\alpha \\lt \\beta \\lt \\gamma \\lt \\delta$라 할 때, $\\delta - \\gamma = \\gamma - \\beta$가 성립한다. 이때 상수 $k$의 값은? [4.8점]",
    "choices": [
      "$16$",
      "$25$",
      "$36$",
      "$49$",
      "$64$"
    ],
    "answer": "③",
    "solution": "사차방정식 $x^4-20x^2+k=0$은 $x$의 짝수 차수 항만 포함하므로 네 실근은 원점에 대하여 대칭이다.\n따라서 $\\alpha=-\\delta$, $\\beta=-\\gamma$ ($0<\\gamma<\\delta$)로 놓을 수 있다.\n주어진 조건 $\\delta-\\gamma=\\gamma-\\beta$에 $\\beta=-\\gamma$를 대입하면 $\\delta-\\gamma=2\\gamma$, 즉 $\\delta=3\\gamma$이다.\n$x^2=t$로 치환하면 이차방정식 $t^2-20t+k=0$의 두 근이 $\\gamma^2$과 $\\delta^2$이다.\n근과 계수의 관계에 의하여 $\\gamma^2+\\delta^2=20$이고, $\\delta=3\\gamma$를 대입하면 $\\gamma^2+9\\gamma^2=10\\gamma^2=20$에서 $\\gamma^2=2$이다.\n따라서 $\\delta^2=9\\gamma^2=18$이므로 $k=\\gamma^2\\delta^2=2\\times 18=36$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차 사차방정식의 네 실근의 원점 대칭성과 등차 간격 조건으로 미정계수 k를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수차 대칭근 설정과 t=x^2 치환 후 근과 계수의 관계 적용만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 근의 대칭성과 등차 간격 조건을 결합해 $\\delta=3\\gamma$를 스스로 이끌어 내도록 고도화했다.",
    "level": "상",
    "primaryMethod": "복이차방정식의 네 실근이 원점 대칭($-\\delta, -\\gamma, \\gamma, \\delta$)임을 이용해 $\\delta=3\\gamma$를 얻고 근과 계수의 관계로 $k$를 구한다.",
    "decisiveStep": "$\\delta-\\gamma=\\gamma-(-\\gamma)$에서 $\\delta=3\\gamma$를 도출해 $\\gamma^2+\\delta^2=20$에 대입한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "사차방정식",
      "l4": "복이차식의 네 실근과 등차 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_BIQUADRATIC_AP_ROOTS",
      "templateKey": "TPL_H1_SYMMETRIC_4ROOTS_RATIO_K",
      "why": "high1.json H1-RPM-150: 두 근의 합 조건을 네 실근의 등차 간격 조건으로 구조 변형"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $k$의 값"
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
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4-20x^2+k=0$"
          }
        ],
        "condition": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "원점에 대하여 대칭"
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
    "points": 4.0,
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
    "category": "행렬",
    "tags": [
      "객관식",
      "행렬",
      "행렬곱"
    ],
    "content": "행렬 $A$는 $2\\times 3$ 행렬, 행렬 $B$는 $3\\times 4$ 행렬, 행렬 $C$는 $4\\times 2$ 행렬이다. 세 행렬의 곱셈이 정의되고 그 결과가 $3\\times 3$ 행렬이 되는 것은? [4.0점]",
    "choices": [
      "$ABC$",
      "$ACB$",
      "$BCA$",
      "$CAB$",
      "$CBA$"
    ],
    "answer": "③",
    "solution": "행렬의 곱 $PQ$가 정의되려면 $P$의 열의 개수와 $Q$의 행의 개수가 같아야 한다.\n각 행렬의 크기가 $A(2\\times 3)$, $B(3\\times 4)$, $C(4\\times 2)$이므로 연결 가능한 순서는 $A\\to B\\to C\\to A$ 순환 형태이다.\n$BCA$에서 $B(3\\times 4)$와 $C(4\\times 2)$를 곱하면 $3\\times 2$ 행렬이 되고, 여기에 $A(2\\times 3)$을 곱하면 결과는 $3\\times 3$ 행렬이 된다.\n참고로 $ABC$는 $2\\times 2$ 행렬, $CAB$는 $4\\times 4$ 행렬이 되며, $ACB$와 $CBA$는 곱셈이 정의되지 않는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 행렬 A, B, C의 크기가 주어졌을 때 곱셈 가능 여부와 결과 행렬 크기를 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "행과 열의 차원 일치 여부 대조만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 행렬 곱에서 세 행렬의 곱으로 확장해 차원 연결을 한 단계 더 확인하게 했다.",
    "level": "하",
    "primaryMethod": "앞 행렬의 열 수와 뒤 행렬의 행 수가 일치하는지 확인해 $3\\times 3$이 되는 세 행렬의 곱을 찾는다.",
    "decisiveStep": "$B(3\\times 4)C(4\\times 2)A(2\\times 3)$의 양 끝 차원이 $3\\times 3$임을 판별한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈",
      "l4": "세 행렬의 곱셈 정의와 크기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_DIM_CHAIN",
      "templateKey": "TPL_H1_THREE_MATRIX_DIM_MATCH",
      "why": "high1.json H1-RPM-201: 두 행렬 곱 판별을 세 행렬 순환 곱의 크기 판별로 확장"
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
            "quote": "결과가 $3\\times 3$ 행렬"
          }
        ],
        "method": [
          {
            "term": "행렬곱",
            "src": "solution",
            "quote": "행렬의 곱 $PQ$가 정의되려면",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "$A$는 $2\\times 3$ 행렬, 행렬 $B$는 $3\\times 4$ 행렬, 행렬 $C$는 $4\\times 2$ 행렬"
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
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-07-COUNTING_PRINCIPLE",
    "category": "경우의 수",
    "tags": [
      "객관식",
      "경우의수",
      "합의법칙"
    ],
    "content": "서로 다른 두 개의 주사위를 동시에 던질 때, 나오는 두 눈의 수의 차가 $3$ 이상이 되는 경우의 수는? [4.1점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "두 주사위의 눈을 $(a, b)$라 하면 $|a-b|\\ge 3$인 경우를 차의 값에 따라 나누어 센다.\n(i) $|a-b|=3$: $(1, 4), (2, 5), (3, 6), (4, 1), (5, 2), (6, 3)$의 $6$가지\n(ii) $|a-b|=4$: $(1, 5), (2, 6), (5, 1), (6, 2)$의 $4$가지\n(iii) $|a-b|=5$: $(1, 6), (6, 1)$의 $2$가지\n합의 법칙에 의하여 구하는 경우의 수는 $6+4+2=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 주사위 눈의 차가 3 이상인 순서쌍의 개수를 세는 순수 경우의 수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차의 값 3, 4, 5별 순서쌍 나열과 합의 법칙 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 주사위 눈의 합 조건에서 절댓값 차 $|a-b|\\ge 3$ 조건으로 바꾸어 대칭 순서쌍을 세게 했다.",
    "level": "하",
    "primaryMethod": "두 눈의 수의 차 $|a-b|$가 $3, 4, 5$인 경우를 각각 나열한 뒤 합의 법칙으로 더한다.",
    "decisiveStep": "차의 절댓값이므로 $(a, b)$와 $(b, a)$가 모두 포함됨을 빠뜨리지 않고 $6+4+2=12$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "합의 법칙",
      "l4": "두 주사위 눈의 차 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DICE_DIFF_GE",
      "templateKey": "TPL_H1_TWO_DICE_ABS_DIFF_CASE",
      "why": "high1.json H1-RPM-185: 합이 5의 배수인 경우를 차가 3 이상인 경우로 구조 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합의법칙",
            "src": "solution",
            "quote": "합의 법칙에 의하여"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "차의 값에 따라 나누어 센다",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 개의 주사위"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "|a-b|\\ge 3"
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
    "category": "행렬",
    "tags": [
      "객관식",
      "행렬",
      "연립방정식"
    ],
    "content": "등식 $\\begin{pmatrix} a+2b & c-d \\\\ 2a-b & 3c+d \\end{pmatrix}=\\begin{pmatrix} 5 & 1 \\\\ 0 & 7 \\end{pmatrix}$을 만족시키는 상수 $a, b, c, d$에 대하여 $ab+cd$의 값은? [4.3점]",
    "choices": [
      "$4$",
      "$2$",
      "$3$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "두 행렬이 서로 같을 조건에 의하여 대응하는 성분이 각각 같다.\n$\\begin{cases} a+2b=5 \\\\ 2a-b=0 \\end{cases}$에서 $b=2a$를 첫 식에 대입하면 $5a=5$이므로 $a=1, b=2$이다.\n$\\begin{cases} c-d=1 \\\\ 3c+d=7 \\end{cases}$에서 두 식을 더하면 $4c=8$이므로 $c=2, d=1$이다.\n따라서 $ab+cd=1\\times 2+2\\times 1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "2x2 행렬의 상등 조건으로 두 개의 연립일차방정식을 풀어 ab+cd를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대응 성분 비교와 두 연립일차방정식 대입·가감법만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구한 네 미지수를 단순히 더하는 대신 $ab+cd$의 값을 구하도록 변형했다.",
    "level": "하",
    "primaryMethod": "행렬의 상등 조건으로 $(1,1), (2,1)$ 성분과 $(1,2), (2,2)$ 성분의 연립방정식을 각각 풀어 $ab+cd$를 구한다.",
    "decisiveStep": "두 연립방정식에서 $a=1, b=2, c=2, d=1$을 구해 $ab+cd=4$를 계산한다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "서로 같은 행렬",
      "l4": "행렬 상등과 성분 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_EQUALITY_VAL",
      "templateKey": "TPL_H1_2X2_ENTRY_SYSTEM_PROD_SUM",
      "why": "high1.json H1-RPM-199: 단순 네 수의 합을 ab+cd 계산으로 변형"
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
            "src": "solution",
            "quote": "두 행렬이 서로 같을 조건"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "대응하는 성분이 각각 같다",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $a, b, c, d$"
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
    "points": 4.4,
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
    "category": "행렬",
    "tags": [
      "객관식",
      "행렬",
      "연립방정식"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix} 3 & 1 \\\\ -1 & 4 \\end{pmatrix}$, $B=\\begin{pmatrix} 4 & 3 \\\\ 7 & 2 \\end{pmatrix}$에 대하여 연립방정식 $\\begin{cases} 2X+Y=A \\\\ X-2Y=B \\end{cases}$를 만족시키는 행렬 $X$는? [4.4점]",
    "choices": [
      "$\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 2 & -1 \\\\ 1 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$",
      "$\\begin{pmatrix} 2 & 2 \\\\ 1 & 1 \\end{pmatrix}$"
    ],
    "answer": "①",
    "solution": "첫 번째 식의 양변에 $2$를 곱하면 $4X+2Y=2A$이다.\n이 식과 두 번째 식 $X-2Y=B$를 변끼리 더하면 $5X=2A+B$이므로 $X=\\dfrac{1}{5}(2A+B)$이다.\n$2A+B=\\begin{pmatrix} 6 & 2 \\\\ -2 & 8 \\end{pmatrix}+\\begin{pmatrix} 4 & 3 \\\\ 7 & 2 \\end{pmatrix}=\\begin{pmatrix} 10 & 5 \\\\ 5 & 10 \\end{pmatrix}$이다.\n따라서 $X=\\dfrac{1}{5}\\begin{pmatrix} 10 & 5 \\\\ 5 & 10 \\end{pmatrix}=\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 행렬 A, B에 대한 연립일차행렬방정식에서 행렬 X를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "가감법 소거와 행렬의 실수배 및 덧셈 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 식 $3X-2A=X+4B$에서 두 미지행렬 $X, Y$의 연립방정식으로 구조를 확장했다.",
    "level": "중",
    "primaryMethod": "행렬 연립방정식에서 $Y$를 소거해 $5X=2A+B$를 만든 뒤 실수배 $\\frac{1}{5}$을 계산한다.",
    "decisiveStep": "$2A+B=\\begin{pmatrix}10&5\\\\ 5&10\\end{pmatrix}$을 구하고 $\\frac{1}{5}$을 곱해 $X$를 얻는다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 덧셈과 실수배",
      "l4": "행렬 연립일차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_LINEAR_SYSTEM",
      "templateKey": "TPL_H1_2X2_ELIM_MATRIX_EQ",
      "why": "high1.json H1-RPM-200: 단일 행렬 일차방정식을 두 행렬 X, Y의 연립일차방정식으로 변형"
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
            "quote": "행렬 $X$"
          }
        ],
        "method": [
          {
            "term": "실수배",
            "src": "solution",
            "quote": "\\dfrac{1}{5}(2A+B)",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases} 2X+Y=A \\\\ X-2Y=B \\end{cases}$"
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
    "category": "행렬",
    "tags": [
      "객관식",
      "행렬",
      "반례"
    ],
    "content": "이차 정사각행렬 $A, B$에 대하여 다음 중 항상 옳은 것은? (단, $E$는 단위행렬, $O$는 영행렬이다.) [4.5점]",
    "choices": [
      "$A^2=E$이면 $A=E$ 또는 $A=-E$이다.",
      "$A+B=E$이면 $AB=BA$이다.",
      "$A^2=O$이면 $A=O$이다.",
      "$(A+B)(A-B)=A^2-B^2$이다.",
      "$AB=O$이면 $A=O$ 또는 $B=O$이다."
    ],
    "answer": "②",
    "solution": "① 거짓: $A=\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$이면 $A^2=E$이지만 $A\\ne \\pm E$이다.\n② 참: $A+B=E$에서 $B=E-A$이므로 $AB=A(E-A)=A-A^2$이고, $BA=(E-A)A=A-A^2$이다. 따라서 $AB=BA$가 항상 성립한다.\n③ 거짓: $A=\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$이면 $A^2=O$이지만 $A\\ne O$이다.\n④ 거짓: $(A+B)(A-B)=A^2-AB+BA-B^2$이므로 $AB\\ne BA$이면 성립하지 않는다.\n⑤ 거짓: $A=\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}, B=\\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix}$이면 $AB=O$이지만 $A\\ne O, B\\ne O$이다.\n따라서 항상 옳은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 정사각행렬의 연산 성질에 대한 참·거짓을 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "단위행렬 치환 전개와 2x2 반례 제시만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개 보기를 모두 새 명제와 반례($A^2=E, A^2=O, AB=O$ 등)로 구성해 개념 이해를 점검한다.",
    "level": "중",
    "primaryMethod": "행렬 곱셈의 교환법칙이 일반적으로 성립하지 않음을 바탕으로 각 명제의 참·거짓과 반례를 판별한다.",
    "decisiveStep": "$A+B=E$일 때 $B=E-A$를 대입해 $AB=A-A^2=BA$가 항상 성립함을 보인다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 곱셈 성질",
      "l4": "행렬 명제의 참 거짓 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_PROP_TF",
      "templateKey": "TPL_H1_2X2_COUNTEREXAMPLE_COMMUTE",
      "why": "high1.json H1-RPM-202: 기존 5개 명제를 새로운 영인자·멱영·대합 반례와 A+B=E 교환성으로 교체"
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
            "quote": "이차 정사각행렬 $A, B$"
          }
        ],
        "method": [
          {
            "term": "반례",
            "src": "solution",
            "quote": "A=\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "단위행렬",
            "src": "stem",
            "quote": "$E$는 단위행렬"
          }
        ],
        "condition": [
          {
            "term": "영행렬",
            "src": "stem",
            "quote": "$O$는 영행렬"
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
    "category": "순열과 조합",
    "tags": [
      "객관식",
      "조합",
      "직사각형"
    ],
    "content": "가로 $6$칸, 세로 $4$칸으로 이루어진 직사각형 격자판에서 위에서 $2$번째 행, 왼쪽에서 $3$번째 열에 위치한 한 칸이 색칠되어 있다. 이 격자의 선으로 만들 수 있는 사각형 중에서 색칠된 칸을 포함하고 정사각형이 아닌 직사각형의 개수는? [4.6점]",
    "choices": [
      "$48$",
      "$58$",
      "$54$",
      "$62$",
      "$72$"
    ],
    "answer": "②",
    "solution": "격자의 가로선은 위에서부터 $0, 1, 2, 3, 4$번, 세로선은 왼쪽에서부터 $0, 1, 2, 3, 4, 5, 6$번이라 하자.\n색칠된 칸($2$행 $3$열)을 포함하는 모든 직사각형은 위쪽 가로선으로 $\\{0, 1\\}$ 중 $1$개($2$가지), 아래쪽 가로선으로 $\\{2, 3, 4\\}$ 중 $1$개($3$가지), 왼쪽 세로선으로 $\\{0, 1, 2\\}$ 중 $1$개($3$가지), 오른쪽 세로선으로 $\\{3, 4, 5, 6\\}$ 중 $1$개($4$가지)를 택해 만든다.\n따라서 전체 직사각형의 개수는 $2\\times 3\\times 3\\times 4=72$이다.\n이 중 색칠된 칸을 포함하는 정사각형의 개수를 한 변의 길이 $k$에 따라 센다.\n(i) $k=1$: $1$개\n(ii) $k=2$: 가로 위치 $2$가지($1\\sim 2$행, $2\\sim 3$행)와 세로 위치 $2$가지($2\\sim 3$열, $3\\sim 4$열)에서 $2\\times 2=4$개\n(iii) $k=3$: 가로 위치 $2$가지($1\\sim 3$행, $2\\sim 4$행)와 세로 위치 $3$가지($1\\sim 3$열, $2\\sim 4$열, $3\\sim 5$열)에서 $2\\times 3=6$개\n(iv) $k=4$: 가로 위치 $1$가지($1\\sim 4$행)와 세로 위치 $3$가지($1\\sim 4$열, $2\\sim 5$열, $3\\sim 6$열)에서 $1\\times 3=3$개\n정사각형은 모두 $1+4+6+3=14$개이므로, 정사각형이 아닌 직사각형의 개수는 $72-14=58$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "4x6 격자판에서 특정 칸을 포함하는 직사각형 중 정사각형이 아닌 것의 개수를 조합으로 구하는 순수 텍스트 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경계선 선택 곱셈(72개)과 크기별 정사각형 제외(14개) 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 사각형 개수 세기에서 정사각형을 한 변의 길이별로 분류해 빼는 조건을 추가했다.",
    "level": "중",
    "primaryMethod": "특정 칸을 포함하는 전체 직사각형 수에서 크기 $1, 2, 3, 4$별 정사각형의 개수를 빼서 구한다.",
    "decisiveStep": "전체 $2\\times 3\\times 3\\times 4=72$개에서 정사각형 $1+4+6+3=14$개를 정확히 제외한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "특정 칸을 포함하는 직사각형과 정사각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_GRID_RECT_EXCL_SQ",
      "templateKey": "TPL_H1_4X6_CELL_NON_SQ_RECT",
      "why": "high1.json H1-RPM-193: 단순 포함 직사각형 세기에서 정사각형을 제외하는 2단계 조합 문항으로 발전"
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
            "quote": "정사각형이 아닌 직사각형의 개수"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "solution",
            "quote": "정사각형은 모두 $1+4+6+3=14$개이므로",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "정사각형",
            "src": "stem",
            "quote": "정사각형이 아닌"
          }
        ],
        "condition": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "한 변의 길이 $k$에 따라 센다"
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
    "category": "순열과 조합",
    "tags": [
      "객관식",
      "순열",
      "경우분류"
    ],
    "content": "남학생 $3$명과 여학생 $4$명을 일렬로 세울 때, 양쪽 끝에 모두 여학생이 오고 남학생끼리는 서로 이웃하지 않도록 세우는 경우의 수는? [4.6점]",
    "choices": [
      "$144$",
      "$120$",
      "$168$",
      "$192$",
      "$216$"
    ],
    "answer": "①",
    "solution": "먼저 여학생 $4$명을 일렬로 세우는 경우의 수는 $4!=24$이다.\n이렇게 세우면 여학생 $4$명 사이에는 $3$개의 빈 자리가 생기며, 양쪽 끝에는 이미 여학생이 서 있다.\n남학생끼리 이웃하지 않고 양쪽 끝에 여학생이 오려면 남학생 $3$명을 여학생 사이의 $3$개 자리에 하나씩 배치해야 하므로 그 경우의 수는 $3!=6$이다.\n따라서 곱의 법칙에 의하여 구하는 경우의 수는 $24\\times 6=144$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양쪽 끝 여학생 고정과 남학생 비이웃 조건을 만족하는 일렬 배열 순열 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "여학생 4명 배열(4!) 후 내부 3자리 남학생 배치(3!) 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여사건 순열에서 사이끼우기(이웃하지 않는) 순열과 양 끝 조건을 결합한 구조로 변형했다.",
    "level": "중",
    "primaryMethod": "여학생 $4$명을 먼저 일렬로 세워 양쪽 끝을 고정한 뒤 여학생 사이의 $3$개 자리에 남학생 $3$명을 배치한다.",
    "decisiveStep": "양쪽 끝이 여학생이므로 남학생이 들어갈 수 있는 자리가 바깥쪽을 제외한 내부 $3$자리뿐임을 파악한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "양 끝 조건과 이웃하지 않는 순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PERM_ENDS_NON_ADJ",
      "templateKey": "TPL_H1_GIRLS_ENDS_BOYS_GAPS",
      "why": "high1.json H1-RPM-189: 적어도 한쪽 끝 조건을 양 끝 여학생 고정 및 남학생 비이웃 순열로 변형"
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
            "quote": "곱의 법칙에 의하여"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "solution",
            "quote": "여학생 $4$명을 일렬로 세우는 경우의 수는 $4!=24$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "남학생 $3$명과 여학생 $4$명"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "경우의 수",
    "tags": [
      "객관식",
      "경우분류",
      "곱의법칙"
    ],
    "content": "중앙의 원형 영역 $A$를 $4$개의 부채꼴 영역 $B, C, D, E$가 시계 방향으로 둘러싸고 있는 원판이 있다. 영역 $A$는 $B, C, D, E$와 모두 인접하고, 바깥쪽 영역은 $B$와 $C$, $C$와 $D$, $D$와 $E$, $E$와 $B$가 서로 인접할 때, 서로 다른 $5$가지 색 중 전부 또는 일부를 사용하여 인접한 영역을 서로 다른 색으로 칠하는 방법의 수는? (단, 회전하여 일치하는 것은 다른 것으로 본다.) [4.7점]",
    "choices": [
      "$360$",
      "$420$",
      "$480$",
      "$540$",
      "$600$"
    ],
    "answer": "②",
    "solution": "모든 영역과 인접한 중앙 영역 $A$에 칠할 색을 고르는 방법은 $5$가지이다.\n나머지 $4$가지 색으로 바깥쪽 순환 영역 $B, C, D, E$를 칠할 때, 마주 보는 $B$와 $D$의 색이 같은 경우와 다른 경우로 나눈다.\n(i) $B$와 $D$가 같은 색일 때: $B$에 칠할 색은 $4$가지, $D$는 $B$와 같으므로 $1$가지, $C$와 $E$는 각각 $A, B$와 다른 색이므로 $3$가지씩이다. 따라서 $4\\times 1\\times 3\\times 3=36$가지이다.\n(ii) $B$와 $D$가 다른 색일 때: $B$에 $4$가지, $D$에 $3$가지, $C$와 $E$는 각각 $A, B, D$와 다른 색이므로 $2$가지씩이다. 따라서 $4\\times 3\\times 2\\times 2=48$가지이다.\n구하는 방법의 수는 $5\\times (36+48)=5\\times 84=420$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중앙 영역 A와 바깥 4순환 영역 B,C,D,E의 인접 관계가 텍스트로 완결 제시된 색칠 경우의 수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A 선택(5가지) 후 대각 영역 B, D의 동색/이색 경우분류 계산만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 5영역 지도 대신 중앙 허브와 4원형 고리 구조로 바꾸어 $B=D$ vs $B\\ne D$ 분할을 연습하도록 했다.",
    "level": "중",
    "primaryMethod": "가장 인접수가 많은 $A$를 먼저 칠한 뒤 바깥 순환 고리 $B, C, D, E$를 $B=D$와 $B\\ne D$로 경우 분류한다.",
    "decisiveStep": "$B=D$일 때 $36$가지, $B\\ne D$일 때 $48$가지임을 나누어 $5\\times 84=420$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수",
      "l3": "곱의 법칙",
      "l4": "중앙 영역과 4순환 영역 색칠"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COLORING_HUB_CYCLE4",
      "templateKey": "TPL_H1_CENTER_PLUS_4RING_5COLORS",
      "why": "high1.json H1-RPM-187: 그래프 인접 구조를 중앙 허브 A + 4순환 B,C,D,E 대칭 분할 색칠로 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "같은 경우와 다른 경우로 나눈다"
          }
        ],
        "method": [
          {
            "term": "곱의법칙",
            "src": "solution",
            "quote": "5\\times (36+48)=5\\times 84=420",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "서로 다른 $5$가지 색"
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
    "category": "순열과 조합",
    "tags": [
      "객관식",
      "조합",
      "곱의법칙"
    ],
    "content": "서로 다른 $8$켤레의 장갑 $16$짝 중에서 $5$짝을 택할 때, 한 켤레만 짝이 맞도록 택하는 경우의 수는? [4.8점]",
    "choices": [
      "$2240$",
      "$1920$",
      "$2080$",
      "$2400$",
      "$2560$"
    ],
    "answer": "①",
    "solution": "짝이 맞는 한 켤레를 $8$켤레 중에서 고르는 경우의 수는 ${}_{8}\\mathrm{C}_{1}=8$이다.\n나머지 $3$짝은 남은 $7$켤레 중에서 서로 다른 $3$켤레를 고른 뒤, 각 켤레에서 왼손용 또는 오른손용 중 $1$짝씩을 택해야 짝이 맞지 않는다.\n그 경우의 수는 ${}_{7}\\mathrm{C}_{3}\\times 2^3=35\\times 8=280$이다.\n따라서 곱의 법칙에 의하여 구하는 경우의 수는 $8\\times 280=2240$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "8켤레 장갑 16짝 중 5짝을 택할 때 한 켤레만 짝이 맞는 조합 경우의 수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝 맞는 1켤레 선택(8C1)과 나머지 3짝 비매칭 선택(7C3 * 2^3) 곱셈만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝이 맞는 켤레 수를 $1$켤레로, 뽑는 개수를 홀수($5$짝)로 바꾸어 $2^3$ 계산을 적용하게 했다.",
    "level": "중",
    "primaryMethod": "짝이 맞는 $1$켤레를 먼저 택하고, 나머지 $3$짝은 남은 $7$켤레에서 서로 다른 $3$켤레를 뽑아 각 $2$가지 중 $1$짝씩 선택한다.",
    "decisiveStep": "짝이 맞지 않는 $3$짝을 고를 때 ${}_{7}\\mathrm{C}_{3}\\times 2^3$임을 정확히 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "신발·장갑 짝맞춤 조합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PAIR_MATCH_1_OF_5",
      "templateKey": "TPL_H1_8PAIRS_PICK5_EXACT1",
      "why": "high1.json H1-RPM-194: 10켤레 중 6짝(2켤레 일치)을 8켤레 중 5짝(1켤레 일치)으로 변형"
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
            "quote": "{}_{8}\\mathrm{C}_{1}=8"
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
            "quote": "서로 다른 $8$켤레의 장갑 $16$짝"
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
    "category": "순열과 조합",
    "tags": [
      "단답형",
      "조합",
      "이차방정식"
    ],
    "content": "등식 ${}_{15}\\mathrm{C}_{r}+{}_{15}\\mathrm{C}_{r+1}={}_{16}\\mathrm{C}_{r^2-2r+1}$을 만족시키는 모든 정수 $r$의 값을 구하시오. [4.0점]",
    "choices": [],
    "answer": "$0, 3$",
    "solution": "조합의 성질에 의하여 ${}_{15}\\mathrm{C}_{r}+{}_{15}\\mathrm{C}_{r+1}={}_{16}\\mathrm{C}_{r+1}$이다. (단, $0\\le r\\le 14$)\n따라서 ${}_{16}\\mathrm{C}_{r+1}={}_{16}\\mathrm{C}_{r^2-2r+1}$이므로 두 경우로 나눈다.\n(i) $r+1=r^2-2r+1$일 때: $r^2-3r=r(r-3)=0$에서 $r=0$ 또는 $r=3$이다. 두 값 모두 $0\\le r\\le 14$와 $0\\le r^2-2r+1\\le 16$을 만족시킨다.\n(ii) $(r+1)+(r^2-2r+1)=16$일 때: $r^2-r-14=0$이므로 정수 $r$은 존재하지 않는다.\n따라서 구하는 모든 정수 $r$의 값은 $0, 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합의 합 공식 15Cr + 15C(r+1) = 16C(r+1)을 적용한 뒤 조합 상등 방정식을 푸는 순수 수식 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "파스칼 성질 치환과 두 이차방정식 정수근 및 정의역 확인만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌변을 두 조합의 합으로 바꾸어 파스칼 성질을 먼저 적용한 뒤 상등 조건을 풀도록 진화시켰다.",
    "level": "중",
    "primaryMethod": "파스칼 항등식 ${}_{n}\\mathrm{C}_{r}+{}_{n}\\mathrm{C}_{r+1}={}_{n+1}\\mathrm{C}_{r+1}$로 좌변을 하나로 합친 뒤 조합의 상등 조건을 적용한다.",
    "decisiveStep": "두 번째 경우 $r^2-r-14=0$에서 정수근이 없음을 확인하고 $r=0, 3$의 범위 조건을 검증한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합의 합 성질과 상등 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMB_PASCAL_EQ",
      "templateKey": "TPL_H1_PASCAL_SUM_TO_COMB_EQ",
      "why": "high1.json H1-RPM-192: 단순 조합 상등 방정식에 파스칼 항등식 1단계를 결합해 구조 변형"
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
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $r$의 값"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "solution",
            "quote": "조합의 성질에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "{}_{15}\\mathrm{C}_{r}+{}_{15}\\mathrm{C}_{r+1}={}_{16}\\mathrm{C}_{r+1}",
            "evidenceType": "IMPLIED"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "0\\le r\\le 14"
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
    "points": 4.0,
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
    "category": "여러 가지 방정식과 부등식",
    "tags": [
      "단답형",
      "연립방정식",
      "대칭식"
    ],
    "content": "연립방정식 $\\begin{cases} x+y=k \\\\ x^2+xy+y^2=12 \\end{cases}$가 오직 한 쌍의 실수해 $(x, y)$를 갖도록 하는 양수 $k$의 값을 구하시오. [4.0점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$x^2+xy+y^2=(x+y)^2-xy=12$에 $x+y=k$를 대입하면 $k^2-xy=12$, 즉 $xy=k^2-12$이다.\n따라서 $x, y$는 $t$에 대한 이차방정식 $t^2-kt+(k^2-12)=0$의 두 근이다.\n이 연립방정식이 오직 한 쌍의 실수해를 가지려면 $x=y$이어야 하므로 위 이차방정식이 중근을 가져야 한다.\n판별식 $D=k^2-4(k^2-12)=48-3k^2=0$에서 $k^2=16$이다.\n$k$는 양수이므로 $k=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭형 연립이차방정식이 오직 한 쌍의 실수해를 가질 양수 k를 구하는 순수 수식 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱으로 이차방정식을 세운 뒤 판별식 D=0을 푸는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식과 원의 연립 대신 $x, y$에 대한 대칭 연립방정식으로 바꾸어 중근 조건을 도출하게 했다.",
    "level": "중",
    "primaryMethod": "$x+y$와 $xy$로 식을 변형해 $t^2-kt+(k^2-12)=0$을 세운 뒤 중근 조건 $D=0$을 푼다.",
    "decisiveStep": "두 근 $(x, y)$와 $(y, x)$가 겹쳐 오직 한 쌍이 되려면 $x=y$, 즉 $D=0$이어야 함을 파악한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "대칭형 연립방정식의 유일한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYM_SYSTEM_UNIQUE_SOL",
      "templateKey": "TPL_H1_SUM_PROD_T_EQ_DISCR0",
      "why": "high1.json H1-RPM-157: 직선과 원 연립에서 대칭식 합·곱 연립방정식의 중근 조건으로 구조 변형"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SYMMETRIC_POLYNOMIAL_REDUCTION",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases} x+y=k \\\\ x^2+xy+y^2=12 \\end{cases}$"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=k^2-4(k^2-12)=48-3k^2=0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "(x+y)^2-xy=12",
            "evidenceType": "IMPLIED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "오직 한 쌍의 실수해를 가지려면"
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
    "points": 6.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬",
    "tags": [
      "단답형",
      "행렬",
      "단위행렬"
    ],
    "content": "이차 정사각행렬 $A, B$와 이차 단위행렬 $E$에 대하여 $A+B=E$, $AB=E$가 성립한다. 자연수 $n$에 대하여 행렬 $A^n+B^n$의 모든 성분의 합을 $f(n)$이라 할 때, $f(1)+f(2)+\\cdots+f(21)$의 값을 구하시오. [6.0점]",
    "choices": [],
    "answer": "$-4$",
    "solution": "$A+B=E$에서 $B=E-A$이므로 $AB=A(E-A)=A-A^2=E$, 즉 $A^2-A+E=O$이다.\n같은 방법으로 $B^2-B+E=O$이다.\n양변에 각각 $A+E$, $B+E$를 곱하면 $A^3+E=O$, $B^3+E=O$이므로 $A^3=-E$, $B^3=-E$이다.\n따라서 $A^6=E, B^6=E$이고, $n=1, 2, 3, 4, 5, 6$에 대하여 $A^n+B^n$을 구하면 다음과 같다.\n$n=1$: $A+B=E$\n$n=2$: $A^2+B^2=(A-E)+(B-E)=E-2E=-E$\n$n=3$: $A^3+B^3=-E-E=-2E$\n$n=4$: $A^4+B^4=-A-B=-E$\n$n=5$: $A^5+B^5=-A^2-B^2=E$\n$n=6$: $A^6+B^6=E+E=2E$\n단위행렬 $E=\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$의 모든 성분의 합은 $2$이므로 $f(1)$부터 $f(6)$까지의 값은 차례로 $2, -2, -4, -2, 2, 4$이고 $6$항의 합은 $0$이다.\n$21=6\\times 3+3$이므로 $f(1)+\\cdots+f(21)=f(19)+f(20)+f(21)=f(1)+f(2)+f(3)=2+(-2)+(-4)=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "A+B=E, AB=E를 만족하는 행렬 A, B에 대해 A^n+B^n의 성분 합을 구하는 순수 수식 단답형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A^2-A+E=O에서 A^3=-E 도출 및 6주기 합 소거 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A+B=O$의 단순 부호 교대 구조에서 $A^2-A+E=O$를 유도해 $6$주기 행렬 거듭제곱을 계산하도록 고도화했다.",
    "level": "상",
    "primaryMethod": "$A+B=E, AB=E$에서 $A^2-A+E=O$와 $A^3=-E$를 이끌어 내어 $A^n+B^n$이 $6$주기로 반복됨을 이용한다.",
    "decisiveStep": "$6$개 항의 합 $2-2-4-2+2+4=0$을 소거해 $f(1)+f(2)+f(3)=-4$만 남긴다.",
    "rpm": {
      "majorUnit": "행렬",
      "midUnit": "행렬",
      "l3": "행렬의 거듭제곱",
      "l4": "A+B=E, AB=E와 6주기 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_MATRIX_SYMMETRIC_POWER_SUM",
      "templateKey": "TPL_H1_CUBE_MINUS_E_6CYCLE_SUM",
      "why": "high1.json H1-RPM-202: A+B=O를 A+B=E로 바꾸어 A^3=-E, B^3=-E의 6주기 행렬 합의 법칙을 유도"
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
            "term": "합",
            "src": "stem",
            "quote": "모든 성분의 합을 $f(n)$"
          }
        ],
        "method": [
          {
            "term": "단위행렬",
            "src": "solution",
            "quote": "$A^3=-E$, $B^3=-E$",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "행렬",
            "src": "stem",
            "quote": "이차 정사각행렬 $A, B$"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "A^2-A+E=O"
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
    "points": 6.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "H22-C1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_EQUATION",
    "conceptClusterKey": "H22-C-06-HIGHER_EQUATION",
    "category": "여러 가지 방정식과 부등식",
    "tags": [
      "단답형",
      "허근",
      "복소수"
    ],
    "content": "자연수 $n$에 대하여 방정식 $x^3+1=0$의 한 허근을 $\\omega$라 하고 $\\omega^n=a_n+b_ni$ ($a_n, b_n$은 실수)라 할 때,<br>$(a_1^2-b_1^2+a_2^2-b_2^2+\\cdots+a_n^2-b_n^2)+(a_1+a_2+\\cdots+a_n)+(b_1+b_2+\\cdots+b_n)$<br>의 값이 정수가 되도록 하는 $100$ 이하의 자연수 $n$의 개수를 구하시오. [6.0점]",
    "choices": [],
    "answer": "$32$",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 한 허근 $\\omega$는 $\\omega=\\dfrac{1\\pm\\sqrt{3}i}{2}$이다. 부호의 대칭성에 의해 $\\omega=\\dfrac{1+\\sqrt{3}i}{2}$로 두어도 결과는 같다.\n$\\omega^6=1$이므로 $k$에 따른 $(a_k, b_k)$와 $a_k^2-b_k^2$의 값은 $6$주기로 반복된다.\n$k=1$: $a_1=\\dfrac{1}{2},\\ b_1=\\dfrac{\\sqrt{3}}{2},\\ a_1^2-b_1^2=-\\dfrac{1}{2}$\n$k=2$: $a_2=-\\dfrac{1}{2},\\ b_2=\\dfrac{\\sqrt{3}}{2},\\ a_2^2-b_2^2=-\\dfrac{1}{2}$\n$k=3$: $a_3=-1,\\ b_3=0,\\ a_3^2-b_3^2=1$\n$k=4$: $a_4=-\\dfrac{1}{2},\\ b_4=-\\dfrac{\\sqrt{3}}{2},\\ a_4^2-b_4^2=-\\dfrac{1}{2}$\n$k=5$: $a_5=\\dfrac{1}{2},\\ b_5=-\\dfrac{\\sqrt{3}}{2},\\ a_5^2-b_5^2=-\\dfrac{1}{2}$\n$k=6$: $a_6=1,\\ b_6=0,\\ a_6^2-b_6^2=1$\n주어진 식을 $S_n=\\sum_{k=1}^n (a_k^2-b_k^2)+\\sum_{k=1}^n a_k+\\sum_{k=1}^n b_k$라 할 때, $n=1, 2, 3, 4, 5, 6$에 대한 $S_n$의 값은 다음과 같다.\n$S_1=-\\dfrac{1}{2}+\\dfrac{1}{2}+\\dfrac{\\sqrt{3}}{2}=\\dfrac{\\sqrt{3}}{2}$\n$S_2=-1+0+\\sqrt{3}=-1+\\sqrt{3}$\n$S_3=0-1+\\sqrt{3}=-1+\\sqrt{3}$\n$S_4=-\\dfrac{1}{2}-\\dfrac{3}{2}+\\dfrac{\\sqrt{3}}{2}=-2+\\dfrac{\\sqrt{3}}{2}$\n$S_5=-1-1+0=-2$\n$S_6=0+0+0=0$\n$6$항의 합이 모두 $0$이므로 $S_n$이 정수가 되는 경우는 $n\\equiv 5 \\pmod 6$ 또는 $n\\equiv 0 \\pmod 6$일 때뿐이다.\n$100$ 이하의 자연수 중 $6q-1$ 꼴은 $5, 11, \\dots, 95$로 $16$개이고, $6q$ 꼴은 $6, 12, \\dots, 96$으로 $16$개이다.\n따라서 구하는 자연수 $n$의 개수는 $16+16=32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x^3+1=0의 허근 거듭제곱의 실수부분과 허수부분으로 만든 식이 정수가 될 n의 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "6주기 성분 표 계산과 유리수·무리수 부분 분리 판별만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 $a_k^2+b_k^2=1$을 $a_k^2-b_k^2$와 $\\sum a_k$로 교체해 분수 소거와 무리수 소거를 함께 판별하도록 고도화했다.",
    "level": "최상",
    "primaryMethod": "$\\omega^n$의 실수부분 $a_n$과 허수부분 $b_n$을 $6$주기로 나열한 뒤 무리수($\\sqrt{3}$) 부분과 분모 $2$가 동시에 소거되는 $n$을 찾는다.",
    "decisiveStep": "$S_6=0$임을 이용해 $n=1\\sim 6$을 조사하면 $n\\equiv 5, 0 \\pmod 6$일 때만 정수이며 $100$ 이하에 $16+16=32$개 존재한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 허근의 성질",
      "l4": "허근 거듭제곱 성분 합의 정수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_OMEGA_REAL_IMAG_INT_COUNT",
      "templateKey": "TPL_H1_X3_PLUS1_6CYCLE_INT_SUM",
      "why": "high1.json H1-RPM-155: a_k^2+b_k^2=1 상수 소거 대신 a_k^2-b_k^2와 a_k, b_k 합으로 6주기 정수 판별 고도화"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_NATURAL_NUMBER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수가 되도록 하는 $100$ 이하의 자연수 $n$의 개수"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "\\omega=\\dfrac{1\\pm\\sqrt{3}i}{2}",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "실수부분",
            "src": "stem",
            "quote": "$\\omega^n=a_n+b_ni$ ($a_n, b_n$은 실수)"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$"
          }
        ]
      }
    },
    "hold": ""
  }
];
