/* 2022학년도 순천여고 고1 2학기 중간고사 유사시험지 */
window.examTitle = "22_순천여고_2학기_중간_고1_유사";
window.examDisplayTitle = "22_순천여고_2학기_중간_고1_유사";
window.examMeta = {
  "stem": "22_순천여고_2학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/2mid/22_순천여고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "subject": "고1",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100.0,
  "generatedAt": "2026-11-25"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.6,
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
    "content": "집합 $A=\\{\\varnothing, 0, 2, 3, \\{0, 2\\}\\}$일 때, 다음 중 옳지 않은 것은?",
    "choices": [
      "$\\varnothing\\in A$",
      "$\\varnothing\\subset A$",
      "$n(A)=6$",
      "$\\{2, 3\\}\\subset A$",
      "$\\{0, 2\\}\\in A$"
    ],
    "answer": "③",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $0$, $2$, $3$, $\\{0, 2\\}$의 $5$개이다.\n\n\n* $\\varnothing\\in A$ (참), $\\varnothing\\subset A$ (참)\n* $2, 3\\in A$이므로 $\\{2, 3\\}\\subset A$ (참)\n* $\\{0, 2\\}$는 $A$의 원소이므로 $\\{0, 2\\}\\in A$ (참)\n* $n(A)=5$이므로 $n(A)=6$은 옳지 않다.",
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
    "difficultyReason": "원소·부분집합 기호와 유한집합의 원소 개수 정의를 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "집합 $A=\\{\\varnothing, 0, 2, 3, \\{0, 2\\}\\}$의 원소 개수와 기호 $\\in, \\subset$의 참·거짓을 비교해 틀린 것을 찾는다.",
    "decisiveStep": "$A$의 원소가 $\\varnothing, 0, 2, 3, \\{0, 2\\}$의 $5$개이므로 $n(A)=6$이 거짓임을 확인하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "집합 $A$의 원소는"
          },
          {
            "term": "부분집합",
            "quote": "$\\varnothing\\subset A$"
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "$\\{2, 3\\}\\subset A$"
          }
        ],
        "method": [
          {
            "term": "판정",
            "quote": "$n(A)=5$이므로",
            "evidenceType": "IMPLIED",
            "justification": "원소 목록과 기호 $\\in, \\subset$을 대조하여 원소 개수 $n(A)=5$임을 확인한다."
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "quote": "$n(A)=6$은 옳지 않다."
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
    "points": 3.6,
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
    "content": "다음 〈보기〉의 그래프 중 실수 전체의 집합에서 실수 전체의 집합으로의 함수의 그래프인 것만을 있는 대로 고른 것은?<br>ㄱ. 직선 $y=2x-1$의 그래프<br>ㄴ. $y$축에 평행한 직선 $x=3$의 그래프<br>ㄷ. 원 $x^2+y^2=4$의 그래프<br>ㄹ. 포물선 $y=x^2-1$의 그래프<br>ㅁ. 꺾인 선 $y=|x|+1$의 그래프",
    "choices": [
      "ㄱ, ㄹ, ㅁ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㅁ",
      "ㄴ, ㄷ, ㅁ",
      "ㄷ, ㄹ, ㅁ"
    ],
    "answer": "①",
    "solution": "실수 전체의 집합에서 실수 전체의 집합으로의 함수가 되려면 모든 실수 $x$에 대하여 $y$값이 오직 하나씩 대응해야 한다.\n\n\n* ㄱ, ㄹ, ㅁ: 모든 실수 $x$에 대하여 $y$값이 하나씩만 정해지므로 함수이다.\n* ㄴ: $x=3$에 무수히 많은 $y$값이 대응하므로 함수가 아니다.\n* ㄷ: $x=0$에 $y=\\pm 2$가 대응하고 $|x|>2$에서는 정의되지 않으므로 함수가 아니다. 따라서 함수의 그래프인 것은 ㄱ, ㄹ, ㅁ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "식과 정확한 대응 조건이 발문에 완전히 명시되며 해설의 판정도 본문에 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식과 정확한 대응 조건이 발문에 완전히 명시되며 해설의 판정도 본문에 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수의 그래프 판별법(수직선 테스트)을 직접 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "모든 실수 $x$에 대하여 세로선 $x=k$가 그래프와 오직 한 점에서 만나는지 판정한다.",
    "decisiveStep": "수직선 ㄴ과 원 ㄷ은 한 $x$값에 여러 $y$값이 대응하므로 함수가 아님을 배제하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "함수",
            "quote": "함수의 그래프인 것은"
          }
        ],
        "goal": [
          {
            "term": "정의역",
            "quote": "모든 실수 $x$에 대하여"
          }
        ],
        "method": [
          {
            "term": "판정",
            "quote": "$y$값이 오직 하나씩 대응해야",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 $x$에 대해 유일한 $y$값이 대응하는지 확인한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "정의되지 않으므로"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_GRAPH",
    "rpmPrimaryRecordId": "H1-RPM-100"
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
    "content": "두 집합 $A=\\{x^2+2x, 4\\}$, $B=\\{x^2-3x, -1, 2\\}$에 대하여 $A\\cup B=B$가 성립할 때, 집합 $A$의 모든 원소의 합은?",
    "choices": [
      "$3$",
      "$8$",
      "$15$",
      "$24$",
      "$28$"
    ],
    "answer": "①",
    "solution": "$A\\cup B=B$이므로 $A\\subset B$이다. $4\\in A$이므로 $4\\in B$여야 하고, 따라서 $$x^2-3x=4 \\implies x^2-3x-4=(x-4)(x+1)=0 \\implies x=4\\text{ 또는 }x=-1.$$\n\n\n* $x=4$이면 $A=\\{24, 4\\}$, $B=\\{4, -1, 2\\}$이므로 $A\\not\\subset B$이다.\n* $x=-1$이면 $A=\\{-1, 4\\}$, $B=\\{4, -1, 2\\}$이므로 $A\\subset B$가 성립한다. 따라서 집합 $A$의 모든 원소의 합은 $-1+4=3$이다.",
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
    "difficultyReason": "합집합 조건을 포함관계로 바꾼 뒤 이차방정식 해를 대입해 검증해야 하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$A\\cup B=B$를 $A\\subset B$로 해석하여 $4\\in B$에서 $x^2-3x=4$의 근을 구한 뒤 포함관계를 검증한다.",
    "decisiveStep": "이차방정식 $x^2-3x-4=0$의 두 근 $x=4, -1$ 중 $A\\subset B$가 성립하는 $x=-1$만 골라내는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "두 집합 $A=\\{x^2+2x, 4\\}$"
          },
          {
            "term": "포함관계",
            "quote": "$A\\subset B$이다."
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "quote": "x^2-3x-4=(x-4)(x+1)=0"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "(x-4)(x+1)=0",
            "evidenceType": "IMPLIED",
            "justification": "$A\\subset B$ 조건으로 방정식을 세워 인수분해하고 두 근을 대입 검증한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "$A\\not\\subset B$이다."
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
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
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
    "content": "다음 빈칸 (가), (나)에 알맞은 수를 각각 $a, b$라 할 때, $a-b$의 값은? 어느 학급 $60$명의 학생을 대상으로 $A, B$ 두 영화를 관람한 학생 수를 조사하였더니 $A$ 영화를 관람한 학생은 $36$명, $B$ 영화를 관람한 학생은 $28$명, $A, B$ 영화 중 어느 것도 관람하지 않은 학생은 $10$명일 때, $A, B$ 두 영화 중 적어도 하나를 관람한 학생은 (가)명이고, $A, B$ 두 영화를 모두 관람한 학생은 (나)명이다.",
    "choices": [
      "$14$",
      "$26$",
      "$36$",
      "$50$",
      "$64$"
    ],
    "answer": "③",
    "solution": "전체 학생 집합을 $U$, $A, B$ 영화를 관람한 학생 집합을 각각 $A, B$라 하면\n\n\n* 적어도 하나를 관람한 학생 수는 $a=n(A\\cup B)=n(U)-n((A\\cup B)^c)=60-10=50$이다.\n* 모두 관람한 학생 수는 $b=n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=36+28-50=14$이다. 따라서 $a-b=50-14=36$이다.",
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
    "difficultyReason": "합집합과 교집합의 원소 개수 공식을 순서대로 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "전체에서 여집합을 빼 합집합 원소 수 $a=50$을 구하고 포함배제 원리로 교집합 원소 수 $b=14$를 계산한다.",
    "decisiveStep": "$a=60-10=50$과 $b=36+28-50=14$를 차례로 구하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "전체 학생 집합을 $U$"
          }
        ],
        "goal": [
          {
            "term": "포함배제의원리",
            "quote": "n(A)+n(B)-n(A\\cup B)"
          }
        ],
        "method": [
          {
            "term": "포함배제의원리",
            "quote": "60-10=50",
            "evidenceType": "IMPLIED",
            "justification": "여집합을 빼 합집합 크기를 구한 뒤 포함배제의 원리로 교집합 크기를 구한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "$a-b=50-14=36$"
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
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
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
    "content": "함수 $f(x)=3x+a$의 역함수 $f^{-1}$에 대하여 $f^{-1}(5)=2$일 때, 상수 $a$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$f^{-1}(5)=2$이므로 역함수의 정의에 의하여 $f(2)=5$이다. $$3\\cdot 2+a=5 \\implies 6+a=5 \\implies a=-1.$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수의 함숫값 정의를 그대로 적용하는 1단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "역함수 성질 $f^{-1}(5)=2 \\iff f(2)=5$를 이용해 $6+a=5$에서 $a$를 구한다.",
    "decisiveStep": "$f^{-1}(5)=2$를 $f(2)=5$로 바꾸어 대입하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "역함수",
            "quote": "역함수의 정의에 의하여"
          }
        ],
        "goal": [
          {
            "term": "일차함수",
            "quote": "함수 $f(x)=3x+a$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "3\\cdot 2+a=5",
            "evidenceType": "IMPLIED",
            "justification": "역함수 조건을 원래 함수 $f(2)=5$로 바꾸어 대입한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "a=-1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_AFFINE_INPUT",
    "rpmPrimaryRecordId": "H1-RPM-104"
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
    "content": "전체집합 $U={x\\mid x\\le 7\\text{인 자연수}}$에서 두 조건 $p, q$를 각각 $p: 2<x\\le 5$, $q: x^2-4x+3\\ne 0$이라 할 때, 조건 '$p$ 또는 $\\sim q$'의 진리집합의 모든 원소의 합은?",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "③",
    "solution": "$U=\\{1, 2, 3, 4, 5, 6, 7\\}$이다. 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하면 $P=\\{3, 4, 5\\}$이고, $\\sim q: (x-1)(x-3)=0$이므로 $Q^c=\\{1, 3\\}$이다. 조건 '$p$ 또는 $\\sim q$'의 진리집합은 $P\\cup Q^c=\\{1, 3, 4, 5\\}$이므로 모든 원소의 합은 $1+3+4+5=13$이다.",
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
    "difficultyReason": "부등식과 부정($\\ne 0$의 부정)의 진리집합을 각각 구한 뒤 합집합 원소의 합을 내는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "부정 조건 $\\sim q: x^2-4x+3=0$의 진리집합 $Q^c=\\{1, 3\\}$을 구하고 $P=\\{3, 4, 5\\}$와의 합집합을 계산한다.",
    "decisiveStep": "$q$가 $\\ne 0$ 조건이므로 부정 $\\sim q$는 $=0$ 조건이 되어 $Q^c=\\{1, 3\\}$임을 구하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "진리집합",
            "quote": "진리집합을 각각 $P, Q$"
          },
          {
            "term": "자연수",
            "quote": "자연수"
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "quote": "(x-1)(x-3)=0"
          }
        ],
        "method": [
          {
            "term": "집합",
            "quote": "$P\\cup Q^c=\\{1, 3, 4, 5\\}$",
            "evidenceType": "IMPLIED",
            "justification": "$p$와 $\\sim q$의 진리집합을 각각 구해 합집합을 만든다."
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "quote": "1+3+4+5=13"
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
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "합성함수 계산"
    ],
    "content": "서로 다른 다섯 원소 $a,b,c,d,e$로 이루어진 집합에서 자기 자신으로의 일대일대응 $f,g$가 있다.<br>$f(a)=b, f(b)=c, f(c)=d, f(d)=e, f(e)=a$이고<br>$g(a)=b, g(b)=a, g(c)=d, g(d)=e, g(e)=c$이다. $(g\\circ(f\\circ g)^{-1}\\circ g)(e)$의 값은?",
    "choices": [
      "$b$",
      "$a$",
      "$c$",
      "$d$",
      "$e$"
    ],
    "answer": "①",
    "solution": "합성함수의 역함수의 성질에 의하여 $(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$이므로 $$g\\circ (f\\circ g)^{-1}\\circ g=g\\circ g^{-1}\\circ f^{-1}\\circ g=f^{-1}\\circ g.$$ 주어진 대응에서 $g(e)=c$이고, $f(b)=c$이므로 $f^{-1}(c)=b$이다. 따라서 $(g\\circ (f\\circ g)^{-1}\\circ g)(e)=f^{-1}(g(e))=f^{-1}(c)=b$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "식과 정확한 대응 조건이 발문에 완전히 명시되며 해설의 판정도 본문에 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식과 정확한 대응 조건이 발문에 완전히 명시되며 해설의 판정도 본문에 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수의 역함수 순서 반전과 항등함수 소거를 적용한 뒤 그래프 대응값을 역으로 읽어야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "$(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$로 합성식을 $f^{-1}\\circ g$로 줄인 뒤 그래프의 대응표에서 $f^{-1}(g(e))$를 찾는다.",
    "decisiveStep": "$g\\circ g^{-1}\\circ f^{-1}\\circ g = f^{-1}\\circ g$로 간략화하고 $g(e)=c, f(b)=c$를 연결하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합성함수",
            "quote": "합성함수의 역함수"
          },
          {
            "term": "역함수",
            "quote": "$(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$"
          }
        ],
        "goal": [
          {
            "term": "항등함수",
            "quote": "g\\circ g^{-1}\\circ f^{-1}\\circ g=f^{-1}\\circ g"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "quote": "역함수의 성질에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "합성함수의 역함수를 전개해 소거한 뒤 역함숫값을 읽는다."
          }
        ],
        "condition": [
          {
            "term": "순서",
            "quote": "g(e)=c"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_INVERSE_COMPOSITION",
    "templateKey": "TPL_INVERSE_COMPOSITION_VALUE"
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
    "content": "전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7, 8\\}$의 두 부분집합 $A=\\{1, 3\\}$, $B=\\{6, 8\\}$에 대하여 $X\\cap A=A$, $X-B=X$를 만족시키는 $U$의 모든 부분집합 $X$의 개수는?",
    "choices": [
      "$8$",
      "$16$",
      "$32$",
      "$64$",
      "$256$"
    ],
    "answer": "②",
    "solution": "$X\\cap A=A$에서 $A\\subset X$이므로 $1, 3\\in X$이다. 또 $X-B=X$에서 $X\\cap B=\\varnothing$이므로 $6, 8\\notin X$이다. 따라서 남은 원소 $2, 4, 5, 7$의 포함 여부만 선택하면 되므로 부분집합 $X$의 개수는 $2^4=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 연산법칙 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집합 연산 등식을 포함·서로소 조건으로 해석해 부분집합 개수를 계산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$X\\cap A=A$를 $A\\subset X$로, $X-B=X$를 $X\\cap B=\\varnothing$으로 바꾸어 자유 원소 $4$개의 부분집합 수를 센다.",
    "decisiveStep": "$1, 3$은 반드시 포함하고 $6, 8$은 제외하여 남은 $2, 4, 5, 7$로 만드는 부분집합 개수가 $2^4=16$임을 구하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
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
            "quote": "$A\\subset X$이므로"
          }
        ],
        "method": [
          {
            "term": "포함관계",
            "quote": "남은 원소 $2, 4, 5, 7$",
            "evidenceType": "IMPLIED",
            "justification": "필수 원소 포함과 서로소 원소 제외 조건으로 자유 원소 수를 세어 거듭제곱을 구한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "$6, 8\\notin X$이다."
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
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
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
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 함수 $f: X\\to X$의 그래프가 그림과 같고 $(1, 3), (2, 2), (3, 5), (4, 1), (5, 4)$의 다섯 점으로 이루어져 있다. $f$의 역함수를 $g$라 하고 $g^1=g$, $g^{n+1}=g^n\\circ g$일 때, $g^{2022}(4)$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "주어진 그래프에서 $f(1)=3$, $f(2)=2$, $f(3)=5$, $f(4)=1$, $f(5)=4$이므로 역함수 $g$의 대응값은 $$g(4)=5,\\quad g^2(4)=g(5)=3,\\quad g^3(4)=g(3)=1,\\quad g^4(4)=g(1)=4.$$ 따라서 $g^n(4)$는 $5, 3, 1, 4$가 주기 $4$로 반복된다. $2022=4\\times 505+2$이므로 $g^{2022}(4)=g^2(4)=3$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_순천여고_2학기_중간_고1_유사/q9-problem.plan.json"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 계산은 기존 풀이에 정확히 명시된다. 문제의 다섯 점 그래프 외 별도 해설 그림은 필요하지 않다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대응 관계를 역으로 뒤집어 주기 $4$의 순환을 찾고 큰 지수를 나머지로 줄여야 하므로 2단계이다.",
    "level": "중",
    "primaryMethod": "그래프에서 $f$의 대응을 읽은 뒤 역함수 $g$의 순환 $4\\to 5\\to 3\\to 1\\to 4$의 주기 $4$를 이용해 $g^{2022}(4)$를 구한다.",
    "decisiveStep": "주기 $4$를 발견하고 $2022=4\\times 505+2$에서 $g^{2022}(4)=g^2(4)=3$으로 줄이는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "역함수",
            "quote": "역함수 $g$의 대응값"
          },
          {
            "term": "반복합성",
            "quote": "$g^{n+1}=g^n\\circ g$"
          }
        ],
        "goal": [
          {
            "term": "주기함수",
            "quote": "주기 $4$로 반복된다."
          }
        ],
        "method": [
          {
            "term": "나머지",
            "quote": "2022=4\\times 505+2",
            "evidenceType": "IMPLIED",
            "justification": "역함수의 순환 주기를 구한 뒤 지수를 주기로 나눈 나머지로 값을 찾는다."
          }
        ],
        "condition": [
          {
            "term": "주기",
            "quote": "주기 $4$로"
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
    "image": "assets/images/22_순천여고_2학기_중간_고1_유사/q9-problem.svg",
    "imageAlt": "좌표평면에 다섯 점 (1,3), (2,2), (3,5), (4,1), (5,4)만 표시되어 있다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_순천여고_2학기_중간_고1_유사/q9-problem.plan.json"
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
    "content": "두 실수 $a, b$에 대하여 조건 $p$가 조건 $q$이기 위한 충분조건이지만 필요조건이 아닌 것은?",
    "choices": [
      "$p: a^2+b^2=0$, $q: a=b=0$",
      "$p: a^2-b^2=0$, $q: a^3-b^3=0$",
      "$p: ab>1$, $q: a>1$이고 $b>1$",
      "$p: ab<0$, $q: a<0$ 또는 $b<0$",
      "$p: |a|+|b|\\ge|a+b|$, $q: ab\\le 0$"
    ],
    "answer": "④",
    "solution": "* $p: ab<0$, $q: a<0$ 또는 $b<0$에서 $ab<0$이면 $a, b$의 부호가 다르므로 적어도 하나는 음수이다. ($p\\to q$ 참) 그러나 $a=-1, b=-1$이면 $q$는 참이지만 $ab=1>0$이므로 $p$는 거짓이다. 따라서 충분조건이지만 필요조건이 아니다.\n* $a^2+b^2=0 \\iff a=b=0$은 필요충분조건이다.\n* $a^2-b^2=0$과 $a^3-b^3=0$에서는 $a=1, b=-1$일 때 $p$만 참이므로 충분조건이 아니다.\n* $ab>1$과 $a>1, b>1$에서는 $a=-2, b=-2$일 때 $p$만 참이므로 필요조건이다.\n* $|a|+|b|\\ge |a+b|$는 모든 실수에서 참이므로 $q\\to p$만 성립하는 필요조건이다.",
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
    "difficultyReason": "동치·필요조건·무관한 조건을 반례를 들어 모두 구별해야 하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "각 선택지에서 $p\\to q$의 참 여부와 $q\\to p$의 반례 존재 여부를 모두 판정해 일방향 충분조건만 되는 보기를 찾는다.",
    "decisiveStep": "$ab<0$이면 둘 중 하나는 음수이므로 $p\\to q$는 참이지만, $a=-1, b=-1$일 때 $q$는 참이고 $p$는 거짓임을 보이는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "충분조건",
            "quote": "충분조건이지만"
          },
          {
            "term": "필요조건",
            "quote": "필요조건이 아니다."
          }
        ],
        "goal": [
          {
            "term": "부호",
            "quote": "$a, b$의 부호가 다르므로"
          }
        ],
        "method": [
          {
            "term": "반례",
            "quote": "$a=-1, b=-1$이면",
            "evidenceType": "IMPLIED",
            "justification": "양방향 함의를 점검하고 역방향 반례가 존재하는 선지를 찾는다."
          }
        ],
        "condition": [
          {
            "term": "필요충분조건",
            "quote": "필요충분조건이다."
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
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
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 집합 $X$에서 $X$로의 일대일대응, 항등함수, 상수함수를 각각 $f, g, h$라 하자. 다음 조건을 만족시킬 때 $f^{-1}(4)+g(1)+h(1)$의 값은? (가) 모든 $x\\in X$에 대하여 $f(x)\\ne x$ (나) $f(2)+f(4)=g(4)$ (다) $h(3)+g(2)=5$ (라) $f(1)h(5)=12$",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$g$는 항등함수이므로 $g(1)=1, g(2)=2, g(4)=4$이다. (다)에서 $h(3)+2=5 \\implies h(3)=3$이고 $h$는 상수함수이므로 모든 $x\\in X$에 대하여 $h(x)=3$이다. (라)에서 $f(1)\\cdot 3=12 \\implies f(1)=4$이다. (나)에서 $f(2)+f(4)=4$이고 $f$는 일대일대응이므로 $\\{f(2), f(4)\\}=\\{1, 3\\}$이다. 남은 원소 $3, 5$의 함숫값은 $\\{2, 5\\}$에서 선택해야 하고 (가)에 의해 $f(5)\\ne 5$이므로 $f(5)=2, f(3)=5$이다. 따라서 $f^{-1}(4)=1$이므로 $f^{-1}(4)+g(1)+h(1)=1+1+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일대일대응·항등함수·상수함수 성질과 자기대응 금지 조건을 순서대로 연립 추론해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "항등함수 $g(x)=x$와 상수함수 $h(x)=c$를 먼저 확정한 뒤 $f(x)\\ne x$ 및 일대일대응 조건으로 $f$의 대응을 유일하게 결정한다.",
    "decisiveStep": "$h(x)=3$, $f(1)=4$, $\\{f(2), f(4)\\}=\\{1, 3\\}$을 구한 뒤 남은 $f(3), f(5)\\in\\{2, 5\\}$에서 $f(5)\\ne 5$로 $f(5)=2, f(3)=5$를 확정하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일대일대응",
            "quote": "일대일대응이므로"
          },
          {
            "term": "항등함수",
            "quote": "항등함수이므로"
          },
          {
            "term": "상수함수",
            "quote": "상수함수이므로"
          }
        ],
        "goal": [
          {
            "term": "역함수",
            "quote": "$f^{-1}(4)=1$"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "quote": "(다)에서 $h(3)+2=5 \\implies h(3)=3$",
            "evidenceType": "IMPLIED",
            "justification": "항등함수와 상수함수 값을 먼저 확정하고 남은 원소로 일대일대응 $f$를 결정한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "$f(5)\\ne 5$"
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
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "content": "실수 $x$에 대하여 $p: |x-3|<a$, $q: x^2-2x-15>0$이라 하자. $p$가 $\\sim q$이기 위한 필요조건이 되도록 하는 자연수 $a$의 최솟값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$q: (x+3)(x-5)>0$이므로 $\\sim q: -3\\le x\\le 5$이다. $p$의 진리집합은 $\\{x\\mid 3-a<x<3+a\\}$이고, $p$가 $\\sim q$이기 위한 필요조건이므로 $$[-3, 5]\\subset (3-a, 3+a).$$ 따라서 $3-a<-3$이고 $3+a>5$이므로 $a>6$이다. 그러므로 자연수 $a$의 최솟값은 $7$이다.",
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
    "difficultyReason": "필요조건의 포함 방향과 여집합 구간, 열린/닫힌 경계의 등호 배제를 함께 따져야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "$\\sim q$의 진리집합 $[-3, 5]$가 $p$의 진리집합 $(3-a, 3+a)$에 포함되도록 양 끝점 부등식을 세운다.",
    "decisiveStep": "닫힌 구간 $[-3, 5]$가 열린 구간 $(3-a, 3+a)$에 포함될 때 $3-a<-3$으로 엄격 부등식이 붙음을 판정하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "필요조건",
            "quote": "필요조건이므로"
          },
          {
            "term": "진리집합",
            "quote": "진리집합은"
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "[-3, 5]\\subset (3-a, 3+a)"
          }
        ],
        "method": [
          {
            "term": "경계조건",
            "quote": "$3-a<-3$이고 $3+a>5$",
            "evidenceType": "IMPLIED",
            "justification": "닫힌 구간이 열린 구간에 포함되는 경계 부등식을 세워 자연수 최솟값을 구한다."
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "quote": "$a>6$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_INTERVAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-097"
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
    "content": "다음은 명제 '자연수 $a, b, c$에 대하여 $a^2+b^2=c^2$이면 $a, b$ 중 적어도 하나는 짝수이다.'를 증명하는 과정이다. 식 안의 빈칸 (가), (나), (다)를 각각 $A, B, C$로 표시한다. $a, b$가 모두 홀수라고 가정하면 자연수 $m, n$에 대하여 $a=2m-1$, $b=2n-1$이다. $a^2+b^2=4(m^2-m+\\boxed{A})+\\boxed{B}$이므로 $a^2+b^2$은 짝수이고, $a^2+b^2=c^2$이므로 $c$는 짝수이다. $c$가 짝수이므로 $a^2+b^2=c^2$에서 $a^2+b^2$은 $\\boxed{C}$의 배수이다. 그러나 $a^2+b^2=4(m^2-m+\\boxed{A})+\\boxed{B}$에서 $a^2+b^2$은 $\\boxed{C}$의 배수가 아니므로 모순이다. 따라서 $a, b$ 중 적어도 하나는 짝수이다. 위의 빈칸 (가), (나), (다)에 알맞은 것을 차례대로 $F(n),u,v$라 할 때, $F(3)+u+v$의 값은?",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$a=2m-1$, $b=2n-1$을 대입하여 전개하면 $$a^2+b^2=(4m^2-4m+1)+(4n^2-4n+1)=4(m^2-m+n^2-n)+2.$$ 따라서 (가) $F(n)=n^2-n$, (나) $u=2$이다. 또한 $c$가 짝수이면 $c=2k$ ($k$는 자연수)로 놓을 수 있으므로 $c^2=4k^2$은 $4$의 배수이다. 따라서 (다) $v=4$이다. 그러므로 $F(3)+u+v=(3^2-3)+2+4=6+2+4=12$이다.",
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
    "difficultyReason": "주어진 귀류법 빈칸 앞뒤 식을 직접 전개·비교하여 세 빈칸을 채우는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "귀류법 증명의 빈칸을 채우기 위해 $(2m-1)^2+(2n-1)^2$을 $4$로 묶어 전개하고 $c$가 짝수일 때 $c^2$이 $4$의 배수임을 이용한다.",
    "decisiveStep": "$a^2+b^2=4(m^2-m+n^2-n)+2$에서 $4$의 배수가 아님을 보고 (다)가 $4$임을 결정하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "명제",
            "quote": "모순이다."
          },
          {
            "term": "배수",
            "quote": "$4$의 배수이다."
          }
        ],
        "goal": [
          {
            "term": "전개",
            "quote": "대입하여 전개하면"
          }
        ],
        "method": [
          {
            "term": "전개",
            "quote": "4(m^2-m+n^2-n)+2",
            "evidenceType": "IMPLIED",
            "justification": "두 홀수의 제곱합을 전개해 $4$로 나눈 나머지와 짝수 제곱의 $4$의 배수 성질을 비교한다."
          }
        ],
        "condition": [
          {
            "term": "대입",
            "quote": "c=2k"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": "TPL_DIVISIBILITY_PARITY_CONTRADICTION",
    "rpmPrimaryRecordId": "H1-RPM-098"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
      "항등함수·상수함수"
    ],
    "content": "공집합이 아닌 집합 $X$에서 $X$로의 함수 $f(x)=x^4-3x^2+3x$가 항등함수가 되도록 하는 집합 $X$의 개수는?",
    "choices": [
      "$3$",
      "$4$",
      "$7$",
      "$8$",
      "$15$"
    ],
    "answer": "③",
    "solution": "$f$가 항등함수가 되려면 $X$의 모든 원소 $x$에 대하여 $f(x)=x$이어야 한다. $$x^4-3x^2+3x=x \\implies x^4-3x^2+2x=x(x^3-3x+2)=x(x+2)(x-1)^2=0.$$ 따라서 $x=-2, 0, 1$이므로 집합 $X$는 $\\{-2, 0, 1\\}$의 공집합이 아닌 부분집합이다. 그러므로 구하는 집합 $X$의 개수는 $2^3-1=7$이다.",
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
    "difficultyReason": "항등함수 조건을 고차방정식으로 풀어 공집합이 아닌 부분집합 개수로 연결하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "항등함수 조건 $f(x)=x$를 사차방정식 $x^4-3x^2+2x=0$으로 풀어 실근 $-2, 0, 1$을 구한 뒤 공집합이 아닌 부분집합 개수를 센다.",
    "decisiveStep": "$x(x+2)(x-1)^2=0$의 서로 다른 세 실근으로 만들 수 있는 공집합 아닌 부분집합 수가 $2^3-1=7$임을 구하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등함수",
            "quote": "항등함수가 되려면"
          },
          {
            "term": "부분집합",
            "quote": "공집합이 아닌 부분집합"
          }
        ],
        "goal": [
          {
            "term": "고차방정식",
            "quote": "x(x+2)(x-1)^2=0"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "x(x+2)(x-1)^2=0",
            "evidenceType": "IMPLIED",
            "justification": "$f(x)=x$를 인수분해해 가능한 원소 집합의 비공집합 부분집합 개수를 구한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "공집합이 아닌"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_IDENTITY_DOMAIN_COUNT",
    "rpmPrimaryRecordId": "H1-RPM-107"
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
    "content": "전체집합 $U$의 공집합이 아닌 세 부분집합 $P, Q, R$가 각각 조건 $p, q, r$의 진리집합이다. $P-Q=\\varnothing$, $Q\\cup R^c=U$일 때, 반드시 참인 명제만을 〈보기〉에서 고른 것은? ㄱ. $p\\to q$ ㄴ. $r\\to p$ ㄷ. $r\\to \\sim p$ ㄹ. $\\sim q\\to \\sim r$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "* $P-Q=\\varnothing$이므로 $P\\subset Q$, 즉 $p\\to q$ (ㄱ 참)이다.\n* $Q\\cup R^c=U$의 양변에 여집합을 취하면 $Q^c\\cap R=\\varnothing$, 즉 $R\\subset Q$이다. 이는 $r\\to q$이므로 그 대우인 $\\sim q\\to \\sim r$ (ㄹ 참)도 참이다.\n* $P$와 $R$ 사이의 포함관계나 서로소 관계는 알 수 없으므로 ㄴ, ㄷ은 항상 참이라 할 수 없다. 따라서 반드시 참인 명제는 ㄱ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역·이·대우 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집합 연산식을 포함관계로 변환한 뒤 대우 명제의 참·거짓까지 판별하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "집합 조건 $P-Q=\\varnothing$과 $Q\\cup R^c=U$를 포함관계 $P\\subset Q$, $R\\subset Q$로 바꾸어 참인 명제와 대우를 찾는다.",
    "decisiveStep": "$Q\\cup R^c=U$의 양변에 여집합을 취해 $Q^c\\cap R=\\varnothing$, 즉 $R\\subset Q$와 그 대우 $\\sim q\\to \\sim r$을 얻는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "진리집합",
            "quote": "진리집합이다."
          },
          {
            "term": "대우",
            "quote": "대우인"
          }
        ],
        "goal": [
          {
            "term": "포함관계",
            "quote": "$P\\subset Q$"
          }
        ],
        "method": [
          {
            "term": "드모르간법칙",
            "quote": "양변에 여집합을 취하면",
            "evidenceType": "IMPLIED",
            "justification": "집합 조건을 포함관계로 변환해 명제와 그 대우의 참 여부를 판정한다."
          }
        ],
        "condition": [
          {
            "term": "역",
            "quote": "항상 참이라 할 수 없다."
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
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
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
    "content": "두 함수 $f, g$가 $f(x)=\\begin{cases}(x-2)^2+5 & (x\\ge 2)\\\\ x+3 & (x<2)\\end{cases}$, $(f\\circ g)(x)=x$를 만족시킬 때, $g(9)+g(1)$의 값은?",
    "choices": [
      "$-2$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$(f\\circ g)(x)=x$이므로 $g$는 $f$의 역함수이다. $x\\ge 2$일 때 $f(x)\\ge 5$, $x<2$일 때 $f(x)<5$이다.\n\n\n* $g(9)=\\alpha$라 하면 $f(\\alpha)=9\\ge 5$이므로 $(\\alpha-2)^2+5=9$ ($\\alpha\\ge 2$)에서 $\\alpha=4$이다.\n* $g(1)=\\beta$라 하면 $f(\\beta)=1<5$이므로 $\\beta+3=1$ ($\\beta<2$)에서 $\\beta=-2$이다. 따라서 $g(9)+g(1)=4+(-2)=2$이다.",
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
    "difficultyReason": "조각함수의 치역을 구간별로 나눈 뒤 역함숫값 방정식의 근 중 정의역 조건에 맞는 것만 선택해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "$(f\\circ g)(x)=x$에서 $g=f^{-1}$임을 파악하고 $f(x)=9$와 $f(x)=1$을 각각 치역 범위와 대조하여 역함숫값을 구한다.",
    "decisiveStep": "$x\\ge 2$ 구간의 치역이 $[5, \\infty)$이고 $x<2$ 구간의 치역이 $(-\\infty, 5)$임을 구분해 $9$와 $1$을 각각 맞는 식에 대입하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "역함수",
            "quote": "$g$는 $f$의 역함수이다."
          },
          {
            "term": "조각함수",
            "quote": "$x\\ge 2$일 때 $f(x)\\ge 5$"
          }
        ],
        "goal": [
          {
            "term": "치역",
            "quote": "$x<2$일 때 $f(x)<5$"
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "$(\\alpha-2)^2+5=9$",
            "evidenceType": "IMPLIED",
            "justification": "구간별 치역을 나누어 각 함숫값이 속한 구간의 방정식에서 역함숫값을 구한다."
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "quote": "$\\alpha\\ge 2$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_VALUE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-104"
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
      "정의역 조건"
    ],
    "content": "두 함수 $f(x)=-x^2+6x+a$, $g(x)=x^2-2x+3$에 대하여 정의역이 $0\\le x\\le 3$인 함수 $(f\\circ g)(x)$의 최솟값이 $4$일 때, 상수 $a$의 값은?",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$t=g(x)=(x-1)^2+2$라 두면 $0\\le x\\le 3$에서 $g(x)$의 최솟값은 $g(1)=2$, 최댓값은 $g(3)=6$이므로 $2\\le t\\le 6$이다. 이 범위에서 $f(t)=-(t-3)^2+a+9$는 위로 볼록하고 축이 $t=3$이므로 최솟값은 축에서 가장 먼 $t=6$일 때이다. $$f(6)=-(6-3)^2+a+9=a=4.$$",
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
    "difficultyReason": "합성함수의 치역을 제한된 정의역으로 치환하고 이차함수의 축과 끝점 거리를 비교해 최솟값을 구해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "$t=g(x)$의 치역 $[2, 6]$을 구한 뒤 위로 볼록한 이차함수 $f(t)=-(t-3)^2+a+9$의 최솟값이 꼭짓점에서 가장 먼 $t=6$에서 나옴을 이용한다.",
    "decisiveStep": "안쪽 함수의 치역 $2\\le t\\le 6$에서 $f(t)$의 축 $t=3$으로부터 가장 먼 끝점 $t=6$을 선택하는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "정의역 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITION_PROPERTIES",
      "templateKey": "TPL_COMPOSITION_RELATION_CONDITION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합성함수",
            "quote": "$(f\\circ g)(x)$"
          },
          {
            "term": "이차함수",
            "quote": "$f(t)=-(t-3)^2+a+9$"
          }
        ],
        "goal": [
          {
            "term": "완전제곱식",
            "quote": "$t=g(x)=(x-1)^2+2$"
          }
        ],
        "method": [
          {
            "term": "치환",
            "quote": "$2\\le t\\le 6$이다.",
            "evidenceType": "IMPLIED",
            "justification": "안쪽 함수의 치역으로 치환한 뒤 바깥 이차함수의 축과 끝점 거리를 비교한다."
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "최솟값은 축에서 가장 먼 $t=6$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_COMPOSITE_FUNCTION_ANALYSIS",
    "templateKey": "TPL_COMPOSITE_EXTREMUM",
    "rpmPrimaryRecordId": "H1-RPM-103"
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
    "content": "함수 $f(x)=\\begin{cases}-(x-1)^2+1 & (0<x<2)\\\\ |x-1|-1 & (x\\le 0\\text{ 또는 }x\\ge 2)\\end{cases}$에 대하여 $(f\\circ f)(a)=2$를 만족시키는 모든 실수 $a$의 값의 합은?",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$t=f(a)$라 두고 먼저 $f(t)=2$를 푼다.\n\n\n* $0<t<2$일 때 $-(t-1)^2+1\\le 1<2$이므로 해가 없다.\n* $t\\le 0$일 때 $(1-t)-1=2 \\implies t=-2$.\n* $t\\ge 2$일 때 $(t-1)-1=2 \\implies t=4$. 따라서 $f(a)=-2$ 또는 $f(a)=4$이다. 한편 모든 실수 $x$에 대하여 $f(x)\\ge 0$이므로 $f(a)=-2$는 해가 없다. $f(a)=4$를 풀면 $a\\le 0$에서 $-a=4 \\implies a=-4$, $a\\ge 2$에서 $a-2=4 \\implies a=6$이다. 그러므로 모든 실수 $a$의 값의 합은 $-4+6=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성방정식을 2단계 역추적하면서 구간별 치역과 절댓값 방정식을 모두 검증해야 하므로 4단계이다.",
    "level": "상",
    "primaryMethod": "$f(t)=2$의 해 $t=-2, 4$를 먼저 구한 뒤, $f$의 치역 $[0, \\infty)$를 이용해 $f(a)=-2$를 배제하고 $f(a)=4$의 해를 구한다.",
    "decisiveStep": "조각함수의 치역이 $0$ 이상임을 확인해 $f(a)=-2$에서 해가 없음을 즉시 걸러내고 $f(a)=4$를 구간별로 푸는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합성함수",
            "quote": "$(f\\circ f)(a)=2$"
          },
          {
            "term": "조각함수",
            "quote": "$0<t<2$일 때"
          }
        ],
        "goal": [
          {
            "term": "치역",
            "quote": "$f(x)\\ge 0$이므로"
          }
        ],
        "method": [
          {
            "term": "치환",
            "quote": "$t=f(a)$라 두고",
            "evidenceType": "IMPLIED",
            "justification": "$f(a)$를 치환해 바깥 방정식을 먼저 풀고 치역 범위로 무연근을 배제한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "$f(a)=-2$는 해가 없다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "content": "$\\angle B=90^\\circ$이고 $\\overline{AB}=10$, $\\overline{BC}=12$인 직각삼각형 $ABC$에 점 $B$를 한 꼭짓점으로 하고 나머지 세 꼭짓점이 각각 변 $AB$, 변 $BC$, 빗변 $AC$ 위에 있는 직사각형이 내접하고 있다. 이 직사각형의 넓이가 최대가 될 때, 직사각형의 둘레의 길이는?<br>※ 그림은 조건을 만족하는 직사각형의 한 예이다.",
    "choices": [
      "$22$",
      "$24$",
      "$26$",
      "$28$",
      "$30$"
    ],
    "answer": "①",
    "solution": "직사각형의 가로 길이를 $a$ ($0<a<12$), 세로 길이를 $b$ ($0<b<10$)라 하자. 직각삼각형의 닮음에 의하여 $\\dfrac{10-b}{10}=\\dfrac{a}{12}$, 즉 $\\dfrac{a}{12}+\\dfrac{b}{10}=1$이므로 $a=12-\\dfrac{6}{5}b$이다. 직사각형의 넓이는 $$ab=\\left(12-\\frac{6}{5}b\\right)b=-\\frac{6}{5}(b-5)^2+30$$ 이므로 $b=5$일 때 넓이가 최대이고, 이때 $a=12-6=6$이다. 따라서 직사각형의 둘레의 길이는 $2(6+5)=22$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_순천여고_2학기_중간_고1_유사/q19-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/22_순천여고_2학기_중간_고1_유사/q19-solution.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형의 닮음비로 변수 관계식을 세운 뒤 이차함수의 최댓값 조건에서 둘레 길이를 구해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "직각삼각형 $ABC$의 닮음 관계 $\\dfrac{a}{12}+\\dfrac{b}{10}=1$로 직사각형 넓이를 한 문자의 이차함수로 표현해 최대일 때 둘레를 구한다.",
    "decisiveStep": "넓이 $ab=12b-\\dfrac{6}{5}b^2$을 완전제곱식으로 정리해 $b=5, a=6$을 얻는 단계이다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 뜻",
      "l4": "정의역·공역·치역"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "직사각형의 넓이는"
          }
        ],
        "goal": [
          {
            "term": "닮음",
            "quote": "직각삼각형의 닮음에 의하여"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "-\\frac{6}{5}(b-5)^2+30",
            "evidenceType": "IMPLIED",
            "justification": "닮음비로 한 문자를 소거해 넓이 이차식을 완전제곱식으로 변형한다."
          }
        ],
        "condition": [
          {
            "term": "대입",
            "quote": "$2(6+5)=22$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "image": "assets/images/22_순천여고_2학기_중간_고1_유사/q19-problem.svg",
    "imageAlt": "직각삼각형 ABC에서 B는 직각이고 AB=10, BC=12이다. 직사각형은 B를 꼭짓점으로 가지며 다른 세 꼭짓점은 AB, BC, AC 위에 각각 있다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_순천여고_2학기_중간_고1_유사/q19-problem.plan.json",
    "solutionImage": "assets/images/22_순천여고_2학기_중간_고1_유사/q19-solution.svg",
    "solutionImageAlt": "넓이가 최대인 경우 직사각형의 가로가 6이고 세로가 5이다. AB=10, BC=12이며 B는 직각이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.4,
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
    "content": "이차함수 $f(x)=-x^2+ax+b$에 대하여 $h(x)=\\begin{cases}f(x) & (x\\ge 0)\\\\ f(-x) & (x<0)\\end{cases}$라 하자. 다음 조건을 만족시킬 때, $f(4)$의 값은? (단, $a>0$) (가) 방정식 $h(x)=2$는 서로 다른 세 실근을 갖는다. (나) 함수 $h(x)$의 그래프 위의 점 중 $y$좌표가 양의 정수인 점은 $7$개이다.",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "②",
    "solution": "$h(-x)=h(x)$이므로 $y=h(x)$의 그래프는 $y$축에 대하여 대칭이다. 조건 (가)에서 $h(x)=2$의 실근이 홀수 개($3$개)이므로 $x=0$이 근이어야 하고, 따라서 $b=h(0)=2$이다. $t=|x|\\ge 0$이라 두면 $F(t)=-t^2+at+2$의 최댓값은 $M=2+\\dfrac{a^2}{4}$이다.\n\n\n* $y=1$: 양수 $t$가 $1$개이므로 그래프 위의 점은 $2$개이다.\n* $y=2$: $t=0, a$이므로 그래프 위의 점은 $3$개이다. 지금까지 $5$개이므로 조건 (나)의 $7$개가 되려면 $y>2$에서 정확히 $2$개만 추가되어야 한다. 만약 $3<M$이면 $y=3$에서 $4$개가 추가되므로 불가하고, 따라서 꼭짓점의 높이 $M=3$이어야 한다. $$2+\\frac{a^2}{4}=3 \\implies a^2=4 \\implies a=2\\ (a>0).$$ 그러므로 $f(4)=-4^2+2\\cdot 4+2=-6$이다.",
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
    "difficultyReason": "우함수 대칭 그래프와 격자 $y$좌표(양의 정수)의 교점 개수 조건을 결합해 꼭짓점 높이를 역추론해야 하므로 4단계이다.",
    "level": "상",
    "primaryMethod": "$h(x)$의 $y$축 대칭성을 이용해 $h(0)=b=2$를 구하고, $y$좌표가 양의 정수인 점의 개수가 $7$개가 되도록 꼭짓점 높이 $M=3$을 확정한다.",
    "decisiveStep": "$y=1$에서 $2$개, $y=2$에서 $3$개 총 $5$개이므로 $y>2$에서 꼭짓점 높이 $M=3$만 정수가 되어 $2$개가 추가됨을 추론하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "quote": "이차함수 $f(x)=-x^2+ax+b$"
          },
          {
            "term": "축대칭",
            "quote": "$y$축에 대하여 대칭"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "quote": "양의 정수인 점은 $7$개"
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "꼭짓점의 높이 $M=3$이어야",
            "evidenceType": "IMPLIED",
            "justification": "대칭성으로 $b=2$를 구한 뒤 양의 정수 높이별 교점 수를 세어 최댓값 $M=3$을 확정한다."
          }
        ],
        "condition": [
          {
            "term": "범위",
            "quote": "$3<M$이면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_GRAPH_INTERSECTION_COUNT"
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
    "content": "[서술형 1] 명제 '어떤 실수 $x$에 대하여 $x^2-8x+k<0$이다.'에 대하여 (1) 주어진 명제의 부정을 구하고, (2) 그 부정이 참이 되도록 하는 상수 $k$의 최솟값을 구하시오.",
    "choices": [],
    "answer": "(1) 모든 실수 $x$에 대하여 $x^2-8x+k\\ge 0$이다. (2) $16$",
    "solution": "(1) 주어진 명제의 부정은 '모든 실수 $x$에 대하여 $x^2-8x+k\\ge 0$이다.'이다. (2) $x^2-8x+k=(x-4)^2+k-16$의 최솟값은 $x=4$일 때 $k-16$이므로 모든 실수 $x$에 대하여 $0$ 이상이려면 $k-16\\ge 0$, 즉 $k\\ge 16$이어야 한다. 따라서 상수 $k$의 최솟값은 $16$이다.",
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
    "difficultyReason": "명제의 부정을 정확히 서술한 뒤 절대이차부등식 성립 조건을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "존재명제 '어떤 실수'의 부정을 전칭명제 '모든 실수'와 부등호 반전($\\ge 0$)으로 작성하고 판별식(완전제곱식)으로 $k$의 최솟값을 구한다.",
    "decisiveStep": "$(x-4)^2+k-16\\ge 0$이 모든 실수 $x$에서 성립할 조건이 $k-16\\ge 0$임을 구하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "명제",
            "quote": "주어진 명제의 부정은"
          },
          {
            "term": "이차부등식",
            "quote": "$x^2-8x+k\\ge 0$"
          }
        ],
        "goal": [
          {
            "term": "완전제곱식",
            "quote": "$x^2-8x+k=(x-4)^2+k-16$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "최솟값은 $x=4$일 때",
            "evidenceType": "IMPLIED",
            "justification": "부정을 구한 뒤 완전제곱식의 최솟값이 $0$ 이상이 되도록 $k$를 구한다."
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "quote": "$k\\ge 16$이어야"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_QUANTIFIER_NEGATION",
    "templateKey": "TPL_QUANTIFIER_TRUTH_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-093"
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": null,
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "다항식",
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "[서술형 2] 최고차항의 계수가 $1$인 삼차다항식 $f(x)$가 다음 조건을 만족시킬 때, $f(x)$를 구하시오. (가) $f(x)$를 $x+2$로 나눈 나머지와 $x-2$로 나눈 나머지는 서로 같다. (나) $f(2x-1)+f(x)$는 $x^2-x$로 나누어떨어진다.",
    "choices": [],
    "answer": "$x^3+9x^2-4x-6$",
    "solution": "$f(x)=x^3+Ax^2+Bx+C$라 하자.\n\n\n* 조건 (가)에서 $f(-2)=f(2)$이므로 $-8+4A-2B+C=8+4A+2B+C \\implies 4B=-16 \\implies B=-4$.\n* 조건 (나)에서 $f(2x-1)+f(x)$가 $x(x-1)$로 나누어떨어지므로 $x=1$을 대입하면 $$2f(1)=0 \\implies 1+A-4+C=0 \\implies A+C=3.$$ $x=0$을 대입하면 $f(-1)+f(0)=0$이므로 $$(-1+A+4+C)+C=0 \\implies A+2C=-3.$$ 두 식을 연립하면 $C=-6$, $A=9$이다. 따라서 $f(x)=x^3+9x^2-4x-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 개념 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리와 합성형 다항식의 인수정리($x^2-x$로 나누어떨어짐)를 연립해 삼차식 미정계수를 모두 결정하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=x^3+Ax^2+Bx+C$로 놓고 나머지정리 조건 $f(-2)=f(2)$와 인수정리 조건 $x=0, 1$ 대입식을 연립해 $A, B, C$를 구한다.",
    "decisiveStep": "$f(-2)=f(2)$에서 $B=-4$를 바로 결정하고 $x=0, 1$ 대입으로 $A, C$를 연립하는 단계이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "나머지정리",
            "quote": "$f(-2)=f(2)$"
          },
          {
            "term": "인수정리",
            "quote": "나누어떨어지므로"
          }
        ],
        "goal": [
          {
            "term": "연립방정식",
            "quote": "A+C=3"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "$x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "나머지정리와 나누어떨어지는 식에 $x=0, 1$을 대입해 미정계수를 연립한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "4B=-16"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학1(나머지정리)로 편성됨.",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010"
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
    "content": "[서술형 3] 정의역이 $\\{x\\mid -1\\le x\\le b\\}$이고 역함수가 존재하는 함수 $f(x)=x^2+ax-1$의 치역이 $\\{y\\mid -10\\le y\\le 6\\}$일 때, 상수 $a, b$의 값을 각각 구하시오. (단, $a<0$)",
    "choices": [],
    "answer": "$a=-6,\\ b=3$",
    "solution": "역함수가 존재하려면 $f$는 주어진 정의역에서 일대일대응이어야 한다. $f(x)=\\left(x+\\dfrac{a}{2}\\right)^2-\\dfrac{a^2}{4}-1$의 축은 $x=-\\dfrac{a}{2}>0$ ($a<0$)이므로 정의역 $[-1, b]$는 축의 왼쪽에 있어 감소해야 한다. 따라서 최댓값은 $f(-1)=6$이므로 $$1-a-1=6 \\implies a=-6.$$ 이때 축은 $x=3$이므로 일대일대응 조건에서 $b\\le 3$이다. 또한 최솟값은 $f(b)=-10$이므로 $$b^2-6b-1=-10 \\implies (b-3)^2=0 \\implies b=3.$$ 따라서 $a=-6$, $b=3$이다.",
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
    "difficultyReason": "역함수 존재 조건(일대일대응)과 이차함수의 축 위치에 따른 단조성, 치역 양 끝점 대응을 결합해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "$a<0$에서 축 $x=-\\dfrac{a}{2}>0$이므로 구간 $[-1, b]$에서 감소함수임을 이용해 $f(-1)=6$, $f(b)=-10$과 $b\\le -\\dfrac{a}{2}$를 연립한다.",
    "decisiveStep": "역함수가 존재하려면 정의역이 축의 왼쪽($b\\le -\\dfrac{a}{2}$)에 놓여 단조감소해야 함을 이용해 $f(-1)=6$으로 $a=-6$을 확정하는 단계이다.",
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
      "questionUid": "22_순천여고_2학기_중간_고1_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "역함수",
            "quote": "역함수가 존재하려면"
          },
          {
            "term": "일대일대응",
            "quote": "일대일대응이어야"
          }
        ],
        "goal": [
          {
            "term": "이차함수",
            "quote": "$f(x)=\\left(x+\\dfrac{a}{2}\\right)^2-\\dfrac{a^2}{4}-1$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "축은 $x=3$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차함수의 축 위치를 파악해 감소 구간 양 끝점을 치역의 최대·최소에 대응시킨다."
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "quote": "$b\\le 3$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_QUADRATIC_DOMAIN_BIJECTION",
    "rpmPrimaryRecordId": "H1-RPM-104"
  }
];
