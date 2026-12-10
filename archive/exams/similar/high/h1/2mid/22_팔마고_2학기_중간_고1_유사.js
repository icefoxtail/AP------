/* 2022학년도 팔마고 고1 2학기 중간고사 유사시험지 */
window.examTitle = "22_팔마고_2학기_중간_고1_유사";
window.examDisplayTitle = "22_팔마고_2학기_중간_고1_유사";
window.examMeta = {
  "stem": "22_팔마고_2학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/2mid/22_팔마고_2학기_중간_고1_기출.js",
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
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "부분집합 판정"
    ],
    "content": "두 집합 $A=\\{1, 2, 4, 8\\}$, $B=\\{-2, 3, 7\\}$에 대하여 다음 중 옳은 것은?",
    "choices": [
      "$A\\subset B$",
      "$3\\in B$",
      "$4\\subset A$",
      "$\\{-2, 7\\}\\in B$",
      "$7\\in A\\cap B$"
    ],
    "answer": "②",
    "solution": "* $A$는 $B$의 부분집합이 아니다. ($A\\not\\subset B$)\n* $4$는 집합이 아니므로 $4\\subset A$는 옳지 않다.\n* $\\{-2, 7\\}$은 $B$의 부분집합이지 원소가 아니다.\n* $3$은 집합 $B$의 원소이므로 $3\\in B$는 옳다.\n* $A\\cap B=\\varnothing$이므로 $7\\in A\\cap B$는 옳지 않다.",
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
    "difficultyReason": "두 유한집합에서 원소 기호와 부분집합 기호의 기본 판별을 바로 적용하는 1단계 문항이다.",
    "primaryMethod": "원소 기호 $\\in$과 부분집합 기호 $\\subset$의 대상이 원소인지 집합인지 구분하여 옳은 보기를 고른다.",
    "decisiveStep": "숫자 $3$은 $B$의 원소이므로 $3\\in B$만 참이고 나머지는 기호·원소 관계가 어긋남을 확인하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "부분집합",
      "l4": "부분집합 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SUBSET_JUDGMENT",
      "templateKey": "TPL_SUBSET_DIRECT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "집합 $B$의 원소"
          },
          {
            "term": "부분집합",
            "quote": "부분집합이지 원소가 아니다."
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "$3\\in B$는 옳다."
          }
        ],
        "method": [
          {
            "term": "판정",
            "quote": "원소이므로",
            "evidenceType": "IMPLIED",
            "justification": "대상과 기호($\\in, \\subset$)의 적합성을 직접 비교해 옳은 것을 찾는다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "부분집합이 아니다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨.",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-082"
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
    "content": "명제 '$x^2-x-12\\ne 0$이면 $x-a\\ne 0$이다.'가 참일 때, 상수 $a$가 될 수 있는 모든 값의 곱은?",
    "choices": [
      "$-24$",
      "$-18$",
      "$-15$",
      "$-12$",
      "$-6$"
    ],
    "answer": "④",
    "solution": "주어진 명제의 대우 '$x-a=0$이면 $x^2-x-12=0$이다.'가 참이어야 하므로 $x=a$를 대입하면 $$a^2-a-12=(a-4)(a+3)=0 \\implies a=4\\text{ 또는 }a=-3.$$ 따라서 $a$가 될 수 있는 모든 값의 곱은 $4\\cdot(-3)=-12$이다.",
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
    "difficultyReason": "부정 조건 명제를 대우로 바꾸어 이차방정식의 두 근을 바로 구하는 1단계 문항이다.",
    "primaryMethod": "주어진 명제의 대우 '$x=a$이면 $x^2-x-12=0$이다.'가 참이 되도록 $a^2-a-12=0$을 푼다.",
    "decisiveStep": "대우를 취해 부정($\\ne 0$)을 등식($=0$)으로 바꾸고 두 근의 곱을 구하는 단계이다.",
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
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대우",
            "quote": "주어진 명제의 대우"
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "quote": "a^2-a-12=(a-4)(a+3)=0"
          }
        ],
        "method": [
          {
            "term": "대우",
            "quote": "참이어야 하므로",
            "evidenceType": "NAMED",
            "justification": "대우 명제로 바꾸어 $x=a$를 대입한 뒤 이차방정식을 푼다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "$4\\cdot(-3)=-12$"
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
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_INTERVAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-097",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
      "매개변수"
    ],
    "content": "실수 $x$에 대하여 $p: x^2+x-12\\le 0$, $q: x>a-6$일 때, 명제 $p\\to q$가 참이 되도록 하는 정수 $a$의 최댓값은?",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$x^2+x-12=(x+4)(x-3)\\le 0$이므로 $p$의 진리집합은 $[-4, 3]$이다. $p\\to q$가 참이 되려면 $[-4, 3]\\subset (a-6, \\infty)$이어야 하므로 $$a-6<-4 \\implies a<2.$$ 따라서 정수 $a$의 최댓값은 $1$이다.",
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
    "difficultyReason": "진리집합의 포함관계에서 닫힌 구간과 열린 구간의 경계 등호 포함 여부를 판정하는 2단계 문항이다.",
    "primaryMethod": "이차부등식을 풀어 $p$의 진리집합 $[-4, 3]$을 구하고 $q$의 진리집합 $(a-6, \\infty)$에 포함되도록 $a$의 범위를 구한다.",
    "decisiveStep": "닫힌 구간 $[-4, 3]$이 열린 구간 $(a-6, \\infty)$에 포함될 때 $-4>a-6$으로 등호가 제외됨을 판정하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "필요조건·충분조건",
      "l4": "매개변수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NEC_SUFF_RELATION",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차부등식",
            "quote": "$x^2+x-12=(x+4)(x-3)\\le 0$"
          },
          {
            "term": "진리집합",
            "quote": "진리집합은"
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "$[-4, 3]\\subset (a-6, \\infty)$"
          }
        ],
        "method": [
          {
            "term": "경계조건",
            "quote": "a-6<-4",
            "evidenceType": "IMPLIED",
            "justification": "닫힌 구간이 열린 구간에 포함되는 경계 부등식을 세워 정수 최댓값을 구한다."
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "quote": "a<2"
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
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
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
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "정의역·공역·치역"
    ],
    "content": "집합 $X=\\{a, b, c\\}$를 정의역으로 하는 두 함수 $f(x)=3x^2+8x$, $g(x)=x^3+4$에 대하여 $f=g$가 성립할 때, $abc$의 값은? (단, $a, b, c$는 서로 다른 실수이다.)",
    "choices": [
      "$8$",
      "$4$",
      "$2$",
      "$-2$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "$f=g$이므로 정의역의 원소 $a, b, c$는 모두 방정식 $3x^2+8x=x^3+4$, 즉 $$x^3-3x^2-8x+4=(x+2)(x^2-5x+2)=0$$ 의 실근이다. $x^2-5x+2=0$의 판별식 $D=25-8=17>0$이고 $x=-2$는 근이 아니므로 이 방정식은 서로 다른 세 실근을 갖는다. 따라서 $a, b, c$가 이 삼차방정식의 세 근이므로 근과 계수의 관계에 의하여 $abc=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 같은 함수 조건을 삼차방정식과 근과 계수의 관계로 연결하는 2단계 문항이다.",
    "primaryMethod": "$f(x)=g(x)$를 삼차방정식 $x^3-3x^2-8x+4=0$으로 정리하고 서로 다른 세 실근을 가짐을 확인한 뒤 근과 계수의 관계로 $abc$를 구한다.",
    "decisiveStep": "$(x+2)(x^2-5x+2)=0$이 서로 다른 세 실근을 가짐을 확인해 $a, b, c$가 이 세 근임을 확정하는 단계이다.",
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
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "함수",
            "quote": "$f=g$이므로"
          },
          {
            "term": "고차방정식",
            "quote": "$x^3-3x^2-8x+4=(x+2)(x^2-5x+2)=0$"
          }
        ],
        "goal": [
          {
            "term": "판별식",
            "quote": "판별식 $D=25-8=17>0$"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED",
            "justification": "방정식이 서로 다른 세 실근을 가짐을 확인한 뒤 세 근의 곱을 구한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "$abc=-4$"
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
  },
  {
    "id": 5,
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "항등함수·상수함수"
    ],
    "content": "실수 전체의 집합에서 정의된 두 함수 $f, g$에 대하여 $f$는 항등함수이고 $g$는 상수함수이다. $f(2)+g(2)=15$일 때, $f(10)+g(10)$의 값은?",
    "choices": [
      "$15$",
      "$19$",
      "$23$",
      "$25$",
      "$27$"
    ],
    "answer": "③",
    "solution": "$f$는 항등함수이므로 $f(2)=2$, $f(10)=10$이다. $f(2)+g(2)=15$에서 $2+g(2)=15$이므로 $g(2)=13$이다. $g$는 상수함수이므로 $g(10)=13$이고, 따라서 $f(10)+g(10)=10+13=23$이다.",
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
    "difficultyReason": "항등함수와 상수함수의 정의를 바로 적용해 계산하는 1단계 문항이다.",
    "primaryMethod": "항등함수 $f(x)=x$와 상수함수 $g(x)=c$의 성질로 $g(2)=13$을 구해 $f(10)+g(10)$을 계산한다.",
    "decisiveStep": "$f(2)=2$에서 $g(2)=13$을 얻고 $g(10)=13$임을 적용하는 단계이다.",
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
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등함수",
            "quote": "$f$는 항등함수이므로"
          },
          {
            "term": "상수함수",
            "quote": "$g$는 상수함수이므로"
          }
        ],
        "goal": [
          {
            "term": "함수",
            "quote": "$f(2)+g(2)=15$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "$2+g(2)=15$",
            "evidenceType": "IMPLIED",
            "justification": "항등함수 값으로 상수함수 값을 결정한 뒤 $x=10$을 대입한다."
          }
        ],
        "condition": [
          {
            "term": "대입",
            "quote": "$f(10)+g(10)=10+13=23$"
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
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "정의역·공역·치역"
    ],
    "content": "집합 $X=\\{0, 1, 2, 3, 4, 5, 6\\}$에 대하여 $X$에서 $X$로의 함수 $f$를 '$f(x)$는 $x^2$을 $7$로 나눈 나머지'로 정의할 때, 함수 $f$의 치역의 모든 원소의 합은?",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$0^2=0, 1^2=1, 2^2=4, 3^2=9, 4^2=16, 5^2=25, 6^2=36$을 각각 $7$로 나눈 나머지는 차례로 $0, 1, 4, 2, 2, 4, 1$이다. 따라서 함수 $f$의 치역은 $\\{0, 1, 2, 4\\}$이고 모든 원소의 합은 $0+1+2+4=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한 정의역의 모든 원소를 직접 대입해 치역을 구하는 1단계 문항이다.",
    "primaryMethod": "정의역 $\\{0, 1, 2, 3, 4, 5, 6\\}$의 각 원소를 제곱해 $7$로 나눈 나머지를 구하여 치역의 원소 합을 계산한다.",
    "decisiveStep": "나머지가 $\\{0, 1, 2, 4\\}$로 겹침 없이 모이는 것을 확인하는 단계이다.",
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
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "치역",
            "quote": "함수 $f$의 치역은"
          },
          {
            "term": "나머지",
            "quote": "$7$로 나눈 나머지"
          }
        ],
        "goal": [
          {
            "term": "집합",
            "quote": "$\\{0, 1, 2, 4\\}$"
          }
        ],
        "method": [
          {
            "term": "나머지",
            "quote": "나눈 나머지는 차례로",
            "evidenceType": "IMPLIED",
            "justification": "정의역 각 원소의 제곱을 7로 나눈 나머지를 구해 중복 없이 모은다."
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "quote": "0+1+2+4=7"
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
    "content": "$30$명의 학생 중 과목 $A$를 선택한 학생은 $18$명, 과목 $B$를 선택한 학생은 $16$명이다. 두 과목을 모두 선택한 학생 수의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M+m$의 값은?",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "④",
    "solution": "$n(U)=30, n(A)=18, n(B)=16$이므로\n\n\n* $n(A\\cap B)\\le n(B)=16$이므로 최댓값 $M=16$이다.\n* $n(A\\cup B)=18+16-n(A\\cap B)\\le 30$이므로 $n(A\\cap B)\\ge 4$, 즉 최솟값 $m=4$이다. 따라서 $M+m=16+4=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집합의 교집합 원소 개수의 최대·최소 기본 공식을 바로 적용하는 1단계 문항이다.",
    "primaryMethod": "교집합의 최댓값 $\\min(18, 16)=16$과 최솟값 $18+16-30=4$를 구해 합산한다.",
    "decisiveStep": "$M=16$, $m=4$를 각각 부분집합 상한과 전체집합 하한에서 구하는 단계이다.",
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
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "n(U)=30"
          }
        ],
        "goal": [
          {
            "term": "포함배제의원리",
            "quote": "18+16-n(A\\cap B)\\le 30"
          }
        ],
        "method": [
          {
            "term": "포함관계",
            "quote": "$n(A\\cap B)\\le n(B)=16$",
            "evidenceType": "IMPLIED",
            "justification": "작은 집합 크기로 최댓값을, 전체집합 제한으로 최솟값을 구한다."
          }
        ],
        "condition": [
          {
            "term": "범위",
            "quote": "$M+m=16+4=20$"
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
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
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
    "category": "명제 > 명제와 조건",
    "tags": [
      "집합과 명제",
      "명제",
      "명제와 조건",
      "명제의 참·거짓"
    ],
    "content": "다음은 $A, B, C$ 세 사람의 대화 내용이다. $A$: 딸기는 먹었고, 포도는 먹지 못했다. $B$: 딸기를 먹지 못했거나 포도를 먹지 못했다. $C$: 딸기도 포도도 먹지 못했다. $C$만 거짓말을 했고 각 과일을 먹은 사람이 각각 $1$명씩이라 할 때, 딸기, 포도를 먹은 사람을 차례대로 나열한 것은?",
    "choices": [
      "$A, C$",
      "$A, B$",
      "$B, C$",
      "$C, A$",
      "$B, A$"
    ],
    "answer": "①",
    "solution": "$A$의 말이 참이므로 딸기를 먹은 사람은 $A$이고, $A$는 포도를 먹지 않았다. $C$의 말이 거짓이므로 그 부정인 '$C$는 딸기 또는 포도 중 적어도 하나를 먹었다'가 참이다. 딸기를 먹은 사람은 $A$ 한 명뿐이므로 $C$는 포도를 먹었다. (이때 $B$는 둘 다 먹지 않았으므로 $B$의 말도 참이 된다.) 따라서 딸기, 포도를 먹은 사람은 차례대로 $A, C$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "명제의 부정('모두 먹지 못했다' → '적어도 하나는 먹었다')과 인원수 조건을 결합해 추론하는 2단계 문항이다.",
    "primaryMethod": "$A, B$의 진술은 참이고 $C$의 진술은 부정(거짓)임을 이용해 딸기와 포도를 먹은 사람을 추론한다.",
    "decisiveStep": "$C$의 '둘 다 먹지 못했다'의 부정이 '적어도 하나는 먹었다'이므로 $A$가 딸기를 먹은 상황에서 $C$가 포도를 먹었음을 확정하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "명제와 조건",
      "l4": "명제의 참·거짓"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
      "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "명제",
            "quote": "$C$의 말이 거짓이므로"
          }
        ],
        "goal": [
          {
            "term": "부정",
            "quote": "그 부정인"
          }
        ],
        "method": [
          {
            "term": "판정",
            "quote": "적어도 하나를 먹었다",
            "evidenceType": "IMPLIED",
            "justification": "참·거짓 진술과 명제의 부정을 이용해 각 과일을 먹은 사람을 확정한다."
          }
        ],
        "condition": [
          {
            "term": "순서",
            "quote": "차례대로 $A, C$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-093"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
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
    "category": "명제 > 명제와 조건",
    "tags": [
      "집합과 명제",
      "명제",
      "명제와 조건",
      "진리집합"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 세 부분집합 $A, B, C$에 대하여 세 명제 $p, q, r$이 모두 참일 때, 다음 중 항상 옳은 것은? $p$: $A$의 어떤 원소 $x$에 대하여 $x\\notin C$이다. $q$: $B$의 모든 원소 $x$에 대하여 $x\\notin A$이다. $r$: $C$의 모든 원소 $x$에 대하여 $x\\in B$이다.",
    "choices": [
      "$A\\cup C=A$",
      "$B-C=\\varnothing$",
      "$A\\cap B=A$",
      "$A\\cap C=C$",
      "$B\\cap C=C$"
    ],
    "answer": "⑤",
    "solution": "* $q$에서 $B\\subset A^c$ (즉 $A\\cap B=\\varnothing$)\n* $r$에서 $C\\subset B$ 따라서 $C\\subset B\\subset A^c$이므로 $C\\subset B$에서 $B\\cap C=C$가 항상 성립한다. $A$와 $C$는 서로소이므로 $A\\cup C=A$와 $A\\cap C=C$는 거짓이고, $B$가 $C$보다 클 수 있으므로 $B-C=\\varnothing$도 항상 옳지는 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전칭·존재명제를 집합의 포함관계로 변환해 항상 성립하는 집합 등식을 가려내야 하므로 2단계이다.",
    "primaryMethod": "전칭명제 $q, r$을 집합의 포함관계 $B\\subset A^c$와 $C\\subset B$로 번역해 연쇄 관계 $C\\subset B\\subset A^c$에서 항상 참인 등식을 찾는다.",
    "decisiveStep": "$C\\subset B$로부터 $B\\cap C=C$가 항상 성립함을 찾아내고 나머지 보기는 반례로 배제하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "명제와 조건",
      "l4": "진리집합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRUTH_SET_RELATION",
      "templateKey": "TPL_FINITE_TRUTHSET_ENUMERATION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "명제",
            "quote": "세 명제 $p, q, r$"
          },
          {
            "term": "포함관계",
            "quote": "$C\\subset B\\subset A^c$"
          }
        ],
        "goal": [
          {
            "term": "집합",
            "quote": "$B\\cap C=C$"
          }
        ],
        "method": [
          {
            "term": "포함관계",
            "quote": "$C\\subset B$에서",
            "evidenceType": "IMPLIED",
            "justification": "전칭명제를 포함관계로 바꾼 뒤 항상 성립하는 교집합 등식을 고른다."
          }
        ],
        "condition": [
          {
            "term": "서로소",
            "quote": "서로소이므로"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_TRUTH_SET_RELATION",
    "templateKey": "TPL_FINITE_TRUTHSET_ENUMERATION",
    "rpmPrimaryRecordId": "H1-RPM-092"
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
    "content": "두 집합 $X=\\{1, 2, 3\\}$, $Y=\\{a, b, c, d, e\\}$에 대하여 $X$에서 $Y$로의 함수 $f$ 중 $x_1\\ne x_2$이면 $f(x_1)\\ne f(x_2)$를 만족시키는 함수의 개수는?",
    "choices": [
      "$15$",
      "$24$",
      "$60$",
      "$120$",
      "$125$"
    ],
    "answer": "③",
    "solution": "$x_1\\ne x_2$이면 $f(x_1)\\ne f(x_2)$이므로 $f$는 일대일함수이다. $f(1)$은 $5$가지, $f(2)$는 $4$가지, $f(3)$은 $3$가지 중에서 선택할 수 있으므로 구하는 함수의 개수는 $5\\times 4\\times 3=60$이다.",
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
    "difficultyReason": "일대일함수의 정의를 바로 파악해 곱의 법칙으로 개수를 구하는 1단계 문항이다.",
    "primaryMethod": "일대일함수 조건($x_1\\ne x_2 \\implies f(x_1)\\ne f(x_2)$)을 만족시키는 함수의 개수를 $5\\times 4\\times 3$으로 계산한다.",
    "decisiveStep": "정의역 $3$개 원소를 공역 $5$개 원소에 중복 없이 대응시키는 순열 ${}_5\\mathrm{P}_3$을 세는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 성질",
      "l4": "일대일함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_COUNTING",
      "templateKey": "TPL_MONOTONE_FUNCTION_COUNT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일대일함수",
            "quote": "일대일함수이다."
          }
        ],
        "goal": [
          {
            "term": "순열",
            "quote": "$5\\times 4\\times 3=60$"
          }
        ],
        "method": [
          {
            "term": "순열",
            "quote": "선택할 수 있으므로",
            "evidenceType": "IMPLIED",
            "justification": "공역 5개 원소 중 중복 없이 3개를 순서 있게 대응시킨다."
          }
        ],
        "condition": [
          {
            "term": "중복허용",
            "quote": "5\\times 4\\times 3=60"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_MONOTONE_FUNCTION_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-284"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "역함수 구하기"
    ],
    "content": "역함수가 존재하는 함수 $f$에 대해 대응이 $f(b)=a, f(c)=b, f(d)=c, f(e)=d$일 때, $(f^{-1}\\circ f^{-1}\\circ f^{-1})(a)$의 값은?",
    "choices": [
      "$a$",
      "$d$",
      "$b$",
      "$c$",
      "$e$"
    ],
    "answer": "②",
    "solution": "주어진 대응에서 $f^{-1}(a)=b$, $f^{-1}(b)=c$, $f^{-1}(c)=d$이다. 따라서 $$(f^{-1}\\circ f^{-1}\\circ f^{-1})(a)=f^{-1}(f^{-1}(f^{-1}(a)))=f^{-1}(f^{-1}(b))=f^{-1}(c)=d.$$",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=x$와 그래프의 대응을 이용해 역함수를 3회 연속 적용하는 2단계 문항이다.",
    "primaryMethod": "그래프와 직선 $y=x$의 점선 대응에서 $f(b)=a, f(c)=b, f(d)=c, f(e)=d$를 읽어 $(f^{-1}\\circ f^{-1}\\circ f^{-1})(a)$를 역추적한다.",
    "decisiveStep": "$f^{-1}(a)=b \\to f^{-1}(b)=c \\to f^{-1}(c)=d$로 세 번 역함수를 적용하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "역함수",
      "l4": "역함수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INVERSE_VALUE",
      "templateKey": "TPL_INVERSE_FUNCTION_FORM",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "역함수",
            "quote": "함수 $f$의 역함수가 존재하며"
          }
        ],
        "goal": [
          {
            "term": "합성함수",
            "quote": "$(f^{-1}\\circ f^{-1}\\circ f^{-1})(a)$"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "quote": "$f^{-1}(a)=b$",
            "evidenceType": "IMPLIED",
            "justification": "대응값을 역으로 읽어 역함수를 세 번 차례로 적용한다."
          }
        ],
        "condition": [
          {
            "term": "순서",
            "quote": "f^{-1}(f^{-1}(b))"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM",
    "rpmPrimaryRecordId": "H1-RPM-104"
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
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "그래프 대칭"
    ],
    "content": "함수 $f(x)=\\begin{cases}\\dfrac{1}{2}x+2 & (x\\ge 0)\\\\ 2x+2 & (x<0)\\end{cases}$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프로 둘러싸인 부분의 넓이는?",
    "choices": [
      "$6$",
      "$8$",
      "$12$",
      "$16$",
      "$24$"
    ],
    "answer": "③",
    "solution": "두 구간의 기울기는 각각 $\\dfrac12$, $2$로 모두 양수이다.\n$x=0$에서 두 식의 값은 $2$로 이어지므로 $f$는 실수 전체에서 증가한다.\n두 그래프의 교점을 $(u,v)$라 하면 $f(u)=v$, $f(v)=u$이다.\n$u<v$라고 가정하면 증가성에 의해 $f(u)<f(v)$이다.\n즉 $v<u$가 되어 가정과 모순이다.\n$u>v$일 때도 같은 방법으로 모순이므로 $u=v$이다.\n따라서 교점은 모두 직선 $y=x$ 위에 있다.\n$y=f(x)$와 직선 $y=x$의 교점을 구하면\n\n\n* $x\\ge 0$: $\\dfrac{1}{2}x+2=x \\implies x=4$, 즉 교점 $(4, 4)$\n* $x<0$: $2x+2=x \\implies x=-2$, 즉 교점 $(-2, -2)$ $y=f(x)$와 $y=x$로 둘러싸인 부분은 세 점 $A(-2, -2), B(4, 4), C(0, 2)$를 꼭짓점으로 하는 삼각형이다. $\\overline{AB}=\\sqrt{6^2+6^2}=6\\sqrt{2}$이고, 점 $C(0, 2)$에서 직선 $x-y=0$까지의 거리는 $\\dfrac{|0-2|}{\\sqrt{2}}=\\sqrt{2}$이다. 따라서 $\\triangle ABC=\\dfrac{1}{2}\\cdot 6\\sqrt{2}\\cdot\\sqrt{2}=6$이고, 두 그래프는 직선 $y=x$에 대하여 서로 대칭이므로 이 삼각형과 대칭인 삼각형의 넓이도 $6$이다.\n따라서 역함수와의 전체 둘러싸인 넓이는 $2\\cdot 6=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각함수의 $y=x$ 교점, 점과 직선 사이의 거리, $y=x$ 대칭 넓이 2배를 결합해야 하므로 3단계이다.",
    "primaryMethod": "$y=f(x)$와 $y=x$의 교점 $(-2, -2), (4, 4)$와 꺾이는 점 $(0, 2)$로 이루어진 삼각형 넓이를 구하고 $y=x$ 대칭에 의해 $2$배한다.",
    "decisiveStep": "밑변 길이 $\\overline{AB}=6\\sqrt{2}$와 $(0, 2)$에서 $x-y=0$까지의 높이 $\\sqrt{2}$를 구해 전체 넓이 $2\\times 6=12$를 얻는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "역함수",
      "l4": "그래프 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INVERSE_GRAPH",
      "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "역함수",
            "quote": "역함수 $y=f^{-1}(x)$"
          },
          {
            "term": "삼각형",
            "quote": "꼭짓점으로 하는 삼각형"
          }
        ],
        "goal": [
          {
            "term": "대칭성",
            "quote": "직선 $y=x$의 교점"
          }
        ],
        "method": [
          {
            "term": "넓이",
            "quote": "전체 둘러싸인 넓이는",
            "evidenceType": "IMPLIED",
            "justification": "$y=x$와의 교점과 꺾이는 점으로 삼각형 넓이를 구해 2배한다."
          }
        ],
        "condition": [
          {
            "term": "대칭이동",
            "quote": "역함수와의 전체 둘러싸인 넓이"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY",
    "rpmPrimaryRecordId": "H1-RPM-105"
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
    "content": "실수 전체의 집합에서 정의된 두 함수 $f(x)=2x-1$, $g(x)=-x+5$에 대하여 $(f\\circ (g^{-1}\\circ f)^{-1}\\circ f)(x)=ax+b$일 때, 상수 $a, b$에 대하여 $ab$의 값은?",
    "choices": [
      "$-20$",
      "$-18$",
      "$-16$",
      "$-14$",
      "$-12$"
    ],
    "answer": "⑤",
    "solution": "$(g^{-1}\\circ f)^{-1}=f^{-1}\\circ g$이므로 $$f\\circ (g^{-1}\\circ f)^{-1}\\circ f=f\\circ f^{-1}\\circ g\\circ f=g\\circ f.$$ 따라서 $(g\\circ f)(x)=g(2x-1)=-(2x-1)+5=-2x+6$이므로 $a=-2$, $b=6$이다. 그러므로 $ab=(-2)\\cdot 6=-12$이다.",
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
    "difficultyReason": "합성함수의 역함수 성질과 일차함수 합성을 결합한 2단계 문항이다.",
    "primaryMethod": "$(g^{-1}\\circ f)^{-1}=f^{-1}\\circ g$를 적용하여 식을 $(g\\circ f)(x)$로 단순화한 뒤 계수 $a, b$를 구한다.",
    "decisiveStep": "$f\\circ (f^{-1}\\circ g)\\circ f = g\\circ f$로 항등함수를 소거하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "합성함수 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INVERSE_COMPOSITION",
      "templateKey": "TPL_INVERSE_COMPOSITION_VALUE",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합성함수",
            "quote": "$(g^{-1}\\circ f)^{-1}=f^{-1}\\circ g$"
          },
          {
            "term": "역함수",
            "quote": "f\\circ f^{-1}\\circ g\\circ f=g\\circ f"
          }
        ],
        "goal": [
          {
            "term": "일차함수",
            "quote": "g(2x-1)=-(2x-1)+5=-2x+6"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "quote": "g\\circ f",
            "evidenceType": "IMPLIED",
            "justification": "합성함수의 역함수 공식을 이용해 식을 $g\\circ f$로 단순화한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "$ab=(-2)\\cdot 6=-12$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_INVERSE_COMPOSITION",
    "templateKey": "TPL_INVERSE_COMPOSITION_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-274"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
    "content": "전체집합 $U=\\{a, b, c, d, e\\}$의 두 부분집합 $A, B$에 대하여 $A\\heartsuit B=(A-B)^c\\cap (B-A)^c$라 할 때, 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? ㄱ. $n(\\{a, b\\}\\heartsuit\\{b, c\\})=n(\\{b, c, d, e\\}\\heartsuit\\{c, e\\})$ ㄴ. $A\\heartsuit B^c=A^c\\heartsuit B$ ㄷ. $A\\heartsuit B=U$를 만족시키는 두 집합 $A, B$의 순서쌍 $(A, B)$의 개수는 $1024$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$A\\heartsuit B=\\{(A-B)\\cup(B-A)\\}^c=(A\\cap B)\\cup(A^c\\cap B^c)$이므로 $A, B$에 모두 속하거나 모두 속하지 않는 원소의 집합이다.\n\n\n* ㄱ. $\\{a, b\\}\\heartsuit\\{b, c\\}=\\{b, d, e\\}$ ($3$개), $\\{b, c, d, e\\}\\heartsuit\\{c, e\\}=\\{a, c, e\\}$ ($3$개)이므로 원소 개수가 같다. (참)\n* ㄴ. $A\\heartsuit B^c=(A\\cap B^c)\\cup(A^c\\cap B)=A^c\\heartsuit B$이다. (참)\n* ㄷ. $A\\heartsuit B=U$이려면 $A=B$이어야 하므로 순서쌍 $(A, B)$의 개수는 $2^5=32$개이다. (거짓) 따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 연산법칙 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새롭게 정의된 대칭차집합의 여집합 연산의 성질과 순서쌍 개수까지 모두 판별해야 하므로 4단계이다.",
    "primaryMethod": "$A\\heartsuit B=(A\\triangle B)^c$가 대칭차집합의 여집합(양쪽에 모두 속하거나 모두 속하지 않는 원소의 집합)임을 파악해 ㄱ, ㄴ, ㄷ을 판정한다.",
    "decisiveStep": "$A\\heartsuit B=U$가 되려면 $A\\triangle B=\\varnothing$ 즉 $A=B$여야 하므로 순서쌍 $(A, B)$가 $2^5=32$개뿐임을 밝혀 ㄷ을 반박하는 단계이다.",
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
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭차집합",
            "quote": "A\\heartsuit B"
          },
          {
            "term": "여집합",
            "quote": "B^c"
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "(A\\cap B)\\cup(A^c\\cap B^c)"
          }
        ],
        "method": [
          {
            "term": "드모르간법칙",
            "quote": "\\{(A-B)\\cup(B-A)\\}^c",
            "evidenceType": "IMPLIED",
            "justification": "드모르간 법칙으로 연산을 대칭차집합의 여집합으로 해석해 각 보기를 판정한다."
          }
        ],
        "condition": [
          {
            "term": "거듭제곱",
            "quote": "$2^5=32$개"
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
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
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
    "content": "두 조건 $p, q$에 대하여 $p$가 $q$이기 위한 충분조건이지만 필요조건은 아닌 것만을 〈보기〉에서 모두 고른 것은? (단, $a, b, c$는 실수이고, $A\\ne\\varnothing, B\\ne\\varnothing$) ㄱ. $p: a>b>c$, $q: (a-b)(b-c)(c-a)<0$ ㄴ. $p: (a-b)^2=0$, $q: |a+b|=|a-b|$ ㄷ. $p: (A\\cup B)-B=\\varnothing$, $q: A\\cap B\\ne\\varnothing$",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "* ㄱ. $a>b>c$이면 $(a-b)>0, (b-c)>0, (c-a)<0$이므로 곱이 음수이다. ($p\\to q$ 참) 그러나 $(a, b, c)=(2, 1, 3)$이면 $q$는 참이지만 $p$는 거짓이다. (충분조건이지만 필요조건 아님)\n* ㄴ. $a=b=1$이면 $p$는 참이지만 $|2|\\ne |0|$이므로 $q$는 거짓이다.\n* ㄷ. $(A\\cup B)-B=A-B=\\varnothing \\iff A\\subset B$이므로 $A\\ne\\varnothing$에서 $A\\cap B=A\\ne\\varnothing$이다. ($p\\to q$ 참) 그러나 $A=\\{1, 2\\}, B=\\{2, 3\\}$이면 $q$는 참이지만 $p$는 거짓이다. (충분조건이지만 필요조건 아님) 따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요조건·충분조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식·절댓값·집합 세 조건의 양방향 함의를 모두 판정하고 반례를 찾아야 하므로 3단계이다.",
    "primaryMethod": "실수 대소·절댓값·집합 포함 조건에서 $p\\to q$의 증명과 $q\\to p$의 반례 존재 여부를 각각 확인한다.",
    "decisiveStep": "ㄱ과 ㄷ은 $p\\to q$가 참이지만 반례가 존재해 충분조건이고, ㄴ은 $a=b=1$에서 $p$ 참·$q$ 거짓이므로 아님을 구별하는 단계이다.",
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
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "충분조건",
            "quote": "충분조건이지만"
          },
          {
            "term": "필요조건",
            "quote": "필요조건 아님"
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "A\\subset B$이므로"
          }
        ],
        "method": [
          {
            "term": "반례",
            "quote": "$(a, b, c)=(2, 1, 3)$이면",
            "evidenceType": "IMPLIED",
            "justification": "세 보기의 양방향 함의를 점검하고 역방향 반례를 들어 판정한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "(c-a)<0"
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
    "points": 4.6,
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
    "content": "함수 $f$는 $0\\le x\\le 5$에서 정의되며, 정수 입력값에 대한 대응이 $f(0)=1, f(1)=4, f(2)=5, f(3)=2, f(4)=0, f(5)=3$이다. $f^1=f$, $f^{n+1}=f\\circ f^n$일 때, $f^{100}(1)+f^{100}(2)$의 값은?",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "①",
    "solution": "주어진 대응에서\n\n\n* $1\\to 4\\to 0\\to 1$이므로 $f^3(1)=1$ (주기 $3$)\n* $2\\to 5\\to 3\\to 2$이므로 $f^3(2)=2$ (주기 $3$) $100=3\\times 33+1$이므로 $f^{100}(1)=f(1)=4$, $f^{100}(2)=f(2)=5$이다. 따라서 $f^{100}(1)+f^{100}(2)=4+5=9$이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 시작점의 반복합성 주기가 모두 $3$임을 파악해 나머지로 계산하는 2단계 문항이다.",
    "primaryMethod": "그래프의 정수 점 대응에서 주기 $3$의 두 순환 $1\\to 4\\to 0\\to 1$과 $2\\to 5\\to 3\\to 2$를 찾아 $f^{100}(1)+f^{100}(2)$를 계산한다.",
    "decisiveStep": "$100=3\\times 33+1$이므로 $f^{100}(1)=f(1)=4$, $f^{100}(2)=f(2)=5$로 바로 구하는 단계이다.",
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
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "반복합성",
            "quote": "$f^{n+1}=f\\circ f^n$"
          }
        ],
        "goal": [
          {
            "term": "주기함수",
            "quote": "주기 $3$"
          }
        ],
        "method": [
          {
            "term": "나머지",
            "quote": "$100=3\\times 33+1$",
            "evidenceType": "IMPLIED",
            "justification": "반복합성의 순환 주기 $3$을 이용해 지수 $100$을 나머지로 줄인다."
          }
        ],
        "condition": [
          {
            "term": "주기",
            "quote": "f^3(1)=1"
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
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "역함수 구하기"
    ],
    "content": "함수 $f(x)=\\begin{cases}\\dfrac{3}{2}x+5 & (x<-2)\\\\ \\dfrac{1}{2}x+3 & (x\\ge -2)\\end{cases}$의 역함수를 $g(x)$라 할 때, 방정식 $(f(x))^2=f(x)g(x)$의 모든 실근의 합은?",
    "choices": [
      "$-\\dfrac{22}{3}$",
      "$-\\dfrac{16}{3}$",
      "$-\\dfrac{10}{3}$",
      "$\\dfrac{8}{3}$",
      "$6$"
    ],
    "answer": "①",
    "solution": "주어진 방정식은 $f(x)(f(x)-g(x))=0$이므로 $f(x)=0$ 또는 $f(x)=g(x)$이다. 역함수 $g(x)$를 구하면 경계점 $(-2, 2)$에서 $$g(x)=\\begin{cases}\\dfrac{2}{3}x-\\dfrac{10}{3} & (x<2)\\\\ 2x-6 & (x\\ge 2)\\end{cases}$$\n\n\n1. $f(x)=0$: $x<-2$에서 $\\dfrac{3}{2}x+5=0 \\implies x=-\\dfrac{10}{3}$ (유효). $x\\ge -2$에서는 해가 없다.\n2. $f(x)=g(x)$:\n* $x<-2$: $\\dfrac{3}{2}x+5=\\dfrac{2}{3}x-\\dfrac{10}{3} \\implies \\dfrac{5}{6}x=-\\dfrac{25}{3} \\implies x=-10$ (유효).\n* $-2\\le x<2$: $\\dfrac{1}{2}x+3=\\dfrac{2}{3}x-\\dfrac{10}{3} \\implies x=38$ (범위 밖이므로 제외).\n* $x\\ge 2$: $\\dfrac{1}{2}x+3=2x-6 \\implies \\dfrac{3}{2}x=9 \\implies x=6$ (유효). 따라서 모든 실근의 합은 $-10-\\dfrac{10}{3}+6=-\\dfrac{22}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각함수의 역함수를 구한 뒤 $3$개의 겹치는 정의역 구간마다 방정식을 풀어 유효 근을 가려내야 하므로 4단계이다.",
    "primaryMethod": "방정식 $f(x)\\{f(x)-g(x)\\}=0$에서 $f(x)=0$과 $f(x)=g(x)$를 조각별로 풀고 정의역 범위 조건에 맞는 근만 골라 합산한다.",
    "decisiveStep": "$-2\\le x<2$에서 나온 $x=38$이 구간 밖이라 버려지고 $x=-10, -\\dfrac{10}{3}, 6$만 유효한 근임을 판정하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "역함수",
      "l4": "역함수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INVERSE_VALUE",
      "templateKey": "TPL_INVERSE_FUNCTION_FORM",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "역함수",
            "quote": "역함수 $g(x)$를 구하면"
          },
          {
            "term": "조각함수",
            "quote": "경계점 $(-2, 2)$에서"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "quote": "$f(x)\\{f(x)-g(x)\\}=0$"
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "범위 밖이므로 제외",
            "evidenceType": "IMPLIED",
            "justification": "방정식을 인수분해한 뒤 조각함수의 구간별로 해를 구해 범위 조건을 검사한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "범위 밖이므로 제외"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM",
    "rpmPrimaryRecordId": "H1-RPM-104"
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
    "courseKey": null,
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
    "content": "[서답형 1] 정수 $x, y$에 대하여 $A=\\{(x, y)\\mid x^2+y^2=10\\}$이라 하고, 자연수 $x$에 대하여 $B=\\{x\\mid 1\\le x<k+1\\}$이라 하자. $n(A)=n(B)$를 만족시키는 자연수 $k$의 값을 구하시오.",
    "choices": [],
    "answer": "$8$",
    "solution": "정수 $x, y$에 대하여 $x^2+y^2=10$이 되려면 $\\{x^2, y^2\\}=\\{1, 9\\}$이어야 한다. 따라서 $(x, y)$는 $(\\pm 1, \\pm 3)$, $(\\pm 3, \\pm 1)$의 $4+4=8$개이므로 $n(A)=8$이다. 한편 $B=\\{1, 2, \\ldots, k\\}$이므로 $n(B)=k$이다. $n(A)=n(B)$에서 $k=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합과 원소 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부정방정식의 정수 격자점 개수를 부호·순서까지 빠짐없이 세어 자연수 구간 크기와 비교하는 2단계 문항이다.",
    "primaryMethod": "방정식 $x^2+y^2=10$을 만족시키는 정수 쌍 $(\\pm 1, \\pm 3), (\\pm 3, \\pm 1)$의 개수를 세어 $n(B)=k$와 같게 놓는다.",
    "decisiveStep": "두 제곱수의 합이 $10$이 되는 경우가 $1+9$뿐이므로 부호와 순서를 고려해 $8$개가 됨을 세는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합과 원소",
      "l4": "유한집합 원소 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_CARDINALITY",
      "templateKey": "TPL_SET_CARDINALITY_DIRECT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "정수",
            "quote": "정수 $x, y$에 대하여"
          },
          {
            "term": "자연수",
            "quote": "자연수 $x$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "집합",
            "quote": "$n(A)=8$이다."
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "$4+4=8$개이므로",
            "evidenceType": "IMPLIED",
            "justification": "제곱의 합이 10인 정수 순서쌍을 부호·순서별로 분류해 원소 개수를 센다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "$(\\pm 1, \\pm 3)$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨.",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_SET_CARDINALITY_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-081"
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
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "정의역·공역·치역"
    ],
    "content": "[서답형 2] 실수 전체의 집합에서 정의된 함수 $g(x)=\\begin{cases}(a-3)x^2 & (x<0)\\\\ (a^2-9a+14)x & (x\\ge 0)\\end{cases}$가 있다. 모든 실수 $x$에 대하여 $(g\\circ f)(x)=x$를 만족시키는 함수 $f$가 존재하도록 하는 모든 자연수 $a$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "$16$",
    "solution": "모든 실수 $x$에 대하여 $g(f(x))=x$인 함수 $f$가 존재하려면 함수 $g$의 치역이 실수 전체의 집합이어야 한다. $a^2-9a+14=(a-2)(a-7)$이고, $x<0$의 치역과 $x\\ge 0$의 치역이 합쳐져 실수 전체가 되려면 두 계수 $a-3$과 $(a-2)(a-7)$이 $0$이 아니면서 서로 부호가 반대여야 한다. 이 조건이면 두 구간의 치역이 겹치지 않고 합쳐서 실수 전체가 되므로 $g$는 일대일대응이며 $f=g^{-1}$로 두면 된다.\n\n\n* $a-3<0$ ($a<3$)이고 $(a-2)(a-7)>0$: $a<2$이므로 자연수는 $a=1$이다.\n* $a-3>0$ ($a>3$)이고 $(a-2)(a-7)<0$: $3<a<7$이므로 자연수는 $a=4, 5, 6$이다. 따라서 구하는 모든 자연수 $a$의 값의 합은 $1+4+5+6=16$이다.",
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
    "difficultyReason": "합성 항등식의 존재 조건을 전사성으로 번역하고 조각별 계수의 부호 조합과 경계 $0$ 제외를 판별해야 하므로 4단계이다.",
    "primaryMethod": "$(g\\circ f)(x)=x$인 함수 $f$가 존재할 조건이 $g$의 치역이 실수 전체(전사)임과 동치임을 이용해 두 계수 $(a-3)$과 $(a^2-9a+14)$의 부호가 반대인 자연수 $a$를 구한다.",
    "decisiveStep": "두 조각의 치역이 서로 반대 방향 반직선으로 갈라져 실수 전체를 덮도록 $(a-3)(a-2)(a-7)<0$을 푸는 단계이다.",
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
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "치역",
            "quote": "함수 $g$의 치역이 실수 전체"
          },
          {
            "term": "조각함수",
            "quote": "$x<0$의 치역"
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "quote": "$(a-2)(a-7)>0$"
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "서로 부호가 반대여야 한다.",
            "evidenceType": "IMPLIED",
            "justification": "전사 조건으로부터 두 계수의 부호가 반대인 경우를 나누어 자연수 해를 구한다."
          }
        ],
        "condition": [
          {
            "term": "경계조건",
            "quote": "$0$이 아니면서"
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": null,
    "category": "집합의 연산 > 여집합과 차집합",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "여집합과 차집합",
      "차집합"
    ],
    "content": "[서답형 3] 전체집합 $U=\\{1, 2, 3, 5, 7, 11, 13\\}$의 두 부분집합 $A=\\{1, 3, 7\\}$, $B=\\{1, 2, 11\\}$에 대하여 $(A-B)\\cup X=X\\cup (B-A)$를 만족시키는 $U$의 부분집합 $X$의 개수를 구하시오.",
    "choices": [],
    "answer": "$8$",
    "solution": "$A-B=\\{3, 7\\}$, $B-A=\\{2, 11\\}$이다. 등식 $\\{3, 7\\}\\cup X=X\\cup\\{2, 11\\}$에서\n\n\n* $3, 7$은 좌변에 속하므로 우변의 $X$에 반드시 포함되어야 한다.\n* $2, 11$은 우변에 속하므로 좌변의 $X$에 반드시 포함되어야 한다. 따라서 $\\{2, 3, 7, 11\\}\\subset X$이므로 남은 원소 $1, 5, 13$의 포함 여부만 선택하면 된다. 그러므로 부분집합 $X$의 개수는 $2^3=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여집합과 차집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 차집합이 결합된 집합 등식에서 필수 포함 원소 집합을 찾아 부분집합 개수를 세는 2단계 문항이다.",
    "primaryMethod": "등식 $(A-B)\\cup X=X\\cup (B-A)$에서 $A-B=\\{3, 7\\}$과 $B-A=\\{2, 11\\}$이 모두 $X$의 부분집합이어야 함을 도출해 개수를 센다.",
    "decisiveStep": "$A-B$와 $B-A$의 원소 $4$개가 모두 $X$에 반드시 포함되어야 함을 파악해 $2^{7-4}=8$을 계산하는 단계이다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 연산",
      "l3": "여집합과 차집합",
      "l4": "차집합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_OPERATION",
      "templateKey": "TPL_DIRECT_MIXED_OPERATION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "부분집합",
            "quote": "부분집합 $X$의 개수"
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "$\\{2, 3, 7, 11\\}\\subset X$"
          }
        ],
        "method": [
          {
            "term": "포함관계",
            "quote": "반드시 포함되어야 한다.",
            "evidenceType": "IMPLIED",
            "justification": "등식 양변의 차집합 원소를 모두 $X$에 포함시킨 뒤 남은 원소로 부분집합 수를 센다."
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "quote": "남은 원소 $1, 5, 13$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨.",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-089"
  },
  {
    "id": 21,
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_RECIPROCAL_MINIMUM",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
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
      "절대부등식 증명"
    ],
    "content": "[서답형 4] 두 양수 $a, b$에 대하여 $\\left(2a+\\dfrac{9}{b}\\right)\\left(\\dfrac{2}{a}+9b\\right)$는 $ab=m$에서 최솟값 $n$을 갖는다. $m+n$의 값을 구하시오.",
    "choices": [],
    "answer": "$122$",
    "solution": "$t=ab>0$이라 두고 식을 전개하면 $$\\left(2a+\\frac{9}{b}\\right)\\left(\\frac{2}{a}+9b\\right)=4+18ab+\\frac{18}{ab}+81=85+18\\left(t+\\frac{1}{t}\\right).$$ 산술평균과 기하평균의 관계에 의하여 $t+\\dfrac{1}{t}\\ge 2\\sqrt{t\\cdot\\dfrac{1}{t}}=2$이고 등호는 $t=1$, 즉 $ab=1$일 때 성립한다. 따라서 $m=1$, $n=85+18\\cdot 2=121$이므로 $m+n=1+121=122$이다.",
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
    "difficultyReason": "두 괄호의 곱을 전개해 치환 $t=ab$로 정리하고 산술·기하평균과 등호 조건을 함께 구하는 2단계 문항이다.",
    "primaryMethod": "곱을 전개해 $t=ab>0$에 대한 식 $85+18\\left(t+\\dfrac{1}{t}\\right)$을 얻은 뒤 산술·기하평균의 관계로 최솟값과 등호 조건을 구한다.",
    "decisiveStep": "$t+\\dfrac{1}{t}\\ge 2$의 등호가 $t=ab=1$일 때 성립함을 확인해 $m=1, n=121$을 구하는 단계이다.",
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
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q21",
      "format": "서답형",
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
            "quote": "$t=ab>0$이라 두고"
          }
        ],
        "method": [
          {
            "term": "산술평균",
            "quote": "등호는 $t=1$",
            "evidenceType": "NAMED",
            "justification": "전개 후 $t=ab$로 치환하여 산술·기하평균의 관계와 등호 조건을 구한다."
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "$n=85+18\\cdot 2=121$"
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "그래프 대칭"
    ],
    "content": "[서답형 5] 집합 $\\{x\\mid x\\ge 2\\}$에서 정의된 함수 $f(x)=x^2-4x+k$에 대하여 $y=f(x)$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위를 구하시오.",
    "choices": [],
    "answer": "$6\\le k<\\dfrac{25}{4}$",
    "solution": "$f(x)=(x-2)^2+k-4$는 $x\\ge2$에서 증가함수이다.\n두 그래프의 교점을 $(u,v)$라 하면 $f(u)=v$, $f(v)=u$이다.\n$u<v$라고 가정하면 증가성에 의해 $f(u)<f(v)$이다.\n즉 $v<u$가 되어 가정과 모순이다.\n$u>v$일 때도 같은 방법으로 모순이므로 $u=v$이다.\n따라서 교점은 모두 직선 $y=x$ 위에 있다.\n 따라서 방정식 $x^2-4x+k=x$, 즉 $x^2-5x+k=0$이 $x\\ge 2$에서 서로 다른 두 실근을 가져야 한다.\n\n\n* 판별식: $D=25-4k>0 \\implies k<\\dfrac{25}{4}$.\n* 대칭축 $x=\\dfrac{5}{2}>2$이므로 작은 근이 $2$ 이상이면 된다: $\\frac{5-\\sqrt{25-4k}}{2}\\ge 2 \\iff \\sqrt{25-4k}\\le 1 \\iff 25-4k\\le 1 \\iff k\\ge 6.$ (참고로 $k=6$일 때 두 근은 $x=2, 3$으로 $2$ 이상의 서로 다른 두 실근이다.) 따라서 구하는 실수 $k$의 범위는 $6\\le k<\\dfrac{25}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증가성과 역함수 교점 성질, 제한된 구간 $x\\ge 2$에서의 근의 분리 조건을 모두 세워야 하므로 4단계이다.",
    "primaryMethod": "$x\\ge 2$에서 $f$가 증가함수이므로 역함수와의 교점이 $y=x$ 위에 있음을 확인하고, $x^2-5x+k=0$이 $2$ 이상의 서로 다른 두 실근을 가질 조건을 구한다.",
    "decisiveStep": "판별식 $25-4k>0$과 작은 근 $\\dfrac{5-\\sqrt{25-4k}}{2}\\ge 2$를 연립해 $6\\le k<\\dfrac{25}{4}$를 얻는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "역함수",
      "l4": "그래프 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INVERSE_GRAPH",
      "templateKey": "TPL_INVERSE_GRAPH_INTERSECTION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_2학기_중간_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "역함수",
            "quote": "역함수 $y=f^{-1}(x)$의 그래프"
          },
          {
            "term": "이차방정식",
            "quote": "$x^2-5x+k=0$"
          }
        ],
        "goal": [
          {
            "term": "대칭성",
            "quote": "직선 $y=x$ 위에 있다."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "quote": "D=25-4k>0",
            "evidenceType": "NAMED",
            "justification": "증가함수의 역함수 교점을 $y=x$와의 연립방정식으로 바꾸어 판별식과 근의 분리를 적용한다."
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "quote": "k\\ge 6"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_INTERSECTION",
    "rpmPrimaryRecordId": "H1-RPM-282"
  }
];
