window.examTitle = "22_순천여고_1학기_기말_고1_유사";

window.examDisplayTitle = "22_순천여고_1학기_기말_고1_유사";

window.examMeta = {
  "stem": "22_순천여고_1학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/1final/22_순천여고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "subject": "수학(상)",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-11-22"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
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
    "content": "두 점 $(a,7)$, $(-2,-1)$ 사이의 거리가 $10$일 때, 양수 $a$의 값은? [3.5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "두 점 $(a,7)$, $(-2,-1)$ 사이의 거리가 $10$이므로 $\\sqrt{(a+2)^2+(7-(-1))^2} = 10 \\implies (a+2)^2 + 64 = 100$ $(a+2)^2 = 36 \\implies a+2 = \\pm 6$ $a>0$이므로 $a+2=6 \\implies a=4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 사이의 거리 공식을 직접 적용해 미지 좌표를 구하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "두 점 사이의 거리 공식 $(a+2)^2+8^2=10^2$을 세워 양수 $a$를 구한다.",
    "decisiveStep": "$(a+2)^2=36$에서 양수 조건 $a>0$에 맞는 $a=4$를 선택한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "quote": "사이의 거리가 $10$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "quote": "사이의 거리가 $10$"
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
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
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
    "content": "일차부등식 $|2x-5|\\le 9$의 해가 $\\alpha\\le x\\le \\beta$일 때, $\\alpha+\\beta$의 값은? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$|2x-5|\\le 9 \\iff -9 \\le 2x-5 \\le 9 \\iff -4 \\le 2x \\le 14 \\iff -2 \\le x \\le 7$ 따라서 $\\alpha=-2,\\; \\beta=7$이므로 $\\alpha+\\beta = -2+7 = 5$이다.",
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
    "difficultyReason": "기본 절댓값 일차부등식을 풀어 해의 양 끝값 합을 구하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "절댓값 부등식 $|2x-5|\\le 9$를 연립일차부등식 $-9\\le 2x-5\\le 9$로 풀어 $\\alpha,\\beta$의 합을 구한다.",
    "decisiveStep": "$-9\\le 2x-5\\le 9$의 각 변에 $5$를 더하고 $2$로 나눈다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$\\alpha+\\beta$의 값은?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "quote": "$|2x-5|\\le 9$",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 기호를 사잇값 부등식으로 풀어낸다."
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
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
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
    "content": "두 점 $(1,a)$, $(4,-5)$를 지나는 직선이 직선 $y=-3x+2$와 평행할 때, $a$의 값은? [3.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "두 직선이 서로 평행하므로 기울기가 같다. $\\dfrac{-5-a}{4-1} = -3 \\implies -5-a = -9 \\implies a = 4$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 위치 관계 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건에서 두 점의 기울기가 $-3$과 같음을 바로 세우는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "평행한 두 직선의 기울기가 같음을 이용해 두 점 $(1,a), (4,-5)$의 기울기 등식을 푼다.",
    "decisiveStep": "$\\dfrac{-5-a}{4-1}=-3$을 세워 $a$를 구한다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "quote": "기울기가 같다",
            "evidenceType": "NAMED"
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
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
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
    "content": "원 $x^2+y^2=9$에 접하고 기울기가 $2$인 접선의 방정식이 $y=2x\\pm k$일 때, 양수 $k$의 값은? [3.7점]",
    "choices": [
      "$4\\sqrt{5}$",
      "$3\\sqrt{5}$",
      "$2\\sqrt{5}$",
      "$\\sqrt{15}$",
      "$3$"
    ],
    "answer": "②",
    "solution": "원 $x^2+y^2=9$의 반지름의 길이가 $r=3$이고 접선의 기울기가 $m=2$이므로 접선의 방정식은 $y = 2x \\pm 3\\sqrt{2^2+1} = 2x \\pm 3\\sqrt{5}$ 따라서 양수 $k$의 값은 $3\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기가 주어진 원의 접선 공식을 직접 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "원점 중심 원에 기울기 $m$이 주어진 접선 공식 $y=mx\\pm r\\sqrt{m^2+1}$을 적용해 $k$를 구한다.",
    "decisiveStep": "공식 $k=r\\sqrt{m^2+1}$에 $r=3, m=2$를 대입한다.",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "양수 $k$의 값은?"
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
            "quote": "기울기가 $2$"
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
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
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
      "일반형에서 원 찾기"
    ],
    "content": "$x,y$에 대한 이차방정식 $x^2+y^2-4x+6y+a+9=0$이 원을 나타내도록 하는 정수 $a$의 최댓값은? [3.8점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "주어진 방정식을 표준형으로 변형하면 $(x-2)^2 + (y+3)^2 = 4 + 9 - (a+9) = 4 - a$ 이 방정식이 원을 나타내려면 $4-a > 0 \\implies a < 4$ 따라서 정수 $a$의 최댓값은 $3$이다.",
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
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "일반형을 표준형으로 고친 뒤 $r^2>0$ 부등식으로 정수 최댓값을 찾는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "원의 일반형을 표준형으로 변형해 우변 $4-a>0$ 조건을 구하고 정수 $a$의 최댓값을 찾는다.",
    "decisiveStep": "완전제곱식 정리 후 $4-a>0$에서 $a<4$를 도출한다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최댓값",
            "quote": "정수 $a$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "표준형으로 변형하면",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 정리하여 반지름 제곱이 양수임을 이용한다."
          }
        ],
        "condition": [
          {
            "term": "원",
            "quote": "원을 나타내도록"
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
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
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
    "content": "점 $(a,2)$에서 두 직선 $x-3y+4=0$, $3x+y-1=0$까지의 거리가 같을 때, 모든 실수 $a$의 값의 합은? [3.8점]",
    "choices": [
      "$-\\dfrac{5}{4}$",
      "$-\\dfrac{3}{4}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{5}{4}$"
    ],
    "answer": "①",
    "solution": "점 $(a,2)$에서 두 직선까지의 거리가 같으므로 $\\dfrac{|a-3(2)+4|}{\\sqrt{1^2+(-3)^2}} = \\dfrac{|3a+2-1|}{\\sqrt{3^2+1^2}} \\implies |a-2| = |3a+1|$ (i) $a-2 = 3a+1 \\implies 2a=-3 \\implies a=-\\dfrac{3}{2}$ (ii) $a-2 = -(3a+1) \\implies 4a=1 \\implies a=\\dfrac{1}{4}$ 따라서 모든 $a$의 값의 합은 $-\\dfrac{3}{2}+\\dfrac{1}{4} = -\\dfrac{5}{4}$이다.",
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
    "difficultyReason": "점과 직선 사이의 거리 등식과 절댓값 방정식의 두 해를 구하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "점과 직선 사이의 거리 공식을 두 직선에 적용해 절댓값 방정식 $|a-2|=|3a+1|$을 푼다.",
    "decisiveStep": "분모가 $\\sqrt{10}$으로 같으므로 $|a-2|=|3a+1|$을 부호 두 경우로 나눈다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q06",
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
            "quote": "두 직선까지의 거리가 같으므로",
            "evidenceType": "IMPLIED",
            "justification": "각 직선까지의 거리 공식을 등치시켜 절댓값 방정식을 푼다."
          }
        ],
        "condition": [
          {
            "term": "거리",
            "quote": "거리가 같을 때"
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
    "points": 3.9,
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
    "content": "원 $x^2+y^2=10$ 위의 점 $(-1,3)$에서의 접선이 원 $(x+a)^2+(y-2)^2=4$의 넓이를 이등분할 때, 상수 $a$의 값은? [3.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "원 $x^2+y^2=10$ 위의 점 $(-1,3)$에서의 접선의 방정식은 $-x+3y=10$ 이 직선이 원 $(x+a)^2+(y-2)^2=4$의 넓이를 이등분하므로 원의 중심 $(-a, 2)$를 지난다. $-(-a)+3(2)=10 \\implies a+6=10 \\implies a=4$",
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
    "difficultyReason": "원의 접선 방정식 작성과 넓이 이등분(중심 통과) 조건을 결합한 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "접선 $-x+3y=10$이 다른 원의 넓이를 이등분하므로 그 원의 중심 $(-a,2)$를 지난다는 조건을 대입해 $a$를 구한다.",
    "decisiveStep": "접선 방정식에 중심 $(-a,2)$를 대입한다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "상수 $a$의 값은?"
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
            "term": "넓이",
            "quote": "넓이를 이등분할 때"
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "직선에 대한 대칭"
    ],
    "content": "원 $x^2+y^2-2ax+6y-3=0$을 직선 $y=x$에 대하여 대칭이동하면 원 $(x+3)^2+(y-2)^2=r^2$ ($r>0$)과 일치할 때, 상수 $a,r$에 대하여 $a+r$의 값은? [3.9점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$x^2+y^2-2ax+6y-3=0$을 표준형으로 고치면 $(x-a)^2+(y+3)^2 = a^2+12$ 이 원의 중심 $(a,-3)$을 직선 $y=x$에 대하여 대칭이동한 점은 $(-3,a)$이고, 대칭이동해도 반지름은 변하지 않는다. 이동한 원 $(x+3)^2+(y-2)^2=r^2$의 중심이 $(-3,2)$이므로 $a=2$이다. 따라서 $r^2 = 2^2+12 = 16$에서 $r=4$ ($r>0$)이므로 $a+r = 2+4 = 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 표준형 변형 후 $y=x$ 대칭이동에서 중심과 반지름을 비교하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "원의 표준형 중심 $(a,-3)$을 $y=x$ 대칭이동한 $(-3,a)$를 $(-3,2)$와 비교해 $a=2$를 구하고 반지름 불변으로 $r=4$를 구한다.",
    "decisiveStep": "중심 $(-3,a)=(-3,2)$에서 $a=2$를 먼저 구한 뒤 $r^2=a^2+12$에 대입한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "직선에 대한 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-12-REFLECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-11"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a+r$의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "quote": "직선 $y=x$에 대하여 대칭이동",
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
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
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
    "content": "네 점 $A(a,0)$, $B(2,3)$, $C(b,c)$, $D(5,0)$을 꼭짓점으로 하는 사각형 $ABCD$가 평행사변형일 때, 삼각형 $ABC$의 무게중심의 좌표가 $(p,q)$이다. $p+q$의 값은? [4.0점]",
    "choices": [
      "$3$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$"
    ],
    "answer": "④",
    "solution": "평행사변형 $ABCD$의 두 대각선 $AC$와 $BD$의 중점이 일치하므로 $\\dfrac{a+b}{2} = \\dfrac{2+5}{2} \\implies a+b = 7$, $\\quad \\dfrac{0+c}{2} = \\dfrac{3+0}{2} \\implies c = 3$ 따라서 삼각형 $ABC$의 무게중심 $(p,q)$는 $p = \\dfrac{a+2+b}{3} = \\dfrac{7+2}{3} = 3$, $\\quad q = \\dfrac{0+3+3}{3} = 2$ 그러므로 $p+q = 3+2 = 5$이다.",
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
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "평행사변형 대각선 이등분 성질로 미지수의 합을 구해 무게중심에 대입하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "평행사변형의 두 대각선 중점 일치 조건으로 $a+b=7,\\; c=3$을 구한 뒤 개별 $a,b$ 없이 무게중심 $(p,q)$를 계산한다.",
    "decisiveStep": "대각선 중점 일치로 합 $a+b=7$을 바로 무게중심 $x$좌표 식에 대입한다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$p+q$의 값은?"
          }
        ],
        "method": [
          {
            "term": "중점",
            "quote": "두 대각선 $AC$와 $BD$의 중점이 일치",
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
    "content": "세 점 $A(1,2)$, $B(7,-1)$, $C(3,7)$을 꼭짓점으로 하는 삼각형 $ABC$에 대하여 점 $A$를 지나는 직선이 선분 $BC$와 만나는 점을 $D$라 하자. 삼각형 $ABD$의 넓이가 삼각형 $ACD$의 넓이의 $3$배가 되는 점 $D$의 좌표가 $(a,b)$일 때, $a-b$의 값은? [4.0점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "두 삼각형 $ABD$와 $ACD$는 높이가 같으므로 넓이의 비는 밑변의 길이 비와 같다. $\\triangle ABD = 3\\triangle ACD \\implies \\overline{BD} : \\overline{DC} = 3 : 1$ 따라서 점 $D$는 선분 $BC$를 $3:1$로 내분하는 점이므로 $a = \\dfrac{3\\cdot 3 + 1\\cdot 7}{3+1} = 4,\\quad b = \\dfrac{3\\cdot 7 + 1\\cdot(-1)}{3+1} = 5$ 그러므로 $a-b = 4-5 = -1$이다.",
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
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 넓이 비를 선분의 내분비로 해석하여 내분점 좌표를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "넓이 비 $\\triangle ABD=3\\triangle ACD$로부터 점 $D$가 선분 $BC$의 $3:1$ 내분점임을 파악해 좌표를 구한다.",
    "decisiveStep": "점 $D$를 선분 $BC$의 $3:1$ 내분점으로 해석한다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a-b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "내분",
            "quote": "선분 $BC$를 $3:1$로 내분하는 점",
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
    "hold": "high1.json에 2015 개정 수학(상)의 courseKey, conceptClusterKey 및 activeTypes/activeTemplates가 비어 있어 null로 두고 보류함."
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "위로 볼록하고 $x$축과 두 점 $(-2,0)$, $(5,0)$에서 만나는 이차함수 $y=ax^2+bx+c$의 그래프에 대하여, 부등식 $ax^2-bx+c\\le 0$의 해는? (단, $a,b,c$는 상수이다.) [4.0점]",
    "choices": [
      "$x\\le -5$ 또는 $x\\ge 2$",
      "$x\\le -2$ 또는 $x\\ge 5$",
      "$-5\\le x\\le 2$",
      "$-2\\le x\\le 5$",
      "$-5\\le x\\le -2$"
    ],
    "answer": "①",
    "solution": "$f(x)=ax^2+bx+c$라 하면 위로 볼록하고 $x$축과 $x=-2,\\; 5$에서 만나므로 $f(x)\\le 0$의 해는 $x\\le -2$ 또는 $x\\ge 5$이다. 구하려는 부등식 $ax^2-bx+c\\le 0$은 $f(-x)\\le 0$과 같으므로 $-x \\le -2$ 또는 $-x \\ge 5 \\implies x \\ge 2$ 또는 $x \\le -5$ 따라서 구하는 해는 $x\\le -5$ 또는 $x\\ge 2$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "위로 볼록하고 x축과 (-2,0), (5,0)에서 만나는 이차함수 그래프가 필요하다.",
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
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프 해와 $y$축 대칭($f(-x)$) 식 변형을 연결해 부등식을 푸는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=ax^2+bx+c$의 $x$절편과 볼록성으로 $f(x)\\le 0$의 해를 구한 뒤, $ax^2-bx+c=f(-x)$임을 이용해 $x$의 부호를 반전시킨다.",
    "decisiveStep": "$ax^2-bx+c=f(-x)$임을 포착하여 $-x\\le -2$ 또는 $-x\\ge 5$를 푼다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-05-EQUATION_FUNCTION_RELATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-08",
      "H15-SA-12"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "해",
            "quote": "해는?"
          }
        ],
        "method": [
          {
            "term": "그래프",
            "quote": "그래프에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "$y=f(x)$ 그래프의 부등식 해에 $x\\to -x$ 대칭을 적용한다."
          }
        ],
        "condition": [
          {
            "term": "절편",
            "quote": "$x$축과 두 점 $(-2,0)$, $(5,0)$에서 만나는"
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
    "points": 4,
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
    "content": "중심이 직선 $y=x+2$ 위에 있고 $x$축에 접하는 원이 점 $(-2,4)$를 지날 때, 이 원의 넓이는? [4.0점]",
    "choices": [
      "$4\\pi$",
      "$9\\pi$",
      "$16\\pi$",
      "$20\\pi$",
      "$25\\pi$"
    ],
    "answer": "③",
    "solution": "원의 중심을 $(a, a+2)$라 하면 $x$축에 접하므로 반지름의 길이는 $|a+2|$이다. 원의 방정식은 $(x-a)^2+(y-a-2)^2=(a+2)^2$이고 점 $(-2,4)$를 지나므로 $(-2-a)^2 + (4-a-2)^2 = (a+2)^2$ $(a+2)^2 + (2-a)^2 = (a+2)^2 \\implies (2-a)^2 = 0 \\implies a = 2$ 따라서 반지름의 길이는 $|2+2|=4$이므로 원의 넓이는 $\\pi\\cdot 4^2 = 16\\pi$이다.",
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
    "difficultyReason": "직선 위 중심과 $x$축 접선 조건을 결합해 미지수 $a$와 반지름을 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "직선 위 중심 $(a, a+2)$와 $x$축 접선 반지름 $|a+2|$로 원의 방정식을 세우고 지나는 점 $(-2,4)$를 대입해 $a$를 구한다.",
    "decisiveStep": "$x$축에 접하므로 반지름이 $|a+2|$임을 이용해 방정식을 세운다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "넓이",
            "quote": "원의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "방정식",
            "quote": "원의 방정식은 $(x-a)^2+(y-a-2)^2=(a+2)^2$",
            "evidenceType": "IMPLIED",
            "justification": "중심과 반지름을 한 문자로 표현한 뒤 지나는 점을 대입한다."
          }
        ],
        "condition": [
          {
            "term": "접선",
            "quote": "$x$축에 접하는"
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
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "이차부등식",
      "근의 위치와 해"
    ],
    "content": "연립부등식 $\\begin{cases} 3x+7\\ge -2-x \\\\ x^2+5x+4<0 \\end{cases}$을 만족시키는 모든 실수 $x$가 부등식 $x^2+(m-3)x-3m<0$을 만족시키도록 하는 정수 $m$의 최솟값은? [4.1점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "첫째 부등식: $4x \\ge -9 \\implies x \\ge -\\dfrac{9}{4}$ 둘째 부등식: $(x+1)(x+4)<0 \\implies -4 < x < -1$ 따라서 연립부등식의 해는 $-\\dfrac{9}{4} \\le x < -1$이다. 부등식 $x^2+(m-3)x-3m = (x-3)(x+m) < 0$의 해가 $-\\dfrac{9}{4} \\le x < -1$을 포함하려면 $-m < -\\dfrac{9}{4}$이어야 하므로 $m > \\dfrac{9}{4}$ 따라서 정수 $m$의 최솟값은 $3$이다.",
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
    "difficultyReason": "연립부등식의 해 구간이 문자 이차부등식 해에 포함될 경계 조건을 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "연립부등식의 해 $-\\dfrac{9}{4}\\le x<-1$을 구한 뒤, 이 구간이 $(x-3)(x+m)<0$의 해에 포함될 조건 $-m<-\\dfrac{9}{4}$을 세운다.",
    "decisiveStep": "$-\\dfrac{9}{4}\\le x<-1$이 $(-m, 3)$ 안에 포함되도록 $-m<-\\dfrac{9}{4}$(등호 제외)를 판정한다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최솟값",
            "quote": "정수 $m$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "(x-3)(x+m) < 0",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 인수분해하여 수직선 위 포함 관계를 비교한다."
          }
        ],
        "condition": [
          {
            "term": "해",
            "quote": "모든 실수 $x$가 부등식 $x^2+(m-3)x-3m<0$을 만족"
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
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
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
    "content": "이차부등식 $(2a-6)x^2-2(a-3)x-5\\ge 0$의 해가 오직 하나 존재하도록 하는 실수 $a$의 값은? [4.2점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$3$"
    ],
    "answer": "②",
    "solution": "이차부등식이므로 $2a-6\\ne 0$, 즉 $a\\ne 3$이다. 부등식 $(2a-6)x^2-2(a-3)x-5\\ge 0$의 해가 오직 하나 존재하려면 이차함수 $y=(2a-6)x^2-2(a-3)x-5$의 그래프가 위로 볼록하고 $x$축에 접해야 한다. 즉, $2a-6 < 0$ ($a<3$)이고 판별식 $D=0$이어야 한다. $\\dfrac{D}{4} = (a-3)^2 - (2a-6)(-5) = (a-3)^2 + 10(a-3) = (a-3)(a+7) = 0$ $a<3$이므로 $a=-7$이다.",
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
    "difficultyReason": "부등호 방향에 따른 이차부등식 유일해 조건(위로 볼록 및 $D=0$)을 적용하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "이차부등식 $f(x)\\ge 0$의 해가 유일할 조건인 최고차항 음수($2a-6<0$)와 판별식 $D=0$을 연립해 $a$를 구한다.",
    "decisiveStep": "위로 볼록 조건 $a<3$과 $D/4=(a-3)(a+7)=0$을 결합한다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "실수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식 $D=0$",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "해",
            "quote": "해가 오직 하나 존재"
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
    "content": "$x$에 대한 연립부등식 $\\begin{cases} x^2-(a^2-3)x-3a^2>0 \\\\ x^2+(a-8)x-8a<0 \\end{cases}$을 만족시키는 정수 $x$가 존재하지 않도록 하는 모든 자연수 $a$의 값의 합은? [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "첫째 부등식: $(x-a^2)(x+3)>0 \\implies x<-3$ 또는 $x>a^2$ 둘째 부등식: $(x+a)(x-8)<0$. $a$는 자연수이므로 $-a<8$이고 해는 $-a<x<8$이다. 연립부등식을 만족시키는 정수 $x$가 없으려면 $-a<x<8$ 안에 $x<-3$인 정수($-4$)와 $x>a^2$인 정수($a^2+1$)가 모두 들어가지 않아야 한다. (i) $-4$가 포함되지 않으려면 $-a \\ge -4 \\implies a \\le 4$ (ii) $a^2+1$이 $8$ 미만에 포함되지 않으려면 $a^2+1 \\ge 8 \\implies a^2 \\ge 7 \\implies a \\ge 3$ ($a$는 자연수) 따라서 자연수 $a$는 $3, 4$이고 합은 $3+4=7$이다.",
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
    "difficultyReason": "인수분해된 두 부등식의 여집합·정수 경계 조건을 양쪽 끝에서 동시에 따져야 하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "두 이차부등식을 인수분해한 뒤, 열린구간 $(-a,8)$에 $-4$와 $a^2+1$이 포함되지 않을 자연수 $a$의 부등식 조건을 세운다.",
    "decisiveStep": "$-a\\ge -4$와 $a^2+1\\ge 8$ 두 조건을 동시에 만족시키는 자연수를 찾는다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "합",
            "quote": "자연수 $a$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "$(x-a^2)(x+3)>0",
            "evidenceType": "IMPLIED",
            "justification": "두 이차부등식을 인수분해하여 수직선 위 정수 미포함 조건을 세운다."
          }
        ],
        "condition": [
          {
            "term": "정수",
            "quote": "정수 $x$가 존재하지 않도록"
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
      "외분점"
    ],
    "content": "세 점 $A(2,1)$, $B(6,-3)$, $C(0,-1)$을 꼭짓점으로 하는 삼각형 $ABC$에 대하여 선분 $BA$의 $A$ 쪽 연장선 위에 $\\overline{AC}=\\overline{AD}$가 되도록 점 $D$를 잡는다. 선분 $CD$의 수직이등분선과 직선 $BC$의 교점의 좌표가 $(a,b)$일 때, $a+3b$의 값은? [4.2점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$AC=\\sqrt{(0-2)^2+(-1-1)^2}=2\\sqrt2$이다.\n직선 $BA$의 기울기는 $\\dfrac{1-(-3)}{2-6}=-1$이다.\n$D$는 $BA$의 $A$ 쪽 연장선 위에 있으므로 $D=(2-u,1+u)$ $(u>0)$로 놓을 수 있다.\n$AD=AC$이므로 $u^2+u^2=(2\\sqrt2)^2=8$이다.\n$u>0$이므로 $u=2$이고 $D=(0,3)$이다.\n$C=(0,-1)$, $D=(0,3)$이므로 $CD$의 수직이등분선은 $y=1$이다.\n직선 $BC$의 방정식은 $y=-\\dfrac13x-1$이다.\n$y=1$을 대입하면 $x=-6$이므로 교점은 $(-6,1)$이다.\n따라서 $a+3b=-6+3=-3$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "삼각형 ABC의 연장선 위 점 D와 수직이등분선·직선 BC 교점 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연장선 위 외분점 위치 산정, 수직이등분선 작성, 두 직선의 교점 계산을 연결하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "직선 BA의 기울기로 D=(2−u,1+u),u>0으로 놓고 AD=AC의 거리식에서 D를 정한 뒤 수직이등분선과 BC를 연립한다.",
    "decisiveStep": "AD²=2u²=AC²=8과 u>0에서 u=2, D=(0,3)을 구한다.",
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
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a+3b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "교점",
            "quote": "직선 $BC$의 교점",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "quote": "$\\overline{AC}=\\overline{AD}$"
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
    "points": 4.3,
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
      "현의 길이"
    ],
    "content": "직선 $y=2x-4$가 원 $(x-4)^2+(y-4)^2=5$와 만나는 두 점을 $A,B$라 할 때, 두 점 $A,B$에서 같은 거리에 있는 $y$축 위의 점을 $P(0,a)$라 하자. $a$의 값은? [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "두 점 $A,B$에서 같은 거리에 있는 점 $P$는 현 $AB$의 수직이등분선 위에 있다. 원의 현의 수직이등분선은 원의 중심 $(4,4)$를 지나고 직선 $y=2x-4$에 수직이므로 기울기가 $-\\dfrac{1}{2}$이다. 따라서 수직이등분선의 방정식은 $y-4 = -\\dfrac{1}{2}(x-4)$이다. 점 $P(0,a)$가 이 직선 위의 점이므로 $x=0$을 대입하면 $a-4 = -\\dfrac{1}{2}(-4) = 2 \\implies a = 6$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 현의 수직이등분선이 원의 중심을 지난다는 기하 성질을 이용해 직선 식을 세우는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 교점 $A,B$에서 같은 거리에 있는 점의 자취가 현 $AB$의 수직이등분선(원의 중심 $(4,4)$ 통과, 직선에 수직)임을 이용해 $y$절편을 구한다.",
    "decisiveStep": "교점 좌표를 직접 구하지 않고 원의 중심 $(4,4)$를 지나는 수선으로 바로 푼다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "현의 길이"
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
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "현의수직이등분성질",
            "quote": "현 $AB$의 수직이등분선",
            "evidenceType": "IMPLIED",
            "justification": "현의 수직이등분선이 원의 중심을 지난다는 성질을 이용한다."
          }
        ],
        "condition": [
          {
            "term": "거리",
            "quote": "같은 거리에 있는"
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
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "x축·y축·원점 대칭"
    ],
    "content": "좌표평면 위에 점 $A(0,t)$와 직선 $l: y=\\dfrac{1}{2}x+3$이 있다. 직선 $l$ 위의 제2사분면 위의 점 $B(a,b)$와 $x$축 위의 점 $C$에 대하여 $\\overline{AC}+\\overline{BC}$의 최솟값이 $2\\sqrt{5}$일 때, $t+a+b$의 값은? (단, $0<t<3$) [4.3점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "점 $A(0,t)$를 $x$축에 대하여 대칭이동한 점을 $A'(0,-t)$라 하자.\n$C$가 $x$축 위에 있으므로 $AC=A'C$이다.\n삼각부등식에서 $AC+BC=A'C+CB\\ge A'B$이다.\n또 $B$는 직선 $l:x-2y+6=0$ 위에 있으므로\n$A'B\\ge\\dfrac{|0-2(-t)+6|}{\\sqrt5}=\\dfrac{2t+6}{\\sqrt5}$이다.\n\n이 하한을 주어진 제약 안에서 얻을 수 있는지 확인한다.\n$A'$에서 $l$에 내린 수선은 $y=-2x-t$이다.\n이를 $y=x/2+3$과 연립하면 수선의 발은\n$B=\\left(-\\dfrac{2(t+3)}5,\\dfrac{12-t}5\\right)$이다.\n$0<t<3$이면 이 점의 $x$좌표는 음수이고 $y$좌표는 양수이므로 허용된 제2사분면의 점이다.\n$A'$의 $y$좌표는 음수이고 $B$의 $y$좌표는 양수이므로 선분 $A'B$는 $x$축과 만난다.\n그 교점을 $C$로 잡으면 $A'C+CB=A'B$이므로 두 부등식의 등호가 모두 성립한다.\n따라서 최솟값은 $(2t+6)/\\sqrt5$이다.\n\n$\\dfrac{2t+6}{\\sqrt5}=2\\sqrt5$에서 $2t+6=10$, $t=2$이다.\n수선의 발 공식에 대입하면 $B=(-2,2)$이므로\n$t+a+b=2-2+2=2$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "x축 반사 최단경로(AC+BC)를 나타낸 좌표평면 도형이 필요하다.",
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
    "difficultyReason": "$x$축 대칭 최단거리 해석, 점과 직선 사이의 거리 방정식, 수선의 발 교점 계산을 종합한 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "점 $A$를 $x$축 대칭이동한 $A'(0,-t)$에서 직선 $l$까지의 거리가 $2\\sqrt{5}$임을 이용해 $t=2$를 구하고, $A'$에서 $l$에 내린 수선의 발로 $B(-2,2)$를 찾는다.",
    "decisiveStep": "$A'(0,-t)$와 직선 $l$ 사이의 거리 공식으로 $t$를 먼저 확정한 뒤 수선의 발을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "x축·y축·원점 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-12-REFLECTION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-10"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$t+a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "quote": "$x$축에 대하여 대칭이동한 점",
            "evidenceType": "NAMED"
          },
          {
            "term": "점과직선사이의거리",
            "quote": "점 $A'(0,-t)$에서 직선 $l: x-2y+6=0$까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "대칭이동 후 점과 직선 사이의 거리 공식을 적용한다."
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "최솟값이 $2\\sqrt{5}$"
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "content": "점 $P(4,2)$와 직선 $(2k+1)x+(k-2)y-3k-1=0$ 사이의 거리가 최대가 될 때, 실수 $k$의 값은? [4.4점]",
    "choices": [
      "$7$",
      "$5$",
      "$3$",
      "$-3$",
      "$-7$"
    ],
    "answer": "⑤",
    "solution": "주어진 직선을 $k$에 대하여 정리하면 $k(2x+y-3)+(x-2y-1)=0$이므로 $k$의 값에 관계없이 두 직선 $2x+y-3=0$, $x-2y-1=0$의 교점 $A\\left(\\dfrac75,\\dfrac15\\right)$을 항상 지난다. 점 $P(4,2)$에서 직선까지의 거리가 최대가 되려면 직선이 선분 $PA$에 수직이어야 한다. 선분 $PA$의 기울기가 $\\dfrac{2-1/5}{4-7/5}=\\dfrac9{13}$이므로 직선의 기울기는 $-\\dfrac{13}{9}$이어야 한다. $-\\dfrac{2k+1}{k-2}=-\\dfrac{13}{9}$에서 $9(2k+1)=13(k-2)$이므로 $k=-7$이다.",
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
    "difficultyReason": "정점을 지나는 직선과 한 점 사이의 거리가 최대일 때 수직 조건을 적용하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "직선이 항상 지나는 정점 $A(1,1)$을 찾고, 거리 최대 조건(선분 $PA$와 직선의 수직)으로 기울기 등식을 풀어 $k$를 구한다.",
    "decisiveStep": "정점 $A(1,1)$을 구해 직선의 기울기 $-\\dfrac{2k+1}{k-2}$가 $PA$에 수직인 $-3$임을 세운다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "실수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "quote": "$k$의 값에 관계없이 항상 정점 $A(1,1)$을 지난다",
            "evidenceType": "IMPLIED",
            "justification": "$k$에 관한 항등식으로 정점을 구한 뒤 수직 조건을 적용한다."
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "quote": "거리가 최대가 될 때"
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
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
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
    "content": "좌표평면 위의 세 점 $A(-4,-2)$, $B(2,1)$, $C(a,b)$를 꼭짓점으로 하는 삼각형 $ABC$에서 $\\angle ACB$의 이등분선이 원점 $O$를 지날 때, 삼각형 $ABC$의 넓이의 최댓값은? [4.5점]",
    "choices": [
      "$10$",
      "$6\\sqrt{5}$",
      "$15$",
      "$8\\sqrt{5}$",
      "$18$"
    ],
    "answer": "③",
    "solution": "세 점 $A(-4,-2)$, $O(0,0)$, $B(2,1)$은 직선 $x-2y=0$ 위에 있고 $O$는 선분 $AB$의 내부에 있다.\n$AO=2\\sqrt5$, $OB=\\sqrt5$이므로 $AB=3\\sqrt5$이다.\n각의 이등분선 정리에 따라 $CA:CB=AO:OB=2:1$이다.\n$C=(a,b)$라 하면 거리 제곱으로\n$(a+4)^2+(b+2)^2=4\\{(a-2)^2+(b-1)^2\\}$이다.\n전개하고 $3$으로 나누면 $a^2-8a+b^2-4b=0$이고,\n완전제곱으로 묶으면 $(a-4)^2+(b-2)^2=20$이다.\n따라서 $C$는 중심 $D=(4,2)$, 반지름 $2\\sqrt5$인 원 위에 있다.\n\n중심 $D$는 직선 $AB$ 위에 있으므로 $C$에서 이 직선까지의 높이는 $CD=2\\sqrt5$ 이하이다.\n따라서 삼각형의 넓이는 $\\dfrac12\\times3\\sqrt5\\times2\\sqrt5=15$ 이하이다.\n실제로 $C=(6,-2)$ 또는 $(2,6)$은 이 원 위에 있고 직선 $AB$까지의 거리가 $2\\sqrt5$이다.\n두 점 모두 $A,B$와 일직선이 아니므로 삼각형을 이룬다.\n또 거리비 $CA:CB=2:1=AO:OB$이므로 각의 이등분선 정리의 역에 따라 $CO$가 $\\angle ACB$를 이등분한다.\n따라서 조건을 만족하면서 넓이 $15$가 달성되며, 이것이 최댓값이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "각의 이등분선과 원점 통과 삼각형 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 기하적 위치 관계 및 보조선 설명은 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각의 이등분선 정리와 아폴로니우스의 원을 연결해 삼각형 넓이 최댓값을 구하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "각의 이등분선 정리로 $\\overline{AC}:\\overline{BC}=2:1$을 도출하고 아폴로니우스의 원의 반지름 $2\\sqrt{5}$를 최대 높이로 사용해 삼각형 넓이의 최댓값을 구한다.",
    "decisiveStep": "각의 이등분선 정리에서 CA=2CB를 거리식으로 써 (a−4)²+(b−2)²=20을 얻는다. AB가 원의 중심을 지나므로 최대 높이 2√5를 두 비공선 점에서 실현한다.",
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
    "crossConceptKeys": [
      "H15-SA-11"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "최댓값",
            "quote": "넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "각의이등분선정리",
            "quote": "각의 이등분선 정리에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "원점",
            "quote": "원점 $O$를 지날 때"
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
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": "H15-SA-12-TRANSLATION",
    "category": "도형의 이동 > 평행이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "평행이동",
      "점·직선의 이동"
    ],
    "content": "이차함수 $y=x^2-4x+3+a$의 그래프를 $x$축의 방향으로 $b$만큼, $y$축의 방향으로 $-3$만큼 평행이동하였더니 $x=5$에서 최솟값 $-2$를 가질 때, 상수 $a,b$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "$a=2,\\ b=3$",
    "solution": "$y=x^2-4x+3+a = (x-2)^2+a-1$ $x$축으로 $b$, $y$축으로 $-3$만큼 평행이동한 이차함수는 $y = (x-2-b)^2 + a - 4$ $x=5$에서 최솟값 $-2$를 가지므로 $2+b=5 \\implies b=3,\\qquad a-4=-2 \\implies a=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 표준형 변형과 평행이동 후 꼭짓점 비교를 수행하는 2단계 문항이다.",
    "level": "하",
    "primaryMethod": "이차함수를 표준형 $(x-2)^2+a-1$로 고친 뒤 평행이동한 꼭짓점 $(2+b, a-4)$를 $(5,-2)$와 비교해 $a,b$를 구한다.",
    "decisiveStep": "평행이동된 꼭짓점 좌표 $(2+b, a-4)$를 $(5,-2)$와 같게 둔다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "점·직선의 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json의 H15-SA-12-TRANSLATION에 activeTypes/activeTemplates가 등록되어 있지 않음"
    },
    "crossConceptKeys": [
      "H15-SA-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "상수 $a,b$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "평행이동",
            "quote": "평행이동하였더니",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "$x=5$에서 최솟값 $-2$"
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
    "content": "이차다항식 $P(x)$가 다음 조건을 만족시킬 때, $P(7)$의 값을 구하시오. [7점] (가) 부등식 $P(x)\\le x$의 해는 $-1\\le x\\le 3$이다. (나) 모든 실수 $x$에 대하여 $P(x)\\ge -1$이다.",
    "choices": [],
    "answer": "$15$",
    "solution": "조건 (가)에 의하여 이차부등식 $P(x)-x\\le 0$의 해가 $-1\\le x\\le 3$이므로 $P(x)-x = a(x+1)(x-3)$ ($a>0$) 즉, $P(x) = a(x+1)(x-3)+x = ax^2+(1-2a)x-3a$이다. 조건 (나)에 의하여 모든 실수 $x$에 대하여 $P(x)+1 \\ge 0$이므로 $ax^2+(1-2a)x-3a+1 \\ge 0$ $a>0$이고 이차방정식 $ax^2+(1-2a)x-3a+1=0$의 판별식 $D\\le 0$이어야 하므로 $D = (1-2a)^2 - 4a(-3a+1) = 16a^2 - 8a + 1 = (4a-1)^2 \\le 0$ 실수 $a$에 대하여 $(4a-1)^2\\ge 0$이므로 $4a-1=0 \\implies a=\\dfrac{1}{4}$ 따라서 $P(x) = \\dfrac{1}{4}(x+1)(x-3)+x$이므로 $P(7) = \\dfrac{1}{4}(8)(4)+7 = 15$이다.",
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
    "difficultyReason": "이차부등식 해로 다항식을 역작성하고 절대부등식 판별식의 완전제곱 조건으로 최고차항 계수를 확정하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (가)로 $P(x)=a(x+1)(x-3)+x$를 세우고, 조건 (나) $P(x)+1\\ge 0$의 판별식이 완전제곱식 $(4a-1)^2\\le 0$이 됨을 이용해 $a=\\dfrac{1}{4}$을 확정한다.",
    "decisiveStep": "판별식 $16a^2-8a+1=(4a-1)^2\\le 0$에서 유일한 실수 $a=\\dfrac{1}{4}$을 구한다.",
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
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "$P(7)$의 값을 구하시오."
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
            "term": "부등식",
            "quote": "부등식 $P(x)\\le x$"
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
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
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
    "content": "원 $(x-2)^2+(y-4)^2=k$와 직선 $y=x$가 서로 다른 두 점 $P,Q$에서 만난다. 선분 $PQ$를 $2:1$로 내분하는 점의 $x$좌표가 $\\dfrac{11}{3}$일 때, 상수 $k$의 값을 구하시오. (단, 점 $P$의 $x$좌표는 점 $Q$의 $x$좌표보다 작다.) [7점]",
    "choices": [],
    "answer": "$10$",
    "solution": "직선 $y=x$를 원의 방정식 $(x-2)^2+(y-4)^2=k$에 대입하면 $(x-2)^2+(x-4)^2 = k \\iff 2x^2-12x+20-k = 0$ 두 점 $P, Q$의 $x$좌표를 각각 $\\alpha, \\beta$ ($\\alpha<\\beta$)라 하면 근과 계수의 관계에 의하여 $\\alpha + \\beta = 6,\\qquad \\alpha\\beta = \\dfrac{20-k}{2}$ 선분 $PQ$를 $2:1$로 내분하는 점의 $x$좌표가 $\\dfrac{11}{3}$이므로 $\\dfrac{2\\beta + \\alpha}{2+1} = \\dfrac{11}{3} \\implies \\alpha + 2\\beta = 11$ $\\alpha+\\beta=6$과 연립하면 $\\beta = 5,\\; \\alpha = 1$이다. 따라서 $\\alpha\\beta = 1\\cdot 5 = \\dfrac{20-k}{2} \\implies 20-k = 10 \\implies k = 10$이다.",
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
    "difficultyReason": "원과 직선의 교점 방정식, 근과 계수의 관계, 선분의 내분점 공식을 연립해 상수 $k$를 역산하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "직선을 원에 대입한 이차방정식의 두 근 $\\alpha,\\beta$에 대해 근과 계수의 관계와 $2:1$ 내분점 $x$좌표 식을 연립하여 $\\alpha,\\beta$와 $k$를 구한다.",
    "decisiveStep": "$\\alpha+\\beta=6$과 $\\alpha+2\\beta=11$을 연립해 두 교점의 $x$좌표 $\\alpha=1, \\beta=5$를 구한다.",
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
      "H15-SA-09",
      "H15-SA-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_UNIT",
    "item4slot": {
      "questionUid": "22_순천여고_1학기_기말_고1_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [
          {
            "term": "값",
            "quote": "상수 $k$의 값을 구하시오."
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
            "term": "내분",
            "quote": "선분 $PQ$를 $2:1$로 내분하는 점"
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
