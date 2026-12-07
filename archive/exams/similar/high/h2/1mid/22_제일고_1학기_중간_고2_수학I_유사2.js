window.examTitle = "22_제일고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "22_제일고_1학기_중간_고2_수학I_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH-ROOT"
    ],
    "content": "다음 중 옳은 것은? [3.6점]",
    "choices": [
      "$-8$의 세제곱근은 $-2$이다.",
      "$16$의 네제곱근 중 실수인 것은 $2$이다.",
      "$-11$의 세제곱근 중 실수인 것은 $\\sqrt[3]{-11}$이다.",
      "$-16$의 네제곱근 중 실수인 것은 $\\pm\\sqrt[4]{16}$이다.",
      "$(-4)^2$의 네제곱근 중 실수인 것은 $-2$이다."
    ],
    "answer": "③",
    "solution": "각 선지를 거듭제곱근의 정의 $x^n = a$에 따라 판별하면 다음과 같다.\n\n\n* ① $x^3 = -8$의 근은 실근 $-2$와 두 허근 $1 \\pm \\sqrt{3}i$로 모두 $3$개이다. (거짓)\n* ② $x^4 = 16$을 만족시키는 실수 $x$는 $\\pm 2$로 $2$개이다. (거짓)\n* ③ $x^3 = -11$을 만족시키는 실수 $x$는 $\\sqrt[3]{-11}$ 하나뿐이다. (참)\n* ④ 실수 $x$에 대하여 $x^4 \\ge 0$이므로 $x^4 = -16$을 만족시키는 실수는 존재하지 않는다. (거짓)\n* ⑤ $(-4)^2 = 16$이고 $x^4 = 16$을 만족시키는 실수 $x$는 $\\pm 2$로 $2$개이다. (거짓)\n\n\n따라서 옳은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근의 정의와 실수근 개수 판별만으로 각 선지의 참·거짓이 즉시 결정된다.",
    "primaryMethod": "거듭제곱근의 정의 x^n=a에서 복소수 근과 실수 근의 개수를 홀수·짝수 차수별로 판별한다.",
    "decisiveStep": "음수 -11의 세제곱근 중 실수인 것은 유일한 실수 cbrt(-11)임을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "세제곱근"
      ],
      "goal": [
        "실근"
      ],
      "method": [
        "경우분류"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-001",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-MIN-QUAD"
    ],
    "content": "정의역이 ${x \\mid -1 \\le x \\le 5}$인 함수 $y = \\log_2(x^2 - 8x + 80)$의 최솟값은? [3.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "진수를 $f(x) = x^2 - 8x + 80$이라 하면\n\n\n$$f(x) = (x - 4)^2 + 64$$\n\n\n이다. 정의역 $-1 \\le x \\le 5$에 꼭짓점의 $x$좌표 $x = 4$가 포함되므로 $f(x)$의 최솟값은 $x = 4$일 때 $64$이다.\n\n\n밑이 $2 > 1$이므로 $y = \\log_2 f(x)$는 $f(x)$가 최소일 때 최솟값을 갖는다.\n\n\n$$y_{\\min} = \\log_2 64 = \\log_2 2^6 = 6$$\n\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식의 완전제곱식 변형과 밑이 1보다 큰 로그함수의 단조성을 바로 결합해 최솟값을 구한다.",
    "primaryMethod": "밑 2>1의 증가 성질을 이용해 닫힌구간 [-1, 5]에서 이차식 진수 (x-4)^2+64의 최솟값을 구한다.",
    "decisiveStep": "꼭짓점 x=4가 정의역 [-1, 5]에 포함됨을 확인해 log_2 64 = 6을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "이차함수",
        "정의역"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "완전제곱식",
        "로그"
      ],
      "condition": [
        "닫힌구간"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-027",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_QUADRATIC",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-CALC"
    ],
    "content": "세 수 $$A = 5^{\\log_5 75 - \\log_5 3}, \\quad B = \\left(\\log_5 100 - \\frac{1}{\\log_4 5}\\right) \\times \\log_{25} 125, \\quad C = \\log 25 + \\log 4000 - \\log 0.1$$ 의 합 $A + B + C$의 값은? [3.8점]",
    "choices": [
      "$32$",
      "$33$",
      "$34$",
      "$35$",
      "$36$"
    ],
    "answer": "③",
    "solution": "로그의 성질을 각각 적용하면\n\n\n$$\\begin{aligned} A &= 5^{\\log_5 \\frac{75}{3}} = 5^{\\log_5 25} = 25 \\\\ B &= (\\log_5 100 - \\log_5 4) \\times \\log_{5^2} 5^3 = \\log_5 25 \\times \\frac{3}{2} = 2 \\times \\frac{3}{2} = 3 \\\\ C &= \\log \\frac{25 \\times 4000}{0.1} = \\log 10^6 = 6 \\end{aligned}$$\n\n\n이므로 $A + B + C = 25 + 3 + 6 = 34$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수의 로그 성질, 밑의 역수 변환, 상용로그 계산을 차례로 정확히 수행해야 한다.",
    "primaryMethod": "지수의 로그 항등식, 역수 밑변환, 상용로그 합·차 성질을 각각 적용해 A, B, C를 계산한다.",
    "decisiveStep": "1/log_4 5 = log_5 4와 log_25 125 = 3/2를 이용해 B=3을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·밑변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "상용로그"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "로그",
        "밑변환"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-DEF-COND"
    ],
    "content": "모든 실수 $x$에 대하여 $\\log_{|a-1|}(x^2 + ax + a + 3)$의 값이 정의되도록 하는 모든 정수 $a$의 값의 합은? [4.3점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "로그가 정의되려면 밑 조건과 진수 조건을 모두 만족시켜야 한다.\n\n\n1. 밑 조건: $|a - 1| > 0$이고 $|a - 1| \\ne 1$이므로 $a \\ne 1$이고 $a \\ne 0, 2$이다.\n2. 진수 조건: 모든 실수 $x$에 대하여 $x^2 + ax + a + 3 > 0$이어야 하므로 이차방정식 $x^2 + ax + a + 3 = 0$의 판별식 $D < 0$이다.\n\n\n$$D = a^2 - 4(a + 3) = a^2 - 4a - 12 = (a - 6)(a + 2) < 0 \\implies -2 < a < 6$$\n\n\n$-2 < a < 6$인 정수 $-1, 0, 1, 2, 3, 4, 5$ 중에서 밑 조건에 의해 $0, 1, 2$를 제외하면 $a = -1, 3, 4, 5$이다.\n\n\n따라서 합은 $-1 + 3 + 4 + 5 = 11$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 조건뿐 아니라 절댓값이 포함된 밑의 양수·1 제외 조건을 모두 걸러내야 한다.",
    "primaryMethod": "밑 |a-1|!=0,1 조건과 모든 실수 x에 대한 이차부등식 판별식 D<0을 연립해 정수 a를 구한다.",
    "decisiveStep": "D=(a-6)(a+2)<0의 정수 중 밑 조건에서 a=0,1,2를 제외하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수의 조건"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "given": [
        "로그",
        "이차식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "판별식",
        "부등식"
      ],
      "condition": [
        "밑",
        "진수조건",
        "정수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-008",
    "problemTypeKey": "PT_LOG_DOMAIN_ELIGIBILITY",
    "templateKey": "TPL_LOG_BASE_ARGUMENT_INTEGER_DOMAIN",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-QUAD-EXTREMUM"
    ],
    "content": "정의역이 ${x \\mid x \\le 2}$인 함수 $y = 4^x - 2^{x+1} + 7$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M + m$의 값은? [4.4점]",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "④",
    "solution": "$t = 2^x$이라 두면 $x \\le 2$에서 $0 < t \\le 4$이다. 주어진 함수는\n\n\n$$y = t^2 - 2t + 7 = (t - 1)^2 + 6 \\quad (0 < t \\le 4)$$\n\n\n이다. $0 < t \\le 4$에서\n\n\n* $t = 1$일 때 최솟값 $m = 6$\n* $t = 4$일 때 최댓값 $M = (4 - 1)^2 + 6 = 15$\n\n\n이므로 $M + m = 15 + 6 = 21$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x<=2 조건에서 치환 변수 t의 범위 (0, 4]를 정확히 구해 이차함수의 최대·최소를 판정해야 한다.",
    "primaryMethod": "t=2^x in (0, 4]로 치환해 이차함수 (t-1)^2+6의 최솟값과 최댓값을 구한다.",
    "decisiveStep": "0 < t <= 4 범위에서 꼭짓점 t=1(최솟값 6)과 오른쪽 끝점 t=4(최댓값 15)를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "정의역"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "치환",
        "완전제곱식"
      ],
      "condition": [
        "구간"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-019",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_SUB_QUADRATIC",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-REAL-LIFE-SIGNAL"
    ],
    "content": "광 통신에서는 광섬유를 통하여 신호를 먼 곳까지 보내는데 처음 신호의 세기를 $S_0$, 광섬유 $x,\\mathrm{km}$를 지난 후 신호의 세기를 $S$라고 하면 $$S = S_0\\left(\\frac{1}{5}\\right)^{\\frac{x}{4}}$$ 인 관계가 성립한다고 한다. 이 광섬유를 통하여 보내진 신호의 세기가 처음 신호의 세기의 $\\frac{1}{125}$이 되는 지점은 신호를 보낸 지점으로부터 몇 $\\mathrm{km}$ 떨어진 곳인가? [4.3점]",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$20$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$S = \\frac{1}{125}S_0$을 관계식에 대입하면\n\n\n$$\\frac{1}{125}S_0 = S_0\\left(\\frac{1}{5}\\right)^{\\frac{x}{4}} \\implies \\left(\\frac{1}{5}\\right)^3 = \\left(\\frac{1}{5}\\right)^{\\frac{x}{4}}$$\n\n\n이므로 $\\frac{x}{4} = 3 \\implies x = 12$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문장제 관계식에 비율을 대입하고 밑을 1/5로 통일해 지수를 비교하는 기본 문항이다.",
    "primaryMethod": "관계식에 S=(1/125)S_0을 대입해 지수방정식 (1/5)^(x/4)=(1/5)^3을 푼다.",
    "decisiveStep": "1/125 = (1/5)^3으로 밑을 통일해 x/4 = 3을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "실생활 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "지수방정식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "대입",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-015",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-INT-COMMON-LOG"
    ],
    "content": "$10 \\le x < 1000$일 때, $\\log x^3 - \\log \\frac{1}{x}$의 값이 정수가 되도록 하는 모든 $x$의 값들의 곱은? [4.4점]",
    "choices": [
      "$10^{12}$",
      "$10^{13}$",
      "$10^{14}$",
      "$10^{15}$",
      "$10^{16}$"
    ],
    "answer": "④",
    "solution": "$10 \\le x < 1000$이므로 $1 \\le \\log x < 3$이다.\n\n\n주어진 식을 간단히 하면\n\n\n$$\\log x^3 - \\log \\frac{1}{x} = 3\\log x + \\log x = 4\\log x$$\n\n\n이고 $4 \\le 4\\log x < 12$이다. $4\\log x = n$ ($n$은 정수)이라 두면 가능한 $n$은 $4, 5, 6, 7, 8, 9, 10, 11$의 $8$개이다.\n\n\n각 $n$에 대하여 $x = 10^{\\frac{n}{4}}$이므로 모든 $x$의 값들의 곱은\n\n\n$$10^{\\frac{4 + 5 + 6 + 7 + 8 + 9 + 10 + 11}{4}} = 10^{\\frac{60}{4}} = 10^{15}$$\n\n\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그 식을 4 log x로 정리해 정수 범위를 구하고 모든 해의 곱을 지수법칙으로 합산해야 한다.",
    "primaryMethod": "식 4 log x의 범위 4 <= 4 log x < 12에 속하는 정수 n=4..11을 구해 10^(sum n/4)를 계산한다.",
    "decisiveStep": "4 log x가 정수인 4..11에 대응하는 x=10^(n/4)의 곱을 지수 합 60/4=15로 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "정수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "상용로그",
        "구간"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "지수법칙",
        "대소비교"
      ],
      "condition": [
        "정수",
        "구간"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-REAL-LIFE-LOG"
    ],
    "content": "어느 공장의 폐수 정화 장치는 정화 작업을 한 번 할 때마다 오염 물질 양의 $x\\%$를 제거할 수 있다고 한다. 정화 작업을 $4$회 반복 실시하면 오염 물질의 양은 처음의 $10\\%$ 이하로 줄어든다고 할 때, 자연수 $x$의 최솟값은? (단, $\\log 5.62 = 0.75$로 계산한다.) [4.5점]",
    "choices": [
      "$40$",
      "$41$",
      "$42$",
      "$43$",
      "$44$"
    ],
    "answer": "⑤",
    "solution": "처음 오염 물질의 양을 $A$라 하면 $4$회 정화 후 남은 양은 $A\\left(1 - \\frac{x}{100}\\right)^4$이므로\n\n\n$$\\left(1 - \\frac{x}{100}\\right)^4 \\le \\frac{1}{10}$$\n\n\n이다. 양변에 상용로그를 취하면\n\n\n$$4\\log\\left(1 - \\frac{x}{100}\\right) \\le -1 \\implies \\log\\left(1 - \\frac{x}{100}\\right) \\le -0.25 = -1 + 0.75 = \\log 0.562$$\n\n\n이므로 $1 - \\frac{x}{100} \\le 0.562 \\implies \\frac{x}{100} \\ge 0.438 \\implies x \\ge 43.8$이다.\n\n\n따라서 자연수 $x$의 최솟값은 $44$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱 비율 감소 부등식에 상용로그를 취해 음의 소수를 정수+양의 소수 부분으로 바꾸어야 한다.",
    "primaryMethod": "부등식 (1-x/100)^4 <= 0.1의 양변에 상용로그를 취해 -0.25 = log 0.562와 비교한다.",
    "decisiveStep": "-0.25 = -1 + 0.75 = log 0.562로 고쳐 x >= 43.8을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "실생활 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수부등식",
        "상용로그"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "상용로그",
        "대소비교"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-017",
    "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
    "templateKey": "TPL_EXPONENTIAL_DECAY_INVERSE_BOUND",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "지수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-EXP-RATIO-PARAM"
    ],
    "content": "$0$이 아닌 세 실수 $a, b, c$에 대하여 $$\\frac{4}{a} + \\frac{6}{b} = \\frac{12}{c}, \\quad 27^a = 25^b = x^c$$ 일 때, 양의 정수 $x$의 값은? [4.6점]",
    "choices": [
      "$15$",
      "$25$",
      "$30$",
      "$45$",
      "$75$"
    ],
    "answer": "①",
    "solution": "$27^a = 25^b = x^c = k$ ($k > 0, k \\ne 1$)라 두면\n\n\n$$27 = k^{\\frac{1}{a}}, \\quad 25 = k^{\\frac{1}{b}}, \\quad x = k^{\\frac{1}{c}}$$\n\n\n이다. 따라서\n\n\n$$k^{\\frac{4}{a}} = 27^4 = 3^{12}, \\quad k^{\\frac{6}{b}} = 25^6 = 5^{12}$$\n\n\n이고, 주어진 조건 $\\frac{4}{a} + \\frac{6}{b} = \\frac{12}{c}$에 의하여\n\n\n$$k^{\\frac{12}{c}} = k^{\\frac{4}{a} + \\frac{6}{b}} = k^{\\frac{4}{a}} \\cdot k^{\\frac{6}{b}} = 3^{12} \\cdot 5^{12} = 15^{12}$$\n\n\n이다. 한편 $k^{\\frac{12}{c}} = x^{12}$이고 $x > 0$이므로 $x = 15$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 k를 도입한 뒤 소인수 지수를 12로 맞추어 x^12=15^12를 끌어내야 한다.",
    "primaryMethod": "연립 지수 등식을 상수 k로 두고 k^(4/a)=3^12, k^(6/b)=5^12을 곱해 x^12=15^12를 구한다.",
    "decisiveStep": "27^4=3^12과 25^6=5^12의 지수를 12로 맞추어 x^12=15^12를 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "비례식 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수"
      ],
      "goal": [
        "정수"
      ],
      "method": [
        "지수법칙",
        "대입"
      ],
      "condition": [
        "실수",
        "양수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_EXPONENT_RECIPROCAL_CANCEL",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 5.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-PERIODIC-INTERSECT"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)$가 다음 조건을 만족시킨다.\n\n\n(가) $f(x) = \\begin{cases} -2x & (-1 \\le x < 0) \\\\ 2x & (0 \\le x < 1) \\end{cases}$ (나) 모든 실수 $x$에 대하여 $f(x + 2) = f(x)$이다.\n\n\n자연수 $n$에 대하여 함수 $y = f(x)$의 그래프가 함수 $y = \\log_n x$의 그래프와 만나는 점의 개수가 $63$일 때, $n$의 값은? [5.1점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$f(x)$는 주기가 $2$이고 최댓값이 $2$($x = 2k - 1$), 최솟값이 $0$($x = 2k$)인 연속함수이다. ($k$는 정수)\n\n\n$n \\ge 2$인 자연수 $n$에 대하여 $y = \\log_n x$는 $x = 1$에서 $0$, $x = n^2$에서 $2$를 지나고, $x > n^2$에서는 $\\log_n x > 2$이므로 교점이 없다.\n\n\n$(0,1]$에서는 $f(x)>0\\ge\\log_n x$여서 교점이 없다. 이제 $h(x)=f(x)-\\log_n x$라 하자.\n각 정수 $j=1,\\dots,n^2-1$에 대해 $(j,j+1]$마다 교점이 하나 있다. $j$가 홀수이면 $h$가 감소하고 양 끝의 부호는 양, 음이다. $j$가 짝수이면 $h(j)<0$, $h(j+1)\\ge0$이다. 이때 $h$는 일차함수와 $-\\log_n x$의 합으로 아래로 볼록하다. 만약 $j<r<s$가 두 근이라면 $j$와 $s$ 사이의 $r$에서 $h(r)<0$이 되어 모순이므로 교점은 하나뿐이다.\n따라서 교점의 개수는 $n^2-1$이고, $n^2-1=63$에서 $n=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 주기 [0, 2]에서 교점이 1개만 생기는 점과 n^2의 홀짝에 따른 끝점 교점 여부를 정확히 세야 한다.",
    "primaryMethod": "주기 2, 치역 [0, 2]인 삼각파 f(x)와 y=log_n x의 교점 개수를 x<=n^2 구간에서 주기별로 센다.",
    "decisiveStep": "(0,1]에 교점 0개, (1,2]에 1개, 이후 각 주기마다 2개씩 생겨 1+2*31=63에서 n^2=64를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "그래프 교점 개수"
    },
    "crossConceptKeys": [
      "CC_PERIODIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "주기함수",
        "로그함수"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "교점",
        "경우분류"
      ],
      "condition": [
        "자연수",
        "주기"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_PERIODIC_SYMMETRY_INTERSECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 5.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-INEQ-COMP"
    ],
    "content": "$0 < a < b < 1$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [5.2점]\n\n\n<보기> ㄱ. $\\log_{a+1}(b + 1) < \\log_{b+1}(a + 1)$ ㄴ. $\\log_a b < 1$ ㄷ. $\\log_a(a + 1) > \\log_b(b + 1)$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$0 < a < b < 1$이므로 $1 < a + 1 < b + 1 < 2$이다.\n\n\n* ㄱ. 밑이 $1$보다 크므로 $\\log_{a+1}(b + 1) > \\log_{a+1}(a + 1) = 1$이고, $\\log_{b+1}(a + 1) < 1$이다. 따라서 $\\log_{a+1}(b + 1) > \\log_{b+1}(a + 1)$이므로 거짓이다.\n* ㄴ. 밑 $a$가 $0 < a < 1$이고 $b > a$이므로 $\\log_a b < \\log_a a = 1$이다. (참)\n* ㄷ. $0 < a < b < 1$에서 $\\log_a(a + 1) < 0$, $\\log_b(b + 1) < 0$이고, $a + 1 < b + 1$이며 $0 < a < b < 1$이므로 $y = \\log_a x$와 $y = \\log_b x$의 그래프를 비교하면 $x > 1$에서 $\\log_a x > \\log_b x$이다. 따라서 $\\log_a(a + 1) > \\log_a(b + 1) > \\log_b(b + 1)$... (잠깐: $a+1 < b+1$이고 밑 $a < 1$이면 $\\log_a(a+1) > \\log_a(b+1)$이고, $x=b+1>1$에서 $0 < a < b < 1$이면 $|\\log a| > |\\log b|$이므로 $\\log_a(b+1) = \\frac{\\ln(b+1)}{\\ln a} > \\frac{\\ln(b+1)}{\\ln b} = \\log_b(b+1)$이다!) 따라서 $\\log_a(a + 1) > \\log_b(b + 1)$이므로 참이다.\n\n\n그러므로 옳은 것은 ㄴ, ㄷ이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑과 진수가 동시에 다른 ㄷ을 중간값 log_a(b+1)과 부호 분석으로 비교해야 하는 상 난도 문항이다.",
    "primaryMethod": "0<a<b<1 조건에서 밑이 1보다 큰지 작은지를 구분하고 중간값 log_a(b+1)을 매개로 대소를 비교한다.",
    "decisiveStep": "log_a(a+1) > log_a(b+1) > log_b(b+1)의 추이적 부등식을 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "대소 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "로그",
        "실수"
      ],
      "goal": [
        "대소비교"
      ],
      "method": [
        "대소비교",
        "밑변환"
      ],
      "condition": [
        "부등식"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-021",
    "problemTypeKey": "PT_LOG_FUNCTION_INEQUALITY",
    "templateKey": "TPL_LOG_VALUE_ORDER_COMPARISON",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RAY-SYM"
    ],
    "content": "$\\frac{\\pi}{2} \\le \\theta \\le \\frac{3\\pi}{2}$이고, 각 $\\theta$와 각 $7\\theta$를 나타내는 동경이 원점 대칭이 되도록 하는 $\\theta$의 개수는? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "두 동경이 원점에 대하여 대칭이므로 두 각의 차가 $(2k + 1)\\pi$ ($k$는 정수)이다.\n\n\n$$7\\theta - \\theta = 6\\theta = (2k + 1)\\pi \\implies \\theta = \\frac{2k + 1}{6}\\pi$$\n\n\n주어진 범위 $\\frac{\\pi}{2} \\le \\theta \\le \\frac{3\\pi}{2}$에 대입하면\n\n\n$$\\frac{1}{2} \\le \\frac{2k + 1}{6} \\le \\frac{3}{2} \\implies 3 \\le 2k + 1 \\le 9 \\implies 1 \\le k \\le 4$$\n\n\n이므로 정수 $k$는 $1, 2, 3, 4$의 $4$개이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭 동경의 일반각 차 공식을 세우고 범위 부등식을 만족하는 정수를 세는 기본 문항이다.",
    "primaryMethod": "원점 대칭 조건 7theta - theta = (2k+1)pi를 세워 범위 [pi/2, 3pi/2]에 속하는 정수 k의 개수를 센다.",
    "decisiveStep": "3 <= 2k+1 <= 9에서 정수 k=1,2,3,4를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각",
      "l4": "두 동경의 위치 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "각",
        "구간"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "대칭성",
        "부등식"
      ],
      "condition": [
        "구간",
        "정수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-029",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_COTERMINAL_ANGLES_SYMMETRY_SYSTEM",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SECTOR-MAX"
    ],
    "content": "둘레의 길이가 $20$인 부채꼴의 넓이가 최대일 때, 반지름의 길이 $r$과 중심각의 크기 $\\theta$에 대하여 $r + \\theta$의 값은? [4.1점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "부채꼴의 호의 길이를 $l$이라 하면 둘레의 길이가 $20$이므로 $2r + l = 20 \\implies l = 20 - 2r$이다.\n\n\n넓이 $S$는\n\n\n$$S = \\frac{1}{2}rl = \\frac{1}{2}r(20 - 2r) = r(10 - r) = -(r - 5)^2 + 25$$\n\n\n이므로 $r = 5$일 때 넓이가 최대이다. 이때 $l = 20 - 10 = 10$이므로 중심각의 크기는 $\\theta = \\frac{l}{r} = \\frac{10}{5} = 2$이다.\n\n\n따라서 $r + \\theta = 5 + 2 = 7$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴의 둘레와 넓이 공식으로 이차함수의 최댓값을 구하고 호도법 중심각을 계산하는 기본 문항이다.",
    "primaryMethod": "둘레 2r+l=20을 넓이 S=1/2 rl에 대입해 이차함수 -(r-5)^2+25의 최댓값 조건 r=5, theta=2를 구한다.",
    "decisiveStep": "r=5일 때 l=10, theta=l/r=2를 구해 r+theta=7을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "부채꼴의 호와 넓이"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "길이"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "완전제곱식",
        "넓이"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
    "templateKey": "TPL_RADIAN_SECTOR_GEOMETRY_COMPOSITE",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-DEF-POINT"
    ],
    "content": "원점 $\\mathrm{O}$와 점 $\\mathrm{P}(a, -12)$에 대하여 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 할 때, $\\tan\\theta = -\\frac{12}{5}$이다. $\\cos\\theta - \\sin\\theta$의 값은? (단, $a > 0$) [4.0점]",
    "choices": [
      "$\\frac{17}{13}$",
      "$\\frac{12}{13}$",
      "$\\frac{7}{13}$",
      "$-\\frac{7}{13}$",
      "$-\\frac{17}{13}$"
    ],
    "answer": "①",
    "solution": "$\\tan\\theta = \\frac{-12}{a} = -\\frac{12}{5}$ ($a > 0$)이므로 $a = 5$이다.\n\n\n따라서 $\\overline{\\mathrm{OP}} = \\sqrt{5^2 + (-12)^2} = 13$이므로\n\n\n$$\\cos\\theta = \\frac{5}{13}, \\qquad \\sin\\theta = -\\frac{12}{13}$$\n\n\n이다. 그러므로 $\\cos\\theta - \\sin\\theta = \\frac{5}{13} - \\left(-\\frac{12}{13}\\right) = \\frac{17}{13}$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 정의에 좌표를 대입해 x좌표와 원점 거리를 구하고 바로 사인·코사인을 계산하는 기초 문항이다.",
    "primaryMethod": "tan theta = -12/a = -12/5에서 a=5, r=13을 구한 뒤 삼각함수의 정의로 cos theta - sin theta를 계산한다.",
    "decisiveStep": "점 P(5, -12)에서 r=13을 구해 5/13 - (-12/13) = 17/13을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "좌표평면 위의 동경"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "점",
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "대입"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SPECIAL-ANGLE"
    ],
    "content": "$\\cos\\frac{7}{6}\\pi \\sin\\left(-\\frac{4}{3}\\pi\\right) + \\cos\\left(-\\frac{5}{3}\\pi\\right)\\tan\\frac{5}{4}\\pi$의 값은? [4.3점]",
    "choices": [
      "$-\\frac{1}{4}$",
      "$\\frac{1}{4}$",
      "$\\frac{3}{4}$",
      "$\\frac{5}{4}$",
      "$\\frac{7}{4}$"
    ],
    "answer": "①",
    "solution": "각 변환 성질을 이용해 각 삼각함수의 값을 구하면\n\n\n$$\\begin{aligned} \\cos\\frac{7}{6}\\pi &= \\cos\\left(\\pi + \\frac{\\pi}{6}\\right) = -\\cos\\frac{\\pi}{6} = -\\frac{\\sqrt{3}}{2} \\\\ \\sin\\left(-\\frac{4}{3}\\pi\\right) &= -\\sin\\left(\\pi + \\frac{\\pi}{3}\\right) = \\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2} \\\\ \\cos\\left(-\\frac{5}{3}\\pi\\right) &= \\cos\\left(2\\pi - \\frac{\\pi}{3}\\right) = \\cos\\frac{\\pi}{3} = \\frac{1}{2} \\\\ \\tan\\frac{5}{4}\\pi &= \\tan\\left(\\pi + \\frac{\\pi}{4}\\right) = \\tan\\frac{\\pi}{4} = 1 \\end{aligned}$$\n\n\n이므로 주어진 식은\n\n\n$$\\left(-\\frac{\\sqrt{3}}{2}\\right)\\cdot\\frac{\\sqrt{3}}{2} + \\frac{1}{2}\\cdot 1 = -\\frac{3}{4} + \\frac{1}{2} = -\\frac{1}{4}$$\n\n\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 개의 호도법 특수각의 부호와 값을 모두 실수 없이 구해야 하는 기본 연산 문항이다.",
    "primaryMethod": "각 변환 성질로 네 특수각 삼각함수 값을 각각 구해 곱셈과 덧셈을 계산한다.",
    "decisiveStep": "(-sqrt(3)/2)(sqrt(3)/2) + (1/2)(1) = -1/4를 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "특수각의 삼각함수 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "각"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의성질",
        "대입"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_SYMMETRIC_EXPRESSION_EVALUATION",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 5.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-SYM-ROOTS"
    ],
    "content": "함수 $f(x) = \\sin\\frac{\\pi}{3}x$ ($x \\ge 0$)의 그래프와 직선 $y = \\frac{3}{5}$이 만나는 점의 $x$좌표를 작은 것부터 차례대로 $\\alpha, \\beta, \\gamma$라 할 때, $f(\\alpha + \\beta + \\gamma + 3) + f\\left(\\beta + \\gamma - \\frac{3}{2}\\right)$의 값은? [5.2점]",
    "choices": [
      "$\\frac{2}{5}$",
      "$\\frac{4}{5}$",
      "$\\frac{8}{5}$",
      "$2$",
      "$\\frac{12}{5}$"
    ],
    "answer": "③",
    "solution": "$f(x) = \\sin\\frac{\\pi}{3}x$의 주기는 $\\frac{2\\pi}{\\pi/3} = 6$이다.\n\n\n$x \\ge 0$에서 $y = f(x)$와 직선 $y = \\frac{3}{5}$이 만나는 점 중 $\\beta, \\gamma$는 직선 $x = \\frac{9}{2}$에 대하여 대칭이므로 $\\beta + \\gamma = 9$이다.\n\n\n따라서\n\n\n$$\\begin{aligned} f(\\alpha + \\beta + \\gamma + 3) &= f(\\alpha + 12) = f(\\alpha) = \\frac{3}{5} \\\\ f\\left(\\beta + \\gamma - \\frac{3}{2}\\right) &= f\\left(9 - \\frac{3}{2}\\right) = f\\left(\\frac{15}{2}\\right) = \\sin\\frac{5\\pi}{2} = 1 \\end{aligned}$$\n\n\n이므로 구하는 값은 $\\frac{3}{5} + 1 = \\frac{8}{5}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y=3/5와의 두 번째·세 번째 교점 beta, gamma의 대칭축이 x=9/2임을 찾아 주기성과 결합해야 한다.",
    "primaryMethod": "주기 6과 대칭축 x=9/2에 의한 대칭성 beta+gamma=9를 이용해 두 함숫값을 구한다.",
    "decisiveStep": "beta+gamma=9를 대입해 f(alpha+12)=f(alpha)=3/5와 f(15/2)=1을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프의 대칭성과 주기성",
      "l4": "교점의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각함수",
        "교점"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "대칭성",
        "주기"
      ],
      "condition": [
        "구간"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-041",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_SINE_HORIZONTAL_PHASE_INTERSECTION",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-PARAM-MIN"
    ],
    "content": "함수 $y = a\\sin(bx - c)$ ($a > 0, b > 0, c > 0$)의 그래프는 최댓값이 $5$, 최솟값이 $-5$이고, $x = \\frac{5\\pi}{4}$에서 최댓값을 갖고 그 다음으로 $x = \\frac{13\\pi}{4}$에서 최솟값을 갖는다. 이때 $abc$의 최솟값은? [5.0점]",
    "choices": [
      "$\\frac{\\pi}{8}$",
      "$\\frac{5\\pi}{16}$",
      "$\\frac{5\\pi}{8}$",
      "$\\frac{5\\pi}{4}$",
      "$\\frac{5\\pi}{2}$"
    ],
    "answer": "②",
    "solution": "최댓값이 $5$, 최솟값이 $-5$이고 $a > 0$이므로 $a = 5$이다.\n\n\n최댓값의 위치 $x = \\frac{5\\pi}{4}$와 바로 다음 최솟값의 위치 $x = \\frac{13\\pi}{4}$ 사이의 거리가 주기의 절반이므로\n\n\n$$\\frac{T}{2} = \\frac{13\\pi}{4} - \\frac{5\\pi}{4} = 2\\pi \\implies T = 4\\pi$$\n\n\n이다. $b > 0$이므로 $\\frac{2\\pi}{b} = 4\\pi \\implies b = \\frac{1}{2}$이다.\n\n\n$x = \\frac{5\\pi}{4}$에서 최댓값 $5$를 가지므로\n\n\n$$\\sin\\left(\\frac{1}{2}\\cdot\\frac{5\\pi}{4} - c\\right) = 1 \\implies \\frac{5\\pi}{8} - c = \\frac{\\pi}{2} + 2k\\pi \\quad (k\\text{는 정수})$$\n\n\n이다. 따라서 $c = \\frac{\\pi}{8} - 2k\\pi$이고 $c > 0$인 $c$의 최솟값은 $k = 0$일 때 $\\frac{\\pi}{8}$이다.\n\n\n그러므로 $abc$의 최솟값은 $5 \\times \\frac{1}{2} \\times \\frac{\\pi}{8} = \\frac{5\\pi}{16}$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기와 진폭을 먼저 결정한 뒤 위상 c>0의 최솟값을 일반각에서 찾아야 한다.",
    "primaryMethod": "최댓값·최솟값 위치 차로 주기 4pi와 b=1/2을 구하고 위상 조건으로 양수 c의 최솟값 pi/8을 찾는다.",
    "decisiveStep": "5pi/8 - c = pi/2 + 2k*pi에서 양수 c의 최솟값 pi/8을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "계수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각함수",
        "최댓값",
        "최솟값"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "주기",
        "대입"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "BINDING_GAP",
    "rpmPrimaryRecordId": "H2-M1-RPM-039",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_GRAPH",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 5.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-QUAD-COORD"
    ],
    "content": "$1$보다 큰 실수 $a$에 대하여 함수 $y = a^x + 1$의 그래프가 $y$축과 만나는 점을 $\\mathrm{A}$라 하고, 함수 $y = \\log_a(x - 2)$의 그래프가 $x$축과 만나는 점을 $\\mathrm{B}$라 하자. 점 $\\mathrm{A}$를 지나고 $y$축에 수직인 직선이 함수 $y = \\log_a(x - 2)$의 그래프와 만나는 점을 $\\mathrm{C}$, 점 $\\mathrm{B}$를 지나고 $x$축에 수직인 직선이 함수 $y = a^x + 1$의 그래프와 만나는 점을 $\\mathrm{D}$라 하자. 사각형 $\\mathrm{ABCD}$의 넓이가 $27$일 때, $\\overline{\\mathrm{CD}}^2$의 값은? [5.3점]",
    "choices": [
      "$58$",
      "$60$",
      "$62$",
      "$64$",
      "$66$"
    ],
    "answer": "①",
    "solution": "네 점의 좌표를 차례로 구하면\n\n\n* $\\mathrm{A}$: $x = 0$일 때 $y = a^0 + 1 = 2$이므로 $\\mathrm{A}(0, 2)$\n* $\\mathrm{B}$: $y = 0$일 때 $x - 2 = 1 \\implies x = 3$이므로 $\\mathrm{B}(3, 0)$\n* $\\mathrm{C}$: $y = 2 = \\log_a(x - 2) \\implies x = a^2 + 2$이므로 $\\mathrm{C}(a^2 + 2, 2)$\n* $\\mathrm{D}$: $x = 3$일 때 $y = a^3 + 1$이므로 $\\mathrm{D}(3, a^3 + 1)$\n\n\n선분 $\\mathrm{AC}$는 $x$축에 평행하고 선분 $\\mathrm{BD}$는 $y$축에 평행하므로 두 대각선 $\\mathrm{AC}$와 $\\mathrm{BD}$는 서로 수직이다. 따라서 사각형 $\\mathrm{ABCD}$의 넓이는\n\n\n$$\\frac{1}{2}\\overline{\\mathrm{AC}}\\cdot\\overline{\\mathrm{BD}} = \\frac{1}{2}(a^2 + 2)(a^3 + 1) = 27 \\implies (a^2 + 2)(a^3 + 1) = 54$$\n\n\n이다. $a > 1$일 때 $(a^2 + 2)(a^3 + 1)$은 증가함수이고 $a = 2$일 때 $(4 + 2)(8 + 1) = 54$이므로 $a = 2$이다.\n\n\n따라서 $\\mathrm{C}(6, 2)$, $\\mathrm{D}(3, 9)$이므로\n\n\n$$\\overline{\\mathrm{CD}}^2 = (6 - 3)^2 + (2 - 9)^2 = 9 + 49 = 58$$\n\n\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 점의 좌표를 모두 미지수 a로 표현한 뒤 대각선 직교 성질로 넓이 방정식을 세워야 하는 상 난도 문항이다.",
    "primaryMethod": "네 꼭짓점 A, B, C, D의 좌표를 a로 나타내고 수직인 두 대각선 AC, BD의 곱으로 넓이 방정식을 풀어 a=2를 구한다.",
    "decisiveStep": "(a^2+2)(a^3+1)=54에서 단조증가성을 이용해 유일한 해 a=2를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "좌표와 도형"
    },
    "crossConceptKeys": [
      "CC_EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "점"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "대입",
        "넓이"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서술형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ-INT"
    ],
    "content": "<서술형 1> $\\log_2(x - 1) + \\log_2(x - 3) \\le 2 + \\frac{2}{\\log_3 2}$를 만족시키는 모든 정수 $x$의 값의 합을 구하시오. [6점]",
    "choices": [],
    "answer": "$30$",
    "solution": "로그의 진수 조건에 의하여 $x - 1 > 0$이고 $x - 3 > 0$이므로 $x > 3$이다.\n\n\n우변을 밑이 $2$인 로그로 정리하면\n\n\n$$2 + \\frac{2}{\\log_3 2} = 2 + 2\\log_2 3 = \\log_2 4 + \\log_2 9 = \\log_2 36$$\n\n\n이다. 밑 $2 > 1$이므로 주어진 부등식은\n\n\n$$(x - 1)(x - 3) \\le 36 \\implies x^2 - 4x - 33 \\le 0$$\n\n\n이다. $x = 2 \\pm \\sqrt{37}$이고 $6 < \\sqrt{37} < 7$이므로 $2 - \\sqrt{37} < 0$, $8 < 2 + \\sqrt{37} < 9$이다.\n\n\n진수 조건 $x > 3$과 공통인 정수 $x$는 $4, 5, 6, 7, 8$이므로 그 합은\n\n\n$$4 + 5 + 6 + 7 + 8 = 30$$\n\n\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건, 역수 밑변환, 인수분해되지 않는 이차부등식의 근사 판정을 모두 거쳐야 하는 서술형이다.",
    "primaryMethod": "진수 조건 x>3을 구하고 우변을 log_2 36으로 고쳐 이차부등식 (x-1)(x-3)<=36의 정수 해를 합산한다.",
    "decisiveStep": "근의 공식 2+sqrt(37)의 정수 부분을 어림해 4,5,6,7,8을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "로그부등식의 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "밑변환",
        "이차부등식"
      ],
      "condition": [
        "진수조건",
        "정수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-025",
    "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
    "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서술형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-ABS-TRIG-EQ"
    ],
    "content": "<서술형 2> $0 < \\theta \\le 2\\pi$인 $\\theta$에 대하여 $\\sqrt{1 - 2\\sin\\theta\\cos\\theta} - \\sqrt{1 - \\sin^2\\theta} = \\sin\\theta$를 만족시키는 모든 $\\theta$의 값의 범위가 $a\\pi \\le \\theta \\le b\\pi$일 때, $4(a + b)$의 값을 구하시오. (단, $a, b$는 상수이고, $\\theta \\ne 2\\pi$이다.) [7점]",
    "choices": [],
    "answer": "$7$",
    "solution": "$1 - 2\\sin\\theta\\cos\\theta = (\\sin\\theta - \\cos\\theta)^2$이고 $1 - \\sin^2\\theta = \\cos^2\\theta$이므로 주어진 식은\n\n\n$$|\\sin\\theta - \\cos\\theta| - |\\cos\\theta| = \\sin\\theta \\iff |\\sin\\theta - \\cos\\theta| = \\sin\\theta + |\\cos\\theta|$$\n\n\n이다. $0 < \\theta < 2\\pi$에서 구간을 나누어 확인하면\n\n\n* $0 < \\theta < \\frac{\\pi}{2}$: $\\sin\\theta > 0, \\cos\\theta > 0$이므로 $|\\sin\\theta - \\cos\\theta| < \\sin\\theta + \\cos\\theta$가 되어 성립하지 않는다.\n* $\\frac{\\pi}{2} \\le \\theta \\le \\pi$: $\\sin\\theta \\ge 0, \\cos\\theta \\le 0$이므로 $\\sin\\theta - \\cos\\theta \\ge 0$이고 우변도 $\\sin\\theta - \\cos\\theta$이므로 항상 성립한다.\n* $\\pi < \\theta \\le \\frac{3\\pi}{2}$: $\\cos\\theta \\le 0$이므로 우변은 $\\sin\\theta - \\cos\\theta$이다. 따라서 $\\sin\\theta - \\cos\\theta \\ge 0$, 즉 $\\sin\\theta \\ge \\cos\\theta$일 때 성립하므로 $\\pi < \\theta \\le \\frac{5\\pi}{4}$이다.\n* $\\frac{3\\pi}{2} < \\theta < 2\\pi$: $\\sin\\theta < 0, \\cos\\theta > 0$이므로 좌변은 $\\cos\\theta - \\sin\\theta > \\sin\\theta + \\cos\\theta$가 되어 성립하지 않는다.\n\n\n따라서 구하는 범위는 $\\frac{1}{2}\\pi \\le \\theta \\le \\frac{5}{4}\\pi$이므로 $a = \\frac{1}{2}$, $b = \\frac{5}{4}$이고\n\n\n$$4(a + b) = 4\\left(\\frac{1}{2} + \\frac{5}{4}\\right) = 7$$\n\n\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 절댓값 삼각방정식을 네 사분면으로 나누어 각 부호와 sin>=cos 조건을 빠짐없이 판별해야 하는 최고난도 서술형이다.",
    "primaryMethod": "근호 안을 완전제곱식으로 고쳐 |sin theta - cos theta| = sin theta + |cos theta|로 만든 뒤 사분면별로 해를 구한다.",
    "decisiveStep": "제3사분면에서 sin theta >= cos theta 조건에 의해 pi < theta <= 5pi/4가 성립함을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "삼각부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "삼각함수",
        "구간"
      ],
      "goal": [
        "범위",
        "식의값"
      ],
      "method": [
        "경우분류",
        "사분면"
      ],
      "condition": [
        "구간"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_INEQUALITY",
    "templateKey": "TPL_TRIGONOMETRIC_INEQUALITY_INTERVAL_SOLVE",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각부등식"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서술형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-TRI-AREA"
    ],
    "content": "<서술형 3> 양수 $a$에 대하여 세 점 $\\mathrm{P}(a - 1, 2^{a-1})$, $\\mathrm{Q}(a, 4^a)$, $\\mathrm{R}(a + 1, 2^{a+1})$을 꼭짓점으로 하는 삼각형 $\\mathrm{PQR}$의 넓이가 $54$일 때, $a$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$3$",
    "solution": "$t = 2^a$이라 두면 $a > 0$이므로 $t > 1$이다. 세 점의 좌표는\n\n\n$$\\mathrm{P}\\left(a - 1, \\frac{t}{2}\\right), \\quad \\mathrm{Q}(a, t^2), \\quad \\mathrm{R}(a + 1, 2t)$$\n\n\n이다. 선분 $\\mathrm{PR}$의 중점의 $x$좌표가 $a$이므로 직선 $\\mathrm{PR}$과 직선 $x = a$의 교점 $\\mathrm{M}$의 $y$좌표는 $\\frac{\\frac{t}{2} + 2t}{2} = \\frac{5}{4}t$이다.\n\n\n$t > 1$이므로 $t^2 - \\frac{5}{4}t$의 절댓값을 씌운 세로 길이 $\\overline{\\mathrm{QM}} = \\left|t^2 - \\frac{5}{4}t\\right|$에 대하여 삼각형 $\\mathrm{PQR}$의 넓이는\n\n\n$$\\frac{1}{2} \\cdot \\overline{\\mathrm{QM}} \\cdot {(a + 1) - (a - 1)} = \\left|t^2 - \\frac{5}{4}t\\right| = 54$$\n\n\n이다.\n\n\n* $t^2 - \\frac{5}{4}t = 54$일 때: $4t^2 - 5t - 216 = 0 \\implies (t - 8)(4t + 27) = 0$. $t > 1$이므로 $t = 8$이다.\n* $t^2 - \\frac{5}{4}t = -54$일 때: $4t^2 - 5t + 216 = 0$의 판별식 $D = 25 - 3456 < 0$이므로 실근이 없다.\n\n\n따라서 $2^a = 8 = 2^3$이므로 $a = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 점의 x좌표가 등차수열을 이룸을 이용해 중점 세로 길이로 넓이를 깔끔하게 표현하고 이차방정식을 풀어야 한다.",
    "primaryMethod": "t=2^a>1로 치환하고 PR의 중점 M을 이용해 삼각형 PQR의 넓이 |t^2 - 5t/4| = 54를 풀어 t=8, a=3을 구한다.",
    "decisiveStep": "x=a에서의 세로 길이 |t^2 - 5t/4|가 곧 넓이 54임을 이용해 t=8을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "그래프와 도형의 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "삼각형",
        "넓이"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "치환",
        "넓이"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_FUNCTION_GRAPH_GEOMETRY_DERIVATION",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  }
];
