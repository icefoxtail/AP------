/* 2024학년도 제일고 고1 2학기 중간고사 유사시험지 */
window.examTitle = "24_제일고_2학기_중간_고1_유사";
window.examDisplayTitle = "24_제일고_2학기_중간_고1_유사";
window.examMeta = {
  "stem": "24_제일고_2학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/2mid/24_제일고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "subject": "수학(하)",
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
    "points": 4,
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
    "content": "두 집합 $A=\\{2, 3\\}$, $B=\\{\\{2\\}, 5\\}$에 대하여 다음 중 옳지 않은 것은? [4.0점]",
    "choices": [
      "$2\\in A$",
      "$\\{2, 5\\}\\subset B$",
      "$\\{2\\}\\in B$",
      "$\\{2\\}\\subset A$",
      "$\\{2, 3\\}\\subset A$"
    ],
    "answer": "②",
    "solution": "$A$의 원소는 수 $2,3$이고, $B$의 원소는 집합 $\\{2\\}$와 수 $5$이다. ① $2\\in A$는 참이다. ② 수 $2$는 $B$의 원소가 아니므로 $\\{2,5\\}$는 $B$의 부분집합이 아니다. ③ $\\{2\\}\\in B$는 참이다. ④ $2\\in A$이므로 $\\{2\\}$는 $A$의 부분집합이다. ⑤ 모든 집합은 자기 자신의 부분집합이므로 참이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합을 원소로 갖는 집합에서 원소와 부분집합 기호의 참·거짓을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "집합 $B=\\{\\{2\\}, 5\\}$의 원소가 수 $2$가 아니라 집합 $\\{2\\}$임을 구별해 $\\{2, 5\\}\\subset B$가 거짓임을 판별하는 방법",
    "decisiveStep": "원소 기호 $\\in$과 부분집합 기호 $\\subset$을 구분해 $2\\notin B$를 확인하는 단계",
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
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "원소",
            "quote": "$B$의 원소는 집합 $\\{2\\}$과 수 $5$",
            "evidenceType": "IMPLIED",
            "justification": "집합 A와 B의 원소를 나열해 원소 관계와 부분집합 관계의 참·거짓을 판별하였다."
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
    "templateKey": "TPL_NESTED_SET_RELATION"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "content": "다음 집합에 대한 성질 중 옳지 않은 것은? (단, $U$는 전체집합, $A, B$는 $U$의 부분집합) [4.1점]",
    "choices": [
      "$U^C=\\varnothing$",
      "$A\\cup\\varnothing=A$",
      "$A\\cup U=U$",
      "$A\\cap A^C=\\varnothing$",
      "$A\\cup(A\\cap B)=B$"
    ],
    "answer": "⑤",
    "solution": "$U$는 전체집합이고 $A^C$는 $A$의 여집합이다. ① $U^C=\\varnothing$은 참이다. ② $A\\cup\\varnothing=A$는 참이다. ③ $A\\cup U=U$는 참이다. ④ $A\\cap A^C=\\varnothing$은 참이다. ⑤ $A\\cap B\\subset A$이므로 $A\\cup(A\\cap B)=A$이며 $B$와 항상 같지는 않다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합의 기본 연산 성질과 흡수법칙의 참·거짓을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "여집합·교집합·합집합 기본 성질과 흡수법칙 $A\\cup(A\\cap B)=A$를 대조해 옳지 않은 등식을 찾는 방법",
    "decisiveStep": "흡수법칙에 의해 $A\\cup(A\\cap B)=A$이므로 우변 $B$와 항상 같지 않음을 판별하는 단계",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "여집합",
            "quote": "$A^C$는 $A$의 여집합",
            "evidenceType": "IMPLIED",
            "justification": "전체집합, 공집합, 여집합의 기본 연산 성질과 흡수법칙을 적용해 거짓인 등식을 찾았다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-091"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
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
      "여집합"
    ],
    "content": "다음 중 벤다이어그램으로 나타낼 때 나머지 넷과 다른 하나는? [4.2점]",
    "choices": [
      "$A^C\\cup B=U$",
      "$A\\cup B^C=U$",
      "$A^C\\subset B^C$",
      "$A\\cup B=A$",
      "$A\\cap B=B$"
    ],
    "answer": "①",
    "solution": "두 집합의 포함관계를 각 보기별로 정리하면 다음과 같다. ① $A^C\\cup B=U$에 여집합을 취하면 $A\\cap B^C=\\varnothing$이므로 $A\\subset B$이다. ② $A\\cup B^C=U$에 여집합을 취하면 $A^C\\cap B=\\varnothing$이므로 $B\\subset A$이다. ③ $A^C\\subset B^C$은 $B\\subset A$와 같다. ④ $A\\cup B=A$와 ⑤ $A\\cap B=B$도 모두 $B\\subset A$를 뜻한다. 따라서 다른 하나는 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여집합과 차집합 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합·교집합·여집합으로 표현된 동치 포함관계를 변환해 다른 하나를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 집합 식을 포함관계로 환원해 $A^C\\cup B=U$만 $A\\subset B$이고 나머지 넷은 $B\\subset A$임을 구별하는 방법",
    "decisiveStep": "$A^C\\cup B=U$에 여집합을 취해 $A\\cap B^C=\\varnothing$, 즉 $A\\subset B$로 바꾸어 나머지 $B\\subset A$와 구분하는 단계",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 연산",
      "l3": "여집합과 차집합",
      "l4": "여집합"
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
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "교집합",
            "quote": "$A\\cap B=B$",
            "evidenceType": "IMPLIED",
            "justification": "각 보기의 연산식을 포함관계로 바꾸어 A⊂B와 B⊂A를 구분하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_FROM_UNION_INTERSECTION"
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
    "content": "전체집합 $U$의 두 부분집합 $A$, $B$에 대하여 $n(U)=25$, $n(A)=11$, $n(B)=13$, $n(A^C\\cup B^C)=21$일 때, $n(A\\cup B)$의 값은? [4.4점]",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "③",
    "solution": "드모르간 법칙에 의하여 $A^C\\cup B^C=(A\\cap B)^C$이다. $n((A\\cap B)^C)=21$이므로 $n(A\\cap B)=n(U)-21=25-21=4$이다. 따라서 $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)=11+13-4=20$이고 정답은 ③이다.",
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
    "difficultyReason": "드모르간 법칙과 합집합의 원소 개수 공식을 결합해 $n(A\\cup B)$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "드모르간 법칙 $A^C\\cup B^C=(A\\cap B)^C$로 $n(A\\cap B)=4$를 구한 뒤 $n(A\\cup B)=11+13-4=20$을 구하는 방법",
    "decisiveStep": "드모르간 법칙으로 $n((A\\cap B)^C)=21$에서 $n(A\\cap B)=4$를 먼저 구하는 단계",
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
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "드모르간법칙",
            "quote": "드모르간 법칙",
            "evidenceType": "IMPLIED",
            "justification": "드모르간 법칙으로 교집합의 원소 수를 먼저 구하고 합집합 원소 수 공식에 대입하였다."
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
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE",
    "rpmPrimaryRecordId": "H1-RPM-087"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식 > 연립일차부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "연립일차부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases}x^2+3x+2>0\\\\ x^2-9\\le 0\\end{cases}$을 만족시키는 모든 정수 $x$의 값들의 합은? [4.4점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "각 식을 인수분해하면 $x^2+3x+2=(x+1)(x+2)>0 \\implies x<-2\\text{ 또는 } x>-1$, $x^2-9=(x-3)(x+3)\\le 0 \\implies -3\\le x\\le 3$이다. 두 해의 공통부분은 $-3\\le x<-2$ 또는 $-1<x\\le 3$이다. 이 범위에 속하는 정수 $x$는 $-3, 0, 1, 2, 3$이므로 합은 $-3+0+1+2+3=3$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립이차부등식을 풀어 공통범위 안의 모든 정수 해의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 이차부등식을 인수분해해 얻은 해의 공통부분 $-3\\le x<-2$ 또는 $-1<x\\le 3$에서 정수 해의 합 $3$을 구하는 방법",
    "decisiveStep": "두 이차부등식의 해를 수직선에서 교집합해 음수 구간 $-3\\le x<-2$를 놓치지 않는 단계",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "인수분해",
            "quote": "각 식을 인수분해",
            "evidenceType": "IMPLIED",
            "justification": "두 이차식을 인수분해해 각각의 해를 구하고 공통범위 내 정수를 모두 더하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학1(H22-C-06)로 이동한 단원임.",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_INDEPENDENT_INEQUALITIES_LEAST_INTEGER_SUM"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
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
    "content": "부등식 $|2x+1|-|x-2|\\le 3$을 만족시키는 정수 $x$의 개수는? [4.5점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "절댓값 기호 안의 식이 $0$이 되는 값은 $x=-\\dfrac{1}{2}$, $x=2$이다. (i) $x<-\\dfrac{1}{2}$일 때: $(-2x-1)-(2-x)=-x-3\\le 3 \\implies x\\ge -6$이므로 $-6\\le x<-\\dfrac{1}{2}$이다. (ii) $-\\dfrac{1}{2}\\le x<2$일 때: $(2x+1)-(2-x)=3x-1\\le 3 \\implies x\\le \\dfrac{4}{3}$이므로 $-\\dfrac{1}{2}\\le x\\le \\dfrac{4}{3}$이다. (iii) $x\\ge 2$일 때: $(2x+1)-(x-2)=x+3\\le 3 \\implies x\\le 0$이므로 해가 없다. 따라서 전체 해는 $-6\\le x\\le \\dfrac{4}{3}$이고, 정수 $x$는 $-6, -5, -4, -3, -2, -1, 0, 1$의 $8$개이며 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립일차부등식 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 절댓값 기호를 포함한 일차부등식을 구간 분할로 풀어 정수 해의 개수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "절댓값 안 식이 $0$이 되는 $x=-\\dfrac{1}{2}, 2$로 세 구간을 나누어 부등식을 풀고 정수 해 $8$개를 세는 방법",
    "decisiveStep": "구간 $x<-\\dfrac{1}{2}$, $-\\dfrac{1}{2}\\le x<2$, $x\\ge 2$로 나누어 각 구간 해와 경계 조건을 교집합하는 단계",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "해의 범위"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "절댓값",
            "quote": "절댓값 기호 안의 식이 $0$이 되는",
            "evidenceType": "IMPLIED",
            "justification": "절댓값 안이 0이 되는 두 기준점으로 구간을 3개로 나누어 부등식을 풀었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학1(H22-C-06)로 이동한 단원임."
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.6,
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
    "content": "전체집합 $U=\\{x\\mid x\\text{는 } 6\\text{의 양의 약수}\\}$의 두 부분집합 $A$, $X$에 대하여 다음 조건을 만족하는 집합 $X$의 개수는? [4.6점]\n\n\n(가) $A=\\{x\\mid x\\text{는 짝수}\\}$ (나) $n(A-X)=1$",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$U=\\{1, 2, 3, 6\\}$이고 $A=\\{2, 6\\}$이다. $n(A-X)=1$이 되려면 $A$의 두 원소 $2, 6$ 중 정확히 하나만 $X$에 속해야 하므로 선택하는 방법은 $2$가지이다. 한편 $1, 3$은 $A$에 속하지 않으므로 $X$에 포함되거나 포함되지 않아도 $n(A-X)$에 영향을 주지 않는다. 따라서 가능한 집합 $X$의 개수는 $2\\times 2^2=8$이고 정답은 ④이다.",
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
    "difficultyReason": "차집합 원소 개수 조건을 만족하는 부분집합의 개수를 원소별 선택 경우의 수로 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$U=\\{1,2,3,6\\}$과 $A=\\{2,6\\}$에서 $n(A-X)=1$이 되도록 $A$의 원소 중 하나만 선택하고 나머지 원소 포함 여부를 곱해 $8$개를 구하는 방법",
    "decisiveStep": "$A$의 원소 $2,6$ 중 정확히 하나만 $X$에 넣고 $U-A=\\{1,3\\}$은 자유롭게 선택하는 단계",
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
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "차집합",
            "quote": "$n(A-X)=1$이 되려면",
            "evidenceType": "IMPLIED",
            "justification": "A의 원소 중 X에 들어갈 1개를 고르고 A 밖의 원소는 자유 선택해 부분집합 개수를 세었다."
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
    "templateKey": "TPL_SUBSET_COUNT_SET_CONDITION"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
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
    "content": "두 집합 $A=\\{x\\mid x^2-kx+4<0\\}$, $B=\\{x\\mid 0<x<8\\}$에 대하여 $A\\subset B$를 만족하는 정수 $k$의 개수는? (단, $A\\ne\\varnothing$) [4.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "이차식 $f(x)=x^2-kx+4$라 하자. $A\\ne\\varnothing$이려면 판별식이 $k^2-16>0$이어야 하고, 두 근의 곱은 $4>0$이고, 두 근 사이의 열린구간이 $(0, 8)$에 들어가려면 두 근이 양수이며 큰 근이 $8$ 이하여야 한다. 따라서 두 근의 합 $k>0$, 즉 $k>4$이다. 또한 대칭축 $\\dfrac{k}{2}<8$ ($k<16$)과 경계 조건 $f(0)=4>0$, $f(8)=64-8k+4=68-8k\\ge 0$을 만족해야 하므로 $k\\le \\dfrac{17}{2}=8.5$이다. 따라서 $4<k\\le 8.5$인 정수 $k$는 $5, 6, 7, 8$의 $4$개이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식의 해집합이 주어진 열린구간의 부분집합이 되도록 판별식과 경계값으로 매개변수 범위를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$A\\ne\\varnothing$ 조건 $k^2-16>0$과 두 근이 구간 $(0,8)$ 안에 놓일 조건 $k>0$, $68-8k\\ge 0$을 연립해 정수 $k$ $4$개를 구하는 방법",
    "decisiveStep": "판별식 $k^2-16>0$과 경계 함숫값 $f(8)=68-8k\\ge 0$으로 정수 $k\\in\\{5,6,7,8\\}$을 구하는 단계",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식이 $k^2-16>0$",
            "evidenceType": "IMPLIED",
            "justification": "이차부등식 해집합이 비어 있지 않을 판별식 조건과 구간의 양 끝 함숫값 부호를 연립하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학1(H22-C-06)로 이동한 단원임.",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_QUADRATIC_DISCRIMINANT_INTERVAL_ROOT"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 뜻과 포함 관계 > 집합의 포함 관계",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합의 포함 관계",
      "두 집합의 포함"
    ],
    "content": "전체집합 $U=\\{1, 2, 3, \\cdots, 12\\}$의 부분집합 $A$, $B$에 대하여 $S(A)$를 $A$에 속하는 모든 원소의 합이라고 하자. 다음 중 옳은 것만을 있는 대로 고른 것은? [4.8점]\n\n\nㄱ. $S(A^C)=S(U)-S(A)$ ㄴ. $A\\ne B$이면 $S(A)\\ne S(B)$ ㄷ. $A\\cap B=\\varnothing$이면 $S(A\\cup B)=S(A)+S(B)$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. $A$와 $A^C$는 서로소이고 $A\\cup A^C=U$이므로 $S(A)+S(A^C)=S(U)$, 즉 $S(A^C)=S(U)-S(A)$는 참이다. ㄴ. $A=\\{1, 4\\}$, $B=\\{2, 3\\}$이면 $A\\ne B$이지만 $S(A)=S(B)=5$이므로 거짓이다. ㄷ. $A\\cap B=\\varnothing$이면 공통 원소가 없으므로 $S(A\\cup B)=S(A)+S(B)$는 참이다. 따라서 옳은 것은 ㄱ, ㄷ이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 포함 관계 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분집합의 원소 합 함수의 성질에 대한 참·거짓 보기를 반례와 집합 분할로 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "원소 합 함수 $S(A)$의 여집합·서로소 합집합 성질은 참이고 서로 다른 집합도 합이 같을 수 있음을 반례로 가려내는 방법",
    "decisiveStep": "반례 $A=\\{1,4\\}, B=\\{2,3\\}$을 들어 ㄴ이 거짓임을 확인하고 ㄱ, ㄷ만 참임을 판정하는 단계",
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
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "반례",
            "quote": "$A=\\{1, 4\\}$, $B=\\{2, 3\\}$",
            "evidenceType": "IMPLIED",
            "justification": "여집합과 서로소 분할 성질을 확인하고 합이 같은 서로 다른 두 집합의 반례를 제시하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_JUDGMENT"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "두 집합 $X=\\{-2, -1, 0, 1, 2\\}$, $Y=\\{0, 1, 2, 3, 4\\}$에 대하여 다음 중 $X$에서 $Y$로의 함수인 것은? (단, $[x]$는 $x$보다 크지 않은 최대 정수) [4.1점]",
    "choices": [
      "$f(x)=x+1$",
      "$g(x)=x^2+1$",
      "$h(x)=\\begin{cases}-x&(x\\ge 0)\\\\ x&(x<0)\\end{cases}$",
      "$k(x)=[x]+2$",
      "$t(x)=|x-3|$"
    ],
    "answer": "④",
    "solution": "정의역의 모든 원소에 대응하는 값이 공역 $Y=\\{0, 1, 2, 3, 4\\}$에 속해야 한다. ① $f(-2)=-1\\notin Y$이므로 함수가 아니다. ② $g(-2)=5\\notin Y$이므로 함수가 아니다. ③ $h(-2)=-2\\notin Y$이므로 함수가 아니다. ④ $X$의 원소는 모두 정수이므로 $[x]=x$이고, $k(x)=x+2$의 함숫값은 차례로 $0, 1, 2, 3, 4$로 모두 $Y$에 속한다. ⑤ $t(-2)=5\\notin Y$이므로 함수가 아니다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합 정의역에서 공역 $Y$로의 함수가 성립하는 대응식을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "정의역 $X=\\{-2,-1,0,1,2\\}$의 모든 원소의 함숫값이 공역 $Y=\\{0,1,2,3,4\\}$에 속하는 $k(x)=[x]+2$를 찾는 방법",
    "decisiveStep": "각 보기 식에 $-2$ 또는 $2$를 대입해 공역 $Y$를 벗어나는 반례를 제외하는 단계",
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
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "함숫값",
            "quote": "차례로 $0, 1, 2, 3, 4$",
            "evidenceType": "IMPLIED",
            "justification": "정의역 원소들을 대입해 공역 Y를 벗어나는 식을 배제하고 모두 Y에 속하는 함수를 찾았다."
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
    "rpmPrimaryRecordId": "H1-RPM-101"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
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
    "content": "두 집합 $X=\\{1, 2, 3, 4, 5\\}$, $Y=\\{1, 2, 4, 6, 8, 10, 12\\}$에 대하여 다음 조건을 모두 만족시키는 함수 $f: X\\to Y$의 개수는? [4.2점]\n\n\n(가) $x_1\\ne x_2$이면 $f(x_1)\\ne f(x_2)$이다. (나) $f(3)=4$이다. (다) $x<3$이면 $f(x)>f(3)$이고, $x>3$이면 $f(x)<f(3)$이다.",
    "choices": [
      "$18$",
      "$24$",
      "$30$",
      "$36$",
      "$40$"
    ],
    "answer": "②",
    "solution": "$f(3)=4$로 고정되어 있다. $x<3$인 $1, 2$의 함숫값은 $4$보다 큰 $\\{6, 8, 10, 12\\}$ 중 서로 다른 두 값을 고르는 경우이므로 $4\\times 3=12$가지이다. $x>3$인 $4, 5$의 함숫값은 $4$보다 작은 $\\{1, 2\\}$를 서로 다르게 배정하는 경우이므로 $2\\times 1=2$가지이다. 따라서 구하는 함수의 개수는 곱의 법칙에 의해 $12\\times 2=24$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대소 조건과 일대일 조건이 주어진 유한집합 함수의 개수를 곱의 법칙으로 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(3)=4$를 고정하고 $x<3$은 $4$보다 큰 $4$개에서 $2$개, $x>3$은 $4$보다 작은 $2$개에서 $2$개를 일대일 배정해 $12\\times 2=24$개를 구하는 방법",
    "decisiveStep": "일대일 조건과 크기 조건을 만족하는 치역 후보 $\\{6,8,10,12\\}$와 $\\{1,2\\}$를 분리해 경우의 수를 곱하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "곱의법칙",
            "quote": "$12\\times 2=24$",
            "evidenceType": "IMPLIED",
            "justification": "f(3)=4를 기준으로 큰 값 영역과 작은 값 영역에 일대일 배정하는 경우의 수를 곱하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_FUNCTION_COUNT_VALUE_RESTRICTION_AND_ORDER"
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
    "content": "함수 $f(x)=-x+5$에 대하여 $f^1=f$, $f^2=f\\circ f$, $\\cdots$, $f^{n+1}=f\\circ f^n$으로 정의할 때, $f(1)+f^2(1)+f^3(1)+\\cdots+f^k(1)=49$를 만족하는 자연수 $k$의 값은? [4.3점]",
    "choices": [
      "$17$",
      "$18$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "③",
    "solution": "$f(1)=4$, $f^2(1)=f(4)=1$, $f^3(1)=f(1)=4$이므로 이후 $4, 1, 4, 1, \\ldots$이 주기 $2$로 반복된다. 연속한 두 항의 합은 $4+1=5$이다. $49=5\\times 9+4$이므로 처음 $18$항($9$쌍)의 합이 $45$이고 제$19$항 $f^{19}(1)=4$를 더하면 $49$가 된다. 따라서 $k=19$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수의 거듭 합성이 만드는 주기성을 찾아 부분합이 주어진 값이 되는 항 수 $k$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=-x+5$의 반복 합성에서 $f(1)=4, f^2(1)=1$이 주기 $2$로 순환함을 찾아 합이 $49$가 되는 $k=19$를 구하는 방법",
    "decisiveStep": "한 주기 $(4,1)$의 합 $5$를 이용해 $49=5\\times 9+4$에서 $k=2\\times 9+1=19$를 구하는 단계",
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
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "함숫값",
            "quote": "$f(1)=4$, $f^2(1)=f(4)=1$",
            "evidenceType": "IMPLIED",
            "justification": "초기 항들을 계산해 주기 2 순환을 확인하고 나눗셈으로 합이 49가 되는 k를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_ITERATED_COMPOSITION",
    "templateKey": "TPL_ITERATION_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-273"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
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
    "content": "역함수가 존재하는 두 함수 $y=f(x)$, $y=g(x)$에 대하여 $f(b)=a$, $f(c)=b$, $f(d)=c$, $f(e)=d$이고 $g(a)=b$, $g(b)=c$, $g(c)=d$, $g(d)=e$일 때, 다음 중 옳지 않은 것은? (단, $a, b, c, d, e$는 서로 다른 실수) [4.4점]",
    "choices": [
      "$(g\\circ f)(d)=b$",
      "$(f\\circ g)(b)=b$",
      "$(f\\circ f)(d)=b$",
      "$(f^{-1}\\circ g)(c)=e$",
      "$(g\\circ g)(b)=d$"
    ],
    "answer": "①",
    "solution": "① $(g\\circ f)(d)=g(f(d))=g(c)=d\\ne b$ (거짓) ② $(f\\circ g)(b)=f(g(b))=f(c)=b$ (참) ③ $(f\\circ f)(d)=f(f(d))=f(c)=b$ (참) ④ $g(c)=d$이고 $f(e)=d$이므로 $f^{-1}(d)=e$, 따라서 $(f^{-1}\\circ g)(c)=e$ (참) ⑤ $(g\\circ g)(b)=g(g(b))=g(c)=d$ (참) 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 y=x와 두 함수 y=f(x), y=g(x)의 그래프 및 점선 대응 함숫값 도식이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q13"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·도식 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q13"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수가 존재하는 두 함수의 함숫값 표기에서 합성함수와 역함수의 합성 값을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "주어진 대응값 $f(b)=a, f(c)=b, f(d)=c, f(e)=d$와 $g(a)=b, g(b)=c, g(c)=d, g(d)=e$를 순차 적용해 $(g\\circ f)(d)=d\\ne b$를 찾는 방법",
    "decisiveStep": "합성함수 안쪽 값부터 대입하고 $(f^{-1}\\circ g)(c)$는 $f(e)=d$에서 $f^{-1}(d)=e$로 역추적하는 단계",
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
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "합성함수",
            "quote": "$(g\\circ f)(d)=g(f(d))=g(c)=d\\ne b$",
            "evidenceType": "IMPLIED",
            "justification": "합성 순서를 따라 안쪽 함수부터 값을 구하고 역함수 대응을 대조해 거짓인 보기를 찾았다."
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_제일고_2학기_중간_고1_유사/q13-solution.plan.json",
    "solutionImage": "assets/images/24_제일고_2학기_중간_고1_유사/q13-solution.svg",
    "solutionImageSize": "full"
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
      "항등함수·상수함수"
    ],
    "content": "집합 $X$를 정의역으로 하는 함수 $f(x)=x^3-x^2-4x-3$이 항등함수가 되도록 하는 집합 $X$의 개수는? (단, $X\\ne\\varnothing$) [4.5점]",
    "choices": [
      "$8$",
      "$7$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "④",
    "solution": "함수 $f$가 항등함수가 되려면 정의역 $X$의 모든 원소 $x$에 대하여 $f(x)=x$여야 한다. $x^3-x^2-4x-3=x \\implies x^3-x^2-5x-3=0$을 인수분해하면 $(x-3)(x+1)^2=0$이므로 서로 다른 실근은 $x=-1, 3$이다. 따라서 $X$는 ${-1, 3}$의 공집합이 아닌 부분집합이므로 개수는 $2^2-1=3$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수가 항등함수가 되도록 하는 정의역의 개수를 방정식 $f(x)=x$의 해집합의 부분집합 개수로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "항등함수 조건 $f(x)=x$에서 삼차방정식 $x^3-x^2-5x-3=(x-3)(x+1)^2=0$의 실근 $\\{-1,3\\}$의 공집합 아닌 부분집합 개수 $3$을 구하는 방법",
    "decisiveStep": "삼차방정식 $x^3-x^2-5x-3=0$의 서로 다른 실근이 $-1, 3$ 두 개임을 구하고 $2^2-1=3$을 계산하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "인수분해",
            "quote": "$(x-3)(x+1)^2=0$",
            "evidenceType": "IMPLIED",
            "justification": "f(x)=x 방정식을 인수분해해 두 실근 -1, 3을 구하고 공집합 아닌 부분집합 개수를 세었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_IDENTITY_DOMAIN_COUNT"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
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
    "content": "세 함수 $f$, $g$, $h$에 대하여 $(g\\circ h)(x)=3x-2$, $((f\\circ g)\\circ h)(x)=6x+5$일 때, 함수 $f$에 대하여 $f^{-1}(11)$의 값은? [4.6점]",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "②",
    "solution": "합성함수의 결합법칙에 의하여 $((f\\circ g)\\circ h)(x)=f((g\\circ h)(x))=6x+5$이다. $t=3x-2$로 놓으면 $x=\\dfrac{t+2}{3}$이므로 $f(t)=6\\cdot\\dfrac{t+2}{3}+5=2t+9$이다. $f^{-1}(11)=u$라 하면 $f(u)=2u+9=11$이므로 $u=1$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성의 결합법칙과 치환을 이용해 함수 $f$의 식을 구하고 역함숫값을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(g\\circ h)(x)=3x-2$를 $t$로 치환해 $f(t)=2t+9$를 구하고 $f(u)=11$을 풀어 $f^{-1}(11)=1$을 구하는 방법",
    "decisiveStep": "결합법칙으로 $f((g\\circ h)(x))=6x+5$에서 $t=3x-2$ 치환으로 $f(t)$ 식을 복원하는 단계",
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
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "치환",
            "quote": "$t=3x-2$로 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "(g∘h)(x)=t로 치환해 f(t)를 구한 뒤 역함수 정의 f(u)=11을 풀었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_RECOVER_FUNCTION_FROM_COMPOSITION"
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
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)=|x-3|$에 대하여 $f(f(x))=2$의 서로 다른 실근의 곱은? [4.7점]",
    "choices": [
      "$-128$",
      "$-64$",
      "$0$",
      "$64$",
      "$128$"
    ],
    "answer": "①",
    "solution": "$f(f(x))=||x-3|-3|=2$이므로 $|x-3|-3=2$ 또는 $|x-3|-3=-2$이다. (i) $|x-3|=5$일 때: $x=-2$ 또는 $x=8$이다. (ii) $|x-3|=1$일 때: $x=2$ 또는 $x=4$이다. 따라서 서로 다른 네 실근의 곱은 $(-2)\\times 8\\times 2\\times 4=-128$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 일차함수의 자기합성 방정식 $f(f(x))=2$의 모든 실근의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$||x-3|-3|=2$에서 $|x-3|=5$ 또는 $|x-3|=1$로 나누어 네 실근 $-2, 8, 2, 4$의 곱 $-128$을 구하는 방법",
    "decisiveStep": "바깥 절댓값 방정식을 $|x-3|-3=\\pm 2$로 풀어 네 개의 서로 다른 실근을 모두 구하는 단계",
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
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "절댓값",
            "quote": "$f(f(x))=||x-3|-3|=2$",
            "evidenceType": "IMPLIED",
            "justification": "이중 절댓값 방정식을 안쪽 절댓값 값 5와 1로 나누어 네 실근을 구하고 곱하였다."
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
    "templateKey": "TPL_COMPOSITION_EQUATION_SOLVE"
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
    "content": "함수 $f(x)=\\begin{cases}x^3&(x\\ge 0)\\\\ x&(x<0)\\end{cases}$에 대하여 다음 중 옳은 것만을 있는 대로 고른 것은? [4.7점]\n\n\nㄱ. $f(8)=f(f(2))$ ㄴ. $f^{-1}(-5)=f(-5)$ ㄷ. $(f\\circ f)^{-1}(512)=2$ ㄹ. 함수 $y=f(x)$의 그래프와 역함수 $y=f^{-1}(x)$의 그래프의 교점은 무수히 많다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $f(8)=8^3=512$이고 $f(f(2))=f(8)=512$이므로 참이다. ㄴ. $x<0$에서 $f(x)=x$이므로 역함수도 $f^{-1}(x)=x$이다. 따라서 $f^{-1}(-5)=-5=f(-5)$는 참이다. ㄷ. $(f\\circ f)(x)=512>0$이려면 $x>0$이어야 하며 $(f\\circ f)(x)=x^9=512=2^9$에서 $x=2$이므로 참이다. ㄹ. 모든 $x<0$에서 $f(x)=x$이므로 $y=f(x)$와 $y=f^{-1}(x)$는 반직선 $y=x$ ($x<0$) 위에서 무수히 많은 교점을 가진다(참). 따라서 옳은 것은 ㄱ, ㄴ, ㄷ, ㄹ이고 정답은 ⑤이다.",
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
    "difficultyReason": "양수와 음수 구간이 다르게 정의된 단조증가 함수의 합성, 역함숫값, 역함수 교점 성질을 종합 판정하는 문항이다.",
    "level": "상",
    "primaryMethod": "구간별 함수 $f(x)$의 양수 구간 $x^3$과 음수 구간 $x$의 성질로 합성·역함수·$y=x$ 교점을 모두 참으로 판별하는 방법",
    "decisiveStep": "음수 구간에서 $f(x)=x$이므로 $f^{-1}(-5)=-5$이자 $y=f(x)$와 역함수의 교점이 무수히 많음을 확인하는 단계",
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
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "합성함수",
            "quote": "$(f\\circ f)(x)=x^9=512=2^9$",
            "evidenceType": "IMPLIED",
            "justification": "양수·음수 구간별 식을 이용해 거듭 합성, 역함수 값, y=x 위 교점 개수를 각각 검증하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_INVERSE_PROPERTIES",
    "templateKey": "TPL_INVERSE_PROPERTY_JUDGMENT"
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
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "일대일함수"
    ],
    "content": "전체집합 $U=\\{a, b, c\\}$의 공집합이 아닌 두 부분집합 $A$, $B$에 대하여 함수 $f: A\\to B$가 일대일대응이 되도록 하는 집합 $A$, $B$의 순서쌍 $(A, B)$의 개수는? [4.8점]",
    "choices": [
      "$17$",
      "$18$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "③",
    "solution": "유한집합 $A$에서 $B$로의 일대일대응이 존재하려면 $n(A)=n(B)=k$ ($k=1, 2, 3$)여야 한다. (i) $k=1$일 때: ${}{3}C{1}\\times {}{3}C{1}=3\\times 3=9$개 (ii) $k=2$일 때: ${}{3}C{2}\\times {}{3}C{2}=3\\times 3=9$개 (iii) $k=3$일 때: ${}{3}C{3}\\times {}{3}C{3}=1\\times 1=1$개 따라서 구하는 순서쌍 $(A, B)$의 개수는 $9+9+1=19$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합의 두 공집합 아닌 부분집합 사이에 일대일대응이 존재하기 위한 집합 순서쌍 개수를 조합으로 세는 문항이다.",
    "level": "상",
    "primaryMethod": "일대일대응이 존재할 조건 $n(A)=n(B)=k$ ($k=1,2,3$)에 따라 $\\binom{3}{1}^2+\\binom{3}{2}^2+\\binom{3}{3}^2=19$를 구하는 방법",
    "decisiveStep": "정의역 $A$와 공역 $B$의 원소 수가 같아야 일대일대응이 존재함을 파악해 크기 $k$별로 순서쌍을 세는 단계",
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
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부분집합",
            "quote": "두 부분집합 $A$, $B$",
            "evidenceType": "IMPLIED",
            "justification": "일대일대응의 필요충분조건 n(A)=n(B)=k에 따라 원소 수 k=1,2,3별로 부분집합 순서쌍 수를 합산하였다."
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONTEXT",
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
    "content": "서술형 1. 어느 반 $28$명을 대상으로 수학과 영어 $2$과목에 대한 방과후수업 신청자 수를 조사하였다. 수학을 선택한 학생이 $13$명, 영어를 선택한 학생이 $11$명, 어느 과목도 선택하지 않은 학생이 $9$명일 때, 수학만을 선택한 학생 수를 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$8$명",
    "solution": "적어도 한 과목을 선택한 학생 수는 $28-9=19$명이다. 두 과목 모두 선택한 학생 수를 $x$명이라 하면 포함배제 원리에 의하여 $13+11-x=19$이므로 $x=5$이다. 따라서 수학만을 선택한 학생 수는 $13-5=8$명이다.",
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
    "difficultyReason": "두 과목 선택 조사에서 합집합과 교집합의 원소 개수 공식으로 순수 차집합 인원을 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "전체 $28$명에서 미신청 $9$명을 빼서 합집합 $19$명을 구한 뒤 교집합 $5$명을 제외해 수학만 선택한 학생 $8$명을 구하는 방법",
    "decisiveStep": "여집합 인원 $9$명으로 합집합 크기 $19$를 구하고 포함배제 원리로 교집합 $5$명을 찾는 단계",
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
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "교집합",
            "quote": "두 과목 모두 선택한 학생 수",
            "evidenceType": "IMPLIED",
            "justification": "합집합 원소 수 19명에서 포함배제 원리로 교집합 5명을 구해 차집합 인원을 계산하였다."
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
    "templateKey": "TPL_TWO_SET_INCLUSION_EXCLUSION"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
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
    "content": "서술형 2. 이차부등식 $x^2-[x]-6\\le 0$의 해를 구하는 과정을 서술하시오. (단, $[x]$는 $x$보다 크지 않은 최대 정수) [5점]",
    "choices": [],
    "answer": "$-2\\le x\\le 2\\sqrt{2}$ 또는 $x=3$",
    "solution": "$[x]\\le x$이므로 $x^2\\le [x]+6\\le x+6$, 즉 $x^2-x-6=(x-3)(x+2)\\le 0$에서 $-2\\le x\\le 3$이다. 이 구간을 $[x]$의 값에 따라 나누면 (i) $-2\\le x<-1$ ($[x]=-2$): $x^2-4\\le 0$이므로 $-2\\le x<-1$ 전체가 해이다. (ii) $-1\\le x<0$ ($[x]=-1$): $x^2-5\\le 0$이므로 $-1\\le x<0$ 전체가 해이다. (iii) $0\\le x<1$ ($[x]=0$): $x^2-6\\le 0$이므로 $0\\le x<1$ 전체가 해이다. (iv) $1\\le x<2$ ($[x]=1$): $x^2-7\\le 0$이므로 $1\\le x<2$ 전체가 해이다. (v) $2\\le x<3$ ($[x]=2$): $x^2-8\\le 0$이므로 $2\\le x\\le 2\\sqrt{2}$이다. (vi) $x=3$ ($[x]=3$): $3^2-3-6=0\\le 0$이므로 성립한다. 따라서 구하는 해는 $-2\\le x\\le 2\\sqrt{2}$ 또는 $x=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가우스 기호 $[x]$를 포함한 이차부등식을 상한 부등식으로 1차 축소한 뒤 정수 구간별로 풀이하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$[x]\\le x$를 이용해 전체 범위 $-2\\le x\\le 3$을 먼저 구한 뒤 정수 구간별로 $[x]$ 값을 대입해 해 $-2\\le x\\le 2\\sqrt{2}$ 또는 $x=3$을 구하는 방법",
    "decisiveStep": "$x^2\\le [x]+6\\le x+6$으로 후보 구간 $[-2,3]$을 좁히고 $2\\le x<3$과 $x=3$을 빠짐없이 확인하는 단계",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부등식",
            "quote": "$x^2\\le [x]+6\\le x+6$",
            "evidenceType": "IMPLIED",
            "justification": "[x]<=x 부등식으로 후보 범위를 [-2,3]으로 좁힌 뒤 정수 구간별로 나누어 해를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학1(H22-C-06)로 이동한 단원임."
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
    "content": "서술형 3. 함수 $f(x)=-3x+4$, $g(x)=2x+1$에 대하여 $(f\\circ(g^{-1}\\circ f)^{-1}\\circ f)^{-1}(x)$를 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$-\\dfrac{1}{6}x+\\dfrac{3}{2}$",
    "solution": "합성함수의 역함수의 성질에 의하여 $(g^{-1}\\circ f)^{-1}=f^{-1}\\circ(g^{-1})^{-1}=f^{-1}\\circ g$이다. 따라서 $f\\circ(g^{-1}\\circ f)^{-1}\\circ f=f\\circ f^{-1}\\circ g\\circ f=g\\circ f$이다. $(g\\circ f)(x)=g(-3x+4)=2(-3x+4)+1=-6x+9$이다. 이제 $y=-6x+9$에서 $x$에 대하여 풀면 $x=-\\dfrac{1}{6}y+\\dfrac{3}{2}$이므로 구하는 역함수는 $(g\\circ f)^{-1}(x)=-\\dfrac{1}{6}x+\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복잡한 합성·역함수 식을 역함수 성질로 단순화한 뒤 일차함수의 역함수를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "합성함수 역함수 성질로 $(f\\circ(g^{-1}\\circ f)^{-1}\\circ f)^{-1}=(g\\circ f)^{-1}$을 먼저 단순화해 $-\\dfrac{1}{6}x+\\dfrac{3}{2}$을 구하는 방법",
    "decisiveStep": "$(g^{-1}\\circ f)^{-1}=f^{-1}\\circ g$를 적용해 $f\\circ f^{-1}$을 소거하고 $g\\circ f$의 역함수를 구하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "합성함수",
            "quote": "합성함수의 역함수",
            "evidenceType": "IMPLIED",
            "justification": "합성함수의 역함수 성질로 식을 (g∘f)^(-1)로 간단히 한 뒤 일차함수의 역함수를 구하였다."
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
    "templateKey": "TPL_INVERSE_COMPOSITION_FORMULA"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "일대일함수"
    ],
    "content": "서술형 4. 실수 전체의 집합 $R$에서 $R$로 정의된 함수 $f(x)=\\begin{cases}-x^2+bx-4&(x\\ge -2)\\\\ x^2+ax+4&(x<-2)\\end{cases}$가 일대일대응일 때, $a+b$의 최댓값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$0$",
    "solution": "$x\\ge -2$에서 $f(x)=-x^2+bx-4$는 위로 볼록한 이차함수이고 축이 $x=\\dfrac{b}{2}$이다. 이 구간에서 일대일함수가 되려면 $\\dfrac{b}{2}\\le -2$, 즉 $b\\le -4$이어야 하며 이때 치역은 $y\\le -4-2b-4=-2b-8$이다. $x<-2$에서 $f(x)=x^2+ax+4$는 아래로 볼록한 이차함수이고 축이 $x=-\\dfrac{a}{2}$이다. 이 구간에서 일대일함수가 되려면 $-\\dfrac{a}{2}\\ge -2$, 즉 $a\\le 4$이어야 하며 이때 치역은 $y>4-2a+4=-2a+8$이다. 두 구간 모두 감소함수이므로 치역이 실수 전체가 되려면 두 경계값이 같아야 한다. $-2b-8=-2a+8 \\implies b=a-8$이다. $b\\le -4$에서 $a-8\\le -4 \\implies a\\le 4$가 자동으로 성립한다. 따라서 $a+b=a+(a-8)=2a-8\\le 2\\cdot 4-8=0$이므로 최댓값은 $0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 대수·명제·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 이차함수가 실수 전체에서 일대일대응이 되기 위한 대칭축 조건과 치역 연결 조건을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "두 이차함수의 축 조건 $b\\le -4$, $a\\le 4$와 경계값 일치 $-2b-8=-2a+8$을 연립해 $a+b$의 최댓값 $0$을 구하는 방법",
    "decisiveStep": "각 구간에서 단조증가·감소가 되도록 축 범위를 제한하고 $x=-2$에서의 함숫값 일치를 연립하는 단계",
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
    "crossConceptKeys": [
      "CC_QUADRATIC_VERTEX"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_제일고_2학기_중간_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "치역",
            "quote": "치역이 실수 전체",
            "evidenceType": "IMPLIED",
            "justification": "두 구간 이차함수의 축 위치 부등식과 x=-2에서의 치역 연결 등식을 연립해 최댓값을 구하였다."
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
    "templateKey": "TPL_PIECEWISE_RANGE_STITCH_BIJECTION"
  }
];
