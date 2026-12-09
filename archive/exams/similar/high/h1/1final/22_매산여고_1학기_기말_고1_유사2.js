window.examTitle = "22_매산여고_1학기_기말_고1_유사2";
window.examDisplayTitle = "2022학년도 매산여고 1학년 1학기 기말고사 유사2";
window.examMeta = {
  "stem": "22_매산여고_1학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1final/22_매산여고_1학기_기말_고1_기출.js",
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
    "category": "이차부등식",
    "tags": [
      "객관식",
      "이차부등식",
      "판별식",
      "정수"
    ],
    "content": "부등식 $(k+1)x^2-2(k+1)x+4>0$이 모든 실수 $x$에 대하여 성립하도록 하는 정수 $k$의 개수는? [3.7점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "(i) $k=-1$일 때: $4>0$이므로 모든 실수 $x$에 대하여 성립한다.\n(ii) $k\\ne -1$일 때: 이차부등식이 항상 성립하려면 $k+1>0$이고 판별식 $\\dfrac{D}{4}=(k+1)^2-4(k+1)<0$이어야 한다.\n$(k+1)(k-3)<0$에서 $-1<k<3$이다.\n(i), (ii)에 의하여 $-1\\le k<3$이므로 정수 $k$는 $-1, 0, 1, 2$로 모두 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최고차항 계수에 k+1이 포함된 부등식의 항등 성립 정수 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k=-1 경계 분리 및 판별식 D<0 부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $1$로 고정된 원본과 달리 최고차항 계수에 $k+1$을 배치해 $k=-1$ 경계를 직접 판별하게 했다.",
    "level": "중",
    "primaryMethod": "$k=-1$일 때 $4>0$이 성립함을 먼저 확인하고 $k>-1$일 때 판별식 $D<0$을 푼다.",
    "decisiveStep": "부등식이므로 이차항 계수가 $0$이 되는 $k=-1$을 포함시킨다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "항상 성립하는 이차부등식",
      "l4": "최고차항 계수 0 포함 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_INEQ_ALWAYS",
      "templateKey": "TPL_LEADING_ZERO_INT_COUNT",
      "why": "high1.json H1-RPM-048: k=-1 경계 포함 정수 개수"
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
            "quote": "정수 $k$의 개수"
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
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $x$"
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
    "points": 3.7,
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "실수"
    ],
    "content": "두 직선 $ax+3y-3=0$, $2x+(a+1)y+2=0$이 서로 수직일 때의 상수 $a$의 값을 $p$, 서로 평행할 때의 상수 $a$의 값을 $q$라 할 때, $p+q$의 값은? [3.7점]",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$1$",
      "$\\dfrac{6}{5}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{8}{5}$"
    ],
    "answer": "④",
    "solution": "(i) 두 직선이 수직일 때: $2a+3(a+1)=0$에서 $5a=-3$, 즉 $p=-\\dfrac{3}{5}$이다.\n(ii) 두 직선이 평행할 때: $\\dfrac{a}{2}=\\dfrac{3}{a+1}\\ne\\dfrac{-3}{2}$이다.\n$a(a+1)=6$에서 $(a+3)(a-2)=0$이므로 $a=-3$ 또는 $a=2$이다.\n$a=-3$일 때는 $\\dfrac{-3}{2}=\\dfrac{3}{-2}=\\dfrac{-3}{2}$로 일치하고, $a=2$일 때는 $\\dfrac{2}{2}=1\\ne -\\dfrac{3}{2}$로 평행하므로 $q=2$이다.\n따라서 $p+q=-\\dfrac{3}{5}+2=\\dfrac{7}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 두 직선의 수직 조건과 평행 조건의 매개변수 값을 각각 구해 더하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수직 조건 aa'+bb'=0과 평행 비례식(일치 제외)만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항을 조정하여 평행 비례식 두 해 중 하나가 일치가 되어 탈락하도록 일치 제외 검증을 추가했다.",
    "level": "중",
    "primaryMethod": "수직 조건으로 $p$를 구하고 평행 비례식 두 해 중 일치하는 경우를 제외한 $q$를 구해 합산한다.",
    "decisiveStep": "일치하는 해를 반드시 제외해 유일한 평행 조건 $q$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 평행과 수직",
      "l4": "일치 제외 평행·수직 매개변수 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_PARALLEL_PERP",
      "templateKey": "TPL_PERP_AND_PARALLEL_COINCIDE_EXCLUDE",
      "why": "high1.json H1-RPM-061: 일치 제외 검증 추가"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$의 값"
          }
        ],
        "method": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선",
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
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "직선",
      "거리"
    ],
    "content": "원 $(x-1)^2+(y+2)^2=10$과 직선 $y=\\dfrac{x+k}{3}$이 만나지 않도록 하는 양의 정수 $k$의 최솟값은? [3.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "원 $(x-1)^2+(y+2)^2=10$의 중심은 $(1, -2)$이고 반지름의 길이는 $\\sqrt{10}$이다.\n직선 $y=\\dfrac{x+k}{3}$, 즉 $x-3y+k=0$과 중심 $(1, -2)$ 사이의 거리가 $\\sqrt{10}$보다 커야 만나지 않는다.\n$\\dfrac{|1-3(-2)+k|}{\\sqrt{1^2+(-3)^2}}>\\sqrt{10}$, 즉 $|k+7|>10$이다.\n따라서 $k+7>10$ 또는 $k+7<-10$이므로 $k>3$ 또는 $k<-17$이다.\n양수인 정수 $k$의 최솟값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선이 만나지 않는 조건에서 양의 정수 k의 최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점-직선 거리 부등식 d>r 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 점에서 만날 조건($d<r$)을 만나지 않을 조건($d>r$)으로 반전시키고 양의 정수 최솟값을 묻도록 변형했다.",
    "level": "하",
    "primaryMethod": "원 중심과 직선 사이의 거리가 반지름 $\\sqrt{10}$보다 크다는 부등식을 푼다.",
    "decisiveStep": "만나지 않을 조건 $d>r$에서 양의 정수 해의 최솟값을 찾는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 위치 관계",
      "l4": "원과 직선이 만나지 않는 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_DISJOINT",
      "templateKey": "TPL_CIRCLE_LINE_NO_INTERSECT_MIN_INT",
      "why": "high1.json H1-RPM-066: 만나지 않을 조건 양의 정수 최솟값"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값"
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
            "quote": "원 $(x-1)^2+(y+2)^2=10$"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "고차방정식",
    "tags": [
      "객관식",
      "허근",
      "켤레복소수",
      "자연수"
    ],
    "content": "삼차방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [3.9점]\n<div class='q-box'><div><b>보기</b></div><div>ㄱ. $\\omega^3+\\overline{\\omega}^3=-2$</div><div>ㄴ. $\\omega+\\dfrac{1}{\\omega}=1$</div><div>ㄷ. $\\omega^2=\\overline{\\omega}$</div><div>ㄹ. $(-\\omega+1)^n=\\left(\\dfrac{1}{\\omega+\\overline{\\omega}}\\right)^n$을 만족시키는 $120$ 이하의 자연수 $n$의 개수는 $20$이다.</div></div>",
    "choices": [
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$이므로 $\\omega^3=-1$, $\\omega^2-\\omega+1=0$이며 $\\omega+\\overline{\\omega}=1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\omega^3=-1$, $\\overline{\\omega}^3=-1$이므로 $\\omega^3+\\overline{\\omega}^3=-2$이다. (참)\nㄴ. $\\omega^2-\\omega+1=0$의 양변을 $\\omega$로 나누면 $\\omega+\\dfrac{1}{\\omega}=1$이다. (참)\nㄷ. $\\omega^2=\\omega-1=-\\overline{\\omega}$이므로 $\\omega^2\\ne\\overline{\\omega}$이다. (거짓)\nㄹ. $-\\omega+1=-\\omega^2$이고 $\\omega+\\overline{\\omega}=1$이므로 $(-\\omega^2)^n=1$이다.\n$z=-\\omega^2$라 두면 $z^3=-\\omega^6=-1$, $z^6=1$이다.\n$\\omega$가 허근이므로 $z=1-\\omega$와 $z^2=\\omega^4=-\\omega$는 실수가 아니며 $1$이 아니다.\n또 $z^3=-1$이고 $z^4=-z$, $z^5=-z^2$도 $1$이 아니다.\n따라서 지수를 $6$으로 나눈 나머지가 $0$일 때만 $z^n=1$이다.\n$120$ 이하의 $6$의 배수는 $20$개이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 x^3+1=0의 허근과 켤레복소수 성질을 판별하는 보기 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허근 성질과 주기성 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허근의 부호 관계와 거듭제곱의 정확한 주기를 결합해 보기 네 개를 판별한다.",
    "level": "중상",
    "primaryMethod": "허근과 켤레복소수의 관계 및 복소수 거듭제곱의 여섯 나머지를 직접 확인한다.",
    "decisiveStep": "z⁶=1뿐 아니라 z,z²,z³,z⁴,z⁵가 모두 1이 아님을 확인하여 정확한 주기6을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차방정식의 허근의 성질",
      "l4": "x^3=-1 허근과 켤레복소수 보기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
      "why": "H1-RPM-304 DIRECT_ACTIVE와 실제 풀이의 결정 단계 일치"
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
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
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "켤레복소수",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3+1=0$"
          }
        ],
        "condition": []
      }
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-304",
    "rpmPrimaryPath": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "subUnit": "복소수의 계산",
    "legacyLevelCompatibility": "NORMAL"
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "일차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "자연수"
    ],
    "content": "어느 동아리 회원들이 긴 의자에 앉을 때, 한 의자에 $4$명씩 앉으면 $7$명이 남고, $5$명씩 앉으면 의자가 $2$개 남는다. 이 동아리 회원이 $75$명을 넘지 않을 때, 동아리 회원 수는? [3.9점]",
    "choices": [
      "$75$",
      "$79$",
      "$83$",
      "$87$",
      "$91$"
    ],
    "answer": "①",
    "solution": "긴 의자의 개수를 $x$개라 하면 전체 회원 수는 $4x+7$명이다.\n한 의자에 $5$명씩 앉으면 빈 의자가 $2$개 남으므로 마지막으로 앉은 의자에는 $1$명 이상 $5$명 이하가 앉는다.\n$5(x-3)+1\\le 4x+7\\le 5(x-3)+5$, 즉 $5x-14\\le 4x+7\\le 5x-10$이다.\n이를 풀면 $17\\le x\\le 21$이다.\n한편 회원 수가 $75$명을 넘지 않으므로 $4x+7\\le 75$에서 $4x\\le 68$, $x\\le 17$이다.\n따라서 $x=17$이고 회원 수는 $4\\cdot 17+7=75$명이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "긴 의자 배정 연립부등식과 회원 수 상한/하한 조건을 결합해 회원 수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 해 범위 도출만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "의자당 인원을 $4$명·$5$명으로 두고 상한 $75$명 조건을 결합해 유일한 의자 개수를 결정하게 했다.",
    "level": "중",
    "primaryMethod": "회원 수 $4x+7$에 대해 $5(x-3)+1\\le 4x+7\\le 5(x-3)+5$와 회원 수 범위 조건을 연립한다.",
    "decisiveStep": "빈 의자 $2$개와 마지막 의자 $1$개를 제외한 $x-3$개 기준으로 부등식을 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식의 활용",
      "l4": "긴 의자 배정 유일해 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINEAR_INEQ_WORD",
      "templateKey": "TPL_BENCH_UNIQUE_MEMBERS",
      "why": "high1.json H1-RPM-044: 긴 의자 배정 회원 수"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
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
            "term": "연립부등식",
            "src": "solution",
            "quote": "5(x-3)+1\\le 4x+7\\le 5(x-3)+5",
            "evidenceType": "IMPLICIT"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "4x+7\\le 75",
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.9,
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "이등분선",
      "거리"
    ],
    "content": "두 직선 $5x+12y-7=0$, $12x-5y+9=0$이 이루는 각을 이등분하는 직선 중에서 기울기가 음수인 직선의 방정식은? [3.9점]",
    "choices": [
      "$7x-17y+16=0$",
      "$17x+7y+2=0$",
      "$7x+17y-16=0$",
      "$17x-7y-2=0$",
      "$17x+7y-2=0$"
    ],
    "answer": "②",
    "solution": "두 직선으로부터 같은 거리에 있는 점 $(x, y)$는\n$\\dfrac{|5x+12y-7|}{\\sqrt{5^2+12^2}}=\\dfrac{|12x-5y+9|}{\\sqrt{12^2+(-5)^2}}$, 즉 $|5x+12y-7|=|12x-5y+9|$를 만족시킨다.\n(i) $5x+12y-7=12x-5y+9$일 때: $7x-17y+16=0$ (기울기 $\\dfrac{7}{17}>0$)\n(ii) $5x+12y-7=-(12x-5y+9)$일 때: $17x+7y+2=0$ (기울기 $-\\dfrac{17}{7}<0$)\n따라서 기울기가 음수인 직선의 방정식은 $17x+7y+2=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "5:12:13 직각비 계수를 갖는 두 직선의 각의 이등분선 중 기울기가 음수인 직선을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점-직선 거리 등식 두 경우 분류만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수를 $5, 12$ 피타고라스 수로 바꾸고 기울기가 양수가 아닌 음수인 각의 이등분선을 고르도록 변형했다.",
    "level": "중",
    "primaryMethod": "두 직선까지 거리가 같다는 식 $|5x+12y-7|=|12x-5y+9|$에서 기울기가 음수인 직선을 택한다.",
    "decisiveStep": "두 이등분선 중 기울기 $-\\dfrac{17}{7}<0$인 식을 선택한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "각의 이등분선의 방정식",
      "l4": "기울기 부호가 지정된 각의 이등분선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ANGLE_BISECTOR_LINES",
      "templateKey": "TPL_NEG_SLOPE_BISECTOR_5_12",
      "why": "high1.json H1-RPM-062: 5:12 계수 음의 기울기 이등분선"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 음수"
          }
        ],
        "method": [
          {
            "term": "이등분선",
            "src": "stem",
            "quote": "각을 이등분하는",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "두 직선"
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
    "points": 4.1,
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
    "category": "이차부등식",
    "tags": [
      "객관식",
      "연립부등식",
      "이차부등식",
      "정수"
    ],
    "content": "연립부등식 $\\begin{cases}x^2-6x+8>0\\\\x^2-2ax+2a-1\\le 0\\end{cases}$을 만족시키는 정수 $x$가 $5$개일 때, 실수 $a$의 값의 범위는? (단, $a\\ge1$이다.) [4.1점]",
    "choices": [
      "$7\\le a<8$",
      "$\\dfrac{7}{2}\\le a<4$",
      "$\\dfrac{9}{2}\\le a<5$",
      "$4\\le a<\\dfrac{9}{2}$",
      "$5\\le a<\\dfrac{11}{2}$"
    ],
    "answer": "③",
    "solution": "첫 번째 부등식 $x^2-6x+8>0$은 $(x-2)(x-4)>0$이므로 $x<2$ 또는 $x>4$이다.\n두 번째 부등식 $x^2-2ax+2a-1\\le 0$은 $(x-1)(x-(2a-1))\\le 0$이다.\n$2a-1\\ge 1$ ($a\\ge 1$)일 때: $1\\le x\\le 2a-1$과 $x<2$ 또는 $x>4$의 공통 부분은 $1\\le x<2$ (정수 $1$) 및 $4<x\\le 2a-1$이다.\n정수 해가 $5$개가 되려면 $4<x\\le 2a-1$에 정수 $5, 6, 7, 8$의 $4$개가 포함되어야 하므로 $8\\le 2a-1<9$, 즉 $\\dfrac{9}{2}\\le a<5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 a가 포함된 연립이차부등식의 정수 해 개수로 실수 a 범위를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차부등식 인수분해 및 정수 경계 판별만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째 부등식의 해 $x<2$ 또는 $x>4$로 구간 분리를 유도해 양쪽 구간에서 정수가 합쳐 $5$개가 되는 $a$ 범위를 구하게 했다.",
    "level": "중상",
    "primaryMethod": "두 부등식을 인수분해하여 $1\\le x<2$의 정수 $1$ 외에 $x>4$ 쪽에 나머지 정수가 들어가도록 경계를 잡는다.",
    "decisiveStep": "왼쪽 구간 $1\\le x<2$에 정수 $1$이 이미 $1$개 포함됨을 놓치지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "양쪽 구간 합산 정수 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SYSTEM_QUAD_INEQ",
      "templateKey": "TPL_OUTER_QUAD_AND_PARAM_INT_COUNT",
      "why": "high1.json H1-RPM-050: 양쪽 구간 합산 정수 4개"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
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
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값의 범위"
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
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$가 $5$개"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "conceptClusterKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "사각형",
      "내분",
      "넓이"
    ],
    "content": "네 점 $A(2, 0)$, $B(8, 0)$, $C(5, 6)$, $D(0, 4)$를 꼭짓점으로 하는 사각형 $ABCD$에서 선분 $CB$를 $1:2$로 내분하는 점을 지나는 직선 $l$이 사각형 $ABCD$의 넓이를 이등분한다. 직선 $l$이 선분 $AD$와 만나는 점의 좌표를 $(a, b)$라 할 때, $a+b$의 값은? [4.1점]",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{7}{3}$",
      "$\\dfrac{5}{2}$"
    ],
    "answer": "⑤",
    "solution": "사각형 $ABCD$를 대각선 $BD$로 나누자.\n$[ABD]=\\dfrac12\\cdot6\\cdot4=12$이다.\n$BD=\\sqrt{8^2+4^2}=4\\sqrt5$이고 직선 $BD$는 $x+2y-8=0$이다.\n$C(5,6)$에서 이 직선까지의 거리는 $\\dfrac{|5+12-8|}{\\sqrt5}=\\dfrac9{\\sqrt5}$이다.\n따라서 $[BCD]=\\dfrac12\\cdot4\\sqrt5\\cdot\\dfrac9{\\sqrt5}=18$이고 전체 넓이는 $30$이다.\n$CB$를 $1:2$로 내분하는 점은 $P=\\left(\\dfrac{8+2\\cdot5}3,\\dfrac{0+2\\cdot6}3\\right)=(6,4)$이다.\n$Q=(a,b)$는 $AD$ 위에 있으므로 $2a+b=4$이다.\n사각형 $ABPQ$를 $\\triangle ABQ$와 $\\triangle QBP$로 나누면 $[ABQ]=\\dfrac12\\cdot6\\cdot b=3b$이다.\n$BP=2\\sqrt5$이고 직선 $BP$는 $2x+y-16=0$이다.\n$Q$에서 이 직선까지의 거리는 $\\dfrac{|2a+b-16|}{\\sqrt5}=\\dfrac{12}{\\sqrt5}$이다.\n따라서 $[QBP]=\\dfrac12\\cdot2\\sqrt5\\cdot\\dfrac{12}{\\sqrt5}=12$이다.\n넓이를 이등분하므로 $3b+12=15$에서 $b=1$이다.\n$2a+b=4$에서 $a=\\dfrac32$이므로 $a+b=\\dfrac52$이다.\n이 점은 선분 $AD$ 위에 있으므로 조건을 만족하며 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사각형 한 변 내분점을 지나 넓이를 이등분하는 직선과 대변의 교점 좌표를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_매산여고_1학기_기말_고1_유사2/q8-solution.plan.json",
      "reason": "사각형 ABCD를 P와 Q를 잇는 선분으로 이등분한다. P는 CB의 내분점 (6,4), Q는 AD 위의 점 (3/2,1)이다."
    },
    "solutionImage": "assets/images/22_매산여고_1학기_기말_고1_유사2/q8-solution.svg",
    "solutionImageAlt": "사각형 ABCD를 P와 Q를 잇는 선분으로 이등분한다. P는 CB의 내분점 (6,4), Q는 AD 위의 점 (3/2,1)이다.",
    "solutionImageCaption": "선분 PQ의 양쪽 넓이가 모두 15인 사각형",
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사각형 전체 넓이가 $30$이고 내분점 $P(6, 4)$가 정수가 되도록 좌표를 재설계해 넓이 이등분 교점 $(a, b)$를 구하게 했다.",
    "level": "중상",
    "primaryMethod": "사각형 $ABCD$의 넓이 $30$과 내분점 $P(6, 4)$를 구한 뒤 사각형 $ABPQ$의 넓이가 $15$가 되는 $AD$ 위 점을 구한다.",
    "decisiveStep": "점 $Q(a, b)$가 선분 $AD: 2x+y=4$ 위에 있음을 이용해 $b=4-2a$로 변수를 줄인다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "도형의 넓이와 내분점",
      "l4": "사각형 넓이 이등분 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_QUAD_AREA_BISECT",
      "templateKey": "TPL_QUAD_INT_DIV_BISECT_LINE",
      "why": "high1.json H1-RPM-054: 사각형 넓이 30 이등분 직선"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE",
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
            "quote": "넓이를 이등분"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$1:2$로 내분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "사각형",
            "src": "stem",
            "quote": "사각형 $ABCD$"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "conceptClusterKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "삼각형",
      "넓이",
      "내분",
      "외분"
    ],
    "content": "두 점 $A(-1, 2)$, $B(5, 5)$와 직선 $AB$ 위의 점 $P$에 대하여 삼각형 $OBP$의 넓이가 삼각형 $OAP$의 넓이의 $2$배가 되도록 하는 두 점 $P$를 각각 $P_1, P_2$라 할 때, 선분 $P_1P_2$의 길이는? (단, $O$는 원점이다.) [4.1점]",
    "choices": [
      "$\\sqrt{5}$",
      "$2\\sqrt{5}$",
      "$3\\sqrt{5}$",
      "$4\\sqrt{5}$",
      "$5\\sqrt{5}$"
    ],
    "answer": "④",
    "solution": "두 삼각형 $OBP$와 $OAP$는 직선 $AB$를 밑변으로 할 때 높이가 같으므로 넓이의 비가 $2:1$이려면 $\\overline{BP}:\\overline{AP}=2:1$, 즉 $\\overline{AP}:\\overline{BP}=1:2$이어야 한다.\n따라서 점 $P_1$은 선분 $AB$를 $1:2$로 내분하는 점, 점 $P_2$는 선분 $AB$를 $1:2$로 외분하는 점이다.\n$\\overline{AB}=\\sqrt{(5-(-1))^2+(5-2)^2}=\\sqrt{36+9}=3\\sqrt{5}$이다.\n직선 $AB$ 위의 위치 관계에서 $\\overline{AP_1}=\\dfrac{1}{3}\\overline{AB}=\\sqrt{5}$이고, $A$는 $P_2B$의 중점이므로 $\\overline{P_2A}=\\overline{AB}=3\\sqrt{5}$이다.\n그러므로 $\\overline{P_1P_2}=\\overline{P_2A}+\\overline{AP_1}=3\\sqrt{5}+\\sqrt{5}=4\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "높이가 같은 두 삼각형의 넓이 비 2:1로 내분점과 외분점 사이 거리를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "1:2 내분점·외분점 위치 비와 선분 AB 길이 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비를 $3$배에서 $2$배($1:2$ 내분·외분)로 바꾸어 $\\overline{P_1P_2}=\\frac{4}{3}\\overline{AB}$ 관계를 활용하게 했다.",
    "level": "중",
    "primaryMethod": "높이가 같은 두 삼각형의 넓이 비에서 $\\overline{AP}:\\overline{BP}=1:2$인 내분점 $P_1$과 외분점 $P_2$ 사이 거리를 구한다.",
    "decisiveStep": "$1:2$ 내분점과 외분점 사이 거리가 $\\left(1+\\dfrac{1}{3}\\right)\\overline{AB}=\\dfrac{4}{3}\\overline{AB}$임을 이용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "삼각형 넓이 비와 내·외분점 거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIANGLE_RATIO_POINTS",
      "templateKey": "TPL_1_2_INT_EXT_DIV_DISTANCE",
      "why": "high1.json H1-RPM-054: 2배 넓이 비 내분·외분점 거리"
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
            "term": "거리",
            "src": "stem",
            "quote": "선분 $P_1P_2$의 길이",
            "evidenceType": "IMPLICIT"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "solution",
            "quote": "내분하는 점",
            "evidenceType": "DIRECT"
          },
          {
            "term": "외분",
            "src": "solution",
            "quote": "외분하는 점",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "고차방정식",
    "tags": [
      "객관식",
      "사차방정식",
      "실근",
      "정수"
    ],
    "content": "$x$에 대한 사차방정식 $x^4-(3a-1)x^2+2a^2-3a-2=0$의 서로 다른 실근의 개수를 $f(a)$라 할 때, $1\\le f(a)\\le 3$을 만족시키는 정수 $a$의 개수는? [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "주어진 사차방정식을 $x^2$에 대하여 인수분해하면\n$\\{x^2-(2a+1)\\}\\{x^2-(a-2)\\}=0$이므로 $x^2=2a+1$ 또는 $x^2=a-2$이다.\n정수 $a$에 대하여 두 값 $2a+1, a-2$의 부호에 따라 실근의 개수 $f(a)$를 구하면 다음과 같다.\n(i) $a\\le -1$일 때: $2a+1<0$이고 $a-2<0$이므로 $f(a)=0$이다.\n(ii) $a=0$일 때: $x^2=1$ 또는 $x^2=-2$이므로 $f(0)=2$이다.\n(iii) $a=1$일 때: $x^2=3$ 또는 $x^2=-1$이므로 $f(1)=2$이다.\n(iv) $a=2$일 때: $x^2=5$ 또는 $x^2=0$이므로 $f(2)=3$이다.\n(v) $a\\ge 3$일 때: $2a+1>a-2>0$이므로 서로 다른 $4$개의 실근을 가져 $f(a)=4$이다.\n따라서 $1\\le f(a)\\le 3$을 만족시키는 정수 $a$는 $0, 1, 2$로 모두 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식의 서로 다른 실근 개수가 1~3개가 되는 정수 매개변수 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식 인수분해 후 두 근의 부호·일치 여부 분류만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 인수분해 구조를 바꾸어 $f(a)=2$인 두 정수($a=0, 1$)와 $f(a)=3$인 정수($a=2$)를 정확히 분류하도록 심화했다.",
    "level": "상",
    "primaryMethod": "$x^2$에 대한 인수분해로 얻은 $x^2=2a+1, x^2=a-2$의 부호와 $0$ 여부를 정수 $a$ 구간별로 분류한다.",
    "decisiveStep": "$a\\ge 3$이면 두 양수가 서로 달라 $f(a)=4$가 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "복이차방정식",
      "l4": "사차방정식의 실근의 개수 분류"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BIQUADRATIC_ROOT_COUNT",
      "templateKey": "TPL_BIQUAD_PARAM_1_TO_3_ROOTS",
      "why": "high1.json H1-RPM-037: 복이차식 실근 1~3개 정수 개수"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_EXACT_INT_COUNT"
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
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근의 개수"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_FUNCTION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_FUNCTION",
    "category": "이차함수",
    "tags": [
      "객관식",
      "이차함수",
      "절댓값",
      "직선",
      "정수"
    ],
    "content": "함수 $f(x)=x^2-5|x|+4$의 그래프와 직선 $y=x+k$가 서로 다른 네 점에서 만나도록 하는 모든 정수 $k$의 개수는? [4.6점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "(i) $x\\ge 0$일 때: $x^2-5x+4=x+k$, 즉 $x^2-6x+4-k=0$이 서로 다른 두 양의 실근(또는 $x=0$ 포함)을 가지려면 판별식 $\\dfrac{D_1}{4}=9-(4-k)=k+5>0$이고 두 근의 합 $6>0$, 곱 $4-k\\ge 0$이어야 한다. 즉 $-5<k\\le 4$ (단, $k=4$면 $x=0, 6$)이다.\n(ii) $x<0$일 때: $x^2+5x+4=x+k$, 즉 $x^2+4x+4-k=0$이 서로 다른 두 음의 실근을 가지려면 판별식 $\\dfrac{D_2}{4}=4-(4-k)=k>0$이고 두 근의 합 $-4<0$, 곱 $4-k>0$이어야 한다. 즉 $0<k<4$이다.\n(iii) $k=4$일 때 교점은 $x=-4, 0, 6$의 $3$개이고, $0<k<4$일 때는 음근 $2$개와 양근 $2$개로 총 $4$개의 교점을 가진다.\n따라서 만족시키는 정수 $k$는 $1, 2, 3$으로 모두 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x의 절댓값이 포함된 이차함수와 직선이 서로 다른 네 점에서 만날 정수 절편 개수를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x>=0과 x<0의 두 이차방정식 양근·음근 조건 판별만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 $y$절편을 $4$로 바꾸어 $x<0$과 $x\\ge 0$에서 각각 $2$개의 실근이 나오는 $0<k<4$ 범위를 근과 계수·판별식으로 도출하게 했다.",
    "level": "상",
    "primaryMethod": "$x\\ge 0$에서 양근 2개, $x<0$에서 음근 2개를 가질 판별식과 근의 부호 조건을 연립한다.",
    "decisiveStep": "$k=4$일 때 $x=0$에서 두 식이 겹쳐 교점이 $3$개가 되므로 $k<4$임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차함수의 그래프와 직선",
      "l4": "절댓값 포함 이차함수와 직선의 4교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_PARABOLA_LINE",
      "templateKey": "TPL_FOUR_INTERSECTIONS_INT_K",
      "why": "high1.json H1-RPM-033: |x| 이차함수와 직선 4교점 정수 k"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "모든 정수 $k$의 개수"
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
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=x+k$"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "conceptClusterKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "삼각형",
      "무게중심",
      "중선"
    ],
    "content": "삼각형 $ABC$의 꼭짓점 $A$에서 그은 중선과 꼭짓점 $B$에서 그은 중선이 서로 수직으로 만나고, $\\overline{BC}=12$, $\\overline{AC}=14$이다. 꼭짓점 $A$에서 그은 중선의 길이를 $a$, 꼭짓점 $B$에서 그은 중선의 길이를 $b$, $\\overline{AB}$의 길이를 $c$라 할 때, $a^2+b^2-c^2$의 값은? [4.2점]",
    "choices": [
      "$75$",
      "$80$",
      "$85$",
      "$90$",
      "$95$"
    ],
    "answer": "③",
    "solution": "두 중선의 교점인 무게중심을 $G$라 하면 $\\overline{AG}=\\dfrac{2}{3}a$, $\\overline{BG}=\\dfrac{2}{3}b$이고, 직각삼각형 $ABG$에서 $c^2=\\dfrac{4}{9}(a^2+b^2)$이다.\n한편 두 중선이 수직일 때 $c^2=\\dfrac{\\overline{BC}^2+\\overline{AC}^2}{5}$이 성립한다.\n(중점 $D, E$에 대해 $\\overline{GD}^2+\\overline{GB}^2=6^2$, $\\overline{GA}^2+\\overline{GE}^2=7^2$을 더하면 $\\dfrac{5}{9}(a^2+b^2)=36+49=85$이므로 $a^2+b^2=153$이다.)\n따라서 $c^2=\\dfrac{4}{9}\\cdot 153=68$이고, $a^2+b^2-c^2=153-68=85$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 중선이 수직인 삼각형에서 중선 길이와 대변 길이의 제곱 관계를 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 2:1 비와 직각삼각형 피타고라스 정리 연립만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심에 의한 $2:1$ 내분과 두 직각삼각형 피타고라스 정리를 연립해 $a^2+b^2-c^2$을 구하도록 변형했다.",
    "level": "중상",
    "primaryMethod": "무게중심 $G$에서 $\\overline{AG}=\\frac{2}{3}a, \\overline{BG}=\\frac{2}{3}b$를 이용해 두 중점 직각삼각형에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\dfrac{5}{9}(a^2+b^2)=\\left(\\dfrac{\\overline{BC}}{2}\\right)^2+\\left(\\dfrac{\\overline{AC}}{2}\\right)^2$을 연립해 $a^2+b^2$과 $c^2$을 차례로 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "두 중선이 수직인 삼각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PERP_MEDIANS",
      "templateKey": "TPL_ORTHO_MEDIANS_SQ_DIFF",
      "why": "high1.json H1-RPM-055: 두 중선 수직 피타고라스"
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
            "term": "중선",
            "src": "stem",
            "quote": "중선의 길이"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "solution",
            "quote": "무게중심",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$"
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
    "points": 4.1,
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
    "category": "이차부등식",
    "tags": [
      "객관식",
      "절댓값",
      "이차부등식"
    ],
    "content": "다음 중 부등식 $|2x-1|+2|x+1|<5$와 같은 해를 갖는 이차부등식은? [4.1점]",
    "choices": [
      "$2x^2+x-3<0$",
      "$2x^2-x-3<0$",
      "$2x^2+5x+2<0$",
      "$2x^2-5x+2<0$",
      "$x^2+x-2<0$"
    ],
    "answer": "①",
    "solution": "(i) $x<-1$일 때: $-(2x-1)-2(x+1)<5$에서 $-4x-1<5$, $x>-\\dfrac{3}{2}$이므로 $-\\dfrac{3}{2}<x<-1$이다.\n(ii) $-1\\le x<\\dfrac{1}{2}$일 때: $-(2x-1)+2(x+1)<5$에서 $3<5$는 항상 성립하므로 $-1\\le x<\\dfrac{1}{2}$이다.\n(iii) $x\\ge\\dfrac{1}{2}$일 때: $(2x-1)+2(x+1)<5$에서 $4x+1<5$, $x<1$이므로 $\\dfrac{1}{2}\\le x<1$이다.\n따라서 주어진 부등식의 해는 $-\\dfrac{3}{2}<x<1$이다.\n이 해를 갖는 이차부등식은 $(2x+3)(x-1)<0$, 즉 $2x^2+x-3<0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 절댓값의 합 부등식을 푼 뒤 같은 해를 갖는 이차부등식을 찾는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3구간 분리 풀이 및 이차식 전개만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해가 $-\\frac{3}{2}<x<1$이 되도록 절댓값 식을 재구성하고 역으로 이차부등식 $2x^2+x-3<0$과 연결했다.",
    "level": "중",
    "primaryMethod": "$x=-1, \\dfrac{1}{2}$을 기준으로 구간을 나누어 해 $-\\dfrac{3}{2}<x<1$을 구한 뒤 이차부등식으로 나타낸다.",
    "decisiveStep": "$-1\\le x<\\dfrac{1}{2}$ 구간에서 $3<5$가 항상 성립함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "절댓값 기호를 포함한 부등식",
      "l4": "절댓값 부등식과 동치인 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABS_TO_QUAD_INEQ",
      "templateKey": "TPL_DOUBLE_ABS_EQUIV_QUAD",
      "why": "high1.json H1-RPM-047: 절댓값 부등식과 동치인 이차부등식"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "이차부등식",
            "src": "stem",
            "quote": "이차부등식"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|2x-1|+2|x+1|<5$",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "stem",
            "quote": "같은 해"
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
    "points": 4.6,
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
    "category": "직선의 방정식",
    "tags": [
      "객관식",
      "직선의 방정식",
      "거리",
      "최댓값"
    ],
    "content": "점 $P(2, 1)$과 직선 $(k+5)x+(k+6)y-10k-55=0$ 사이의 거리가 최대일 때, 실수 $k$의 값과 거리의 최댓값의 곱은? [4.6점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "주어진 직선을 $k$에 대하여 정리하면 $k(x+y-10)+(5x+6y-55)=0$이다.\n두 직선 $x+y-10=0$, $5x+6y-55=0$의 교점은 $x=5, y=5$이므로 직선은 $k$의 값에 관계없이 정점 $A(5, 5)$를 지난다.\n점 $P(2, 1)$과 정점 $A(5, 5)$를 지나는 직선 사이의 거리가 최대가 될 때는 직선이 선분 $PA$와 수직일 때이며,\n그때의 거리의 최댓값은 $\\overline{PA}=\\sqrt{(5-2)^2+(5-1)^2}=5$이다.\n한편 직선 $PA$의 기울기가 $\\dfrac{5-1}{5-2}=\\dfrac{4}{3}$이므로 직선 $(k+5)x+(k+6)y-10k-55=0$의 기울기는 $-\\dfrac{3}{4}$이어야 한다.\n$-\\dfrac{k+5}{k+6}=-\\dfrac{3}{4}$에서 $4k+20=3k+18$, 즉 $k=-2$이다.\n따라서 $k$의 값과 거리의 최댓값의 곱은 $-2\\times 5=-10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점을 지나는 직선과 외부 점 사이 거리가 최대일 때의 매개변수 k와 최댓값 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 정점 추출, 수직 기울기 조건, 거리 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 정점과 수직 기울기 조건으로 $k$값과 최대 거리를 동시에 구해 곱하도록 변형했다.",
    "level": "중상",
    "primaryMethod": "$k$에 관한 항등식으로 정점 $A$를 구한 뒤 직선 $PA$와 수직인 기울기에서 $k$를 구하고 $\\overline{PA}$와 곱한다.",
    "decisiveStep": "거리가 최대일 때 직선이 선분 $PA$와 수직임을 이용해 $k$값을 확정한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "정점 통과 직선의 최대 거리와 매개변수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FIXED_POINT_LINE_DIST",
      "templateKey": "TPL_PENCIL_MAX_DIST_K_PROD",
      "why": "high1.json H1-RPM-062: 최대 거리 k와 최댓값 곱"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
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
            "quote": "거리의 최댓값"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$"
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
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "conceptClusterKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "평면좌표",
      "내분",
      "외분",
      "중점"
    ],
    "content": "수직선 위의 서로 다른 두 점 $A, B$에 대하여 선분 $AB$를 $2:1$로 내분하는 점을 $P$, $1:2$로 외분하는 점을 $Q$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.2점]\n<div class='q-box'><div><b>보기</b></div><div>ㄱ. 점 $A$는 선분 $QB$의 중점이다.</div><div>ㄴ. 점 $B$는 선분 $PQ$를 $1:6$으로 외분하는 점이다.</div><div>ㄷ. $\\overline{QA}=3\\overline{AP}$이다.</div></div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "수직선 위에서 $A(0)$, $B(3)$이라 두면,\n$2:1$ 내분점 $P$의 좌표는 $\\dfrac{2\\cdot 3+1\\cdot 0}{2+1}=2$이고,\n$1:2$ 외분점 $Q$의 좌표는 $\\dfrac{1\\cdot 3-2\\cdot 0}{1-2}=-3$이다.\nㄱ. 선분 $QB$의 중점의 좌표는 $\\dfrac{-3+3}{2}=0$이므로 점 $A$와 같다. (참)\nㄴ. $\\overline{PB}=3-2=1$, $\\overline{QB}=3-(-3)=6$이므로 점 $B$는 선분 $PQ$를 $1:6$으로 외분하는 점이다. (참)\nㄷ. $\\overline{QA}=0-(-3)=3$, $\\overline{AP}=2-0=2$이므로 $\\overline{QA}\\ne 3\\overline{AP}$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직선 위 내분점과 외분점의 상대적 위치 관계를 판별하는 보기 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구체 좌표 A(0), B(3) 설정 후 각 보기 검증만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분비를 $2:1$에서 $1:2$로 바꾸어 점 $Q$가 $A$의 왼쪽에 위치하도록 하고 각 점의 내·외분 관계를 판별하게 했다.",
    "level": "중",
    "primaryMethod": "수직선 위에 좌표를 설정해 $P, Q$의 좌표를 구한 뒤 각 보기의 비례 관계를 검증한다.",
    "decisiveStep": "$1:2$ 외분점 $Q$가 $A$의 반대쪽에 있음을 정확히 놓는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분점과 외분점",
      "l4": "내분점과 외분점의 위치 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NUMBER_LINE_DIV_BOGI",
      "templateKey": "TPL_INT_2_1_EXT_1_2_BOGI",
      "why": "high1.json H1-RPM-054: 2:1 내분 및 1:2 외분 보기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "중점",
            "src": "solution",
            "quote": "중점",
            "evidenceType": "NAMED"
          }
        ],
        "method": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$2:1$로 내분",
            "evidenceType": "DIRECT"
          },
          {
            "term": "외분",
            "src": "stem",
            "quote": "$1:2$로 외분",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "수직선",
            "src": "stem",
            "quote": "수직선"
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
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식",
    "tags": [
      "객관식",
      "원",
      "접선",
      "최솟값",
      "유리수"
    ],
    "content": "원 $(x+2)^2+(y-3)^2=8$에 접하고 기울기가 $-1$이며 $y$절편이 양수인 직선을 $l$이라 하자. 직선 $l$과 $x$축, $y$축에 동시에 접하는 원의 넓이가 최소일 때의 반지름의 길이를 $p+q\\sqrt{2}$라 할 때, $2p+2q$의 값은? (단, $p, q$는 유리수이다.) [4.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "직선 $l$을 $y=-x+k$ ($k>0$), 즉 $x+y-k=0$이라 하자.\n원의 중심 $(-2,3)$에서 이 직선까지의 거리가 반지름 $2\\sqrt2$이므로\n$\\dfrac{|-2+3-k|}{\\sqrt2}=2\\sqrt2$, 즉 $|1-k|=4$이다.\n$k>0$에서 $k=5$이므로 $l$은 $x+y-5=0$이다.\n\n세 직선에 접하는 임의의 원의 반지름을 $r>0$, 중심을 $(u,v)$라 하자.\n두 좌표축에 접하므로 $|u|=|v|=r$이다.\n직선 $l$에도 접하므로 $|u+v-5|=\\sqrt2r$이다.\n삼각부등식에서\n$5=|(u+v)-(u+v-5)|\\le|u+v|+|u+v-5|$\n$\\le|u|+|v|+\\sqrt2r=(2+\\sqrt2)r$이다.\n따라서 어느 사분면에 중심이 있더라도 $r\\ge5/(2+\\sqrt2)$이다.\n\n$r_0=5/(2+\\sqrt2)$라 하고 중심을 $(r_0,r_0)$로 잡자.\n$2r_0<5$이고 $5-2r_0=\\sqrt2r_0$이므로 이 원은 직선 $l$과 두 좌표축에 모두 접한다.\n따라서 하한이 실제로 달성되며 이 원의 넓이가 최소이다.\n$r_0=\\dfrac{5(2-\\sqrt2)}2=5-\\dfrac52\\sqrt2$이므로\n$p=5$, $q=-5/2$이다.\n따라서 $2p+2q=10-5=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 접선 l을 구한 뒤 l과 x, y축에 동시 접하는 최소 원의 반지름을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "접선 방정식 도출 및 제1사분면 내접원 반지름 계산만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $l$의 $y$절편을 정수로 구한 뒤 원점과 $x, y$축에 동시에 내접하는 최소 원의 반지름을 유리화하여 $p+2q$를 구하게 했다.",
    "level": "최상",
    "primaryMethod": "기울기 $-1$ 접선 $x+y-k=0$을 먼저 구한 뒤 제1사분면에서 $x, y$축과 $l$에 내접하는 원의 반지름을 구한다.",
    "decisiveStep": "임의의 중심 (u,v)에 |u|=|v|=r와 |u+v−5|=√2r를 적용해 r≥5/(2+√2)를 얻고, 중심 (r,r)에서 등호를 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선의 방정식",
      "l4": "직선과 두 축에 동시 접하는 최소 원"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TRIANGLE_INCIRCLE",
      "templateKey": "TPL_TANGENT_LINE_AXES_MIN_CIRCLE",
      "why": "high1.json H1-RPM-067: 접선과 좌표축 내접 최소 원"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "반지름",
            "src": "stem",
            "quote": "반지름의 길이"
          }
        ],
        "method": [
          {
            "term": "접선",
            "src": "stem",
            "quote": "접하고",
            "evidenceType": "IMPLICIT"
          }
        ],
        "given": [
          {
            "term": "유리수",
            "src": "stem",
            "quote": "유리수"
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "conceptClusterKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "category": "평면좌표",
    "tags": [
      "객관식",
      "사각형",
      "거리",
      "최댓값",
      "최솟값"
    ],
    "content": "원점 $O$와 세 점 $A(3, -4)$, $B(6, 0)$, $C(2, 4)$를 꼭짓점으로 하는 사각형 $OABC$의 둘레 위에 있는 임의의 점 $P(x, y)$에 대하여 $x^2+y^2-6x+9$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $\\sqrt{8(M-m)}$의 값은? [4.9점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "$x^2+y^2-6x+9=(x-3)^2+y^2$이므로 이는 점 $D(3, 0)$과 사각형 $OABC$ 둘레 위의 점 $P(x, y)$ 사이의 거리의 제곱 $\\overline{DP}^2$이다.\n(i) 최댓값 $M$: 점 $D(3, 0)$에서 네 꼭짓점까지의 거리의 제곱은\n$\\overline{DO}^2=9$, $\\overline{DA}^2=0^2+(-4)^2=16$, $\\overline{DB}^2=3^2=9$, $\\overline{DC}^2=(2-3)^2+4^2=17$이므로 최댓값은 $M=17$이다.\n(ii) 최솟값 $m$: 점 $D(3, 0)$에서 네 변까지의 수직 거리를 비교하면\n변 $OA$ ($4x+3y=0$): $d_1=\\dfrac{12}{5}$, 변 $AB$ ($4x-3y-24=0$): $d_2=\\dfrac{12}{5}$,\n변 $BC$ ($x+y-6=0$): $d_3=\\dfrac{|3-6|}{\\sqrt{2}}=\\dfrac{3}{\\sqrt{2}}$ (수선의 발 $(4.5, 1.5)$는 변 $BC$ 위에 있음),\n변 $OC$ ($2x-y=0$): $d_4=\\dfrac{6}{\\sqrt{5}}$이다.\n이 중 가장 작은 값은 $d_3=\\dfrac{3}{\\sqrt{2}}$이므로 최솟값은 $m=\\left(\\dfrac{3}{\\sqrt{2}}\\right)^2=\\dfrac{9}{2}$이다.\n따라서 $\\sqrt{8(M-m)}=\\sqrt{8\\left(17-\\dfrac{9}{2}\\right)}=\\sqrt{8\\cdot\\dfrac{25}{2}}=\\sqrt{100}=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식을 정점 D(3,0)에서의 거리 제곱으로 해석해 사각형 둘레 위 최댓값·최솟값을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꼭짓점 거리 비교 및 네 변 수선 거리 비교만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식을 $(x-3)^2+y^2$으로 변형해 정점 $(3, 0)$에서 사각형 둘레까지의 최대·최소 거리 제곱 차를 구하도록 좌표를 재구성했다.",
    "level": "중상",
    "primaryMethod": "$x^2+y^2-6x+9=(x-3)^2+y^2$을 점 $D(3, 0)$에서의 거리 제곱으로 해석해 꼭짓점과 변까지의 거리를 비교한다.",
    "decisiveStep": "변 $BC: x+y-6=0$까지의 수선의 발이 변 위에 있어 최솟값 $m=\\dfrac{9}{2}$가 됨을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "사각형 둘레 위 점까지의 거리 제곱 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POLYGON_DIST_EXTREMUM",
      "templateKey": "TPL_QUAD_PERIMETER_SQ_DIST_EXTREMUM",
      "why": "high1.json H1-RPM-062: 사각형 둘레 거리 제곱 최대·최소"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_PYTHAGOREAN_THEOREM",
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
            "quote": "최댓값을 $M$"
          },
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값을 $m$"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "solution",
            "quote": "거리의 제곱",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "사각형",
            "src": "stem",
            "quote": "사각형 $OABC$"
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
    "points": 4.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "conceptClusterKey": "H15-SA-09-COORDINATE_GEOMETRY",
    "category": "평면좌표",
    "tags": [
      "단답형",
      "삼각형",
      "외심",
      "무게중심"
    ],
    "content": "[단답형 1] 세 점 $A(2, 1)$, $B(8, 1)$, $C(2, 7)$을 꼭짓점으로 하는 삼각형 $ABC$의 외심의 좌표를 $(a, b)$, 무게중심의 좌표를 $(c, d)$라 할 때, $ab+cd$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "32",
    "solution": "선분 $AB$는 $x$축에 평행하고 선분 $AC$는 $y$축에 평행하므로 삼각형 $ABC$는 $\\angle A=90^\\circ$인 직각삼각형이다.\n직각삼각형의 외심은 빗변 $BC$의 중점이므로 $(a, b)=\\left(\\dfrac{8+2}{2}, \\dfrac{1+7}{2}\\right)=(5, 4)$이다.\n또한 무게중심은 $(c, d)=\\left(\\dfrac{2+8+2}{3}, \\dfrac{1+1+7}{3}\\right)=(4, 3)$이다.\n따라서 $ab+cd=5\\cdot 4+4\\cdot 3=20+12=32$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직각삼각형의 외심(빗변 중점)과 무게중심 좌표를 구해 ab+cd를 계산하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/22_매산여고_1학기_기말_고1_유사2/q18-solution.plan.json",
      "reason": "A에서 직각인 삼각형의 빗변 BC 중점 H가 외심이고, 중선 AH 위의 G가 무게중심이다. H의 좌표는 (5,4), G의 좌표는 (4,3)이다."
    },
    "solutionImage": "assets/images/22_매산여고_1학기_기말_고1_유사2/q18-solution.svg",
    "solutionImageAlt": "A에서 직각인 삼각형의 빗변 BC 중점 H가 외심이고, 중선 AH 위의 G가 무게중심이다. H의 좌표는 (5,4), G의 좌표는 (4,3)이다.",
    "solutionImageCaption": "외심 H와 무게중심 G가 놓인 중선",
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외심과 무게중심이 모두 정수로 떨어지는 새로운 직각삼각형 좌표 $(2,1), (8,1), (2,7)$로 구성했다.",
    "level": "하",
    "primaryMethod": "$\\angle A=90^\\circ$임을 확인해 외심(빗변 $BC$의 중점)과 무게중심 좌표를 구한다.",
    "decisiveStep": "직각삼각형의 외심이 빗변의 중점과 일치함을 바로 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 외심과 무게중심",
      "l4": "직각삼각형의 외심과 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCUMCENTER_CENTROID",
      "templateKey": "TPL_RIGHT_TRI_CIRCUM_CENTROID",
      "why": "high1.json H1-RPM-055: 직각삼각형 외심·무게중심"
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
            "term": "무게중심",
            "src": "stem",
            "quote": "무게중심의 좌표"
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
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $ABC$"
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식",
    "tags": [
      "단답형",
      "직선의 방정식",
      "삼각형",
      "넓이",
      "중점"
    ],
    "content": "[단답형 2] 세 점 $O(0, 0)$, $A(-3, 6)$, $B(6, 12)$를 꼭짓점으로 하는 삼각형 $OAB$의 넓이를 점 $A$를 지나는 직선 $l$이 이등분한다. 직선 $l$의 방정식을 $y=ax+b$라 할 때, $ab$의 값을 구하시오. (단, $a, b$는 상수이다.) [4점]",
    "choices": [],
    "answer": "0",
    "solution": "점 $A(-3, 6)$을 지나는 직선 $l$이 삼각형 $OAB$의 넓이를 이등분하려면 대변 $OB$의 중점을 지나야 한다.\n선분 $OB$의 중점의 좌표는 $\\left(\\dfrac{0+6}{2}, \\dfrac{0+12}{2}\\right)=(3, 6)$이다.\n따라서 직선 $l$은 두 점 $(-3, 6)$과 $(3, 6)$을 지나므로 방정식은 $y=6$이다.\n즉 $a=0, b=6$이므로 $ab=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이를 이등분하는 꼭짓점 통과 직선의 계수 곱을 구하는 순수 수식 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대변 중점 계산 및 수평 직선 식 도출만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대변 $OB$의 중점과 꼭짓점 $A$의 $y$좌표가 같아 직선 $l$이 $x$축에 평행한 상수함수 $y=6$이 되도록 변형했다.",
    "level": "하",
    "primaryMethod": "대변 $OB$의 중점 $(3, 6)$을 구해 점 $A(-3, 6)$과 연결하는 직선 $y=6$을 구한다.",
    "decisiveStep": "두 점의 $y$좌표가 모두 $6$이므로 기울기 $a=0$임을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "삼각형 넓이 이등분 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIANGLE_AREA_BISECT",
      "templateKey": "TPL_HORIZONTAL_BISECT_LINE",
      "why": "high1.json H1-RPM-059: 수평 넓이 이등분 직선"
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $l$의 방정식"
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
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $OAB$의 넓이"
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
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H15-SA-05-QUADRATIC_EQUATION",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "이차방정식",
      "이차함수",
      "실근"
    ],
    "content": "[서술형 1] 이차방정식 $x^2-(2m+2)x+m+5=0$이 $-1\\le x\\le 3$에서 적어도 하나의 실근을 갖도록 하는 실수 $m$의 값의 범위를 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$m\\le -\\dfrac{8}{3}$ 또는 $m\\ge \\dfrac{-1+\\sqrt{17}}{2}$",
    "solution": "$f(x)=x^2-(2m+2)x+m+5$라 하면 축의 방정식은 $x=m+1$이다.\n(i) $-1\\le x\\le 3$에 두 실근(중근 포함)이 모두 있을 때:\n판별식 $\\dfrac{D}{4}=(m+1)^2-(m+5)=m^2+m-4\\ge 0$, 축 $-1\\le m+1\\le 3$ ($-2\\le m\\le 2$),\n$f(-1)=1+2m+2+m+5=3m+8\\ge 0$ ($m\\ge -\\dfrac{8}{3}$), $f(3)=9-6m-6+m+5=-5m+8\\ge 0$ ($m\\le\\dfrac{8}{5}$).\n$m^2+m-4\\ge 0$에서 $m\\le\\dfrac{-1-\\sqrt{17}}{2}$ 또는 $m\\ge\\dfrac{-1+\\sqrt{17}}{2}\\approx 1.56$이고 $\\dfrac{8}{5}=1.6$이므로 $\\dfrac{-1+\\sqrt{17}}{2}\\le m\\le\\dfrac{8}{5}$이다.\n(ii) 구간 양 끝의 함숫값의 곱이 $0$ 이하일 때: 연속성에 의해 $-1\\le x\\le 3$에 적어도 하나의 근이 있다. $f(-1)f(3)\\le 0$에서 $(3m+8)(-5m+8)\\le 0$, 즉 $m\\le -\\dfrac{8}{3}$ 또는 $m\\ge\\dfrac{8}{5}$이다. (단, $m=-\\dfrac{8}{3}$일 때 $x=-1$이 근, $m=\\dfrac{8}{5}$일 때 $x=3$이 근이므로 모두 구간에 포함된다.)\n구간 안에 근이 있으면서 양 끝의 함숫값의 곱이 양수이면, (i)처럼 두 근이 구간 안에 있거나 중근이 구간 안에 있어야 한다. (i), (ii)를 합치면 구하는 실수 $m$의 값의 범위는 $m\\le -\\dfrac{8}{3}$ 또는 $m\\ge\\dfrac{-1+\\sqrt{17}}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 닫힌 구간에서 이차방정식이 실근을 가질 조건을 판별하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 실근 모두 포함 경우와 한 실근만 포함 경우 분류만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 $[-1, 3]$에서의 실근 존재 조건을 축·판별식·경계값 케이스로 나누어 논증하도록 변형했다.",
    "level": "상",
    "primaryMethod": "구간 안에 두 실근이 모두 있는 경우와 오직 한 실근만 있는 경우($f(-1)f(3)\\le 0$)로 나누어 합집합을 구한다.",
    "decisiveStep": "경계값 $f(-1)=0$과 $f(3)=0$일 때 나머지 한 근이 구간 안에 들어오는지 별도 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "이차방정식의 근의 위치",
      "l4": "닫힌 구간 내 실근 존재 조건 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ROOT_IN_INTERVAL",
      "templateKey": "TPL_AT_LEAST_ONE_ROOT_IN_CLOSED",
      "why": "high1.json H1-RPM-033: 닫힌 구간 실근 존재 서술형"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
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
            "quote": "실근"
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
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식"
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
    "points": 7.0,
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
      "거리",
      "최댓값"
    ],
    "content": "[서술형 2] 원 $C: (x-1)^2+(y-2)^2=9$와 두 점 $A(5, 7)$, $B(-1, 5)$가 있다. 점 $P$가 원 $C$ 위를 움직일 때, 삼각형 $PAB$의 무게중심 $G$와 직선 $AB$ 사이의 거리의 최댓값을 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$1+\\dfrac{11\\sqrt{10}}{30}$",
    "solution": "두 점 $A(5, 7)$, $B(-1, 5)$를 지나는 직선 $AB$의 기울기는 $\\dfrac{5-7}{-1-5}=\\dfrac{1}{3}$이므로 직선 $AB$의 방정식은\n$y=\\dfrac{1}{3}(x+1)+5$, 즉 $x-3y+16=0$이다.\n원 $C$의 중심 $(1, 2)$에서 직선 $x-3y+16=0$까지의 거리는 $\\dfrac{|1-3\\cdot 2+16|}{\\sqrt{1^2+(-3)^2}}=\\dfrac{11}{\\sqrt{10}}$이다.\n따라서 원 $C$ 위의 점 $P$에서 직선 $AB$까지의 거리의 최댓값은 $\\dfrac{11}{\\sqrt{10}}+3$이다.\n한편 삼각형 $PAB$의 무게중심 $G$에서 직선 $AB$까지의 거리는 점 $P$에서 직선 $AB$까지의 거리의 $\\dfrac{1}{3}$이므로,\n구하는 최댓값은 $\\dfrac{1}{3}\\left(\\dfrac{11}{\\sqrt{10}}+3\\right)=1+\\dfrac{11\\sqrt{10}}{30}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위 동점 P와 두 정점의 무게중심 G에서 직선 AB까지 거리의 최댓값을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점-직선 거리 최대(d+r)의 1/3배 성질만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무게중심에서 직선 $AB$까지의 거리가 점 $P$에서 직선 $AB$까지 거리의 $\\frac{1}{3}$임을 이용해 최댓값을 계산하게 했다.",
    "level": "중상",
    "primaryMethod": "원 중심 $(1, 2)$에서 직선 $AB$까지의 거리에 반지름 $3$을 더해 $P$의 최대 거리를 구한 뒤 $\\dfrac{1}{3}$배 한다.",
    "decisiveStep": "무게중심 $G$의 직선 $AB$까지의 거리가 점 $P$의 거리의 $\\dfrac{1}{3}$임을 정확히 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선의 거리",
      "l4": "원 위 점 무게중심-직선 거리 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_CENTROID_DIST",
      "templateKey": "TPL_ONE_THIRD_MAX_DIST_TO_AB",
      "why": "high1.json H1-RPM-066: 무게중심 직선 거리 최댓값 서술형"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "version": "1.0",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "거리의 최댓값"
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
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리",
            "evidenceType": "DIRECT"
          }
        ],
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "원 $C$"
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
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차부등식",
    "tags": [
      "서술형",
      "연립부등식",
      "이차부등식",
      "정수"
    ],
    "content": "[서술형 3] 연립부등식 $\\begin{cases}x^2-2ax+a^2-4\\le 0\\\\ (a-2)x<2a+3\\end{cases}$을 만족시키는 정수 $x$의 개수를 $f(a)$라 할 때, $f(a)=5$가 되도록 하는 모든 정수 $a$의 값의 합을 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$6$",
    "solution": "첫 번째 부등식 $x^2-2ax+a^2-4\\le 0$은 $(x-(a-2))(x-(a+2))\\le 0$이므로 $a-2\\le x\\le a+2$이다. 이 구간에는 $a-2, a-1, a, a+1, a+2$의 $5$개 정수가 들어 있다.\n따라서 $f(a)=5$가 되려면 위 $5$개의 정수가 모두 두 번째 부등식 $(a-2)x<2a+3$을 만족시켜야 한다.\n(i) $a=2$일 때: $0\\cdot x<7$은 모든 실수 $x$에 대하여 성립하므로 $f(2)=5$이다.\n(ii) $a>2$일 때: $x<\\dfrac{2a+3}{a-2}$이므로 최댓값 $a+2<\\dfrac{2a+3}{a-2}$이어야 한다.\n$a-2>0$을 곱하면 $(a+2)(a-2)<2a+3$, $a^2-2a-7<0$에서 $1-2\\sqrt{2}<a<1+2\\sqrt{2}\\approx 3.83$이다. 따라서 $a>2$인 정수는 $a=3$뿐이다.\n(iii) $a<2$일 때: $x>\\dfrac{2a+3}{a-2}$이므로 최솟값 $a-2>\\dfrac{2a+3}{a-2}$이어야 한다.\n$a-2<0$을 곱하면 부등호 방향이 바뀌어 $(a-2)^2<2a+3$, $a^2-6a+1<0$에서 $3-2\\sqrt{2}\\approx 0.17<a<3+2\\sqrt{2}$이다. 따라서 $a<2$인 정수는 $a=1$뿐이다.\n(i)~(iii)에 의하여 만족시키는 정수 $a$는 $1, 2, 3$이므로 그 합은 $1+2+3=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 a에 따른 부등호 방향 변화를 나누어 연립부등식 정수 해 5개 조건을 구하는 순수 수식 서술형 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a=2, a>2, a<2의 3가지 경우 분류 및 이차부등식 풀이만으로 완결되는 순수 수식 해설임"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차부등식 계수를 $a-2$로 바꾸어 $a=2, a>2, a<2$ 세 경우를 모두 나누어 $f(a)=5$가 되는 정수 $a=1, 2, 3$을 모두 찾도록 심화했다.",
    "level": "최상",
    "primaryMethod": "첫째 부등식의 $5$개 정수가 모두 둘째 부등식을 만족하도록 $a=2, a>2, a<2$로 나누어 푼다.",
    "decisiveStep": "$a<2$일 때 양변에 음수 $a-2$를 곱하면서 부등호 방향이 바뀜을 정확히 서술한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차부등식",
      "l3": "연립이차부등식",
      "l4": "매개변수 계수 부호 분류 연립부등식 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PARAM_SYSTEM_INEQ",
      "templateKey": "TPL_THREE_CASE_PARAM_ALL_5_INTS",
      "why": "high1.json H1-RPM-050: a=2, a>2, a<2 3경우 분류 서술형"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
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
            "quote": "모든 정수 $a$의 값의 합"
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
        "condition": []
      }
    },
    "hold": ""
  }
];
