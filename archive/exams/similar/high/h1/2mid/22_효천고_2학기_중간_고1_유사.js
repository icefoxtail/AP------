/* 2022학년도 효천고 고1 2학기 중간고사 유사시험지 */
window.examTitle = "22_효천고_2학기_중간_고1_유사";
window.examDisplayTitle = "22_효천고_2학기_중간_고1_유사";
window.examMeta = {
  "stem": "22_효천고_2학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/2mid/22_효천고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "subject": "고1",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-25"
};

window.questionBank = [
  {
    "id": 1,
    "problemTypeKey": "PT_MOVE_POINT_TRANSLATION",
    "templateKey": "TT_POINT_TRANSLATION_COORD",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-TRANSLATION",
    "conceptClusterKey": null,
    "category": "도형의 이동 > 평행이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "평행이동",
      "점·직선의 이동"
    ],
    "content": "점 $(3, -2)$를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $5$만큼 평행이동한 점의 좌표는?",
    "choices": [
      "$(5, -7)$",
      "$(1, 3)$",
      "$(1, -7)$",
      "$(5, 3)$",
      "$(-1, 3)$"
    ],
    "answer": "②",
    "solution": "점 $(3, -2)$를 $x$축 방향으로 $-2$, $y$축 방향으로 $5$만큼 평행이동한 점의 좌표는 $$(3+(-2),\\ -2+5)=(1, 3).$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점의 평행이동 정의를 바로 적용해 덧셈 한 번으로 좌표를 구하는 1단계 문항이다.",
    "primaryMethod": "점 $(3, -2)$의 $x$좌표에 $-2$, $y$좌표에 $+5$를 각각 더하여 평행이동한 점의 좌표를 구한다.",
    "decisiveStep": "점의 평행이동 공식 $(x, y)\\to (x+a, y+b)$에 $(a, b)=(-2, 5)$를 그대로 더하는 단계이다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "점·직선의 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행이동",
            "quote": "평행이동한 점의 좌표"
          }
        ],
        "goal": [
          {
            "term": "좌표",
            "quote": "점의 좌표는"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "(3+(-2),\\ -2+5)=(1, 3)",
            "evidenceType": "IMPLIED",
            "justification": "점의 평행이동 규칙에 따라 각 좌표에 이동량을 더한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "$(1, 3)$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, pt·tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(도형의 이동)으로 편성됨."
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": null,
    "category": "명제 > 역·이·대우",
    "tags": [
      "집합과 명제",
      "명제",
      "역·이·대우",
      "명제 변환"
    ],
    "content": "명제 $\\sim p\\to q$가 참일 때, 다음 명제 중 항상 참인 것은?",
    "choices": [
      "$q\\to\\sim p$",
      "$\\sim q\\to\\sim p$",
      "$p\\to q$",
      "$\\sim q\\to p$",
      "$p\\to\\sim q$"
    ],
    "answer": "④",
    "solution": "명제 $\\sim p\\to q$가 참이므로 그 대우 $\\sim q\\to\\sim(\\sim p)$, 즉 $\\sim q\\to p$도 항상 참이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역·이·대우 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "명제의 대우 구하기 공식을 바로 적용하는 1단계 문항이다.",
    "primaryMethod": "참인 명제 $\\sim p\\to q$와 참·거짓을 같이하는 대우 $\\sim q\\to p$를 구한다.",
    "decisiveStep": "가정과 결론을 각각 부정하고 순서를 바꾸어 $\\sim q\\to \\sim(\\sim p)$, 즉 $\\sim q\\to p$를 얻는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "역·이·대우",
      "l4": "명제 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
      "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대우",
            "quote": "그 대우"
          }
        ],
        "goal": [
          {
            "term": "명제",
            "quote": "명제 $\\sim p\\to q$"
          }
        ],
        "method": [
          {
            "term": "대우",
            "quote": "$\\sim q\\to p$",
            "evidenceType": "IMPLIED",
            "justification": "명제가 참이면 그 대우도 항상 참임을 이용한다."
          }
        ],
        "condition": [
          {
            "term": "역",
            "quote": "$q\\to\\sim p$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION",
    "rpmPrimaryRecordId": "H1-RPM-095"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "대응과 함수"
    ],
    "content": "다음 중 실수 전체의 집합 $X$에서 실수 전체의 집합 $Y$로의 함수의 그래프가 아닌 것은?",
    "choices": [
      "직선 $y=3x-1$의 그래프",
      "상수함수 $y=4$의 그래프",
      "포물선 $y=x^2+1$의 그래프",
      "직선 $x=2$의 그래프",
      "절댓값 그래프 $y=|x-1|$"
    ],
    "answer": "④",
    "solution": "집합 $X$에서 $Y$로의 함수가 되려면 모든 $x\\in X$에 대하여 $y\\in Y$가 오직 하나씩 대응해야 한다. 직선 $x=2$는 $x=2$에 모든 실수 $y$가 대응하고 $x\\ne 2$에는 대응하는 값이 없으므로 함수의 그래프가 아니다. 나머지 네 그래프는 모든 실수 $x$에 $y$값이 하나씩 대응한다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q03"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수의 그래프 판정 기준을 바로 적용해 세로선을 가려내는 1단계 문항이다.",
    "primaryMethod": "실수 전체 정의역의 각 $x$에 대하여 세로선이 그래프와 한 점에서만 만나는지 판별한다.",
    "decisiveStep": "수직선 $x=2$는 $x=2$에 무수히 많은 $y$값이 대응하고 다른 $x$에는 대응이 없어 함수가 아님을 확인하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 뜻",
      "l4": "대응과 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
      "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "함수",
            "quote": "함수의 그래프가 아니다."
          }
        ],
        "goal": [
          {
            "term": "정의역",
            "quote": "모든 $x\\in X$에 대하여"
          }
        ],
        "method": [
          {
            "term": "판정",
            "quote": "오직 하나씩 대응해야",
            "evidenceType": "IMPLIED",
            "justification": "모든 $x$값에 유일한 $y$값이 대응하는지 판정한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "대응하는 값이 없으므로"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING",
    "rpmPrimaryRecordId": "H1-RPM-100"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "항등함수·상수함수"
    ],
    "content": "자연수 전체의 집합 $X$에서 $X$로의 함수 $f$가 상수함수이고 $f(4)=6$일 때, $f(1)+f(2)+\\cdots+f(15)$의 값은?",
    "choices": [
      "$30$",
      "$45$",
      "$60$",
      "$75$",
      "$90$"
    ],
    "answer": "⑤",
    "solution": "$f$는 상수함수이고 $f(4)=6$이므로 모든 자연수 $x$에 대하여 $f(x)=6$이다. 따라서 $f(1)+f(2)+\\cdots+f(15)=6\\times 15=90$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수함수의 정의를 바로 적용해 곱셈으로 합을 구하는 1단계 문항이다.",
    "primaryMethod": "상수함수는 모든 정의역 원소에서 같은 값 $f(x)=6$을 가짐을 이용해 $6$을 $15$번 더한다.",
    "decisiveStep": "$f(1)=f(2)=\\cdots=f(15)=6$이므로 합이 $6\\times 15=90$임을 구하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 성질",
      "l4": "항등함수·상수함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
      "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "상수함수",
            "quote": "$f$는 상수함수이고"
          },
          {
            "term": "자연수",
            "quote": "모든 자연수 $x$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "함수",
            "quote": "$f(x)=6$이다."
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "6\\times 15=90",
            "evidenceType": "IMPLIED",
            "justification": "상수함수의 함숫값이 모두 같음을 이용해 $6$을 $15$배 한다."
          }
        ],
        "condition": [
          {
            "term": "계수",
            "quote": "$f(4)=6$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-107"
  },
  {
    "id": 5,
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_RECIPROCAL_MINIMUM",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": null,
    "category": "명제 > 증명",
    "tags": [
      "집합과 명제",
      "명제",
      "증명",
      "절대부등식 증명"
    ],
    "content": "$x>-3$일 때, $x+\\dfrac{16}{x+3}$의 최솟값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$x>-3$이므로 $x+3>0$이다. 산술평균과 기하평균의 관계에 의하여 $$x+\\frac{16}{x+3}=(x+3)+\\frac{16}{x+3}-3\\ge 2\\sqrt{(x+3)\\cdot\\frac{16}{x+3}}-3=8-3=5.$$ (단, 등호는 $x+3=4$, 즉 $x=1$일 때 성립한다.) 따라서 최솟값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 조건을 맞추기 위해 $+3, -3$을 보정한 뒤 산술·기하평균 관계를 적용하는 2단계 문항이다.",
    "primaryMethod": "$t=x+3>0$으로 치환해 $t+\\dfrac{16}{t}-3$으로 변형한 뒤 산술·기하평균의 관계로 최솟값을 구한다.",
    "decisiveStep": "$(x+3)+\\dfrac{16}{x+3}-3 \\ge 2\\sqrt{16}-3=5$에서 상수 $-3$을 보정하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "증명",
      "l4": "절대부등식 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절대부등식",
            "quote": "산술평균과 기하평균의 관계에 의하여"
          }
        ],
        "goal": [
          {
            "term": "치환",
            "quote": "(x+3)+\\frac{16}{x+3}-3"
          }
        ],
        "method": [
          {
            "term": "산술평균",
            "quote": "8-3=5",
            "evidenceType": "NAMED",
            "justification": "양수 $x+3$이 분모와 약분되도록 식을 변형해 산술·기하평균 관계를 적용한다."
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "따라서 최솟값은 $5$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨."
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
    "standardCourse": "수학(하)",
    "courseKey": null,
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
    "content": "함수 $f(x)=x+2$에 대하여 $f^1(x)=f(x)$, $f^{n+1}(x)=(f\\circ f^n)(x)$로 정의할 때, $f^{15}(1)$의 값은?",
    "choices": [
      "$29$",
      "$31$",
      "$33$",
      "$35$",
      "$37$"
    ],
    "answer": "②",
    "solution": "$f^1(x)=x+2$, $f^2(x)=f(x+2)=x+4$, $\\ldots$, $f^n(x)=x+2n$이다. 따라서 $f^{15}(1)=1+2\\times 15=31$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차 평행이동 함수의 반복합성 규칙이 바로 드러나는 1단계 문항이다.",
    "primaryMethod": "$f(x)=x+2$의 반복합성 규칙 $f^n(x)=x+2n$을 찾아 $f^{15}(1)$을 계산한다.",
    "decisiveStep": "$f^n(x)=x+2n$ 일반항을 얻어 $n=15, x=1$을 대입하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "합성함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ITERATED_COMPOSITION",
      "templateKey": "TPL_ITERATION_PERIOD",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "반복합성",
            "quote": "$f^{n+1}(x)=(f\\circ f^n)(x)$"
          }
        ],
        "goal": [
          {
            "term": "일차함수",
            "quote": "$f^n(x)=x+2n$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "1+2\\times 15=31",
            "evidenceType": "IMPLIED",
            "justification": "몇 번 합성해 일반식 $f^n(x)=x+2n$을 구한 뒤 대입한다."
          }
        ],
        "condition": [
          {
            "term": "계수",
            "quote": "2\\times 15=31"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_ITERATED_COMPOSITION",
    "templateKey": "TPL_ITERATION_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-273"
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
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "일대일함수"
    ],
    "content": "실수 전체의 집합에서 실수 전체의 집합으로의 함수 $f(x)=\\begin{cases}3x+2 & (x\\ge 0)\\\\ (2-a)x+2 & (x<0)\\end{cases}$가 일대일대응일 때, 상수 $a$의 값의 범위는?",
    "choices": [
      "$a\\le 2$",
      "$a>2$",
      "$0<a<2$",
      "$a<2$",
      "$-2<a<2$"
    ],
    "answer": "④",
    "solution": "$x\\ge 0$에서 $f(x)=3x+2$의 치역은 $[2, \\infty)$이다. 전체 함수가 일대일대응이 되려면 $x<0$에서 $(2-a)x+2$의 치역이 $(-\\infty, 2)$이어야 하므로 기울기 $2-a>0$이어야 한다. 따라서 $a<2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각일차함수의 일대일대응 조건인 두 기울기의 부호 일치($2-a>0$)를 적용하는 2단계 문항이다.",
    "primaryMethod": "$x=0$에서 연속으로 만나는 두 직선이 일대일대응이 되도록 두 구간의 기울기 $3$과 $2-a$의 부호가 같아야 함을 적용한다.",
    "decisiveStep": "$x\\ge 0$의 기울기가 양수이므로 $2-a>0$, 즉 $a<2$ (등호 제외)임을 구하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 성질",
      "l4": "일대일함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
      "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일대일대응",
            "quote": "일대일대응이 되려면"
          },
          {
            "term": "조각함수",
            "quote": "$f(x)=3x+2$"
          }
        ],
        "goal": [
          {
            "term": "치역",
            "quote": "치역이 $(-\\infty, 2)$"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "quote": "기울기 $2-a>0$",
            "evidenceType": "NAMED",
            "justification": "경계점이 $y=2$로 같으므로 두 구간의 기울기 부호가 모두 양수여야 한다."
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "quote": "$a<2$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-106"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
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
    "content": "두 함수 $f(x)=-x+4$, $g(x)=2x+k$가 $f\\circ g=g\\circ f$를 만족시킬 때, $g(3)$의 값은? (단, $k$는 상수)",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "①",
    "solution": "$(f\\circ g)(x)=-(2x+k)+4=-2x-k+4$이고, $(g\\circ f)(x)=2(-x+4)+k=-2x+8+k$이다. 모든 실수 $x$에 대하여 두 식이 같으므로 $-k+4=8+k \\implies 2k=-4 \\implies k=-2$이다. 따라서 $g(x)=2x-2$이므로 $g(3)=2\\cdot 3-2=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수의 교환법칙 성립 조건을 일차항등식의 계수 비교로 푸는 2단계 문항이다.",
    "primaryMethod": "$f(g(x))$와 $g(f(x))$를 전개한 뒤 항등식 계수 비교로 상수 $k$를 구해 $g(3)$을 계산한다.",
    "decisiveStep": "$-2x-k+4=-2x+8+k$에서 $k=-2$를 구하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "합성함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITION_EVALUATION",
      "templateKey": "TPL_COMPOSITION_VALUE_DIRECT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합성함수",
            "quote": "(f\\circ g)(x)"
          },
          {
            "term": "항등식",
            "quote": "모든 실수 $x$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "일차함수",
            "quote": "$g(x)=2x-2$"
          }
        ],
        "method": [
          {
            "term": "계수",
            "quote": "두 식이 같으므로",
            "evidenceType": "IMPLIED",
            "justification": "두 합성함수 식을 전개하고 상수항을 비교해 $k$를 구한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "k=-2$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-102"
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
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": null,
    "category": "명제 > 필요조건·충분조건",
    "tags": [
      "집합과 명제",
      "명제",
      "필요조건·충분조건",
      "조건 관계"
    ],
    "content": "전체집합 $U$에서 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자. $q$는 $\\sim p$이기 위한 충분조건이지만 필요조건은 아닐 때, 다음 중 항상 옳은 것이 아닌 것은? (단, $P\\ne\\varnothing, Q\\ne\\varnothing$)",
    "choices": [
      "$P-Q=P$",
      "$P\\cap Q=\\varnothing$",
      "$Q-P=Q$",
      "$P\\subset Q^c$",
      "$P\\cup Q=P$"
    ],
    "answer": "⑤",
    "solution": "$q$가 $\\sim p$이기 위한 충분조건이지만 필요조건은 아니므로 $Q\\subsetneq P^c$이다. 따라서 $P\\cap Q=\\varnothing$ (서로소)이므로 $P-Q=P$, $Q-P=Q$, $P\\subset Q^c$는 모두 항상 옳다. 그러나 $Q\\ne\\varnothing$이고 $P\\cap Q=\\varnothing$이므로 $P\\cup Q\\ne P$이다. 따라서 $P\\cup Q=P$는 옳지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요조건·충분조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "필요충분조건을 진리집합의 진부분집합 관계로 바꾼 뒤 5개 집합 연산 등식의 성립 여부를 가려야 하므로 2단계이다.",
    "primaryMethod": "$q$가 $\\sim p$의 충분조건이고 필요조건이 아니라는 조건을 $Q\\subsetneq P^c$로 번역해 $P$와 $Q$가 서로소임을 이용해 거짓인 등식을 찾는다.",
    "decisiveStep": "$P\\cap Q=\\varnothing$이므로 $P\\cup Q=P$가 성립하려면 $Q=\\varnothing$이어야 해서 일반적으론 거짓임을 파악하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "필요조건·충분조건",
      "l4": "조건 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NEC_SUFF_RELATION",
      "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "충분조건",
            "quote": "충분조건이지만"
          },
          {
            "term": "진리집합",
            "quote": "진리집합을 각각 $P, Q$"
          }
        ],
        "goal": [
          {
            "term": "서로소",
            "quote": "$P\\cap Q=\\varnothing$"
          }
        ],
        "method": [
          {
            "term": "포함관계",
            "quote": "$Q\\subsetneq P^c$이다.",
            "evidenceType": "IMPLIED",
            "justification": "충분조건 관계에서 $P$와 $Q$가 서로소임을 얻고 각 집합식을 검증한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "$P\\cup Q=P$는 옳지 않다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-096"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": null,
    "category": "집합의 연산 > 교집합과 합집합",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "교집합과 합집합",
      "원소 개수"
    ],
    "content": "학생 $50$명을 대상으로 두 종류의 영화 관람 여부를 조사하였다. 두 종류 모두 관람하지 않은 학생도 있을 수 있다. 이 중 공포 영화를 관람한 학생은 $32$명, 공상 과학 영화를 관람한 학생은 $27$명이다. 두 영화를 모두 관람한 학생 수를 $x$라 할 때, $x$의 최댓값과 최솟값의 합은?",
    "choices": [
      "$27$",
      "$32$",
      "$36$",
      "$41$",
      "$45$"
    ],
    "answer": "③",
    "solution": "전체 학생 $50$명에 대해 $n(A)=32, n(B)=27, n(A\\cap B)=x$라 하면\n\n\n* 최댓값: $x\\le \\min(32, 27)=27$\n* 최솟값: $32+27-x\\le 50 \\implies x\\ge 9$ 따라서 최댓값과 최솟값의 합은 $27+9=36$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집합의 교집합 원소 개수의 최대·최소 조건을 각각 세워 합산하는 2단계 문항이다.",
    "primaryMethod": "교집합 원소 수 $x$의 최댓값 $\\min(32, 27)=27$과 합집합 제한 $32+27-x\\le 50$에서 얻는 최솟값 $9$를 합한다.",
    "decisiveStep": "$x\\le 27$과 $x\\ge 32+27-50=9$를 구해 합 $36$을 내는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 연산",
      "l3": "교집합과 합집합",
      "l4": "원소 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_CARDINALITY",
      "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "전체 학생 $50$명"
          }
        ],
        "goal": [
          {
            "term": "포함배제의원리",
            "quote": "32+27-x\\le 50"
          }
        ],
        "method": [
          {
            "term": "범위",
            "quote": "$x\\le \\min(32, 27)=27$",
            "evidenceType": "IMPLIED",
            "justification": "교집합 상한과 합집합 크기 제한 부등식으로 최대·최소를 구한다."
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "x\\ge 9"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨.",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE",
    "rpmPrimaryRecordId": "H1-RPM-087"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": null,
    "category": "집합의 뜻과 포함 관계 > 집합의 포함 관계",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합의 포함 관계",
      "두 집합의 포함"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $(A-B)\\cup(A^c\\cap B)=\\varnothing$이 성립할 때, 다음 중 항상 옳은 것은?",
    "choices": [
      "$A=B$",
      "$A\\cap B=\\varnothing$",
      "$A\\cap B^c=A$",
      "$A^c\\cup B=B$",
      "$A\\cup B=\\varnothing$"
    ],
    "answer": "①",
    "solution": "두 집합의 합집합이 공집합이므로 각각이 공집합이어야 한다.\n\n\n* $A-B=\\varnothing \\implies A\\subset B$\n* $A^c\\cap B=B-A=\\varnothing \\implies B\\subset A$ 따라서 $A=B$가 항상 옳다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 포함 관계 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합이 공집합일 조건과 차집합·포함관계의 동치를 결합한 2단계 문항이다.",
    "primaryMethod": "합집합 $(A-B)\\cup(A^c\\cap B)=\\varnothing$에서 $A-B=\\varnothing$과 $B-A=\\varnothing$을 동시에 이끌어 $A=B$를 얻는다.",
    "decisiveStep": "$A^c\\cap B=B-A=\\varnothing$이므로 $A\\subset B$와 $B\\subset A$가 동시에 성립함을 확인하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합의 포함 관계",
      "l4": "두 집합의 포함"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_INCLUSION",
      "templateKey": "TPL_INCLUSION_DIRECT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "두 집합의 합집합이 공집합이므로"
          },
          {
            "term": "포함관계",
            "quote": "A\\subset B"
          }
        ],
        "goal": [
          {
            "term": "대칭차집합",
            "quote": "$(A-B)\\cup(A^c\\cap B)=\\varnothing$"
          }
        ],
        "method": [
          {
            "term": "포함관계",
            "quote": "B\\subset A",
            "evidenceType": "IMPLIED",
            "justification": "두 차집합이 모두 공집합임을 이용해 상호 포함관계 $A=B$를 도출한다."
          }
        ],
        "condition": [
          {
            "term": "서로소",
            "quote": "$A\\cap B=\\varnothing$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨.",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-084"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": null,
    "category": "집합의 연산 > 집합의 연산법칙",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "집합의 연산법칙",
      "복합 연산"
    ],
    "content": "두 집합 $A=\\{4, a-1, a^2-1\\}$, $B=\\{3, 4, a-2\\}$에 대하여 $(A-B)\\cup(B-A)=\\{0, 1\\}$이다. 집합 $A$의 모든 원소의 합을 $b$라 할 때, $b-a$의 값은?",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$3\\in B$이지만 $3\\notin(A-B)\\cup(B-A)=\\{0, 1\\}$이므로 $3\\in A$이어야 한다. 따라서 $a-1=3$ 또는 $a^2-1=3$이므로 $a=4, 2, -2$이다.\n\n\n* $a=4$: $A=\\{4, 3, 15\\}, B=\\{3, 4, 2\\}$ → 대칭차집합 $\\{2, 15\\}$ (불가)\n* $a=-2$: $A=\\{4, -3, 3\\}, B=\\{3, 4, -4\\}$ → 대칭차집합 $\\{-4, -3\\}$ (불가)\n* $a=2$: $A=\\{4, 1, 3\\}, B=\\{3, 4, 0\\}$ → 대칭차집합 $\\{0, 1\\}$ (성립) 따라서 $a=2$, $b=4+1+3=8$이므로 $b-a=8-2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 연산법칙 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭차집합에서 누락된 원소로 교집합 조건을 세우고 3개 후보를 일일이 대입 검증해야 하므로 3단계이다.",
    "primaryMethod": "$3\\in B$이지만 대칭차집합 $\\{0, 1\\}$에 $3$이 없으므로 $3\\in A$여야 함을 이용해 후보 $a$를 모두 대입 검증한다.",
    "decisiveStep": "$a-1=3$ 또는 $a^2-1=3$에서 얻은 $a=4, 2, -2$ 중 대칭차집합이 $\\{0, 1\\}$이 되는 $a=2$만 가려내는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 연산",
      "l3": "집합의 연산법칙",
      "l4": "복합 연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_OPERATION_LAW",
      "templateKey": "TPL_OPERATION_LAW_JUDGMENT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭차집합",
            "quote": "대칭차집합"
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "$3\\in A$이어야 한다."
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "$a=4, 2, -2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "대칭차집합에 없는 원소 $3$으로 교집합 조건을 세워 후보 $a$를 검증한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "대칭차집합 $\\{0, 1\\}$ (성립)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨.",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-091"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": null,
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "직선에 대한 대칭"
    ],
    "content": "좌표평면 위의 두 점 $A(3, 1)$, $B(4, 3)$에 대하여 두 점 $P, Q$가 각각 직선 $y=2x$, $x$축 위를 움직일 때, $\\overline{AP}+\\overline{PQ}+\\overline{QB}$의 최솟값은?",
    "choices": [
      "$\\sqrt{61}$",
      "$\\sqrt{53}$",
      "$\\sqrt{49}$",
      "$\\sqrt{45}$",
      "$\\sqrt{41}$"
    ],
    "answer": "①",
    "solution": "점 $A(3, 1)$을 직선 $y=2x$에 대하여 대칭이동한 점을 $A'(a, b)$라 하면\n\n\n* 수직 조건: $\\dfrac{b-1}{a-3}=-\\dfrac{1}{2} \\implies a+2b=5$\n* 중점 조건: $\\dfrac{b+1}{2}=2\\cdot\\dfrac{a+3}{2} \\implies 2a-b=-5$ 연립하면 $A'(-1, 3)$이다. 또한 점 $B(4, 3)$을 $x$축에 대하여 대칭이동한 점은 $B'(4, -3)$이다. 선분 $A'B'$은 $x=\\dfrac{9}{16}$에서 $y=2x$와 만나고 $x=\\dfrac{3}{2}$에서 $x$축과 순서대로 만나므로 $$\\overline{AP}+\\overline{PQ}+\\overline{QB}=\\overline{A'P}+\\overline{PQ}+\\overline{QB'}\\ge\\overline{A'B'}=\\sqrt{(4-(-1))^2+(-3-3)^2}=\\sqrt{25+36}=\\sqrt{61}.$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기가 $2$인 일반 직선에 대한 대칭이동과 $x$축 대칭이동을 결합한 최단거리 문제이므로 3단계이다.",
    "primaryMethod": "점 $A(3, 1)$을 직선 $y=2x$에 대칭이동한 $A'(-1, 3)$과 점 $B(4, 3)$을 $x$축에 대칭이동한 $B'(4, -3)$ 사이의 거리를 구한다.",
    "decisiveStep": "$A(3, 1)$의 $y=2x$ 대칭점 $A'(-1, 3)$을 수직·중점 조건으로 구하고 선분 $A'B'$이 두 직선을 순서대로 지남을 확인하는 단계이다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "직선에 대한 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
      "templateKey": "TT_LINE_REFLECTION_EQUATION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "quote": "대칭이동한 점을 $A'(a, b)$"
          }
        ],
        "goal": [
          {
            "term": "중점",
            "quote": "중점 조건"
          }
        ],
        "method": [
          {
            "term": "대칭이동",
            "quote": "\\overline{A'P}+\\overline{PQ}+\\overline{QB'}\\ge\\overline{A'B'}",
            "evidenceType": "NAMED",
            "justification": "양 끝점을 각각 $y=2x$와 $x$축에 대칭이동해 직선거리로 최솟값을 구한다."
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "quote": "수직 조건"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(도형의 이동)으로 편성됨.",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-077"
  },
  {
    "id": 14,
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": "TPL_SQUARE_COMPARISON_PROOF",
    "rpmPrimaryRecordId": "H1-RPM-099",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": null,
    "category": "명제 > 증명",
    "tags": [
      "집합과 명제",
      "명제",
      "증명",
      "절대부등식 증명"
    ],
    "content": "다음은 실수 $x, y$에 대하여 부등식 $\\sqrt{2(x^2+y^2)}\\ge |x|+|y|$가 성립함을 증명하는 과정이다. $\\sqrt{2(x^2+y^2)}\\ge 0$, $|x|+|y|\\ge 0$이므로 $\\left(\\sqrt{2(x^2+y^2)}\\right)^2-(|x|+|y|)^2=2(x^2+y^2)-\\left(\\boxed{\\text{(가)}}\\right)=\\boxed{\\text{(나)}}\\ge 0.$ 따라서 $\\sqrt{2(x^2+y^2)}\\ge |x|+|y|$이고, 등호는 $\\boxed{\\text{(다)}}$일 때 성립한다. 빈칸 (가), (나), (다)에 알맞은 것을 차례대로 나열한 것은?",
    "choices": [
      "$x^2+2xy+y^2$, $(x-y)^2$, $x=y$",
      "$x^2+2|x||y|+y^2$, $(|x|+|y|)^2$, $x=y$",
      "$x^2-2|x||y|+y^2$, $(|x|-|y|)^2$, $x=-y$",
      "$x^2+2|x||y|+y^2$, $(|x|-|y|)^2$, $x=0$",
      "$x^2+2|x||y|+y^2$, $(|x|-|y|)^2$, $x=\\pm y$"
    ],
    "answer": "⑤",
    "solution": "$(|x|+|y|)^2=|x|^2+2|x||y|+|y|^2=x^2+2|x||y|+y^2$이므로 (가)는 $x^2+2|x||y|+y^2$이다. 따라서 $2(x^2+y^2)-(x^2+2|x||y|+y^2)=x^2-2|x||y|+y^2=(|x|-|y|)^2\\ge 0$이므로 (나)는 $(|x|-|y|)^2$이다. 등호는 $|x|=|y|$, 즉 $x=\\pm y$일 때 성립하므로 (다)는 $x=\\pm y$이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 절대부등식 증명 과정의 세 빈칸을 전개 및 완전제곱식 변형으로 채우는 2단계 문항이다.",
    "primaryMethod": "양변 제곱의 차 $2(x^2+y^2)-(|x|+|y|)^2$을 전개하고 완전제곱식 $(|x|-|y|)^2\\ge 0$으로 정리해 빈칸을 채운다.",
    "decisiveStep": "$2x^2+2y^2-(x^2+2|x||y|+y^2)=(|x|-|y|)^2\\ge 0$과 등호 조건 $x=\\pm y$를 확인하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "증명",
      "l4": "절대부등식 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절대부등식",
            "quote": "부등식"
          },
          {
            "term": "절댓값",
            "quote": "$|x|=|y|$"
          }
        ],
        "goal": [
          {
            "term": "완전제곱식",
            "quote": "(|x|-|y|)^2\\ge 0"
          }
        ],
        "method": [
          {
            "term": "전개",
            "quote": "2(x^2+y^2)-(x^2+2|x||y|+y^2)",
            "evidenceType": "IMPLIED",
            "justification": "두 양수의 제곱의 차를 전개하고 완전제곱식으로 정리해 등호 조건을 구한다."
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "quote": "$x=\\pm y$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨."
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": null,
    "category": "명제 > 필요조건·충분조건",
    "tags": [
      "집합과 명제",
      "명제",
      "필요조건·충분조건",
      "조건 관계"
    ],
    "content": "세 실수 $x, y, z$에 대하여 다음 조건의 빈칸 (가), (나), (다)에 알맞은 것을 차례대로 나열한 것은?\n\n\n* $p: x=y=0$은 $q: |x+y|=|x-y|$이기 위한 (가)이다.\n* $r: x>y>z$는 $s: (x-y)(y-z)(z-x)<0$이기 위한 (나)이다.\n* $t: x<0, y<0$은 $u: x+y<0, xy>0$이기 위한 (다)이다.",
    "choices": [
      "충분조건, 필요조건, 필요충분조건",
      "충분조건, 충분조건, 필요충분조건",
      "필요조건, 충분조건, 필요충분조건",
      "충분조건, 필요충분조건, 충분조건",
      "필요충분조건, 충분조건, 충분조건"
    ],
    "answer": "②",
    "solution": "* $p\\to q$는 참이지만, $q \\iff xy=0$이므로 $x=1, y=0$일 때 $p$는 거짓이다. 따라서 (가)는 충분조건이다.\n* $r$이면 $(x-y)>0, (y-z)>0, (z-x)<0$이므로 $s$가 참이지만, $(x, y, z)=(2, 1, 3)$이면 $s$는 참이고 $r$은 거짓이다. 따라서 (나)는 충분조건이다.\n* $t\\implies u$이고, $xy>0$이면 $x, y$ 부호가 같고 $x+y<0$이므로 둘 다 음수여야 하여 $u\\implies t$도 참이다. 따라서 (다)는 필요충분조건이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값·부등식 곱·음수 합곱 조건 세 쌍의 양방향 함의를 모두 판정해야 하므로 3단계이다.",
    "primaryMethod": "세 조건 쌍 $(p, q)$, $(r, s)$, $(t, u)$에서 양방향 함의 $p\\to q$와 $q\\to p$의 성립 여부를 각각 확인해 필요·충분·필요충분조건을 판정한다.",
    "decisiveStep": "$|x+y|=|x-y| \\iff xy=0$과 $x+y<0, xy>0 \\iff x<0, y<0$의 동치 관계를 정확히 판별하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "필요조건·충분조건",
      "l4": "조건 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NEC_SUFF_RELATION",
      "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "충분조건",
            "quote": "충분조건이다."
          },
          {
            "term": "필요충분조건",
            "quote": "필요충분조건이다."
          }
        ],
        "goal": [
          {
            "term": "부호",
            "quote": "$x, y$ 부호가 같고"
          }
        ],
        "method": [
          {
            "term": "반례",
            "quote": "$(x, y, z)=(2, 1, 3)$이면",
            "evidenceType": "IMPLIED",
            "justification": "각 조건 쌍의 양방향 함의를 따지고 역방향 반례 유무로 조건을 분류한다."
          }
        ],
        "condition": [
          {
            "term": "역",
            "quote": "$q \\iff xy=0$이므로"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-096"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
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
    "content": "임의의 실수 $x$에 대하여 함수 $f(x)$가 $2f(x)+f(2-x)=6x-3$을 만족시킬 때, $(f\\circ f)(2)$의 값은?",
    "choices": [
      "$37$",
      "$40$",
      "$43$",
      "$46$",
      "$49$"
    ],
    "answer": "①",
    "solution": "주어진 식의 $x$ 대신 $2-x$를 대입하면 $$2f(2-x)+f(x)=6(2-x)-3=-6x+9.$$ 원래 식의 $2$배 $4f(x)+2f(2-x)=12x-6$에서 위 식을 변끼리 빼면 $$3f(x)=18x-15 \\implies f(x)=6x-5.$$ 따라서 $f(2)=6\\cdot 2-5=7$이므로 $(f\\circ f)(2)=f(7)=6\\cdot 7-5=37$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수방정식에서 $x\\to 2-x$ 대칭 치환 연립으로 함수 $f(x)$를 구한 뒤 합성값을 계산해야 하므로 3단계이다.",
    "primaryMethod": "주어진 식에 $x$ 대신 $2-x$를 대입한 식을 만들고 $f(2-x)$를 소거해 $f(x)=6x-5$를 구한 뒤 $(f\\circ f)(2)$를 계산한다.",
    "decisiveStep": "두 식 $2f(x)+f(2-x)=6x-3$과 $f(x)+2f(2-x)=-6x+9$를 연립해 $f(2-x)$를 소거하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "합성함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITION_EVALUATION",
      "templateKey": "TPL_COMPOSITION_VALUE_DIRECT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "함수방정식",
            "quote": "$2f(x)+f(2-x)=6x-3$"
          },
          {
            "term": "합성함수",
            "quote": "$(f\\circ f)(2)=f(7)=6\\cdot 7-5=37$"
          }
        ],
        "goal": [
          {
            "term": "연립방정식",
            "quote": "3f(x)=18x-15"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "$2-x$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "$x\\to 2-x$ 대입식을 추가해 $f(2-x)$를 소거하여 $f(x)$를 구한다."
          }
        ],
        "condition": [
          {
            "term": "계수",
            "quote": "원래 식의 $2$배"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-102"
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
    "variationType": "CONDITION",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": null,
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "직선에 대한 대칭"
    ],
    "content": "양의 실수 $a$와 네 점 $(a, a), (-a, a), (-a, -a), (a, -a)$에 대하여 이 $4$개의 점을 직선 $l$에 대하여 각각 대칭이동시킬 때, 대칭이동한 점들 중 원래의 네 점과 일치하는 점이 $2$개 이상이 되도록 하는 직선 $l$의 개수는?",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "어떤 꼭짓점이 다른 꼭짓점으로 옮겨지면, 대칭축은 그 두 꼭짓점을 잇는 선분의 수직이등분선이다. 가능한 직선은 정사각형의 대칭축 $4$개이며, 모두 조건을 만족한다.\n\n다른 꼭짓점으로 옮겨지는 꼭짓점이 없다면, 일치하는 점이 $2$개 이상이 되기 위해서는 대칭축이 원래의 꼭짓점 중 두 개 이상을 지나야 한다. 가능한 직선은 네 변을 포함하는 직선과 두 대각선을 포함하는 직선이다.\n\n두 대각선이 중복되므로 구하는 개수는 $4+6-2=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 대칭에서 점들이 자기 자신에 고정되는 경우와 서로 맞바뀌는 경우를 중복·누락 없이 분류해야 하므로 4단계이다.",
    "primaryMethod": "네 점 중 두 점을 지나는 직선 $\\binom{4}{2}=6$개와 네 점을 두 쌍씩 서로 바꾸는 수직이등분선 $x=0, y=0$의 $2$개를 빠짐없이 센다.",
    "decisiveStep": "고정점이 $2$개인 대칭축 $6$개와 고정점 없이 두 쌍씩 맞바꾸는 대칭축 $2$개($x$축, $y$축)가 겹치지 않음을 확인하는 단계이다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "직선에 대한 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
      "templateKey": "TT_LINE_REFLECTION_EQUATION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "quote": "대칭이동한 점들"
          }
        ],
        "goal": [
          {
            "term": "조합",
            "quote": "\\binom{4}{2}=6"
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "다음 두 가지이다.",
            "evidenceType": "IMPLIED",
            "justification": "고정점이 2개인 대칭축과 두 쌍이 맞바뀌는 대칭축으로 나누어 센다."
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "quote": "이미 1)에 포함되었으므로"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(도형의 이동)으로 편성됨.",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-077"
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
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": null,
    "category": "집합의 뜻과 포함 관계 > 부분집합",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "부분집합",
      "부분집합의 개수"
    ],
    "content": "[서술형 1] 집합 $A=\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$의 부분집합 중 홀수로만 이루어진 집합(단, 공집합은 제외한다.)의 개수를 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$31$",
    "solution": "집합 $A$의 원소 중 홀수는 $1, 3, 5, 7, 9$의 $5$개이다. 홀수로만 이루어진 부분집합은 $\\{1, 3, 5, 7, 9\\}$의 부분집합이므로 총 $2^5=32$개이고, 이 중 공집합을 제외하면 $32-1=31$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특정 조건 원소들의 공집합 제외 부분집합 개수를 바로 계산하는 1단계 문항이다.",
    "primaryMethod": "집합 $A$의 홀수 원소 $5$개($1, 3, 5, 7, 9$)로 만들 수 있는 부분집합 $2^5$개에서 공집합 $1$개를 뺀다.",
    "decisiveStep": "홀수 $5$개의 부분집합 개수 $2^5$에서 공집합 제외 $-1$을 적용하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "부분집합",
      "l4": "부분집합의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SUBSET_COUNT",
      "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "부분집합",
            "quote": "홀수로만 이루어진 부분집합"
          }
        ],
        "goal": [
          {
            "term": "거듭제곱",
            "quote": "$2^5=32$개"
          }
        ],
        "method": [
          {
            "term": "부분집합",
            "quote": "공집합을 제외하면",
            "evidenceType": "IMPLIED",
            "justification": "홀수 $5$개로 만드는 전체 부분집합 수에서 공집합 $1$개를 뺀다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "공집합을 제외하면 $32-1=31$개"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨.",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC",
    "rpmPrimaryRecordId": "H1-RPM-083"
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "항등함수·상수함수"
    ],
    "content": "[서술형 2] 집합 $X=\\{1, 2, 3\\}$에 대하여 $X$에서 $X$로의 세 함수 $f, g, h$가 각각 상수함수, 항등함수, 일대일대응이고 $f(1)=g(1)=h(1)$, $f(2)+g(2)=h(2)$를 만족시킬 때, $f(3)+g(3)+h(3)$의 값을 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$6$",
    "solution": "$g$는 항등함수이므로 $g(1)=1, g(2)=2, g(3)=3$이다. $f(1)=g(1)=h(1)=1$이고 $f$는 상수함수이므로 $f(2)=f(3)=1$이다. 또 $h(2)=f(2)+g(2)=1+2=3$이고 $h$는 $X$에서 $X$로의 일대일대응이므로 $h(3)=2$이다. 따라서 $f(3)+g(3)+h(3)=1+3+2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수함수·항등함수·일대일대응의 성질을 순차적으로 결합해 함숫값을 확정하는 2단계 문항이다.",
    "primaryMethod": "항등함수 $g(1)=1$로부터 상수함수 $f(x)=1$과 $h(1)=1$을 정하고, $h(2)=f(2)+g(2)=3$을 거쳐 일대일대응 $h(3)=2$를 확정한다.",
    "decisiveStep": "$f(1)=g(1)=h(1)=1$에서 $h(2)=3$을 얻고 일대일대응 조건으로 $h(3)=2$를 결정하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 성질",
      "l4": "항등함수·상수함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
      "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "상수함수",
            "quote": "$f$는 상수함수이므로"
          },
          {
            "term": "항등함수",
            "quote": "$g$는 항등함수이므로"
          },
          {
            "term": "일대일대응",
            "quote": "일대일대응이므로"
          }
        ],
        "goal": [
          {
            "term": "함수",
            "quote": "$h(2)=f(2)+g(2)=1+2=3$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "$f(1)=g(1)=h(1)=1$",
            "evidenceType": "IMPLIED",
            "justification": "항등함수 값으로 상수함수 값을 정한 뒤 일대일대응 조건으로 $h(3)$을 구한다."
          }
        ],
        "condition": [
          {
            "term": "순서",
            "quote": "$h(3)=2$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-107"
  },
  {
    "id": 20,
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": "TPL_IRRATIONALITY_DIVISIBILITY_CONTRADICTION",
    "rpmPrimaryRecordId": "H1-RPM-098",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": null,
    "category": "명제 > 증명",
    "tags": [
      "집합과 명제",
      "명제",
      "증명",
      "귀류법"
    ],
    "content": "[서술형 3] $\\sqrt{5}$가 무리수임을 귀류법을 이용하여 증명하시오. (단, 자연수 $n$에 대하여 $n^2$이 $5$의 배수이면 $n$도 $5$의 배수라는 정리를 사용할 수 있다.)",
    "choices": [],
    "answer": "증명 (귀류법)",
    "solution": "$\\sqrt{5}$가 유리수라고 가정하면 서로소인 두 자연수 $m, n$에 대하여 $\\sqrt{5}=\\dfrac{m}{n}$으로 나타낼 수 있다. 양변을 제곱하면 $m^2=5n^2$이므로 $m^2$은 $5$의 배수이고, 주어진 정리에 의해 $m$도 $5$의 배수이다. $m=5k$ ($k$는 자연수)로 놓고 대입하면 $25k^2=5n^2 \\implies n^2=5k^2$이므로 $n^2$과 $n$도 모두 $5$의 배수이다. 이는 $m, n$이 서로소라는 가정에 모순이므로 $\\sqrt{5}$는 무리수이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 보조 정리를 이용해 기약분수 가정의 모순을 도출하는 표준 귀류법 2단계 문항이다.",
    "primaryMethod": "$\\sqrt{5}$를 서로소인 기약분수 $\\dfrac{m}{n}$으로 가정하고 제곱해 $m, n$이 모두 $5$의 배수가 되는 모순을 보인다.",
    "decisiveStep": "$m=5k$를 $m^2=5n^2$에 대입해 $n^2=5k^2$, 즉 $n$도 $5$의 배수가 되어 서로소 가정에 모순됨을 보이는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "증명",
      "l4": "귀류법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONTRADICTION_PROOF",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "무리수",
            "quote": "무리수이다."
          },
          {
            "term": "서로소",
            "quote": "서로소인 두 자연수 $m, n$"
          }
        ],
        "goal": [
          {
            "term": "배수",
            "quote": "$5$의 배수"
          }
        ],
        "method": [
          {
            "term": "귀류법",
            "quote": "유리수라고 가정하면",
            "evidenceType": "NAMED",
            "justification": "기약분수 가정 후 양변을 제곱해 분자·분모가 모두 5의 배수가 되는 모순을 보인다."
          }
        ],
        "condition": [
          {
            "term": "유리수",
            "quote": "유리수라고 가정하면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨."
  },
  {
    "id": 21,
    "problemTypeKey": "PT_MOVE_EQUATION_TRANSFORM",
    "templateKey": "TT_EQUATION_POINT_MAPPING",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": null,
    "category": "도형의 이동 > 이동의 합성",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "이동의 합성",
      "연속 이동"
    ],
    "content": "[서술형 4] 도형 $f(x, y)=0$을 $f(-y+4, x+2)=0$으로 옮기는 좌표 변환에 의하여 점 $(3, 5)$가 옮겨지는 점의 좌표를 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "$(3, 1)$",
    "solution": "원래 도형 $f(u, v)=0$ 위의 점 $(u, v)$가 옮겨진 도형 $f(-y+4, x+2)=0$ 위의 점 $(x, y)$에 대응하려면 $$u=-y+4,\\quad v=x+2 \\implies x=v-2,\\quad y=4-u.$$ 따라서 점 $(3, 5)$가 옮겨지는 점의 좌표는 $(5-2, 4-3)=(3, 1)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이동의 합성 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형 방정식의 좌표 치환에서 원래 점 $(u, v)$가 옮겨지는 새 좌표 $(x, y)$를 역으로 푸는 2단계 문항이다.",
    "primaryMethod": "원래 점 $(u, v)$와 옮겨진 점 $(x, y)$의 관계식 $u=-y+4, v=x+2$를 $(x, y)$에 관하여 풀어 점 $(3, 5)$를 변환한다.",
    "decisiveStep": "$x=v-2, y=4-u$의 대응 규칙 $(u, v)\\to (v-2, 4-u)$를 정확히 도출하는 단계이다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "이동의 합성",
      "l4": "연속 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_COMPOSITE",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "대칭이동",
            "quote": "옮겨지는 점의 좌표"
          }
        ],
        "goal": [
          {
            "term": "좌표",
            "quote": "$(5-2, 4-3)=(3, 1)$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "u=-y+4,\\quad v=x+2",
            "evidenceType": "IMPLIED",
            "justification": "도형 방정식의 입력 좌표를 $(u, v)$로 놓고 $(x, y)$를 $(u, v)$의 식으로 정리한다."
          }
        ],
        "condition": [
          {
            "term": "순서",
            "quote": "x=v-2,\\quad y=4-u"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(도형의 이동)으로 편성됨."
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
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
    "content": "[서술형 5] 집합 $X=\\{x\\mid 0\\le x\\le 6\\}$, 실수 전체의 집합 $Y$에 대하여 $X$에서 $Y$로의 함수 $f(x)=\\big||-2x+6|-4\\big|$와 직선 $y=\\dfrac{1}{2}x+k$가 만나는 서로 다른 교점의 개수를 $g(k)$라 하자. $f(a)=g(a)$를 만족시키는 모든 실수 $a\\in X$의 값을 구하시오.",
    "choices": [],
    "answer": "$a=5$",
    "solution": "구간 $0\\le x\\le 6$에서 $f(x)$를 나누어 적고 각 선분과 $y=\\dfrac{1}{2}x+k$가 만나는 $k=f(x)-\\dfrac{1}{2}x$의 범위를 구하면\n\n\n* $0\\le x\\le 1$: $f(x)=2-2x$, $k=2-\\dfrac{5}{2}x\\in\\left[-\\dfrac{1}{2}, 2\\right]$\n* $1\\le x\\le 3$: $f(x)=2x-2$, $k=\\dfrac{3}{2}x-2\\in\\left[-\\dfrac{1}{2}, \\dfrac{5}{2}\\right]$\n* $3\\le x\\le 5$: $f(x)=10-2x$, $k=10-\\dfrac{5}{2}x\\in\\left[-\\dfrac{5}{2}, \\dfrac{5}{2}\\right]$\n* $5\\le x\\le 6$: $f(x)=2x-10$, $k=\\dfrac{3}{2}x-10\\in\\left[-\\dfrac{5}{2}, -1\\right]$ 끝점 중복을 고려하면 $a\\ge 0$에서 $g(a)$는 다음과 같다: $0\\le a\\le 2$일 때 $g(a)=3$, $2<a<\\dfrac{5}{2}$일 때 $g(a)=2$, $a=\\dfrac{5}{2}$일 때 $g(a)=1$, $a>\\dfrac{5}{2}$일 때 $g(a)=0$. 이제 구간별로 $f(a)=g(a)$를 확인하면\n* $0\\le a\\le 2$: $f(a)\\le 2<3=g(a)$ (해 없음)\n* $2<a<\\dfrac{5}{2}$: $f(a)=2a-2>2=g(a)$ (해 없음)\n* $a=\\dfrac{5}{2}$: $f\\left(\\dfrac{5}{2}\\right)=3\\ne 1=g\\left(\\dfrac{5}{2}\\right)$ (해 없음)\n* $\\dfrac{5}{2}<a\\le 6$: $g(a)=0$이므로 $f(a)=0 \\implies a=5$. 따라서 조건을 만족시키는 값은 $a=5$뿐이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 절댓값 함수의 4개 선분과 기울기 $\\dfrac{1}{2}$인 직선의 교점 개수 함수 $g(k)$를 완전히 구한 뒤 방정식 $f(a)=g(a)$를 풀어야 하므로 4단계이다.",
    "primaryMethod": "$f(x)=||-2x+6|-4|$의 네 선분과 직선 $y=\\dfrac{1}{2}x+k$의 교점 개수 $g(k)$를 구간별로 구한 뒤 $f(a)=g(a)$인 $a$를 찾는다.",
    "decisiveStep": "$k\\ge 0$에서 $g(k)$가 $3, 2, 1, 0$으로 변하는 경계를 구해 $a>\\dfrac{5}{2}$일 때 $g(a)=0$이므로 $f(a)=0$인 $a=5$만 남음을 확인하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 뜻",
      "l4": "정의역·공역·치역"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
      "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_중간_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "절댓값",
            "quote": "$f(x)=\\big||-2x+6|-4\\big|$"
          },
          {
            "term": "조각함수",
            "quote": "$0\\le x\\le 1$"
          }
        ],
        "goal": [
          {
            "term": "직선",
            "quote": "$y=\\dfrac{1}{2}x+k$"
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "구간별로 $f(a)=g(a)$를 확인하면",
            "evidenceType": "IMPLIED",
            "justification": "이중 절댓값 함수를 4개 선분으로 나눈 뒤 $k$ 범위를 모아 $g(k)$를 구하고 구간별로 비교한다."
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "quote": "끝점 중복을 고려하면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-101"
  }
];
