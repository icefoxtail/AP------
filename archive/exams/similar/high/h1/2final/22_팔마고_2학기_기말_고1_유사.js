/* 2022학년도 팔마고 고1 2학기 기말고사 유사시험지 */
window.examTitle = "22_팔마고_2학기_기말_고1_유사";
window.examDisplayTitle = "22_팔마고_2학기_기말_고1_유사";
window.examMeta = {
  "stem": "22_팔마고_2학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/2final/22_팔마고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "subject": "고1",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-17"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "기본 그래프"
    ],
    "content": "다음 식의 분모를 $0$으로 만들지 않는 모든 실수 $x$에 대하여 $$\\frac{a}{x - 3} + \\frac{b}{x + 2} = \\frac{7x - 1}{x^2 - x - 6}$$ 이 성립할 때, $ab$의 값을 구하면?",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "좌변을 공통분모 $(x - 3)(x + 2) = x^2 - x - 6$으로 통분하면 $$\\frac{a}{x - 3} + \\frac{b}{x + 2} = \\frac{a(x + 2) + b(x - 3)}{(x - 3)(x + 2)} = \\frac{(a + b)x + (2a - 3b)}{x^2 - x - 6}$$ 양변의 분자를 비교하면 $x$에 대한 항등식이므로 $$a + b = 7, \\quad 2a - 3b = -1$$ 첫째 식의 양변에 $2$를 곱한 $2a + 2b = 14$에서 둘째 식을 빼면 $5b = 15$이므로 $b = 3$, $a = 4$입니다. 따라서 $ab = 4 \\times 3 = 12$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리식 통분과 일차 연립방정식을 결합한 기본 문항",
    "primaryMethod": "좌변을 (x-3)(x+2)로 통분해 분자 계수 비교로 a+b=7, 2a-3b=-1 연립",
    "decisiveStep": "분모가 x^2-x-6=(x-3)(x+2)임을 이용해 항등식 계수 비교",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
      "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT",
      "why": "high1.json H1-RPM-108(DIRECT_ACTIVE): 유리함수의 그래프/기본 그래프"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "통분",
            "src": "stem"
          },
          {
            "term": "상등",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리식",
            "src": "stem"
          },
          {
            "term": "방정식",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-108"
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
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": null,
    "category": "명제 > 명제와 조건",
    "tags": [
      "집합과 명제",
      "명제",
      "명제와 조건",
      "명제의 참·거짓"
    ],
    "content": "무리식 $\\frac{\\sqrt{x + 2}}{\\sqrt{4 - x}}$의 값이 실수이기 위한 $x$의 값의 범위는?",
    "choices": [
      "$-2 < x < 4$",
      "$-2 < x \\le 4$",
      "$-2 \\le x \\le 4$",
      "$-2 \\le x < 4$",
      "$x \\ge -2$"
    ],
    "answer": "④",
    "solution": "분자 $\\sqrt{x + 2}$가 실수가 되려면 $x + 2 \\ge 0 \\implies x \\ge -2$이어야 합니다. 분모 $\\sqrt{4 - x}$는 실수이면서 $0$이 아니어야 하므로 $4 - x > 0 \\implies x < 4$이어야 합니다. 두 조건의 공통범위를 구하면 $-2 \\le x < 4$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리식의 실수 조건 정의를 그대로 적용하는 1단계 문항",
    "primaryMethod": "분자 근호 안 x+2 >= 0과 분모 근호 안 4-x > 0 조건의 교집합 도출",
    "decisiveStep": "분모의 근호 안은 0이 될 수 없으므로 등호를 제외하고 4-x > 0 적용",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "명제와 조건",
      "l4": "명제의 참·거짓"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
      "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT",
      "why": "high1.json H1-RPM-093(DIRECT_ACTIVE): 명제와 조건/명제의 참·거짓"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부등식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "무리식",
            "src": "stem"
          },
          {
            "term": "실수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-093"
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
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": null,
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "${}_7\\mathrm{C}_3 - {}_4\\mathrm{P}_2$의 값은?",
    "choices": [
      "$23$",
      "$25$",
      "$27$",
      "$29$",
      "$31$"
    ],
    "answer": "①",
    "solution": "$${}_7\\mathrm{C}_3 = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35, \\quad {}_4\\mathrm{P}_2 = 4 \\times 3 = 12$$ 따라서 ${}_7\\mathrm{C}_3 - {}_4\\mathrm{P}_2 = 35 - 12 = 23$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합의 뜻과 계산 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열과 조합의 기본 기호 계산만으로 바로 답이 나오는 1단계 문항",
    "primaryMethod": "조합 {}_7C_3=35와 순열 {}_4P_2=12를 정의에 따라 각각 계산해 차감",
    "decisiveStep": "조합과 순열의 분모 팩토리얼 나눗셈 여부를 구분해 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_H1_BINOMIAL_PARAMETER_RELATION",
      "why": "high1.json H1-RPM-277(DIRECT_ACTIVE): 조합의 뜻과 계산/조합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "순열",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_H1_BINOMIAL_PARAMETER_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-277"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "평행이동"
    ],
    "content": "보기의 함수 중 그 그래프가 평행이동에 의하여 함수 $y = \\frac{2}{x - 1} + 3$의 그래프와 겹쳐지는 것만을 있는 대로 고른 것은? ㄱ. $y = \\frac{x - 1}{3 - x}$ ㄴ. $y = \\frac{2}{x}$ ㄷ. $y = \\frac{2x + 4}{x + 1}$ ㄹ. $y = \\frac{6x + 5}{3x + 1}$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "유리함수 $y = \\frac{k}{x - p} + q$의 그래프를 평행이동하면 $k$의 값은 변하지 않으므로 $k = 2$인 함수를 찾습니다.\n\n\n* ㄱ. $y = \\frac{x - 1}{-(x - 3)} = \\frac{-(x - 3) - 2}{x - 3} = -1 - \\frac{2}{x - 3}$ ($k = -2$)\n* ㄴ. $y = \\frac{2}{x}$ ($k = 2$)\n* ㄷ. $y = \\frac{2(x + 1) + 2}{x + 1} = 2 + \\frac{2}{x + 1}$ ($k = 2$)\n* ㄹ. $y = \\frac{2(3x + 1) + 3}{3x + 1} = 2 + \\frac{1}{x + \\frac{1}{3}}$ ($k = 1$) 따라서 겹쳐지는 것은 ㄴ, ㄷ입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 계수가 1이 아닌 유리식까지 표준형으로 고쳐 평행이동 불변량을 비교하는 문항",
    "primaryMethod": "4개 유리함수를 y = k/(x-p) + q 표준형으로 변형하여 k = 2 일치 여부 판별",
    "decisiveStep": "분모 x의 계수를 1로 맞춘 표준형에서 상수항 k 비교 (특히 ㄱ의 부호와 ㄹ의 x 계수 3 약분)",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "high1.json H1-RPM-109(DIRECT_ACTIVE): 유리함수의 그래프/평행이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "표준형",
            "src": "stem"
          },
          {
            "term": "평행이동",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "그래프",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H1-RPM-109"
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
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "단계별 선택"
    ],
    "content": "$4$명의 학생이 시험을 보기 전에 모두 자신의 필통을 $1$개씩 제출하였다. 시험이 끝난 후 한 명의 학생만 자신의 필통을 가져가는 방법의 수는? (단, 모든 학생이 시험이 끝난 후 필통을 $1$개씩 가져간다.)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "자신의 필통을 가져갈 학생 $1$명을 고르는 방법은 $4$가지입니다. 나머지 $3$명의 학생이 모두 다른 사람의 필통을 가져가는 방법(완전순열)은 $3$명이 하나의 순환 $(A \\to B \\to C \\to A)$ 또는 $(A \\to C \\to B \\to A)$으로 엇갈려 가져가는 $2$가지입니다. 따라서 구하는 방법의 수는 $4 \\times 2 = 8$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합·곱의 법칙 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정확히 1개만 일치하는 교란순열 응용 구조를 파악해야 하는 문항",
    "primaryMethod": "자기 필통을 가져갈 1명을 선택한 뒤 나머지 3명의 교란순열 2가지를 곱셈",
    "decisiveStep": "고정점 1명 선택(4가지)과 나머지 3명의 완전순열(2가지) 분리",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "단계별 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-123(DIRECT_ACTIVE): 합·곱의 법칙/단계별 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          },
          {
            "term": "열거",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "대응",
            "src": "stem"
          },
          {
            "term": "순서",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
    "rpmPrimaryRecordId": "H1-RPM-123"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 활용",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 활용",
      "유리함수와 그래프의 교점"
    ],
    "content": "함수 $f(x) = \\frac{ax + b}{x + c}$에 대하여 $f(3) = \\frac{3}{2}$이고 점 $(1, 2)$에 대하여 대칭일 때, $a^2 + b^2 + c^2$의 값은?",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "②",
    "solution": "$f(x) = \\frac{ax + b}{x + c} = a + \\frac{b - ac}{x + c}$의 두 점근선은 $x = -c$, $y = a$입니다. 점근선의 교점 $(-c, a)$가 대칭의 중심 $(1, 2)$와 같으므로 $c = -1$, $a = 2$입니다. $f(x) = \\frac{2x + b}{x - 1}$에 $f(3) = \\frac{3}{2}$을 대입하면 $$\\frac{6 + b}{3 - 1} = \\frac{3}{2} \\implies 6 + b = 3 \\implies b = -3$$ 따라서 $a^2 + b^2 + c^2 = 2^2 + (-3)^2 + (-1)^2 = 4 + 9 + 1 = 14$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 활용 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점과 한 점의 함숫값을 대입해 3개 미정계수를 순차 결정하는 문항",
    "primaryMethod": "대칭의 중심 (-c, a) = (1, 2)로부터 a, c를 구하고 f(3) = 3/2 대입으로 b 결정",
    "decisiveStep": "점근선의 교점 (-c, a)가 그래프의 대칭 중심임을 적용",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 활용",
      "l4": "유리함수와 그래프의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high1.json H1-RPM-114(DIRECT_ACTIVE): 유리함수의 활용/유리함수와 그래프의 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "점근선",
            "src": "stem"
          },
          {
            "term": "대칭성",
            "src": "stem"
          },
          {
            "term": "대입",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "함숫값",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H1-RPM-114"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 순열",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "순열",
      "일렬 배열"
    ],
    "content": "$history$의 $7$개의 문자를 일렬로 나열할 때, $h$와 $y$ 사이에 $2$개의 문자가 들어가도록 배열하는 방법의 수는?",
    "choices": [
      "$480$",
      "$600$",
      "$720$",
      "$960$",
      "$1080$"
    ],
    "answer": "④",
    "solution": "$h$와 $y$ 사이에 $2$개의 문자가 들어가려면 두 문자의 자리 번호의 차가 $3$이어야 합니다. $1$번부터 $7$번 자리 중 차가 $3$인 두 자리의 쌍은 $(1, 4), (2, 5), (3, 6), (4, 7)$의 $4$가지입니다. 각 자리 쌍에 $h, y$를 배치하는 방법은 $2! = 2$가지이고, 나머지 $5$개의 문자를 빈 자리에 나열하는 방법은 $5! = 120$가지입니다. 따라서 구하는 방법의 수는 $4 \\times 2 \\times 120 = 960$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위치 조건이 있는 순열에서 자리 쌍을 먼저 고정하면 바로 계산됨",
    "primaryMethod": "h와 y 사이 2문자가 들어가는 4가지 자리 쌍 (1,4)..(4,7)마다 2!×5! 곱셈",
    "decisiveStep": "두 문자 사이에 2개 문자가 놓이는 자리 쌍 4가지를 추출",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-124(DIRECT_ACTIVE): 순열/일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "팩토리얼",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "배치",
            "src": "stem"
          },
          {
            "term": "순서",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-124"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 활용",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 활용",
      "유리함수와 그래프의 교점"
    ],
    "content": "유리함수 $y = \\frac{x + 6}{x - 2}$의 그래프와 직선 $y = x + k$ ($k$는 실수)가 만나는 두 점 사이의 거리의 최솟값을 구하면?",
    "choices": [
      "$4\\sqrt{2}$",
      "$6$",
      "$8$",
      "$6\\sqrt{2}$",
      "$10$"
    ],
    "answer": "③",
    "solution": "두 교점의 $x$좌표를 $\\alpha, \\beta$ ($\\alpha \\ne \\beta$)라 하면 $\\frac{x + 6}{x - 2} = x + k$에서 $$x + 6 = (x + k)(x - 2) \\implies x^2 + (k - 3)x - (2k + 6) = 0$$ 이 이차방정식의 판별식은 $(k - 3)^2 + 4(2k + 6) = k^2 + 2k + 33 = (k + 1)^2 + 32 > 0$이므로 두 근의 차는 $$|\\alpha - \\beta| = \\sqrt{(k + 1)^2 + 32}$$ 두 교점은 기울기가 $1$인 직선 $y = x + k$ 위에 있으므로 $y$좌표의 차도 $|\\alpha - \\beta|$입니다. 따라서 두 점 사이의 거리는 $$\\sqrt{(\\alpha - \\beta)^2 + (\\alpha - \\beta)^2} = \\sqrt{2}\\sqrt{(k + 1)^2 + 32} = \\sqrt{2(k + 1)^2 + 64}$$ $(k + 1)^2 \\ge 0$이므로 $k = -1$일 때 최솟값은 $\\sqrt{64} = 8$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 활용 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계(또는 판별식), 두 점 사이의 거리, 이차식 최솟값을 연쇄 결합해야 함",
    "primaryMethod": "교점 이차방정식의 두 근 차 |α-β|를 판별식으로 구해 기울기 1 직선 위의 거리 sqrt(2)|α-β| 최소화",
    "decisiveStep": "기울기 1 직선 위의 두 점 거리가 sqrt(2)|α-β|임을 이용해 k에 대한 완전제곱식 생성",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 활용",
      "l4": "유리함수와 그래프의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high1.json H1-RPM-114(DIRECT_ACTIVE): 유리함수의 활용/유리함수와 그래프의 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "stem"
          },
          {
            "term": "완전제곱식",
            "src": "stem"
          },
          {
            "term": "거리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "직선",
            "src": "stem"
          },
          {
            "term": "교점",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H1-RPM-114"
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
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "합성함수 계산"
    ],
    "content": "함수 $$f(x) = \\begin{cases}-\\sqrt{7-x}&(x<6)\\\\\\sqrt{x}-3&(x\\ge6)\\end{cases}$$ 에 대하여 $(f^{-1} \\circ f^{-1})(a) = 25$를 만족시키는 $a$의 값은?",
    "choices": [
      "$-3$",
      "$-\\sqrt{7}$",
      "$-\\sqrt{5}$",
      "$-1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$(f^{-1} \\circ f^{-1})(a) = f^{-1}(f^{-1}(a)) = 25$이므로 양변에 $f$를 두 번 적용하면 $$f^{-1}(a) = f(25) \\implies a = f(f(25))$$ $25 \\ge 6$이므로 $f(25) = \\sqrt{25} - 3 = 5 - 3 = 2$입니다. 다시 $2 < 6$이므로 $f(2) = -\\sqrt{7 - 2} = -\\sqrt{5}$입니다. 따라서 $a = -\\sqrt{5}$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 성질로 f(f(25)) 변환 후 구간에 맞춰 두 번 대입하면 해결됨",
    "primaryMethod": "합성 역함수식 (f^{-1}∘f^{-1})(a)=25를 a=f(f(25))로 전환해 조각별 대입",
    "decisiveStep": "역함수를 직접 구하지 않고 f를 두 번 적용해 f(f(25)) 계산",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "합성함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITION_EVALUATION",
      "templateKey": "TPL_COMPOSITION_VALUE_DIRECT",
      "why": "high1.json H1-RPM-102(DIRECT_ACTIVE): 합성함수/합성함수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "역함수",
            "src": "stem"
          },
          {
            "term": "합성함수",
            "src": "stem"
          },
          {
            "term": "대입",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "조각함수",
            "src": "stem"
          },
          {
            "term": "무리함수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-102"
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
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "경우를 나누어 세기"
    ],
    "content": "선생님 $4$명, 학생 $3$명 중 학생을 $2$명 이상 포함하여 $4$명을 뽑아 일렬로 세울 때, 학생끼리 모두 이웃하는 경우의 수는?",
    "choices": [
      "$216$",
      "$228$",
      "$240$",
      "$252$",
      "$264$"
    ],
    "answer": "⑤",
    "solution": "뽑는 $4$명 중 학생 수에 따라 경우를 나눕니다.\n\n\n1. 학생 $2$명, 선생님 $2$명을 뽑는 경우: 뽑는 방법은 ${}_3\\mathrm{C}_2 \\times {}_4\\mathrm{C}_2 = 3 \\times 6 = 18$가지이고, 학생 $2$명을 한 묶음으로 보아 일렬로 세우는 방법은 $3! \\times 2! = 12$가지입니다. 따라서 $18 \\times 12 = 216$가지입니다.\n2. 학생 $3$명, 선생님 $1$명을 뽑는 경우: 뽑는 방법은 ${}_3\\mathrm{C}_3 \\times {}_4\\mathrm{C}_1 = 1 \\times 4 = 4$가지이고, 학생 $3$명을 한 묶음으로 보아 일렬로 세우는 방법은 $2! \\times 3! = 12$가지입니다. 따라서 $4 \\times 12 = 48$가지입니다.\n\n\n합의 법칙에 의하여 구하는 경우의 수는 $216 + 48 = 264$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합·곱의 법칙 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합 선택과 이웃 조건 묶음 순열을 두 경우로 나누어 합산해야 하는 표준 문항",
    "primaryMethod": "학생 수(2명, 3명)에 따라 조합으로 인원을 선발한 뒤 학생 묶음 순열 적용",
    "decisiveStep": "학생 2명 이상 조건을 2명+선생님2명과 3명+선생님1명 두 경우로 분리",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-122(DIRECT_ACTIVE): 합·곱의 법칙/경우를 나누어 세기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "순열",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "인접",
            "src": "stem"
          },
          {
            "term": "묶음",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
    "rpmPrimaryRecordId": "H1-RPM-122"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "정의역·공역·치역"
    ],
    "content": "두 집합 $X =\\{1, 2, 3\\}$, $Y =\\{1, 2, 3, 4, 5, 6, 7\\}$에 대하여 $X$에서 $Y$로의 함수 $f$ 중에서 $\\dfrac{f(x)-2}{f(x)-6} \\ne 0$, $f(1) < f(2)$를 만족시키는 함수의 개수는? (단, $x \\in X$)",
    "choices": [
      "$80$",
      "$70$",
      "$60$",
      "$50$",
      "$40$"
    ],
    "answer": "④",
    "solution": "모든 $x \\in X$에 대하여 $\\dfrac{f(x)-2}{f(x)-6} \\ne 0$이므로 $f(x)$는 $2$와 $6$이 될 수 없습니다. 따라서 가능한 치역의 후보 원소는 $\\{1,3,4,5,7\\}$의 $5$개입니다.\n\n\n* $f(1) < f(2)$를 만족하도록 $f(1), f(2)$를 정하는 방법: ${}_5\\mathrm{C}_2 = 10$가지\n* $f(3)$을 정하는 방법: $5$가지\n\n\n곱의 법칙에 의하여 구하는 함수의 개수는 $10 \\times 5 = 50$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수 조건식 해석과 순서 조건 조합, 자유 원소 배정을 결합한 문항",
    "primaryMethod": "금지된 함숫값 2, 6을 제외한 5개 원소에서 f(1)<f(2)를 조합 {}_5C_2로, f(3)을 5가지로 배정",
    "decisiveStep": "모든 x에 대한 곱 조건 {f(x)-2}{f(x)-6}≠0을 함숫값 2, 6 제외 조건으로 해석",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 뜻",
      "l4": "정의역·공역·치역"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
      "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION",
      "why": "high1.json H1-RPM-101(DIRECT_ACTIVE): 함수의 뜻/정의역·공역·치역"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "함수",
            "src": "stem"
          },
          {
            "term": "순서",
            "src": "stem"
          },
          {
            "term": "공역",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-101"
  },
  {
    "id": 12,
    "problemTypeKey": "PT_H1_IRRATIONAL_LINE_INTERSECTION",
    "templateKey": "TPL_H1_IRRATIONAL_CURVE_LINE_TANGENCY_PARAMETER",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": null,
    "category": "무리함수 > 무리함수의 활용",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 활용",
      "무리함수의 교점"
    ],
    "content": "무리함수 $y = -\\sqrt{x - 3}$의 그래프와 직선 $y = -x + k$가 한 점에서 만나도록 하는 실수 $k$의 최솟값은?",
    "choices": [
      "$2$",
      "$\\frac{9}{4}$",
      "$\\frac{5}{2}$",
      "$\\frac{11}{4}$",
      "$3$"
    ],
    "answer": "④",
    "solution": "교점의 방정식 $-\\sqrt{x - 3} = -x + k$에서 $k = x - \\sqrt{x - 3}$ ($x \\ge 3$)입니다. $t = \\sqrt{x - 3}$ ($t \\ge 0$)로 치환하면 $x = t^2 + 3$이므로 $$k = t^2 - t + 3 = \\left(t - \\frac{1}{2}\\right)^2 + \\frac{11}{4}$$ $t \\ge 0$에서 $t = \\frac{1}{2}$일 때 $k$는 최솟값 $\\frac{11}{4}$를 가지며, 이때 $t$의 값이 $\\frac{1}{2}$로 유일하므로 두 그래프는 한 점에서 만납니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 활용 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환을 통해 무리방정식을 이차함수 최솟값 문제로 바꾸는 표준 접근 필요",
    "primaryMethod": "t=sqrt(x-3)>=0 치환으로 k=t^2-t+3을 얻어 완전제곱식으로 접점에서의 최솟값 산출",
    "decisiveStep": "t >= 0 범위의 꼭짓점 t=1/2에서 직선이 곡선에 접하며 최솟값 11/4 달성",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 활용",
      "l4": "무리함수의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high1.json H1-RPM-121(DIRECT_ACTIVE): 무리함수의 활용/무리함수의 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "치환",
            "src": "stem"
          },
          {
            "term": "완전제곱식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "무리함수",
            "src": "stem"
          },
          {
            "term": "직선",
            "src": "stem"
          },
          {
            "term": "접함",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": null,
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "등식 $$\\frac{{}_n\\mathrm{C}_r}{5} = \\frac{{}_n\\mathrm{C}_{r+1}}{5} = \\frac{{}_n\\mathrm{C}_{r+2}}{3}$$ 을 만족시키는 자연수 $n, r$에 대하여 $n + 2r$의 값은?",
    "choices": [
      "$13$",
      "$14$",
      "$15$",
      "$16$",
      "$17$"
    ],
    "answer": "①",
    "solution": "연속한 조합의 비 $\\frac{{}_n\\mathrm{C}_{k+1}}{{}_n\\mathrm{C}_k} = \\frac{n - k}{k + 1}$을 이용합니다.\n\n\n1. $\\frac{{}_n\\mathrm{C}_{r+1}}{{}_n\\mathrm{C}_r} = 1 \\implies \\frac{n - r}{r + 1} = 1 \\implies n = 2r + 1$\n2. $\\frac{{}_n\\mathrm{C}_{r+2}}{{}_n\\mathrm{C}_{r+1}} = \\frac{3}{5} \\implies \\frac{n - r - 1}{r + 2} = \\frac{3}{5}$\n\n\n첫째 식 $n - r - 1 = r$을 둘째 식에 대입하면 $$\\frac{r}{r + 2} = \\frac{3}{5} \\implies 5r = 3r + 6 \\implies r = 3$$ 따라서 $n = 2(3) + 1 = 7$이고, $n + 2r = 7 + 6 = 13$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합의 뜻과 계산 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합의 성질과 연립일차방정식을 결합한 중난도 계산 문항",
    "primaryMethod": "연속 조합의 비 공식으로 n=2r+1과 (n-r-1)/(r+2)=3/5를 연립해 n, r 결정",
    "decisiveStep": "팩토리얼 약분으로 조합의 비를 유리식으로 단순화",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_H1_BINOMIAL_PARAMETER_RELATION",
      "why": "high1.json H1-RPM-277(DIRECT_ACTIVE): 조합의 뜻과 계산/조합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_H1_BINOMIAL_PARAMETER_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-277"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": null,
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "원 위에 같은 간격으로 놓인 $8$개의 점 중에서 $3$개의 점을 꼭짓점으로 하는 삼각형 중 직각삼각형이 아닌 삼각형의 개수를 $p$, $4$개의 점을 꼭짓점으로 하는 사각형 중 직사각형의 개수를 $q$라 할 때, $p + q$의 값은?",
    "choices": [
      "$34$",
      "$36$",
      "$38$",
      "$40$",
      "$42$"
    ],
    "answer": "③",
    "solution": "원 위에 같은 간격으로 놓인 $8$개의 점에서 지름은 $4$개입니다.\n\n\n* 전체 삼각형의 개수: ${}_8\\mathrm{C}_3 = \\frac{8 \\times 7 \\times 6}{6} = 56$\n* 직각삼각형의 개수: 지름 $4$개 중 하나를 빗변으로 하고 나머지 $6$개의 점 중 하나를 고르면 되므로 $4 \\times 6 = 24$ 따라서 $p = 56 - 24 = 32$입니다.\n* 직사각형의 개수: 서로 다른 두 지름의 양 끝점 $4$개를 이으면 직사각형이 되므로 $q = {}_4\\mathrm{C}_2 = 6$입니다.\n\n\n따라서 $p + q = 32 + 6 = 38$입니다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 위에 등간격으로 배치된 8개의 점 도형",
      "constructionSpec": {
        "qid": "Q14",
        "engine": "UNSUPPORTED",
        "reason": "원 위에 등간격으로 배치된 8개의 점 도형",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형의 기하적 성질(지름과 원주각)을 조합 계산으로 연결해야 함",
    "primaryMethod": "원 위의 지름 4개를 기준으로 직각삼각형 수(4×6)와 직사각형 수({}_4C_2) 산출",
    "decisiveStep": "원주각 90도 성질로 직각삼각형과 직사각형을 지름 선택 문제로 환원",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-128(DIRECT_ACTIVE): 조합의 뜻과 계산/조합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "원",
            "src": "stem"
          },
          {
            "term": "삼각형",
            "src": "stem"
          },
          {
            "term": "직각삼각형",
            "src": "stem"
          },
          {
            "term": "직사각형",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "rpmPrimaryRecordId": "H1-RPM-128"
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
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 순열",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "순열",
      "일렬 배열"
    ],
    "content": "$P, O, W, E, R$의 $5$개의 문자를 한 번씩 써서 사전식으로 나열할 때, $PROWE$는 $x$번째 나오는 문자이다. 이때 $x$의 값은?",
    "choices": [
      "$60$",
      "$61$",
      "$62$",
      "$63$",
      "$64$"
    ],
    "answer": "⑤",
    "solution": "$5$개의 문자를 알파벳 순서대로 나열하면 $E < O < P < R < W$입니다. $PROWE$보다 앞에 나오는 문자열의 개수를 앞자리부터 셉니다.\n\n\n1. 첫째 자리가 $E, O$인 경우: $2 \\times 4! = 48$개\n2. 첫째 자리가 $P$이고 둘째 자리가 $E, O$인 경우: $2 \\times 3! = 12$개\n3. 앞 두 자리가 $PR$이고 셋째 자리가 $E$인 경우: $2! = 2$개\n4. 앞 세 자리가 $PRO$인 경우: $PROEW$가 $1$개 앞서고, 그 다음이 $PROWE$입니다.\n\n\n따라서 $PROWE$보다 앞선 문자열은 $48 + 12 + 2 + 1 = 63$개이므로 $x = 64$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사전식 배열의 순번을 팩토리얼 합산으로 구하는 전형적 문항",
    "primaryMethod": "알파벳 순서 E<O<P<R<W를 기준으로 각 자릿수별 앞선 순열 개수를 누적 합산",
    "decisiveStep": "PRO로 시작하는 2개 중 PROEW(63번째) 다음이 PROWE(64번째)임을 확인",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_H1_ARRANGEMENT_LEXICOGRAPHIC_RANK",
      "why": "high1.json H1-RPM-283(DIRECT_ACTIVE): 순열/일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "팩토리얼",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "순서",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_H1_ARRANGEMENT_LEXICOGRAPHIC_RANK",
    "rpmPrimaryRecordId": "H1-RPM-283"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "평행이동"
    ],
    "content": "두 무리함수 $f(x) = \\sqrt{x + 3} + 4$, $g(x) = \\sqrt{-x + 3} - 4$의 그래프와 두 직선 $x = -3$, $x = 3$으로 둘러싸인 도형의 넓이를 구하면?",
    "choices": [
      "$36$",
      "$48$",
      "$54$",
      "$60$",
      "$72$"
    ],
    "answer": "②",
    "solution": "$f(x) = 4 + \\sqrt{x + 3}$의 그래프는 직선 $y = 4$보다 $\\sqrt{x + 3}$만큼 위에 있고, $g(x) = -4 + \\sqrt{3 - x}$의 그래프는 직선 $y = -4$보다 $\\sqrt{3 - x}$만큼 위에 있습니다. 이때 $y = \\sqrt{x + 3}$과 $y = \\sqrt{3 - x}$의 그래프는 $y$축에 대하여 서로 대칭이므로 구간 $-3 \\le x \\le 3$에서 두 곡선 아래 부분의 넓이가 서로 같습니다. 따라서 직사각형($-3 \\le x \\le 3$, $-4 \\le y \\le 4$) 위쪽으로 더해지는 넓이와 아래쪽에서 빠지는 넓이가 상쇄되므로, 구하는 넓이는 직사각형의 넓이 $$(3 - (-3)) \\times (4 - (-4)) = 6 \\times 8 = 48$$ 입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "적분 없이 무리함수의 대칭성과 평행이동만으로 도형 넓이를 재구성해야 함",
    "primaryMethod": "y=sqrt(x+3)과 y=sqrt(3-x)의 y축 대칭성을 이용해 도형 넓이를 가로 6, 세로 8 직사각형으로 등적변형",
    "decisiveStep": "y=4 위쪽의 추가 넓이와 y=-4 위쪽의 제외 넓이가 대칭으로 상쇄됨을 포착",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": "TPL_GRAPH_AREA_BY_SYMMETRY",
      "why": "high1.json H1-RPM-276(DIRECT_ACTIVE): 무리함수의 그래프/평행이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대칭이동",
            "src": "stem"
          },
          {
            "term": "평행이동",
            "src": "stem"
          },
          {
            "term": "넓이",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "무리함수",
            "src": "stem"
          },
          {
            "term": "그래프",
            "src": "stem"
          },
          {
            "term": "직사각형",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_GRAPH_AREA_BY_SYMMETRY",
    "rpmPrimaryRecordId": "H1-RPM-276"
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
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": null,
    "category": "집합의 뜻과 포함 관계 > 집합과 원소",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합과 원소",
      "유한집합 원소 개수"
    ],
    "content": "집합 $X =\\{1, 2, 3, 4, 5, 6\\}$의 부분집합 중에서 두 부분집합 $A, B$를 택할 때, 다음 조건을 만족시키는 경우의 수는? (가) $A \\cap B \\ne \\varnothing$ (나) $n(A) = 3$, $n(B) = 2$",
    "choices": [
      "$320$",
      "$300$",
      "$280$",
      "$260$",
      "$240$"
    ],
    "answer": "⑤",
    "solution": "원소 $6$개 중 $n(A) = 3$, $n(B) = 2$가 되도록 두 집합 $A, B$를 택하는 전체 경우의 수는 $${}_6\\mathrm{C}_3 \\times {}_6\\mathrm{C}_2 = 20 \\times 15 = 300$$ 이 중 $A \\cap B = \\varnothing$인 경우는 $A$의 원소 $3$개를 먼저 고른 뒤 남은 $3$개의 원소에서 $B$의 원소 $2$개를 고르는 경우이므로 $${}_6\\mathrm{C}_3 \\times {}_3\\mathrm{C}_2 = 20 \\times 3 = 60$$ 따라서 $A \\cap B \\ne \\varnothing$인 경우의 수는 여사건에 의하여 $300 - 60 = 240$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합과 원소 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분집합 크기 조건과 공집합이 아닐 조건을 여사건 조합으로 처리하는 문항",
    "primaryMethod": "전체 부분집합 쌍 {}_6C_3×{}_6C_2에서 서로소인 쌍 {}_6C_3×{}_3C_2를 여사건으로 차감",
    "decisiveStep": "교집합이 공집합이 아닌 사건을 여사건(서로소)으로 전환",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합과 원소",
      "l4": "유한집합 원소 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_CARDINALITY",
      "templateKey": "TPL_SET_CARDINALITY_DIRECT",
      "why": "high1.json H1-RPM-081(DIRECT_ACTIVE): 집합과 원소/유한집합 원소 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "부분집합",
            "src": "stem"
          },
          {
            "term": "교집합",
            "src": "stem"
          },
          {
            "term": "원소의개수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_SET_CARDINALITY_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-081"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "평행이동"
    ],
    "content": "함수 $f(x) = \\frac{2x - 5}{x - 2}$에 대하여 $f^1 = f$, $f^{n+1} = f \\circ f^n$ ($n$은 자연수)으로 정의할 때, $f^{103}(0)$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\frac{5}{2}$",
    "solution": "$$f(f(x)) = \\frac{2\\left(\\frac{2x - 5}{x - 2}\\right) - 5}{\\frac{2x - 5}{x - 2} - 2} = \\frac{4x - 10 - 5x + 10}{2x - 5 - 2x + 4} = \\frac{-x}{-1} = x$$ 이므로 $f^2$는 항등함수(주기 $2$)입니다. 따라서 $103 = 2 \\times 51 + 1$이므로 $f^{103}(0) = f(0) = \\frac{-5}{-2} = \\frac{5}{2}$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 2회 합성이 항등함수가 되는 주기를 확인해 바로 함숫값을 구하는 문항",
    "primaryMethod": "f(f(x))=x임을 확인해 주기 2를 구한 뒤 f^{103}(0)=f(0) 계산",
    "decisiveStep": "f(f(x))=x 항등함수 성질 발견",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "high1.json H1-RPM-109(DIRECT_ACTIVE): 유리함수의 그래프/평행이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "반복합성",
            "src": "stem"
          },
          {
            "term": "주기",
            "src": "stem"
          },
          {
            "term": "대입",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "항등함수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H1-RPM-109"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": null,
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "$A, B, C, D, E$ 다섯 명에게 같은 종류의 사탕을 $1$명당 $1$개 이상 $7$개 미만으로 나누어 주려고 한다. $A, B, C, D, E$가 받는 사탕의 개수를 각각 $a, b, c, d, e$라 할 때, $a \\le b \\le c < d < e$를 만족시키도록 나누어 주는 경우의 수를 구하시오.",
    "choices": [],
    "answer": "$56$",
    "solution": "$1 \\le a \\le b \\le c < d < e \\le 6$이므로 $d$의 값은 $2, 3, 4, 5$가 가능합니다. $d$가 정해지면 $1 \\le a \\le b \\le c \\le d - 1$에서 $A' = a$, $B' = b + 1$, $C' = c + 2$라 두면 $1 \\le A' < B' < C' \\le d + 1$이므로 $(a, b, c)$를 정하는 경우의 수는 ${}_{d+1}\\mathrm{C}_3$이고, $e$는 $d + 1$부터 $6$까지 $(6 - d)$가지입니다.\n\n\n* $d = 2$일 때: ${}_3\\mathrm{C}_3 \\times 4 = 1 \\times 4 = 4$\n* $d = 3$일 때: ${}_4\\mathrm{C}_3 \\times 3 = 4 \\times 3 = 12$\n* $d = 4$일 때: ${}_5\\mathrm{C}_3 \\times 2 = 10 \\times 2 = 20$\n* $d = 5$일 때: ${}_6\\mathrm{C}_3 \\times 1 = 20 \\times 1 = 20$\n\n\n따라서 구하는 경우의 수는 $4 + 12 + 20 + 20 = 56$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합의 뜻과 계산 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호와 부등호가 섞인 5변수 부등식에서 기준 변수 d 설정 및 중복조합 변환이 필요함",
    "primaryMethod": "d=2,3,4,5로 기준을 나누어 1<=a<=b<=c<=d-1의 중복조합 {}_{d+1}C_3과 e의 선택 수 (6-d) 곱셈 합산",
    "decisiveStep": "등호 포함 부등식 a<=b<=c<=d-1을 치환(또는 중복조합)으로 순증가 조합 {}_{d+1}C_3으로 변환",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-128(DIRECT_ACTIVE): 조합의 뜻과 계산/조합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "치환",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "부등식",
            "src": "stem"
          },
          {
            "term": "순서",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "rpmPrimaryRecordId": "H1-RPM-128"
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
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "기본 그래프"
    ],
    "content": "$x = \\sqrt{3}$일 때, $\\frac{3(x + 1)}{1 + \\sqrt{x + 1}} + \\frac{3(x + 1)}{1 - \\sqrt{x + 1}} = a + b\\sqrt{3}$이다. 유리수 $a, b$에 대하여 $a + b$의 값을 구하시오.",
    "choices": [],
    "answer": "$-8$",
    "solution": "$t = x + 1$로 치환하여 두 분수를 통분하면 $$\\frac{3t}{1 + \\sqrt{t}} + \\frac{3t}{1 - \\sqrt{t}} = \\frac{3t(1 - \\sqrt{t}) + 3t(1 + \\sqrt{t})}{1 - t} = \\frac{6t}{1 - t}$$ $t = x + 1 = 1 + \\sqrt{3}$을 대입하면 $1 - t = -\\sqrt{3}$이므로 $$\\frac{6(1 + \\sqrt{3})}{-\\sqrt{3}} = -\\frac{6}{\\sqrt{3}} - 6 = -2\\sqrt{3} - 6 = -6 - 2\\sqrt{3}$$ 따라서 $a = -6$, $b = -2$이므로 $a + b = -6 + (-2) = -8$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모가 켤레 무리식인 두 분수를 통분한 뒤 대입·유리화하는 표준 계산 문항",
    "primaryMethod": "t=x+1 치환 후 합차 공식 통분으로 6t/(1-t)를 구하고 x=sqrt(3) 대입 및 유리화",
    "decisiveStep": "대입 전에 먼저 통분하여 근호 항 sqrt(t)를 소거",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "high1.json H1-RPM-115(DIRECT_ACTIVE): 무리함수의 그래프/기본 그래프"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "치환",
            "src": "stem"
          },
          {
            "term": "통분",
            "src": "stem"
          },
          {
            "term": "유리화",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "무리식",
            "src": "stem"
          },
          {
            "term": "상등",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-115"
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
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "유리함수 > 점근선과 위치",
    "tags": [
      "함수",
      "유리함수",
      "점근선과 위치",
      "그래프의 사분면"
    ],
    "content": "함수 $y = a\\sqrt{x + b} + c$의 그래프의 시작점 $(-b,c)$가 제$2$사분면에 있고 그래프가 오른쪽 위로 뻗을 때, 함수 $y = \\frac{bx + c}{x + a}$의 그래프가 항상 지나는 사분면을 모두 구하시오. (단, $a, b, c$는 상수이고 $ab \\ne c$이다.)",
    "choices": [],
    "answer": "제$1$사분면, 제$2$사분면, 제$3$사분면",
    "solution": "$y = a\\sqrt{x + b} + c$의 시작점 $(-b, c)$가 제$2$사분면에 있으므로 $-b < 0 \\implies b > 0$, $c > 0$이고, 오른쪽 위로 뻗으므로 $a > 0$입니다. 또한 $ab \\ne c$이므로 $-a \\ne -\\frac{c}{b}$입니다. 함수 $y = \\frac{bx + c}{x + a}$에서 $x$의 범위를 나누어 부호를 판정합니다.\n\n\n1. $x > 0$일 때: $bx + c > 0$, $x + a > 0$이므로 항상 $y > 0$입니다. 따라서 제$1$사분면을 지나고, 제$4$사분면은 절대 지나지 않습니다.\n2. $-a$와 $-\\frac{c}{b}$ 사이의 $x$에 대하여: 두 수 모두 음수이므로 $x < 0$이고, 분자 $bx + c$와 분모 $x + a$의 부호가 서로 반대이므로 $y < 0$입니다. 따라서 제$3$사분면을 지납니다.\n3. $x < -a$이면서 $x < -\\frac{c}{b}$인 충분히 작은 음수 $x$에 대하여: $bx + c < 0$, $x + a < 0$이므로 $y > 0$이고 $x < 0$입니다. 따라서 제$2$사분면을 지납니다.\n\n\n그러므로 항상 지나는 사분면은 제$1$사분면, 제$2$사분면, 제$3$사분면입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점근선과 위치 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선과 절편의 대소 관계가 미정인 상태에서 구간별 부호 논증으로 통과 사분면을 결정해야 함",
    "primaryMethod": "무리함수 그래프에서 a>0, b>0, c>0을 읽은 뒤 유리함수의 두 영점 -a, -c/b 구간별 부호 판정",
    "decisiveStep": "c-ab의 부호가 미정인 상태에서 -a와 -c/b 사이 구간의 부호 반전을 이용해 제3사분면 통과 증명",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "점근선과 위치",
      "l4": "그래프의 사분면"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
      "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT",
      "why": "high1.json H1-RPM-111(DIRECT_ACTIVE): 점근선과 위치/그래프의 사분면"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부호",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "그래프",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "무리함수",
            "src": "stem"
          },
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "통과",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-111"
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
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": null,
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "$1$부터 $15$까지의 자연수가 하나씩 적혀 있는 $15$장의 카드에서 $2$장을 택할 때, $2$장의 카드에 적힌 두 수가 $1$ 이외의 공약수를 갖는 경우의 수를 구하시오.",
    "choices": [],
    "answer": "$34$",
    "solution": "두 수가 $1$ 이외의 공약수를 가지려면 공통인 소인수($2, 3, 5, 7$)를 가져야 합니다. ($11$ 이상의 소수는 $15$ 이하에 배수가 $1$개뿐입니다.)\n\n\n1. 두 수 모두 $2$의 배수 ($2, 4, 6, 8, 10, 12, 14$의 $7$개): ${}_7\\mathrm{C}_2 = 21$가지\n2. 두 수 모두 $3$의 배수 ($3, 6, 9, 12, 15$의 $5$개): ${}_5\\mathrm{C}_2 = 10$가지\n3. 두 수 모두 $5$의 배수 ($5, 10, 15$의 $3$개): ${}_3\\mathrm{C}_2 = 3$가지\n4. 두 수 모두 $7$의 배수 ($7, 14$의 $2$개): ${}_2\\mathrm{C}_2 = 1$가지\n\n\n이 중 두 수가 동시에 $6$의 배수인 경우 $(6, 12)$ $1$가지는 $2$의 배수와 $3$의 배수에서 중복 계산되었으므로 $1$을 뺍니다. ($10, 14, 15$의 배수는 각각 $1$개씩뿐이므로 중복되는 쌍이 없습니다.) 따라서 구하는 경우의 수는 $21 + 10 + 3 + 1 - 1 = 34$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합의 뜻과 계산 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소인수별 배수 집합을 분류하고 6의 배수 교집합 중복을 정확히 제거해야 함",
    "primaryMethod": "15 이하에서 배수가 2개 이상인 소수 2, 3, 5, 7별로 쌍을 세고 공통 6의 배수 쌍 (6, 12) 중복 제외",
    "decisiveStep": "공약수 존재 조건을 소인수 2, 3, 5, 7 공유 사건으로 분해해 포함·배제 적용",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_H1_BINOMIAL_PARAMETER_RELATION",
      "why": "high1.json H1-RPM-277(DIRECT_ACTIVE): 조합의 뜻과 계산/조합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "배수",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "약수",
            "src": "stem"
          },
          {
            "term": "소수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_H1_BINOMIAL_PARAMETER_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-277"
  }
];
