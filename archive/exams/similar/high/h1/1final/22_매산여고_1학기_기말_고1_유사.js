/* 2022학년도 매산여고 고1 1학기 기말고사 유사시험지 */
window.examTitle = "22_매산여고_1학기_기말_고1_유사";
window.examDisplayTitle = "22_매산여고_1학기_기말_고1_유사";
window.examMeta = {
  "stem": "22_매산여고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/22_매산여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-21"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "그래프를 이용한 해"
    ],
    "content": "이차부등식 $x^2-2(k-1)x+k+5\\ge 0$이 모든 실수 $x$에 대하여 성립하도록 하는 정수 $k$의 개수는? [3.7점]",
    "choices": [
      "$8$",
      "$6$",
      "$5$",
      "$4$",
      "$3$"
    ],
    "answer": "②",
    "solution": "이차부등식 $x^2-2(k-1)x+k+5\\ge 0$이 모든 실수 $x$에 대하여 성립하려면 판별식 $D\\le 0$이어야 한다. $\\dfrac{D}{4} = (k-1)^2 - (k+5) = k^2 - 3k - 4 = (k-4)(k+1) \\le 0$ $-1 \\le k \\le 4$이므로 정수 $k$는 $-1, 0, 1, 2, 3, 4$의 $6$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "판별식 $D\\le 0$ 조건을 세우고 $k$에 대한 이차부등식을 풀어 정수 개수를 세는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "아래로 볼록한 이차식이 모든 실수 $x$에 대하여 $0$ 이상일 조건 $\\dfrac{D}{4}\\le 0$을 풀어 정수 $k$의 개수를 구한다.",
    "decisiveStep": "$D/4=(k-1)^2-(k+5)\\le 0$을 인수분해해 $-1\\le k\\le 4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "정수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식 $D\\le 0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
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
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "평행"
    ],
    "content": "두 직선 $ax+3y+1=0$, $x+(a+2)y+1=0$이 수직일 때와 평행할 때의 $a$의 값을 각각 구하여 더한 값은? [3.7점]",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{5}{2}$",
      "$-\\dfrac{7}{2}$",
      "$-\\dfrac{9}{2}$",
      "$-\\dfrac{11}{2}$"
    ],
    "answer": "④",
    "solution": "(1) 두 직선이 수직일 때: $a\\cdot 1 + 3(a+2) = 0 \\implies 4a+6=0 \\implies a = -\\dfrac{3}{2}$ (2) 두 직선이 평행할 때: $\\dfrac{a}{1} = \\dfrac{3}{a+2} \\ne \\dfrac{1}{1}$ $a(a+2)=3 \\implies a^2+2a-3=(a-1)(a+3)=0 \\implies a=1$ 또는 $a=-3$ $a=1$이면 두 직선이 일치하므로 평행할 때의 값은 $a=-3$이다. 따라서 구하는 합은 $-\\dfrac{3}{2} + (-3) = -\\dfrac{9}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 위치 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 수직 조건과 평행(일치 제외) 조건을 모두 적용해야 하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "일반형 두 직선의 수직 조건 $a_1a_2+b_1b_2=0$과 평행 조건 $\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}\\ne\\dfrac{c_1}{c_2}$을 각각 풀어 일치하는 $a=1$을 제외한다.",
    "decisiveStep": "평행 조건에서 나온 $a=1, -3$ 중 두 직선이 일치하는 $a=1$을 제외한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "평행"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-PARALLEL_PERPENDICULAR에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "더한 값은?"
          }
        ],
        "method": [
          {
            "term": "계수",
            "quote": "$\\dfrac{a}{1} = \\dfrac{3}{a+2} \\ne \\dfrac{1}{1}$",
            "evidenceType": "IMPLIED",
            "justification": "일반형 두 직선의 계수 비로 평행과 수직 조건을 판정한다."
          }
        ],
        "condition": [
          {
            "term": "평행",
            "quote": "평행할 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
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
    "category": "원의 방정식 > 원과 직선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원과 직선",
      "교점 개수"
    ],
    "content": "원 $(x-4)^2+(y+1)^2=17$과 직선 $y=\\dfrac{x+k}{4}$이 서로 다른 두 점에서 만날 때, 상수 $k$의 값의 범위는? [3.7점]",
    "choices": [
      "$-25<k<9$",
      "$-17<k<17$",
      "$-9<k<25$",
      "$-23<k<11$",
      "$-26<k<8$"
    ],
    "answer": "①",
    "solution": "직선 $y=\\dfrac{x+k}{4}$은 $x-4y+k=0$이다. 원의 중심 $(4,-1)$과 직선 $x-4y+k=0$ 사이의 거리 $d$가 반지름 $\\sqrt{17}$보다 작아야 하므로 $d = \\dfrac{|4 - 4(-1) + k|}{\\sqrt{1^2+(-4)^2}} = \\dfrac{|k+8|}{\\sqrt{17}} < \\sqrt{17}$ $|k+8| < 17 \\implies -17 < k+8 < 17 \\implies -25 < k < 9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원과 직선이 두 점에서 만날 조건을 점과 직선 사이의 거리 부등식으로 푸는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "원의 중심 $(4,-1)$과 직선 $x-4y+k=0$ 사이의 거리가 반지름 $\\sqrt{17}$보다 작다는 부등식을 푼다.",
    "decisiveStep": "$\\dfrac{|k+8|}{\\sqrt{17}} < \\sqrt{17}$을 절댓값 부등식 $|k+8|<17$로 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-INTERSECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "범위",
            "quote": "상수 $k$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "원의 중심 $(4,-1)$과 직선 $x-4y+k=0$ 사이의 거리 $d$",
            "evidenceType": "IMPLIED",
            "justification": "중심과 직선 사이의 거리가 반지름보다 작음을 이용한다."
          }
        ],
        "condition": [
          {
            "term": "교점",
            "quote": "서로 다른 두 점에서 만날 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "복소수 근",
      "허근"
    ],
    "content": "삼차방정식 $x^3=-1$의 한 허근을 $\\omega$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [3.9점] ㄱ. $\\omega^6=1$ ㄴ. $\\dfrac{1}{\\omega}-\\left(\\dfrac{1}{\\omega}\\right)^2=\\dfrac{1}{\\omega}-\\left(\\dfrac{1}{\\overline{\\omega}}\\right)^2$ ㄷ. $\\omega+\\dfrac{1}{\\omega}=1$ ㄹ. $\\omega^2=-\\overline{\\omega}$ ㅁ. $(\\omega-1)^n=\\left(\\dfrac{\\overline{\\omega}}{\\omega+\\overline{\\omega}}\\right)^n$을 만족시키는 $150$ 이하의 자연수 $n$의 개수는 $75$이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ, ㅁ",
      "ㄴ, ㄷ, ㄹ, ㅁ",
      "ㄱ, ㄴ, ㄹ, ㅁ"
    ],
    "answer": "③",
    "solution": "$x^3+1=(x+1)(x^2-x+1)=0$의 허근 $\\omega$에 대하여 $\\omega^3=-1,; \\omega^2-\\omega+1=0,; \\omega+\\overline{\\omega}=1,; \\omega\\overline{\\omega}=1$이다. ㄱ. $\\omega^6 = (\\omega^3)^2 = (-1)^2 = 1$ (참) ㄴ. $\\omega\\overline{\\omega}=1$에서 $\\dfrac{1}{\\omega}=\\overline{\\omega},; \\dfrac{1}{\\overline{\\omega}}=\\omega$이므로 우변은 $\\overline{\\omega}-\\omega^2$이고 좌변은 $\\overline{\\omega}-\\overline{\\omega}^2$이다. $\\omega^2\\ne\\overline{\\omega}^2$이므로 거짓. ㄷ. $\\omega+\\dfrac{1}{\\omega} = \\omega+\\overline{\\omega} = 1$ (참) ㄹ. $\\omega^2 = \\omega-1 = -\\overline{\\omega}$ (참) ㅁ. $\\omega-1 = \\omega^2$이고 $\\dfrac{\\overline{\\omega}}{\\omega+\\overline{\\omega}} = \\overline{\\omega} = \\dfrac{1}{\\omega} = -\\omega^2$이므로 $(\\omega^2)^n = (-\\omega^2)^n$이 되려면 $n$은 짝수이어야 한다. $150$ 이하의 짝수는 $75$개이다. (참) 따라서 옳은 것은 ㄱ, ㄷ, ㄹ, ㅁ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 근 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=-1$ 허근의 대수적·켤레 성질과 거듭제곱 주기성을 종합적으로 검증하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$x^3=-1$의 허근 성질 $\\omega^3=-1,\\; \\omega^2-\\omega+1=0,\\; \\omega+\\overline{\\omega}=1,\\; \\omega\\overline{\\omega}=1$을 이용해 5개 보기의 참·거짓을 판별한다.",
    "decisiveStep": "ㅁ의 식을 $(\\omega^2)^n=(-\\omega^2)^n$으로 변형해 $n$이 짝수일 조건을 도출한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-04-COMPLEX_ROOT에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-07"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "자연수 $n$의 개수는 $75$이다."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$x^3+1=(x+1)(x^2-x+1)=0$",
            "evidenceType": "IMPLIED",
            "justification": "삼차방정식을 인수분해하여 허근의 관계식을 얻는다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.9,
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
      "해의 범위"
    ],
    "content": "어느 동아리 회원들이 긴 의자에 앉을 때, 한 의자에 $4$명씩 앉으면 $7$명이 남고, $5$명씩 앉으면 의자가 $2$개 남는다고 한다. 이 동아리 회원이 $75$명을 넘지 않을 때, 회원 수는? [3.9점]",
    "choices": [
      "$71$",
      "$72$",
      "$73$",
      "$74$",
      "$75$"
    ],
    "answer": "⑤",
    "solution": "긴 의자의 개수를 $x$라 하면 회원 수는 $4x+7$명이다. $5$명씩 앉았을 때 의자가 $2$개 남으므로 마지막으로 사용된 의자에는 $1$명 이상 $5$명 이하가 앉는다. $5(x-3)+1 \\le 4x+7 \\le 5(x-2)$ $5x-14 \\le 4x+7 \\le 5x-10 \\implies 17 \\le x \\le 21$ 또한 $4x+7 \\le 75 \\implies 4x \\le 68 \\implies x \\le 17$ 따라서 $x=17$이고, 회원 수는 $4(17)+7 = 75$명이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "문장제 의자·인원 조건을 연립일차부등식으로 세워 유일한 정수 $x$를 찾는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "의자 개수 $x$를 미지수로 두고 남는 의자 조건을 연립일차부등식 $5(x-3)+1\\le 4x+7\\le 5(x-2)$로 세워 상한 조건과 결합한다.",
    "decisiveStep": "의자 $2$개가 남는다는 조건을 $5(x-3)+1 \\le 4x+7 \\le 5(x-2)$로 부등식화한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-SYSTEM_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "회원 수는?"
          }
        ],
        "method": [
          {
            "term": "연립일차부등식",
            "quote": "$5(x-3)+1 \\le 4x+7 \\le 5(x-2)$",
            "evidenceType": "IMPLIED",
            "justification": "마지막 사용 의자에 앉는 인원 범위를 연립일차부등식으로 세운다."
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "quote": "$75$명을 넘지 않을 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "rpmPrimaryRecordId": "H1-RPM-046",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "거리 공식"
    ],
    "content": "두 직선 $3x+4y-9=0$, $4x-3y-5=0$이 이루는 각을 이등분하는 직선 중에서 기울기가 양수인 직선의 방정식은? [3.9점]",
    "choices": [
      "$x+7y-4=0$",
      "$x-7y+4=0$",
      "$x-7y-4=0$",
      "$7x+y-14=0$",
      "$7x-y-14=0$"
    ],
    "answer": "②",
    "solution": "각의 이등분선 위의 점 $(x,y)$에서 두 직선까지의 거리가 같으므로 $\\dfrac{|3x+4y-9|}{\\sqrt{3^2+4^2}} = \\dfrac{|4x-3y-5|}{\\sqrt{4^2+(-3)^2}}$ $|3x+4y-9| = |4x-3y-5|$ (i) $3x+4y-9 = 4x-3y-5 \\implies x-7y+4=0$ (기울기 $\\dfrac{1}{7}>0$) (ii) $3x+4y-9 = -(4x-3y-5) \\implies 7x+y-14=0$ (기울기 $-7<0$) 따라서 기울기가 양수인 직선의 방정식은 $x-7y+4=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각의 이등분선 자취식을 세우고 기울기 부호 조건으로 하나를 선택하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "두 직선으로부터의 거리가 같은 점의 자취 $|3x+4y-9|=|4x-3y-5|$를 풀어 기울기가 양수인 직선을 선택한다.",
    "decisiveStep": "두 직선의 식의 합과 차로 얻은 두 이등분선 중 기울기가 양수인 식을 고른다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-DISTANCE_ANGLE에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "방정식",
            "quote": "직선의 방정식은?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "두 직선까지의 거리가 같으므로",
            "evidenceType": "IMPLIED",
            "justification": "점과 직선 사이의 거리 공식을 같게 두어 각의 이등분선을 구한다."
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "quote": "기울기가 양수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "근의 위치와 해"
    ],
    "content": "연립부등식 $\\begin{cases} x^2-6x+5>0 \\\\ x^2-2ax+2a-1\\le 0 \\end{cases}$의 해 중에서 정수가 $3$개일 때, 실수 $a$의 값의 범위는? [4.1점]",
    "choices": [
      "$\\dfrac{9}{2}<a\\le 5$ 또는 $-1<a\\le -\\dfrac{1}{2}$",
      "$\\dfrac{9}{2}\\le a<5$",
      "$-1<a\\le -\\dfrac{1}{2}$",
      "$\\dfrac{9}{2}\\le a<5$ 또는 $-1<a\\le -\\dfrac{1}{2}$",
      "$\\dfrac{9}{2}<a\\le 5$ 또는 $-1\\le a<-\\dfrac{1}{2}$"
    ],
    "answer": "④",
    "solution": "첫째 부등식: $(x-1)(x-5)>0 \\implies x<1$ 또는 $x>5$ 둘째 부등식: $(x-1)(x-(2a-1))\\le 0$ (i) $2a-1\\ge 1$ ($a\\ge 1$)일 때, $1\\le x\\le 2a-1$이므로 공통부분은 $5<x\\le 2a-1$이다. 정수가 $6,7,8$의 $3$개이려면 $8 \\le 2a-1 < 9 \\implies \\dfrac{9}{2} \\le a < 5$ (ii) $2a-1<1$ ($a<1$)일 때, $2a-1\\le x\\le 1$이므로 공통부분은 $2a-1\\le x<1$이다. 정수가 $0,-1,-2$의 $3$개이려면 $-3 < 2a-1 \\le -2 \\implies -1 < a \\le -\\dfrac{1}{2}$ 따라서 $\\dfrac{9}{2}\\le a<5$ 또는 $-1<a\\le -\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B34",
    "difficultyReason": "매개변수 근의 대소 분기와 양쪽 경계의 등호 포함 여부를 정확히 판정해야 하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "문자 근 $2a-1$과 $1$의 대소 관계에 따라 두 경우($a\\ge 1,\\; a<1$)로 나누고 각 경우마다 정수해가 $3$개가 되는 등호 경계를 판정한다.",
    "decisiveStep": "$2a-1$과 $1$의 대소로 두 경우를 나누어 $8\\le 2a-1<9$와 $-3<2a-1\\le -2$를 각각 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "범위",
            "quote": "실수 $a$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$(x-1)(x-5)>0",
            "evidenceType": "IMPLIED",
            "justification": "두 이차식을 인수분해하여 $2a-1$과 $1$의 위치에 따라 경우를 나눈다."
          }
        ],
        "condition": [
          {
            "term": "개수",
            "quote": "정수가 $3$개일 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분·외분",
      "내분점"
    ],
    "content": "네 점 $A(2,0)$, $B(6,0)$, $C(2,6)$, $D(0,4)$를 꼭짓점으로 하는 사각형 $ABCD$에서 선분 $CB$를 $1:2$로 내분하는 점을 지나는 직선 $l$이 사각형 $ABCD$의 넓이를 이등분한다. 직선 $l$이 선분 $AD$와 만나는 점의 좌표가 $(a,b)$일 때, $a+b$의 값은? [4.1점]",
    "choices": [
      "$\\dfrac{19}{10}$",
      "$2$",
      "$\\dfrac{21}{10}$",
      "$\\dfrac{11}{5}$",
      "$\\dfrac{23}{10}$"
    ],
    "answer": "⑤",
    "solution": "사각형 $ABCD$의 넓이는 두 삼각형으로 나누어 구한다.\n$[ABC]=\\dfrac12\\times4\\times6=12$,\n$[ACD]=\\dfrac12\\times6\\times2=6$이므로 전체 넓이는 $18$이고 그 절반은 $9$이다.\n선분 $CB$를 $1:2$로 내분하는 점은\n$P=\\left(\\dfrac{6+2\\cdot2}{3},\\dfrac{0+2\\cdot6}{3}\\right)=\\left(10/3,4\\right)$이다.\n직선 $AD$는 $2x+y-4=0$이므로 교점 $Q(a,b)$에서 $b=4-2a$, $0\\le a\\le2$이다.\n$[ABP]=\\dfrac12\\times4\\times4=8$이므로\n$[ABPQ]=9$가 되려면 $[APQ]=1$이어야 한다.\n\n삼각형 $APQ$의 밑변을 $AQ$로 잡는다.\n$AQ=\\sqrt{(a-2)^2+(4-2a)^2}=(2-a)\\sqrt5$이다.\n점 $P(10/3,4)$에서 직선 $AD$까지의 높이는\n$\\dfrac{|2\\cdot(10/3)+4-4|}{\\sqrt{2^2+1^2}}=\\dfrac{20}{3\\sqrt5}$이다.\n따라서 $[APQ]=\\dfrac12\\times(2-a)\\sqrt5\\times\\dfrac{20}{3\\sqrt5}=\\dfrac{10}{3}(2-a)$이다.\n$\\dfrac{10}{3}(2-a)=1$에서 $a=17/10$이다.\n$b=4-2a=3/5$이므로 $a+b=17/10+6/10=23/10$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "사각형 ABCD 내부 내분점을 통과하며 넓이를 이등분하는 직선 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q08"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B34",
    "difficultyReason": "사각형 넓이 분할, 내분점 좌표 계산, 선분 위 점의 넓이 방정식 풀이를 결합한 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "사각형 $ABCD$의 넓이 $18$의 절반 $9$와 내분점 $P\\left(\\dfrac{10}{3},4\\right)$을 구한 뒤, 사각형 $ABPQ$를 $\\triangle ABP + \\triangle APQ$로 분할해 $Q$의 좌표를 구한다.",
    "decisiveStep": "사각형 $ABPQ$의 넓이 $9$에서 $\\triangle ABP=8$을 빼 $\\triangle APQ=1$ 방정식을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-GEOMETRY_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "내분",
            "quote": "선분 $CB$를 $1:2$로 내분하는 점",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "quote": "사각형 $ABCD$의 넓이를 이등분"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_매산여고_1학기_기말_고1_유사/q8-solution.plan.json",
    "solutionImage": "assets/images/22_매산여고_1학기_기말_고1_유사/q8-solution.svg",
    "solutionImageSize": "full"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분·외분",
      "외분점"
    ],
    "content": "두 점 $A(-2,1)$, $B(6,5)$와 직선 $AB$ 위의 점 $P$에 대하여 삼각형 $OBP$의 넓이가 삼각형 $OAP$의 넓이의 $3$배가 되도록 하는 두 점 $P$를 각각 $P_1, P_2$라 할 때, 선분 $P_1P_2$의 길이는? (단, $O$는 원점이다.) [4.1점]",
    "choices": [
      "$2\\sqrt{5}$",
      "$\\dfrac{5\\sqrt{5}}{2}$",
      "$3\\sqrt{5}$",
      "$\\dfrac{7\\sqrt{5}}{2}$",
      "$4\\sqrt{5}$"
    ],
    "answer": "③",
    "solution": "두 삼각형 $OBP$와 $OAP$는 원점 $O$에서 직선 $AB$까지의 높이가 같으므로 넓이의 비가 밑변의 길이 비와 같다. $\\triangle OBP = 3\\triangle OAP \\implies \\overline{BP} : \\overline{AP} = 3 : 1$ (i) $P_1$이 선분 $AB$ 위에 있을 때: $\\overline{AP_1} = \\dfrac{1}{4}\\overline{AB}$ (ii) $P_2$가 선분 $BA$의 연장선 위에 있을 때: $\\overline{AP_2} = \\dfrac{1}{2}\\overline{AB}$ (점 $A$의 반대쪽) 따라서 $\\overline{P_1P_2} = \\overline{AP_1} + \\overline{AP_2} = \\left(\\dfrac{1}{4}+\\dfrac{1}{2}\\right)\\overline{AB} = \\dfrac{3}{4}\\overline{AB}$ $\\overline{AB} = \\sqrt{(6-(-2))^2+(5-1)^2} = \\sqrt{64+16} = 4\\sqrt{5}$이므로 $\\overline{P_1P_2} = \\dfrac{3}{4}\\cdot 4\\sqrt{5} = 3\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분·외분 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비에서 내분·외분 두 점의 위치 관계를 파악하고 선분 길이를 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "높이가 같은 두 삼각형의 넓이 비를 길이 비 $\\overline{AP}:\\overline{BP}=1:3$으로 해석해 내분점 $P_1$과 외분점 $P_2$ 사이의 거리를 $\\overline{AB}$의 비율로 구한다.",
    "decisiveStep": "$\\overline{P_1P_2}=\\left(\\dfrac{1}{4}+\\dfrac{1}{2}\\right)\\overline{AB}$임을 이용해 좌표 없이 길이 비로 계산한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "외분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-GEOMETRY_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "길이",
            "quote": "선분 $P_1P_2$의 길이는?"
          }
        ],
        "method": [
          {
            "term": "내분",
            "quote": "선분 $AB$ 위에 있을 때",
            "evidenceType": "IMPLIED",
            "justification": "넓이 비 $3:1$로부터 내분점 $P_1$과 외분점 $P_2$의 위치 비율을 구한다."
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "quote": "넓이의 $3$배"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.6,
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
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "삼차·사차방정식",
      "치환형"
    ],
    "content": "$x$에 대한 사차방정식 $x^4-(3a+2)x^2+2a^2+a-3=0$의 서로 다른 실근의 개수를 $f(a)$라 할 때, $1\\le f(a)\\le 3$을 만족시키는 정수 $a$의 개수는? [4.6점]",
    "choices": [
      "$7$",
      "$6$",
      "$5$",
      "$4$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$x^2=t$라 하면 $t^2-(3a+2)t+(2a+3)(a-1)=0 \\implies (t-(2a+3))(t-(a-1))=0$ 즉, $x^2 = 2a+3$ 또는 $x^2 = a-1$이다. $1 \\le f(a) \\le 3$이 되려면 서로 다른 실근이 $4$개인 경우(두 값이 모두 양수이고 서로 다름)와 $0$개인 경우(두 값이 모두 음수)를 제외해야 한다. (i) $2a+3=0$ 또는 $a-1=0$: $a=1$일 때 $x^2=5$ 또는 $x^2=0$이므로 $f(1)=3$. (ii) $2a+3=a-1 \\implies a=-4$일 때 $x^2=-5$이므로 $f(-4)=0$ (제외). (iii) 한 값은 양수, 다른 값은 음수: $2a+3>0$이고 $a-1<0 \\implies -\\dfrac{3}{2} < a < 1$. 정수 $a=-1, 0$일 때 각각 $f(a)=2$. 따라서 $1\\le f(a)\\le 3$을 만족시키는 정수 $a$는 $-1, 0, 1$의 $3$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차·사차방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자 계수 복이차방정식의 두 근 부호·중근 여부에 따른 실근 개수 전수 분류를 요구하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "복이차식을 $t=x^2$으로 치환해 인수분해한 두 근 $2a+3,\\; a-1$의 부호와 일치 여부에 따라 실근 개수 $f(a)\\in\\{1,2,3\\}$인 정수 $a$를 구한다.",
    "decisiveStep": "$t=2a+3,\\; a-1$의 부호 조합별로 실근 개수를 분류한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-07-HIGHER_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-08"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "정수 $a$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "quote": "$x^2=t$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "복이차식을 $t=x^2$에 대한 이차방정식으로 치환해 인수분해한다."
          }
        ],
        "condition": [
          {
            "term": "실근",
            "quote": "서로 다른 실근의 개수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "rpmPrimaryRecordId": "H1-RPM-040",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "함수 $f(x)=x^2-7|x|+8$의 그래프와 직선 $y=x+k$가 서로 다른 네 점에서 만나도록 하는 정수 $k$의 개수는? [4.6점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "(i) $x\\ge 0$일 때: $x^2-7x+8 = x+k \\iff x^2-8x+8-k=0$ 이 방정식이 서로 다른 두 음이 아닌 실근을 가지려면 $x=0$에서 공유되지 않으면서 두 양근을 가져야 하므로(또는 $x=0$은 뒤에서 확인) 판별식 $D_1/4 = 16-(8-k) = k+8 > 0 \\implies k > -8$, 두 근의 곱 $8-k > 0 \\implies k < 8$. (ii) $x<0$일 때: $x^2+7x+8 = x+k \\iff x^2+6x+8-k=0$ 서로 다른 두 음근을 가지려면 판별식 $D_2/4 = 9-(8-k) = k+1 > 0 \\implies k > -1$, 두 근의 곱 $8-k > 0 \\implies k < 8$. (참고: $k=8$이면 $x=0$이 공통근이 되어 교점이 $3$개가 된다.) 따라서 $-1 < k < 8$이므로 정수 $k$는 $0, 1, 2, 3, 4, 5, 6, 7$의 $8$개이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "함수 f(x)=x^2-7|x|+8의 그래프와 직선 y=x+k가 서로 다른 네 점에서 만나는 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q11"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 이차함수와 직선이 4점에서 만날 조건을 구간별 실근 부호 판별로 풀어내는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "$x\\ge 0$과 $x<0$으로 구간을 나누어 직선 $y=x+k$와의 교점 방정식이 각각 양근 $2$개와 음근 $2$개를 가질 $k$의 조건을 연립한다.",
    "decisiveStep": "두 구간 모두에서 두 근의 곱 $8-k>0$과 판별식 $k+1>0$을 동시에 만족시키는 $k$ 범위를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-13-QUADRATIC_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "개수",
            "quote": "정수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식 $D_1/4 = 16-(8-k) = k+8 > 0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "quote": "서로 다른 네 점에서 만나도록"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 무게중심",
      "좌표 도형 활용"
    ],
    "content": "삼각형 $ABC$의 꼭짓점 $A$에서 그은 중선과 꼭짓점 $B$에서 그은 중선이 서로 수직으로 만나고, $\\overline{BC}=12$, $\\overline{AC}=16$이다. 꼭짓점 $A$에서 그은 중선의 길이를 $a$, 꼭짓점 $B$에서 그은 중선의 길이를 $b$, $\\overline{AB}$의 길이를 $c$라 할 때, $a^2+b^2-c^2$의 값은? [4.2점]",
    "choices": [
      "$120$",
      "$100$",
      "$90$",
      "$80$",
      "$60$"
    ],
    "answer": "②",
    "solution": "두 중선의 교점을 무게중심 $G$, 변 $BC, AC$의 중점을 각각 $M, N$이라 하자. $\\overline{AG}=\\dfrac{2}{3}a,; \\overline{GM}=\\dfrac{1}{3}a,; \\overline{BG}=\\dfrac{2}{3}b,; \\overline{GN}=\\dfrac{1}{3}b$이고 $\\angle AGB = 90^\\circ$이다. 직각삼각형 $AGN$과 $BGM$에서 피타고라스 정리에 의하여 $\\left(\\dfrac{2}{3}a\\right)^2 + \\left(\\dfrac{1}{3}b\\right)^2 = \\overline{AN}^2 = 8^2 = 64$ $\\left(\\dfrac{1}{3}a\\right)^2 + \\left(\\dfrac{2}{3}b\\right)^2 = \\overline{BM}^2 = 6^2 = 36$ 두 식을 변변 더하면 $\\dfrac{5}{9}(a^2+b^2) = 100 \\implies a^2+b^2 = 180$ 또한 직각삼각형 $ABG$에서 $c^2 = \\left(\\dfrac{2}{3}a\\right)^2 + \\left(\\dfrac{2}{3}b\\right)^2 = \\dfrac{4}{9}(a^2+b^2) = \\dfrac{4}{9}\\cdot 180 = 80$ 따라서 $a^2+b^2-c^2 = 180 - 80 = 100$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼각형 ABC의 두 중선이 서로 수직으로 만나는 평면기하 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q12"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직교하는 두 중선과 무게중심 $2:1$ 성질을 피타고라스 정리와 결합하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "무게중심이 중선을 $2:1$로 내분함을 이용해 직교하는 세 직각삼각형에서 피타고라스 정리 연립식을 세워 $a^2+b^2$과 $c^2$을 구한다.",
    "decisiveStep": "$\\dfrac{5}{9}(a^2+b^2)=8^2+6^2$으로 $a^2+b^2=180$을 바로 도출한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표 도형 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-TRIANGLE_CENTROID_AREA에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a^2+b^2-c^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "quote": "무게중심 $G$",
            "evidenceType": "IMPLIED",
            "justification": "무게중심이 중선을 $2:1$로 내분함을 이용해 직각삼각형 피타고라스 식을 세운다."
          }
        ],
        "condition": [
          {
            "term": "길이",
            "quote": "$\\overline{BC}=12$, $\\overline{AC}=16$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "rpmPrimaryRecordId": "H1-RPM-058",
    "problemTypeKey": "PT_COORD_CENTROID",
    "templateKey": "TPL_CENTROID_APPLICATION",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_매산여고_1학기_기말_고1_유사/q12-solution.plan.json",
    "solutionImage": "assets/images/22_매산여고_1학기_기말_고1_유사/q12-solution.svg",
    "solutionImageSize": "full"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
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
      "해의 범위"
    ],
    "content": "다음 중 부등식 $|2x+1|+2|x-2|<7$과 같은 해를 갖는 이차부등식은? [4.1점]",
    "choices": [
      "$2x^2-3x-5<0$",
      "$2x^2+3x-5<0$",
      "$2x^2-3x-5>0$",
      "$2x^2+3x-5>0$",
      "$2x^2-3x+5<0$"
    ],
    "answer": "①",
    "solution": "절댓값 안이 $0$이 되는 $x=-\\dfrac{1}{2},; 2$를 기준으로 구간을 나눈다. (i) $x < -\\dfrac{1}{2}$일 때: $-(2x+1)-2(x-2)<7 \\implies -4x+3<7 \\implies x>-1$. 따라서 $-1 < x < -\\dfrac{1}{2}$ (ii) $-\\dfrac{1}{2} \\le x < 2$일 때: $(2x+1)-2(x-2) = 5 < 7$ (항상 성립) (iii) $x \\ge 2$일 때: $(2x+1)+2(x-2)<7 \\implies 4x-3<7 \\implies x<\\dfrac{5}{2}$. 따라서 $2 \\le x < \\dfrac{5}{2}$ (i)~(iii)을 합하면 $-1 < x < \\dfrac{5}{2}$이므로 같은 해를 갖는 이차부등식은 $(x+1)(2x-5)<0 \\iff 2x^2-3x-5<0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "이중 절댓값 부등식의 3구간 풀이와 해 집합의 이차부등식 역작성을 결합한 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "절댓값 기호가 두 개인 부등식을 $x=-\\dfrac{1}{2},\\; 2$를 경계로 세 구간으로 나누어 해 $-1<x<\\dfrac{5}{2}$를 구하고 이를 이차부등식으로 바꾼다.",
    "decisiveStep": "세 구간의 해를 합쳐 $-1<x<\\dfrac{5}{2}$를 구한 뒤 $(x+1)(2x-5)<0$을 전개한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-SYSTEM_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "이차부등식",
            "quote": "같은 해를 갖는 이차부등식은?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "quote": "절댓값 안이 $0$이 되는 $x=-\\dfrac{1}{2},\\; 2$",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 안의 부호가 바뀌는 경계로 구간을 나누어 푼다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "도형의 넓이·최소거리"
    ],
    "content": "점 $P(1,2)$와 직선 $(k+1)x+ky-3k-3=0$ 사이의 거리가 최대일 때, 실수 $k$의 값과 거리의 최댓값의 곱은? [4.6점]",
    "choices": [
      "$-\\sqrt{2}$",
      "$-\\dfrac{\\sqrt{2}}{2}$",
      "$\\sqrt{2}$",
      "$2\\sqrt{2}$",
      "$3\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "주어진 직선을 $k$에 대하여 정리하면 $k(x+y-3)+(x-3)=0$이므로 $k$의 값에 관계없이 항상 정점 $A(3,0)$을 지난다. 점 $P(1,2)$에서 직선까지의 거리가 최대가 되는 때는 직선이 선분 $PA$와 수직일 때이므로, 거리의 최댓값은 선분 $PA$의 길이이다. $\\overline{PA} = \\sqrt{(3-1)^2+(0-2)^2} = \\sqrt{4+4} = 2\\sqrt{2}$ 선분 $PA$의 기울기가 $\\dfrac{0-2}{3-1} = -1$이므로 수직인 직선의 기울기는 $1$이다. $-\\dfrac{k+1}{k} = 1 \\implies k = -\\dfrac{1}{2}$ 따라서 구하는 곱은 $-\\dfrac{1}{2} \\times 2\\sqrt{2} = -\\sqrt{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정점을 지나는 직선족에서 점까지의 거리 최댓값이 정점 거리 $\\overline{PA}$이고 그때 수직임을 이용하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "직선이 항상 지나는 정점 $A(3,0)$을 찾고, 거리의 최댓값이 $\\overline{PA}=2\\sqrt{2}$이며 그때 직선이 선분 $PA$에 수직임을 이용해 $k$를 구한다.",
    "decisiveStep": "정점 $A(3,0)$을 구해 직선 기울기 $-\\dfrac{k+1}{k}$가 $PA$에 수직인 $1$임을 세운다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "도형의 넓이·최소거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-DISTANCE_ANGLE에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "곱",
            "quote": "최댓값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "quote": "$k$의 값에 관계없이 항상 정점 $A(3,0)$을 지난다",
            "evidenceType": "IMPLIED",
            "justification": "직선 식을 $k$에 대한 항등식으로 묶어 정점을 구한다."
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "quote": "거리의 최댓값"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분·외분",
      "내분점"
    ],
    "content": "수직선 위의 선분 $AB$를 $3:1$로 내분하는 점을 $P$, $3:1$로 외분하는 점을 $Q$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.2점] ㄱ. 점 $B$는 선분 $PQ$를 $1:2$로 내분하는 점이다. ㄴ. 점 $A$는 선분 $PQ$를 $1:3$으로 외분하는 점이다. ㄷ. 점 $P$는 선분 $AQ$의 중점이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "수직선 위에서 편의상 $A(0),; B(4)$라 두면 $P = \\dfrac{3\\cdot 4 + 1\\cdot 0}{3+1} = 3$, $; Q = \\dfrac{3\\cdot 4 - 1\\cdot 0}{3-1} = 6$이다. ㄱ. 선분 $PQ$를 $1:2$로 내분하는 점은 $\\dfrac{1\\cdot 6 + 2\\cdot 3}{1+2} = 4 = B$이므로 참이다. ㄴ. 선분 $PQ$를 $1:3$으로 외분하는 점은 $\\dfrac{1\\cdot 6 - 3\\cdot 3}{1-3} = \\dfrac{3}{2} \\ne 0$이므로 거짓이다. ㄷ. 선분 $AQ$의 중점은 $\\dfrac{0+6}{2} = 3 = P$이므로 참이다. 따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분·외분 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "선분의 내분점과 외분점의 위치 비율을 수직선 좌표화로 판별하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "수직선 위 두 점 $A(0), B(4)$를 기준 좌표로 잡아 내분점 $P(3)$과 외분점 $Q(6)$의 좌표를 구한 뒤 각 보기의 비를 검증한다.",
    "decisiveStep": "$A(0), B(4)$로 두어 $P(3), Q(6)$을 수치화한 뒤 내분·외분·중점 공식을 대조한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-GEOMETRY_APPLICATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "중점",
            "quote": "선분 $AQ$의 중점이다."
          }
        ],
        "method": [
          {
            "term": "좌표",
            "quote": "$A(0),\\; B(4)$라 두면",
            "evidenceType": "IMPLIED",
            "justification": "비율 관계 검증을 위해 구체적 수직선 좌표를 부여한다."
          }
        ],
        "condition": [
          {
            "term": "내분",
            "quote": "$3:1$로 내분하는 점"
          },
          {
            "term": "외분",
            "quote": "$3:1$로 외분하는 점"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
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
      "기울기가 주어진 접선"
    ],
    "content": "원 $(x+2)^2+(y-1)^2=2$에 접하는 직선 $l$의 기울기는 $-1$이고, $y$절편은 양수이다. 직선 $l$과 $x$축, $y$축에 동시에 접하는 원의 넓이가 최소일 때의 반지름의 길이를 $p+q\\sqrt{2}$라 할 때, $p+2q$의 값은? (단, $p,q$는 유리수이다.) [4.7점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "직선 $l$의 방정식을 $x+y-k=0$ ($k>0$)이라 하면 원의 중심 $(-2,1)$에서 직선 $l$까지의 거리가 반지름 $\\sqrt{2}$이므로 $\\dfrac{|-2+1-k|}{\\sqrt{2}} = \\sqrt{2} \\implies |k+1| = 2$ $k>0$이므로 $k=1$, 즉 직선 $l$의 방정식은 $x+y-1=0$이다. $x$축과 $y$축에 모두 접하는 반지름 $r$인 원의 중심 $(u,v)$는 $|u|=|v|=r$이다. 직선 $l$에도 접하므로 $|u+v-1|=\\sqrt{2}r$이다. 따라서 $1\\le |u|+|v|+|u+v-1|=(2+\\sqrt{2})r$이다. 이 하한은 중심이 $(r,r)$이고 $2r<1$일 때 달성된다. 중심 $(r,r)$에서 직선 $x+y-1=0$까지의 거리가 $r$이므로 $\\dfrac{|2r-1|}{\\sqrt{2}} = r$ 최소 반지름은 $2r<1$일 때이므로 $1-2r = \\sqrt{2}r \\implies r = \\dfrac{1}{2+\\sqrt{2}} = 1 - \\dfrac{1}{2}\\sqrt{2}$ 따라서 $p=1,; q=-\\dfrac{1}{2}$이므로 $p+2q = 1 + 2\\left(-\\dfrac{1}{2}\\right) = 0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기가 주어진 접선 결정과 축·직선 동시접원의 최소 반지름 판별을 결합한 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "기울기가 $-1$이고 $y$절편이 양수인 접선 $x+y-1=0$을 구한 뒤, 제1사분면 축 동시접원 $(r,r)$과 $l$의 접선 조건 $|2r-1|=\\sqrt{2}r$에서 최소 반지름을 구한다.",
    "decisiveStep": "축 동시접원 중 넓이가 최소인 경우는 $2r-1<0$인 제1사분면 내접원임을 파악해 $1-2r=\\sqrt{2}r$을 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "기울기가 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-TANGENT에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$p+2q$의 값은?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "원의 중심 $(-2,1)$에서 직선 $l$까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "접선 조건을 중심과 직선 사이의 거리가 반지름과 같음으로 푼다."
          }
        ],
        "condition": [
          {
            "term": "접선",
            "quote": "$x$축, $y$축에 동시에 접하는 원"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "거리 공식"
    ],
    "content": "원점 $O$와 세 점 $A(3,-4)$, $B(7,-1)$, $C(2,4)$를 꼭짓점으로 하는 사각형 $OABC$의 둘레 위에 있는 임의의 점 $(x,y)$에 대하여 $x^2+y^2-6x+9$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $2(M-m)$의 값은? [4.9점]",
    "choices": [
      "$21$",
      "$23$",
      "$24$",
      "$25$",
      "$27$"
    ],
    "answer": "④",
    "solution": "$x^2+y^2-6x+9 = (x-3)^2 + y^2$이므로 이 식의 값은 점 $P(x,y)$와 점 $D(3,0)$ 사이의 거리의 제곱 $\\overline{PD}^2$이다. (1) 최댓값 $M$: 먼저 각 변에서 가장 먼 점이 끝점 중 하나임을 확인한다.\n한 변을 포함하는 직선에 점 $D$에서 내린 수선의 발을 $H$라 하고, 그 변 위의 임의의 점을 $X$라 하자.\n피타고라스 정리에서 $DX^2=DH^2+HX^2$이다.\n$DH$는 일정하고, 선분 위의 $X$에 대한 $HX$의 최댓값은 두 끝점 중 $H$에서 더 먼 점에서 얻는다.\n이는 $H$가 선분 안에 있든 밖에 있든 성립한다.\n따라서 둘레 전체의 최댓값은 네 꼭짓점 중에서 얻는다.\n사각형 $OABC$의 네 꼭짓점까지의 거리의 제곱을 비교하면 $\\overline{DO}^2 = 9,; \\overline{DA}^2 = 16,; \\overline{DB}^2 = 4^2+(-1)^2 = 17,; \\overline{DC}^2 = (-1)^2+4^2 = 17$ 따라서 최댓값 $M = 17$이다. (2) 최솟값 $m$: 점 $D(3,0)$에서 각 변을 포함하는 직선까지의 거리 제곱 중 수선의 발이 변 위에 있는 것을 구하면\n\n\n* 변 $OA$ ($4x+3y=0$): $\\left(\\dfrac{12}{5}\\right)^2 = \\dfrac{144}{25} = 5.76$\n* 변 $AB$ ($3x-4y-25=0$): $\\left(\\dfrac{16}{5}\\right)^2 = \\dfrac{256}{25} = 10.24$\n* 변 $BC$ ($x+y-6=0$): $\\left(\\dfrac{|3+0-6|}{\\sqrt{2}}\\right)^2 = \\dfrac{9}{2} = 4.5$ (수선의 발 $\\left(\\dfrac{9}{2},\\dfrac{3}{2}\\right)$는 선분 $BC$ 위의 점)\n* 변 $CO$ ($2x-y=0$): $\\left(\\dfrac{6}{\\sqrt{5}}\\right)^2 = \\dfrac{36}{5} = 7.2$ 따라서 최솟값 $m = \\dfrac{9}{2}$이므로 $2(M-m) = 2\\left(17-\\dfrac{9}{2}\\right) = 25$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "사각형 OABC 둘레 위 임의의 점과 관련된 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 변형 후 다각형 둘레까지의 최장(꼭짓점)·최단(변 위 수선의 발) 거리를 비교하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "$x^2+y^2-6x+9=(x-3)^2+y^2$을 점 $(3,0)$까지의 거리 제곱으로 해석해 꼭짓점 거리에서 $M=17$, 각 변까지의 수선 거리 중 선분 위 수선의 발에서 $m=\\dfrac{9}{2}$를 구한다.",
    "decisiveStep": "식을 $(x-3)^2+y^2$으로 묶어 점 $(3,0)$에서 사각형 둘레까지의 거리 제곱 문제로 전환한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-COORDINATE_METRIC에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$2(M-m)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "(x-3)^2 + y^2",
            "evidenceType": "IMPLIED",
            "justification": "주어진 이차식을 $(x-3)^2+y^2$으로 변형해 점 $(3,0)$과의 거리 제곱으로 해석한다."
          }
        ],
        "condition": [
          {
            "term": "점",
            "quote": "둘레 위에 있는 임의의 점 $(x,y)$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_매산여고_1학기_기말_고1_유사/q17-solution.plan.json",
    "solutionImage": "assets/images/22_매산여고_1학기_기말_고1_유사/q17-solution.svg",
    "solutionImageSize": "full"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "삼각형의 무게중심",
      "좌표로 무게중심"
    ],
    "content": "[단답형 1] 세 점 $A(3,3)$, $B(9,3)$, $C(3,15)$를 꼭짓점으로 하는 삼각형 $ABC$의 외심의 좌표를 $(a,b)$, 무게중심의 좌표를 $(c,d)$라 할 때, $ab+cd$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$89$",
    "solution": "$\\overline{AB}$는 $x$축에 평행하고 $\\overline{AC}$는 $y$축에 평행하므로 삼각형 $ABC$는 $\\angle A=90^\\circ$인 직각삼각형이다. 직각삼각형의 외심은 빗변 $BC$의 중점이므로 $(a,b) = \\left(\\dfrac{9+3}{2},; \\dfrac{3+15}{2}\\right) = (6, 9)$ 삼각형 $ABC$의 무게중심은 $(c,d) = \\left(\\dfrac{3+9+3}{3},; \\dfrac{3+3+15}{3}\\right) = (5, 7)$ 따라서 $ab+cd = 6\\cdot 9 + 5\\cdot 7 = 54 + 35 = 89$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 무게중심 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 외심 위치 성질과 무게중심 공식을 차례로 적용하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "$\\angle A=90^\\circ$인 직각삼각형임을 파악해 빗변 $BC$의 중점으로 외심을 구하고 세 꼭짓점의 평균으로 무게중심을 구한다.",
    "decisiveStep": "$\\angle A=90^\\circ$이므로 외심이 빗변 $BC$의 중점 $(6,9)$임을 이용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표로 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-09-TRIANGLE_CENTROID_AREA에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$ab+cd$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "중점",
            "quote": "빗변 $BC$의 중점",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 방정식",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 점을 지나는 직선"
    ],
    "content": "[단답형 2] 세 점 $O(0,0)$, $A(-4,4)$, $B(8,16)$을 꼭짓점으로 하는 삼각형 $OAB$의 넓이를 점 $A$를 지나는 직선 $l$이 이등분한다. 직선 $l$의 방정식을 $y=ax+b$라 할 때, $ab$의 값을 구하시오. (단, $a,b$는 상수이다.) [4점]",
    "choices": [],
    "answer": "$3$",
    "solution": "점 $A$를 지나는 직선 $l$이 삼각형 $OAB$의 넓이를 이등분하려면 대변 $OB$의 중점 $M$을 지나야 한다. $M\\left(\\dfrac{0+8}{2},; \\dfrac{0+16}{2}\\right) = (4, 8)$ 두 점 $A(-4,4),; M(4,8)$을 지나는 직선 $l$의 기울기 $a$는 $a = \\dfrac{8-4}{4-(-4)} = \\dfrac{4}{8} = \\dfrac{1}{2}$ $y = \\dfrac{1}{2}(x-4)+8 = \\dfrac{1}{2}x + 6$ 따라서 $a=\\dfrac{1}{2},; b=6$이므로 $ab = \\dfrac{1}{2}\\cdot 6 = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 이등분선과 대변의 중점 연결을 이용해 직선 방정식을 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "꼭짓점 $A$를 지나는 넓이 이등분선이 대변 $OB$의 중점 $M(4,8)$을 지남을 이용해 직선의 방정식을 세운다.",
    "decisiveStep": "선분 $OB$의 중점 $M(4,8)$과 $A(-4,4)$를 잇는 직선 식을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "두 점을 지나는 직선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-LINE_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-09"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$ab$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "중점",
            "quote": "대변 $OB$의 중점 $M$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "quote": "넓이를 점 $A$를 지나는 직선 $l$이 이등분"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "rpmPrimaryRecordId": "H1-RPM-060",
    "problemTypeKey": "PT_LINE_EQUATION",
    "templateKey": "TPL_LINE_TWO_POINTS"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "[서술형 1] 이차방정식 $x^2-(2m+6)x-m+3=0$이 $-2\\le x\\le 2$에서 실근을 갖도록 하는 상수 $m$의 값의 범위를 구하시오. [7점]",
    "choices": [],
    "answer": "$m\\le -\\dfrac{19}{3}$ 또는 $m\\ge -1$",
    "solution": "$f(x) = x^2-(2m+6)x-m+3$이라 하면 $f(-2) = 4+2(2m+6)-m+3 = 3m+19$, $; f(2) = 4-2(2m+6)-m+3 = -5m-5 = -5(m+1)$이다. (i) 닫힌구간 $[-2,2]$에 실근이 홀수 개 있거나 경계에 실근이 있는 경우: $f(-2)f(2) \\le 0$ $(3m+19)(-5)(m+1) \\le 0 \\implies (3m+19)(m+1) \\ge 0 \\implies m \\le -\\dfrac{19}{3}$ 또는 $m \\ge -1$ (ii) 두 실근이 모두 $-2<x<2$ 안에 있는 경우: 판별식 $D/4 = (m+3)^2-(-m+3) = m^2+7m+6 = (m+1)(m+6) \\ge 0 \\implies m \\le -6$ 또는 $m \\ge -1$ 대칭축 $-2 < m+3 < 2 \\implies -5 < m < -1$ 두 조건을 동시에 만족시키는 $m$은 존재하지 않는다. (i), (ii)에 의하여 구하는 $m$의 값의 범위는 $m \\le -\\dfrac{19}{3}$ 또는 $m \\ge -1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그래프와 근 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간 내 실근 존재 조건을 경계 함숫값 곱과 두 근 내부 조건으로 빠짐없이 분기하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "이차함수 $f(x)$에 대해 $-2\\le x\\le 2$에서 실근을 가질 조건을 $f(-2)f(2)\\le 0$인 경우와 두 근 모두 구간 내부에 있는 경우로 나누어 판별한다.",
    "decisiveStep": "두 근이 모두 $(-2,2)$에 속할 조건($D\\ge 0$, 축 범위)을 확인해 공집합임을 밝히고 $f(-2)f(2)\\le 0$에서 해를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-05-EQUATION_FUNCTION_RELATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-08"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "범위",
            "quote": "상수 $m$의 값의 범위를 구하시오."
          }
        ],
        "method": [
          {
            "term": "근의분리",
            "quote": "$f(-2)f(2) \\le 0$",
            "evidenceType": "IMPLIED",
            "justification": "구간 양 끝 함숫값의 부호와 판별식·대칭축 조건으로 실근 존재 범위를 나눈다."
          }
        ],
        "condition": [
          {
            "term": "실근",
            "quote": "$-2\\le x\\le 2$에서 실근을 갖도록"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서답형",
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
      "중심과 반지름"
    ],
    "content": "[서술형 2] 원 $C:(x-3)^2+(y-2)^2=4$와 두 점 $A(9,8)$, $B(3,10)$이 있다. 점 $P$가 원 $C$ 위를 움직일 때, 삼각형 $PAB$의 무게중심과 직선 $AB$ 사이의 거리의 최댓값을 구하시오. [7점]",
    "choices": [],
    "answer": "$\\dfrac{2}{3}+\\dfrac{4\\sqrt{10}}{5}$",
    "solution": "두 점 $A(9,8),; B(3,10)$을 지나는 직선 $AB$의 방정식은 $y-10 = \\dfrac{10-8}{3-9}(x-3) \\iff x+3y-33=0$ 원 $C$의 중심 $(3,2)$에서 직선 $AB$까지의 거리는 $d = \\dfrac{|3+3(2)-33|}{\\sqrt{1^2+3^2}} = \\dfrac{24}{\\sqrt{10}} = \\dfrac{12\\sqrt{10}}{5}$ 원 $C$의 반지름의 길이가 $2$이므로 점 $P$에서 직선 $AB$까지의 거리의 최댓값은 $d+2 = \\dfrac{12\\sqrt{10}}{5}+2$이다. 삼각형 $PAB$의 무게중심 $G$에서 직선 $AB$까지의 거리는 점 $P$에서 직선 $AB$까지의 거리의 $\\dfrac{1}{3}$이므로 구하는 거리의 최댓값은 $\\dfrac{1}{3}\\left(\\dfrac{12\\sqrt{10}}{5}+2\\right) = \\dfrac{2}{3}+\\dfrac{4\\sqrt{10}}{5}$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 C:(x-3)^2+(y-2)^2=4 위 동점 P와 두 점 A(9,8), B(3,10)으로 이루어진 삼각형 PAB 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q21"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q21"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 최장 거리와 삼각형 무게중심의 거리 비율($1:3$)을 결합한 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "원 $C$의 중심에서 직선 $AB$까지의 거리에 반지름을 더해 점 $P$와 직선 $AB$ 사이 거리의 최댓값을 구한 뒤, 무게중심 내분비 $\\dfrac{1}{3}$을 곱한다.",
    "decisiveStep": "무게중심 $G$에서 직선 $AB$까지의 거리가 점 $P$에서 직선 $AB$까지의 거리의 $\\dfrac{1}{3}$임을 적용한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "중심과 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-CIRCLE_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-09",
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최댓값",
            "quote": "거리의 최댓값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "원 $C$의 중심 $(3,2)$에서 직선 $AB$까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "중심에서 직선까지의 거리에 반지름을 더해 최댓값을 구하고 $1/3$배 한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_매산여고_1학기_기말_고1_유사/q21-solution.plan.json",
    "solutionImage": "assets/images/22_매산여고_1학기_기말_고1_유사/q21-solution.svg",
    "solutionImageSize": "full"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "근의 위치와 해"
    ],
    "content": "[서술형 3] 연립부등식 $\\begin{cases} x^2-2ax+a^2-9\\le 0 \\\\ (a-2)x<3a+2 \\end{cases}$을 만족시키는 정수 $x$의 개수를 $f(a)$라 할 때, $f(a)=6$이 되도록 하는 정수 $a$의 값을 모두 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$4$",
    "solution": "첫째 부등식은 $(x-a)^2-9 \\le 0 \\iff a-3 \\le x \\le a+3$이므로 이 범위 안의 정수는 $a-3, a-2, \\dots, a+3$의 $7$개이다. $f(a)=6$이 되려면 둘째 부등식 $(a-2)x<3a+2$에 의해 위 $7$개의 정수 중 정확히 $1$개만 제외되어야 한다. (i) $a=2$일 때: $0\\cdot x < 8$은 모든 실수에서 성립하므로 $f(2)=7$ (불가). (ii) $a>2$일 때: $x < \\dfrac{3a+2}{a-2} = 3+\\dfrac{8}{a-2}$. 정수 $a+3$만 제외되고 $a+2$는 포함되려면 $a+2 < 3+\\dfrac{8}{a-2} \\le a+3$이어야 한다.\n\n\n* $a=3$: $3+8=11 > 6 \\implies f(3)=7$\n* $a=4$: $3+4=7$이고 $6 < 7 \\le 7$이므로 $x \\in\\{1,2,3,4,5,6\\}$으로 $f(4)=6$ (성립)\n* $a\\ge 5$: $3+\\dfrac{8}{a-2} < 6 \\le a+2$이므로 $f(a)\\le 5$ (iii) $a<2$일 때: $x > 3+\\dfrac{8}{a-2}$. 정수 $a-3$만 제외되려면 $a-3 \\le 3+\\dfrac{8}{a-2} < a-2$이어야 하나, $a=1$일 때 우변 $-5 < -2$로 $f(1)=7$이고, $a\\le 0$일 때 $3+\\dfrac{8}{a-2} \\ge -1 > a-2$이므로 성립하는 정수가 없다. 따라서 구하는 정수 $a$의 값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 일차부등식의 계수 부호 분기와 7개 연속 정수 중 정확히 1개 제외 조건을 판별하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "첫째 부등식의 해 $a-3\\le x\\le a+3$에 있는 $7$개 정수 중 둘째 일차부등식이 정확히 $1$개만 제외할 조건을 $a=2,\\; a>2,\\; a<2$로 나누어 구한다.",
    "decisiveStep": "$a-3\\le x\\le a+3$의 $7$개 정수 중 양 끝 $1$개만 탈락하는 부등식 $a+2<3+\\dfrac{8}{a-2}\\le a+3$을 푼다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-08-QUADRATIC_INEQUALITY에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산여고_1학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "정수 $a$의 값을 모두 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "부등식",
            "quote": "둘째 부등식 $(a-2)x<3a+2$",
            "evidenceType": "IMPLIED",
            "justification": "$a-2$의 부호에 따라 부등호 방향을 나누어 정수해 개수를 판정한다."
          }
        ],
        "condition": [
          {
            "term": "개수",
            "quote": "정수 $x$의 개수를 $f(a)$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  }
];
