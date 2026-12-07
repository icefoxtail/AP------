window.examTitle = "22_매산고_2학기_중간_고1_유사";
window.examDisplayTitle = "22_매산고_2학기_중간_고1_유사";

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.4,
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
    "content": "집합 $A=\\{\\varnothing, 2, 3, \\{2\\}, \\{2, 3\\}\\}$일 때, 다음 중 옳지 않은 것은?",
    "choices": [
      "$\\varnothing\\subset A$",
      "$\\{\\varnothing, 2, 3\\}\\in A$",
      "$\\{\\varnothing\\}\\subset A$",
      "$\\{2, \\{2\\}\\}\\subset A$",
      "$\\{2, 3\\}\\in A$"
    ],
    "answer": "②",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $2$, $3$, $\\{2\\}$, $\\{2, 3\\}$이다.\n\n\n* $\\varnothing$은 모든 집합의 부분집합이므로 $\\varnothing\\subset A$는 옳다.\n* $\\varnothing\\in A$이므로 $\\{\\varnothing\\}\\subset A$는 옳다.\n* $2\\in A$이고 $\\{2\\}\\in A$이므로 $\\{2, \\{2\\}\\}\\subset A$는 옳다.\n* $\\{2, 3\\}$은 집합 $A$의 원소이므로 $\\{2, 3\\}\\in A$는 옳다.\n* $\\{\\varnothing, 2, 3\\}$은 $A$의 원소들을 모아 만든 부분집합일 뿐 $A$의 원소가 아니므로 $\\{\\varnothing, 2, 3\\}\\in A$는 옳지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소와 부분집합 기호의 기본 정의를 직접 적용해 1단계로 판정할 수 있다.",
    "level": "하",
    "primaryMethod": "집합 $A=\\{\\varnothing, 2, 3, \\{2\\}, \\{2, 3\\}\\}$의 각 원소와 부분집합 기호 $\\in, \\subset$의 의미를 구분하여 참·거짓을 판정한다.",
    "decisiveStep": "$\\{\\varnothing, 2, 3\\}$이 집합 $A$의 원소가 아니라 진부분집합임을 구별하는 단계이다.",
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
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "집합 $A$의 원소"
          },
          {
            "term": "부분집합",
            "quote": "모든 집합의 부분집합"
          }
        ],
        "goal": [
          {
            "term": "집합",
            "quote": "원소들을 모아 만든 부분집합"
          }
        ],
        "method": [
          {
            "term": "판정",
            "quote": "부분집합일 뿐",
            "evidenceType": "IMPLIED",
            "justification": "원소 기호와 부분집합 기호의 성질을 이용해 각 선지를 직접 판정한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "원소가 아니므로"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨.",
    "problemTypeKey": "PT_SET_ELEMENT_RELATION",
    "templateKey": "TPL_NESTED_SET_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-082",
    "subUnit": "집합의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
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
    "content": "집합 $X=\\{-1, 0, 1\\}$을 정의역으로 하는 두 함수 $f(x)=x^3+ax$, $g(x)=3x+b$에 대하여 $f=g$일 때, 상수 $a, b$에 대하여 $a^2-b^2$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "두 함수 $f, g$가 서로 같으므로 정의역 $X=\\{-1, 0, 1\\}$의 모든 원소 $x$에 대하여 $f(x)=g(x)$이다. $$\\begin{aligned} f(0)&=g(0) \\implies 0=b \\implies b=0,\\\\ f(1)&=g(1) \\implies 1+a=3+b=3 \\implies a=2. \\end{aligned}$$ 이때 $f(-1)=-1-2=-3$, $g(-1)=-3+0=-3$으로 $x=-1$에서도 성립한다. 따라서 $a^2-b^2=2^2-0^2=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 같은 함수의 정의를 이용해 유한 정의역의 원소를 대입하면 바로 계수가 결정된다.",
    "level": "하",
    "primaryMethod": "정의역 $X=\\{-1, 0, 1\\}$의 각 원소에서 $f(x)=g(x)$가 성립하도록 $f(0)=g(0)$과 $f(1)=g(1)$을 연립해 $a, b$를 구한다.",
    "decisiveStep": "$x=0$과 $x=1$을 대입해 $b=0, a=2$를 구하고 $x=-1$에서 일치함을 확인하는 단계이다.",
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
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "함수",
            "quote": "두 함수 $f, g$가 서로 같으므로"
          },
          {
            "term": "정의역",
            "quote": "정의역 $X=\\{-1, 0, 1\\}$"
          }
        ],
        "goal": [
          {
            "term": "함수",
            "quote": "$f(x)=g(x)$이다."
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "f(0)&=g(0)",
            "evidenceType": "IMPLIED",
            "justification": "정의역의 원소 $0, 1, -1$을 차례로 대입하여 미정계수 $a, b$를 구한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "$a^2-b^2=2^2-0^2=4$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_FUNCTION_EQUALITY",
    "templateKey": "TPL_EQUAL_FUNCTION_FINITE_DOMAIN",
    "rpmPrimaryRecordId": "H1-RPM-100",
    "subUnit": "함수의 뜻과 대응",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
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
    "content": "$a>0$, $b>0$일 때, $(3a+b)\\left(\\dfrac{1}{a}+\\dfrac{3}{b}\\right)$의 최솟값을 구하면?",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$a>0, b>0$이므로 $\\dfrac{9a}{b}>0$, $\\dfrac{b}{a}>0$이다. 주어진 식을 전개하면 $$(3a+b)\\left(\\frac{1}{a}+\\frac{3}{b}\\right)=3+\\frac{9a}{b}+\\frac{b}{a}+3=6+\\frac{9a}{b}+\\frac{b}{a}$$ 산술평균과 기하평균의 관계에 의하여 $$\\frac{9a}{b}+\\frac{b}{a}\\ge 2\\sqrt{\\frac{9a}{b}\\cdot\\frac{b}{a}}=2\\sqrt{9}=6$$ (단, 등호는 $\\dfrac{9a}{b}=\\dfrac{b}{a}$, 즉 $b=3a$일 때 성립한다.) 따라서 $(3a+b)\\left(\\dfrac{1}{a}+\\dfrac{3}{b}\\right)\\ge 6+6=12$이므로 최솟값은 $12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식을 전개해 산술·기하평균의 적용 형태를 만들고 등호 성립 조건을 확인해야 하므로 2단계이다.",
    "level": "중",
    "primaryMethod": "곱 $(3a+b)\\left(\\dfrac{1}{a}+\\dfrac{3}{b}\\right)$을 전개한 뒤 양수 $\\dfrac{9a}{b}$와 $\\dfrac{b}{a}$에 산술평균과 기하평균의 관계를 적용한다.",
    "decisiveStep": "전개식 $6+\\dfrac{9a}{b}+\\dfrac{b}{a}$에서 역수 꼴 두 항의 곱이 $9$로 일정함을 포착하는 단계이다.",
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
    "crossConceptKeys": [
      "CC_AM_GM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절대부등식",
            "quote": "산술평균과 기하평균의 관계"
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "quote": "\\frac{9a}{b}+\\frac{b}{a}\\ge 2\\sqrt{\\frac{9a}{b}\\cdot\\frac{b}{a}}=2\\sqrt{9}=6"
          }
        ],
        "method": [
          {
            "term": "산술평균",
            "quote": "산술평균과 기하평균의 관계에 의하여",
            "evidenceType": "NAMED",
            "justification": "전개 후 양수인 두 항에 산술평균과 기하평균의 관계를 직접 적용한다."
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "최솟값은 $12$이다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_RECIPROCAL_MINIMUM",
    "subUnit": "증명과 절대부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "다음 중 참인 명제는? (단, $x, y$는 실수이다.)",
    "choices": [
      "$4$의 배수는 $8$의 배수이다.",
      "$x^2+2x-3=0$이면 $x=1$이다.",
      "$x\\ge 2$ 또는 $y\\ge 2$이면 $x+y\\ge 4$이다.",
      "모든 실수 $x$에 대하여 $x^2+1>0$이다.",
      "어떤 정수 $x$에 대하여 $x^2<x$이다."
    ],
    "answer": "④",
    "solution": "* '$4$의 배수는 $8$의 배수이다.'는 $x=4$가 반례이므로 거짓이다.\n* '$x^2+2x-3=0$이면 $x=1$이다.'는 $(x-1)(x+3)=0$에서 $x=-3$이 반례이므로 거짓이다.\n* '$x\\ge 2$ 또는 $y\\ge 2$이면 $x+y\\ge 4$이다.'는 $x=2, y=0$이 반례이므로 거짓이다.\n* '어떤 정수 $x$에 대하여 $x^2<x$이다.'는 모든 정수 $x$에 대하여 $x^2-x=x(x-1)\\ge 0$이므로 거짓이다.\n* 모든 실수 $x$에 대하여 $x^2\\ge 0$이므로 $x^2+1\\ge 1>0$이다. 따라서 '모든 실수 $x$에 대하여 $x^2+1>0$이다.'만 참이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기본적인 수의 성질과 간단한 방정식·부등식의 반례를 바로 확인할 수 있는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "거짓인 명제는 구체적인 반례를 들어 배제하고, 모든 실수 $x$에 대하여 $x^2+1>0$이 항상 성립함을 확인한다.",
    "decisiveStep": "각 선지의 가정과 결론을 비교해 반례 존재 여부를 즉시 가려내는 단계이다.",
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
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수",
            "quote": "모든 실수 $x$에 대하여"
          },
          {
            "term": "정수",
            "quote": "모든 정수 $x$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "부등식",
            "quote": "$x^2+1\\ge 1>0$"
          }
        ],
        "method": [
          {
            "term": "판정",
            "quote": "반례이므로 거짓이다.",
            "evidenceType": "IMPLIED",
            "justification": "거짓인 명제는 반례로 배제하고 참인 명제는 실수 제곱의 성질로 확인한다."
          }
        ],
        "condition": [
          {
            "term": "반례",
            "quote": "$x=2, y=0$이 반례"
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
    "rpmPrimaryRecordId": "H1-RPM-093",
    "subUnit": "명제와 진리집합",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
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
    "content": "두 함수 $f(x)=x+3$, $g(x)=-2x+1$에 대하여 $(f\\circ g)(2)+(g\\circ f)(-1)$의 값을 구하면?",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "안쪽 함숫값부터 차례로 구하면 $$\\begin{aligned} g(2)&=-2\\cdot 2+1=-3 \\implies (f\\circ g)(2)=f(g(2))=f(-3)=-3+3=0,\\\\ f(-1)&=-1+3=2 \\implies (g\\circ f)(-1)=g(f(-1))=g(2)=-2\\cdot 2+1=-3. \\end{aligned}$$ 따라서 $(f\\circ g)(2)+(g\\circ f)(-1)=0+(-3)=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수의 합성 함숫값을 정의대로 직접 대입해 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "합성함수 정의에 따라 $g(2)$와 $f(-1)$을 먼저 계산한 뒤 차례로 바깥 함수 $f, g$에 대입한다.",
    "decisiveStep": "$(f\\circ g)(2)=f(g(2))$와 $(g\\circ f)(-1)=g(f(-1))$의 계산 순서를 정확히 적용하는 단계이다.",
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
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합성함수",
            "quote": "$(f\\circ g)(2)+(g\\circ f)(-1)$"
          }
        ],
        "goal": [
          {
            "term": "일차함수",
            "quote": "$f(x)=x+3$, $g(x)=-2x+1$"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "차례로 구하면",
            "evidenceType": "IMPLIED",
            "justification": "안쪽 함수의 값을 먼저 계산해 바깥 함수에 순서대로 대입한다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "0+(-3)=-3"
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
    "rpmPrimaryRecordId": "H1-RPM-102",
    "subUnit": "합성함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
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
    "content": "전체집합 $U=\\{x\\mid x\\le 9\\text{인 자연수}\\}$의 두 부분집합 $A=\\{1, 3, 5\\}$, $B=\\{2, 4, 6, 8\\}$에 대하여 $X\\cup A=X-B$를 만족시키는 전체집합 $U$의 부분집합 $X$의 개수는?",
    "choices": [
      "$64$",
      "$32$",
      "$16$",
      "$8$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$U=\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$이다. 등식 $X\\cup A=X-B$에서\n\n\n* 좌변 $X\\cup A$에는 $A$의 모든 원소가 포함되므로 우변 $X-B$에도 $A$의 원소가 포함되어야 한다. 즉 $A\\subset X$이다.\n* 우변 $X-B$에는 $B$의 원소가 하나도 없으므로 좌변 $X\\cup A$에도 $B$의 원소가 없어야 한다. 즉 $X\\cap B=\\varnothing$이다. 따라서 $X$는 $A=\\{1, 3, 5\\}$를 반드시 포함하고 $B=\\{2, 4, 6, 8\\}$의 원소는 포함하지 않는 $U$의 부분집합이다. 남은 원소 $7, 9$의 포함 여부만 자유롭게 정하면 되므로 구하는 집합 $X$의 개수는 $2^2=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여집합과 차집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합 등식에서 필수 포함 원소와 제외 원소를 해석해 부분집합 개수로 연결해야 한다.",
    "level": "중",
    "primaryMethod": "등식 $X\\cup A=X-B$의 양변 원소 포함 여부를 비교해 $A\\subset X$와 $X\\cap B=\\varnothing$ 조건을 도출한 뒤 부분집합의 개수를 센다.",
    "decisiveStep": "우변 $X-B$에 $B$의 원소가 없고 좌변 $X\\cup A$에 $A$의 원소가 반드시 있음을 연결하는 단계이다.",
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
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부분집합",
            "quote": "전체집합 $U$의 부분집합 $X$"
          },
          {
            "term": "자연수",
            "quote": "자연수"
          }
        ],
        "goal": [
          {
            "term": "집합",
            "quote": "$A\\subset X$이다."
          }
        ],
        "method": [
          {
            "term": "포함관계",
            "quote": "포함 여부만 자유롭게 정하면",
            "evidenceType": "IMPLIED",
            "justification": "등식의 양변에서 필수 포함 원소와 제외 원소를 결정해 부분집합 개수를 구한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "남은 원소 $7, 9$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨.",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_SET_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-083",
    "subUnit": "집합의 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.3,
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
    "content": "세 조건 $p, q, r$에 대하여 $p$는 $\\sim q$이기 위한 충분조건이고, $q$는 $r$이기 위한 필요조건이다. 보기에서 옳은 것을 모두 고른 것은? ㄱ. $r\\to p$ ㄴ. $\\sim q\\to \\sim r$ ㄷ. $r\\to \\sim p$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "주어진 조건을 명제로 나타내면\n\n\n* $p$는 $\\sim q$이기 위한 충분조건이므로 $p\\to \\sim q$ (대우: $q\\to \\sim p$)\n* $q$는 $r$이기 위한 필요조건이므로 $r\\to q$ (대우: $\\sim q\\to \\sim r$) 따라서\n* ㄱ. $r\\to q$와 $q\\to \\sim p$에서 $r\\to \\sim p$가 성립할 뿐 $r\\to p$는 항상 참이라 할 수 없다. (거짓)\n* ㄴ. $r\\to q$의 대우이므로 $\\sim q\\to \\sim r$은 참이다.\n* ㄷ. $r\\to q$이고 $q\\to \\sim p$이므로 삼단논법에 의하여 $r\\to \\sim p$는 참이다. 그러므로 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요조건·충분조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "필요·충분조건을 화살표로 바꾼 뒤 대우와 삼단논법을 조합해 옳은 보기를 모두 가려야 한다.",
    "level": "중",
    "primaryMethod": "충분조건·필요조건 문장을 $p\\to \\sim q$, $r\\to q$로 번역한 뒤 대우와 삼단논법을 이용해 각 명제의 참·거짓을 판정한다.",
    "decisiveStep": "$r\\to q$의 대우 $\\sim q\\to \\sim r$과 $p\\to \\sim q\\to \\sim r$의 대우 $r\\to \\sim p$를 연결하는 단계이다.",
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
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "충분조건",
            "quote": "충분조건이므로"
          },
          {
            "term": "필요조건",
            "quote": "필요조건이므로"
          }
        ],
        "goal": [
          {
            "term": "대우",
            "quote": "$r\\to q$의 대우"
          }
        ],
        "method": [
          {
            "term": "삼단논법",
            "quote": "삼단논법에 의하여",
            "evidenceType": "NAMED",
            "justification": "대우 명제를 구한 뒤 삼단논법으로 연쇄 함의를 판정한다."
          }
        ],
        "condition": [
          {
            "term": "대우",
            "quote": "$r\\to p$는 항상 참이라 할 수 없다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_CHAIN",
    "rpmPrimaryRecordId": "H1-RPM-096",
    "subUnit": "필요조건과 충분조건",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "일대일함수"
    ],
    "content": "정의역과 공역이 모두 실수 전체인 함수 $f(x)=\\begin{cases}x^2-3 & (x\\ge 0)\\\\ (a+2)x+b & (x<0)\\end{cases}$가 일대일대응이 되도록 하는 $a-b$의 범위는?",
    "choices": [
      "$a-b>1$",
      "$a-b<1$",
      "$a-b\\le 1$",
      "$a-b>-1$",
      "$a-b\\ge 1$"
    ],
    "answer": "①",
    "solution": "$x\\ge 0$에서 $f(x)=x^2-3$은 증가하며 치역이 $\\{y\\mid y\\ge -3\\}$이다. 전체 함수 $f(x)$가 일대일대응이 되려면 $x<0$에서 $f(x)=(a+2)x+b$가 증가하면서 치역이 $\\{y\\mid y<-3\\}$이 되어야 한다. 따라서 기울기 $a+2>0$이고 $x=0$에서의 경계값 $b=-3$이어야 한다. 즉 $a>-2$, $b=-3$이므로 $$a-b=a-(-3)=a+3>-2+3=1.$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각함수의 치역 연결 조건과 단조 증가 조건을 동시에 세워야 하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$x\\ge 0$에서 치역이 $[-3, \\infty)$인 이차함수와 이어져 실수 전체가 되도록 $x<0$의 일차함수의 경계값 $b=-3$과 기울기 부호 $a+2>0$을 구한다.",
    "decisiveStep": "두 구간의 치역이 빈틈과 겹침 없이 실수 전체를 이루려면 $b=-3$이고 $a+2>0$이어야 함을 잡는 단계이다.",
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
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일대일대응",
            "quote": "일대일대응이 되도록"
          },
          {
            "term": "조각함수",
            "quote": "$f(x)=\\begin{cases}x^2-3"
          }
        ],
        "goal": [
          {
            "term": "치역",
            "quote": "치역이 $\\{y\\mid y<-3\\}$"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "quote": "기울기 $a+2>0$",
            "evidenceType": "NAMED",
            "justification": "두 구간의 단조성과 경계 함숫값 일치 조건으로 $a, b$ 범위를 구한다."
          }
        ],
        "condition": [
          {
            "term": "경계조건",
            "quote": "a+3>-2+3=1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_PIECEWISE_RANGE_STITCH_BIJECTION",
    "rpmPrimaryRecordId": "H1-RPM-106",
    "subUnit": "함수의 뜻과 대응",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "content": "$0\\le x\\le 4$에서 정의된 함수 $y=f(x)$의 그래프는 네 점 $(0, 0), (1, 2), (2, 4), (4, 1)$을 차례로 선분으로 연결한 것과 같다. $f^1=f$, $f^{n+1}=f\\circ f^n$으로 정의할 때, $f^{101}(1)+f^{202}(1)+f^{303}(1)$의 값을 구하면?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "그래프의 꼭짓점 좌표에서 함숫값을 읽으면 $f(1)=2$, $f(2)=4$, $f(4)=1$이다. $$\\begin{aligned} f^1(1)&=f(1)=2,\\\\ f^2(1)&=f(2)=4,\\\\ f^3(1)&=f(4)=1. \\end{aligned}$$ 따라서 $f^n(1)$은 $2, 4, 1$이 주기 $3$으로 반복된다. $$\\begin{aligned} 101&=3\\times 33+2 \\implies f^{101}(1)=f^2(1)=4,\\\\ 202&=3\\times 67+1 \\implies f^{202}(1)=f^1(1)=2,\\\\ 303&=3\\times 101 \\implies f^{303}(1)=f^3(1)=1. \\end{aligned}$$ 그러므로 $f^{101}(1)+f^{202}(1)+f^{303}(1)=4+2+1=7$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "문항은 도형/그래프가 포함된 시각 문항으로 AUTHOR_GUIDE의 visual_plan 세부 규격 미지원 대상이므로 UNSUPPORTED로 표기하고 발문과 해설에 네 꼭짓점 좌표를 완전 명시함.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q09"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반복합성의 주기를 직접 찾아 큰 지수를 줄이는 표준 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 그래프에서 $f(1)=2, f(2)=4, f(4)=1$을 읽어 주기 $3$의 순환을 파악하고 지수를 $3$으로 나눈 나머지로 함숫값을 계산한다.",
    "decisiveStep": "$f^3(1)=1$로 주기 $3$이 성립함을 발견하고 $101, 202, 303$을 각각 $3$으로 나눈 나머지로 환원하는 단계이다.",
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
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "반복합성",
            "quote": "$f^{n+1}=f\\circ f^n$"
          },
          {
            "term": "합성함수",
            "quote": "$f^{101}(1)+f^{202}(1)+f^{303}(1)$"
          }
        ],
        "goal": [
          {
            "term": "주기함수",
            "quote": "주기 $3$으로 반복된다."
          }
        ],
        "method": [
          {
            "term": "나머지",
            "quote": "주기 $3$으로",
            "evidenceType": "IMPLIED",
            "justification": "합성 거듭제곱의 주기를 구한 뒤 지수를 주기로 나눈 나머지를 사용한다."
          }
        ],
        "condition": [
          {
            "term": "주기",
            "quote": "3\\times 101"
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
    "rpmPrimaryRecordId": "H1-RPM-273",
    "subUnit": "합성함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.7,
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
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "역함수 구하기"
    ],
    "content": "실수 전체의 집합 $\\mathbb{R}$에서 $\\mathbb{R}$로의 함수 $f(x)=-6ax+2+|x-4|$의 역함수가 존재할 때, 실수 $a$의 값이 될 수 없는 것은?",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{3}$",
      "$\\dfrac{1}{7}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "③",
    "solution": "$x=4$를 기준으로 식을 나누면 $$f(x)=\\begin{cases}(-6a+1)x-2 & (x\\ge 4),\\\\ (-6a-1)x+6 & (x<4).\\end{cases}$$ 연속인 일차함수 두 조각으로 이루어진 함수의 역함수가 존재하려면 일대일대응이어야 하므로 두 구간의 기울기의 부호가 같아야 한다. $$(-6a+1)(-6a-1)>0 \\iff 36a^2-1>0 \\iff a<-\\frac{1}{6}\\text{ 또는 }a>\\frac{1}{6}.$$ 선택지 중 $\\dfrac{1}{7}$은 $-\\dfrac{1}{6}<\\dfrac{1}{7}<\\dfrac{1}{6}$이므로 $a$의 값이 될 수 없다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 구간 분할, 역함수 존재 조건(일대일대응), 두 기울기의 부호 일치 부등식을 연결해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "절댓값 $|x-4|$를 $x\\ge 4$와 $x<4$로 나누어 두 직선의 기울기 $(-6a+1)(-6a-1)>0$이 되도록 $a$의 범위를 구한다.",
    "decisiveStep": "꺾이는 점 $x=4$ 양쪽의 기울기 부호가 같아야 일대일대응이 되어 역함수가 존재함을 부등식 $36a^2-1>0$으로 세우는 단계이다.",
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
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "역함수",
            "quote": "역함수가 존재하려면"
          },
          {
            "term": "절댓값",
            "quote": "|x-4|"
          }
        ],
        "goal": [
          {
            "term": "조각함수",
            "quote": "일차함수 두 조각으로 이루어진 함수"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "quote": "두 구간의 기울기의 부호가 같아야",
            "evidenceType": "NAMED",
            "justification": "구간별 직선의 기울기 곱이 양수라는 조건으로 매개변수 범위를 구한다."
          }
        ],
        "condition": [
          {
            "term": "범위",
            "quote": "$-\\dfrac{1}{6}<\\dfrac{1}{7}<\\dfrac{1}{6}$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_ABSOLUTE_VALUE_INJECTIVITY",
    "rpmPrimaryRecordId": "H1-RPM-106",
    "subUnit": "함수의 뜻과 대응",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.8,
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
    "content": "자연수 $n$에 대하여 $n^2$의 일의 자리의 숫자를 $f(n)$이라 하자. 집합 $A=\\{x\\mid x=f(k)\\text{ (단, }k\\text{는 자연수)}\\}$의 모든 원소의 합을 $\\alpha$라 할 때, $\\alpha+n(A)$의 값은?",
    "choices": [
      "$27$",
      "$28$",
      "$29$",
      "$30$",
      "$31$"
    ],
    "answer": "⑤",
    "solution": "자연수 $k$를 제곱했을 때 일의 자리 숫자는 $k$의 일의 자리 숫자 $0, 1, 2, 3, 4, 5, 6, 7, 8, 9$에만 의존한다. 각 숫자를 제곱한 값의 일의 자리는 차례로 $0, 1, 4, 9, 6, 5, 6, 9, 4, 1$이다. 따라서 치역에 해당하는 집합 $A$는 $$A=\\{0, 1, 4, 5, 6, 9\\}$$ 이므로 $\\alpha=0+1+4+5+6+9=25$, $n(A)=6$이다. 그러므로 $\\alpha+n(A)=25+6=31$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무한 정의역을 일의 자리 $10$개로 축소해 치역의 원소와 개수를 함께 구해야 하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$n^2$의 일의 자리는 $n$의 일의 자리 $0$부터 $9$까지에만 의존함을 이용해 치역 $A$의 원소를 모두 구한다.",
    "decisiveStep": "자연수 전체를 $10$으로 나눈 나머지 $0\\sim 9$의 제곱으로 환원해 치역 $A=\\{0, 1, 4, 5, 6, 9\\}$를 결정하는 단계이다.",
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
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "quote": "자연수 $n$에 대하여"
          },
          {
            "term": "치역",
            "quote": "치역에 해당하는 집합 $A$"
          }
        ],
        "goal": [
          {
            "term": "집합",
            "quote": "$A=\\{0, 1, 4, 5, 6, 9\\}$"
          }
        ],
        "method": [
          {
            "term": "분류",
            "quote": "일의 자리 숫자",
            "evidenceType": "IMPLIED",
            "justification": "$0$부터 $9$까지 일의 자리 숫자별로 제곱의 일의 자리를 분류해 치역을 구한다."
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "quote": "$n(A)=6$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_RANGE_ENUMERATION",
    "rpmPrimaryRecordId": "H1-RPM-101",
    "subUnit": "함수의 뜻과 대응",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.9,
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
    "content": "실수 $x$에 대한 두 조건 $p: x^2-2kx+(k-3)(k+3)<0$, $q: \\left|\\dfrac{x-3}{2}\\right|<k$에 대하여 명제 $p\\to q$가 거짓임을 보일 수 있는 정수인 원소의 개수가 $2$가 되도록 하는 양수 $k$의 값의 범위는?",
    "choices": [
      "$\\dfrac{1}{2}<k<1$",
      "$1<k<\\dfrac{3}{2}$",
      "$1<k\\le\\dfrac{3}{2}$",
      "$1\\le k<\\dfrac{3}{2}$",
      "$\\dfrac{3}{2}\\le k<2$"
    ],
    "answer": "③",
    "solution": "두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하면 $$\\begin{aligned} p&: (x-(k-3))(x-(k+3))<0 \\implies P=\\{x\\mid k-3<x<k+3\\},\\\\ q&: -k<\\frac{x-3}{2}<k \\implies Q=\\{x\\mid 3-2k<x<3+2k\\}. \\end{aligned}$$ 명제 $p\\to q$의 반례가 되는 집합은 $P-Q$이다. $k>0$이므로 항상 $k+3<3+2k$이고, 반례가 존재하려면 $k-3<3-2k$ 즉 $k<2$여야 한다. 이때 $P-Q=\\{x\\mid k-3<x\\le 3-2k\\}$이다.\n\n\n* $0<k\\le1$이면 $P-Q$에 $k=1$에서의 반례가 모두 포함된다. $k=1$에서 $P-Q=\\{x\\mid -2<x\\le 1\\}$이므로 정수는 $-1, 0, 1$의 $3$개이다.\n* $1<k\\le \\dfrac{3}{2}$이면 $-2<k-3\\le -\\dfrac{3}{2}$이고 $0\\le 3-2k<1$이므로 $P-Q$ 안의 정수는 $-1, 0$의 $2$개이다.\n* $k>\\dfrac{3}{2}$이면 $3-2k<0$이므로 $0$이 제외되어 정수가 $1$개 이하가 된다. 따라서 구하는 양수 $k$의 범위는 $1<k\\le\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 매개변수 부등식의 차집합 구간에서 열린/닫힌 경계에 따른 정수 개수의 변화를 모두 따져야 하므로 4단계이다.",
    "level": "상",
    "primaryMethod": "두 진리집합 $P=(k-3, k+3)$과 $Q=(3-2k, 3+2k)$의 차집합 $P-Q=(k-3, 3-2k]$ 안에 정수가 정확히 $2$개 들어가도록 $k$의 경계를 분석한다.",
    "decisiveStep": "오른쪽 끝 $k+3<3+2k$에서 반례가 왼쪽 끝 $(k-3, 3-2k]$에만 생김을 확인하고 $-2\\le k-3<-1$, $0\\le 3-2k<1$의 경계 포함 여부를 정밀 판정하는 단계이다.",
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
    "crossConceptKeys": [
      "CC_INEQUALITY_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "진리집합",
            "quote": "진리집합을 각각 $P, Q$"
          },
          {
            "term": "이차부등식",
            "quote": "\\{x-(k-3)\\}\\{x-(k+3)\\}<0"
          }
        ],
        "goal": [
          {
            "term": "해집합",
            "quote": "$P-Q=\\{x\\mid k-3<x\\le 3-2k\\}$"
          }
        ],
        "method": [
          {
            "term": "경계조건",
            "quote": "반례가 되는 집합은 $P-Q$이다.",
            "evidenceType": "IMPLIED",
            "justification": "열린 구간 $P$와 $Q$의 차집합 경계값을 대입해 정수 원소 개수를 판정한다."
          }
        ],
        "condition": [
          {
            "term": "등호조건",
            "quote": "$1<k\\le\\dfrac{3}{2}$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_IMPLICATION_FALSIFICATION",
    "rpmPrimaryRecordId": "H1-RPM-093",
    "subUnit": "명제와 진리집합",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.9,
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
    "content": "$x>0$, $y>0$이고 $\\dfrac{1}{x}+\\dfrac{1}{y}=\\dfrac{1}{3}$일 때, 보기에서 옳은 것만을 있는 대로 고른 것은? ㄱ. $\\dfrac{1}{x^2}+\\dfrac{1}{y^2}\\ge\\dfrac{1}{18}$ ㄴ. $x+y\\ge 12$ ㄷ. $x^2+y^2\\ge 72$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "* ㄱ. 코시-슈바르츠 부등식에 의하여 $$(1^2+1^2)\\left(\\frac{1}{x^2}+\\frac{1}{y^2}\\right)\\ge\\left(\\frac{1}{x}+\\frac{1}{y}\\right)^2=\\frac{1}{9} \\implies \\frac{1}{x^2}+\\frac{1}{y^2}\\ge\\frac{1}{18}.\\text{ (참)}$$\n* ㄴ. $\\dfrac{1}{x}+\\dfrac{1}{y}=\\dfrac{x+y}{xy}=\\dfrac{1}{3}$이므로 $xy=3(x+y)$이다. 산술평균과 기하평균의 관계에 의하여 $$x+y\\ge 2\\sqrt{xy}=2\\sqrt{3(x+y)} \\implies (x+y)^2\\ge 12(x+y) \\implies x+y\\ge 12.\\text{ (참)}$$\n* ㄷ. 코시-슈바르츠 부등식에 의하여 $$2(x^2+y^2)\\ge (x+y)^2\\ge 12^2=144 \\implies x^2+y^2\\ge 72.\\text{ (참)}$$ 따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합답형 보기마다 코시-슈바르츠 부등식과 산술·기하평균 관계를 연계해 연쇄적으로 하한을 도출해야 한다.",
    "level": "중",
    "primaryMethod": "코시-슈바르츠 부등식과 산술·기하평균의 관계를 차례로 적용하여 $\\dfrac{1}{x^2}+\\dfrac{1}{y^2}$, $x+y$, $x^2+y^2$의 하한을 구한다.",
    "decisiveStep": "조건 $\\dfrac{1}{x}+\\dfrac{1}{y}=\\dfrac{1}{3}$을 $xy=3(x+y)$로 변형한 뒤 $x+y\\ge 2\\sqrt{3(x+y)}$로 $x+y\\ge 12$를 유도하는 단계이다.",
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
    "crossConceptKeys": [
      "CC_AM_GM",
      "CC_INEQUALITY_CAUCHY_SCHWARZ"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "절대부등식",
            "quote": "코시-슈바르츠 부등식"
          }
        ],
        "goal": [
          {
            "term": "대칭식",
            "quote": "\\dfrac{x+y}{xy}=\\dfrac{1}{3}"
          }
        ],
        "method": [
          {
            "term": "코시슈바르츠부등식",
            "quote": "코시-슈바르츠 부등식에 의하여",
            "evidenceType": "NAMED",
            "justification": "코시-슈바르츠 부등식과 산술·기하평균 관계를 연쇄 적용한다."
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "$x^2+y^2\\ge 72$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었으며, tpl은 high1.json 해당 행이 null이어서 null로 유지함. 2022 개정에서는 공통수학2(명제)로 편성됨.",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": "TPL_ABSOLUTE_INEQUALITY_TRUTH_PROOF",
    "rpmPrimaryRecordId": "H1-RPM-099",
    "subUnit": "증명과 절대부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.9,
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
      "대응과 함수"
    ],
    "content": "정의역이 실수 전체의 집합인 함수 $f(x)$가 임의의 두 실수 $a, b$에 대하여 등식 $f(a+b)+f(a-b)=2f(a)+2f(b)$를 만족시킨다. 보기에서 옳은 것만을 있는 대로 고른 것은? (단, $f(x)$는 상수함수가 아니다.) ㄱ. $f(0)=0$ ㄴ. 모든 실수 $x$에 대하여 $f(-x)=f(x)$이다. ㄷ. $f(1)=3$이면 $f(2^{10})=3\\cdot 2^{22}$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "* ㄱ. $a=0, b=0$을 대입하면 $f(0)+f(0)=2f(0)+2f(0)$이므로 $2f(0)=4f(0)$, 즉 $f(0)=0$이다. (참)\n* ㄴ. $a=0, b=x$를 대입하면 $f(x)+f(-x)=2f(0)+2f(x)=2f(x)$이므로 $f(-x)=f(x)$이다. (참)\n* ㄷ. $a=b=x$를 대입하면 $f(2x)+f(0)=4f(x)$, 즉 $f(2x)=4f(x)$이다. 따라서 $$f(2^{10})=4f(2^9)=\\cdots=4^{10}f(1)=3\\cdot (2^2)^{10}=3\\cdot 2^{20}\\ne 3\\cdot 2^{22}.\\text{ (거짓)}$$ 그러므로 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "추상 함수방정식에 적절한 특수값을 직접 선택해 대입하고 거듭제곱 지수를 계산해야 하므로 3단계이다.",
    "level": "상",
    "primaryMethod": "함수방정식 $f(a+b)+f(a-b)=2f(a)+2f(b)$에 $(0,0)$, $(0,x)$, $(x,x)$를 차례로 대입해 $f(0)=0$, 우함수 성질, $f(2x)=4f(x)$를 유도한다.",
    "decisiveStep": "$f(2x)=4f(x)$를 반복 적용해 $f(2^{10})=4^{10}f(1)=3\\cdot 2^{20}$임을 구해 ㄷ의 $3\\cdot 2^{22}$를 반박하는 단계이다.",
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
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "함수방정식",
            "quote": "임의의 두 실수 $a, b$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "거듭제곱",
            "quote": "3\\cdot 2^{20}"
          }
        ],
        "method": [
          {
            "term": "대입",
            "quote": "$a=b=x$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "함수방정식에 $(0,0)$, $(0,x)$, $(x,x)$를 대입해 성질을 유도한다."
          }
        ],
        "condition": [
          {
            "term": "거듭제곱",
            "quote": "3\\cdot 2^{20}\\ne 3\\cdot 2^{22}"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_FUNCTIONAL_EQUATION",
    "templateKey": "TPL_FUNCTIONAL_EQUATION_SYMMETRY",
    "subUnit": "함수의 뜻과 대응",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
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
    "content": "함수 $f(x)=\\begin{cases}x & (x<2)\\\\ -\\dfrac{1}{2}x+3 & (x\\ge 2)\\end{cases}$에 대하여 합성함수 $y=(f\\circ f)(x)$의 그래프가 이차함수 $y=-x^2+4x+a$의 그래프와 오직 한 점에서 만날 때, 상수 $a$의 값을 구하면?",
    "choices": [
      "$-\\dfrac{3}{2}$",
      "$-\\dfrac{7}{4}$",
      "$-2$",
      "$-\\dfrac{9}{4}$",
      "$-\\dfrac{5}{2}$"
    ],
    "answer": "④",
    "solution": "먼저 $(f\\circ f)(x)$를 구한다.\n\n\n* $x<2$이면 $f(x)=x<2$이므로 $f(f(x))=f(x)=x$이다.\n* $x\\ge 2$이면 $f(x)=-\\dfrac{1}{2}x+3\\le 2$이므로 $x>2$에서 $f(x)<2$가 되어 $f(f(x))=f(x)=-\\dfrac{1}{2}x+3$이고, $x=2$에서도 $f(f(2))=f(2)=2$이다. 따라서 $(f\\circ f)(x)=f(x)$이다.\n\n\n이제 $y=f(x)$와 $y=-x^2+4x+a$의 교점을 구간별로 찾는다. ① $x<2$에서 $$x=-x^2+4x+a \\iff x^2-3x-a=\\left(x-\\frac{3}{2}\\right)^2-\\frac{9}{4}-a=0.$$ 이 식이 접할 때 $a=-\\dfrac{9}{4}$이며 접점의 $x$좌표는 $\\dfrac{3}{2}<2$이다.\n\n\n② $x\\ge 2$에서 $$-\\frac{1}{2}x+3=-x^2+4x+a \\iff x^2-\\frac{9}{2}x+3-a=\\left(x-\\frac{9}{4}\\right)^2-\\frac{33}{16}-a=0.$$ $a=-\\dfrac{9}{4}=-\\dfrac{36}{16}$을 대입하면 $$\\left(x-\\frac{9}{4}\\right)^2-\\frac{33}{16}+\\frac{36}{16}=\\left(x-\\frac{9}{4}\\right)^2+\\frac{3}{16}>0$$ 이므로 $x\\ge 2$에서는 교점이 없다.\n\n\n한편 $a<-\\dfrac{9}{4}$이면 교점이 없고, $-\\dfrac{9}{4}<a<-2$이면 ①에서 $x<2$인 두 근이 생기며, $a\\ge -2$이면 $x<2$와 $x\\ge 2$에 각각 교점이 존재하여 $2$개 이상이 된다. 따라서 오직 한 점에서 만나는 상수 $a$의 값은 $-\\dfrac{9}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수 식 결정 후 두 구간에서의 이차방정식 실근 개수를 경계 $x=2$와 판별·꼭짓점으로 모두 검증해야 하므로 4단계이다.",
    "level": "상",
    "primaryMethod": "먼저 $(f\\circ f)(x)=f(x)$임을 보인 뒤 이차함수 $y=-x^2+4x+a$와의 교점이 $x<2$에서 유일한 접점이고 $x\\ge 2$에서는 교점이 없음을 완전제곱식으로 확인한다.",
    "decisiveStep": "$a=-\\dfrac{9}{4}$일 때 $x<2$ 구간에서 $x=\\dfrac{3}{2}$에 접하고, $x\\ge 2$ 구간 식이 항상 양수가 되어 교점이 생기지 않음을 증명하는 단계이다.",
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
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합성함수",
            "quote": "합성함수 $y=(f\\circ f)(x)$"
          },
          {
            "term": "이차함수",
            "quote": "이차함수 $y=-x^2+4x+a$"
          }
        ],
        "goal": [
          {
            "term": "조각함수",
            "quote": "$x<2$이면 $f(x)=x<2$"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "\\left(x-\\frac{3}{2}\\right)^2-\\frac{9}{4}-a=0",
            "evidenceType": "IMPLIED",
            "justification": "구간별 방정식을 완전제곱식으로 정리해 접점과 교점 존재 여부를 판정한다."
          }
        ],
        "condition": [
          {
            "term": "범위",
            "quote": "$-\\dfrac{9}{4}<a<-2$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_COMPOSITION_EQUATION",
    "templateKey": "TPL_COMPOSITION_ROOT_COUNT_PARAMETER",
    "subUnit": "합성함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "단답형",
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
    "content": "[단답형 1] 일차함수 $f(x)$의 역함수를 $g(x)$라 할 때, $y=f(4x-3)$의 역함수를 $g(x)$에 대한 식으로 나타내면 $y=ag(x)+b$이다. 상수 $a, b$에 대하여 $ab$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{3}{16}$",
    "solution": "$f$의 역함수가 $g$이므로 $y=f(4x-3)$에서 $$\\begin{aligned} 4x-3&=g(y)\\\\ 4x&=g(y)+3\\\\ x&=\\frac{1}{4}g(y)+\\frac{3}{4}. \\end{aligned}$$ $x$와 $y$를 서로 바꾸면 역함수는 $y=\\dfrac{1}{4}g(x)+\\dfrac{3}{4}$이므로 $a=\\dfrac{1}{4}$, $b=\\dfrac{3}{4}$이다. 따라서 $ab=\\dfrac{1}{4}\\cdot\\dfrac{3}{4}=\\dfrac{3}{16}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성된 일차식의 역함수를 역함수의 성질로 한 번에 정리하는 1단계 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$y=f(4x-3)$의 양변에 역함수 $g$를 취해 $g(y)=4x-3$으로 바꾼 뒤 $x$에 관하여 정리한다.",
    "decisiveStep": "$g(y)=4x-3$에서 $x=\\dfrac{1}{4}g(y)+\\dfrac{3}{4}$을 얻고 $x$와 $y$를 바꾸는 단계이다.",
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
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q16",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "역함수",
            "quote": "$f$의 역함수가 $g$이므로"
          }
        ],
        "goal": [
          {
            "term": "일차함수",
            "quote": "일차함수 $f(x)$"
          }
        ],
        "method": [
          {
            "term": "역함수",
            "quote": "역함수는 $y=\\dfrac{1}{4}g(x)+\\dfrac{3}{4}$",
            "evidenceType": "NAMED",
            "justification": "$y=f(4x-3)$에 역함수 $g$를 적용해 $x$를 $y$의 식으로 정리한다."
          }
        ],
        "condition": [
          {
            "term": "역수",
            "quote": "$a=\\dfrac{1}{4}$, $b=\\dfrac{3}{4}$"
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
    "rpmPrimaryRecordId": "H1-RPM-104",
    "subUnit": "역함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "단답형",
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
    "content": "[단답형 2] 집합 $A=\\{x\\mid x\\le 16\\text{인 자연수}\\}$와 자연수 $n$에 대하여 집합 $B_n$을 $B_n=\\{a(n-a)\\mid a\\in A\\}$로 정의하자. $B_n$의 원소의 개수가 최소가 되도록 하는 $n$의 값을 $k$라 하고, $B_k$의 가장 작은 원소를 $\\alpha$라 할 때, $k+\\alpha$의 값을 구하시오.",
    "choices": [],
    "answer": "$33$",
    "solution": "서로 다른 두 원소 $a, b\\in A$에 대하여 $a(n-a)=b(n-b)$라 하면 $$(a-b)(n-a-b)=0 \\implies a+b=n.$$ 즉 합이 $n$인 두 원소는 같은 값을 만든다. $A=\\{1, 2, \\ldots, 16\\}$의 원소가 모두 두 개씩 짝지어지려면 $n=1+16=17$이어야 한다. 이때 $(1, 16), (2, 15), \\ldots, (8, 9)$의 $8$쌍이 각각 같은 값을 만들어 $n(B_{17})=8$이 최소가 되므로 $k=17$이다. 한편 $a(17-a)$는 $a=1$ 또는 $a=16$일 때 가장 작은 값 $1\\cdot 16=16$을 가지므로 $\\alpha=16$이다. 따라서 $k+\\alpha=17+16=33$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합과 원소 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원소의 곱이 같아지는 대칭 조건 $a+b=n$을 인수분해로 도출하고 짝짓기 최적화를 해야 하므로 4단계이다.",
    "level": "상",
    "primaryMethod": "방정식 $a(n-a)=b(n-b)$를 $(a-b)(n-a-b)=0$으로 인수분해하여 $a+b=n$인 쌍이 최대로 겹치는 $n=17$을 찾는다.",
    "decisiveStep": "$1$부터 $16$까지의 모든 원소가 합이 $17$인 $8$개의 쌍으로 남김없이 짝지어질 때 중복이 최대가 됨을 파악하는 단계이다.",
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
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q17",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "집합 $B_n$"
          },
          {
            "term": "자연수",
            "quote": "자연수 $n$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "대칭식",
            "quote": "$a(n-a)=b(n-b)$"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "quote": "(a-b)(n-a-b)=0",
            "evidenceType": "IMPLIED",
            "justification": "함숫값이 같아지는 조건을 인수분해해 합이 일정한 쌍으로 묶는다."
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "quote": "가장 작은 값 $1\\cdot 16=16$"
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
    "rpmPrimaryRecordId": "H1-RPM-081",
    "subUnit": "집합의 원소의 개수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "역함수 구하기"
    ],
    "content": "[단답형 3] 모든 실수 $a, b$에 대하여 일대일대응 $f:\\mathbb R\\to(0,\\infty)$가 $f(a)f(b)=f(a+b)$를 만족시킬 때, $y=f(x)$의 역함수 $y=g(x)$의 성질로 옳은 것만을 있는 대로 고르시오. (단, $f(x)>0, p>0, q>0$) ㄱ. $g(1)=0$ ㄴ. $g\\left(\\dfrac{p}{q}\\right)=g(p)-g(q)$ ㄷ. $g(p^3)=3g(p)$",
    "choices": [],
    "answer": "ㄱ, ㄴ, ㄷ",
    "solution": "* ㄱ. $a=b=0$을 대입하면 $f(0)^2=f(0)$이고 $f(0)>0$이므로 $f(0)=1$, 따라서 $g(1)=0$이다. (참)\n* ㄴ. $p=f(a), q=f(b)$라 하면 $g(p)=a, g(q)=b$이다. $b$ 대신 $-b$를 넣으면 $f(a)f(-b)=f(a-b)$이고, $f(b)f(-b)=f(0)=1$에서 $f(-b)=\\dfrac{1}{q}$이므로 $$f(a-b)=\\frac{p}{q} \\implies g\\left(\\frac{p}{q}\\right)=a-b=g(p)-g(q).\\text{ (참)}$$\n* ㄷ. $f(3a)=f(a+a+a)=f(a)^3=p^3$이므로 $g(p^3)=3a=3g(p)$이다. (참) 따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수형 함수방정식에 역함수의 정의를 연결해 ㄱ, ㄴ, ㄷ을 차례로 증명하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$p=f(a), q=f(b)$로 치환하여 $f(a+b)=pq$, $f(a-b)=\\dfrac{p}{q}$를 얻고 역함수 $g$의 정의를 적용한다.",
    "decisiveStep": "$f(0)=1$로부터 $g(1)=0$을, $f(a-b)=\\dfrac{p}{q}$로부터 $g\\left(\\dfrac{p}{q}\\right)=g(p)-g(q)$를 유도하는 단계이다.",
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
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "역함수",
            "quote": "역함수 $y=g(x)$"
          },
          {
            "term": "함수방정식",
            "quote": "$f(a)f(b)=f(a+b)$"
          }
        ],
        "goal": [
          {
            "term": "거듭제곱",
            "quote": "f(a)^3=p^3"
          }
        ],
        "method": [
          {
            "term": "치환",
            "quote": "$p=f(a), q=f(b)$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "역함수의 정의로 치환해 곱셈·나눗셈을 덧셈·뺄셈으로 바꾼다."
          }
        ],
        "condition": [
          {
            "term": "부호",
            "quote": "$f(0)>0$이므로 $f(0)=1$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_FUNCTIONAL_EQUATION",
    "templateKey": "TPL_FUNCTIONAL_EQUATION_MULTIPLICATIVE",
    "subUnit": "함수의 뜻과 대응",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "[서술형 1] 매산고등학교 학생 $240$명을 대상으로 두 체험 활동 장소로 경주와 부산을 신청한 학생 수를 조사하였더니 경주를 신청한 학생이 부산을 신청한 학생보다 $40$명이 많았고, 어느 장소도 신청하지 않은 학생은 하나 이상의 장소를 신청한 학생보다 $100$명이 적었다. 체험 활동 장소로 경주만 신청한 학생 수의 최댓값과 최솟값의 합을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$145$",
    "solution": "전체 학생의 집합을 $U$, 경주와 부산을 신청한 학생의 집합을 각각 $A, B$라 하면 $n(U)=240$이다. 어느 장소도 신청하지 않은 학생 수는 $240-n(A\\cup B)$이므로 $$240-n(A\\cup B)=n(A\\cup B)-100 \\implies 2n(A\\cup B)=340 \\implies n(A\\cup B)=170.$$ 조건에서 $n(A)=n(B)+40$이고, $n(A\\cap B)=t$라 하면 $$170=n(A)+n(B)-t=(n(B)+40)+n(B)-t \\implies n(B)=65+\\frac{t}{2},\\quad n(A)=105+\\frac{t}{2}.$$ 따라서 경주만 신청한 학생 수는 $n(A-B)=n(A)-t=105-\\dfrac{t}{2}$이다. $0\\le t\\le n(B)$에서 $0\\le t\\le 65+\\dfrac{t}{2}$이므로 $0\\le t\\le 130$이다 (학생 수는 정수이므로 $t$는 짝수).\n\n\n* 최댓값: $t=0$일 때 $105$\n* 최솟값: $t=130$일 때 $105-65=40$ 따라서 구하는 합은 $105+40=145$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합·교집합 관계식에서 교집합의 가능 범위를 스스로 부등식으로 세워 최댓값과 최솟값을 구해야 한다.",
    "level": "중",
    "primaryMethod": "합집합 원소 개수 $n(A\\cup B)=170$을 구한 뒤 교집합 $t=n(A\\cap B)$의 범위 $0\\le t\\le n(B)$로 경주만 신청한 학생 수 $105-\\dfrac{t}{2}$의 최댓값과 최솟값을 구한다.",
    "decisiveStep": "$0\\le t\\le 65+\\dfrac{t}{2}$에서 $0\\le t\\le 130$을 도출해 $t=0$과 $t=130$을 대입하는 단계이다.",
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
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "집합",
            "quote": "전체 학생의 집합을 $U$"
          },
          {
            "term": "정수",
            "quote": "학생 수는 정수이므로"
          }
        ],
        "goal": [
          {
            "term": "집합",
            "quote": "$n(A-B)=n(A)-t=105-\\dfrac{t}{2}$"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "quote": "2n(A\\cup B)=340",
            "evidenceType": "IMPLIED",
            "justification": "합집합 원소 개수와 여집합 조건을 연립하고 교집합 범위로 최대·최소를 구한다."
          }
        ],
        "condition": [
          {
            "term": "범위",
            "quote": "$0\\le t\\le 130$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(집합)으로 편성됨.",
    "problemTypeKey": "PT_SET_EXTREMUM",
    "templateKey": "TPL_DIFFERENCE_RANGE",
    "rpmPrimaryRecordId": "H1-RPM-087",
    "subUnit": "집합의 원소의 개수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "[서술형 2] 한 변의 길이가 $2$인 정육각형 $ABCDEF$가 있다. 점 $P$는 점 $A$에서 출발하여 변 $AB, BC, CD, DE, EF$를 따라 점 $F$까지 움직인다. 점 $P$가 점 $A$로부터 움직인 거리가 $x$ ($0<x<10$)일 때, 삼각형 $PFA$의 넓이를 $f(x)$라 하자. 함수 $f(x)$에 대하여 $(f\\circ f)(a)=\\dfrac{7}{8}$인 모든 실수 $a$의 값의 합을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$10$",
    "solution": "밑변 $FA$의 길이는 $2$이고, 정육각형의 한 내각이 $120^\\circ$이므로 변 $AB, BC, DE, EF$가 직선 $FA$와 이루는 예각은 $60^\\circ$이다. 점 $P$의 위치에 따라 삼각형 $PFA$의 넓이 $f(x)$를 구하면\n\n\n* $0<x\\le 4$ (변 $AB, BC$): 높이가 $\\dfrac{\\sqrt{3}}{2}x$이므로 $f(x)=\\dfrac{1}{2}\\cdot 2\\cdot \\dfrac{\\sqrt{3}}{2}x=\\dfrac{\\sqrt{3}}{2}x$.\n* $4<x\\le 6$ (변 $CD$): 높이가 $2\\sqrt{3}$으로 일정하므로 $f(x)=\\dfrac{1}{2}\\cdot 2\\cdot 2\\sqrt{3}=2\\sqrt{3}$.\n* $6<x<10$ (변 $DE, EF$): 점 $F$까지 남은 거리가 $10-x$이므로 높이가 $\\dfrac{\\sqrt{3}}{2}(10-x)$, 즉 $f(x)=\\dfrac{\\sqrt{3}}{2}(10-x)$.\n\n\n모든 $a\\in(0, 10)$에 대하여 $0<f(a)\\le 2\\sqrt{3}<4$이므로 $f(f(a))$는 첫째 구간 식에 대입한다. $$f(f(a))=\\frac{\\sqrt{3}}{2}f(a)=\\frac{7}{8} \\implies f(a)=\\frac{7}{4\\sqrt{3}}=\\frac{7\\sqrt{3}}{12}.$$ 이제 $f(a)=\\dfrac{7\\sqrt{3}}{12}$를 각 구간에서 풀면\n\n\n* $0<a\\le 4$: $\\dfrac{\\sqrt{3}}{2}a=\\dfrac{7\\sqrt{3}}{12} \\implies a=\\dfrac{7}{6}$ (구간에 포함).\n* $4<a\\le 6$: $2\\sqrt{3}\\ne \\dfrac{7\\sqrt{3}}{12}$ (해 없음).\n* $6<a<10$: $\\dfrac{\\sqrt{3}}{2}(10-a)=\\dfrac{7\\sqrt{3}}{12} \\implies 10-a=\\dfrac{7}{6} \\implies a=\\dfrac{53}{6}$ (구간에 포함). 따라서 구하는 모든 실수 $a$의 값의 합은 $\\dfrac{7}{6}+\\dfrac{53}{6}=10$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "문항은 도형이 포함된 시각 문항으로 AUTHOR_GUIDE의 visual_plan 세부 규격 미지원 대상이므로 UNSUPPORTED로 표기하고 정육각형 꼭짓점 이동 경로와 변 길이를 발문에 완전 명시함.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육각형 위의 동점에 따른 넓이 조각함수를 직접 모델링한 뒤 합성방정식의 역산 해를 구간별로 걸러내야 하므로 4단계이다.",
    "level": "상",
    "primaryMethod": "점 $P$의 이동 거리 $x$를 세 구간 $(0,4], (4,6], (6,10)$으로 나누어 넓이 함수 $f(x)$를 세운 뒤, $0<f(a)\\le 2\\sqrt{3}<4$임을 이용해 $f(f(a))=\\dfrac{\\sqrt{3}}{2}f(a)=\\dfrac{7}{8}$에서 $a$를 역산한다.",
    "decisiveStep": "$f(a)$의 치역이 항상 $(0, 4)$ 안에 있어 $f(f(a))$에 첫 번째 구간 식만 적용됨을 파악하고 세 구간에서 $f(a)=\\dfrac{7\\sqrt{3}}{12}$의 해를 모두 찾는 단계이다.",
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
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_매산고_2학기_중간_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "합성함수",
            "quote": "$(f\\circ f)(a)=\\dfrac{7}{8}$"
          },
          {
            "term": "삼각형",
            "quote": "삼각형 $PFA$의 넓이"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "quote": "넓이 $f(x)$를 구하면"
          }
        ],
        "method": [
          {
            "term": "범위",
            "quote": "각 구간에서 풀면",
            "evidenceType": "IMPLIED",
            "justification": "동점의 이동 거리에 따라 삼각형 넓이 함수를 세우고 치역 범위로 합성방정식을 역산한다."
          }
        ],
        "condition": [
          {
            "term": "제외",
            "quote": "구간에 포함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "courseKey와 conceptClusterKey는 high1.json(2015) 정본에 별도 키가 없어 null로 두었음. 2022 개정에서는 공통수학2(함수)로 편성됨.",
    "problemTypeKey": "PT_COMPOSITION_EQUATION",
    "templateKey": "TPL_COMPOSITION_EQUATION_SOLVE",
    "subUnit": "합성함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  }
];
