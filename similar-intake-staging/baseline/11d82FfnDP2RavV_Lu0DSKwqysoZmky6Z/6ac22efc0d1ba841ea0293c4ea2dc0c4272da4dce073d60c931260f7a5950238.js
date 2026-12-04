/* 2022학년도 제일고 고1 1학기 기말고사 발전형 유사시험지 (유사2) */
window.examTitle = "22_제일고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2022학년도 제일고 1학년 1학기 기말고사 유사2";
window.examMeta = {
  "stem": "22_제일고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/22_제일고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-12-05"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.4,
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
    "category": "여러 가지 방정식 > 연립방정식",
    "tags": [
      "방정식과 부등식",
      "연립방정식",
      "대칭식",
      "최댓값"
    ],
    "content": "연립방정식 $\\begin{cases} x^2+y^2+xy=7 \\\\ xy-(x+y)=-1 \\end{cases}$을 만족시키는 실수 $x, y$에 대하여 $x^2+y^2$의 최댓값은? [4.4점]",
    "choices": [
      "$5$",
      "$7$",
      "$10$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$x+y=u$, $xy=v$라 하면 첫째 식은 $u^2-v=7$, 둘째 식은 $v-u=-1$, 즉 $v=u-1$이다.\n$v=u-1$을 첫째 식에 대입하면 $u^2-(u-1)=7 \\implies u^2-u-6=(u-3)(u+2)=0$이다.\n(i) $u=3$, $v=2$일 때: $t^2-3t+2=0$에서 $(x, y)=(1, 2)$ 또는 $(2, 1)$이므로 $x^2+y^2=5$이다.\n(ii) $u=-2$, $v=-3$일 때: $t^2+2t-3=0$에서 $(x, y)=(1, -3)$ 또는 $(-3, 1)$이므로 $x^2+y^2=10$이다.\n따라서 $x^2+y^2$의 최댓값은 $10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 치환을 이용한 연립이차방정식과 제곱합 최댓값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱 치환 및 두 경우의 실근 판별만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+2y$의 최솟값 대신 대칭식 $x^2+y^2$의 최댓값을 묻도록 목표를 전환하고 치환식을 새로 설계했다.",
    "level": "중",
    "primaryMethod": "$u=x+y, v=xy$로 치환해 $(u, v)=(3, 2), (-2, -3)$을 구하고 각각 $x^2+y^2=u^2-2v$를 비교한다.",
    "decisiveStep": "각 $(u, v)$ 쌍이 실근 $(x, y)$를 가지는지 $u^2-4v\\ge 0$으로 확인한 뒤 $x^2+y^2$을 비교한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립이차방정식",
      "l4": "대칭식 치환 제곱합 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYM_SYSTEM_MAX_SQ",
      "templateKey": "TPL_UV_SUBSTITUTION_SQ_SUM",
      "why": "대칭식 연립방정식 제곱합 최댓값"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값은?"
          }
        ],
        "method": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "x+y=u",
            "evidenceType": "IMPLIED"
          }
        ],
        "given": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x, y$"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "연립일차부등식",
      "농도",
      "문장제"
    ],
    "content": "$10\\%$의 소금물 $400\\text{g}$에 물을 더 넣어 농도가 $5\\%$ 이상 $8\\%$ 이하인 소금물을 만들려고 한다. 더 넣어야 하는 물의 양이 $a\\text{g}$ 이상 $b\\text{g}$ 이하일 때, $b-a$의 값은? [4.6점]",
    "choices": [
      "$200$",
      "$300$",
      "$400$",
      "$500$",
      "$600$"
    ],
    "answer": "②",
    "solution": "$10\\%$의 소금물 $400\\text{g}$에 녹아 있는 소금의 양은 $400\\times\\dfrac{10}{100}=40(\\text{g})$이다.\n더 넣는 물의 양을 $x\\text{g}$ ($x>0$)이라 하면 농도 조건에 의하여\n$5\\le \\dfrac{40}{400+x}\\times 100\\le 8$\n$5(400+x)\\le 4000\\le 8(400+x)$\n$500\\le 400+x\\le 800 \\implies 100\\le x\\le 400$이다.\n따라서 $a=100$, $b=400$이므로 $b-a=400-100=300$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "농도 변화에 따른 연립일차부등식 문장제 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소금의 양 보존과 연립일차부등식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "물 증발을 물 추가로 방향을 전환하고 구하는 목표를 $a+b$에서 구간의 길이 $b-a$로 바꾸었다.",
    "level": "중",
    "primaryMethod": "소금의 양 $40\\text{g}$이 일정하므로 $5\\le \\dfrac{4000}{400+x}\\le 8$을 세워 $x$의 범위를 구한다.",
    "decisiveStep": "양수 $400+x$를 곱한 뒤 $500\\le 400+x\\le 800$으로 정리한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "연립일차부등식",
      "l4": "소금물 농도 범위 문장제"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONCENTRATION_INEQ",
      "templateKey": "TPL_ADD_WATER_RANGE_DIFF",
      "why": "물 추가 소금물 농도 범위 차"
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
            "term": "값",
            "src": "stem",
            "quote": "값은?"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "농도 조건에 의하여",
            "evidenceType": "NONE"
          }
        ],
        "given": [],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$5\\%$ 이상 $8\\%$ 이하"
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 연립이차부등식",
    "tags": [
      "방정식과 부등식",
      "연립이차부등식",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases} x^2-7x+6\\le 0 \\\\ -x^2+3x+4<0 \\end{cases}$을 만족시키는 모든 정수 $x$의 값의 곱은? [3.7점]",
    "choices": [
      "$20$",
      "$30$",
      "$36$",
      "$42$",
      "$11$"
    ],
    "answer": "②",
    "solution": "첫째 부등식 $(x-1)(x-6)\\le 0$에서 $1\\le x\\le 6$이다.\n둘째 부등식은 $x^2-3x-4=(x-4)(x+1)>0$이므로 $x<-1$ 또는 $x>4$이다.\n두 부등식의 공통 범위는 $4<x\\le 6$이므로 정수 $x$는 $5, 6$이다.\n따라서 구하는 곱은 $5\\times 6=30$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차부등식의 공통 범위 내 정수의 곱을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 공통 범위 판별만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 해의 합 대신 곱을 구하도록 목표를 전환하고 경계 $x=4$의 등호 제외 여부를 확인하도록 변형했다.",
    "level": "하",
    "primaryMethod": "두 부등식을 인수분해해 공통 범위 $4<x\\le 6$을 구하고 정수 $5, 6$을 곱한다.",
    "decisiveStep": "둘째 부등식이 엄격한 부등호($<0$)이므로 $x=4$가 제외됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "정수 해의 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_QUAD_INT_PROD",
      "templateKey": "TPL_BOUNDARY_STRICT_PROD",
      "why": "연립이차부등식 정수 해의 곱"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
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
            "term": "곱",
            "src": "stem",
            "quote": "곱은?"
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
        "given": [],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 절대부등식",
    "tags": [
      "방정식과 부등식",
      "이차부등식",
      "항상 성립",
      "정수"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $(a+1)x^2-2(a+1)x+4>0$이 항상 성립하도록 하는 정수 $a$의 개수는? [4.4점]",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$5$",
      "$1$"
    ],
    "answer": "①",
    "solution": "(i) $a=-1$일 때: $0\\cdot x^2-0\\cdot x+4=4>0$이므로 모든 실수 $x$에 대하여 항상 성립한다.\n(ii) $a\\ne -1$일 때: $a+1>0$이고 판별식 $\\dfrac{D}{4}=(a+1)^2-4(a+1)=(a+1)(a-3)<0$이어야 하므로 $-1<a<3$이다.\n(i), (ii)에 의하여 $-1\\le a<3$이므로 정수 $a$는 $-1, 0, 1, 2$의 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 계수 0 경우를 포함한 절대부등식 성립 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a=-1 경우와 판별식 부등식 분류만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식 성립 범위 대신 최고차항 계수 $a+1=0$을 포함하는 정수 $a$의 개수를 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "$a=-1$일 때 성립함을 확인한 뒤 $a>-1$일 때 판별식 $D/4<0$을 풀어 $-1\\le a<3$을 얻는다.",
    "decisiveStep": "발문이 '부등식'이므로 $a=-1$일 때도 성립함을 놓치지 않고 포함한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "모든 실수에 대해 성립하는 부등식",
      "l4": "최고차항 0 포함 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ALWAYS_POS_INT_COUNT",
      "templateKey": "TPL_ZERO_COEFF_INCLUDED_COUNT",
      "why": "부등식 항상 성립 정수 개수"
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
            "term": "개수",
            "src": "stem",
            "quote": "개수는?"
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
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $(a+1)x^2-2(a+1)x+4>0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$"
          },
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $a$"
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
    "points": 3.9,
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
    "category": "도형의 방정식 > 두 직선의 수직 조건",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "수직",
      "직각삼각형"
    ],
    "content": "좌표평면 위의 세 점 $O(0, 0)$, $A(2, 4)$, $B(k, k-4)$를 꼭짓점으로 하는 삼각형 $OAB$가 $\\angle OAB=90^\\circ$인 직각삼각형이 되도록 하는 실수 $k$의 값은? [3.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$\\angle OAB=90^\\circ$이므로 직선 $OA$와 직선 $AB$는 서로 수직이다.\n직선 $OA$의 기울기는 $\\dfrac{4-0}{2-0}=2$이므로 직선 $AB$의 기울기는 $-\\dfrac{1}{2}$이어야 한다.\n따라서 $\\dfrac{(k-4)-4}{k-2}=-\\dfrac{1}{2}$, 즉 $\\dfrac{k-8}{k-2}=-\\dfrac{1}{2}$이다.\n양변에 $2(k-2)$를 곱하면 $2k-16=-k+2 \\implies 3k=18$이므로 $k=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 점으로 이루어진 삼각형의 직각 꼭짓점 조건을 기울기 곱으로 푸는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 곱 -1 방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각 꼭짓점을 원점 $O$에서 점 $A(2, 4)$로 바꾸어 두 직선 $OA$와 $AB$의 수직 조건을 세우도록 발전시켰다.",
    "level": "하",
    "primaryMethod": "직선 $OA$의 기울기 $2$와 직선 $AB$의 기울기 $\\dfrac{k-8}{k-2}$의 곱이 $-1$임을 이용해 $k$를 구한다.",
    "decisiveStep": "$\\angle OAB=90^\\circ$이므로 수직인 두 변이 $OA$와 $AB$임을 정확히 판별한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "직각삼각형 꼭짓점 수직 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RIGHT_TRI_PERP_VERTEX",
      "templateKey": "TPL_ANGLE_A_90_SLOPE",
      "why": "꼭짓점 A 직각인 삼각형 기울기 조건"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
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
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $OAB$가"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "세 점 $O(0, 0)$, $A(2, 4)$, $B(k, k-4)$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "외분점",
      "넓이비"
    ],
    "content": "두 점 $A(0, 5)$, $B(2, 3)$을 잇는 직선 $AB$ 위의 점 $C(a, b)$에 대하여 삼각형 $OBC$의 넓이가 삼각형 $OAC$의 넓이의 $2$배일 때, $a+b$의 값은? (단, $a<0$이고 $O$는 원점이다.) [4.9점]",
    "choices": [
      "$1$",
      "$3$",
      "$4$",
      "$5$",
      "$9$"
    ],
    "answer": "④",
    "solution": "두 삼각형 $OBC$와 $OAC$는 직선 $AB$를 밑변으로 볼 때 원점 $O$에서 직선 $AB$까지의 거리가 높이와 같으므로 넓이의 비는 $\\overline{BC}:\\overline{AC}=2:1$이다.\n$a<0$이므로 점 $C$는 선분 $AB$를 $1:2$로 외분하는 점이다.\n따라서 $C\\left(\\dfrac{1\\cdot 2-2\\cdot 0}{1-2}, \\dfrac{1\\cdot 3-2\\cdot 5}{1-2}\\right)=C(-2, 7)$이다.\n구하는 값은 $a+b=-2+7=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공통 높이를 갖는 두 삼각형의 넓이 비를 외분점으로 환산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1:2 외분점 공식 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비를 $3$배에서 $2$배로 바꾸고 $a<0$ 조건으로 $1:2$ 외분점을 정확히 선택하도록 변형했다.",
    "level": "상",
    "primaryMethod": "$\\overline{AC}:\\overline{BC}=1:2$와 $a<0$ 조건으로부터 선분 $AB$의 $1:2$ 외분점 $C(-2, 7)$을 구한다.",
    "decisiveStep": "내분점($a>0$)이 아닌 $A$ 쪽 연장선 위의 $1:2$ 외분점($a<0$)을 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "내분점과 외분점",
      "l4": "넓이 비를 이용한 외분점 좌표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRI_AREA_RATIO_EXT",
      "templateKey": "TPL_EXT_DIV_NEG_X_COORD",
      "why": "삼각형 넓이 비 외분점 좌표"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이가"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "solution",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $AB$"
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "내분점",
      "외분점"
    ],
    "content": "선분 $AB$를 $1:3$으로 내분하는 점을 $P$, $1:3$으로 외분하는 점을 $Q$라 하자. $\\overline{PQ}=15$일 때, 선분 $AB$의 길이는? [3.7점]",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "④",
    "solution": "수직선 위에서 두 점 $A, B$의 좌표를 각각 $0, d$ ($d>0$)라 하자.\n선분 $AB$를 $1:3$으로 내분하는 점 $P$의 좌표는 $\\dfrac{1\\cdot d+3\\cdot 0}{1+3}=\\dfrac{1}{4}d$이다.\n선분 $AB$를 $1:3$으로 외분하는 점 $Q$의 좌표는 $\\dfrac{1\\cdot d-3\\cdot 0}{1-3}=-\\dfrac{1}{2}d$이다.\n따라서 $\\overline{PQ}=\\dfrac{1}{4}d-\\left(-\\dfrac{1}{2}d\\right)=\\dfrac{3}{4}d=15$이므로 $d=20$, 즉 $\\overline{AB}=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분점과 외분점 사이 거리를 이용해 원래 선분의 길이를 역산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 좌표 설정과 일차방정식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{AB}$ 길이를 주고 $\\overline{PQ}$를 구하던 것에서 $\\overline{PQ}=15$를 주고 $\\overline{AB}$를 역산하도록 역할을 전환했다.",
    "level": "하",
    "primaryMethod": "$A(0), B(d)$로 두고 $P=\\dfrac{d}{4}, Q=-\\dfrac{d}{2}$의 거리 $\\dfrac{3}{4}d=15$를 푼다.",
    "decisiveStep": "외분점 $Q$가 $A$의 왼쪽($-\\dfrac{1}{2}d$)에 놓이므로 $\\overline{PQ}=\\dfrac{1}{4}d+\\dfrac{1}{2}d$임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "내분점과 외분점",
      "l4": "내분점-외분점 거리로 선분 길이 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_REVERSE_PQ_TO_AB",
      "templateKey": "TPL_DIV_DIST_TO_AB_LEN",
      "why": "내분점 외분점 거리로 AB 길이 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "길이",
            "src": "stem",
            "quote": "길이는?"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "내분하는 점",
            "evidenceType": "DIRECT"
          },
          {
            "term": "외분",
            "src": "stem",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "선분",
            "src": "stem",
            "quote": "선분 $AB$를"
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
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "외분점",
      "무게중심"
    ],
    "content": "세 점 $A(a, 1)$, $B(-4, 5)$, $C(5, b)$에 대하여 선분 $AB$, $BC$, $CA$를 각각 $2:1$로 외분하는 점을 $D, E, F$라 하자. 삼각형 $DEF$의 무게중심 $G$의 좌표가 $(2, 4)$일 때, $a+b$의 값은? [5.2점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "선분 $AB, BC, CA$를 각각 $2:1$로 외분하는 점 $D, E, F$는\n$D=2B-A$, $E=2C-B$, $F=2A-C$로 표현되므로\n$\\dfrac{D+E+F}{3}=\\dfrac{(2B-A)+(2C-B)+(2A-C)}{3}=\\dfrac{A+B+C}{3}$이다.\n즉, 삼각형 $DEF$의 무게중심은 삼각형 $ABC$의 무게중심과 같다.\n따라서 $\\dfrac{a-4+5}{3}=2$, $\\dfrac{1+5+b}{3}=4$이므로 $a=5$, $b=6$이다.\n구하는 값은 $a+b=5+6=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 변을 같은 비로 외분한 삼각형의 무게중심 불변성을 이용하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "외분점의 합이 A+B+C와 같음을 보인 뒤 일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분비를 $2:1$로 변경하고 좌표에 음수·양수를 재배치하여 무게중심 일치 성질을 활용하도록 변형했다.",
    "level": "상",
    "primaryMethod": "삼각형 $DEF$의 무게중심이 삼각형 $ABC$의 무게중심 $(2, 4)$와 같음을 이용해 $a, b$를 구한다.",
    "decisiveStep": "각 변을 같은 순서·비율 $2:1$로 외분하면 세 점의 평균이 원래 삼각형과 불변임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "외분점 삼각형의 무게중심 불변"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXT_DIV_CENTROID_INV",
      "templateKey": "TPL_SAME_RATIO_EXT_CENTROID",
      "why": "동일 비 외분점 삼각형 무게중심"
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
            "term": "좌표",
            "src": "stem",
            "quote": "좌표가 $(2, 4)$"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심 $G$",
            "evidenceType": "DIRECT"
          },
          {
            "term": "외분",
            "src": "stem",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $DEF$의"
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
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "도형의 방정식 > 평면좌표",
    "tags": [
      "도형의 방정식",
      "각의 이등분선",
      "내분점"
    ],
    "content": "세 점 $A(1, 2)$, $B(4, -2)$, $C(9, 8)$을 꼭짓점으로 하는 삼각형 $ABC$에서 $\\angle A$의 이등분선이 변 $BC$와 만나는 점 $D$의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [5.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$\\overline{AB}=\\sqrt{(4-1)^2+(-2-2)^2}=\\sqrt{9+16}=5$,\n$\\overline{AC}=\\sqrt{(9-1)^2+(8-2)^2}=\\sqrt{64+36}=10$이다.\n각의 이등분선의 정리에 의하여 $\\overline{BD}:\\overline{DC}=\\overline{AB}:\\overline{AC}=5:10=1:2$이다.\n따라서 점 $D$는 선분 $BC$를 $1:2$로 내분하는 점이므로\n$D\\left(\\dfrac{1\\cdot 9+2\\cdot 4}{1+2}, \\dfrac{1\\cdot 8+2\\cdot(-2)}{1+2}\\right)=D\\left(\\dfrac{17}{3}, \\dfrac{4}{3}\\right)$이다.\n그러므로 $a+b=\\dfrac{17}{3}+\\dfrac{4}{3}=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 세 꼭짓점 좌표로부터 내각의 이등분선과 대변의 교점 좌표를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 변의 길이 비 1:2와 내분점 공식 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 꼭짓점 좌표를 $\\overline{AB}=5, \\overline{AC}=10$이 되도록 새로 구성해 $1:2$ 내분점을 구하도록 변형했다.",
    "level": "상",
    "primaryMethod": "$\\overline{AB}=5, \\overline{AC}=10$을 구해 $BC$의 $1:2$ 내분점 $D$의 좌표를 계산한다.",
    "decisiveStep": "내분 공식에서 $1:2$ 비율에 맞게 $C$에 $1$, $B$에 $2$를 곱한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "내각의 이등분선",
      "l4": "좌표평면 각의 이등분선 내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ANGLE_BISECTOR_DIV_PT",
      "templateKey": "TPL_1_TO_2_BISECTOR_COORD",
      "why": "각의 이등분선 1:2 내분점 좌표 합"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "좌표를"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "내분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$에서"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "도형의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "절편"
    ],
    "content": "두 점 $(-3, 2)$, $(3, 5)$를 지나는 직선의 $x$절편을 $a$, $y$절편을 $b$라 할 때, $a+2b$의 값은? [4.0점]",
    "choices": [
      "$-7$",
      "$-\\dfrac{7}{2}$",
      "$\\dfrac{7}{2}$",
      "$7$",
      "$0$"
    ],
    "answer": "⑤",
    "solution": "두 점 $(-3, 2)$, $(3, 5)$를 지나는 직선의 기울기는 $\\dfrac{5-2}{3-(-3)}=\\dfrac{1}{2}$이다.\n따라서 직선의 방정식은 $y-2=\\dfrac{1}{2}(x+3)$, 즉 $y=\\dfrac{1}{2}x+\\dfrac{7}{2}$이다.\n$y=0$을 대입하면 $x=-7$이므로 $a=-7$이고, $y$절편은 $b=\\dfrac{7}{2}$이다.\n그러므로 $a+2b=-7+2\\cdot\\dfrac{7}{2}=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점을 지나는 직선의 방정식과 x절편, y절편을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기와 한 점 공식 및 절편 대입만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기와 $y$절편 곱 대신 $x$절편과 $y$절편을 구해 $a+2b$를 계산하도록 목표를 전환했다.",
    "level": "하",
    "primaryMethod": "두 점으로 직선 $y=\\dfrac{1}{2}x+\\dfrac{7}{2}$을 구한 뒤 $x$절편 $-7$과 $y$절편 $\\dfrac{7}{2}$을 대입한다.",
    "decisiveStep": "$y=0$일 때 $x=-7$임을 정확히 구해 $a+2b=0$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선의 절편"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TWO_PT_LINE_INTERCEPT",
      "templateKey": "TPL_X_Y_INTERCEPT_COMB",
      "why": "두 점 지나는 직선 x, y절편 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선의 $x$절편을"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기는",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "두 점 $(-3, 2)$, $(3, 5)$"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "도형의 방정식 > 정점을 지나는 직선",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "교점",
      "최대 거리"
    ],
    "content": "두 직선 $x+y-3=0$, $2x-y=0$의 교점을 지나는 직선 중에서 원점 $O$로부터의 거리가 최대가 되는 직선의 방정식을 $y=mx+n$이라 할 때, $m+n$의 값은? [4.4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$x+y-3=0$과 $2x-y=0$을 연립하면 $3x=3$, 즉 $x=1, y=2$이므로 두 직선의 교점은 $P(1, 2)$이다.\n점 $P(1, 2)$를 지나는 직선 중 원점 $O$로부터의 거리가 최대가 되는 직선은 선분 $OP$에 수직인 직선이다.\n직선 $OP$의 기울기가 $2$이므로 구하는 직선의 기울기는 $m=-\\dfrac{1}{2}$이다.\n점 $(1, 2)$를 지나므로 $y-2=-\\dfrac{1}{2}(x-1) \\implies y=-\\dfrac{1}{2}x+\\dfrac{5}{2}$이다.\n따라서 $m=-\\dfrac{1}{2}$, $n=\\dfrac{5}{2}$이므로 $m+n=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 교점을 지나는 직선과 원점 사이 최대 거리 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 연립과 수직 직선 방정식 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 방정식을 새로 구성하고 $y$절편 대신 기울기와 $y$절편의 합 $m+n$을 구하도록 목표를 전환했다.",
    "level": "중",
    "primaryMethod": "교점 $P(1, 2)$를 구한 뒤 직선 $OP$에 수직이고 $P$를 지나는 직선의 $m, n$을 더한다.",
    "decisiveStep": "원점에서 교점 $P$까지의 선분 $OP$에 수직인 직선일 때 거리가 최대임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 교점",
      "l4": "교점 지나는 직선 원점 최대 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INTERSECT_MAX_DIST_ORIGIN",
      "templateKey": "TPL_PERP_OP_LINE_MN_SUM",
      "why": "교점 직선 원점 최대 거리 m+n"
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
            "term": "거리",
            "src": "stem",
            "quote": "거리가 최대가"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "기울기가",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선 $x+y-3=0$, $2x-y=0$"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "도형의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "점과 직선 사이의 거리",
      "각의 이등분선"
    ],
    "content": "점 $(a, 1)$과 두 직선 $3x+4y+2=0$, $4x-3y-1=0$ 사이의 거리가 같도록 하는 모든 실수 $a$의 값의 합은? [4.1점]",
    "choices": [
      "$\\dfrac{68}{7}$",
      "$\\dfrac{72}{7}$",
      "$10$",
      "$-\\dfrac{2}{7}$",
      "$\\dfrac{66}{7}$"
    ],
    "answer": "①",
    "solution": "점 $(a, 1)$에서 두 직선까지의 거리가 같으므로\n$\\dfrac{|3a+4(1)+2|}{\\sqrt{3^2+4^2}}=\\dfrac{|4a-3(1)-1|}{\\sqrt{4^2+(-3)^2}} \\implies |3a+6|=|4a-4|$\n(i) $3a+6=4a-4$일 때: $a=10$이다.\n(ii) $3a+6=-(4a-4)$일 때: $7a=-2$이므로 $a=-\\dfrac{2}{7}$이다.\n따라서 모든 실수 $a$의 값의 합은 $10+\\left(-\\dfrac{2}{7}\\right)=\\dfrac{68}{7}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 x좌표를 가진 점에서 두 직선까지 거리가 같을 조건을 푸는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 등식과 절댓값 방정식 두 경우 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수를 $y$좌표에서 $x$좌표 $a$로 옮기고 두 직선의 법선벡터 길이가 $5$가 되도록 계수를 새로 설계했다.",
    "level": "중",
    "primaryMethod": "점 $(a, 1)$에서 두 직선까지의 거리 등식 $|3a+6|=|4a-4|$를 부호별로 풀어 더한다.",
    "decisiveStep": "절댓값이 같으므로 $3a+6=4a-4$와 $3a+6=-4a+4$ 두 식을 모두 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "두 직선으로부터 같은 거리의 점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EQUIDISTANT_TWO_LINES_PARAM",
      "templateKey": "TPL_X_PARAM_SUM_345",
      "why": "두 직선 같은 거리 x좌표 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "값의 합은?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "거리가 같도록",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선 $3x+4y+2=0$, $4x-3y-1=0$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$"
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
    "category": "도형의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "중심",
      "넓이"
    ],
    "content": "방정식 $x^2+y^2+4x-6y-3=0$이 나타내는 원의 중심의 좌표를 $(a, b)$, 넓이를 $k\\pi$라 할 때, $a+b+k$의 값은? [4.2점]",
    "choices": [
      "$17$",
      "$15$",
      "$13$",
      "$19$",
      "$21$"
    ],
    "answer": "①",
    "solution": "주어진 방정식을 표준형으로 변형하면 $(x+2)^2+(y-3)^2=4+9+3=16$이다.\n따라서 원의 중심의 좌표는 $(-2, 3)$이므로 $a=-2, b=3$이다.\n반지름의 길이가 $4$이므로 원의 넓이는 $16\\pi$, 즉 $k=16$이다.\n그러므로 $a+b+k=-2+3+16=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 일반형을 표준형으로 변형해 중심과 넓이를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반지름 $r$ 대신 원의 넓이 계수 $k$($r^2$)를 구해 $a+b+k$를 계산하도록 목표를 전환했다.",
    "level": "중",
    "primaryMethod": "표준형 $(x+2)^2+(y-3)^2=16$에서 중심 $(-2, 3)$과 넓이 $16\\pi$를 구한다.",
    "decisiveStep": "반지름 $r=4$가 아니라 넓이 $k\\pi=16\\pi$에서 $k=16$임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 일반형",
      "l4": "원의 중심과 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_CENTER_AREA",
      "templateKey": "TPL_STD_FORM_AREA_SUM",
      "why": "원 표준형 중심과 넓이 계수 합"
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
            "term": "넓이",
            "src": "stem",
            "quote": "넓이를 $k\\pi$라"
          }
        ],
        "method": [
          {
            "term": "표준형",
            "src": "solution",
            "quote": "표준형으로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원의 중심의 좌표를"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "도형의 방정식 > 원의 방정식",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "축에 동시에 접하는 원"
    ],
    "content": "점 $(-2, 4)$를 지나고 $x$축과 $y$축에 동시에 접하는 두 원의 중심 사이의 거리는? [4.5점]",
    "choices": [
      "$4\\sqrt{2}$",
      "$6\\sqrt{2}$",
      "$10\\sqrt{2}$",
      "$12\\sqrt{2}$",
      "$8\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "점 $(-2, 4)$가 제$2$사분면 위에 있으므로 $x$축과 $y$축에 동시에 접하는 원의 반지름의 길이를 $r$ ($r>0$)이라 하면 중심의 좌표는 $(-r, r)$이다.\n원의 방정식 $(x+r)^2+(y-r)^2=r^2$에 $(-2, 4)$를 대입하면\n$(-2+r)^2+(4-r)^2=r^2 \\implies r^2-12r+20=(r-2)(r-10)=0$\n따라서 $r=2$ 또는 $r=10$이므로 두 원의 중심은 $(-2, 2)$와 $(-10, 10)$이다.\n두 중심 사이의 거리는 $\\sqrt{(-10-(-2))^2+(10-2)^2}=\\sqrt{64+64}=8\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제2사분면 위 점을 지나고 두 좌표축에 동시에 접하는 두 원의 중심 거리를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심 (-r, r) 설정 및 두 점 거리 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면에서 제2사분면으로 위치를 옮기고 둘레 합 대신 두 원의 중심 사이의 거리를 구하도록 발전시켰다.",
    "level": "중",
    "primaryMethod": "제2사분면 중심을 $(-r, r)$로 두고 $(-2, 4)$를 대입해 두 반지름 $2, 10$을 구한 뒤 중심 거리를 계산한다.",
    "decisiveStep": "제2사분면이므로 중심의 부호가 $(-r, r)$임을 정확히 잡는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "축에 접하는 원",
      "l4": "제2사분면 두 축에 접하는 두 원의 중심 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BOTH_AXES_CIRCLE_DIST",
      "templateKey": "TPL_Q2_TWO_CENTERS_DIST",
      "why": "2사분면 두 축 접하는 두 원 중심 거리"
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
            "term": "거리",
            "src": "stem",
            "quote": "거리는?"
          }
        ],
        "method": [
          {
            "term": "원",
            "src": "solution",
            "quote": "원의 방정식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "점 $(-2, 4)$"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": "H15-SA-11-TANGENT",
    "category": "도형의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "접선",
      "평행"
    ],
    "content": "직선 $y=2x-5$와 평행하고 원 $(x-1)^2+(y+2)^2=5$에 접하는 두 직선의 $y$절편의 차는? [4.2점]",
    "choices": [
      "$10$",
      "$8$",
      "$6$",
      "$5$",
      "$12$"
    ],
    "answer": "①",
    "solution": "직선 $y=2x-5$와 평행하므로 구하는 접선의 방정식을 $y=2x+n$, 즉 $2x-y+n=0$이라 하자.\n원의 중심 $(1, -2)$에서 직선까지의 거리가 반지름 $\\sqrt{5}$와 같으므로\n$\\dfrac{|2(1)-(-2)+n|}{\\sqrt{2^2+(-1)^2}}=\\sqrt{5} \\implies |n+4|=5$\n따라서 $n=1$ 또는 $n=-9$이므로 두 직선의 $y$절편의 차는 $1-(-9)=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 직선과 평행하고 평행이동된 원에 접하는 두 접선의 y절편 차를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심-직선 거리 공식 적용만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건을 평행 조건으로, 원점 중심 원을 평행이동된 원으로 바꾸고 $y$절편의 차를 묻도록 변형했다.",
    "level": "중",
    "primaryMethod": "기울기 $2$인 접선 $2x-y+n=0$과 원 중심 $(1, -2)$ 사이의 거리가 $\\sqrt{5}$임을 푼다.",
    "decisiveStep": "$|n+4|=5$에서 두 값 $1$과 $-9$의 차 $10$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "평행이동된 원의 평행 접선 y절편 차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARALLEL_TANGENT_DIFF",
      "templateKey": "TPL_SHIFTED_CIRCLE_Y_INT_DIFF",
      "why": "평행 접선 y절편 차"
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
            "term": "직선",
            "src": "stem",
            "quote": "두 직선의 $y$절편의"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리가",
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
        "condition": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행하고"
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
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "도형의 방정식 > 원과 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "직선",
      "판별식",
      "정수"
    ],
    "content": "직선 $y=-x+k$가 다음 조건을 만족시킬 때, 정수 $k$의 개수는? (단, $k\\ne 0$) [5.1점]<br><div class='note-box'>(가) 원 $x^2+y^2=18$과 서로 다른 두 점에서 만난다.<br>(나) 원 $(x-3)^2+y^2=k^2$과 만나지 않는다.</div>",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "직선 $x+y-k=0$에 대하여:\n조건 (가)에서 원 $x^2+y^2=18$의 중심 $(0, 0)$까지의 거리가 반지름 $3\\sqrt{2}$보다 작아야 하므로\n$\\dfrac{|-k|}{\\sqrt{2}}<3\\sqrt{2} \\implies |k|<6$이다.\n조건 (나)에서 원 $(x-3)^2+y^2=k^2$의 중심 $(3, 0)$까지의 거리가 반지름 $|k|$보다 커야 하므로\n$\\dfrac{|3-k|}{\\sqrt{2}}>|k| \\implies |3-k|>\\sqrt{2}|k|$\n양변을 제곱하면 $k^2-6k+9>2k^2$, 즉 $k^2+6k-9<0$이다.\n따라서 $-3-3\\sqrt{2}<k<-3+3\\sqrt{2}$ ($\\approx -7.24<k<1.24$)이다.\n$|k|<6$과 $k\\ne 0$을 동시에 만족시키는 정수 $k$는 $-5, -4, -3, -2, -1, 1$의 $6$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 두 원의 위치 관계 조건을 중심-직선 거리 부등식으로 연립하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 제곱 이차부등식 풀이와 정수 개수 세기만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 기울기를 $-1$로, 둘째 원의 중심을 $x$축 위의 $(3, 0)$으로 바꾸어 비대칭 이차부등식 $k^2+6k-9<0$을 풀도록 심화했다.",
    "level": "상",
    "primaryMethod": "(가)에서 $|k|<6$, (나)에서 $|3-k|>\\sqrt{2}|k|$를 제곱한 $k^2+6k-9<0$을 연립한다.",
    "decisiveStep": "근사값 $-3-3\\sqrt{2}\\approx -7.24$, $-3+3\\sqrt{2}\\approx 1.24$를 구해 $k\\ne 0$인 정수를 정확히 센다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "두 원 위치 관계 정수 k 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_TWO_CIRCLES_INT_K",
      "templateKey": "TPL_INTERSECT_AND_DISJOINT_K",
      "why": "직선과 두 원 교점/불교점 정수 k 개수"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "개수는?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리가",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=-x+k$"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $k$"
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
    "points": 4.6,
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
    "category": "도형의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "접선의 길이",
      "피타고라스 정리"
    ],
    "content": "점 $P(5, 3)$에서 원 $(x-1)^2+(y+2)^2=16$에 그은 접선이 원과 만나는 점을 $Q$라 할 때, 선분 $PQ$의 길이는? [4.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$2\\sqrt{6}$",
      "$\\sqrt{26}$",
      "$3\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "원의 중심을 $C(1, -2)$라 하면 반지름의 길이는 $r=4$이다.\n$\\overline{PC}^2=(5-1)^2+(3-(-2))^2=16+25=41$이다.\n삼각형 $PQC$는 $\\angle PQC=90^\\circ$인 직각삼각형이므로 피타고라스 정리에 의하여\n$\\overline{PQ}=\\sqrt{\\overline{PC}^2-r^2}=\\sqrt{41-16}=\\sqrt{25}=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 원 밖의 점에서 원에 그은 접선의 길이를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "중심 거리 제곱과 피타고라스 정리 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 중심 원을 평행이동된 원 $(x-1)^2+(y+2)^2=16$으로 확장하여 중심 좌표부터 읽어 접선의 길이를 구하도록 변형했다.",
    "level": "중",
    "primaryMethod": "원 중심 $C(1, -2)$까지의 거리 제곱 $41$에서 반지름 제곱 $16$을 빼서 $\\overline{PQ}$를 구한다.",
    "decisiveStep": "표준형에서 중심 $(1, -2)$와 반지름 $4$를 정확히 읽어 피타고라스 정리를 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "평행이동된 원 접선의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_LENGTH_SHIFTED",
      "templateKey": "TPL_PYTHAGORAS_TANGENT_LEN",
      "why": "평행이동된 원 접선의 길이"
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
            "term": "길이",
            "src": "stem",
            "quote": "길이는?"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "src": "solution",
            "quote": "피타고라스 정리에",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $(x-1)^2+(y+2)^2=16$"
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
    "points": 4.9,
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
    "category": "도형의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "접선",
      "항등식"
    ],
    "content": "원 $x^2+y^2=25$와 직선 $y=f(x)=mx+n$이 제$1$사분면에 있는 원 위의 점 $P$에서 접할 때, $f(-5)\\times f(5)$의 값은? [4.9점]",
    "choices": [
      "$10$",
      "$15$",
      "$25$",
      "$20$",
      "$50$"
    ],
    "answer": "③",
    "solution": "접점 $P$의 좌표를 $(a, b)$ ($a>0, b>0$)라 하면 $a^2+b^2=25$이다.\n원 $x^2+y^2=25$ 위의 점 $(a, b)$에서의 접선의 방정식은 $ax+by=25$, 즉 $f(x)=\\dfrac{25-ax}{b}$이다.\n따라서 $f(-5)=\\dfrac{25+5a}{b}$, $f(5)=\\dfrac{25-5a}{b}$이므로\n$f(-5)\\times f(5)=\\dfrac{25(25-a^2)}{b^2}=\\dfrac{25b^2}{b^2}=25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위 제1사분면 접점에서의 접선 함수값 곱이 반지름 제곱으로 일정함을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접점 (a, b) 대입 및 a^2+b^2=25 소거 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면 위 점으로 위치를 바꾸고 그림 없이 접점 $(a, b)$를 직접 설정해 $a^2+b^2=25$로 식을 정리하도록 심화했다.",
    "level": "상",
    "primaryMethod": "접점 $(a, b)$에서 접선 $f(x)=\\dfrac{25-ax}{b}$를 세우고 $25-a^2=b^2$을 이용해 $f(-5)f(5)$를 약분한다.",
    "decisiveStep": "미지수 $a, b$가 $a^2+b^2=25$ 관계로 완전히 약분되어 $25$만 남음을 보인다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접선 함수값 곱 불변량"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TANGENT_FN_PRODUCT",
      "templateKey": "TPL_F_NEG_R_POS_R_PROD",
      "why": "원 접선 f(-r)f(r) 불변값"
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
            "quote": "원 $x^2+y^2=25$"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "접선의 방정식은",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=f(x)=mx+n$"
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
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 절댓값 부등식",
    "tags": [
      "서답형",
      "절댓값",
      "부등식"
    ],
    "content": "부등식 $|2x+1|+|x-2|\\le 5$를 푸시오. [4점]",
    "choices": [],
    "answer": "$-\\dfrac{4}{3}\\le x\\le 2$",
    "solution": "(i) $x<-\\dfrac{1}{2}$일 때: $-(2x+1)-(x-2)\\le 5 \\implies -3x+1\\le 5 \\implies x\\ge -\\dfrac{4}{3}$이므로 $-\\dfrac{4}{3}\\le x<-\\dfrac{1}{2}$이다.\n(ii) $-\\dfrac{1}{2}\\le x<2$일 때: $(2x+1)-(x-2)\\le 5 \\implies x+3\\le 5 \\implies x\\le 2$이므로 $-\\dfrac{1}{2}\\le x<2$이다.\n(iii) $x\\ge 2$일 때: $(2x+1)+(x-2)\\le 5 \\implies 3x-1\\le 5 \\implies x\\le 2$이므로 $x=2$이다.\n(i)~(iii)을 합치면 구하는 해는 $-\\dfrac{4}{3}\\le x\\le 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계수가 다른 두 절댓값 항의 합 부등식을 구간별로 푸는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 구간 분류 및 일차부등식 풀이만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭형 절댓값 합 부등식에서 계수가 다른 비대칭 절댓값 부등식 $|2x+1|+|x-2|\\le 5$로 발전시켰다.",
    "level": "하",
    "primaryMethod": "절댓값 안이 $0$이 되는 $x=-\\dfrac{1}{2}, 2$를 기준으로 세 구간으로 나누어 합집합을 구한다.",
    "decisiveStep": "$x\\ge 2$ 구간에서 $x\\le 2$가 나와 경계점 $x=2$만 포함됨을 정확히 합친다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "일차부등식",
      "l3": "절댓값을 포함한 부등식",
      "l4": "비대칭 절댓값 두 개 부등식 서답형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ASYM_TWO_ABS_INEQ",
      "templateKey": "TPL_THREE_CASE_ABS_SOLVE",
      "why": "비대칭 절댓값 두 개 부등식 서답형"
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
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|2x+1|+|x-2|\\le 5$"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식",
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "도형의 방정식 > 원의 방정식",
    "tags": [
      "서답형",
      "원의 방정식",
      "반례",
      "축에 접하는 원"
    ],
    "content": "다음 두 문장이 각각 옳지 않은 이유를 서술하시오.<br>ㄱ. 방정식 $x^2+y^2-2ax+4y+5=0$은 모든 실수 $a$에 대하여 원을 나타낸다. [3점]<br>ㄴ. $a\\ne 0, b\\ne 0$일 때, 두 원 $(x-a)^2+(y-b)^2=a^2$과 $(x-a)^2+(y-b)^2=b^2$은 항상 서로 다른 원이다. [3점]",
    "choices": [],
    "answer": "ㄱ: $-1\\le a\\le 1$일 때 원이 아니다. / ㄴ: $a=b$ 또는 $a=-b$일 때 두 원은 일치한다.",
    "solution": "ㄱ. 주어진 방정식을 표준형으로 고치면 $(x-a)^2+(y+2)^2=a^2-1$이다.\n원이 되기 위해서는 $a^2-1>0$이어야 하므로 $-1\\le a\\le 1$인 실수 $a$에 대해서는 원을 나타내지 않는다.\nㄴ. 두 원은 중심이 $(a, b)$로 같고 반지름의 길이가 각각 $|a|$, $|b|$이다.\n$a=b$ 또는 $a=-b$이면 $|a|=|b|$가 되어 두 원의 중심과 반지름이 모두 같으므로 일치하는 원이 된다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 존재 조건과 두 원의 일치 조건에 대한 거짓 명제 반례 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 우변 부호 조건과 반지름 같을 조건 서술만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $a$가 포함된 일반형 원의 존재 범위와 두 축에 접하는 원들의 일치 조건을 반례로 서술하도록 재설계했다.",
    "level": "중",
    "primaryMethod": "ㄱ은 표준형 우변 $a^2-1>0$ 위반 범위 $-1\\le a\\le 1$을, ㄴ은 $|a|=|b|$인 $a=\\pm b$ 반례를 제시한다.",
    "decisiveStep": "ㄴ에서 $a=-b$일 때도 $|a|=|b|$로 두 원이 일치함을 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식의 성질",
      "l4": "거짓 명제 반례 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_FALSE_COUNTEREX",
      "templateKey": "TPL_RADIUS_EXIST_AND_EQUAL",
      "why": "원의 방정식 거짓 명제 반례"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원을 나타낸다."
          }
        ],
        "method": [
          {
            "term": "표준형",
            "src": "solution",
            "quote": "표준형으로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $a$"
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
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "도형의 방정식 > 원과 자취의 방정식",
    "tags": [
      "서답형",
      "원의 방정식",
      "자취",
      "내분점"
    ],
    "content": "점 $A(-1, 5)$와 원 $x^2+y^2-4x+2y-4=0$ 위의 점 $P$에 대하여 선분 $AP$를 $2:1$로 내분하는 점 $Q$가 나타내는 도형의 방정식이 $(x-a)^2+(y-b)^2=r^2$ ($r>0$)일 때, $a+b+r$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$4$",
    "solution": "원 $x^2+y^2-4x+2y-4=0$을 표준형으로 변형하면 $(x-2)^2+(y+1)^2=9$이다.\n원 위의 점을 $P(x_1, y_1)$, 점 $Q$의 좌표를 $(x, y)$라 하면\n$x=\\dfrac{2x_1-1}{3}$, $y=\\dfrac{2y_1+5}{3}$이므로 $x_1=\\dfrac{3x+1}{2}$, $y_1=\\dfrac{3y-5}{2}$이다.\n이를 $(x_1-2)^2+(y_1+1)^2=9$에 대입하면\n$\\left(\\dfrac{3x-3}{2}\\right)^2+\\left(\\dfrac{3y-3}{2}\\right)^2=9 \\implies \\dfrac{9}{4}(x-1)^2+\\dfrac{9}{4}(y-1)^2=9$\n양변에 $\\dfrac{4}{9}$를 곱하면 $(x-1)^2+(y-1)^2=4$이다.\n따라서 $a=1, b=1, r=2$이므로 $a+b+r=1+1+2=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위의 동점과 정점의 내분점이 그리는 자취의 방정식을 구하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 소거를 통한 자취 방정식 유도만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분점 자취를 $2:1$ 내분점 자취로 바꾸고 원의 중심도 $(2, -1)$로 이동시켜 자취의 중심과 반지름을 구하도록 심화했다.",
    "level": "상",
    "primaryMethod": "내분점 관계식으로 $(x_1, y_1)$을 $(x, y)$로 표현한 뒤 원 $(x_1-2)^2+(y_1+1)^2=9$에 대입한다.",
    "decisiveStep": "$\\dfrac{9}{4}(x-1)^2+\\dfrac{9}{4}(y-1)^2=9$의 양변에 $\\dfrac{4}{9}$를 곱해 반지름 $r=2$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "자취의 방정식",
      "l4": "원 위 점 내분점 자취 서답형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LOCUS_INT_DIV",
      "templateKey": "TPL_2_TO_1_INT_LOCUS",
      "why": "원 위 점 2:1 내분점 자취"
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
            "quote": "원 $x^2+y^2-4x+2y-4=0$"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "내분하는 점",
            "evidenceType": "DIRECT"
          },
          {
            "term": "표준형",
            "src": "solution",
            "quote": "표준형으로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "점 $A(-1, 5)$"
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
    "points": 5.0,
    "questionType": "서답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "도형의 방정식 > 삼각형의 내접원",
    "tags": [
      "서답형",
      "원의 방정식",
      "내접원",
      "직각삼각형"
    ],
    "content": "세 직선 $x=5$, $y=-2$, $4x+3y-2=0$으로 둘러싸인 삼각형의 내접원의 방정식을 $x^2+y^2+Ax+By+C=0$이라 할 때, $A+B+C$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$22$",
    "solution": "세 직선의 교점은 $(5, -2)$, $(5, -6)$, $(2, -2)$이다.\n세 변의 길이는 각각 $4, 3, \\sqrt{3^2+4^2}=5$이므로 직각삼각형이다.\n내접원의 반지름의 길이를 $r$이라 하면 넓이 관계에 의해 $\\dfrac{1}{2}(3+4+5)r=\\dfrac{1}{2}\\times 3\\times 4$이므로 $r=1$이다.\n내접원이 직선 $x=5$와 $y=-2$에 접하고 삼각형 내부($x<5, y<-2$)에 중심이 있으므로 중심의 좌표는 $(5-1, -2-1)=(4, -3)$이다.\n따라서 내접원의 방정식은 $(x-4)^2+(y+3)^2=1$, 즉 $x^2+y^2-8x+6y+24=0$이다.\n그러므로 $A=-8, B=6, C=24$이고 $A+B+C=-8+6+24=22$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 직선으로 둘러싸인 직각삼각형의 내접원 방정식을 구하는 순수 수식 서답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점 및 변의 길이 도출, 내접원 반지름과 중심 계산만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면 영역($x<5, y<-2$)의 직각삼각형으로 위치를 이동시켜 내접원의 중심 $(5-r, -2-r)$ 부호를 정확히 잡도록 심화했다.",
    "level": "최상",
    "primaryMethod": "세 교점 $(5,-2), (5,-6), (2,-2)$의 직각삼각형에서 반지름 $r=1$과 중심 $(4, -3)$을 구해 전개한다.",
    "decisiveStep": "삼각형 내부가 $x<5, y<-2$ 영역이므로 중심이 $(5-r, -2-r)$임을 정확히 판정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "삼각형의 내접원",
      "l4": "직각삼각형 내접원 일반형 계수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INCIRCLE_RIGHT_TRI",
      "templateKey": "TPL_Q4_RIGHT_TRI_INCIRCLE",
      "why": "세 직선 직각삼각형 내접원 일반형"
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
            "term": "원",
            "src": "stem",
            "quote": "내접원의 방정식을"
          }
        ],
        "method": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "직각삼각형이다",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "세 직선 $x=5$, $y=-2$, $4x+3y-2=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": ""
  }
];
