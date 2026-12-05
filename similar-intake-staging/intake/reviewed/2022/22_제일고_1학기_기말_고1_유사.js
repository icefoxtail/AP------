/* 2022학년도 제일고 고1 1학기 기말고사 유사시험지 */
window.examTitle = "22_제일고_1학기_기말_고1_유사";
window.examDisplayTitle = "22_제일고_1학기_기말_고1_유사";
window.examMeta = {
  "stem": "22_제일고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/22_제일고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-22"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.4,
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
    "category": "여러 가지 방정식 > 연립방정식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 방정식",
      "연립방정식",
      "대칭식 활용"
    ],
    "content": "연립방정식 $\\begin{cases} x^2+y^2-2xy=1 \\\\ xy-(x+y)=1 \\end{cases}$을 만족시키는 실수 $x,y$에 대하여 $x+2y$의 최솟값은? [4.4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$4$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$x+y=u,; xy=v$라 하면 주어진 연립방정식은 $\\begin{cases} u^2-4v=1 \\\\ v-u=1 \\end{cases}$ $v=u+1$을 첫째 식에 대입하면 $u^2-4(u+1)=1 \\implies u^2-4u-5=(u-5)(u+1)=0$ (i) $u=5,; v=6$일 때: $t^2-5t+6=0$에서 $(x,y)=(2,3)$ 또는 $(3,2)$이므로 $x+2y$는 $8$ 또는 $7$ (ii) $u=-1,; v=0$일 때: $t^2+t=0$에서 $(x,y)=(-1,0)$ 또는 $(0,-1)$이므로 $x+2y$는 $-1$ 또는 $-2$ 따라서 $x+2y$의 최솟값은 $-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭식 연립방정식을 치환으로 풀고 얻은 네 순서쌍 중 $x+2y$의 최솟값을 비교하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "대칭식 $u=x+y,\\; v=xy$로 치환하여 $(u,v)$를 구한 뒤 이차방정식 $t^2-ut+v=0$으로 네 쌍의 해를 찾아 $x+2y$의 최솟값을 구한다.",
    "decisiveStep": "$u=x+y,\\; v=xy$ 치환으로 $u^2-4u-5=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "대칭식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-07-SUBSTITUTION_SYSTEM에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최솟값",
            "quote": "$x+2y$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "대칭식",
            "quote": "$x+y=u,\\; xy=v$",
            "evidenceType": "IMPLIED",
            "justification": "대칭식을 합과 곱으로 치환하여 연립방정식을 푼다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.6,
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
    "content": "$5\\%$의 소금물 $600\\text{g}$에서 물을 증발시켜 농도가 $6\\%$ 이상 $10\\%$ 이하인 소금물을 만들려고 한다. 증발시켜야 하는 물의 양이 $a\\text{g}$ 이상 $b\\text{g}$ 이하일 때, $a+b$의 값은? [4.6점]",
    "choices": [
      "$200$",
      "$300$",
      "$400$",
      "$450$",
      "$500$"
    ],
    "answer": "③",
    "solution": "$5\\%$의 소금물 $600\\text{g}$에 녹아 있는 소금의 양은 $600\\times\\dfrac{5}{100} = 30(\\text{g})$이다. 증발시키는 물의 양을 $x\\text{g}$ ($0<x<600$)이라 하면 농도 조건에 의하여 $6 \\le \\dfrac{30}{600-x}\\times 100 \\le 10$ $6(600-x) \\le 3000 \\le 10(600-x)$ $300 \\le 600-x \\le 500 \\implies 100 \\le x \\le 300$ 따라서 $a=100,; b=300$이므로 $a+b = 100+300 = 400$이다.",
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
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "농도 문장제에서 소금의 양 보존을 이용해 연립일차부등식을 세워 푸는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "증발 후 소금의 양이 $30\\text{g}$으로 일정함을 이용해 농도 범위를 연립일차부등식 $6\\le\\dfrac{3000}{600-x}\\le 10$으로 세워 푼다.",
    "decisiveStep": "분모 $600-x>0$을 곱해 $300\\le 600-x\\le 500$으로 변환한다.",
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
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q02",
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
            "term": "연립일차부등식",
            "quote": "$6 \\le \\dfrac{30}{600-x}\\times 100 \\le 10$",
            "evidenceType": "IMPLIED",
            "justification": "농도의 상한과 하한 조건을 연립일차부등식으로 풀어낸다."
          }
        ],
        "condition": [
          {
            "term": "범위",
            "quote": "$6\\%$ 이상 $10\\%$ 이하"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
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
    "content": "연립부등식 $\\begin{cases} x^2-11x+28\\le 0 \\\\ -2x^2+5x+7<0 \\end{cases}$을 만족시키는 모든 정수 $x$의 값의 합은? [3.7점]",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$22$",
      "$25$"
    ],
    "answer": "④",
    "solution": "첫째 부등식: $(x-4)(x-7)\\le 0 \\implies 4 \\le x \\le 7$ 둘째 부등식: $2x^2-5x-7 = (2x-7)(x+1) > 0 \\implies x<-1$ 또는 $x>\\dfrac{7}{2}$ 공통 범위는 $4\\le x\\le 7$이므로 정수 $x$는 $4, 5, 6, 7$이다. 따라서 구하는 합은 $4+5+6+7 = 22$이다.",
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
    "difficultyReason": "두 이차부등식을 인수분해해 연립하고 정수해를 합산하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "두 이차부등식을 각각 인수분해하여 수직선 위 공통 범위 $4\\le x\\le 7$을 구하고 정수의 합을 계산한다.",
    "decisiveStep": "둘째 부등식의 양변에 $-1$을 곱해 부등호 방향을 바꾼 뒤 $(2x-7)(x+1)>0$을 푼다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "정수 $x$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$(x-4)(x-7)\\le 0",
            "evidenceType": "IMPLIED",
            "justification": "두 이차식을 인수분해하여 공통 범위를 구한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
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
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "그래프를 이용한 해"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $ax^2+2(a-4)x+2a-14\\le 0$이 성립할 때, 실수 $a$의 값의 범위는? [4.4점]",
    "choices": [
      "$a<-2$",
      "$a\\le -2$",
      "$a\\ge 8$",
      "$a>8$",
      "$a\\le -2$ 또는 $a\\ge 8$"
    ],
    "answer": "②",
    "solution": "(i) $a=0$일 때: $-8x-14\\le 0$은 모든 실수 $x$에 대하여 성립하지 않는다. (ii) $a\\ne 0$일 때: $a<0$이고 판별식 $D\\le 0$이어야 한다. $\\dfrac{D}{4} = (a-4)^2 - a(2a-14) = -a^2+6a+16 = -(a-8)(a+2) \\le 0$ $a^2-6a-16 = (a-8)(a+2) \\ge 0 \\implies a\\le -2$ 또는 $a\\ge 8$ $a<0$과의 공통 범위는 $a\\le -2$이다.",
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
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 미지수인 절대이차부등식에서 $a=0$ 확인과 $a<0$ 및 $D\\le 0$ 교집합을 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "모든 실수에서 $0$ 이하가 될 조건인 $a<0$과 판별식 $D/4\\le 0$을 연립하고 $a=0$인 경우를 확인해 제외한다.",
    "decisiveStep": "$a<0$ 조건을 놓치지 않고 $a\\le -2$ 또는 $a\\ge 8$에서 $a\\le -2$만 취한다.",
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
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q04",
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
            "term": "판별식",
            "quote": "판별식 $D\\le 0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "quote": "모든 실수 $x$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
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
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "수직"
    ],
    "content": "좌표평면 위의 세 점 $O(0,0)$, $A(a,-4)$, $B(b,a)$를 꼭짓점으로 하는 삼각형 $OAB$가 $\\angle AOB=90^\\circ$인 직각삼각형이 되도록 하는 실수 $b$의 값은? (단, $a\\ne 0$) [3.9점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$\\angle AOB=90^\\circ$이므로 두 직선 $OA$와 $OB$는 서로 수직이다. 직선 $OA$의 기울기는 $\\dfrac{-4}{a}$이고, 직선 $OB$의 기울기는 $\\dfrac{a}{b}$ ($b\\ne 0$)이므로 $\\dfrac{-4}{a} \\cdot \\dfrac{a}{b} = -1 \\implies -\\dfrac{4}{b} = -1 \\implies b = 4$",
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
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "좌표 위 직각삼각형의 수직 조건을 두 직선의 기울기 곱 $-1$로 푸는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "$\\angle AOB=90^\\circ$에서 두 직선 $OA, OB$의 기울기 곱이 $-1$임을 세워 $a$를 소거하고 $b$를 구한다.",
    "decisiveStep": "기울기 곱 $\\left(\\dfrac{-4}{a}\\right)\\left(\\dfrac{a}{b}\\right)=-1$에서 $b=4$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-10-PARALLEL_PERPENDICULAR에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-09"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "실수 $b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "quote": "직선 $OA$의 기울기는",
            "evidenceType": "IMPLIED",
            "justification": "두 선분이 수직이므로 기울기의 곱이 -1임을 이용한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.9,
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
    "content": "두 점 $A(0,3)$, $B(2,1)$을 잇는 직선 $AB$ 위의 점 $C(a,b)$에 대하여 삼각형 $OBC$의 넓이가 삼각형 $OAC$의 넓이의 $3$배일 때, $a+b$의 값은? (단, $a<0$) [4.9점]",
    "choices": [
      "$3$",
      "$1$",
      "$2$",
      "$5$",
      "$7$"
    ],
    "answer": "①",
    "solution": "두 삼각형 $OBC$와 $OAC$는 원점 $O$에서 직선 $AB$까지의 높이가 같으므로 넓이의 비는 밑변의 길이 비와 같다. $\\triangle OBC = 3\\triangle OAC \\implies \\overline{AC} : \\overline{BC} = 1 : 3$ 점 $C(a,b)$의 $x$좌표 $a<0$이므로 점 $C$는 선분 $AB$를 $1:3$으로 외분하는 점이다. $a = \\dfrac{1\\cdot 2 - 3\\cdot 0}{1-3} = -1,\\quad b = \\dfrac{1\\cdot 1 - 3\\cdot 3}{1-3} = 4$ 따라서 $a+b = -1+4 = 3$이다.",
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
    "difficultyReason": "삼각형 넓이 비에서 외분점 비율을 도출하고 부호 조건($a<0$)으로 좌표를 확정하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "넓이 비 $\\triangle OBC=3\\triangle OAC$를 길이 비 $\\overline{AC}:\\overline{BC}=1:3$으로 해석하고 $a<0$ 조건으로 $1:3$ 외분점의 좌표를 구한다.",
    "decisiveStep": "$a<0$ 조건에 따라 내분점이 아닌 $1:3$ 외분점을 선택한다.",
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
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q06",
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
            "term": "외분",
            "quote": "선분 $AB$를 $1:3$으로 외분하는 점",
            "evidenceType": "NAMED"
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
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.7,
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
    "content": "두 점 $A,B$에 대하여 $\\overline{AB}=15$이고 선분 $AB$를 $1:4$로 내분하는 점을 $P$, $1:4$로 외분하는 점을 $Q$라 할 때, 선분 $PQ$의 길이는? [3.7점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "수직선 위에서 편의상 $A(0),; B(15)$라 두면 $P = \\dfrac{1\\cdot 15 + 4\\cdot 0}{1+4} = 3$, $; Q = \\dfrac{1\\cdot 15 - 4\\cdot 0}{1-4} = -5$ 따라서 $\\overline{PQ} = 3 - (-5) = 8$이다.",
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
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "선분의 내분점과 외분점 공식을 수직선에 적용해 두 점 사이의 거리를 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "$A(0), B(15)$를 수직선 위에 놓고 내분점 $P(3)$과 외분점 $Q(-5)$의 좌표를 구해 두 점 사이의 거리를 계산한다.",
    "decisiveStep": "$A(0), B(15)$ 좌표화로 $P=3,\\; Q=-5$를 구한다.",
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
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "길이",
            "quote": "선분 $PQ$의 길이는?"
          }
        ],
        "method": [
          {
            "term": "좌표",
            "quote": "$A(0),\\; B(15)$라 두면",
            "evidenceType": "IMPLIED",
            "justification": "길이가 15인 선분을 수직선 좌표로 놓고 내분점과 외분점을 구한다."
          }
        ],
        "condition": [
          {
            "term": "내분",
            "quote": "$1:4$로 내분하는 점"
          },
          {
            "term": "외분",
            "quote": "$1:4$로 외분하는 점"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 5.2,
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
    "content": "세 점 $A(a,2)$, $B(-3,5)$, $C(7,b)$에 대하여 선분 $AB$, $BC$, $CA$를 각각 $3:1$로 외분하는 점을 $D,E,F$라 하자. 삼각형 $DEF$의 무게중심 $G$의 좌표가 $(3,4)$일 때, $a+b$의 값은? [5.2점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$D=\\dfrac{3B-A}{2},; E=\\dfrac{3C-B}{2},; F=\\dfrac{3A-C}{2}$이므로 $D+E+F = \\dfrac{2(A+B+C)}{2} = A+B+C$ 따라서 삼각형 $DEF$의 무게중심은 삼각형 $ABC$의 무게중심과 같다. $\\dfrac{a+(-3)+7}{3} = 3 \\implies a+4=9 \\implies a=5$ $\\dfrac{2+5+b}{3} = 4 \\implies 7+b=12 \\implies b=5$ 그러므로 $a+b = 5+5 = 10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 무게중심 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분점 삼각형과 원래 삼각형의 무게중심 불변 성질을 도출해 좌표를 구하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "세 변을 같은 비 $3:1$로 외분한 삼각형 $DEF$의 무게중심이 원래 삼각형 $ABC$의 무게중심과 일치함을 증명해 $a,b$를 구한다.",
    "decisiveStep": "$D+E+F=A+B+C$임을 보여 $\\triangle ABC$의 무게중심 식을 세운다.",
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
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q08",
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
            "term": "무게중심",
            "quote": "삼각형 $ABC$의 무게중심과 같다",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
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
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 5.2,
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
    "content": "세 점 $A(1,4)$, $B(7,-4)$, $C(-3,1)$을 꼭짓점으로 하는 삼각형 $ABC$에서 $\\angle A$의 이등분선이 변 $BC$와 만나는 점 $D$의 좌표를 $(a,b)$라 할 때, $a+b$의 값은? [5.2점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{3}$",
      "$0$"
    ],
    "answer": "④",
    "solution": "$\\overline{AB} = \\sqrt{(7-1)^2+(-4-4)^2} = \\sqrt{36+64} = 10$ $\\overline{AC} = \\sqrt{(-3-1)^2+(1-4)^2} = \\sqrt{16+9} = 5$ 삼각형의 내각의 이등분선 정리에 의하여 $\\overline{BD}:\\overline{DC} = \\overline{AB}:\\overline{AC} = 10:5 = 2:1$이므로 점 $D$는 선분 $BC$를 $2:1$로 내분하는 점이다. $a = \\dfrac{2(-3)+1(7)}{2+1} = \\dfrac{1}{3},\\quad b = \\dfrac{2(1)+1(-4)}{2+1} = -\\dfrac{2}{3}$ 따라서 $a+b = \\dfrac{1}{3}-\\dfrac{2}{3} = -\\dfrac{1}{3}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 점 A(1,4), B(7,-4), C(-3,1)의 삼각형 ABC에서 각 A의 이등분선과 변 BC의 교점 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 사이의 거리로 변의 길이 비를 구하고 각의 이등분선 정리와 내분점 공식을 연결하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "두 변의 길이 $\\overline{AB}=10,\\; \\overline{AC}=5$를 구한 뒤 각의 이등분선 정리로 점 $D$가 변 $BC$의 $2:1$ 내분점임을 이용해 좌표를 구한다.",
    "decisiveStep": "$\\overline{BD}:\\overline{DC}=\\overline{AB}:\\overline{AC}=2:1$을 적용한다.",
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
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q09",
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
            "term": "각의이등분선정리",
            "quote": "내각의 이등분선 정리에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "내분",
            "quote": "선분 $BC$를 $2:1$로 내분하는 점",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "각이등분선",
            "quote": "$\\angle A$의 이등분선"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "두 점 $(-2,3)$, $(4,6)$을 지나는 직선의 방정식이 $y=mx+n$일 때, $mn$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$1$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "두 점 $(-2,3)$, $(4,6)$을 지나는 직선의 기울기 $m$은 $m = \\dfrac{6-3}{4-(-2)} = \\dfrac{3}{6} = \\dfrac{1}{2}$ $y - 3 = \\dfrac{1}{2}(x+2) \\iff y = \\dfrac{1}{2}x + 4$ 따라서 $m=\\dfrac{1}{2},; n=4$이므로 $mn = \\dfrac{1}{2}\\cdot 4 = 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점을 지나는 직선의 방정식 공식을 바로 적용하는 1단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 점으로 기울기 $m=\\dfrac{1}{2}$을 구하고 한 점 $(-2,3)$을 대입해 직선의 방정식을 세운다.",
    "decisiveStep": "기울기 $\\dfrac{6-3}{4-(-2)}=\\dfrac{1}{2}$로 $y=\\dfrac{1}{2}x+4$를 구한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$mn$의 값은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "quote": "직선의 기울기 $m$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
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
    "content": "두 직선 $x-2y=0$, $2x+3y+7=0$의 교점을 지나는 직선 중에서 원점 $O$로부터의 거리가 최대가 되는 직선의 방정식을 $y=f(x)$라 할 때, 이 직선의 $y$절편은? [4.4점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$"
    ],
    "answer": "⑤",
    "solution": "두 직선 $x-2y=0$, $2x+3y+7=0$을 연립하면 $x=2y$에서 $4y+3y+7=0 \\implies y=-1,; x=-2$이므로 교점은 $P(-2,-1)$이다. 점 $P(-2,-1)$을 지나는 직선 중 원점 $O$로부터의 거리가 최대가 되는 직선은 선분 $OP$에 수직인 직선이다. 직선 $OP$의 기울기가 $\\dfrac{-1}{-2}=\\dfrac{1}{2}$이므로 구하는 직선의 기울기는 $-2$이다. $y-(-1) = -2(x-(-2)) \\implies y = -2x - 5$ 따라서 $y$절편은 $-5$이다.",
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
    "difficultyReason": "두 직선의 교점 구하기와 정점을 지나는 직선의 최대 거리(수직 조건)를 결합한 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 직선의 교점 $P(-2,-1)$을 구한 뒤, 원점과의 거리가 최대인 직선이 선분 $OP$에 수직임을 이용해 직선 식을 세운다.",
    "decisiveStep": "교점 $P(-2,-1)$에서 선분 $OP$와 수직인 기울기 $-2$를 적용한다.",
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
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "절편",
            "quote": "$y$절편은?"
          }
        ],
        "method": [
          {
            "term": "교점",
            "quote": "교점을 지나는 직선",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "quote": "거리가 최대가 되는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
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
    "content": "점 $(2,a)$와 두 직선 $x+3y=1$, $3x+y=1$ 사이의 거리가 같도록 하는 모든 실수 $a$의 값의 합은? [4.1점]",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "③",
    "solution": "점 $(2,a)$에서 두 직선 $x+3y-1=0,; 3x+y-1=0$까지의 거리가 같으므로 $\\dfrac{|2+3a-1|}{\\sqrt{1^2+3^2}} = \\dfrac{|3(2)+a-1|}{\\sqrt{3^2+1^2}} \\implies |3a+1| = |a+5|$ (i) $3a+1 = a+5 \\implies 2a=4 \\implies a=2$ (ii) $3a+1 = -(a+5) \\implies 4a=-6 \\implies a=-\\dfrac{3}{2}$ 따라서 모든 $a$의 값의 합은 $2 + \\left(-\\dfrac{3}{2}\\right) = \\dfrac{1}{2}$이다.",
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
    "difficultyReason": "점과 직선 사이의 거리 등식에서 절댓값 방정식의 두 근을 구해 합하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "점과 직선 사이의 거리 공식을 두 직선에 적용하여 절댓값 방정식 $|3a+1|=|a+5|$의 두 해를 구해 더한다.",
    "decisiveStep": "$|3a+1|=|a+5|$를 $3a+1=\\pm(a+5)$로 푼다.",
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
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "값의 합은?"
          }
        ],
        "method": [
          {
            "term": "점과직선사이의거리",
            "quote": "두 직선 $x+3y-1=0,\\; 3x+y-1=0$까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "거리 공식을 두 직선에 각각 적용해 등치시킨다."
          }
        ],
        "condition": [
          {
            "term": "거리",
            "quote": "거리가 같도록"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
      "중심과 반지름"
    ],
    "content": "원 $x^2+y^2-6x+8y-11=0$의 중심의 좌표를 $(a,b)$, 반지름의 길이를 $r$이라 할 때, $a+b+r$의 값은? [4.2점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$x^2+y^2-6x+8y-11 = (x-3)^2+(y+4)^2 - 9 - 16 - 11 = 0$ $(x-3)^2+(y+4)^2 = 36 = 6^2$ 따라서 중심은 $(3,-4)$, 반지름의 길이는 $6$이므로 $a=3,; b=-4,; r=6$이고 $a+b+r = 3+(-4)+6 = 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 일반형을 표준형으로 고쳐 중심과 반지름을 바로 구하는 1단계 문항이다.",
    "level": "중",
    "primaryMethod": "일반형 원의 방정식을 완전제곱식으로 표준형 $(x-3)^2+(y+4)^2=36$으로 변형하여 중심과 반지름을 읽는다.",
    "decisiveStep": "$(x-3)^2+(y+4)^2=6^2$으로 정리해 $a=3, b=-4, r=6$을 얻는다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a+b+r$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "$(x-3)^2+(y+4)^2 = 36",
            "evidenceType": "IMPLIED",
            "justification": "일반형을 완전제곱식으로 묶어 표준형으로 바꾼다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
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
      "중심과 반지름"
    ],
    "content": "점 $(1,2)$를 지나고 $x$축과 $y$축에 동시에 접하는 두 원의 둘레의 길이의 합은? [4.5점]",
    "choices": [
      "$4\\pi$",
      "$6\\pi$",
      "$8\\pi$",
      "$12\\pi$",
      "$16\\pi$"
    ],
    "answer": "④",
    "solution": "점 $(1,2)$가 제$1$사분면에 있으므로 $x$축과 $y$축에 동시에 접하는 원의 중심을 $(r,r)$ ($r>0$), 반지름의 길이를 $r$이라 둘 수 있다. 원 $(x-r)^2+(y-r)^2=r^2$이 점 $(1,2)$를 지나므로 $(1-r)^2+(2-r)^2 = r^2 \\implies r^2 - 6r + 5 = 0$ 두 원의 반지름의 길이를 $r_1, r_2$라 하면 근과 계수의 관계에 의하여 $r_1+r_2 = 6$이다. 따라서 두 원의 둘레의 길이의 합은 $2\\pi r_1 + 2\\pi r_2 = 2\\pi(r_1+r_2) = 12\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "좌표축 동시접원의 방정식 작성과 근과 계수의 관계를 결합한 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "제1사분면 축 동시접원 $(x-r)^2+(y-r)^2=r^2$에 점 $(1,2)$를 대입한 이차방정식에서 근과 계수의 관계로 $r_1+r_2=6$을 구해 둘레의 합을 계산한다.",
    "decisiveStep": "방정식 $r^2-6r+5=0$의 두 근의 합 $r_1+r_2=6$을 둘레 합 $2\\pi(r_1+r_2)$에 대입한다.",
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
      "H15-SA-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "둘레의 길이의 합은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "quote": "$x$축과 $y$축에 동시에 접하는"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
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
    "content": "직선 $y=-\\dfrac{1}{3}x+2$에 수직이고 원 $x^2+y^2=10$에 접하는 두 직선의 $x$절편의 차는? [4.2점]",
    "choices": [
      "$\\dfrac{20}{3}$",
      "$\\dfrac{10}{3}$",
      "$5$",
      "$10$",
      "$\\dfrac{25}{3}$"
    ],
    "answer": "①",
    "solution": "직선 $y=-\\dfrac{1}{3}x+2$에 수직인 직선의 기울기는 $3$이다. 원 $x^2+y^2=10$에 접하고 기울기가 $3$인 접선의 방정식은 $y = 3x \\pm \\sqrt{10}\\sqrt{3^2+1} = 3x \\pm 10$ 두 접선의 $x$절편은 각각 $y=0$일 때 $x = \\dfrac{10}{3},; -\\dfrac{10}{3}$이므로 $x$절편의 차는 $\\dfrac{10}{3} - \\left(-\\dfrac{10}{3}\\right) = \\dfrac{20}{3}$이다.",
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
    "difficultyReason": "직선 수직 조건으로 기울기를 찾고 원의 접선 공식을 적용해 $x$절편의 차를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "수직 직선의 기울기 $3$을 구한 뒤 기울기가 주어진 원의 접선 공식으로 두 접선 $y=3x\\pm 10$을 구하고 $x$절편의 차를 계산한다.",
    "decisiveStep": "기울기 $3$인 접선 $y=3x\\pm 10$에서 $y=0$을 대입해 $x$절편 $\\pm\\dfrac{10}{3}$을 구한다.",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "절편",
            "quote": "$x$절편의 차는?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "quote": "접선의 방정식은",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "quote": "수직인 직선의 기울기"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.1,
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
    "content": "직선 $y=x+k$가 다음 조건을 만족시킬 때, 정수 $k$의 개수는? (단, $k\\ne 0$) [5.1점] (가) 원 $x^2+y^2=18$과 서로 다른 두 점에서 만난다. (나) 원 $x^2+(y-4)^2=k^2$과 만나지 않는다.",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "직선 $x-y+k=0$에 대하여 조건 (가): 원 $x^2+y^2=18$의 중심 $(0,0)$에서 직선까지의 거리가 반지름 $3\\sqrt{2}$보다 작으므로 $\\dfrac{|k|}{\\sqrt{2}} < 3\\sqrt{2} \\implies |k| < 6 \\implies -6 < k < 6$ 조건 (나): 원 $x^2+(y-4)^2=k^2$의 중심 $(0,4)$에서 직선까지의 거리가 반지름 $|k|$보다 크므로 $\\dfrac{|0-4+k|}{\\sqrt{2}} > |k| \\implies (k-4)^2 > 2k^2 \\implies k^2+8k-16 < 0$ $-4-4\\sqrt{2} < k < -4+4\\sqrt{2}$ (여기서 $-4-4\\sqrt{2}\\approx -9.65,; -4+4\\sqrt{2}\\approx 1.65$) (가), (나)와 $k\\ne 0$을 동시에 만족시키는 정수 $k$는 $-5, -4, -3, -2, -1, 1$의 $6$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원과 직선의 위치 관계 부등식을 연립하고 무리수 근 경계에서 $k\\ne 0$ 조건까지 반영해 정수를 세는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (가)의 2점 교점 부등식 $|k|<6$과 조건 (나)의 만나지 않을 조건 $(k-4)^2>2k^2$을 각각 거리 공식으로 세워 공통 정수 $k$($k\\ne 0$)를 센다.",
    "decisiveStep": "무리수 경계 $-4\\pm 4\\sqrt{2}$의 근삿값을 구해 $-5\\le k\\le 5,\\; k\\ne 0$과 겹치는 정수를 판정한다.",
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
      "H15-SA-08",
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q16",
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
            "term": "점과직선사이의거리",
            "quote": "중심 $(0,0)$에서 직선까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "원과 직선의 위치 관계를 중심과 직선 사이의 거리와 반지름 비교로 판정한다."
          }
        ],
        "condition": [
          {
            "term": "교점",
            "quote": "서로 다른 두 점에서 만난다"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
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
      "접점이 주어진 접선"
    ],
    "content": "점 $P(5,4)$에서 원 $x^2+y^2=16$에 그은 접선이 원과 만나는 점을 $Q$라 할 때, 선분 $PQ$의 길이는? [4.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$\\sqrt{17}$",
      "$2\\sqrt{6}$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "원의 중심을 $O(0,0)$이라 하면 반지름의 길이는 $\\overline{OQ}=4$이고 $\\angle OQP=90^\\circ$이다. $\\overline{OP}^2 = 5^2+4^2 = 41$이므로 직각삼각형 $OQP$에서 피타고라스 정리에 의하여 $\\overline{PQ} = \\sqrt{\\overline{OP}^2 - \\overline{OQ}^2} = \\sqrt{41-16} = \\sqrt{25} = 5$",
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
    "difficultyReason": "원의 접선 길이를 중심 거리와 반지름의 피타고라스 정리로 바로 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "접점 $Q$에서 반지름 $OQ$와 접선 $PQ$가 수직임을 이용해 직각삼각형 $OQP$에 피타고라스 정리를 적용한다.",
    "decisiveStep": "$\\overline{PQ}=\\sqrt{\\overline{OP}^2-r^2}$에 $\\overline{OP}^2=41, r^2=16$을 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-TANGENT에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-09"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "길이",
            "quote": "선분 $PQ$의 길이는?"
          }
        ],
        "method": [
          {
            "term": "피타고라스정리",
            "quote": "피타고라스 정리에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.9,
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
      "접점이 주어진 접선"
    ],
    "content": "원 $x^2+y^2=9$와 직선 $f(x)=mx+n$이 제$2$사분면에 있는 원 위의 점 $P$에서 접할 때, $f(-3)\\times f(3)$의 값은? [4.9점]",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "②",
    "solution": "제$2$사분면에 있는 접점 $P$의 좌표를 $(a,b)$ ($a<0,; b>0$)라 하면 $a^2+b^2=9$이다. 점 $P(a,b)$에서의 접선의 방정식은 $ax+by=9$이므로 $y = f(x) = -\\dfrac{a}{b}x + \\dfrac{9}{b}$ 따라서 $f(-3)\\times f(3) = \\left(\\dfrac{3a+9}{b}\\right)\\left(\\dfrac{-3a+9}{b}\\right) = \\dfrac{81-9a^2}{b^2} = \\dfrac{9(9-a^2)}{b^2} = \\dfrac{9b^2}{b^2} = 9$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 위 제2사분면 접선 조건을 나타낸 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q18"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지 접점 $(a,b)$로 접선 식을 세우고 원의 방정식 $a^2+b^2=9$로 변수를 소거해 상수값을 도출하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "접점 $P(a,b)$에서의 접선 $f(x)=-\\dfrac{a}{b}x+\\dfrac{9}{b}$를 세우고 $a^2+b^2=9$를 이용해 $f(-3)f(3)$을 상수로 소거한다.",
    "decisiveStep": "$f(-3)f(3)=\\dfrac{9(9-a^2)}{b^2}$에서 원 위의 점 조건 $9-a^2=b^2$을 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "접점이 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-TANGENT에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$f(-3)\\times f(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "접선",
            "quote": "접선의 방정식은 $ax+by=9$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접점",
            "quote": "원 위의 점 $P$에서 접할 때"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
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
    "content": "부등식 $|x+2|+|x-2|\\le 6$을 푸시오. [4점]",
    "choices": [],
    "answer": "$-3\\le x\\le 3$",
    "solution": "절댓값 안이 $0$이 되는 $x=-2,; 2$를 기준으로 구간을 나눈다. (i) $x<-2$일 때: $-(x+2)-(x-2)\\le 6 \\implies -2x\\le 6 \\implies x\\ge -3$. 따라서 $-3\\le x<-2$ (ii) $-2\\le x<2$일 때: $(x+2)-(x-2) = 4 \\le 6$ (항상 성립) (iii) $x\\ge 2$일 때: $(x+2)+(x-2)\\le 6 \\implies 2x\\le 6 \\implies x\\le 3$. 따라서 $2\\le x\\le 3$ (i)~(iii)을 합하면 $-3\\le x\\le 3$이다.",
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
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 개의 절댓값이 포함된 일차부등식을 3구간으로 나누어 푸는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "두 절댓값의 경계 $x=-2, 2$로 세 구간을 나누어 각각의 해를 구하고 합집합 $-3\\le x\\le 3$을 구한다.",
    "decisiveStep": "세 구간의 해 $[-3,-2),\\; [-2,2),\\; [2,3]$을 합쳐 $[-3,3]$을 얻는다.",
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
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "해",
            "quote": "을 푸시오."
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "quote": "절댓값 안이 $0$이 되는 $x=-2,\\; 2$",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 기호 내부의 부호가 바뀌는 경계로 구간을 나눈다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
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
      "일반형에서 원 찾기"
    ],
    "content": "다음 두 문장이 각각 옳지 않은 이유를 서술하시오. ㄱ. 방정식 $x^2+y^2+Ax+By+C=0$은 항상 원을 나타낸다. [3점] ㄴ. $a\\ne b$일 때, 원 $(x-a)^2+(y-b)^2=b^2$은 $y$축에는 접하지 않고 $x$축에만 접한다. [3점]",
    "choices": [],
    "answer": "ㄱ: $A^2+B^2-4C\\le 0$이면 원이 아니다. / ㄴ: $a=-b$일 때 $y$축에도 접한다.",
    "solution": "ㄱ. 주어진 방정식을 표준형으로 변형하면 $\\left(x+\\dfrac{A}{2}\\right)^2+\\left(y+\\dfrac{B}{2}\\right)^2 = \\dfrac{A^2+B^2-4C}{4}$이다. $A^2+B^2-4C > 0$일 때만 원을 나타내며, $A^2+B^2-4C=0$이면 한 점, $A^2+B^2-4C<0$이면 도형이 존재하지 않으므로 항상 원을 나타내는 것은 아니다. ㄴ. 원 $(x-a)^2+(y-b)^2=b^2$은 중심 $(a,b)$에서 $x$축까지의 거리가 $|b|$로 반지름의 길이 $|b|$와 같으므로 $x$축에 접한다. 그러나 $a\\ne b$이더라도 $a=-b$ ($b\\ne 0$, 예: $a=2, b=-2$)이면 중심에서 $y$축까지의 거리 $|a|=|b|$가 되어 $y$축에도 동시에 접한다. 따라서 $x$축에만 접한다고 할 수 없다.",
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
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "원의 성립 조건과 좌표축 접선 조건의 반례를 정확히 서술하는 2단계 개념 문항이다.",
    "level": "중",
    "primaryMethod": "원의 일반형 표준변형 판별 조건 $A^2+B^2-4C>0$과 좌표축 접선 거리 조건 $|a|=|b|$ ($a=-b$ 반례)를 들어 두 문장의 오류를 반증한다.",
    "decisiveStep": "ㄱ은 $A^2+B^2-4C\\le 0$ 반례, ㄴ은 $a=-b$ ($b\\ne 0$) 반례를 제시한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "일반형에서 원 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-11-CIRCLE_EQUATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "원",
            "quote": "항상 원을 나타낸다."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "표준형으로 변형하면",
            "evidenceType": "IMPLIED",
            "justification": "표준형 우변의 부호 조건과 중심의 좌표축까지 거리를 비교한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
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
    "content": "점 $A(-3,0)$과 원 $x^2+y^2-4x=0$ 위의 점 $P$에 대하여 선분 $AP$를 $3:2$로 외분하는 점 $Q$가 나타내는 도형의 방정식이 $(x-a)^2+(y-b)^2=r^2$ ($r>0$)일 때, $a+b+r$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$18$",
    "solution": "점 $P(x_1, y_1)$, 점 $Q(x, y)$라 하면 $Q$는 선분 $AP$를 $3:2$로 외분하는 점이므로 $x = \\dfrac{3x_1 - 2(-3)}{3-2} = 3x_1+6 \\implies x_1 = \\dfrac{x-6}{3}$ $y = \\dfrac{3y_1 - 2(0)}{3-2} = 3y_1 \\implies y_1 = \\dfrac{y}{3}$ 점 $P(x_1, y_1)$이 원 $(x_1-2)^2+y_1^2=4$ 위의 점이므로 대입하면 $\\left(\\dfrac{x-6}{3}-2\\right)^2 + \\left(\\dfrac{y}{3}\\right)^2 = 4 \\iff (x-12)^2 + y^2 = 36 = 6^2$ 따라서 $a=12,; b=0,; r=6$이므로 $a+b+r = 12+0+6 = 18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분점 자취 문제에서 동점 $P$의 좌표를 구하려는 점 $Q$로 표현해 원의 방정식에 대입하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "외분점 관계식으로부터 $P$의 좌표를 $Q(x,y)$에 관한 식으로 나타낸 뒤 원래 원의 방정식 $(x_1-2)^2+y_1^2=4$에 대입해 자취를 구한다.",
    "decisiveStep": "$x_1=\\dfrac{x-6}{3},\\; y_1=\\dfrac{y}{3}$을 $(x_1-2)^2+y_1^2=4$에 대입해 정리한다.",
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
      "H15-SA-09"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a+b+r$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "외분",
            "quote": "선분 $AP$를 $3:2$로 외분하는 점",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "외분",
            "quote": "$3:2$로 외분하는 점 $Q$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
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
    "content": "세 직선 $y=3$, $x=-3$, $3x-4y-3=0$으로 둘러싸인 삼각형의 내접원의 방정식을 $x^2+y^2+Ax+By+C=0$이라 할 때, $A+B+C$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-2$",
    "solution": "세 직선의 교점은 $(-3,3),; (5,3),; (-3,-3)$이므로 이 삼각형은 두 변의 길이가 $8,; 6$이고 빗변의 길이가 $10$인 직각삼각형이다. 내접원의 반지름의 길이를 $r$이라 하면 삼각형의 넓이에서 $\\dfrac{1}{2}\\cdot 8\\cdot 6 = \\dfrac{1}{2}r(8+6+10) \\implies 24 = 12r \\implies r = 2$ 삼각형이 $x>-3,; y<3$ 영역에 있으므로 두 직선 $x=-3$과 $y=3$에 동시에 접하는 내접원의 중심은 $(-3+2,; 3-2) = (-1, 1)$이다. 따라서 내접원의 방정식은 $(x+1)^2+(y-1)^2=4$, 즉 $x^2+y^2+2x-2y-2=0$이다. 그러므로 $A=2,; B=-2,; C=-2$이고 $A+B+C = 2+(-2)+(-2) = -2$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 직선 y=3, x=-3, 3x-4y-3=0으로 둘러싸인 삼각형과 내접원 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q22"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q22"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 교점으로 직각삼각형을 파악하고 내접원 반지름 공식과 직각변 접점 조건으로 중심을 결정해 일반형으로 전개하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "세 직선으로 둘러싸인 직각삼각형의 세 변 길이 $6,8,10$에서 내접원 반지름 $r=2$를 구하고 $x=-3, y=3$에 접하는 중심 $(-1,1)$을 결정한다.",
    "decisiveStep": "넓이 $24=\\dfrac{1}{2}r(6+8+10)$으로 $r=2$를 구하고 직각 꼭짓점 $(-3,3)$에서 중심 $(-1,1)$을 찾는다.",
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
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$A+B+C$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "넓이",
            "quote": "삼각형의 넓이에서",
            "evidenceType": "IMPLIED",
            "justification": "삼각형 넓이 $=\\frac{1}{2}r(a+b+c)$ 공식으로 내접원의 반지름을 구한다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함. (원본 JS는 2022 개정 키로 표기되었으나 2022년 고1 기출이므로 2015 개정 수학(상)으로 정합화함.)"
  }
];
