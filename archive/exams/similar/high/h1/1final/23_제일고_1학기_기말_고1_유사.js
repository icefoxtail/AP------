/* 2023학년도 제일고 고1 1학기 기말고사 유사시험지 */
window.examTitle = "23_제일고_1학기_기말_고1_유사";
window.examDisplayTitle = "23_제일고_1학기_기말_고1_유사";
window.examMeta = {
  "stem": "23_제일고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/23_제일고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-12-04"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식과 사차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차방정식과 사차방정식",
      "삼차방정식의 근과 계수의 관계"
    ],
    "content": "삼차방정식 $x^3-3x^2+2x-5=0$의 세 근들의 합은? [4.0점]",
    "choices": [
      "$3$",
      "$2$",
      "$1$",
      "$-2$",
      "$-3$"
    ],
    "answer": "①",
    "solution": "삼차방정식 $x^3-3x^2+2x-5=0$의 세 근을 $\\alpha, \\beta, \\gamma$라 하면 근과 계수의 관계에 의하여 $\\alpha+\\beta+\\gamma=-\\dfrac{-3}{1}=3$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식과 사차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 세 근의 합 공식을 바로 적용하는 1단계 기본 문항이다.",
    "level": "중",
    "primaryMethod": "삼차방정식의 근과 계수의 관계에서 세 근의 합이 $-\\dfrac{a_2}{a_3}$임을 적용한다.",
    "decisiveStep": "$x^2$의 계수 $-3$으로부터 세 근의 합 $3$을 바로 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "삼차방정식의 근과 계수의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CUBIC_SUM_OF_ROOTS",
      "templateKey": "TPL_H1_CUBIC_VIETA_SUM",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계"
          }
        ],
        "goal": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-3x^2+2x-5=0$"
          }
        ],
        "method": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "삼차항과 이차항 계수 비로 세 근의 합 계산"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-\\dfrac{-3}{1}=3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-QUADRATIC_SOLVING",
    "conceptClusterKey": "H15-SA-05-QUADRATIC_SOLVING",
    "category": "이차방정식과 이차함수 > 이차방정식의 판별식",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차방정식의 판별식",
      "중근을 가질 조건"
    ],
    "content": "이차방정식 $x^2+8x+k+7=0$이 중근을 가질 때, 실수 $k$의 값은? [4.1점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2+8x+k+7=0$이 중근을 가지므로 판별식 $D/4=4^2-(k+7)=0$이다. 따라서 $16-k-7=0 \\implies k=9$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 판별식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 $D/4=0$에 계수를 바로 대입해 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "중근 조건을 판별식 $D/4=0$으로 세워 일차방정식에서 $k$를 구한다.",
    "decisiveStep": "$4^2-(k+7)=0$에서 $k=9$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식의 판별식",
      "l4": "중근을 가질 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_DOUBLE_ROOT_PARAM",
      "templateKey": "TPL_H1_DISC_EQ_ZERO_LINEAR",
      "why": "high1.json(2015 수학(상) 이차방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근을 가질 때"
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+8x+k+7=0$"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D/4=4^2-(k+7)=0$",
            "evidenceType": "NAMED",
            "justification": "이차방정식 중근 조건 판별식 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "16-k-7=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차함수의 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차함수의 최대·최소",
      "제한된 범위에서의 이차함수의 최댓값"
    ],
    "content": "이차함수 $y=x^2-6x+7$ $(2\\le x\\le6)$의 최댓값은? [4.2점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$y=x^2-6x+7=(x-3)^2-2$이므로 꼭짓점은 $(3,-2)$이고 아래로 볼록하다. 구간 $2\\le x\\le6$의 양 끝값에서 함숫값은 $x=2$일 때 $y=(2-3)^2-2=-1$, $x=6$일 때 $y=(6-3)^2-2=7$이다. 따라서 최댓값은 $7$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 최대·최소 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식으로 꼭짓점과 구간 양 끝값을 비교하는 표준 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "이차함수를 완전제곱식으로 고쳐 축의 위치를 확인하고 닫힌구간 양 끝값을 비교해 최댓값을 구한다.",
    "decisiveStep": "축 $x=3$이 구간 $[2,6]$에 속하므로 양 끝 $x=2, 6$의 값을 비교해 $7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 최대·최소",
      "l4": "제한된 범위에서의 이차함수의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUAD_FUNC_CLOSED_MAX",
      "templateKey": "TPL_H1_VERTEX_AND_ENDPOINTS_MAX",
      "why": "high1.json(2015 수학(상) 이차방정식과 이차함수) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-6x+7$"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(x-3)^2-2",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점과 축의 위치를 구하기 위한 완전제곱식 변형"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "2\\le x\\le6"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "연립일차부등식의 풀이"
    ],
    "content": "연립부등식 $\\begin{cases} 3x-2\\gt4\\\\ x+2\\gt2x-3\\end{cases}$의 해가 $a\\lt x\\lt b$일 때, $a+b$의 값은? [4.4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "첫 번째 부등식 $3x-2\\gt4$에서 $3x\\gt6 \\implies x\\gt2$이다. 두 번째 부등식 $x+2\\gt2x-3$에서 $5\\gt x \\implies x\\lt5$이다. 두 해의 공통 범위는 $2\\lt x\\lt5$이므로 $a=2, b=5$이다. 따라서 $a+b=2+5=7$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차부등식을 각각 풀어 공통 구간을 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "두 일차부등식을 각각 푼 뒤 공통 범위의 양 끝값 $a, b$를 더한다.",
    "decisiveStep": "$x\\gt2$와 $x\\lt5$의 교집합 $2\\lt x\\lt5$에서 $a+b=7$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "연립일차부등식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYS_LINEAR_INEQ_SUM",
      "templateKey": "TPL_H1_TWO_LINEAR_INEQ_INT",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "a\\lt x\\lt b"
          }
        ],
        "method": [
          {
            "term": "교집합",
            "src": "solution",
            "quote": "공통 범위는 $2\\lt x\\lt5$",
            "evidenceType": "IMPLIED",
            "justification": "두 부등식 해 집합의 교집합 도출"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "5\\gt x"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차방정식과 사차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차방정식과 사차방정식",
      "상반방정식의 서로 다른 실근의 합"
    ],
    "content": "사차방정식 $x^4-6x^3+10x^2-6x+1=0$의 서로 다른 모든 실근의 합은? [4.4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$x=0$은 근이 아니므로 양변을 $x^2$으로 나누면 $\\left(x^2+\\dfrac{1}{x^2}\\right)-6\\left(x+\\dfrac{1}{x}\\right)+10=0$이다. $t=x+\\dfrac{1}{x}$라 두면 $(t^2-2)-6t+10=t^2-6t+8=(t-4)(t-2)=0$이므로 $t=4$ 또는 $t=2$이다. (i) $x+\\dfrac{1}{x}=4$일 때: $x^2-4x+1=0$은 판별식 $D/4=4-1=3\\gt0$이므로 서로 다른 두 실근을 가지며 두 근의 합은 $4$이다. (ii) $x+\\dfrac{1}{x}=2$일 때: $x^2-2x+1=(x-1)^2=0$이므로 실근은 $x=1$ 하나이다. 따라서 서로 다른 모든 실근의 합은 $4+1=5$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식과 사차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상반방정식 치환 풀이와 함께 '서로 다른' 실근 조건에서 중근을 1개로 세어야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "양변을 $x^2$으로 나눈 뒤 $t=x+\\dfrac{1}{x}$로 치환해 상반방정식을 풀고 중근 중복을 제외해 서로 다른 실근의 합을 구한다.",
    "decisiveStep": "$t=4$에서 두 실근 합 $4$, $t=2$에서 중근 $x=1$을 구해 $4+1=5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식과 사차방정식",
      "l4": "상반방정식의 서로 다른 실근의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_RECIPROCAL_QUARTIC_DISTINCT",
      "templateKey": "TPL_H1_DIV_X2_SUB_T_DISTINCT",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4-6x^3+10x^2-6x+1=0$"
          }
        ],
        "goal": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "(x-1)^2=0"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "t=x+\\dfrac{1}{x}$라 두면",
            "evidenceType": "IMPLIED",
            "justification": "대칭 계수 사차식을 t에 대한 이차식으로 치환"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 모든 실근"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 기호를 포함한 일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "절댓값 기호를 포함한 일차부등식",
      "절댓값 두 개 부등식의 정수해 개수"
    ],
    "content": "부등식 $|2x+4|+|x-2|\\lt8$을 만족시키는 정수 $x$의 개수는? [4.5점]",
    "choices": [
      "$7$",
      "$6$",
      "$5$",
      "$4$",
      "$3$"
    ],
    "answer": "③",
    "solution": "절댓값 안이 $0$이 되는 $x=-2, x=2$를 기준으로 구간을 나눈다. (i) $x\\lt-2$일 때: $-(2x+4)-(x-2)\\lt8 \\implies -3x-2\\lt8 \\implies x\\gt-\\dfrac{10}{3}$이므로 정수해는 $-3$이다. (ii) $-2\\le x\\lt2$일 때: $(2x+4)-(x-2)\\lt8 \\implies x+6\\lt8 \\implies x\\lt2$이므로 정수해는 $-2,-1,0,1$이다. (iii) $x\\ge2$일 때: $(2x+4)+(x-2)\\lt8 \\implies 3x+2\\lt8 \\implies x\\lt2$이므로 해가 없다. 따라서 만족하는 정수 $x$는 $-3,-2,-1,0,1$의 $5$개이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 기호를 포함한 일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 두 개의 부호 변화 기준점으로 3구간을 나누어 정수해를 세어야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "두 절댓값의 영점 $x=-2, 2$로 수직선을 세 구간으로 나누어 각 구간의 정수해를 모두 찾는다.",
    "decisiveStep": "세 구간에서 $-\\dfrac{10}{3}\\lt x\\lt2$를 얻어 정수 $5$개를 센다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절댓값 기호를 포함한 일차부등식",
      "l4": "절댓값 두 개 부등식의 정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_ABS_INT_COUNT",
      "templateKey": "TPL_H1_ABS_3CASES_INT_ENUM",
      "why": "high1.json(2015 수학(상) 여러 가지 부등식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절댓값부등식",
            "src": "stem",
            "quote": "부등식 $|2x+4|+|x-2|\\lt8$"
          }
        ],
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
            "evidenceType": "IMPLIED",
            "justification": "절댓값 영점 기준 3구간 분할"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-(2x+4)-(x-2)\\lt8"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 연립이차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "연립이차방정식",
      "인수분해 가능한 연립이차방정식의 최댓값"
    ],
    "content": "연립방정식 $\\begin{cases} 2x^2+xy-y^2=0\\\\ 2x^2-xy+y^2=16\\end{cases}$의 해를 $x=\\alpha, y=\\beta$라 할 때, $\\alpha+\\beta$의 최댓값은? [4.6점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "첫 번째 식을 인수분해하면 $(2x-y)(x+y)=0$이므로 $y=2x$ 또는 $y=-x$이다. (i) $y=2x$일 때: $2x^2-x(2x)+(2x)^2=4x^2=16 \\implies x=\\pm2$이다. 따라서 $(x,y)=(2,4), (-2,-4)$이고 $x+y=\\pm6$이다. (ii) $y=-x$일 때: $2x^2-x(-x)+(-x)^2=4x^2=16 \\implies x=\\pm2$이다. 따라서 $(x,y)=(2,-2), (-2,2)$이고 $x+y=0$이다. 따라서 $\\alpha+\\beta$의 최댓값은 $6$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립이차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동차 이차식 인수분해 후 두 경우를 각각 대입해 최대 합을 구하는 표준 문항이다.",
    "level": "상",
    "primaryMethod": "인수분해되는 동차 이차식에서 두 일차 관계식 $y=2x, y=-x$를 얻어 둘째 식에 대입한 뒤 최댓값을 비교한다.",
    "decisiveStep": "$y=2x$에서 $(2,4)$, $y=-x$에서 $(2,-2), (-2,2)$를 얻어 최댓값 $6$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "인수분해 가능한 연립이차방정식의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_QUAD_FACTOR_MAX",
      "templateKey": "TPL_H1_HOMOG_ZERO_SUBST",
      "why": "high1.json(2015 수학(상) 여러 가지 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연립이차방정식",
            "src": "stem",
            "quote": "연립방정식"
          }
        ],
        "goal": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "y=2x$일 때"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(2x-y)(x+y)=0",
            "evidenceType": "IMPLIED",
            "justification": "첫째 식의 일차식 분해"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 복잡한 식의 인수분해",
    "tags": [
      "다항식",
      "인수분해",
      "복잡한 식의 인수분해",
      "두 일차식의 곱으로 인수분해될 조건"
    ],
    "content": "이차다항식 $x^2+5x-y^2+y+k$가 $x, y$에 대한 두 일차식의 곱으로 인수분해될 때, 실수 $k$의 값은? [4.7점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$x^2+5x-y^2+y+k=(x+y+a)(x-y+b)$라 두고 전개하면 $x^2-y^2+(a+b)x+(b-a)y+ab$이다. 계수를 비교하면 $a+b=5$, $b-a=1$, $ab=k$이다. 두 식을 더하면 $2b=6 \\implies b=3$, $a=2$이므로 $k=ab=2\\cdot3=6$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복잡한 식의 인수분해 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미정계수 두 개를 두고 계수비교 연립방정식을 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2-y^2$ 꼴을 보고 두 일차식을 $(x+y+a)(x-y+b)$로 놓은 뒤 전개해 계수비교로 $k$를 구한다.",
    "decisiveStep": "$a+b=5, b-a=1$에서 $a=2, b=3$을 구해 $k=ab=6$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "복잡한 식의 인수분해",
      "l4": "두 일차식의 곱으로 인수분해될 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_TWO_VAR_QUAD_FACTOR_K",
      "templateKey": "TPL_H1_FACTOR_COEFF_COMP_XY",
      "why": "high1.json(2015 수학(상) 인수분해) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "두 일차식의 곱으로 인수분해"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "a+b=5"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "항등식 계수비교법 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "b-a=1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 이차방정식과 이차함수의 관계",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "이차방정식과 이차함수의 관계",
      "포물선에 그은 서로 수직인 두 접선"
    ],
    "content": "점 $(0,t)$를 지나고 이차함수 $y=-\\dfrac{1}{8}x^2$의 그래프와 접하는 두 직선이 서로 수직일 때, $t$의 값은? [4.8점]",
    "choices": [
      "$2$",
      "$\\dfrac{3}{2}$",
      "$1$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "①",
    "solution": "점 $(0,t)$를 지나고 기울기가 $m$인 직선 $y=mx+t$가 $y=-\\dfrac{1}{8}x^2$과 접하므로 $x^2+8mx+8t=0$의 판별식 $D/4=16m^2-8t=0$, 즉 $m^2=\\dfrac{t}{2}$이다. 두 접선의 기울기가 $m=\\pm\\sqrt{\\dfrac{t}{2}}$이고 서로 수직이므로 기울기의 곱은 $-\\dfrac{t}{2}=-1$이다. 따라서 $t=2$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "점 (0,t)에서 이차함수 y=-1/8 x^2에 그은 서로 수직인 두 접선 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 포물선의 접선 조건($D=0$)으로 기울기 곱을 표현하고 수직 조건과 결합하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "$y$축 위 점 $(0,t)$를 지나는 접선을 $y=mx+t$로 두고 포물선과의 연립방정식 판별식 $D=0$ 및 수직 조건을 적용한다.",
    "decisiveStep": "$m^2=\\dfrac{t}{2}$에서 두 기울기 곱 $-\\dfrac{t}{2}=-1$을 풀어 $t=2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식과 이차함수의 관계",
      "l4": "포물선에 그은 서로 수직인 두 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_PARABOLA_ORTHO_TANGENTS",
      "templateKey": "TPL_H1_Y_INT_TANGENT_PERP_T",
      "why": "high1.json(2015 수학(상) 이차방정식과 이차함수) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "그래프와 접하는 두 직선"
          }
        ],
        "goal": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기의 곱은"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D/4=16m^2-8t=0$",
            "evidenceType": "NAMED",
            "justification": "이차함수와 직선의 접선 조건 판정"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-\\dfrac{t}{2}=-1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "x축에만 접하는 원의 판별"
    ],
    "content": "다음 중 $x$축에만 접하는 원은? [4.1점]",
    "choices": [
      "$(x+2)^2+(y-3)^2=3$",
      "$(x+3)^2+(y+4)^2=9$",
      "$(x-1)^2+(y+2)^2=1$",
      "$(x+3)^2+(y-3)^2=9$",
      "$(x-4)^2+(y-2)^2=4$"
    ],
    "answer": "⑤",
    "solution": "원 $(x-a)^2+(y-b)^2=r^2$이 $x$축에만 접하려면 $|b|=r$이고 $|a|\\ne r$이어야 한다. ④ $(x+3)^2+(y-3)^2=9$는 중심 $(-3,3)$, 반지름 $3$으로 $x$축과 $y$축에 모두 접한다. ⑤ $(x-4)^2+(y-2)^2=4$는 중심 $(4,2)$, 반지름 $2$이므로 $|2|=2$로 $x$축에 접하고 $|4|\\ne2$로 $y$축에는 접하지 않는다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 접선 조건뿐 아니라 $y$축 동시 접선 보기를 구별해야 하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "원의 중심 $(a,b)$와 반지름 $r$에 대해 $|b|=r$이면서 $|a|\\ne r$인 보기를 판별한다.",
    "decisiveStep": "④는 두 축 동시 접선임을 배제하고 ⑤에서 $|2|=2, |4|\\ne2$를 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "x축에만 접하는 원의 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_X_AXIS_ONLY_TANG",
      "templateKey": "TPL_H1_ABS_B_EQ_R_AND_A_NEQ_R",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "접하는 원"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "|b|=r$이고 $|a|\\ne r$"
          }
        ],
        "method": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름 $2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "중심 좌표 절댓값과 반지름 비교"
          }
        ],
        "condition": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "x$축과 $y$축에 모두 접한다"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 방정식이 되기 위한 조건"
    ],
    "content": "다음 중 방정식이 나타내는 도형이 원이 아닌 것은? [4.2점]",
    "choices": [
      "$x^2+y^2-8x+16=0$",
      "$x^2+y^2-4x+5y=0$",
      "$x^2+y^2+x+y-1=0$",
      "$x^2+y^2-2x-1=0$",
      "$3x^2+3y^2-2x+y-1=0$"
    ],
    "answer": "①",
    "solution": "① $x^2+y^2-8x+16=(x-4)^2+y^2=0$은 반지름이 $0$인 점 $(4,0)$을 나타내므로 원이 아니다. ②, ③, ④, ⑤는 표준형으로 고쳤을 때 모두 $r^2\\gt0$이므로 원을 나타낸다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 완전제곱식으로 정리해 반지름의 제곱 부호를 확인하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "각 방정식을 표준형 $(x-a)^2+(y-b)^2=r^2$으로 변형해 $r^2\\le0$인 경우를 판별한다.",
    "decisiveStep": "①이 $(x-4)^2+y^2=0$으로 한 점 $(4,0)$만 나타냄을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "원의 방정식이 되기 위한 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_IDENTIFY_NON_CIRCLE",
      "templateKey": "TPL_H1_STD_FORM_R_SQ_GT_ZERO",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "나타내는 도형이 원"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름이 $0$인 점"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(x-4)^2+y^2=0",
            "evidenceType": "IMPLIED",
            "justification": "이차식의 완전제곱식 변형으로 반지름 판정"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "r^2\\gt0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선",
      "원의 접선 여부 판별"
    ],
    "content": "다음 직선 중 원 $x^2+y^2=13$의 접선이 아닌 것은? [4.3점]",
    "choices": [
      "$2x+3y=13$",
      "$3x+3y=13$",
      "$x-2\\sqrt{3}y=13$",
      "$\\sqrt{5}x+2\\sqrt{2}y=13$",
      "$3x-2y=13$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2=13$의 중심은 $(0,0)$, 반지름은 $\\sqrt{13}$이다. ② $3x+3y=13$에서 원점까지의 거리는 $\\dfrac{13}{\\sqrt{3^2+3^2}}=\\dfrac{13}{3\\sqrt{2}}\\ne\\sqrt{13}$이므로 접선이 아니다. 나머지 ①, ③, ④, ⑤는 모두 원점까지의 거리가 $\\dfrac{13}{\\sqrt{13}}=\\sqrt{13}$이므로 접선이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 계수의 제곱합이 반지름의 제곱과 같은지 비교해 비접선을 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "원점 중심 원 $x^2+y^2=13$에서 중심-직선 거리 $\\dfrac{13}{\\sqrt{a^2+b^2}}$이 반지름 $\\sqrt{13}$과 같은지 비교한다.",
    "decisiveStep": "② $3x+3y=13$의 계수 제곱합 $3^2+3^2=18\\ne13$을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "원의 접선 여부 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_IDENTIFY_NON_TANGENT_LINE",
      "templateKey": "TPL_H1_ORIGIN_DIST_EQ_R_CHECK",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접선이 아닌 것"
          }
        ],
        "goal": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름은 $\\sqrt{13}$"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{13}{\\sqrt{3^2+3^2}}",
            "evidenceType": "IMPLIED",
            "justification": "중심과 직선 사이의 거리 공식 적용"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "\\dfrac{13}{3\\sqrt{2}}\\ne\\sqrt{13}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 평행과 수직",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 평행과 수직",
      "두 직선의 교점을 지나고 수직인 직선"
    ],
    "content": "두 직선 $3x+2y-4=0$, $x-y-3=0$의 교점을 지나고 직선 $2x+y+1=0$에 수직인 직선의 방정식은? [4.4점]",
    "choices": [
      "$x-2y+4=0$",
      "$x+2y-4=0$",
      "$x-2y-4=0$",
      "$2x-y-5=0$",
      "$2x+y-3=0$"
    ],
    "answer": "③",
    "solution": "$x-y-3=0$에서 $x=y+3$을 $3x+2y-4=0$에 대입하면 $3(y+3)+2y-4=5y+5=0 \\implies y=-1, x=2$이다. 즉 교점은 $(2,-1)$이다. 직선 $2x+y+1=0$의 기울기는 $-2$이므로 이에 수직인 직선의 기울기는 $\\dfrac{1}{2}$이다. 점 $(2,-1)$을 지나고 기울기가 $\\dfrac{1}{2}$인 직선은 $y+1=\\dfrac{1}{2}(x-2)$, 즉 $x-2y-4=0$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 평행과 수직 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 연립, 수직 기울기, 직선의 방정식 작성의 기본 절차를 순서대로 밟는 문항이다.",
    "level": "중",
    "primaryMethod": "두 직선의 교점을 연립방정식으로 구한 뒤 주어진 직선에 수직인 기울기를 이용해 직선의 방정식을 세운다.",
    "decisiveStep": "교점 $(2,-1)$과 수직 기울기 $\\dfrac{1}{2}$로 $x-2y-4=0$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "두 직선의 교점을 지나고 수직인 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINE_INTERSECT_AND_PERP",
      "templateKey": "TPL_H1_SYS_PT_AND_PERP_SLOPE",
      "why": "high1.json(2015 수학(상) 직선의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "교점을 지나고"
          }
        ],
        "goal": [
          {
            "term": "직선의방정식",
            "src": "stem",
            "quote": "직선의 방정식"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "수직인 직선의 기울기는 $\\dfrac{1}{2}$",
            "evidenceType": "IMPLIED",
            "justification": "수직 조건 $m_1m_2=-1$ 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "x-2y-4=0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "두 원의 넓이를 동시에 이등분하는 직선"
    ],
    "content": "직선 $ax-by-1=0$이 두 원 $(x+2)^2+(y-3)^2=5$, $(x-4)^2+(y+5)^2=7$의 넓이를 이등분할 때, $a+b$의 값은? [4.5점]",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "②",
    "solution": "직선이 두 원의 넓이를 각각 이등분하므로 두 원의 중심 $(-2,3)$과 $(4,-5)$를 모두 지나야 한다. 두 중심을 지나는 직선의 기울기는 $\\dfrac{-5-3}{4-(-2)}=-\\dfrac{4}{3}$이다. 점 $(-2,3)$을 지나므로 $y-3=-\\dfrac{4}{3}(x+2) \\implies 4x+3y-1=0$이다. $ax-by-1=0$과 비교하면 $a=4, b=-3$이므로 $a+b=1$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 중심을 지나는 직선의 식을 구해 일반형 계수를 비교하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "원의 넓이를 이등분하는 직선은 중심을 지난다는 성질로 두 원의 중심을 잇는 직선의 방정식을 세운다.",
    "decisiveStep": "두 중심 $(-2,3), (4,-5)$를 지나는 직선 $4x+3y-1=0$에서 $a=4, b=-3$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "두 원의 넓이를 동시에 이등분하는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_BISECT_TWO_CIRCLES_LINE",
      "templateKey": "TPL_H1_LINE_THROUGH_TWO_CENTERS",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "두 원"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "4x+3y-1=0"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "두 중심을 지나는 직선의 기울기는",
            "evidenceType": "IMPLIED",
            "justification": "두 원의 중심 좌표를 지나는 직선 식 작성"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "b=-3"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선의 위치 관계",
      "원 위의 점과 직선으로 만든 삼각형 넓이의 최댓값"
    ],
    "content": "직선 $\\dfrac{x}{3}-\\dfrac{y}{4}=1$이 $x$축, $y$축과 만나는 점을 각각 $A, B$라 할 때, 원 $(x+2)^2+(y-1)^2=4$ 위의 점 $P$에 대하여 삼각형 $ABP$의 넓이의 최댓값은? [4.6점]",
    "choices": [
      "$\\dfrac{29}{2}$",
      "$15$",
      "$\\dfrac{31}{2}$",
      "$16$",
      "$\\dfrac{33}{2}$"
    ],
    "answer": "⑤",
    "solution": "직선 $\\dfrac{x}{3}-\\dfrac{y}{4}=1$, 즉 $4x-3y-12=0$이 좌표축과 만나는 점은 $A(3,0)$, $B(0,-4)$이므로 $\\overline{AB}=\\sqrt{3^2+4^2}=5$이다. 원 $(x+2)^2+(y-1)^2=4$의 중심 $C(-2,1)$에서 직선 $AB$까지의 거리는 $\\dfrac{|4(-2)-3(1)-12|}{\\sqrt{4^2+(-3)^2}}=\\dfrac{23}{5}$이다. 원 위의 점 $P$에서 직선 $AB$까지의 거리 최댓값은 $\\dfrac{23}{5}+2=\\dfrac{33}{5}$이므로 삼각형 $ABP$의 넓이의 최댓값은 $\\dfrac{1}{2}\\times5\\times\\dfrac{33}{5}=\\dfrac{33}{2}$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선의 x, y절편 A, B와 원 (x+2)^2+(y-1)^2=4 위 점 P로 이루어진 삼각형 ABP 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 절편 길이, 중심-직선 거리 $d$, 최대 높이 $d+r$을 결합해야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "원 중심에서 직선 $AB$까지의 거리 $d$에 반지름 $r$을 더해 최대 높이를 구한 뒤 삼각형 넓이를 계산한다.",
    "decisiveStep": "$d=\\dfrac{23}{5}, r=2$에서 최대 높이 $\\dfrac{33}{5}$를 구해 넓이 최댓값 $\\dfrac{33}{2}$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원 위의 점과 직선으로 만든 삼각형 넓이의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CIRCLE_PT_LINE_MAX_AREA",
      "templateKey": "TPL_H1_CENTER_DIST_PLUS_R_AREA",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-10-DISTANCE_ANGLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|4(-2)-3(1)-12|}{\\sqrt{4^2+(-3)^2}}"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "넓이의 최댓값"
          }
        ],
        "method": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "\\dfrac{23}{5}+2=\\dfrac{33}{5}",
            "evidenceType": "IMPLIED",
            "justification": "원 위 점까지의 최대 거리 $d+r$ 적용"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $ABP$의 넓이"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "solutionImage": "assets/images/23_제일고_1학기_기말_고1_유사/q15-solution.svg",
    "solutionImageSize": "full"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선",
      "원 밖의 점에서 그은 두 접선의 접점현 길이"
    ],
    "content": "점 $A(11,2)$에서 원 $(x-1)^2+(y-2)^2=36$에 그은 두 접선의 접점을 $P, Q$라 할 때, 선분 $PQ$의 길이는? [4.7점]",
    "choices": [
      "$10.0$",
      "$9.6$",
      "$9.2$",
      "$8.8$",
      "$8.4$"
    ],
    "answer": "②",
    "solution": "원의 중심을 $C(1,2)$라 하면 반지름은 $6$이고 $\\overline{AC}=11-1=10$이다. 직각삼각형 $ACP$에서 $\\overline{AP}=\\sqrt{10^2-6^2}=8$이다. 접점현 $PQ$는 선분 $AC$에 수직이고 이등분되므로 삼각형 $ACP$의 넓이 비교에서 $\\dfrac{1}{2}\\cdot6\\cdot8=\\dfrac{1}{2}\\cdot10\\cdot\\dfrac{\\overline{PQ}}{2} \\implies \\overline{PQ}=\\dfrac{48}{5}=9.6$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "점 A(11,2)에서 원 (x-1)^2+(y-2)^2=36에 그은 두 접선의 접점 P, Q와 현 PQ 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피타고라스 정리로 접선 길이를 구하고 직각삼각형 넓이 등식으로 접점현 길이를 도출하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "직각삼각형 $ACP$에서 접선 길이를 구한 뒤 넓이 등식(소 공식)으로 접점현 $PQ$의 길이를 구한다.",
    "decisiveStep": "$\\overline{AC}=10, \\overline{CP}=6, \\overline{AP}=8$에서 높이의 2배 $\\overline{PQ}=9.6$을 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "원 밖의 점에서 그은 두 접선의 접점현 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CHORD_OF_CONTACT_LEN",
      "templateKey": "TPL_H1_RIGHT_TRI_AREA_ALTITUDE_X2",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "두 접선의 접점"
          }
        ],
        "goal": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형 $ACP$"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "넓이 비교에서",
            "evidenceType": "IMPLIED",
            "justification": "직각삼각형 넓이를 두 방식으로 표현해 높이 계산"
          }
        ],
        "condition": [
          {
            "term": "반지름",
            "src": "solution",
            "quote": "반지름은 $6$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "solutionImage": "assets/images/23_제일고_1학기_기말_고1_유사/q16-solution.svg",
    "solutionImageSize": "full"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선",
      "원 밖의 한 점에서 그은 두 접선의 기울기의 곱"
    ],
    "content": "점 $(-4,2)$에서 원 $x^2+y^2-2x-8y+8=0$에 그은 두 접선의 기울기의 곱은? [4.7점]",
    "choices": [
      "$-\\dfrac{9}{16}$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{7}{16}$",
      "$-\\dfrac{3}{8}$",
      "$-\\dfrac{5}{16}$"
    ],
    "answer": "⑤",
    "solution": "$x^2+y^2-2x-8y+8=(x-1)^2+(y-4)^2-9=0$이므로 중심은 $(1,4)$, 반지름은 $3$이다. 점 $(-4,2)$를 지나고 기울기가 $m$인 직선 $mx-y+4m+2=0$이 원에 접하므로 $\\dfrac{|m-4+4m+2|}{\\sqrt{m^2+1}}=3 \\implies (5m-2)^2=9(m^2+1) \\implies 16m^2-20m-5=0$이다. 근과 계수의 관계에 의하여 두 접선의 기울기의 곱은 $-\\dfrac{5}{16}$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 변환, 점-직선 거리 방정식 제곱, 기울기 이차방정식의 근과 계수의 관계를 결합한 상 문항이다.",
    "level": "상",
    "primaryMethod": "원의 중심과 반지름을 구하고 점 $(-4,2)$를 지나는 직선의 거리=반지름 방정식에서 $m$에 대한 이차방정식 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$16m^2-20m-5=0$에서 두 근의 곱 $-\\dfrac{5}{16}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "원 밖의 한 점에서 그은 두 접선의 기울기의 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_EXT_PT_TANGENTS_SLOPE_PROD",
      "templateKey": "TPL_H1_DIST_EQ_R_QUAD_M_VIETA",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "두 접선의 기울기의 곱"
          }
        ],
        "goal": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "src": "solution",
            "quote": "\\dfrac{|m-4+4m+2|}{\\sqrt{m^2+1}}=3",
            "evidenceType": "IMPLIED",
            "justification": "중심에서 접선까지의 거리=반지름 조건 적용"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "-\\dfrac{5}{16}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "포물선 위에 중심이 있고 두 축에 동시에 접하는 원"
    ],
    "content": "중심이 이차함수 $y=-x^2+x+6$ 위에 있고 $x$축과 $y$축에 동시에 접하는 모든 원들의 넓이의 합은? [4.8점]",
    "choices": [
      "$24\\pi$",
      "$26\\pi$",
      "$28\\pi$",
      "$30\\pi$",
      "$32\\pi$"
    ],
    "answer": "③",
    "solution": "$x$축과 $y$축에 동시에 접하는 원의 중심은 $y=x$ 또는 $y=-x$ 위에 있고, 반지름은 중심의 $x$좌표의 절댓값 $|x|$이다. (i) $y=x$일 때: $x=-x^2+x+6 \\implies x^2=6$이므로 두 원의 반지름 제곱의 합은 $6+6=12$이다. (ii) $y=-x$일 때: $-x=-x^2+x+6 \\implies x^2-2x-6=0$은 판별식 $D/4=1+6=7\\gt0$이므로 서로 다른 두 실근 $x_1, x_2$를 가지며 $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=2^2-2(-6)=16$이다. 따라서 모든 원들의 넓이의 합은 $(12+16)\\pi=28\\pi$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=x$와 $y=-x$ 두 경우 모두 판별식으로 실근 존재를 확인하고 반지름 제곱의 합을 구해야 하는 상 문항이다.",
    "level": "상",
    "primaryMethod": "두 축 동시 접선 조건에서 중심이 $y=\\pm x$ 위에 있음을 이용해 포물선과 교점들의 $x^2$ 합을 구한다.",
    "decisiveStep": "$y=x$에서 $x^2$의 합 $12$, $y=-x$에서 $x_1^2+x_2^2=16$을 구해 $28\\pi$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "포물선 위에 중심이 있고 두 축에 동시에 접하는 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_CENTER_ON_PARABOLA_AXES_TANG",
      "templateKey": "TPL_H1_Y_EQ_PM_X_INTERSECT_AREA",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-06-ROOT_COEFFICIENT_RELATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원의방정식",
            "src": "stem",
            "quote": "모든 원들의 넓이의 합"
          }
        ],
        "goal": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "y=x$일 때"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "(x_1+x_2)^2-2x_1x_2=2^2-2(-6)=16",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식 두 근의 제곱합 계산"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D/4=1+6=7\\gt0$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함",
    "solutionImage": "assets/images/23_제일고_1학기_기말_고1_유사/q18-solution.svg",
    "solutionImageSize": "full",
    "solutionImageScale": 90
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해",
    "tags": [
      "다항식",
      "인수분해",
      "무리수 범위에서의 이차식 인수분해"
    ],
    "content": "이차다항식 $x^2-4x+1$을 인수분해하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$(x-2-\\sqrt{3})(x-2+\\sqrt{3})$",
    "solution": "$x^2-4x+1=(x^2-4x+4)-3=(x-2)^2-(\\sqrt{3})^2$ $=(x-2-\\sqrt{3})(x-2+\\sqrt{3})$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 변형 후 무리수 제곱의 차로 인수분해하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "완전제곱식으로 변형한 뒤 합차공식 $A^2-B^2=(A-B)(A+B)$를 이용해 실수 범위에서 인수분해한다.",
    "decisiveStep": "$(x-2)^2-(\\sqrt{3})^2$을 합차공식으로 분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해",
      "l4": "무리수 범위에서의 이차식 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_FACTOR_IRRATIONAL_QUAD",
      "templateKey": "TPL_H1_COMPLETE_SQ_DIFF_SQ",
      "why": "high1.json(2015 수학(상) 인수분해) 기준 후보 매핑"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하는 과정"
          }
        ],
        "goal": [
          {
            "term": "합차공식",
            "src": "solution",
            "quote": "(x-2)^2-(\\sqrt{3})^2"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "(x^2-4x+4)-3",
            "evidenceType": "IMPLIED",
            "justification": "제곱의 차 형태를 만들기 위한 완전제곱식 변형"
          }
        ],
        "condition": [
          {
            "term": "제곱근",
            "src": "solution",
            "quote": "(\\sqrt{3})^2"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수와 이차방정식 > 복소수의 뜻과 사칙연산",
    "tags": [
      "방정식과 부등식",
      "복소수와 이차방정식",
      "복소수의 뜻과 사칙연산",
      "삼차방정식의 허근의 거듭제곱 주기"
    ],
    "content": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때, $\\omega^{2n}-\\omega^n+1=0$을 만족시키는 $60$ 이하의 자연수 $n$의 개수를 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$20$",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 허근 $\\omega$에 대하여 $\\omega^2-\\omega+1=0$, $\\omega^3=-1$, $\\omega^6=1$이다. $z=\\omega^n$이라 하면 $z^2-z+1=0$이므로 $z^3+1=(z+1)(z^2-z+1)=0$에서 $z^3=-1$이면서 $z\\ne-1$이어야 한다. 따라서 $\\omega^n$은 $\\omega$ 또는 $\\omega^5$이므로 $n$을 $6$으로 나눈 나머지가 $1$ 또는 $5$인 자연수이다. $60$ 이하의 자연수 중 나머지가 $1$인 수는 $1,7,\\cdots,55$의 $10$개, 나머지가 $5$인 수는 $5,11,\\cdots,59$의 $10$개이므로 전체 개수는 $10+10=20$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 뜻과 사칙연산 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근의 주기성과 이차방정식 근의 판별을 결합해 법 $6$의 나머지로 개수를 세어야 하는 상 서술형이다.",
    "level": "상",
    "primaryMethod": "허근 $\\omega$의 주기 $6$과 $\\omega^{2n}-\\omega^n+1=0$이 성립하는 나머지 조건($n\\equiv1,5\\pmod6$)을 이용해 개수를 센다.",
    "decisiveStep": "$\\omega^n\\in\\{\\omega, \\omega^5\\}$로부터 $60$ 이하에서 $n\\equiv1,5\\pmod6$인 $20$개를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수와 이차방정식",
      "l3": "복소수의 뜻과 사칙연산",
      "l4": "삼차방정식의 허근의 거듭제곱 주기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_OMEGA_POWER_EQ_COUNT",
      "templateKey": "TPL_H1_OMEGA_CYCLE_6_MOD_CNT",
      "why": "high1.json(2015 수학(상) 복소수) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-07-HIGHER_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "(x+1)(x^2-x+1)=0"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "나눈 나머지가 $1$ 또는 $5$",
            "evidenceType": "IMPLIED",
            "justification": "거듭제곱의 주기 6에 대한 나머지 분류"
          }
        ],
        "condition": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "z=\\omega^n"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원 위 점과 두 정점의 무게중심 자취"
    ],
    "content": "좌표평면 위의 두 점 $A(5,-7)$, $B(13,1)$과 원 $(x+3)^2+(y-3)^2=81$ 위의 점 $P$에 대하여 삼각형 $ABP$의 무게중심을 $G$라 할 때, 점 $G$가 나타내는 도형의 방정식을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$(x-5)^2+(y+1)^2=9$",
    "solution": "점 $P(u,v)$, 무게중심 $G(x,y)$라 하면 $x=\\dfrac{5+13+u}{3}=\\dfrac{u+18}{3}$, $y=\\dfrac{-7+1+v}{3}=\\dfrac{v-6}{3}$이므로 $u=3x-18$, $v=3y+6$이다. 점 $P(u,v)$가 원 $(u+3)^2+(v-3)^2=81$ 위의 점이므로 대입하면 $(3x-18+3)^2+(3y+6-3)^2=81 \\implies (3x-15)^2+(3y+3)^2=81$ $9(x-5)^2+9(y+1)^2=81 \\implies (x-5)^2+(y+1)^2=9$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 점 A(5,-7), B(13,1)과 원 (x+3)^2+(y-3)^2=81 위 점 P의 삼각형 ABP의 무게중심 G의 자취 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q21"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하·도식 위치 관계 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q21"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자취의 방정식 원리로 매개점 $(u,v)$를 소거하고 표준형으로 정리하는 중상 서술형이다.",
    "level": "중",
    "primaryMethod": "동점 $P(u,v)$와 자취점 $G(x,y)$ 사이의 무게중심 관계식을 $u, v$에 관해 정리한 뒤 원의 방정식에 대입한다.",
    "decisiveStep": "$u=3x-18, v=3y+6$을 원의 방정식에 대입해 $9$로 나누어 $(x-5)^2+(y+1)^2=9$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "원 위 점과 두 정점의 무게중심 자취"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LOCUS_CENTROID_ON_CIRCLE",
      "templateKey": "TPL_H1_PARAM_UV_SUB_CIRCLE",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-09-TRIANGLE_CENTROID_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심을 $G$"
          }
        ],
        "goal": [
          {
            "term": "원의방정식",
            "src": "solution",
            "quote": "(x-5)^2+(y+1)^2=9"
          }
        ],
        "method": [
          {
            "term": "대입",
            "src": "solution",
            "quote": "점 $P(u,v)$가 원 $(u+3)^2+(v-3)^2=81$ 위의 점이므로 대입",
            "evidenceType": "IMPLIED",
            "justification": "자취 방정식을 위한 매개변수 소거 대입"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "9(x-5)^2+9(y+1)^2=81"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원주각 조건으로 정해지는 두 외접원의 중심"
    ],
    "content": "두 점 $A(0,6)$, $B(12,0)$가 주어져 있다. $\\angle APB=45^\\circ$를 만족시키는 모든 점 $P$에 대하여 세 점 $A,B,P$를 지나는 원을 생각한다. 이때 가능한 원은 두 개이다. 두 원의 중심을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$(3,-3), (9,9)$",
    "solution": "현 $AB$에 대한 원주각이 $\\angle APB=45^\\circ$이므로 중심각은 $\\angle ACB=90^\\circ$이다.\n선분 $AB$의 중점은 $M(6,3)$이다.\n직각이등변삼각형 $ACB$에서 $CM=\\dfrac12AB$이고 $CM\\perp AB$이다.\n$AB^2=12^2+(-6)^2=180$이므로 $CM^2=45$이다.\n직선 $AB$의 기울기가 $-\\dfrac12$이므로 수직이등분선의 기울기는 $2$이다.\n따라서 중심을 $C=(6+u,3+2u)$로 놓을 수 있다.\n$CM^2=u^2+(2u)^2=5u^2=45$이므로 $u=3$ 또는 $u=-3$이다.\n따라서 가능한 두 중심은 $(9,9)$, $(3,-3)$이다.\n각 원의 현 $AB$에 대한 큰 호 위에 $P$를 잡으면 원주각이 $45^\\circ$이므로 두 원 모두 실제로 가능하다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각-중심각 성질과 수직이등분선 위 직각이등변삼각형 꼭짓점 두 개를 모두 구하는 상 서술형이다.",
    "level": "상",
    "primaryMethod": "원주각 $45^\\circ$에서 중심각 $90^\\circ$와 직각이등변삼각형을 도출하고 현 $AB$의 수직이등분선 위 두 중심을 구한다.",
    "decisiveStep": "수직이등분선 위 중심 C=(6+u,3+2u)에서 CM²=5u²=45를 풀어 u=±3과 두 중심을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "원주각 조건으로 정해지는 두 외접원의 중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_INSCRIBED_ANGLE_45_TWO_CENTERS",
      "templateKey": "TPL_H1_CHORD_PERP_TWO_CENTERS",
      "why": "high1.json(2015 수학(상) 원의 방정식) 기준 후보 매핑"
    },
    "crossConceptKeys": [
      "H15-SA-09-COORDINATE_METRIC",
      "H15-SA-10-PARALLEL_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고1_유사_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "원주각",
            "src": "solution",
            "quote": "원주각이 $\\angle APB=45^\\circ$"
          }
        ],
        "goal": [
          {
            "term": "직각이등변삼각형",
            "src": "solution",
            "quote": "직각이등변삼각형 $ACB$"
          }
        ],
        "method": [
          {
            "term": "중심각",
            "src": "solution",
            "quote": "중심각은 $\\angle ACB=90^\\circ$",
            "evidenceType": "NAMED",
            "justification": "원주각과 중심각의 2배 관계 적용"
          }
        ],
        "condition": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "선분 $AB$의 중점은 $M(6,3)$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 보류함"
  }
];
