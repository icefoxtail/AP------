window.examTitle = "24_강남여고_2학기_중간_고1_유사";
window.examDisplayTitle = "24_강남여고_2학기_중간_고1_유사";

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 2.9,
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
      "정의역·공역·치역"
    ],
    "content": "함수 $y=x^2-3$에 대하여 정의역이 $\\{-2, -1, 0, 1, 2\\}$일 때, 치역은? [2.9점]",
    "choices": [
      "$\\{-2, -1, 1, 2\\}$",
      "$\\{-3, -2, 0, 1\\}$",
      "$\\{-3, -1, 1\\}$",
      "$\\{-2, 0, 1, 2\\}$",
      "$\\{-3, -2, 1\\}$"
    ],
    "answer": "⑤",
    "solution": "정의역의 각 원소에 대한 함숫값을 구하면 $x=\\pm 2 \\implies y=4-3=1$, $x=\\pm 1 \\implies y=1-3=-2$, $x=0 \\implies y=0-3=-3$이다. 따라서 치역은 $\\{-3, -2, 1\\}$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합 정의역의 각 원소를 함수식에 대입해 치역을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "이차함수 $y=x^2-3$에 정의역의 원소 $-2,-1,0,1,2$를 차례로 대입해 중복을 제거한 치역 $\\{-3,-2,1\\}$을 구하는 방법",
    "decisiveStep": "대입 결과 $1, -2, -3, -2, 1$에서 중복된 원소를 제외해 치역을 모으는 단계",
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
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "함숫값",
            "quote": "정의역의 각 원소에 대한 함숫값",
            "evidenceType": "IMPLIED",
            "justification": "정의역의 5개 원소를 대입해 함숫값을 구하고 중복 없이 치역을 모았다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-101",
    "subUnit": "함수의 뜻과 대응",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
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
    "content": "다음 중 명제이고 참인 것은? [3점]",
    "choices": [
      "무리수는 순환소수이다.",
      "정삼각형은 이등변삼각형이다.",
      "$3x-2>0$",
      "$0.01$은 $0$에 가까운 수이다.",
      "$15$는 $4$의 배수이다."
    ],
    "answer": "②",
    "solution": "명제는 참이나 거짓을 판별할 수 있는 문장이다. ① 무리수는 순환하지 않는 무한소수이므로 거짓인 명제이다. ④ '가까운'은 기준이 명확하지 않아 명제가 아니다. ③ $x$의 값에 따라 참·거짓이 달라지는 조건이다. ② 세 변의 길이가 같은 정삼각형은 두 변의 길이가 같으므로 이등변삼각형이다. 참인 명제이다. ⑤ $15$는 $4$의 배수가 아니므로 거짓인 명제이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "명제의 뜻과 참·거짓을 직접 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 문장 중 조건이나 주관적 표현을 제외하고 객관적으로 참인 명제 '정삼각형은 이등변삼각형이다.'를 판별하는 방법",
    "decisiveStep": "변수가 있는 조건과 기준이 불분명한 문장을 배제하고 참인 명제를 고르는 단계",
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
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "반례",
            "quote": "참이나 거짓을 판별할 수 있는 문장",
            "evidenceType": "IMPLIED",
            "justification": "각 문장이 명제인지 조건인지 구분하고 진리값을 판별하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임.",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-093",
    "subUnit": "명제와 진리집합",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.1,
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
    "content": "서로 다른 실수 $x,y,z$에 대하여 집합 $A=\\{x, y, \\{y, z\\}, \\varnothing\\}$에 관한 설명으로 옳은 것은? [3.1점]",
    "choices": [
      "$z \\in A$",
      "$\\{x\\} \\in A$",
      "$\\{x, y\\} \\in A$",
      "$\\{y, z\\} \\subset A$",
      "$\\{\\varnothing\\} \\subset A$"
    ],
    "answer": "⑤",
    "solution": "집합 $A$의 원소는 $x$, $y$, $\\{y, z\\}$, $\\varnothing$의 $4$개이다. ① $z$ 자체는 원소가 아니므로 $z\\notin A$이다. ② $\\{x\\}$는 원소가 아니라 부분집합이다. ③ $\\{x, y\\}$는 원소가 아니라 부분집합이다. ④ $z\\notin A$이므로 $\\{y, z\\}\\not\\subset A$이다. ⑤ $\\varnothing\\in A$이므로 $\\varnothing$을 원소로 갖는 집합 $\\{\\varnothing\\}$은 $A$의 부분집합이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합을 원소로 갖는 집합에서 원소 기호와 부분집합 기호를 구분하는 문항이다.",
    "level": "중",
    "primaryMethod": "집합 $A=\\{x, y, \\{y, z\\}, \\varnothing\\}$의 원소와 부분집합 기호 $\\in, \\subset$을 구분하여 $\\{\\varnothing\\}\\subset A$가 참임을 판별하는 방법",
    "decisiveStep": "원소 $\\varnothing\\in A$이므로 이를 원소로 갖는 집합 $\\{\\varnothing\\}$이 $A$의 부분집합임을 구별하는 단계",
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
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부분집합",
            "quote": "원소로 갖는 집합 $\\{\\varnothing\\}$은 $A$의 부분집합",
            "evidenceType": "IMPLIED",
            "justification": "집합 A의 네 원소를 나열해 원소 기호와 부분집합 기호의 참·거짓을 판별하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SET_ELEMENT_RELATION",
    "templateKey": "TPL_NESTED_SET_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-082",
    "subUnit": "집합의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "역함수 구하기"
    ],
    "content": "함수 $y=-\\dfrac{2}{3}x+\\dfrac{1}{3}$의 역함수를 구하면? [3.2점]",
    "choices": [
      "$y=-\\dfrac{3}{2}x+\\dfrac{1}{2}$",
      "$y=\\dfrac{3}{2}x-\\dfrac{1}{2}$",
      "$y=-\\dfrac{2}{3}x+\\dfrac{1}{2}$",
      "$y=\\dfrac{2}{3}x-\\dfrac{1}{3}$",
      "$y=-\\dfrac{3}{2}x-\\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "$x$와 $y$를 서로 바꾸면 $x=-\\dfrac{2}{3}y+\\dfrac{1}{3}$이다. 양변에 $3$을 곱하면 $3x=-2y+1 \\implies 2y=-3x+1 \\implies y=-\\dfrac{3}{2}x+\\dfrac{1}{2}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수의 식에서 $x, y$를 교환해 역함수의 식을 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "일차함수 $y=-\\frac{2}{3}x+\\frac{1}{3}$에서 $x$와 $y$를 바꾼 뒤 $y$에 대하여 정리해 역함수 $y=-\\frac{3}{2}x+\\frac{1}{2}$을 구하는 방법",
    "decisiveStep": "$x=-\\frac{2}{3}y+\\frac{1}{3}$의 양변을 정리해 $y=-\\frac{3}{2}x+\\frac{1}{2}$로 푸는 단계",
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
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "역함수",
            "quote": "$x$와 $y$를 서로 바꾸면",
            "evidenceType": "NAMED",
            "justification": "x와 y의 자리를 바꾼 뒤 y에 관해 정리하여 역함수를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM",
    "rpmPrimaryRecordId": "H1-RPM-104",
    "subUnit": "역함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.4,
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
    "content": "도형의 방정식 $3x+4y-5=0$을 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $2$만큼 평행이동한 도형의 방정식은? [3.4점]",
    "choices": [
      "$3x+4y-2=0$",
      "$3x+4y-6=0$",
      "$3x+4y-10=0$",
      "$3x+4y+2=0$",
      "$3x+4y+10=0$"
    ],
    "answer": "③",
    "solution": "원래 식에 $x$ 대신 $x+1$, $y$ 대신 $y-2$를 대입하면 $3(x+1)+4(y-2)-5=0 \\implies 3x+3+4y-8-5=0 \\implies 3x+4y-10=0$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 방정식의 평행이동 공식을 적용하는 문항이다.",
    "level": "중",
    "primaryMethod": "직선 $3x+4y-5=0$을 $x$축 방향으로 $-1$, $y$축 방향으로 $2$만큼 평행이동하기 위해 $x\\mapsto x+1$, $y\\mapsto y-2$를 대입해 정리하는 방법",
    "decisiveStep": "방정식 평행이동에서 부호를 반대로 $3(x+1)+4(y-2)-5=0$을 대입하는 단계",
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
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "평행이동",
            "quote": "$x$ 대신 $x+1$, $y$ 대신 $y-2$",
            "evidenceType": "NAMED",
            "justification": "도형의 평행이동에 따라 x와 y에 각각 x+1, y-2를 대입해 정리하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-04)로 이동한 단원임.",
    "problemTypeKey": "PT_MOVE_LINE_TRANSLATION",
    "templateKey": "TT_LINE_TRANSLATION_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-074",
    "subUnit": "평행이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "다음 중 옳은 것은? [3.5점]",
    "choices": [
      "$A=\\{0\\}$일 때, $n(A)=0$",
      "$B=\\{\\varnothing\\}$일 때, $n(B)=0$",
      "$n({x\\mid 2<x<4, x\\text{는 자연수}})=1$",
      "$n({2, 4, 6})-n({2, 6})=2$",
      "$n({x\\mid x\\text{는 } 6\\text{의 양의 약수}})=3$"
    ],
    "answer": "③",
    "solution": "① $A=\\{0\\}$의 원소는 $0$ 하나이므로 $n(A)=1$이다. ② $B=\\{\\varnothing\\}$의 원소는 $\\varnothing$ 하나이므로 $n(B)=1$이다. ④ $3-2=1\\ne 2$이다. ⑤ $6$의 양의 약수는 $1, 2, 3, 6$으로 $4$개이다. ③ $2<x<4$인 자연수는 $3$ 하나뿐이므로 원소의 개수는 $1$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합의 원소 개수 기호 $n(A)$와 공집합 원소 표현을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "집합 $\\{0\\}$, $\\{\\varnothing\\}$의 원소 개수가 $1$임을 구분하고 조건제시법 집합 $\\{x\\mid 2<x<4, x\\text{는 자연수}\\}=\\{3\\}$의 원소 수 $1$을 판별하는 방법",
    "decisiveStep": "원소 $0$과 $\\varnothing$을 원소로 갖는 집합의 원소 수가 $1$임을 구별하고 옳은 등식을 찾는 단계",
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
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "원소",
            "quote": "$A=\\{0\\}$의 원소는 $0$ 하나이므로",
            "evidenceType": "IMPLIED",
            "justification": "각 보기의 집합 원소를 직접 나열해 원소의 개수 n(A)를 비교하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_SET_CARDINALITY_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-087",
    "subUnit": "집합의 원소의 개수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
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
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "category": "여러 가지 부등식 > 절대부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "절대부등식",
      "산술·기하평균"
    ],
    "content": "$x>-2$일 때, $x+\\dfrac{16}{x+2}$의 최솟값은? [3.7점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$x>-2$이므로 $x+2>0$이다. 산술평균과 기하평균의 관계에 의해 $x+\\dfrac{16}{x+2}=(x+2)+\\dfrac{16}{x+2}-2\\ge 2\\sqrt{(x+2)\\cdot\\dfrac{16}{x+2}}-2=2\\cdot 4-2=6$이다. 등호는 $x+2=\\dfrac{16}{x+2}$, 즉 $x=2$일 때 성립하므로 최솟값은 $6$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절대부등식 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식 변형 후 양수 조건에서 산술평균과 기하평균의 관계를 적용해 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x>-2$에서 $x+2>0$임을 이용해 $x+\\frac{16}{x+2}=(x+2)+\\frac{16}{x+2}-2$로 변형한 뒤 산술·기하평균 부등식으로 최솟값 $6$을 구하는 방법",
    "decisiveStep": "분모 $x+2$와 꼴을 맞추기 위해 $+2, -2$를 보정해 역수 곱이 상수가 되게 만드는 단계",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절대부등식",
      "l4": "산술·기하평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
      "templateKey": "TPL_AMGM_MINIMUM",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "산술기하평균",
            "quote": "산술평균과 기하평균의 관계에 의해",
            "evidenceType": "IMPLIED",
            "justification": "분모 x+2와 같은 항을 만들어 산술평균과 기하평균의 관계를 적용하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06 절대부등식) 또는 공통수학1(H22-C-06)로 이동한 단원임.",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_MINIMUM",
    "rpmPrimaryRecordId": "H1-RPM-049",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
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
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 함수 $f: X\\to X$가 $f(1)=3$, $f(2)=4$, $f(3)=5$, $f(4)=2$, $f(5)=1$일 때, $(f\\circ f\\circ f)(2)+(f\\circ f)^{-1}(5)$의 값은? [3.8점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$f(2)=4$, $f(f(2))=f(4)=2$, $(f\\circ f\\circ f)(2)=f(2)=4$이다. 또한 $f(3)=5$이고 $f(1)=3$이므로 $f(f(1))=5$, 즉 $(f\\circ f)^{-1}(5)=1$이다. 따라서 구하는 값은 $4+1=5$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "정의역 X와 공역 사이의 화살표 함수 대응 다이어그램이 필요하다.",
      "constructionSpec": {
        "kind": "ARROW_DIAGRAM_v1",
        "sourceQid": "Q08"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·도식 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "ARROW_DIAGRAM_v1",
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합 함수의 거듭 합성 함숫값과 합성함수의 역함숫값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 대응 $f(1)=3, f(2)=4, f(3)=5, f(4)=2, f(5)=1$을 순서대로 적용해 $(f\\circ f\\circ f)(2)=4$를 구하고 역으로 $(f\\circ f)^{-1}(5)=1$을 구해 합 $5$를 계산하는 방법",
    "decisiveStep": "대응 관계를 순방향으로 $3$번, 역방향으로 $2$번 추적해 $4+1=5$를 구하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "합성함수",
            "quote": "$(f\\circ f\\circ f)(2)=f(2)=4$",
            "evidenceType": "IMPLIED",
            "justification": "대응 값을 순차 대입해 3회 합성을 구하고 역방향 대응으로 역함숫값을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_WITH_INVERSE_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-274",
    "subUnit": "합성함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.9,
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
      "x축·y축·원점 대칭"
    ],
    "content": "두 점 $A(1, 4)$, $B(7, 2)$가 있다. 점 $P$가 $x$축 위에 있을 때, $\\overline{AP}+\\overline{BP}$의 최솟값은? [3.9점]",
    "choices": [
      "$4\\sqrt{2}$",
      "$5\\sqrt{2}$",
      "$6\\sqrt{2}$",
      "$7\\sqrt{2}$",
      "$8\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "점 $A(1, 4)$를 $x$축에 대하여 대칭이동한 점 $A'(1, -4)$에 대하여 $\\overline{AP}=\\overline{A'P}$이다. 따라서 $\\overline{AP}+\\overline{BP}=\\overline{A'P}+\\overline{BP}\\ge \\overline{A'B}$이고, 선분 $A'B$가 $x$축과 만나는 점 $P(5,0)$에서 등호가 성립한다. 그러므로 최솟값은 $\\overline{A'B}=\\sqrt{(7-1)^2+(2-(-4))^2}=\\sqrt{36+36}=6\\sqrt{2}$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "x축 위 동점 P와 대칭점 A'의 최단거리 좌표평면 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·도식 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 위 동점에 대한 두 정점 거리 합의 최솟값을 대칭이동과 두 점 사이의 거리로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "점 $A(1,4)$를 $x$축 대칭이동한 $A'(1,-4)$에 대해 $\\overline{AP}+\\overline{BP}=\\overline{A'P}+\\overline{PB}\\ge \\overline{A'B}$임을 이용해 최솟값 $6\\sqrt{2}$를 구하는 방법",
    "decisiveStep": "$x$축 대칭점 $A'(1,-4)$와 $B(7,2)$ 사이의 선분 길이가 최솟값임을 삼각부등식으로 확인하는 단계",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "대칭이동",
      "l4": "x축·y축·원점 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
      "templateKey": "TT_POINT_REFLECTION_BASIC",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대칭이동",
            "quote": "$x$축에 대하여 대칭이동한 점 $A'(1, -4)$",
            "evidenceType": "IMPLIED",
            "justification": "x축 대칭점 A'을 잡아 선분 A'B의 길이로 거리 합의 최솟값을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-04)로 이동한 단원임.",
    "problemTypeKey": "PT_MOVE_POINT_REFLECTION",
    "templateKey": "TT_POINT_REFLECTION_DISTANCE",
    "rpmPrimaryRecordId": "H1-RPM-076",
    "subUnit": "대칭이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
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
    "variationType": "CONTEXT",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제 > 역·이·대우",
    "tags": [
      "집합과 명제",
      "명제",
      "역·이·대우",
      "명제 변환"
    ],
    "content": "명제 '$x\\ne 2$이고 $y\\ge 3$이면 $x+y\\ge 5$이다.'의 대우는? [4점]",
    "choices": [
      "'$x+y<5$이면 $x\\ne 2$ 또는 $y<3$이다.'",
      "'$x+y<5$이면 $x\\ne 2$ 또는 $y\\ge 3$이다.'",
      "'$x+y<5$이면 $x=2$ 또는 $y<3$이다.'",
      "'$x+y\\ge 5$이면 $x=2$ 또는 $y<3$이다.'",
      "보기 ①~④ 중 옳은 답이 없다."
    ],
    "answer": "③",
    "solution": "명제 $p\\to q$의 대우는 $\\sim q\\to \\sim p$이다. 가정과 결론을 각각 부정하고 순서를 바꾸면 결론 $x+y\\ge 5$의 부정은 $x+y<5$이고, 가정 '$x\\ne 2$이고 $y\\ge 3$'의 부정은 '$x=2$ 또는 $y<3$'이다. 따라서 대우는 '$x+y<5$이면 $x=2$ 또는 $y<3$이다.'이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역·이·대우 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복합 조건 명제의 대우를 드모르간 부정 규칙으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "명제 $p\\to q$의 대우 $\\sim q\\to \\sim p$를 구할 때 '이고'를 '또는'으로, 부등호 방향과 등호 포함 여부를 정확히 반전시키는 방법",
    "decisiveStep": "전제 '$x\\ne 2$이고 $y\\ge 3$'의 부정이 '$x=2$ 또는 $y<3$'임을 정확히 변환하는 단계",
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
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부정",
            "quote": "가정과 결론을 각각 부정하고 순서를 바꾸면",
            "evidenceType": "IMPLIED",
            "justification": "대우 정의에 따라 결론과 가정을 부정하고 논리 연결사 '이고'를 '또는'으로 바꾸었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임.",
    "problemTypeKey": "PT_PROPOSITION_TRANSFORM",
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_CONSTRUCTION",
    "rpmPrimaryRecordId": "H1-RPM-095",
    "subUnit": "명제와 진리집합",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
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
    "content": "세 집합 $A, B, C$가 $A=\\{2, 4, 5, 8, 10\\}$, $B=\\{x\\mid x\\text{는 } 16\\text{의 양의 약수}\\}$, $C=\\{x\\mid x\\text{는 } 2x-3<9\\text{인 자연수}\\}$일 때, 집합 $(A\\cup B)\\cap(B\\cup C)$는? [4.1점]",
    "choices": [
      "$\\{1, 2, 4, 5, 8, 16\\}$",
      "$\\{1, 2, 4, 5\\}$",
      "$\\{1, 2, 4, 8, 16\\}$",
      "$\\{1, 3, 5, 8, 10\\}$",
      "$\\{2, 4, 5, 8, 10\\}$"
    ],
    "answer": "①",
    "solution": "$B=\\{1, 2, 4, 8, 16\\}$, $2x-3<9 \\implies x<6$이므로 $C=\\{1, 2, 3, 4, 5\\}$이다. 분배법칙에 의해 $(A\\cup B)\\cap(B\\cup C)=B\\cup(A\\cap C)$이다. $A\\cap C=\\{2, 4, 5\\}$이므로 $B\\cup(A\\cap C)=\\{1, 2, 4, 5, 8, 16\\}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건제시법·부등식으로 주어진 세 집합을 원소나열법으로 바꾸고 분배법칙으로 연산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$B, C$를 원소나열법으로 구한 뒤 분배법칙 $(A\\cup B)\\cap(B\\cup C)=B\\cup(A\\cap C)$를 적용해 원소를 구하는 방법",
    "decisiveStep": "분배법칙으로 $(A\\cup B)\\cap(B\\cup C)$를 $B\\cup(A\\cap C)$로 단순화하는 단계",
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
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "분배법칙",
            "quote": "분배법칙에 의해 $(A\\cup B)\\cap(B\\cup C)=B\\cup(A\\cap C)$",
            "evidenceType": "IMPLIED",
            "justification": "약수와 일차부등식으로 B, C를 구한 뒤 집합의 분배법칙으로 합집합과 교집합을 계산하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-086",
    "subUnit": "집합의 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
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
    "content": "전체집합 $U=\\{x\\mid x\\text{는 } 50\\text{ 이하의 자연수}\\}$의 두 부분집합 $A, B$에 대하여 집합 $A=\\{x\\mid x\\text{는 } 5\\text{의 배수}\\}$일 때, $A\\cap B\\ne\\varnothing$을 만족시키는 집합 $B$의 개수는? [4.2점]",
    "choices": [
      "$2^{40}$",
      "$2^{50}-2^{40}$",
      "$2^{50}+2^{40}$",
      "$2^{10}$",
      "$2^{40}-2^{10}$"
    ],
    "answer": "②",
    "solution": "$n(U)=50$, $n(A)=\\dfrac{50}{5}=10$이므로 $n(U-A)=40$이다. $A\\cap B=\\varnothing$인 집합 $B$는 $U-A$의 부분집합이므로 $2^{40}$개이다. 따라서 전체 부분집합 $2^{50}$개에서 $A\\cap B=\\varnothing$인 경우 $2^{40}$개를 빼면 $2^{50}-2^{40}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "적어도 하나의 공통 원소를 갖는 부분집합 개수를 여사건으로 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$U=\\{1,\\ldots,50\\}$에서 $5$의 배수 집합 $A$ ($n(A)=10$)에 대해 $A\\cap B\\ne\\varnothing$인 $B$의 개수를 여사건 $2^{50}-2^{40}$으로 구하는 방법",
    "decisiveStep": "서로소($A\\cap B=\\varnothing$)인 부분집합 개수 $2^{40}$을 전체 $2^{50}$에서 빼는 여사건 계산 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "여사건",
            "quote": "전체 부분집합 $2^{50}$개에서 $A\\cap B=\\varnothing$인 경우 $2^{40}$개",
            "evidenceType": "IMPLIED",
            "justification": "5의 배수 10개를 모두 포함하지 않는 서로소 부분집합을 전체에서 제외하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_AT_LEAST_ONE",
    "rpmPrimaryRecordId": "H1-RPM-083",
    "subUnit": "집합의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
      "절대부등식 증명"
    ],
    "content": "다음은 실수 $a, b, x, y$에 대하여 $a^2+b^2=4$, $x^2+y^2=4$이면 $-4\\le ax+by\\le 4$임을 증명하는 과정이다.\n\n\n[증명] $(a-x)^2\\ge 0$, $(b-y)^2\\ge 0$이므로 $a^2+x^2\\ge \\text{(가)} \\quad\\cdots\\text{㉠}$ $b^2+y^2\\ge \\text{(나)} \\quad\\cdots\\text{㉡}$ ㉠, ㉡에서 $(a^2+b^2)+(x^2+y^2)\\ge \\text{(다)}$ $\\therefore ax+by\\le \\text{(라)}$ (중략)\n\n\n위의 증명에서 (가), (나), (다), (라)에 알맞은 것을 순서대로 나열한 것은? [4.3점]",
    "choices": [
      "$ax,\\ by,\\ ax+by,\\ 4$",
      "$-2ax,\\ -2by,\\ -(ax+by),\\ -4$",
      "$2ax,\\ 2by,\\ 2(ax+by),\\ 4$",
      "$-2ax,\\ -2by,\\ -2(ax+by),\\ 4$",
      "$2ax,\\ 2by,\\ ax+by,\\ 2$"
    ],
    "answer": "③",
    "solution": "$(a-x)^2=a^2-2ax+x^2\\ge 0$이므로 $a^2+x^2\\ge 2ax$ ((가): $2ax$). 같은 방법으로 $b^2+y^2\\ge 2by$ ((나): $2by$). 두 식을 더하면 $(a^2+b^2)+(x^2+y^2)\\ge 2(ax+by)$ ((다): $2(ax+by)$). $a^2+b^2=4, x^2+y^2=4$를 대입하면 $8\\ge 2(ax+by) \\implies ax+by\\le 4$ ((라): $4$). 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 부등식을 이용해 일차결합의 최댓값을 증명하는 과정의 빈칸을 추론하는 문항이다.",
    "level": "상",
    "primaryMethod": "완전제곱식 $(a-x)^2\\ge 0, (b-y)^2\\ge 0$을 전개·합산한 뒤 $a^2+b^2=4, x^2+y^2=4$를 대입해 코시-슈바르츠형 부등식 상한을 증명하는 빈칸 추론 방법",
    "decisiveStep": "두 제곱 부등식의 합에서 $2(ax+by)$를 묶어 내고 조건 합 $4+4=8$을 $2$로 나누어 상한 $4$를 구하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "절대부등식",
            "quote": "$a^2+x^2\\ge 2ax$",
            "evidenceType": "IMPLIED",
            "justification": "실수 제곱이 0 이상이라는 절대부등식을 전개하고 변끼리 더해 빈칸 식을 채웠다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임.",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": "TPL_SQUARE_COMPARISON_PROOF",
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
    "points": 4.4,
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
    "category": "집합의 연산 > 여집합과 차집합",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "여집합과 차집합",
      "차집합"
    ],
    "content": "전체집합 $U$의 부분집합 $A, B, C$에 대하여 $A=\\{1, 2, 3, 4, 5, 6\\}$, $A\\cap B^C=\\{1, 3, 4, 6\\}$, $A\\cap C^C=\\{1, 2, 3, 6\\}$일 때, 다음 중 집합 $B^C\\cap C$의 원소인 것은? [4.4점]",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "②",
    "solution": "$(A\\cap B^C)-(A\\cap C^C)=A\\cap B^C\\cap C$이다. 두 집합의 차 ${1, 3, 4, 6}-{1, 2, 3, 6}=\\{4\\}$이므로 $4\\in B^C\\cap C$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여집합과 차집합 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여집합 교집합 조건으로부터 특정 영역 $B^C\\cap C$에 속하는 원소를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$A\\cap B^C=\\{1,3,4,6\\}$과 $A\\cap C^C=\\{1,2,3,6\\}$에서 $A$ 내 $B, C$ 포함 여부를 가려 $B^C\\cap C$의 원소 $4$를 구하는 방법",
    "decisiveStep": "$(A\\cap B^C)-(A\\cap C^C)=A\\cap B^C\\cap C$임을 이용해 $4$를 바로 구하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "차집합",
            "quote": "두 집합의 차",
            "evidenceType": "IMPLIED",
            "justification": "A∩B^C에서 A∩C^C를 차집합하여 A∩B^C∩C의 원소를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SET_OPERATION",
    "templateKey": "TPL_DIRECT_MIXED_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-089",
    "subUnit": "집합의 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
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
      "진리집합"
    ],
    "content": "세 실수 $x, y, z$에 대하여 $(x-y)(y-z)(z-x)=0$의 부정과 서로 같은 것을 모두 고른 것은? [4.5점]\n\n\nI. $(x-y)^2+(y-z)^2+(z-x)^2\\ne 0$ II. $(x-y)^2+(y-z)^2+(z-x)^2=0$ III. $x, y, z$는 모두 서로 다르다. IV. $x, y, z$ 중에 서로 다른 것이 적어도 하나 있다.",
    "choices": [
      "I",
      "II",
      "III",
      "IV",
      "I, III"
    ],
    "answer": "③",
    "solution": "$(x-y)(y-z)(z-x)=0$은 '$x=y$ 또는 $y=z$ 또는 $z=x$'이므로 이를 부정하면 '$x\\ne y$이고 $y\\ne z$이고 $z\\ne x$', 즉 세 수가 모두 서로 다르다이다. I과 IV는 '세 수가 모두 같지는 않다'를 뜻하므로 예를 들어 $(0, 0, 1)$에서 성립하지만 부정은 거짓이다. II는 $x=y=z$를 뜻한다. 따라서 부정과 같은 것은 III뿐이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수 곱이 $0$인 조건의 부정과 제곱합 조건의 동치 여부를 정확히 구별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-y)(y-z)(z-x)=0$이 '$x=y$ 또는 $y=z$ 또는 $z=x$'임을 파악하고, 그 부정이 '$x\\ne y$이고 $y\\ne z$이고 $z\\ne x$'인 III(모두 서로 다름)만 동치임을 판별하는 방법",
    "decisiveStep": "제곱합 $\\ne 0$은 '모두 같지는 않다'로서 $x=y\\ne z$인 경우도 포함해 부정과 다름을 반례로 가려내는 단계",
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
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부정",
            "quote": "부정하면 '$x\\ne y$이고 $y\\ne z$이고 $z\\ne x$'",
            "evidenceType": "IMPLIED",
            "justification": "세 수 중 적어도 둘이 같다는 조건을 부정해 모두 서로 다름과 동치인 보기를 골랐다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임.",
    "problemTypeKey": "PT_TRUTH_SET_RELATION",
    "templateKey": "TPL_TRUTHSET_SET_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-092",
    "subUnit": "명제와 진리집합",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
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
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "conceptClusterKey": "H15-SA-12-COMPOSITE_TRANSFORMATION",
    "category": "도형의 이동 > 이동의 합성",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "이동의 합성",
      "연속 이동"
    ],
    "content": "좌표평면 위의 한 점 $P(a, b)$를 입력하면 $x$축에 대하여 대칭이동하고, 이 점을 직선 $y=x$에 대하여 대칭이동한 다음, 다시 이 점을 원점에 대하여 대칭이동하여 점 $Q(c, d)$를 출력하는 연산장치가 있다. 이 연산장치에 $(2, 3)$을 입력하여 출력하고, 출력된 값을 다시 입력하여 출력하는 과정을 $30$회 반복하여 나온 점의 좌표는? (단, 입력하여 출력되는 한 번의 과정을 $1$회로 본다.) [4.6점]",
    "choices": [
      "$(-3, 2)$",
      "$(2, -3)$",
      "$(3, -2)$",
      "$(-2, -3)$",
      "$(-3, -2)$"
    ],
    "answer": "④",
    "solution": "$(a, b) \\xrightarrow{x\\text{축}} (a, -b) \\xrightarrow{y=x} (-b, a) \\xrightarrow{\\text{원점}} (b, -a)$이므로 $1$회의 변환은 $(a, b)\\to(b, -a)$이다. $(2, 3)$에서 시작하면 $1$회: $(3, -2)$, $2$회: $(-2, -3)$, $3$회: $(-3, 2)$, $4$회: $(2, 3)$으로 주기가 $4$이다. $30=4\\cdot 7+2$이므로 $30$회 반복한 결과는 $2$회 결과인 $(-2, -3)$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 단계 대칭이동 연산장치 흐름 도식이 필요하다.",
      "constructionSpec": {
        "kind": "FLOW_DIAGRAM_v1",
        "sourceQid": "Q16"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·도식 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "FLOW_DIAGRAM_v1",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속 대칭이동 변환의 주기성을 찾아 반복 적용 결과를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "연산장치 1회 변환 $(a,b)\\to(a,-b)\\to(-b,a)\\to(b,-a)$의 주기 $4$를 찾아 $30\\equiv 2\\pmod 4$로 $30$회 결과를 구하는 방법",
    "decisiveStep": "1회 합성 대칭이동 $(a,b)\\to(b,-a)$가 $4$회마다 항등이 됨을 파악해 $30$회를 $2$회로 줄이는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대칭이동",
            "quote": "$1$회의 변환은 $(a, b)\\to(b, -a)$",
            "evidenceType": "NAMED",
            "justification": "세 대칭이동을 합성해 1회 변환식을 구하고 주기 4를 이용해 30회 좌표를 계산하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-04)로 이동한 단원임.",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TPL_MOVE_COMPOSITE_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-078",
    "subUnit": "합성 변환",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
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
    "variationType": "CONTEXT",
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
    "content": "두 조건 $p, q$에 대하여 명제 $p\\to q$가 참인 것을 모두 고르면? (단, $a, b, c$는 실수) [4.7점]\n\n\nI. $p: a<b \\qquad q: a^2<b^2$ II. $p: ac=bc \\qquad q: a=b$ III. $p: a^2+b^2>0 \\qquad q: a\\ne 0\\text{ 또는 } b\\ne 0$ IV. $p: (a-2)^2=0 \\qquad q: a^2-4=0$",
    "choices": [
      "I, IV",
      "III, IV",
      "I, II",
      "II, III",
      "II, IV"
    ],
    "answer": "②",
    "solution": "I은 $a=-2, b=1$일 때 $p$는 참이지만 $a^2=4>1=b^2$이므로 거짓이다. II는 $c=0, a=1, b=2$일 때 $ac=bc=0$이지만 $a\\ne b$이므로 거짓이다. III은 $a^2+b^2>0$이면 $a, b$가 모두 $0$일 수는 없으므로 $a\\ne 0$ 또는 $b\\ne 0$이 참이다. IV는 $(a-2)^2=0 \\implies a=2 \\implies a^2-4=0$이므로 참이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 조건 명제 $p\\to q$의 참·거짓을 반례와 수식 동치로 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "네 명제 I~IV의 참·거짓을 판별해 I($a=-2, b=1$), II($c=0$) 반례를 찾고 III, IV가 참임을 확인하는 방법",
    "decisiveStep": "부등식 제곱 반례와 양변 $c=0$ 약분 오류 반례를 각각 찾아내고 III, IV의 함의를 증명하는 단계",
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
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "실수",
            "quote": "$a^2+b^2>0$이면 $a, b$가 모두 $0$일 수는 없으므로",
            "evidenceType": "IMPLIED",
            "justification": "거짓인 명제는 반례로 배제하고 참인 명제 III, IV의 논리적 귀결을 확인하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임.",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-093",
    "subUnit": "명제와 진리집합",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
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
    "content": "두 함수 $f(x)=x^2-4x-5$, $g(x)=x^2-ax+6$에 대하여 모든 실수 $x$에 대하여 $(f\\circ g)(x)\\ge 0$이 성립하도록 하는 실수 $a$의 값의 범위는? (단, $f\\circ g$는 $g$와 $f$의 합성함수이다.) [4.8점]",
    "choices": [
      "$a\\le -1$ 또는 $a\\ge 1$",
      "$-1\\le a\\le 1$",
      "$a\\le -2$ 또는 $a\\ge 2$",
      "$a\\le -4$ 또는 $a\\ge 4$",
      "$-2\\le a\\le 2$"
    ],
    "answer": "⑤",
    "solution": "$f(u)=u^2-4u-5=(u-5)(u+1)\\ge 0 \\iff u\\le -1\\text{ 또는 } u\\ge 5$이다. $g(x)=\\left(x-\\dfrac{a}{2}\\right)^2+6-\\dfrac{a^2}{4}$의 치역은 $\\left[6-\\dfrac{a^2}{4}, \\infty\\right)$이므로 모든 실수 $x$에 대해 $g(x)\\ge 5$여야 한다. $6-\\dfrac{a^2}{4}\\ge 5 \\implies a^2\\le 4 \\implies -2\\le a\\le 2$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 합성의 절대부등식 조건을 치역의 최솟값 부등식으로 환원해 매개변수 범위를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$f(u)=u^2-4u-5\\ge 0$의 해 $u\\le -1$ 또는 $u\\ge 5$에 대해 $g(x)=\\left(x-\\frac{a}{2}\\right)^2+6-\\frac{a^2}{4}$의 최솟값 $6-\\frac{a^2}{4}\\ge 5$를 푸는 방법",
    "decisiveStep": "합성부등식 $f(g(x))\\ge 0$을 $g(x)$의 치역 $\\left[6-\\frac{a^2}{4}, \\infty\\right)$가 $[5,\\infty)$에 포함될 조건으로 바꾸는 단계",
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
      "CC_INEQUALITY_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "이차부등식",
            "quote": "$f(u)=u^2-4u-5=(u-5)(u+1)\\ge 0",
            "evidenceType": "IMPLIED",
            "justification": "외부 이차함수가 0 이상인 범위를 구하고 내부 이차함수의 최솟값이 5 이상이 되도록 풀었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_COMPOSITION_EQUATION",
    "templateKey": "TPL_COMPOSITION_INEQUALITY",
    "subUnit": "합성함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.9,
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
      "부분집합의 개수"
    ],
    "content": "자연수 전체의 집합의 부분집합 $A$가 '$a\\in A$이면 $\\dfrac{36}{a}\\in A$이다.'를 만족시킬 때, 집합 $A$의 개수는? (단, $A\\ne\\varnothing$) [4.9점]",
    "choices": [
      "$31$",
      "$27$",
      "$23$",
      "$19$",
      "$15$"
    ],
    "answer": "①",
    "solution": "$a$와 $\\dfrac{36}{a}$가 모두 자연수여야 하므로 $A$의 원소는 $36$의 양의 약수이고, 대응쌍은 $(1,36), (2,18), (3,12), (4,9), (6,6)$의 $5$개 묶음이다. 각 묶음마다 포함하거나 포함하지 않는 $2$가지 선택이 있고 $A\\ne\\varnothing$이므로 개수는 $2^5-1=31$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "약수 대칭 폐쇄 조건을 만족하는 공집합 아닌 부분집합의 개수를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$36$의 양의 약수를 역수 짝 $(1,36),(2,18),(3,12),(4,9),(6,6)$의 $5$개 블록으로 묶고 공집합을 제외한 $2^5-1=31$개를 구하는 방법",
    "decisiveStep": "자기 자신과 짝을 이루는 $6$을 포함해 독립적인 $5$개 짝 블록으로 부분집합 개수를 세고 공집합을 빼는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "공집합",
            "quote": "$A\\ne\\varnothing$이므로 개수는 $2^5-1=31$이다.",
            "evidenceType": "IMPLIED",
            "justification": "36의 약수를 곱이 36인 5개 쌍으로 묶어 각 쌍의 선택 여부로 개수를 세었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_PAIR_CLOSED",
    "rpmPrimaryRecordId": "H1-RPM-083",
    "subUnit": "집합의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "역함수 구하기"
    ],
    "content": "정의역과 공역이 모두 실수 전체의 집합인 함수 $f$를 $f(x)=\\begin{cases} x-2 & (x<2) \\\\ x^2-ax+b & (x\\ge 2) \\end{cases}$로 정의하자. $f$의 역함수가 존재하도록 $a, b$의 값을 정할 때, 두 실수 $a, b$가 만족하는 관계식과 범위로 옳은 것은? [5점]",
    "choices": [
      "$b=2a-4$ ($a\\le 4$)",
      "$b=2a-4$ ($a\\ge 4$)",
      "$b=-2a+4$ ($a\\le 4$)",
      "$b=2a+4$ ($a\\le 2$)",
      "$b=-2a-4$ ($a\\ge 2$)"
    ],
    "answer": "①",
    "solution": "역함수가 존재하려면 $f$가 일대일대응이어야 한다. $x<2$에서 치역이 $(-\\infty, 0)$이므로 $x\\ge 2$에서 $f(x)=\\left(x-\\dfrac{a}{2}\\right)^2+b-\\dfrac{a^2}{4}$는 계속 증가하며 치역이 $[0, \\infty)$여야 한다. 따라서 축 $\\dfrac{a}{2}\\le 2 \\implies a\\le 4$이고, $f(2)=4-2a+b=0 \\implies b=2a-4$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "좌표평면 위 선지 5개 반직선 개형 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·도식 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 정의 함수의 역함수 존재 조건(일대일대응)을 이차함수의 축과 경계값으로 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$x<2$의 치역 $(-\\infty,0)$에 이어 $x\\ge 2$의 이차함수가 $[0,\\infty)$에서 일대일대응이 되도록 축 조건 $\\frac{a}{2}\\le 2$ ($a\\le 4$)와 경계 연속 조건 $f(2)=0$ ($b=2a-4$)을 구하는 방법",
    "decisiveStep": "이차함수의 꼭짓점이 $x=2$ 이하에 있어야 증가하여 일대일대응이 됨과 경계 연결 $4-2a+b=0$을 함께 세우는 단계",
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
    "crossConceptKeys": [
      "CC_ONE_TO_ONE_CORRESPONDENCE"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "역함수",
            "quote": "역함수가 존재하려면 $f$가 일대일대응",
            "evidenceType": "NAMED",
            "justification": "역함수 존재 조건인 일대일대응을 이차함수의 축 위치와 경계 연속성으로 풀어내었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_PIECEWISE_RANGE_STITCH_BIJECTION",
    "rpmPrimaryRecordId": "H1-RPM-104",
    "subUnit": "역함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "원의 이동"
    ],
    "content": "[서술형 1] 원 $(x-2)^2+(y+1)^2=16$이 평행이동 $(x, y)\\to(x+m, y+n)$에 의하여 원 $x^2+y^2+6x-4y+k=0$과 일치한다. 이때 상수 $m, n, k$에 대하여 $|m+n+k|$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$5$",
    "solution": "첫 번째 원 $(x-2)^2+(y+1)^2=16$의 중심은 $(2, -1)$, 반지름은 $4$이므로 평행이동한 원의 중심은 $(2+m, -1+n)$, 반지름은 $4$이다. 두 번째 원을 표준형으로 정리하면 $(x+3)^2+(y-2)^2=13-k$이므로 중심은 $(-3, 2)$, 반지름의 제곱은 $13-k$이다. 따라서 $2+m=-3 \\implies m=-5$, $-1+n=2 \\implies n=3$, $13-k=16 \\implies k=-3$이다. 그러므로 $|m+n+k|=|-5+3-3|=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 평행이동에서 중심 좌표 이동량과 반지름 불변 조건을 비교해 미정계수를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "원 $(x-2)^2+(y+1)^2=16$의 중심 $(2,-1)$, 반지름 $4$를 평행이동 후 원 $(x+3)^2+(y-2)^2=13-k$와 비교해 $m=-5, n=3, k=-3$을 구하는 방법",
    "decisiveStep": "두 원의 중심 좌표를 비교해 $m, n$을, 반지름 제곱 $13-k=16$을 비교해 $k$를 구하는 단계",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "도형의 이동",
      "l3": "평행이동",
      "l4": "원의 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_MOVE_CIRCLE_TRANSLATION",
      "templateKey": "TT_CIRCLE_TRANSLATION_CENTER",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q21",
      "format": "서술형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "평행이동",
            "quote": "평행이동 $(x, y)\\to(x+m, y+n)$",
            "evidenceType": "NAMED",
            "justification": "두 원의 중심과 반지름을 비교해 이동량 m, n과 상수 k를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-04)로 이동한 단원임.",
    "problemTypeKey": "PT_MOVE_CIRCLE_TRANSLATION",
    "templateKey": "TT_CIRCLE_TRANSLATION_CENTER",
    "rpmPrimaryRecordId": "H1-RPM-075",
    "subUnit": "평행이동",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "도형의 이동",
    "standardUnitOrder": 12
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "conceptClusterKey": "H15-SA-08-INEQUALITY_APPLICATION",
    "category": "여러 가지 부등식 > 부등식의 활용",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "부등식의 활용",
      "최대·최소"
    ],
    "content": "[서술형 2] 모든 실수 $x, y$에 대하여 부등식 $x^2-6x+y^2+4y+k\\ge 0$이 성립하도록 하는 실수 $k$의 최솟값을 구하시오. [5점]",
    "choices": [],
    "answer": "$13$",
    "solution": "주어진 부등식의 좌변을 완전제곱식으로 변형하면 $x^2-6x+y^2+4y+k=(x-3)^2-9+(y+2)^2-4+k=(x-3)^2+(y+2)^2+k-13$이다. $x, y$가 실수이므로 $(x-3)^2\\ge 0$, $(y+2)^2\\ge 0$이고 $x=3, y=-2$일 때 최솟값은 $k-13$이다. 모든 실수 $x, y$에 대해 성립하려면 $k-13\\ge 0 \\implies k\\ge 13$이므로 실수 $k$의 최솟값은 $13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부등식의 활용 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 변수의 이차부등식이 항상 성립할 조건을 완전제곱식 최솟값으로 서술하는 문항이다.",
    "level": "중",
    "primaryMethod": "이차식 $x^2-6x+y^2+4y+k$를 $(x-3)^2+(y+2)^2+k-13$으로 완전제곱 변형해 최솟값 $k-13\\ge 0$에서 $k$의 최솟값 $13$을 구하는 방법",
    "decisiveStep": "실수 제곱의 합이 $0$ 이상임을 이용해 좌변의 최솟값 $k-13$이 $0$ 이상이어야 함을 밝히는 단계",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "부등식의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
      "templateKey": null,
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q22",
      "format": "서술형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "완전제곱식으로 변형하면",
            "evidenceType": "IMPLIED",
            "justification": "x와 y를 각각 완전제곱식으로 묶어 실수 제곱의 비음수 성질로 k의 최솟값을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학1(H22-C-06) 또는 공통수학2(H22-C2-06)로 이동한 단원임.",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_ABSOLUTE_INEQUALITY_EXTREMUM_SQUARE_BOUND",
    "rpmPrimaryRecordId": "H1-RPM-051",
    "subUnit": "부등식의 활용",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "[서술형 3] 집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 함수 $f: X\\to X$가 $f(x)=\\begin{cases} 5 & (x=1) \\\\ x-1 & (x\\ge 2) \\end{cases}$이고 함수 $g: X\\to X$가 $f\\circ g=g\\circ f$를 만족시킨다. $g(1)=4$일 때, $g(2)+g(3)+g(4)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$f(1)=5, f(2)=1, f(3)=2, f(4)=3, f(5)=4$이다. $f(g(x))=g(f(x))$에 차례로 대입하면 $x=1$: $f(g(1))=g(f(1)) \\implies f(4)=g(5) \\implies g(5)=3$ $x=2$: $f(g(2))=g(f(2))=g(1)=4 \\implies g(2)=5$ $x=3$: $f(g(3))=g(f(3))=g(2)=5 \\implies g(3)=1$ $x=4$: $f(g(4))=g(f(4))=g(3)=1 \\implies g(4)=2$ 따라서 $g(2)+g(3)+g(4)=5+1+2=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합 함수의 합성 교환 조건 $f\\circ g=g\\circ f$로부터 함수 $g$의 값을 연쇄 추론하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$f(1)=5, f(2)=1, f(3)=2, f(4)=3, f(5)=4$와 $g(1)=4$를 $f(g(x))=g(f(x))$에 순차 대입해 $g(5)=3, g(2)=5, g(3)=1, g(4)=2$를 연쇄 결정하는 방법",
    "decisiveStep": "교환법칙 $f(g(x))=g(f(x))$에 $x=1, 2, 3, 4$를 차례로 대입해 $g$의 함숫값을 도미노처럼 구하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q23",
      "format": "서술형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "함숫값",
            "quote": "$f(g(x))=g(f(x))$에 차례로 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "합성 교환 조건에 x=1,2,3,4를 순차 대입해 g의 함숫값을 연쇄적으로 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_COMPOSITION_PROPERTIES",
    "templateKey": "TPL_COMPOSITION_RELATION_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-102",
    "subUnit": "합성함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "역함수 구하기"
    ],
    "content": "[서술형 4] 집합 $A=\\{x\\mid 0\\le x\\le 4\\}$에 대하여 $A$에서 $A$로의 함수 $f(x)$가 $f(x)=\\begin{cases} 4-x & (x\\text{가 유리수}) \\\\ x & (x\\text{가 무리수}) \\end{cases}$일 때, 다음 물음에 답하시오. [6점]\n\n\n(1) 함수 $f(f(x))$를 구하시오. (2) $g(x)=f(x)+f^{-1}(4-x)$라 할 때, 함수 $g(x)$를 구하시오.",
    "choices": [],
    "answer": "(1) $f(f(x))=x$, (2) $g(x)=4$",
    "solution": "(1) $x$가 유리수이면 $4-x$도 유리수이므로 $f(f(x))=f(4-x)=4-(4-x)=x$이다. $x$가 무리수이면 $f(f(x))=f(x)=x$이다. 따라서 모든 $x\\in A$에 대하여 $f(f(x))=x$이다. (2) (1)에 의해 $f^{-1}=f$이다. 따라서 $g(x)=f(x)+f(4-x)$이다. $x$가 유리수이면 $4-x$도 유리수이므로 $g(x)=(4-x)+{4-(4-x)}=4$이다. $x$가 무리수이면 $4-x$도 무리수이므로 $g(x)=x+(4-x)=4$이다. 따라서 모든 $x\\in A$에 대하여 $g(x)=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수·무리수 구분 함수의 대합 성질($f\\circ f=I$)과 역함수 합을 증명하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "유리수·무리수 구간 정의 함수 $f(x)$에 대해 $x$가 유리수면 $4-x$도 유리수, 무리수면 $4-x$도 무리수임을 이용해 $f(f(x))=x$ ($f^{-1}=f$)와 $g(x)=4$를 증명하는 방법",
    "decisiveStep": "유리수와 무리수의 닫힘 성질($4-x$의 수 체계 보존)을 이용해 $f^{-1}=f$임을 보이고 $g(x)=4$를 도출하는 단계",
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
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_강남여고_2학기_중간_고1_유사_Q24",
      "format": "서술형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "유리수",
            "quote": "$x$가 유리수이면 $4-x$도 유리수이므로",
            "evidenceType": "IMPLIED",
            "justification": "유리수와 무리수 각각의 경우에 4-x의 수 체계가 유지됨을 이용해 f(f(x))=x와 g(x)=4를 증명하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_INVERSE_COMPOSITION",
    "templateKey": "TPL_INVERSE_IDENTITY_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-274",
    "subUnit": "역함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  }
];
