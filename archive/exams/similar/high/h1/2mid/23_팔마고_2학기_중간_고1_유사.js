window.examTitle = "23_팔마고_2학기_중간_고1_유사";

window.examDisplayTitle = "23_팔마고_2학기_중간_고1_유사";

window.examMeta = {
  "stem": "23_팔마고_2학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/2mid/23_팔마고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "subject": "수학(하)",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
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
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합의 뜻과 포함 관계 > 부분집합",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "부분집합",
      "부분집합 판정"
    ],
    "content": "집합 $A=\\{\\varnothing, 2, 3, \\{2, 3\\}\\}$에 대하여 다음 중 옳지 않은 것은? [3.7점]",
    "choices": [
      "$\\varnothing\\in A$",
      "$\\varnothing\\subset A$",
      "$\\{2, 3\\}\\notin A$",
      "$2\\in A$",
      "$\\{2, 3\\}\\subset A$"
    ],
    "answer": "③",
    "solution": "집합 $A$의 원소는 $\\varnothing, 2, 3, \\{2, 3\\}$이다. 공집합은 $A$의 원소이므로 $\\varnothing\\in A$이고, 공집합은 모든 집합의 부분집합이므로 $\\varnothing\\subset A$이다. $2, 3\\in A$이므로 $\\{2, 3\\}\\subset A$이며, $\\{2, 3\\}$ 자체도 $A$의 원소이므로 $\\{2, 3\\}\\in A$이다. 따라서 옳지 않은 것은 $\\{2, 3\\}\\notin A$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공집합과 집합을 원소로 갖는 집합에서 원소 관계와 부분집합 관계를 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "집합 $A=\\{\\varnothing, 2, 3, \\{2,3\\}\\}$의 네 원소를 확인해 $\\{2,3\\}\\in A$임을 밝히고 $\\{2,3\\}\\notin A$가 거짓임을 판별하는 방법",
    "decisiveStep": "원소 기호 $\\in$과 부분집합 기호 $\\subset$을 구별해 $\\{2,3\\}\\in A$임을 확인하는 단계",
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
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부분집합",
            "quote": "모든 집합의 부분집합",
            "evidenceType": "IMPLIED",
            "justification": "A의 원소 4개를 나열해 원소 기호와 부분집합 기호의 참·거짓을 판별하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임."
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
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "대응과 함수"
    ],
    "content": "집합 $X=\\{0, 2\\}$를 정의역으로 하는 두 함수 $f(x)=ax+b$, $g(x)=x^2+3$에 대하여 $f=g$일 때, 상수 $a, b$에 대하여 $ab$의 값은? [3.7점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$f=g$이므로 정의역 $X=\\{0, 2\\}$의 각 원소에서 두 함숫값이 같아야 한다. $x=0$을 대입하면 $b=3$이고, $x=2$를 대입하면 $2a+b=7$이므로 $2a=4$, 즉 $a=2$이다. 따라서 $ab=2\\cdot 3=6$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합 정의역에서 두 함수가 서로 같을 조건을 대입으로 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$f=g$ 조건에 따라 정의역 $X=\\{0,2\\}$의 각 원소에서 $f(0)=g(0), f(2)=g(2)$를 연립해 $a=2, b=3$을 구하는 방법",
    "decisiveStep": "$x=0$과 $x=2$를 두 함수식에 각각 대입해 상수 $b=3, a=2$를 구하는 단계",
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
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "함숫값",
            "quote": "두 함숫값이 같아야",
            "evidenceType": "IMPLIED",
            "justification": "정의역 원소 0과 2에서 f(x)=g(x) 등식을 세워 a, b를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임."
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
    "courseKey": "수학(하)",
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
    "content": "평행이동 $(x, y)\\mapsto(x+a, y+5)$에 의하여 점 $(4, -3)$이 점 $(1, b)$로 옮겨질 때, $a+b$의 값은? [3.7점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$x$좌표를 비교하면 $4+a=1$이므로 $a=-3$이다. $y$좌표를 비교하면 $-3+5=b$이므로 $b=2$이다. 따라서 $a+b=-3+2=-1$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점의 평행이동 관계식에서 미지수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "평행이동 $(x,y)\\mapsto(x+a, y+5)$에 의해 $(4,-3)$이 $(1,b)$로 옮겨지므로 $4+a=1, -3+5=b$를 풀어 $a+b=-1$을 구하는 방법",
    "decisiveStep": "$x$좌표 식 $4+a=1$과 $y$좌표 식 $-3+5=b$를 비교해 $a=-3, b=2$를 구하는 단계",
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
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "좌표",
            "quote": "$x$좌표를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "평행이동 변환식의 x성분과 y성분을 각각 대입 비교해 a와 b를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-04)로 이동한 단원임."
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
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "일대일함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에서 $X$로의 함수의 개수를 $p$, 일대일대응의 개수를 $q$, 상수함수의 개수를 $r$이라 할 때, $p+q+r$의 값은? [3.7점]",
    "choices": [
      "$276$",
      "$280$",
      "$282$",
      "$284$",
      "$292$"
    ],
    "answer": "④",
    "solution": "집합 $X$의 원소가 $4$개이므로 함수의 개수는 $p=4^4=256$, 일대일대응의 개수는 $q=4!=24$, 상수함수의 개수는 $r=4$이다. 따라서 $p+q+r=256+24+4=284$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합에서 함수, 일대일대응, 상수함수의 개수를 각각 세어 더하는 문항이다.",
    "level": "하",
    "primaryMethod": "원소 $4$개 집합 $X=\\{1,2,3,4\\}$에서 $X$로의 함수 $4^4=256$, 일대일대응 $4!=24$, 상수함수 $4$개를 각각 계산해 합 $284$를 구하는 방법",
    "decisiveStep": "세 종류 함수 개수를 중복순열 $4^4$, 순열 $4!$, 상수값 선택 $4$로 구분해 합산하는 단계",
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
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "상수함수",
            "quote": "상수함수의 개수를 $r$",
            "evidenceType": "IMPLIED",
            "justification": "정의역과 공역 원소 수 4에 대해 함수, 일대일대응, 상수함수 개수를 각각 계산해 합하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임."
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
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산 > 교집합과 합집합",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "교집합과 합집합",
      "집합 연산"
    ],
    "content": "두 집합 $A=\\{1, 2, a^2-3a\\}$, $B=\\{1, a, a+2\\}$에 대하여 $A\\cap B=\\{1, 4\\}$가 되도록 하는 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$6$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "②",
    "solution": "$4\\in A\\cap B$이므로 $4\\in A$에서 $a^2-3a=4$, 즉 $(a-4)(a+1)=0$이므로 $a=4$ 또는 $a=-1$이다. $a=-1$이면 $B=\\{1, -1, 1\\}=\\{-1, 1\\}$로 $4\\notin B$이고, $a=4$이면 $A=\\{1, 2, 4\\}$, $B=\\{1, 4, 6\\}$으로 $A\\cap B=\\{1, 4\\}$를 만족한다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집합의 교집합 원소 조건으로 이차방정식을 풀고 $A\\cap B$가 일치하는 상수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$A\\cap B=\\{1,4\\}$에서 $4\\in A$이므로 $a^2-3a=4$를 풀어 얻은 $a=4, -1$ 중 $B$에도 $4$가 속하는 $a=4$를 선택하는 방법",
    "decisiveStep": "이차방정식 $a^2-3a-4=0$의 근 $4, -1$을 집합 $B$에 대입해 교집합 조건을 검증하는 단계",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 연산",
      "l3": "교집합과 합집합",
      "l4": "집합 연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_OPERATION",
      "templateKey": "TPL_DIRECT_MIXED_OPERATION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "인수분해",
            "quote": "$(a-4)(a+1)=0$",
            "evidenceType": "IMPLIED",
            "justification": "4∈A에서 이차방정식을 인수분해해 a=4,-1을 구하고 B의 원소와 대조해 a=4를 확정하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임."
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
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제 > 증명",
    "tags": [
      "집합과 명제",
      "명제",
      "증명",
      "귀류법"
    ],
    "content": "다음은 $\\sqrt{3}$이 유리수가 아님을 증명한 것이다. (가), (나), (다)에 알맞은 말을 순서대로 고른 것은? [3.8점]\n\n\n$\\sqrt{3}$을 유리수라고 가정하면 $\\sqrt{3}=\\dfrac{q}{p}$ ($p, q$는 (가)인 정수이다.) 양변을 제곱하면 $3p^2=q^2$이므로 $q$는 (나)이다. 따라서 $p$도 (다)이므로 이는 (가)에 모순이다.",
    "choices": [
      "양수, $3$의 배수, 짝수",
      "음수, 짝수, 홀수",
      "서로소, $3$의 배수, $3$의 배수",
      "서로소, 짝수, 짝수",
      "서로소, 홀수, $3$의 배수"
    ],
    "answer": "③",
    "solution": "$\\sqrt{3}=\\dfrac{q}{p}$로 놓을 때 $p, q$는 서로소((가))인 정수이다. $3p^2=q^2$이므로 $q^2$이 $3$의 배수이고, 따라서 $q$는 $3$의 배수((나))이다. $q=3m$으로 놓으면 $3p^2=9m^2 \\implies p^2=3m^2$이므로 $p$도 $3$의 배수((다))가 되어 서로소라는 가정에 모순이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "귀류법을 이용해 $\\sqrt{3}$이 무리수임을 증명하는 과정의 빈칸을 채우는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{3}$이 유리수라고 가정해 서로소인 $p,q$에서 $3p^2=q^2$이 되므로 $q, p$가 모두 $3$의 배수가 되는 모순을 빈칸으로 추론하는 방법",
    "decisiveStep": "유리수 기약분수 가정 조건 '서로소'와 $3p^2=q^2$에서 $q, p$가 모두 '$3$의 배수'임을 찾는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "서로소",
            "quote": "$p, q$는 (가)인 정수",
            "evidenceType": "IMPLIED",
            "justification": "기약분수 가정의 서로소 조건과 제곱 등식 3p^2=q^2의 3의 배수 성질로 모순을 채웠다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임."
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
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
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
    "content": "직선 $y=2x-3$을 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $a$만큼 평행이동하면 이차함수 $y=-x^2+2x+4$의 그래프와 접한다. 상수 $a$의 값은? [4.3점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "직선 $y=2x-3$을 $x$축 방향으로 $3$, $y$축 방향으로 $a$만큼 평행이동하면 $y-a=2(x-3)-3$, 즉 $y=2x+a-9$이다. 이 직선이 $y=-x^2+2x+4$에 접하므로 연립하면 $2x+a-9=-x^2+2x+4 \\implies x^2+a-13=0$이다. 중근을 가져야 하므로 판별식이 $0$, 즉 $-4(a-13)=0$에서 $a=13$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 평행이동과 이차함수 그래프의 접선 조건을 판별식으로 연립해 미정계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "직선 $y=2x-3$을 $(3,a)$만큼 평행이동한 $y=2x+a-9$를 포물선 $y=-x^2+2x+4$와 연립해 판별식 $D=0$으로 $a=13$을 구하는 방법",
    "decisiveStep": "평행이동한 직선과 이차함수를 연립한 $x^2+a-13=0$의 판별식 조건 $a-13=0$을 푸는 단계",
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
    "crossConceptKeys": [
      "CC_QUADRATIC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식이 $0$",
            "evidenceType": "IMPLIED",
            "justification": "평행이동한 직선식을 구해 포물선식과 연립한 뒤 판별식 D=0 조건을 풀었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-04)로 이동한 단원임."
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제 > 증명",
    "tags": [
      "집합과 명제",
      "명제",
      "증명",
      "귀류법"
    ],
    "content": "다음 빈칸 (가), (나), (다)에 순서대로 알맞은 것을 고른 것은? [4.3점]\n\n\n$n$이 자연수일 때, 명제 '$n^2$이 $3$의 배수이면 $n$도 $3$의 배수이다.'의 대우 '$n$이 $3$의 배수가 아니면 $n^2$도 $3$의 배수가 아니다.'가 참임을 보이자. $n=$ (가) 또는 (나) ($k$는 음이 아닌 정수)로 나타낼 수 있으므로 $n^2=$(가)$^2=3(3k^2+2k)+1$ 또는 $n^2=$(나)$^2=$(다) 따라서 $n^2$은 $3$의 배수가 아니다.",
    "choices": [
      "$3k+1$, $3k+2$, $3(3k^2+4k+1)+1$",
      "$3k+1$, $3k+2$, $3(3k^2+4k)+1$",
      "$3k+1$, $3k-2$, $3(3k^2-4k)+1$",
      "$3k-1$, $3k-2$, $3(3k^2-4k)+1$",
      "$3k-1$, $3k-2$, $3(3k^2-4k+1)+1$"
    ],
    "answer": "①",
    "solution": "$n=3k+1$((가))일 때 $n^2=3(3k^2+2k)+1$이고, $n=3k+2$((나))일 때 $n^2=9k^2+12k+4=3(3k^2+4k+1)+1$((다))이다. 두 경우 모두 $3$의 배수가 아니므로 대우가 참이고 원래 명제도 참이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수의 배수 명제를 대우를 이용하여 증명하는 과정의 빈칸을 추론하는 문항이다.",
    "level": "중",
    "primaryMethod": "대우 '$n$이 $3$의 배수가 아니면 $n^2$도 $3$의 배수가 아니다.'에서 $n=3k+1$과 $n=3k+2$의 제곱을 전개해 $3(3k^2+4k+1)+1$을 채우는 방법",
    "decisiveStep": "나머지가 $1, 2$인 정수 $3k+1, 3k+2$를 제곱해 $3$의 배수에 $1$을 더한 꼴로 묶는 단계",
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
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "자연수",
            "quote": "$n$이 자연수일 때",
            "evidenceType": "IMPLIED",
            "justification": "3의 배수가 아닌 자연수를 3k+1, 3k+2로 두고 각각 제곱해 3으로 나눈 나머지가 1임을 보였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임."
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합의 뜻과 포함 관계 > 집합의 포함 관계",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합의 포함 관계",
      "두 집합의 포함"
    ],
    "content": "실수 전체의 집합을 $\\mathbb{R}$이라 하자. 두 집합 $A=\\{x\\in\\mathbb{R}\\mid x^2-10x+21=0\\}$, $B=\\{x\\in\\mathbb{R}\\mid x^2-a<0\\}$에 대하여 $A, B$가 서로소일 때 자연수 $a$의 최댓값을 $m$, $A\\subset B$일 때 자연수 $a$의 최솟값을 $n$이라 하자. $m+n$의 값은? [4.5점]",
    "choices": [
      "$55$",
      "$57$",
      "$58$",
      "$59$",
      "$63$"
    ],
    "answer": "④",
    "solution": "$x^2-10x+21=(x-3)(x-7)=0$이므로 $A=\\{3, 7\\}$이고 $B=\\{x\\mid -\\sqrt{a}<x<\\sqrt{a}\\}$이다. $A, B$가 서로소이려면 $3\\notin B$여야 하므로 $\\sqrt{a}\\le 3$, 즉 $a\\le 9$에서 최댓값 $m=9$이다. $A\\subset B$이려면 $7\\in B$여야 하므로 $\\sqrt{a}>7$, 즉 $a>49$에서 최솟값 $n=50$이다. 따라서 $m+n=9+50=59$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 포함 관계 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합과 이차부등식 해집합의 서로소 조건 및 포함 조건에서 자연수 경계값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$A=\\{3, 7\\}$과 $B=(-\\sqrt{a}, \\sqrt{a})$가 서로소일 조건 $\\sqrt{a}\\le 3$ ($m=9$)과 $A\\subset B$일 조건 $\\sqrt{a}>7$ ($n=50$)을 구해 $m+n=59$를 구하는 방법",
    "decisiveStep": "두 원소 $3, 7$과 열린구간 $(-\\sqrt{a}, \\sqrt{a})$의 경계 등호 유무 $\\sqrt{a}\\le 3$, $\\sqrt{a}>7$을 구분하는 단계",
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
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "이차부등식",
            "quote": "$B=\\{x\\mid -\\sqrt{a}<x<\\sqrt{a}\\}$",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식을 풀어 A={3,7}을 구한 뒤 열린구간 B와의 서로소 및 포함 경계조건을 풀었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임."
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "합성함수 계산"
    ],
    "content": "정의역 $X=\\{0,1,\\ldots,9\\}$에 대하여 함수 $f(x)$의 값을 $3x$를 $10$으로 나눈 나머지라고 정의하자. 또한 $f^1(x)=f(x)$, $f^{n+1}(x)=(f\\circ f^n)(x)$ ($n$은 자연수)로 정의할 때, $f^{100}(2)$의 값은? [4.5점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$f(2)=6$, $f(6)=8$, $f(8)=4$, $f(4)=2$이므로 $2\\to 6\\to 8\\to 4\\to 2$가 반복되어 주기가 $4$이다. $100=4\\times 25$이므로 $f^{100}(2)=f^4(2)=2$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 연산으로 정의된 유한집합 함수의 거듭 합성 주기를 구해 함숫값을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "나머지 함수 $f(x)\\equiv 3x\\pmod{10}$에서 $2\\to 6\\to 8\\to 4\\to 2$의 주기 $4$를 찾아 $f^{100}(2)=2$를 구하는 방법",
    "decisiveStep": "$f(2)=6, f(6)=8, f(8)=4, f(4)=2$의 $4$-주기를 발견해 $100=4\\times 25$에 적용하는 단계",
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
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "함숫값",
            "quote": "$f(2)=6$, $f(6)=8$",
            "evidenceType": "IMPLIED",
            "justification": "2부터 시작해 함숫값을 순차 계산하여 주기 4를 찾고 100을 4로 나눈 나머지를 이용하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임."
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
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합의 연산 > 교집합과 합집합",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "교집합과 합집합",
      "원소 개수"
    ],
    "content": "전체집합 $U$의 두 부분집합 $A, B$에 대하여 $n(U)=35$, $n(A)=17$, $n(B)=22$일 때, $n(B-A)$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값은? [4.5점]",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "③",
    "solution": "$n(B-A)=n(B)-n(A\\cap B)=22-n(A\\cap B)$이다. $n(A\\cap B)$의 최솟값은 $17+22-35=4$이고 최댓값은 $\\min(17, 22)=17$이다. 따라서 $n(B-A)$의 최댓값은 $M=22-4=18$, 최솟값은 $m=22-17=5$이다. 그러므로 $M+m=18+5=23$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체집합과 두 부분집합의 크기가 주어졌을 때 차집합 원소 수의 최댓값과 최솟값의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$n(B-A)=22-n(A\\cap B)$에서 교집합의 범위 $4\\le n(A\\cap B)\\le 17$을 구해 $M=18, m=5$의 합 $23$을 구하는 방법",
    "decisiveStep": "교집합 원소 수의 최솟값 $17+22-35=4$와 최댓값 $\\min(17,22)=17$을 구해 $n(B-A)$ 범위를 결정하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "교집합",
            "quote": "$n(A\\cap B)$의 최솟값",
            "evidenceType": "IMPLIED",
            "justification": "n(B-A)=22-n(A∩B)로 바꾼 뒤 교집합 크기의 상한과 하한을 대입해 M과 m을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임."
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제 > 필요조건·충분조건",
    "tags": [
      "집합과 명제",
      "명제",
      "필요조건·충분조건",
      "조건 관계"
    ],
    "content": "조건 $p, q, r, s, t$에 대하여 $p$는 $q$의 충분조건, $q$는 $r$의 충분조건, $r$은 $s$의 필요조건, $\\sim r$은 $\\sim t$의 필요조건, $t$는 $p$의 충분조건일 때, $p, q, s, t$ 중 주어진 조건만으로 반드시 $r$과 필요충분조건이 되는 것의 개수는? [4.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "조건 관계를 화살표로 나타내면 $p\\Rightarrow q$, $q\\Rightarrow r$, $s\\Rightarrow r$, $\\sim t\\Rightarrow\\sim r$ (대우 $r\\Rightarrow t$), $t\\Rightarrow p$이다. 따라서 $r\\Rightarrow t\\Rightarrow p\\Rightarrow q\\Rightarrow r$의 순환이 성립하므로 $p, q, t$는 $r$과 필요충분조건이다. 한편 $s$는 $s\\Rightarrow r$만 주어져 있으므로 항상 필요충분조건이라 할 수 없다. 그러므로 구하는 개수는 $3$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요조건·충분조건 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 조건 사이의 필요·충분조건을 화살표 추론망으로 연결해 필요충분조건 개수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "화살표 관계 $p\\Rightarrow q\\Rightarrow r$과 대우 $r\\Rightarrow t$, $t\\Rightarrow p$를 연결해 순환 고리 $r\\Rightarrow t\\Rightarrow p\\Rightarrow q\\Rightarrow r$로 $p, q, t$ $3$개를 찾는 방법",
    "decisiveStep": "$\\sim r$이 $\\sim t$의 필요조건을 대우 $r\\Rightarrow t$로 바꾸어 4개 조건의 순환 동치 고리를 완성하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대우",
            "quote": "(대우 $r\\Rightarrow t$)",
            "evidenceType": "IMPLIED",
            "justification": "각 조건 관계를 화살표와 대우로 정리해 r과 양방향 순환을 이루는 조건 3개를 찾았다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임."
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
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
    "content": "두 점 $A(0, 5)$, $B(2, 1)$과 직선 $y=-2x$ 위의 점 $P$에 대하여 $\\overline{AP}+\\overline{BP}$의 최솟값은? [5점]",
    "choices": [
      "$2\\sqrt{10}$",
      "$\\sqrt{39}$",
      "$\\sqrt{38}$",
      "$\\sqrt{37}$",
      "$6$"
    ],
    "answer": "①",
    "solution": "점 $A(0, 5)$를 직선 $y=-2x$에 대하여 대칭이동한 점을 $A_1$이라 하자. $A$를 지나고 $y=-2x$에 수직인 직선의 방정식은 $y=\\dfrac{1}{2}x+5$이다. 두 직선의 교점은 $\\dfrac{1}{2}x+5=-2x \\implies H(-2, 4)$이므로 대칭점 $A_1=2H-A=(-4, 3)$이다. 따라서 $\\overline{AP}+\\overline{BP}=\\overline{A_1P}+\\overline{BP}\\ge \\overline{A_1B}=\\sqrt{(2-(-4))^2+(1-3)^2}=\\sqrt{36+4}=2\\sqrt{10}$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기가 $\\pm 1$이 아닌 직선에 대한 점의 대칭이동과 두 점 거리로 최단 경로 길이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "점 $A(0,5)$를 직선 $y=-2x$에 대칭이동한 점 $A_1(-4,3)$을 수직·중점 조건으로 구하고 두 점 사이의 거리 $\\overline{A_1 B}=2\\sqrt{10}$을 구하는 방법",
    "decisiveStep": "직선 $y=-2x$와 수선 $y=\\dfrac{1}{2}x+5$의 교점 $(-2,4)$를 중점으로 $A_1(-4,3)$을 구하는 단계",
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
    "crossConceptKeys": [
      "CC_TWO_POINT_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대칭이동",
            "quote": "대칭이동한 점을 $A_1$",
            "evidenceType": "IMPLIED",
            "justification": "직선 y=-2x에 수직인 수선의 발 H를 구해 대칭점 A1(-4,3)을 찾고 거리 A1B를 계산하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-04)로 이동한 단원임."
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제 > 명제와 조건",
    "tags": [
      "집합과 명제",
      "명제",
      "명제와 조건",
      "명제의 참·거짓"
    ],
    "content": "공집합이 아닌 전체집합 $U$에 대하여 조건 $p$의 진리집합을 $P$라 할 때, 〈보기〉 중 항상 옳은 것만을 있는 대로 고른 것은? [5점]\n\n\nㄱ. $P=U$이면 '모든 $x$에 대하여 $p$이다'는 참이다. ㄴ. $P\\ne\\varnothing$이면 '모든 $x$에 대하여 $p$이다'는 거짓이다. ㄷ. $P=U$이면 '어떤 $x$에 대하여 $\\sim p$이다'는 거짓이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. $P=U$이면 전체집합의 모든 원소가 조건 $p$를 만족하므로 참이다. ㄴ. $P\\ne\\varnothing$이어도 $P=U$일 수 있으므로 반드시 거짓인 것은 아니다. ㄷ. $P=U$이면 $\\sim p$의 진리집합은 $P^C=\\varnothing$이므로 '어떤 $x$에 대하여 $\\sim p$이다'는 거짓이다. 따라서 항상 옳은 것은 ㄱ, ㄷ이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진리집합 조건 $P=U$, $P\\ne\\varnothing$에 따른 전칭명제와 존재명제의 참·거짓을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "진리집합 $P$와 전체집합 $U$의 관계로 전칭명제·존재명제의 참·거짓을 판정해 $P\\ne\\varnothing$인 반례 경우를 배제하고 ㄱ, ㄷ을 고르는 방법",
    "decisiveStep": "$P\\ne\\varnothing$이더라도 $P=U$일 수 있어 '모든 $x$에 대하여 $p$'가 반드시 거짓은 아님을 가려내는 단계",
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
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "명제",
            "quote": "'모든 $x$에 대하여 $p$이다'",
            "evidenceType": "IMPLIED",
            "justification": "진리집합 P=U와 P≠∅ 조건을 전칭명제와 존재명제의 정의에 대입해 판별하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임."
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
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
    "content": "기울기가 $2$인 직선 $l$이 원 $x^2+y^2=40$과 제$2$사분면의 점 $A$, 제$3$사분면의 점 $B$에서 만나고 $\\overline{AB}=4\\sqrt{5}$이다. 직선 $OA$와 원이 만나는 점 중 $A$가 아닌 점을 $C$라 하고, 점 $C$를 지나고 $x$축과 평행한 직선이 $l$과 만나는 점을 $D$라 할 때, $\\overline{OD}$의 길이는? (단, $O$는 원점) [5점]",
    "choices": [
      "$11$",
      "$10$",
      "$9$",
      "$8$",
      "$7$"
    ],
    "answer": "②",
    "solution": "직선 $l$을 $y=2x+k$ ($2x-y+k=0$)라 두고 원점 $O$에서 $l$까지의 거리를 $d$라 하자. 반지름 $\\sqrt{40}$과 현의 절반 $2\\sqrt{5}$가 직각삼각형을 이루어 $d^2+(2\\sqrt{5})^2=40 \\implies d=2\\sqrt{5}$이다. $\\dfrac{|k|}{\\sqrt{5}}=2\\sqrt{5}$에서 $|k|=10$이고 제$2$, $3$사분면에서 만나므로 $k=10$, 즉 $l: y=2x+10$이다. 원 $x^2+(2x+10)^2=40$을 풀면 $x=-2, -6$이므로 제$2$사분면의 점은 $A(-2, 6)$이다. 직선 $OA$의 반대편 점은 $C(2, -6)$이고, $y=-6$과 $l: y=2x+10$의 교점은 $D(-8, -6)$이다. 따라서 $\\overline{OD}=\\sqrt{(-8)^2+(-6)^2}=10$이고 정답은 ②이다.",
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 현의 길이 조건으로 직선 방정식을 확정하고 지름의 반대편 끝점과 수평선의 교점까지 원점 거리를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "원 $x^2+y^2=40$의 반지름 $\\sqrt{40}$과 현 $\\overline{AB}=4\\sqrt{5}$로 중심-직선 거리 $d=2\\sqrt{5}$를 구해 $l: y=2x+10$을 찾고 교점 $A, C, D$를 구해 $\\overline{OD}=10$을 구하는 방법",
    "decisiveStep": "피타고라스 정리 $d^2+(2\\sqrt{5})^2=40$으로 직선 $y=2x+10$을 확정한 뒤 원점 대칭점 $C(2,-6)$과 교점 $D(-8,-6)$을 구하는 단계",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_CHORD_LENGTH",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [
      "CC_POINT_TO_LINE_DISTANCE",
      "CC_TWO_POINT_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형을 이루어",
            "evidenceType": "IMPLIED",
            "justification": "현의 길이와 반지름으로 직각삼각형을 만들어 거리 d를 구하고 교점 A, C, D 좌표를 차례로 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-03)로 이동한 단원임.",
    "image": "assets/images/23_팔마고_2학기_중간_고1_유사/q15-problem.svg",
    "imageAlt": "길이가 4√5인 현 AB를 포함한 직선은 기울기가 2이다. 직선 OA가 원과 다시 만나는 점 C를 지나는 수평선이 직선 AB와 D에서 만난다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_팔마고_2학기_중간_고1_유사/q15-problem.plan.json",
    "solutionImage": "assets/images/23_팔마고_2학기_중간_고1_유사/q15-solution.svg",
    "solutionImageAlt": "직선 y=2x+10과 원의 교점 A, B 및 원점 반대편 C를 나타내며 D를 원점과 이어 거리 계산을 보여 준다.",
    "solutionImageCaption": "직선과 원에서 좌표를 구해 선분 OD의 길이를 계산한다.",
    "solutionImageSize": "full",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_팔마고_2학기_중간_고1_유사/q15-solution.plan.json"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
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
    "content": "두 원 $C_1: (x-3)^2+(y-9)^2=4$, $C_2: (x-6)^2+(y-3)^2=1$과 직선 $y=x$가 있다. 점 $A$는 원 $C_1$ 위에 있고, 점 $B$는 원 $C_2$ 위에 있다. 점 $P$는 $y=x$ 위에 있고, 점 $Q$는 $y$축 위에 있을 때, $\\overline{AP}+\\overline{PQ}+\\overline{QB}$의 최솟값은? (단, 세 점 $A, P, Q$는 서로 다른 점이다.) [5점]",
    "choices": [
      "$13$",
      "$12$",
      "$11$",
      "$10$",
      "$9$"
    ],
    "answer": "②",
    "solution": "점 $A$를 직선 $y=x$에 대칭이동한 점을 $A_1$, 점 $B$를 $y$축에 대칭이동한 점을 $B_1$이라 하면 $\\overline{AP}+\\overline{PQ}+\\overline{QB}=\\overline{A_1P}+\\overline{PQ}+\\overline{QB_1}\\ge \\overline{A_1B_1}$이다. $A_1$이 움직이는 원의 중심은 $(9, 3)$, 반지름은 $2$이고, $B_1$이 움직이는 원의 중심은 $(-6, 3)$, 반지름은 $1$이다. 두 중심 사이의 거리는 $9-(-6)=15$이므로 두 원 위의 점 사이의 최솟거리는 $15-2-1=12$이다. 실제로 최단점 $A_1(7, 3)$과 $B_1(-5, 3)$을 잇는 선분은 $y=x$와 $P(3, 3)$에서, $y$축과 $Q(0, 3)$에서 만나 조건을 만족한다. 따라서 최솟값은 $12$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 원 위의 동점과 직선 $y=x$, $y$축 위 경유점을 잇는 경로의 최솟값을 대칭이동으로 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "원 $C_1$을 $y=x$에 대칭이동한 원(중심 $(9,3)$, 반지름 $2$)과 $C_2$를 $y$축에 대칭이동한 원(중심 $(-6,3)$, 반지름 $1$) 사이의 최소 거리 $15-2-1=12$를 구하는 방법",
    "decisiveStep": "두 원 위 점의 꺾은선 거리를 대칭이동한 두 원 위의 점 사이 최단거리(중심 거리$-$반지름 합)로 바꾸는 단계",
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
    "crossConceptKeys": [
      "CC_TWO_POINT_DISTANCE"
    ],
    "conditionKeys": [
      "COND_DISTINCT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대칭이동",
            "quote": "대칭이동한 점을 $A_1$",
            "evidenceType": "IMPLIED",
            "justification": "C1을 y=x, C2를 y축에 대칭이동해 두 원의 중심 거리에서 반지름 합을 빼 최단거리를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-03, H22-C2-04)로 이동한 단원임."
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산 > 교집합과 합집합",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "교집합과 합집합",
      "집합 연산"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 자연수}\\}$의 부분집합 $A$의 원소의 개수가 $4$이고, 모든 원소의 합은 $23$이다. 상수 $k$에 대하여 $B=\\{x\\mid x+k\\in A\\}$가 다음 조건을 만족시킨다.\n\n\n(가) $A\\cap B=\\{5, 6\\}$ (나) $A\\cup B$의 모든 원소의 합은 $39$이다.\n\n\n집합 $B$의 모든 원소의 합을 $m$이라 할 때, $k+m$의 값은? [5.5점]",
    "choices": [
      "$24$",
      "$25$",
      "$26$",
      "$27$",
      "$28$"
    ],
    "answer": "③",
    "solution": "$5, 6\\in B$이므로 $5+k, 6+k\\in A$이다. (i) $k=0$이면 $B=A$가 되어 $n(A\\cap B)=4\\ne 2$로 모순이다. (ii) $k>1$이면 서로 다른 네 자연수 $5, 6, 5+k, 6+k\\in A$의 합이 $22+2k\\ge 26>23$으로 모순이다. (iii) $k=1$이면 $5, 6, 7\\in A$이고 남은 원소가 $23-18=5$로 중복되어 모순이다. 따라서 $k<0$이다. 그러면 $A$의 각 원소 $a$에 대하여 $a-k\\in U$이므로 $n(B)=4$이고 $m=23-4k$이다. $A\\cup B$의 원소 합은 $23+m-(5+6)=39$이므로 $m=27$이고 $23-4k=27 \\implies k=-1$이다. (실제로 $A=\\{4, 5, 6, 8\\}, B=\\{5, 6, 7, 9\\}$로 모든 조건이 성립한다.) 따라서 $k+m=-1+27=26$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 집합 $B=A-k$와 교집합·합집합 원소 합 조건을 결합해 상수 $k$와 집합 $B$ 원소 합을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$k=0$, $k>0$의 모순을 먼저 배제하고 $k<0$일 때 $n(B)=4$, $m=23-4k$와 합집합의 원소 합 $39=23+m-11$을 연립해 $k=-1, m=27$을 구하는 방법",
    "decisiveStep": "$5, 6\\in B$에서 $5+k, 6+k\\in A$를 유도해 $k\\ge 0$을 모두 배제하고 $k=-1$로 유일 확정하는 단계",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 연산",
      "l3": "교집합과 합집합",
      "l4": "집합 연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_OPERATION",
      "templateKey": "TPL_DIRECT_MIXED_OPERATION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "교집합",
            "quote": "$A\\cap B=\\{5, 6\\}$",
            "evidenceType": "IMPLIED",
            "justification": "k=0과 k>0의 모순을 먼저 보인 뒤 k<0에서 m=23-4k와 합집합 원소 합 39를 연립하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임."
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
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
    "content": "중심이 직선 $y=x$ 위에 있고 반지름이 $r$인 원 $C$가 있다. 중심이 원 $C$ 위에 있고 반지름이 $2$인 원 중에서 다음 조건을 만족시키는 중심이 서로 다른 원의 개수는 $4$개이다.\n\n\n원을 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $m$만큼 평행이동한 원이 $x$축과 $y$축에 동시에 접하도록 하는 실수 $m$의 값이 $1$개 이상 존재한다.\n\n\n원 $C$의 반지름 $r$에 대하여 $r^2$의 값은? [5.5점]",
    "choices": [
      "$4$",
      "$6$",
      "$7$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "반지름이 $2$인 원의 중심을 $(x, y)$라 하면 $(m, m)$만큼 평행이동한 중심 $(x+m, y+m)$이 두 좌표축에 동시에 접하려면 $|x+m|=|y+m|=2$여야 한다. 두 식을 빼면 $x-y$는 $0, 4, -4$ 중 하나이므로 중심 $(x, y)$는 세 직선 $y=x$, $y=x-4$, $y=x+4$ 위에 놓인다. 원 $C$의 중심이 $y=x$ 위에 있으므로 원 $C$와 $y=x$의 교점은 항상 $2$개이다. 바깥 두 직선 $y=x\\pm 4$는 원 $C$의 중심에서 각각 $\\dfrac{4}{\\sqrt{2}}=2\\sqrt{2}$만큼 떨어져 있으므로, 전체 교점이 $4$개가 되려면 원 $C$가 바깥 두 직선에 각각 접해야 한다. 따라서 $r=2\\sqrt{2}$이고 $r^2=8$이며 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 후 두 좌표축에 동시에 접하는 원의 중심 조건을 세 평행 직선과 원의 교점 개수 문제로 환원하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "반지름 $2$인 원이 $(m,m)$ 평행이동으로 두 축에 접할 조건 $|x+m|=|y+m|=2$를 세 직선 $y=x, y=x\\pm 4$로 바꾸어 원 $C$와의 교점이 $4$개가 되는 $r=2\\sqrt{2}$를 구하는 방법",
    "decisiveStep": "중심 자취 조건을 세 직선 $y=x, y=x-4, y=x+4$로 해석해 바깥 두 직선에 접할 때 교점이 $4$개임을 판별하는 단계",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 접선",
      "l4": "기울기가 주어진 접선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_TANGENT",
      "templateKey": "TM_TANGENT_GIVEN_SLOPE",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENCY"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "평행이동",
            "quote": "평행이동한 원이",
            "evidenceType": "IMPLIED",
            "justification": "두 축 동시접 조건을 세 직선 y=x, y=x±4로 변환해 원 C와 총 4점에서 만나는 반지름을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-03, H22-C2-04)로 이동한 단원임."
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합의 뜻과 포함 관계 > 부분집합",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "부분집합",
      "부분집합의 개수"
    ],
    "content": "[서술형 1] 집합 $A=\\{x\\mid x\\text{는 } 30\\text{의 양의 약수}\\}$를 원소나열법으로 나타내고, 집합 $A$의 진부분집합의 개수를 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$A=\\{1, 2, 3, 5, 6, 10, 15, 30\\}$, $255$개",
    "solution": "$30$의 양의 약수는 $1, 2, 3, 5, 6, 10, 15, 30$이므로 원소나열법으로 나타내면 $A=\\{1, 2, 3, 5, 6, 10, 15, 30\\}$이다. 집합 $A$의 원소가 $8$개이므로 부분집합의 개수는 $2^8=256$개이고, 진부분집합은 자기 자신 $A$를 제외한 것이므로 $256-1=255$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건제시법 집합을 원소나열법으로 나타내고 진부분집합의 개수를 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$30$의 양의 약수 $8$개를 원소나열법으로 구하고 진부분집합의 개수 $2^8-1=255$를 계산하는 방법",
    "decisiveStep": "원소 개수 $n(A)=8$을 구한 뒤 자기 자신을 제외한 진부분집합 $2^8-1$을 계산하는 단계",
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
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "약수",
            "quote": "$30$의 양의 약수는",
            "evidenceType": "IMPLIED",
            "justification": "30의 양의 약수 8개를 나열하고 부분집합 개수에서 자기 자신 1개를 빼서 진부분집합 개수를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임."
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
    "courseKey": "수학(하)",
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
    "content": "[서술형 2] 원 $x^2+y^2-4x-8y+16=0$을 직선 $ax+by-5=0$에 대하여 대칭이동한 원의 방정식이 $x^2+y^2-12x+4y+c=0$일 때, 상수 $a, b, c$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$a=2$, $b=-3$, $c=36$",
    "solution": "$x^2+y^2-4x-8y+16=(x-2)^2+(y-4)^2-4=0 \\implies (x-2)^2+(y-4)^2=4$이므로 중심은 $(2, 4)$, 반지름은 $2$이다. 대칭이동한 원 $x^2+y^2-12x+4y+c=(x-6)^2+(y+2)^2-40+c=0$의 중심은 $(6, -2)$이다. 두 중심을 잇는 선분의 중점은 $(4, 1)$이고 기울기는 $\\dfrac{-2-4}{6-2}=-\\dfrac{3}{2}$이므로, 대칭축의 방정식은 기울기가 $\\dfrac{2}{3}$이고 $(4, 1)$을 지나는 $y-1=\\dfrac{2}{3}(x-4)$, 즉 $2x-3y-5=0$이다. 따라서 $a=2$, $b=-3$이다. 또한 대칭이동해도 반지름은 $2$로 같으므로 $40-c=4 \\implies c=36$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 직선 대칭이동에서 두 중심의 수직이등분선 조건과 반지름 불변 조건으로 미정계수를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "원 $(x-2)^2+(y-4)^2=4$의 중심 $(2,4)$와 대칭된 원의 중심 $(6,-2)$의 중점 $(4,1)$·수직이등분선으로 $a=2, b=-3$을 구하고 반지름 일치로 $c=36$을 구하는 방법",
    "decisiveStep": "두 원의 중심을 잇는 선분의 수직이등분선 $2x-3y-5=0$을 구해 $a, b$를 찾고 반지름 $2$ 유지 조건으로 $c$를 구하는 단계",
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
    "crossConceptKeys": [
      "CC_LINE_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대칭이동",
            "quote": "대칭축의 방정식",
            "evidenceType": "IMPLIED",
            "justification": "두 원의 중심을 잇는 선분의 수직이등분선으로 직선 계수를 구하고 반지름 보존으로 c를 확정하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-04)로 이동한 단원임."
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제 > 증명",
    "tags": [
      "집합과 명제",
      "명제",
      "증명",
      "절대부등식 증명"
    ],
    "content": "[서술형 3] $a>0$, $b>0$일 때, 부등식 $\\sqrt{ab}\\ge\\dfrac{2ab}{a+b}$가 성립함을 증명하시오. (단, 등호 성립 조건도 명시하시오.) [4점]",
    "choices": [],
    "answer": "증명 (등호는 $a=b$일 때 성립)",
    "solution": "$a>0$, $b>0$이므로 $a+b>0$, $\\sqrt{ab}>0$이다. $\\sqrt{ab}-\\dfrac{2ab}{a+b}=\\dfrac{\\sqrt{ab}(a+b-2\\sqrt{ab})}{a+b}=\\dfrac{\\sqrt{ab}(\\sqrt{a}-\\sqrt{b})^2}{a+b}\\ge 0$이다. 따라서 $\\sqrt{ab}\\ge\\dfrac{2ab}{a+b}$가 성립하며, 등호는 $a=b$일 때 성립한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기하평균과 조화평균 사이의 절대부등식을 완전제곱식으로 증명하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "양수 조건 $a+b>0, \\sqrt{ab}>0$을 이용해 부등식 $\\sqrt{ab}\\ge\\dfrac{2ab}{a+b}$를 동치인 $(a+b)-2\\sqrt{ab}=(\\sqrt{a}-\\sqrt{b})^2\\ge 0$으로 변형해 증명하는 방법",
    "decisiveStep": "양변에 $a+b$를 곱해 $a+b\\ge 2\\sqrt{ab}$로 고치고 완전제곱식 $(\\sqrt{a}-\\sqrt{b})^2\\ge 0$을 보이는 단계",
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
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "양수",
            "quote": "$a+b>0$, $\\sqrt{ab}>0$",
            "evidenceType": "IMPLIED",
            "justification": "양변의 차를 통분한 뒤 분자를 완전제곱식 (√a-√b)^2으로 묶어 0 이상임을 증명하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임."
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROOF",
    "conceptClusterKey": "H15-SB-02-PROOF",
    "category": "명제 > 증명",
    "tags": [
      "집합과 명제",
      "명제",
      "증명",
      "절대부등식 증명"
    ],
    "content": "[서술형 4] 원 $x^2+y^2=10$ 위의 임의의 점 $P(x, y)$에 대하여 $x+3y$의 값을 $k$라고 하자. (1) 부등식 $(a^2+b^2)(x^2+y^2)\\ge(ax+by)^2$을 사용하여 $k$의 최댓값과 최솟값을 구하시오. [3점] (2) $x>0$, $y>0$일 때, $\\dfrac{A+B}{2}\\ge\\sqrt{AB}$를 사용하여 $k$의 최댓값과 최솟값을 구하시오. [3점]",
    "choices": [],
    "answer": "(1) 최댓값 $10$, 최솟값 $-10$ (2) 최댓값 $10$, 최솟값은 존재하지 않음",
    "solution": "(1) $a=1, b=3$을 대입하면 $(1^2+3^2)(x^2+y^2)\\ge(x+3y)^2$이므로 $10\\cdot 10\\ge k^2 \\implies -10\\le k\\le 10$이다. $(x, y)=(1, 3)$일 때 $k=10$, $(x, y)=(-1, -3)$일 때 $k=-10$이므로 최댓값은 $10$, 최솟값은 $-10$이다. (2) $x>0, y>0$일 때 $9x^2+y^2\\ge 2\\sqrt{9x^2 y^2}=6xy$이므로 $100-k^2=10(x^2+y^2)-(x+3y)^2=9x^2-6xy+y^2\\ge 0$이다. $k>0$이므로 $k\\le 10$이고 $(x, y)=(1, 3)$일 때 최댓값은 $10$이다. 한편 $x>0$, $y>0$일 때\n$k^2=(x+3y)^2=x^2+y^2+6xy+8y^2$\n$=10+6xy+8y^2>10$\n이므로 $k>\\sqrt{10}$이다.\n\n임의의 수 $c>\\sqrt{10}$을 잡고\n$0<t<\\min\\left(\\sqrt{10},\\dfrac{c-\\sqrt{10}}3\\right)$\n인 $t$를 택하자.\n점 $(x,y)=(\\sqrt{10-t^2},t)$는 원 위에 있고 두 좌표가 모두 양수이다.\n이 점에서는\n$k=\\sqrt{10-t^2}+3t<\\sqrt{10}+3t<c$\n이다.\n따라서 $\\sqrt{10}$보다 큰 어떤 수를 최솟값 후보로 잡아도 그보다 작은 $k$를 만들 수 있다.\n$\\sqrt{10}$ 자체는 가질 수 없으므로 최솟값은 존재하지 않는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코시-슈바르츠 부등식과 산술·기하평균 부등식의 적용 범위($x, y$ 부호 조건) 차이를 비교하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$x^2+y^2=10$ 위 점에 대해 (1) 코시-슈바르츠 부등식으로 $-10\\le k\\le 10$을 구하고 (2) $x,y>0$일 때 산술·기하평균으로 최댓값 $10$만 존재함을 구하는 방법",
    "decisiveStep": "$x>0, y>0$ 조건에서는 $x+3y>0$이고 $k\\to\\sqrt{10}$에 근접해 최솟값이 존재하지 않음을 구분하는 단계",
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
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_팔마고_2학기_중간_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "코시슈바르츠부등식",
            "quote": "$(1^2+3^2)(x^2+y^2)\\ge(x+3y)^2$",
            "evidenceType": "IMPLIED",
            "justification": "(1)에서는 코시-슈바르츠 부등식으로 ±10을 구하고, (2)에서는 양수 조건에서의 최댓값 10과 최솟값 부재를 구분하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임."
  }
];
