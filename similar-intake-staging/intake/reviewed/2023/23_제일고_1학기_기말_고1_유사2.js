window.examTitle = "23_제일고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2023학년도 제일고 1학년 1학기 기말고사 유사2";
window.examMeta = {
  "stem": "23_제일고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/23_제일고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-12-04"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "고차방정식",
    "tags": [
      "객관식",
      "삼차방정식",
      "근과계수의관계"
    ],
    "content": "삼차방정식 $x^3-4x^2+3x+2=0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때, $\\alpha^2+\\beta^2+\\gamma^2$의 값은? [4.0점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "삼차방정식의 근과 계수의 관계에 의하여 $\\alpha+\\beta+\\gamma=4$, $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=3$이다.\n따라서 $\\alpha^2+\\beta^2+\\gamma^2=(\\alpha+\\beta+\\gamma)^2-2(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)=4^2-2\\cdot 3=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 세 근의 제곱의 합을 근과 계수의 관계로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 곱셈공식 변형만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 세 근의 합 대신 세 근의 제곱의 합 $\\alpha^2+\\beta^2+\\gamma^2$을 묻도록 곱셈공식 변형을 결합했다.",
    "level": "하",
    "primaryMethod": "근과 계수의 관계로 $\\alpha+\\beta+\\gamma=4$, $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=3$을 구해 제곱의 합을 계산한다.",
    "decisiveStep": "$(\\alpha+\\beta+\\gamma)^2-2(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)$ 항등식을 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 근과 계수의 관계",
      "l4": "세 근의 제곱의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CUBIC_VIETA",
      "templateKey": "TPL_CUBIC_SUM_OF_SQUARES",
      "why": "high1.json H1-RPM-039: 세 근 합에서 제곱의 합으로 확장"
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
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계",
            "evidenceType": "NAMED"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-QUADRATIC_SOLVING",
    "conceptClusterKey": "H15-SA-05-QUADRATIC_SOLVING",
    "category": "이차방정식",
    "tags": [
      "객관식",
      "이차방정식",
      "중근",
      "판별식"
    ],
    "content": "이차방정식 $x^2-2(k+1)x+k^2+5k-2=0$이 중근을 가질 때, 실수 $k$의 값은? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-2(k+1)x+k^2+5k-2=0$이 중근을 가지므로 판별식 $D=0$이다.\n$\\dfrac{D}{4}=(k+1)^2-(k^2+5k-2)=k^2+2k+1-k^2-5k+2=-3k+3=0$\n따라서 $k=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차항과 상수항에 매개변수 k가 포함된 이차방정식의 중근 조건을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식 전개 및 일차방정식 풀이만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항에만 있던 미지수 $k$를 일차항과 상수항 모두에 배치해 $(k+1)^2-k^2$ 소거를 확인하도록 변형했다.",
    "level": "하",
    "primaryMethod": "짝수 판별식 $D/4=(k+1)^2-(k^2+5k-2)=0$을 전개해 $k$를 구한다.",
    "decisiveStep": "$k^2$ 항이 소거되어 $-3k+3=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 판별식",
      "l4": "중근 조건 매개변수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_DISCRIMINANT",
      "templateKey": "TPL_DOUBLE_ROOT_LINEAR_PARAM",
      "why": "high1.json H1-RPM-026: 일차항·상수항 동시 매개변수 중근 조건"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "이차함수 $y=-x^2+4x+a$ ($0\\le x\\le 3$)의 최솟값이 $1$일 때, 이 함수의 최댓값은? (단, $a$는 상수) [4.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$y=-x^2+4x+a=-(x-2)^2+a+4$이므로 축은 $x=2$이고 위로 볼록하다.\n제한된 범위 $0\\le x\\le 3$에서 축 $x=2$로부터 가장 먼 $x=0$일 때 최솟값 $a$를 가진다.\n최솟값이 $1$이므로 $a=1$이다.\n따라서 최댓값은 $x=2$일 때 $1+4=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간에서 위로 볼록 이차함수의 최솟값으로부터 상수항을 구한 뒤 최댓값을 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 축 거리 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값을 직접 구하던 문항을 위로 볼록 이차함수의 최솟값 $1$로 $a$를 역산한 뒤 최댓값을 구하는 2단계로 전환했다.",
    "level": "하",
    "primaryMethod": "표준형 $-(x-2)^2+a+4$에서 $x=0$일 때 최솟값 $a=1$을 구한 뒤 꼭짓점 최댓값을 계산한다.",
    "decisiveStep": "축 $x=2$에서 더 먼 경계 $x=0$에서 최솟값이 나옴을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "최솟값 역산 후 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_EXTREMUM",
      "templateKey": "TPL_MIN_GIVEN_FIND_MAX",
      "why": "high1.json H1-RPM-034: 최솟값 역산 후 최댓값 계산"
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
            "quote": "최댓값"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수"
          }
        ],
        "given": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $1$"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_BASIC",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_BASIC",
    "category": "일차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "해"
    ],
    "content": "연립부등식 $\\begin{cases}3x-5\\le x+3\\\\2x+a>x-1\\end{cases}$의 해가 $-3<x\\le b$일 때, $a+b$의 값은? (단, $a$는 상수) [4.4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "첫 번째 부등식 $3x-5\\le x+3$을 풀면 $2x\\le 8$이므로 $x\\le 4$이다.\n두 번째 부등식 $2x+a>x-1$을 풀면 $x>-1-a$이다.\n연립부등식의 해가 $-3<x\\le b$이므로 $-1-a=-3$에서 $a=2$이고, $b=4$이다.\n따라서 $a+b=2+4=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식의 해 구간에서 미지 상수 a와 상한 b를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 일차부등식 풀이와 경계 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양쪽 해를 모두 구하는 대신 한쪽 계수 $a$를 미지수로 두어 해의 경계 $-3$과 비교하도록 역산 구조를 적용했다.",
    "level": "하",
    "primaryMethod": "두 부등식을 각각 $x\\le 4$, $x>-1-a$로 정리한 뒤 해 $-3<x\\le b$와 비교한다.",
    "decisiveStep": "등호 유무에 맞춰 $-1-a=-3$과 $b=4$를 대응시킨다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해가 주어진 연립일차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_LINEAR_INEQ",
      "templateKey": "TPL_GIVEN_INTERVAL_RECOVER_PARAM",
      "why": "high1.json H1-RPM-044: 해 구간에서 미지 상수 역산"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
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
            "quote": "해가 $-3<x\\le b$"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a$는 상수"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_BASIC",
    "conceptClusterKey": "H15-SA-07-EQUATION_BASIC",
    "category": "고차방정식",
    "tags": [
      "객관식",
      "사차방정식",
      "상반방정식",
      "실근"
    ],
    "content": "사차방정식 $x^4-3x^3+2x^2-3x+1=0$의 모든 실근의 합은? [4.4점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$0$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$x=0$은 근이 아니므로 양변을 $x^2$으로 나누면 $x^2-3x+2-\\dfrac{3}{x}+\\dfrac{1}{x^2}=0$이다.\n$x+\\dfrac{1}{x}=t$로 놓으면 $\\left(t^2-2\\right)-3t+2=0$, 즉 $t^2-3t=0$이므로 $t=0$ 또는 $t=3$이다.\n(i) $x+\\dfrac{1}{x}=0$일 때: $x^2+1=0$은 판별식 $D=-4<0$이므로 실근을 갖지 않는다.\n(ii) $x+\\dfrac{1}{x}=3$일 때: $x^2-3x+1=0$은 판별식 $D=9-4=5>0$이므로 서로 다른 두 실근을 갖는다.\n따라서 근과 계수의 관계에 의하여 모든 실근의 합은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상반방정식을 치환한 뒤 판별식으로 실근 존재 여부를 가려 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상반방정식 치환과 판별식 검증만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식 중 하나가 허근을 갖도록 상반방정식 계수를 설계하여 실근 판별식을 반드시 확인하게 했다.",
    "level": "중",
    "primaryMethod": "$x^2$으로 나눈 뒤 $x+\\dfrac{1}{x}=t$로 치환하여 $t=0, 3$ 중 실근을 갖는 $x^2-3x+1=0$을 선별한다.",
    "decisiveStep": "$t=0$인 $x^2+1=0$이 허근임을 판별하고 $x^2-3x+1=0$의 두 실근의 합만 취한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "상반방정식의 실근의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUARTIC_RECIPROCAL",
      "templateKey": "TPL_RECIPROCAL_REAL_ROOT_SUM",
      "why": "high1.json H1-RPM-037: 상반방정식 치환 후 허근 제외 실근 합"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "모든 실근의 합"
          }
        ],
        "method": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식",
            "evidenceType": "DIRECT"
          },
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식",
            "evidenceType": "NAMED"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "일차부등식",
    "tags": [
      "객관식",
      "절댓값",
      "부등식",
      "정수"
    ],
    "content": "부등식 $|x+1|+|2x-4|<7$을 만족시키는 모든 정수 $x$의 값의 합은? [4.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "(i) $x<-1$일 때: $-(x+1)-(2x-4)<7$에서 $-3x+3<7$, $x>-\\dfrac{4}{3}$이므로 $-\\dfrac{4}{3}<x<-1$이다. (정수 없음)\n(ii) $-1\\le x<2$일 때: $(x+1)-(2x-4)<7$에서 $-x+5<7$, $x>-2$이므로 $-1\\le x<2$이다. (정수 $-1, 0, 1$)\n(iii) $x\\ge 2$일 때: $(x+1)+(2x-4)<7$에서 $3x-3<7$, $x<\\dfrac{10}{3}$이므로 $2\\le x<\\dfrac{10}{3}$이다. (정수 $2, 3$)\n(i)~(iii)에 의하여 만족시키는 정수 $x$는 $-1, 0, 1, 2, 3$이므로 그 합은 $-1+0+1+2+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 절댓값 합 부등식의 구간 분리 풀이 후 정수 해 합을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3개 구간 분리 및 정수 추출 합산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 해의 개수 대신 모든 정수 해의 합을 묻도록 하고 음수 구간 $-\\frac{4}{3}<x<-1$ 경계를 정확히 처리하게 했다.",
    "level": "중",
    "primaryMethod": "$x=-1, 2$를 경계로 3구간으로 나누어 해를 구한 뒤 정수 해를 합산한다.",
    "decisiveStep": "$-\\dfrac{4}{3}<x<-1$ 구간에 정수가 없음을 확인하고 $-1, 0, 1, 2, 3$을 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "두 절댓값 부등식 정수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_INEQUALITY",
      "templateKey": "TPL_DOUBLE_ABS_INT_SUM",
      "why": "high1.json H1-RPM-045: 두 절댓값 부등식 정수 해의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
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
            "quote": "모든 정수 $x$의 값의 합"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|x+1|+|2x-4|<7$",
            "evidenceType": "DIRECT"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "연립방정식",
    "tags": [
      "객관식",
      "연립방정식",
      "최댓값"
    ],
    "content": "연립방정식 $\\begin{cases}x^2-xy-2y^2=0\\\\x^2+y^2=10\\end{cases}$의 해를 $x=\\alpha, y=\\beta$라 할 때, $\\alpha-\\beta$의 최댓값은? [4.6점]",
    "choices": [
      "$\\sqrt{2}$",
      "$\\sqrt{5}$",
      "$2\\sqrt{5}$",
      "$3\\sqrt{2}$",
      "$2\\sqrt{10}$"
    ],
    "answer": "③",
    "solution": "첫 번째 방정식 $x^2-xy-2y^2=0$을 인수분해하면 $(x-2y)(x+y)=0$이므로 $x=2y$ 또는 $x=-y$이다.\n(i) $x=2y$일 때: $4y^2+y^2=10$에서 $y^2=2$이므로 $(x, y)=(2\\sqrt{2}, \\sqrt{2})$ 또는 $(-2\\sqrt{2}, -\\sqrt{2})$이다. 이때 $\\alpha-\\beta=\\pm\\sqrt{2}$이다.\n(ii) $x=-y$일 때: $y^2+y^2=10$에서 $y^2=5$이므로 $(x, y)=(-\\sqrt{5}, \\sqrt{5})$ 또는 $(\\sqrt{5}, -\\sqrt{5})$이다. 이때 $\\alpha-\\beta=\\mp 2\\sqrt{5}$이다.\n따라서 $\\alpha-\\beta$의 최댓값은 $2\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동차 이차식의 인수분해로 두 일차식을 얻어 연립방정식 차의 최댓값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 2가지 대입 케이스 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\alpha+\\beta$ 대신 $\\alpha-\\beta$의 최댓값을 묻도록 바꾸어 $x=-y$ 케이스에서 최댓값이 나오도록 구성했다.",
    "level": "중",
    "primaryMethod": "첫째 식 $(x-2y)(x+y)=0$에서 $x=2y, x=-y$를 각각 $x^2+y^2=10$에 대입해 $\\alpha-\\beta$를 비교한다.",
    "decisiveStep": "$x=-y$에서 $(\\sqrt{5}, -\\sqrt{5})$일 때 $\\alpha-\\beta=2\\sqrt{5}$가 최대임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "동차식 연립이차방정식 차의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_QUADRATIC",
      "templateKey": "TPL_HOMOGENEOUS_DIFF_MAX",
      "why": "high1.json H1-RPM-041: 두 근의 차 최댓값 비교"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$\\alpha-\\beta$의 최댓값"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식",
            "evidenceType": "DIRECT"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-COEFFICIENT_COMPARISON",
    "conceptClusterKey": "H15-SA-03-COEFFICIENT_COMPARISON",
    "category": "인수분해",
    "tags": [
      "객관식",
      "인수분해",
      "판별식"
    ],
    "content": "이차다항식 $x^2+xy-2y^2+4x-y+k$가 $x, y$에 대한 두 일차식의 곱으로 인수분해될 때, 실수 $k$의 값은? [4.7점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "주어진 식을 $x$에 대하여 내림차순으로 정리하면 $x^2+(y+4)x-(2y^2+y-k)$이다.\n이 식이 $x, y$에 대한 두 일차식의 곱으로 인수분해되려면 $x$에 대한 이차방정식의 판별식 $D_x$가 $y$에 대한 완전제곱식이어야 한다.\n$D_x=(y+4)^2+4(2y^2+y-k)=9y^2+12y+16-4k$\n이 식이 완전제곱식이 되려면 $y$에 대한 판별식 $D_y=0$이어야 하므로\n$\\dfrac{D_y}{4}=6^2-9(16-4k)=0$, $36-144+36k=0$에서 $36k=108$, 즉 $k=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "xy 항을 포함한 이차식이 두 일차식의 곱으로 인수분해될 때 판별식의 판별식으로 k를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내림차순 정리와 이중 판별식 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$xy$ 항이 없던 원본 식에 $+xy$ 항을 추가하여 $x$에 대한 내림차순 정리와 $D_x$의 완전제곱식 판별($D_y=0$)을 정석으로 적용하게 했다.",
    "level": "중",
    "primaryMethod": "$x$에 대해 내림차순 정리한 뒤 판별식 $D_x$가 $y$의 완전제곱식이 되도록 $D_y=0$을 푼다.",
    "decisiveStep": "$D_x=9y^2+12y+16-4k$에서 $6^2-9(16-4k)=0$을 세운다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "복잡한 식의 인수분해",
      "l4": "두 일차식의 곱으로 인수분해될 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POLY_FACTOR_TWO_LINEAR",
      "templateKey": "TPL_DOUBLE_DISCRIMINANT_XY_TERM",
      "why": "high1.json H1-RPM-013: xy항 포함 이중 판별식 조건"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION",
      "CC_COMPLETE_SQUARE"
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
            "quote": "실수 $k$의 값"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식",
            "evidenceType": "NAMED"
          },
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [],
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "접선",
      "판별식"
    ],
    "content": "점 $(0, t)$를 지나고 이차함수 $y=\\dfrac{1}{2}x^2$의 그래프에 접하는 두 직선이 서로 수직일 때, 상수 $t$의 값은? [4.8점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$-\\dfrac{3}{4}$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$"
    ],
    "answer": "④",
    "solution": "점 $(0, t)$를 지나고 기울기가 $m$인 직선의 방정식은 $y=mx+t$이다.\n이 직선이 이차함수 $y=\\dfrac{1}{2}x^2$의 그래프에 접하므로 이차방정식 $\\dfrac{1}{2}x^2=mx+t$, 즉 $x^2-2mx-2t=0$의 판별식 $D=0$이다.\n$\\dfrac{D}{4}=m^2+2t=0$에서 $m^2+2t=0$이다.\n서로 수직인 두 접선의 기울기를 $m_1, m_2$라 하면 $m_1, m_2$는 이차방정식 $m^2+2t=0$의 두 근이고 $m_1m_2=-1$이다.\n근과 계수의 관계에 의하여 $2t=-1$이므로 $t=-\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선에 그은 두 접선이 수직일 때 y절편 t를 판별식과 기울기 곱으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 판별식 및 기울기 곱 -1 조건만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 포물선 $y=\\frac{1}{2}x^2$으로 방향을 바꾸어 $t<0$인 준선 위 점의 좌표를 구하도록 변형했다.",
    "level": "중상",
    "primaryMethod": "접선 $y=mx+t$와 $y=\\dfrac{1}{2}x^2$의 판별식 $m^2+2t=0$에서 두 근의 곱 $2t=-1$을 푼다.",
    "decisiveStep": "두 접선이 수직이므로 $m$에 대한 이차방정식 $m^2+2t=0$의 두 근의 곱이 $-1$임을 이용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수와 직선의 위치 관계",
      "l4": "포물선에 수직인 두 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARABOLA_PERP_TANGENTS",
      "templateKey": "TPL_ORTHOGONAL_TANGENTS_Y_AXIS",
      "why": "high1.json H1-RPM-033: 아래로 볼록 포물선 준선 y절편 구하기"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $t$의 값"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식",
            "evidenceType": "NAMED"
          },
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=\\dfrac{1}{2}x^2$"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "접선"
    ],
    "content": "다음 중 $y$축에만 접하는 원은? [4.1점]",
    "choices": [
      "$(x-2)^2+(y-2)^2=4$",
      "$(x+3)^2+(y-1)^2=9$",
      "$(x-1)^2+(y+3)^2=9$",
      "$(x-2)^2+(y+2)^2=4$",
      "$(x+2)^2+(y-3)^2=9$"
    ],
    "answer": "②",
    "solution": "중심이 $(a, b)$이고 반지름의 길이가 $r$인 원이 $y$축에만 접하려면 $r=|a|$이고 $r\\ne |b|$이어야 한다.\n① $r=2=|2|=|-2|$이므로 $x$축과 $y$축에 동시에 접한다.\n② 중심 $(-3, 1)$, 반지름 $r=3=|-3|$이고 $r\\ne |1|$이므로 $y$축에만 접한다.\n③ $r=3=|{-3}|$이고 $r\\ne |1|$이므로 $x$축에만 접한다.\n④ $r=2=|2|=|-2|$이므로 $x$축과 $y$축에 동시에 접한다.\n⑤ $r=3=|-3|$이고 $r\\ne |-2|$이므로 $x$축에만 접한다.\n따라서 $y$축에만 접하는 원은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "축에 접하는 원의 조건을 판별하여 y축에만 접하는 원을 고르는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지의 중심 좌표 절댓값과 반지름 비교만으로 끝나는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축에만 접하는 원에서 $y$축에만 접하는 원으로 판별 기준을 바꾸고 동시 접하는 원과 $x$축에만 접하는 원을 오답 선지로 구성했다.",
    "level": "하",
    "primaryMethod": "각 원의 중심 $(a, b)$와 반지름 $r$을 비교해 $r=|a|$이면서 $r\\ne|b|$인 원을 찾는다.",
    "decisiveStep": "중심의 $x$좌표 절댓값 $|-3|=3$이 반지름과 같고 $y$좌표 절댓값 $|1|\\ne 3$임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "좌표축에 접하는 원 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_AXIS_TANGENT",
      "templateKey": "TPL_Y_AXIS_ONLY_TANGENT_CHOICE",
      "why": "high1.json H1-RPM-065: y축에만 접하는 원 선별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "원",
            "src": "stem",
            "quote": "접하는 원"
          }
        ],
        "method": [
          {
            "term": "중심",
            "src": "solution",
            "quote": "중심",
            "evidenceType": "DIRECT"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원"
    ],
    "content": "다음 중 방정식이 나타내는 도형이 원이 되는 것은? [4.2점]",
    "choices": [
      "$x^2+y^2-2x+4y+5=0$",
      "$x^2+y^2+4x-6y+14=0$",
      "$x^2+y^2-6x+2y+10=0$",
      "$x^2+y^2+2x-8y+13=0$",
      "$x^2+y^2-4x-4y+9=0$"
    ],
    "answer": "④",
    "solution": "각 방정식을 $(x-a)^2+(y-b)^2=k$ 꼴로 변형할 때 $k>0$이어야 도형이 원이 된다.\n① $(x-1)^2+(y+2)^2=0$ (점)\n② $(x+2)^2+(y-3)^2=-1<0$ (도형 없음)\n③ $(x-3)^2+(y+1)^2=0$ (점)\n④ $(x+1)^2+(y-4)^2=4>0$ (반지름의 길이가 $2$인 원)\n⑤ $(x-2)^2+(y-2)^2=-1<0$ (도형 없음)\n따라서 방정식이 나타내는 도형이 원이 되는 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식을 표준형으로 고쳐 우변 상수항의 양수 여부를 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "5개 선지의 완전제곱식 표준형 변환만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'원이 아닌 것' 고르기를 '원이 되는 것' 고르기로 반전시키고 점($r^2=0$)과 허원($r^2<0$)을 오답 선지로 배치했다.",
    "level": "하",
    "primaryMethod": "각 방정식을 표준형으로 변형하여 우변의 상수 $r^2>0$인 방정식을 찾는다.",
    "decisiveStep": "④가 $(x+1)^2+(y-4)^2=4>0$임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "원이 될 조건 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_EXISTENCE",
      "templateKey": "TPL_WHICH_IS_A_CIRCLE",
      "why": "high1.json H1-RPM-064: 원이 되는 것 판별로 질문 반전"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "원",
            "src": "stem",
            "quote": "도형이 원이 되는 것"
          }
        ],
        "method": [
          {
            "term": "원",
            "src": "solution",
            "quote": "반지름의 길이가 $2$인 원",
            "evidenceType": "IMPLICIT"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "접선",
      "거리"
    ],
    "content": "다음 직선 중 원 $(x-1)^2+(y+2)^2=5$의 접선이 아닌 것은? [4.3점]",
    "choices": [
      "$2x-y+1=0$",
      "$2x-y-9=0$",
      "$x+2y-2=0$",
      "$x+2y+8=0$",
      "$x-2y+1=0$"
    ],
    "answer": "⑤",
    "solution": "주어진 원의 중심은 $(1, -2)$이고 반지름의 길이는 $\\sqrt{5}$이다. 중심 $(1, -2)$에서 각 직선까지의 거리 $d$가 $\\sqrt{5}$이면 접선이다.\n① $d=\\dfrac{|2+2+1|}{\\sqrt{5}}=\\sqrt{5}$ (접선)\n② $d=\\dfrac{|2+2-9|}{\\sqrt{5}}=\\sqrt{5}$ (접선)\n③ $d=\\dfrac{|1-4-2|}{\\sqrt{5}}=\\sqrt{5}$ (접선)\n④ $d=\\dfrac{|1-4+8|}{\\sqrt{5}}=\\sqrt{5}$ (접선)\n⑤ $d=\\dfrac{|1+4+1|}{\\sqrt{5}}=\\dfrac{6}{\\sqrt{5}}\\ne\\sqrt{5}$ (접선 아님)\n따라서 원의 접선이 아닌 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 원의 중심에서 5개 직선까지의 거리를 계산해 접선 여부를 판별하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 공식 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 중심 원에서 중심 $(1, -2)$인 원으로 이동시켜 점과 직선 사이의 거리 공식을 직접 적용하게 했다.",
    "level": "중",
    "primaryMethod": "원의 중심 $(1, -2)$에서 각 직선까지의 거리 $d$를 구해 $\\sqrt{5}$와 다른 직선을 찾는다.",
    "decisiveStep": "⑤의 거리가 $\\dfrac{6}{\\sqrt{5}}\\ne\\sqrt{5}$임을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "이동된 원의 접선 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TPL_SHIFTED_CIRCLE_NOT_TANGENT",
      "why": "high1.json H1-RPM-067: 중심 (1,-2) 원 접선 판별"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선이 아닌 것"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "까지의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-1)^2+(y+2)^2=5$"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "교점",
      "기울기"
    ],
    "content": "두 직선 $x+2y-5=0$, $2x-y=0$의 교점을 지나고 직선 $x-3y+2=0$에 평행한 직선의 방정식은? [4.4점]",
    "choices": [
      "$x-3y+5=0$",
      "$x-3y-5=0$",
      "$3x+y-5=0$",
      "$3x+y+5=0$",
      "$x+3y-7=0$"
    ],
    "answer": "①",
    "solution": "두 직선 $x+2y-5=0$, $2x-y=0$을 연립하면 $x+4x-5=0$에서 $x=1$, $y=2$이므로 교점은 $(1, 2)$이다.\n직선 $x-3y+2=0$에 평행한 직선의 방정식을 $x-3y+k=0$ ($k\\ne 2$)이라 하고 점 $(1, 2)$를 대입하면 $1-6+k=0$에서 $k=5$이다.\n따라서 구하는 직선의 방정식은 $x-3y+5=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 교점을 지나며 다른 직선에 평행한 직선의 방정식을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 연립 및 평행 직선 상수항 대입만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건에서 평행 조건으로 바꾸고 수직 직선을 오답 선지에 배치하여 평행·수직 혼동 오류를 점검하도록 했다.",
    "level": "하",
    "primaryMethod": "교점 $(1, 2)$를 구한 뒤 $x-3y+k=0$에 대입해 $k=5$를 결정한다.",
    "decisiveStep": "평행하므로 $x, y$의 계수 $1, -3$이 그대로 유지됨을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "교점을 지나는 평행선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_PARALLEL",
      "templateKey": "TPL_INTERSECTION_PARALLEL_LINE",
      "why": "high1.json H1-RPM-061: 교점을 지나는 평행선으로 전환"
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
            "term": "직선",
            "src": "stem",
            "quote": "직선의 방정식"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "교점",
            "evidenceType": "DIRECT"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "직선",
      "중심"
    ],
    "content": "직선 $ax+by-6=0$이 두 원 $(x+2)^2+(y-4)^2=7$, $(x-4)^2+(y+2)^2=11$의 둘레를 각각 이등분할 때, $a+b$의 값은? (단, $a, b$는 상수) [4.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "직선이 원의 둘레를 이등분하려면 원의 중심을 지나야 한다.\n두 원의 중심은 각각 $(-2, 4)$, $(4, -2)$이므로 직선 $ax+by-6=0$이 두 점을 모두 지난다.\n$\\begin{cases}-2a+4b-6=0\\\\4a-2b-6=0\\end{cases}$을 연립하여 풀면 $a=3$, $b=3$이다.\n따라서 $a+b=3+3=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 원의 둘레를 동시에 이등분하는 직선의 계수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 중심 좌표 대입 및 연립일차방정식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 이등분 표현을 둘레 이등분 표현으로 바꾸고 두 중심을 지나는 직선의 계수 합을 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "두 원의 중심 $(-2, 4), (4, -2)$를 직선 $ax+by-6=0$에 대입하여 연립한다.",
    "decisiveStep": "원의 둘레를 이등분하는 직선은 반드시 원의 중심을 지남을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "두 원의 둘레를 이등분하는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_BISECT",
      "templateKey": "TPL_LINE_BISECTS_TWO_CIRCLES",
      "why": "high1.json H1-RPM-064: 둘레 이등분 조건으로 표현 전환"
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
            "term": "상수",
            "src": "stem",
            "quote": "$a, b$는 상수"
          }
        ],
        "method": [
          {
            "term": "중심",
            "src": "solution",
            "quote": "원의 중심",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "두 원"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "직선",
      "넓이",
      "최솟값"
    ],
    "content": "직선 $\\dfrac{x}{4}+\\dfrac{y}{3}=1$이 $x$축, $y$축과 만나는 점을 각각 $A, B$라 할 때, 원 $(x+1)^2+(y+1)^2=4$ 위의 점 $P$에 대하여 삼각형 $ABP$의 넓이의 최솟값은? [4.6점]",
    "choices": [
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$",
      "$6$"
    ],
    "answer": "②",
    "solution": "직선 $\\dfrac{x}{4}+\\dfrac{y}{3}=1$, 즉 $3x+4y-12=0$의 두 절편은 $A(4, 0)$, $B(0, 3)$이므로 $\\overline{AB}=\\sqrt{4^2+3^2}=5$이다.\n원의 중심 $(-1, -1)$과 직선 $3x+4y-12=0$ 사이의 거리는\n$d=\\dfrac{|3(-1)+4(-1)-12|}{\\sqrt{3^2+4^2}}=\\dfrac{19}{5}$이다.\n원의 반지름의 길이가 $r=2$이므로 점 $P$에서 직선 $AB$까지의 거리(높이)의 최솟값은 $d-r=\\dfrac{19}{5}-2=\\dfrac{9}{5}$이다.\n따라서 삼각형 $ABP$의 넓이의 최솟값은 $\\dfrac{1}{2}\\times 5\\times\\dfrac{9}{5}=\\dfrac{9}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "고정 선분 AB와 원 위의 동점 P가 만드는 삼각형 넓이의 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-직선 거리 d에서 반지름 r을 뺀 최소 높이로 넓이를 계산하는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이의 최댓값($d+r$) 대신 최솟값($d-r$)을 묻도록 목표를 전환했다.",
    "level": "중",
    "primaryMethod": "원 중심 $(-1, -1)$에서 직선 $AB$까지 거리 $d=\\dfrac{19}{5}$에서 반지름 $2$를 빼 최소 높이를 구한다.",
    "decisiveStep": "최소 높이가 $d-r=\\dfrac{9}{5}$임을 이용해 $\\dfrac{1}{2}\\cdot\\overline{AB}\\cdot(d-r)$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원 위 점과 삼각형 넓이 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TRIANGLE_EXTREMUM",
      "templateKey": "TPL_CIRCLE_POINT_TRIANGLE_MIN_AREA",
      "why": "high1.json H1-RPM-066: 최댓값에서 최솟값(d-r)으로 전환"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "넓이의 최솟값"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "사이의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x+1)^2+(y+1)^2=4$"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "접선",
      "넓이"
    ],
    "content": "점 $A(5, 3)$에서 원 $(x-1)^2+y^2=5$에 그은 두 접선의 접점을 각각 $P, Q$라 할 때, 선분 $PQ$의 길이는? [4.7점]",
    "choices": [
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$",
      "$6$"
    ],
    "answer": "①",
    "solution": "원의 중심을 $C(1, 0)$이라 하면 반지름의 길이는 $r=\\sqrt{5}$이고,\n$\\overline{AC}=\\sqrt{(5-1)^2+(3-0)^2}=5$이다.\n접선의 길이 $\\overline{AP}=\\sqrt{\\overline{AC}^2-r^2}=\\sqrt{25-5}=2\\sqrt{5}$이다.\n선분 $AC$와 선분 $PQ$는 서로 수직이고 교점 $H$가 $PQ$의 중점이므로, 직각삼각형 $APC$의 넓이를 두 가지 방법으로 나타내면\n$\\dfrac{1}{2}\\cdot\\overline{CP}\\cdot\\overline{AP}=\\dfrac{1}{2}\\cdot\\overline{AC}\\cdot\\overline{PH}$\n$\\sqrt{5}\\cdot 2\\sqrt{5}=5\\cdot\\overline{PH}$에서 $\\overline{PH}=2$이다.\n따라서 $\\overline{PQ}=2\\overline{PH}=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 밖 점에서의 두 접점 사이의 현(극선) 길이를 직각삼각형 넓이 등식으로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 길이 계산 및 직각삼각형 소공식 넓이 등식만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심과 점 $A$가 수평선 위에 있지 않은 일반 좌표 $(1,0), (5,3)$으로 설정해 직각삼각형 소공식을 적용하도록 했다.",
    "level": "중상",
    "primaryMethod": "접선 길이 $\\overline{AP}=2\\sqrt{5}$를 구한 뒤 직각삼각형 $APC$의 넓이 관계로 $\\overline{PH}$를 구해 2배한다.",
    "decisiveStep": "$\\overline{CP}\\cdot\\overline{AP}=\\overline{AC}\\cdot\\overline{PH}$ 등식으로 $\\overline{PH}=2$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "두 접점을 잇는 선분의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_CHORD_OF_CONTACT",
      "templateKey": "TPL_TANGENT_CHORD_LENGTH_SO_FORMULA",
      "why": "high1.json H1-RPM-068: 비수평 좌표와 직각삼각형 넓이 등식"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "두 접선"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "넓이",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-1)^2+y^2=5$"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "접선",
      "기울기",
      "근과계수의관계"
    ],
    "content": "점 $(-2, 0)$에서 원 $x^2+y^2-6x-4y+9=0$에 그은 두 접선의 기울기의 합은? [4.7점]",
    "choices": [
      "$\\dfrac{10}{21}$",
      "$\\dfrac{16}{21}$",
      "$\\dfrac{20}{21}$",
      "$\\dfrac{22}{21}$",
      "$\\dfrac{25}{21}$"
    ],
    "answer": "③",
    "solution": "원의 방정식을 표준형으로 변형하면 $(x-3)^2+(y-2)^2=4$이므로 중심은 $(3, 2)$이고 반지름의 길이는 $2$이다.\n점 $(-2, 0)$을 지나는 접선의 기울기를 $m$이라 하면 접선의 방정식은 $y=m(x+2)$, 즉 $mx-y+2m=0$이다.\n중심 $(3, 2)$와 접선 사이의 거리가 반지름 $2$이므로\n$\\dfrac{|3m-2+2m|}{\\sqrt{m^2+1}}=2$, 즉 $|5m-2|=2\\sqrt{m^2+1}$이다.\n양변을 제곱하여 정리하면 $25m^2-20m+4=4m^2+4$, $21m^2-20m=0$이다.\n따라서 근과 계수의 관계에 의하여 두 접선의 기울기의 합은 $\\dfrac{20}{21}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 밖 점에서의 두 접선 기울기의 합을 근과 계수의 관계로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-접선 거리 등식 제곱 및 근과 계수의 관계만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 접선의 기울기의 곱 대신 합을 묻고, $x$축 자체가 한 접선($m=0$)이 되는 상황을 포함시켰다.",
    "level": "중",
    "primaryMethod": "접선 $mx-y+2m=0$과 중심 $(3, 2)$ 사이 거리가 $2$임을 풀어 얻은 이차방정식에서 두 근의 합을 구한다.",
    "decisiveStep": "$21m^2-20m=0$에서 근과 계수의 관계로 합 $\\dfrac{20}{21}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "원 밖의 점에서 그은 접선의 기울기 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TPL_EXTERNAL_TANGENT_SLOPE_SUM",
      "why": "high1.json H1-RPM-068: 기울기 곱에서 합으로 전환"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기의 합"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $x^2+y^2-6x-4y+9=0$"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "이차함수",
      "근과계수의관계",
      "넓이"
    ],
    "content": "중심이 이차함수 $y=x^2-3x-2$의 그래프 위에 있고 $x$축과 $y$축에 동시에 접하는 모든 원들의 넓이의 합은? [4.8점]",
    "choices": [
      "$20\\pi$",
      "$22\\pi$",
      "$24\\pi$",
      "$26\\pi$",
      "$28\\pi$"
    ],
    "answer": "⑤",
    "solution": "$x$축과 $y$축에 동시에 접하는 원의 중심은 직선 $y=x$ 또는 직선 $y=-x$ 위에 있다.\n(i) 중심이 $y=x$ 위에 있는 경우: 중심을 $(a, a)$라 하면 $a=a^2-3a-2$, 즉 $a^2-4a-2=0$이다. 판별식 $\\dfrac{D}{4}=4+2=6>0$이므로 서로 다른 두 실근 $a_1, a_2$를 가지며 $a_1+a_2=4$, $a_1a_2=-2$이다.\n이때 두 원의 넓이의 합은 $\\pi(a_1^2+a_2^2)=\\pi\\{(a_1+a_2)^2-2a_1a_2\\}=\\pi(16+4)=20\\pi$이다.\n(ii) 중심이 $y=-x$ 위에 있는 경우: 중심을 $(b, -b)$라 하면 $-b=b^2-3b-2$, 즉 $b^2-2b-2=0$이다. 판별식 $\\dfrac{D}{4}=1+2=3>0$이므로 서로 다른 두 실근 $b_1, b_2$를 가지며 $b_1+b_2=2$, $b_1b_2=-2$이다.\n이때 두 원의 넓이의 합은 $\\pi(b_1^2+b_2^2)=\\pi\\{(b_1+b_2)^2-2b_1b_2\\}=\\pi(4+4)=8\\pi$이다.\n(i), (ii)에 의하여 모든 원들의 넓이의 합은 $20\\pi+8\\pi=28\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 위 중심과 축 동시 접원들의 반지름 제곱 합을 근과 계수의 관계로 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=x, y=-x 두 직선과의 교점 이차방정식 및 근과 계수의 관계만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심 좌표가 무리수가 나오도록 이차함수를 설계하여 개별 근을 구하지 않고 근과 계수의 관계로 반지름 제곱 합 $a_1^2+a_2^2$을 구하도록 심화했다.",
    "level": "상",
    "primaryMethod": "중심이 $y=x$와 $y=-x$ 위에 있는 두 경우의 이차방정식에서 근과 계수의 관계로 반지름 제곱 합을 구한다.",
    "decisiveStep": "교점 좌표가 무리수여도 $a_1^2+a_2^2=(a_1+a_2)^2-2a_1a_2$로 넓이 합을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "포물선 위 중심과 좌표축 동시 접원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_AXES_PARABOLA",
      "templateKey": "TPL_PARABOLA_BOTH_AXES_VIETA_AREA",
      "why": "high1.json H1-RPM-065: 무리수 근 케이스 근과 계수의 관계 넓이 합"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이의 합"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "a_1+a_2=4",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수"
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
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "서술형",
      "인수분해",
      "복소수"
    ],
    "content": "이차다항식 $x^2-4x+7$을 복소수 범위에서 인수분해하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$(x-2-\\sqrt{3}i)(x-2+\\sqrt{3}i)$",
    "solution": "이차방정식 $x^2-4x+7=0$의 근을 근의 공식으로 구하면\n$x=\\dfrac{4\\pm\\sqrt{(-4)^2-4\\cdot 1\\cdot 7}}{2}=2\\pm\\sqrt{3}i$이다.\n따라서 이차다항식 $x^2-4x+7$을 복소수 범위에서 인수분해하면\n$(x-(2+\\sqrt{3}i))(x-(2-\\sqrt{3}i))=(x-2-\\sqrt{3}i)(x-2+\\sqrt{3}i)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차다항식을 복소수 범위에서 인수분해하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 공식과 인수분해 정리 적용만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 범위 무리수 인수분해를 복소수 범위 허수근 인수분해로 확장했다.",
    "level": "하",
    "primaryMethod": "이차방정식 $x^2-4x+7=0$의 두 허근 $2\\pm\\sqrt{3}i$를 구해 $(x-\\alpha)(x-\\beta)$ 꼴로 인수분해한다.",
    "decisiveStep": "근의 공식으로 허근 $2\\pm\\sqrt{3}i$를 정확히 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "복소수 범위에서의 인수분해",
      "l4": "이차다항식의 복소수 범위 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPLEX_FACTORIZATION",
      "templateKey": "TPL_QUAD_COMPLEX_FACTOR",
      "why": "high1.json H1-RPM-013: 복소수 범위 인수분해로 확장"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "이차방정식 $x^2-4x+7=0$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 범위"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "고차방정식",
    "tags": [
      "서술형",
      "허근",
      "주기",
      "자연수"
    ],
    "content": "방정식 $x^3-1=0$의 한 허근을 $\\omega$라 할 때, $\\omega^{2n}+\\omega^n+1=0$을 만족시키는 $40$ 이하의 자연수 $n$의 개수를 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "27",
    "solution": "$x^3-1=(x-1)(x^2+x+1)=0$이므로 허근 $\\omega$는 $\\omega^3=1$과 $\\omega^2+\\omega+1=0$을 만족시킨다.\n$\\omega^n$은 $n$을 $3$으로 나눈 나머지에 따라 다음과 같이 주기 $3$으로 순환한다.\n(i) $n=3k$ ($k$는 자연수)일 때: $\\omega^n=1$이므로 $\\omega^{2n}+\\omega^n+1=1+1+1=3\\ne 0$이다.\n(ii) $n=3k-2$일 때: $\\omega^n=\\omega$이므로 $\\omega^{2n}+\\omega^n+1=\\omega^2+\\omega+1=0$이다.\n(iii) $n=3k-1$일 때: $\\omega^n=\\omega^2$이므로 $\\omega^{2n}+\\omega^n+1=\\omega^4+\\omega^2+1=\\omega+\\omega^2+1=0$이다.\n따라서 $\\omega^{2n}+\\omega^n+1=0$은 $n$이 $3$의 배수가 아닐 때 성립한다.\n$40$ 이하의 자연수 중 $3$의 배수는 $13$개이므로 구하는 자연수 $n$의 개수는 $40-13=27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 x^3=1의 허근 주기성을 이용해 식이 0이 되는 자연수 개수를 세는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 3에 따른 나머지 0, 1, 2 분류만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3+1=0$ 대신 $x^3-1=0$($\\omega^3=1$)으로 바꾸어 $3$의 배수가 아닌 모든 자연수에서 성립함을 서술하게 했다.",
    "level": "중",
    "primaryMethod": "$\\omega^3=1$을 이용해 $n$을 $3$으로 나눈 나머지 $0, 1, 2$에 따라 식의 값을 판별한다.",
    "decisiveStep": "$n$이 $3$의 배수가 아닌 경우($3k-2, 3k-1$) 모두 $0$이 됨을 보인다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 허근의 성질",
      "l4": "x^3=1 허근과 주기성 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_OMEGA_CYCLE",
      "templateKey": "TPL_OMEGA3_EQ_1_NOT_MULT_OF_3",
      "why": "high1.json H1-RPM-040: x^3=1 허근 주기성 서술형"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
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
            "quote": "자연수 $n$의 개수"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "주기 $3$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "원",
      "무게중심",
      "자취"
    ],
    "content": "좌표평면 위의 두 점 $A(1, -4)$, $B(5, 7)$과 원 $(x-3)^2+(y+6)^2=18$ 위의 점 $P$에 대하여 세 점 $A,B,P$의 $x$좌표와 $y$좌표의 평균을 각각 좌표로 하는 점을 $G$라 하자. 세 점이 한 직선 위에 있지 않을 때 $G$는 삼각형 $ABP$의 무게중심이다. 점 $G$가 나타내는 도형의 방정식을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$(x-3)^2+(y+1)^2=2$",
    "solution": "원 $(x-3)^2+(y+6)^2=18$ 위의 점 $P$의 좌표를 $(a, b)$, 점 $G$의 좌표를 $(x, y)$라 하자.\n점 $G$의 좌표를 정의한 대로 계산하면\n$x=\\dfrac{1+5+a}{3}=\\dfrac{6+a}{3}$, $y=\\dfrac{-4+7+b}{3}=\\dfrac{3+b}{3}$이다.\n이를 $a, b$에 대하여 정리하면 $a=3x-6$, $b=3y-3$이다.\n점 $P(a, b)$가 원 $(x-3)^2+(y+6)^2=18$ 위의 점이므로 $(a-3)^2+(b+6)^2=18$에 대입하면\n$(3x-9)^2+(3y+3)^2=18$, 즉 $9(x-3)^2+9(y+1)^2=18$이다.\n양변을 $9$로 나누면 구하는 도형의 방정식은 $(x-3)^2+(y+1)^2=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위 동점과 두 정점이 만드는 무게중심 자취의 방정식을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "자취 좌표 치환 및 원 방정식 대입 정리만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표와 반지름 제곱 $18$을 재구성하여 무게중심 자취의 반지름이 $\\sqrt{2}$인 원이 되도록 서술형 자취 풀이를 점검했다.",
    "level": "중",
    "primaryMethod": "동점 $P(a, b)$를 $G(x, y)$의 식으로 나타낸 뒤 원래 원의 방정식에 대입한다.",
    "decisiveStep": "$a=3x-6, b=3y-3$을 대입한 뒤 양변을 $9$로 나누어 정리한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "자취의 방정식",
      "l4": "원 위 점과 무게중심의 자취"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LOCUS",
      "templateKey": "TPL_CENTROID_LOCUS_ON_CIRCLE",
      "why": "high1.json H1-RPM-064: 무게중심 자취 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "원",
            "src": "solution",
            "quote": "원 $(x-3)^2+(y+6)^2=18$",
            "evidenceType": "DIRECT"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABP$"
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
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "서술형",
      "원",
      "직각이등변삼각형",
      "중점"
    ],
    "content": "두 점 $A(0, 2)$, $B(4, 0)$가 주어져 있다. $\\angle APB=45^\\circ$를 만족시키는 모든 점 $P$에 대하여 세 점 $A,B,P$를 지나는 원을 생각한다. 이때 가능한 원은 두 개이다. 두 원의 중심의 좌표를 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$(3, 3)$, $(1, -1)$",
    "solution": "세 점 $A, B, P$를 지나는 원의 중심을 $C$라 하면 원주각 $\\angle APB=45^\\circ$에 대한 중심각의 크기는 $\\angle ACB=90^\\circ$이다.\n$\\overline{CA}=\\overline{CB}$이므로 삼각형 $CAB$는 $\\angle C=90^\\circ$인 직각이등변삼각형이다.\n선분 $AB$의 중점을 $M$이라 하면 $M(2, 1)$이고 $\\overline{CM}\\perp\\overline{AB}$, $\\overline{CM}=\\overline{AM}=\\overline{BM}$이다.\n$\\overline{AB}=\\sqrt{4^2+(-2)^2}=2\\sqrt{5}$이므로 $\\overline{CM}=\\sqrt{5}$이다.\n직선 $AB$의 기울기가 $\\dfrac{0-2}{4-0}=-\\dfrac{1}{2}$이므로 직선 $CM$의 기울기는 $2$이다.\n따라서 점 $C(a, b)$는 $M(2, 1)$에서 $x$축 방향으로 $\\pm 1$, $y$축 방향으로 $\\pm 2$만큼 이동한 점이므로\n구하는 두 원의 중심은 $(2+1, 1+2)=(3, 3)$과 $(2-1, 1-2)=(1, -1)$이다. 각각의 원에서 현 $AB$에 대한 큰 호 위로 $P$를 잡으면 원주각이 $45^\\circ$이므로 두 원 모두 가능하다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 점 A, B를 지나는 원주각 45도 조건의 두 외접원과 중심 C를 나타내는 기하 도형이 필요함",
      "constructionSpec": {
        "type": "coordinate_geometry",
        "points": {
          "A": [
            0,
            2
          ],
          "B": [
            4,
            0
          ],
          "M": [
            2,
            1
          ],
          "C1": [
            3,
            3
          ],
          "C2": [
            1,
            -1
          ]
        },
        "circles": [
          {
            "center": [
              3,
              3
            ],
            "radius": 3.162
          },
          {
            "center": [
              1,
              -1
            ],
            "radius": 3.162
          }
        ]
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "중점 M에서의 수선 CM과 직각이등변삼각형 CAB 보조선이 필요함",
      "constructionSpec": {
        "type": "coordinate_geometry",
        "auxiliarySegments": [
          [
            "C1",
            "M"
          ],
          [
            "C2",
            "M"
          ],
          [
            "C1",
            "A"
          ],
          [
            "C1",
            "B"
          ]
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중심의 이동 벡터가 단위 정수 벡터 $(1, 2)$가 되도록 좌표를 재설계하고 직각이등변삼각형의 중점 수선 성질을 논증하게 했다.",
    "level": "상",
    "primaryMethod": "중심각 $90^\\circ$에서 $\\triangle CAB$가 직각이등변삼각형임을 보인 뒤 중점 $M(2, 1)$에서 $\\overline{CM}=\\overline{AM}$인 수직 점을 구한다.",
    "decisiveStep": "직선 $AB$ 기울기 $-\\dfrac{1}{2}$에 수직인 기울기 $2$와 거리 $\\sqrt{5}$를 결합해 $(2\\pm 1, 1\\pm 2)$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식 활용",
      "l4": "원주각 45도와 두 외접원 중심 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_INSCRIBED_ANGLE",
      "templateKey": "TPL_45DEG_TWO_CENTERS_ESSAY",
      "why": "high1.json H1-RPM-064: 원주각 45도 직각이등변삼각형 두 중심 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "중심",
            "src": "stem",
            "quote": "중심의 좌표"
          }
        ],
        "method": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "두 원"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
