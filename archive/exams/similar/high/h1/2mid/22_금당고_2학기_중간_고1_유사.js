window.examTitle = "22_금당고_2학기_중간_고1_유사";
window.examDisplayTitle = "22_금당고_2학기_중간_고1_유사";

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "두 집합 $X=\\{-1, 0, 1\\}$, $Y=\\{1, 2, 3\\}$에 대하여 다음 대응 중 $X$에서 $Y$로의 함수인 것은? [3.8점]",
    "choices": [
      "$-1\\mapsto 1, 0\\mapsto 2, 0\\mapsto 3, 1\\mapsto 1$",
      "$-1\\mapsto 2, 1\\mapsto 3$ ($0$은 대응 없음)",
      "$-1\\mapsto 1, -1\\mapsto 3, 0\\mapsto 2, 1\\mapsto 2$",
      "$-1\\mapsto 2, 0\\mapsto 2, 1\\mapsto 3$",
      "$-1\\mapsto 1, 0\\mapsto 4, 1\\mapsto 3$"
    ],
    "answer": "④",
    "solution": "함수에서는 정의역의 각 원소가 공역의 원소 단 하나에 대응해야 한다. ① $0$이 두 원소에 대응하므로 함수가 아니다. ② $0$의 대응이 없으므로 함수가 아니다. ④ $X$의 원소 $-1, 0, 1$이 각각 $Y$의 원소 하나에만 대응하므로 함수이다. ③ $-1$이 두 원소에 대응하므로 함수가 아니다. ⑤ $0\\mapsto 4\\notin Y$이므로 함수가 아니다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "화살표 대응 다이어그램은 AUTHOR_GUIDE 도식 규격 외여서 선지에 각 대응 관계를 직접 명시해 독립 풀이 가능하게 구성함.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q01"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q01"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수의 정의에 따라 정의역에서 공역으로의 올바른 대응을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "정의역 $X=\\{-1,0,1\\}$의 각 원소가 공역 $Y=\\{1,2,3\\}$의 원소에 빠짐없이 단 하나씩 대응하는 경우를 고르는 방법",
    "decisiveStep": "원소 하나에 두 값이 대응되거나 대응이 빠진 경우를 제외하고 단일 대응을 찾는 단계",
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
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "공역",
            "quote": "공역의 원소 단 하나",
            "evidenceType": "IMPLIED",
            "justification": "정의역 원소마다 공역 Y의 원소 하나에만 대응하는지 점검해 함수인 대응을 찾았다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING",
    "rpmPrimaryRecordId": "H1-RPM-100",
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
    "points": 3.8,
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
    "content": "두 집합 $A=\\{-2, a\\}$, $B=\\{b, 5\\}$에 대하여 $A=B$일 때, $a+b$의 값은? (단, $a, b$는 상수) [3.8점]",
    "choices": [
      "$3$",
      "$2$",
      "$1$",
      "$0$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "두 집합이 같으면 어느 한쪽의 모든 원소가 다른 쪽에도 들어 있어야 한다. $A=B$이므로 $a=5$, $b=-2$이다. 따라서 $a+b=5+(-2)=3$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 포함 관계 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집합이 서로 같을 조건을 이용해 미정 원소의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 집합 $A=\\{-2, a\\}$와 $B=\\{b, 5\\}$가 같으므로 $a=5, b=-2$를 구해 합 $3$을 계산하는 방법",
    "decisiveStep": "상등 조건 $A=B$에서 원소 $5\\in A$와 $-2\\in B$를 대응시키는 단계",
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
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "상수",
            "quote": "$a, b$는 상수",
            "evidenceType": "IMPLIED",
            "justification": "A=B 조건에 따라 두 집합의 원소를 일대일로 대응시켜 a=5, b=-2를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SET_EQUALITY",
    "templateKey": "TPL_EQUAL_SET_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-085",
    "subUnit": "집합의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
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
      "부분집합의 개수"
    ],
    "content": "집합 $A=\\{1, 2, 3, 4, 5\\}$의 부분집합의 개수는? [3.8점]",
    "choices": [
      "$8$",
      "$16$",
      "$24$",
      "$32$",
      "$40$"
    ],
    "answer": "④",
    "solution": "각 원소마다 부분집합에 포함시키거나 포함시키지 않는 $2$가지 선택이 있으므로 부분집합의 개수는 $2^5=32$이고 정답은 ④이다.",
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
    "difficultyReason": "유한집합의 부분집합 개수를 공식 $2^n$으로 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "원소가 $5$개인 집합 $A=\\{1,2,3,4,5\\}$의 부분집합의 개수를 $2^5=32$로 구하는 방법",
    "decisiveStep": "각 원소별 포함 여부 $2$가지를 $5$번 곱해 $2^5$을 계산하는 단계",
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
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "원소",
            "quote": "각 원소마다",
            "evidenceType": "IMPLIED",
            "justification": "원소 5개의 포함 여부 선택 2^5을 계산해 부분집합 개수를 구하였다."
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
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC",
    "rpmPrimaryRecordId": "H1-RPM-083",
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
    "points": 4,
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
    "content": "두 조건 $p, q$에 대하여 명제 $\\sim p\\to q$가 참일 때, 항상 참인 명제는? [4점]",
    "choices": [
      "$\\sim q\\to p$",
      "$q\\to p$",
      "$\\sim p\\to\\sim q$",
      "$\\sim q\\to\\sim p$",
      "$p\\to q$"
    ],
    "answer": "①",
    "solution": "한 명제와 그 대우는 항상 참·거짓이 같다. $\\sim p\\to q$의 대우는 $\\sim q\\to\\sim(\\sim p)$이며 이중 부정을 정리하면 $\\sim q\\to p$이다. 따라서 항상 참인 명제는 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역·이·대우 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "명제와 그 대우의 참·거짓 일치를 이용해 항상 참인 명제를 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "명제 $\\sim p\\to q$가 참일 때 그 대우 $\\sim q\\to p$가 항상 참임을 구하는 방법",
    "decisiveStep": "가정과 결론을 바꾸고 부정해 이중 부정 $\\sim(\\sim p)=p$를 정리하는 단계",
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
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부정",
            "quote": "이중 부정을 정리하면",
            "evidenceType": "IMPLIED",
            "justification": "주어진 명제의 대우를 구하고 이중 부정을 정리하여 동치 명제를 찾았다."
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
    "templateKey": "TPL_CONVERSE_CONTRAPOSITIVE_TRUTH_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-095",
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
    "points": 4,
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
      "명제의 참·거짓"
    ],
    "content": "명제 '$x=3$이면 $x^4-k=0$이다.'가 참일 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$27$",
      "$54$",
      "$72$",
      "$81$",
      "$90$"
    ],
    "answer": "④",
    "solution": "명제가 참이므로 $x=3$을 대입하면 $3^4-k=0$, 즉 $81-k=0$이므로 $k=81$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "참인 조건 명제에서 가정의 값을 결론 식에 대입해 상수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "명제 '$x=3$이면 $x^4-k=0$이다.'가 참이므로 $x=3$을 결론에 대입해 $k=81$을 구하는 방법",
    "decisiveStep": "가정 $x=3$을 $x^4-k=0$에 대입해 $3^4-k=0$을 푸는 단계",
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
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대입",
            "quote": "$x=3$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "가정 x=3을 결론 방정식에 대입해 k=81을 구하였다."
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
    "templateKey": "TPL_IMPLICATION_TRUTH_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-093",
    "subUnit": "명제와 진리집합",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "content": "함수 $f(x)=3x+a$에 대하여 $f^{-1}(0)=2$일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-12$",
      "$-9$",
      "$-6$",
      "$-3$",
      "$0$"
    ],
    "answer": "③",
    "solution": "$f^{-1}(0)=2$는 $f(2)=0$과 같으므로 $f(2)=3\\cdot 2+a=0$에서 $a=-6$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "일차함수의 역함숫값 조건을 원래 함수의 함숫값 조건으로 바꾸어 상수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$f^{-1}(0)=2$를 $f(2)=0$으로 바꾸어 $3\\cdot 2+a=0$에서 $a=-6$을 구하는 방법",
    "decisiveStep": "역함수 성질 $f^{-1}(y)=x \\iff f(x)=y$를 적용해 $f(2)=0$을 푸는 단계",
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
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "함숫값",
            "quote": "$f(2)=3\\cdot 2+a=0$",
            "evidenceType": "IMPLIED",
            "justification": "역함숫값 조건을 f(2)=0으로 변환해 상수 a를 구하였다."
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
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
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
    "category": "집합의 연산 > 교집합과 합집합",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "교집합과 합집합",
      "집합 연산"
    ],
    "content": "유한집합인 전체집합 $U$의 공집합이 아닌 두 부분집합 $A, B$에 대하여 $n(A\\cup B)=n(A)+n(B)$일 때, 다음 중 항상 성립한다고 할 수 없는 것은? [4점]",
    "choices": [
      "$A-B=A$",
      "$A\\cup B=B$",
      "$A\\cap B=\\varnothing$",
      "$A\\subseteq B^C$",
      "$n(A\\cap B)=0$"
    ],
    "answer": "②",
    "solution": "$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$이므로 $n(A\\cap B)=0$, 즉 $A\\cap B=\\varnothing$이다. 따라서 $A-B=A$, $A\\subseteq B^C$, $n(A\\cap B)=0$은 항상 성립한다. 그러나 $A\\cup B=B$가 성립하려면 $A\\subset B$여야 하며, 공집합이 아닌 서로소인 두 집합에서는 성립하지 않는다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합 원소 개수 조건에서 서로소 관계 $A\\cap B=\\varnothing$을 이끌어 항상 성립하지 않는 식을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "$n(A\\cup B)=n(A)+n(B)$에서 $n(A\\cap B)=0$, 즉 $A\\cap B=\\varnothing$을 도출해 항상 성립하지 않는 $A\\cup B=B$를 찾는 방법",
    "decisiveStep": "두 집합이 서로소일 때 $A\\cap B=\\varnothing$과 동치인 식을 구분하고 포함관계 $A\\subset B$를 배제하는 단계",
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
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "포함관계",
            "quote": "$A\\subset B$여야",
            "evidenceType": "IMPLIED",
            "justification": "합집합 원소 수 공식으로 A∩B=∅을 도출하고 포함관계가 필요한 A∪B=B를 반례로 배제하였다."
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
    "templateKey": "TPL_OPERATION_DISJOINT_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-086",
    "subUnit": "집합의 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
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
    "content": "다음 중 모든 실수 $x, y$에 대하여 항상 옳은 것은? [4.2점]",
    "choices": [
      "$x^2-4\\ge 0$",
      "$(x-y)^2>0$",
      "$|y|>y$",
      "$\\dfrac{x+y}{2}\\ge\\sqrt{xy}$",
      "$2(x^2+y^2)\\ge(x+y)^2$"
    ],
    "answer": "⑤",
    "solution": "① $x=0$, ② $x=y$, ③ $y=0$일 때 거짓이다. ④ $xy<0$이면 실수 범위에서 $\\sqrt{xy}$가 정의되지 않는다. ⑤ $2(x^2+y^2)-(x+y)^2=(x-y)^2\\ge 0$이므로 모든 실수 $x, y$에 대하여 항상 성립한다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "모든 실수 조건에서 항상 성립하는 절대부등식을 반례와 완전제곱식으로 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "모든 실수 $x,y$에서 등호와 정의역을 확인해 $2(x^2+y^2)-(x+y)^2=(x-y)^2\\ge 0$만 절대부등식임을 판별하는 방법",
    "decisiveStep": "산술·기하평균 부등식은 양수 조건이 필요하므로 모든 실수에서 성립하지 않음을 구별하는 단계",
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
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "반례",
            "quote": "거짓이다.",
            "evidenceType": "IMPLIED",
            "justification": "거짓인 네 보기에 반례와 정의역 제한을 제시하고 완전제곱식으로 ⑤가 항상 참임을 보였다."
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
    "templateKey": "TPL_ABSOLUTE_INEQUALITY_TRUTH_PROOF",
    "rpmPrimaryRecordId": "H1-RPM-099",
    "subUnit": "증명과 절대부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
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
    "content": "두 함수 $f(x)=3x-2$, $g(x)=x+2$에 대하여 $(f\\circ g)(a)=-5$가 성립할 때, 상수 $a$의 값은? [4.2점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "②",
    "solution": "합성함수 $(f\\circ g)(a)$는 $g(a)=a+2$를 먼저 구한 뒤 그 값을 $f$에 대입한다. $f(g(a))=f(a+2)=3(a+2)-2=3a+4=-5$이므로 $3a=-9$, $a=-3$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "두 일차함수의 합성함숫값 방정식에서 상수 $a$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$g(a)=a+2$를 $f(x)=3x-2$에 대입해 $(f\\circ g)(a)=3a+4=-5$를 풀어 $a=-3$을 구하는 방법",
    "decisiveStep": "합성식 $f(g(a))=3(a+2)-2$를 정리해 일차방정식 $3a+4=-5$를 푸는 단계",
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
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대입",
            "quote": "$f$에 대입한다.",
            "evidenceType": "IMPLIED",
            "justification": "g(a)를 f에 대입해 3a+4=-5 일차방정식을 풀었다."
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
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-102",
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
    "points": 4.2,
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
      "명제의 참·거짓"
    ],
    "content": "실수 $x$에 대한 명제 '모든 실수 $x$에 대하여 $x^2+4kx+3k^2\\ge k-2$이다.'가 참이 되도록 하는 실수 $k$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$x^2+4kx+3k^2=(x+2k)^2-k^2$이므로 모든 실수 $x$에 대한 왼쪽 식의 최솟값은 $-k^2$이다. 부등식이 항상 성립하려면 $-k^2\\ge k-2$, 즉 $k^2+k-2=(k+2)(k-1)\\le 0$이어야 한다. 따라서 $-2\\le k\\le 1$이므로 $M=1, m=-2$이고 $M-m=1-(-2)=3$이며 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전칭명제가 참이 되도록 이차식의 최솟값 부등식을 풀어 매개변수의 최댓값과 최솟값의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "이차식 $x^2+4kx+3k^2=(x+2k)^2-k^2$의 최솟값 $-k^2$이 $k-2$ 이상일 조건 $k^2+k-2\\le 0$을 풀어 $M-m=3$을 구하는 방법",
    "decisiveStep": "모든 실수 $x$에서 성립할 조건을 꼭짓점 최솟값 부등식 $-k^2\\ge k-2$로 환원하는 단계",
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
    "crossConceptKeys": [
      "CC_INEQUALITY_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "(x+2k)^2-k^2$",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 완전제곱식으로 정리해 최솟값 -k^2>=k-2 이차부등식을 풀었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임.",
    "problemTypeKey": "PT_QUANTIFIER_NEGATION",
    "templateKey": "TPL_QUANTIFIER_TRUTH_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-093",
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
    "points": 4.2,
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
    "content": "두 함수 $f(x)=x^2-5x$, $g(x)=|x-2|$에 대하여 방정식 $f(g(x))=g(x)$의 모든 실근의 합은? [4.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$t=|x-2|$로 놓으면 $f(t)=t$에서 $t^2-5t=t \\implies t(t-6)=0$이므로 $t=0$ 또는 $t=6$이다. (i) $|x-2|=0$일 때: $x=2$ (ii) $|x-2|=6$일 때: $x=8$ 또는 $x=-4$ 따라서 모든 실근의 합은 $2+8+(-4)=6$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 일차함수와 이차함수의 합성방정식 $f(g(x))=g(x)$를 치환으로 풀어 모든 실근의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=g(x)=|x-2|$로 치환해 $t^2-5t=t$ ($t=0, 6$)를 푼 뒤 $|x-2|=0$과 $|x-2|=6$의 모든 실근 $2, 8, -4$의 합 $6$을 구하는 방법",
    "decisiveStep": "공통식 $t=|x-2|$를 치환해 이차방정식 $t(t-6)=0$을 푼 뒤 절댓값 방정식으로 환원하는 단계",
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
      "CC_QUADRATIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "치환",
            "quote": "$t=|x-2|$로 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "g(x)=t로 치환해 이차방정식을 푼 뒤 절댓값 방정식으로 모든 실근을 구해 합하였다."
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
    "templateKey": "TPL_COMPOSITION_EQUATION_SOLVE",
    "subUnit": "합성함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "대응과 함수"
    ],
    "content": "정의역이 자연수 전체의 집합이고 공역이 실수 전체의 집합인 함수 $f$가 다음 조건을 만족시킨다.\n\n\n(가) $p$가 소수이면 $f(p)=2p$ (나) 임의의 자연수 $m, n$에 대하여 $f(mn)=f(m)+f(n)$\n\n\n이때 $f(288)$의 값은? [4.4점]",
    "choices": [
      "$32$",
      "$30$",
      "$28$",
      "$26$",
      "$24$"
    ],
    "answer": "①",
    "solution": "$288$을 소인수분해하면 $288=2^5\\cdot 3^2$이다. 조건 (나)를 반복 적용하면 $f(2^5)=5f(2)=5\\cdot 4=20$이고 $f(3^2)=2f(3)=2\\cdot 6=12$이다. 따라서 $f(288)=f(2^5\\cdot 3^2)=f(2^5)+f(3^2)=20+12=32$이고 정답은 ①이다.",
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
    "difficultyReason": "로그형 함수 방정식 $f(mn)=f(m)+f(n)$과 소수에서의 함숫값을 이용해 합성수의 함숫값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$288=2^5\\cdot 3^2$으로 소인수분해한 뒤 곱셈-덧셈 변환 $f(mn)=f(m)+f(n)$과 $f(p)=2p$를 적용해 $f(288)=32$를 구하는 방법",
    "decisiveStep": "$288$을 $2^5\\cdot 3^2$으로 소인수분해해 $5f(2)+2f(3)$으로 전개하는 단계",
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
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "소인수분해",
            "quote": "소인수분해하면",
            "evidenceType": "IMPLIED",
            "justification": "288을 2^5*3^2으로 소인수분해한 뒤 f(mn)=f(m)+f(n) 성질을 반복 적용하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_FUNCTIONAL_EQUATION",
    "templateKey": "TPL_FUNCTIONAL_EQUATION_ADDITIVE",
    "subUnit": "함수의 뜻과 대응",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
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
      "드모르간 법칙"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\le 9\\text{인 자연수}\\}$의 두 부분집합 $A, B$에 대하여 $A\\cup B^C=\\{1, 2, 3, 5, 7, 9\\}$, $(A\\cap B^C)^C=\\{1, 3, 4, 6, 8, 9\\}$일 때, 집합 $(A\\cup B)\\cap(A\\cap B)^C$의 모든 원소의 합은? [4.4점]",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "⑤",
    "solution": "$U=\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$이다. $(A\\cap B^C)^C=(A-B)^C=\\{1, 3, 4, 6, 8, 9\\}$이므로 $A-B=\\{2, 5, 7\\}$이다. 드모르간 법칙에 의하여 $(A\\cup B^C)^C=A^C\\cap B=B-A=\\{4, 6, 8\\}$이다. 한편 $(A\\cup B)\\cap(A\\cap B)^C=(A-B)\\cup(B-A)=\\{2, 4, 5, 6, 7, 8\\}$이므로 모든 원소의 합은 $2+4+5+6+7+8=32$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 연산법칙 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "드모르간 법칙으로 차집합 영역을 복원하여 대칭차집합의 모든 원소의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "드모르간 법칙으로 $(A\\cap B^C)^C$에서 $A-B=\\{2,5,7\\}$을, $(A\\cup B^C)^C$에서 $B-A=\\{4,6,8\\}$을 구해 대칭차 원소 합 $32$를 구하는 방법",
    "decisiveStep": "여집합을 취해 $A-B$와 $B-A$를 각각 구하고 합집합 $(A-B)\\cup(B-A)$의 원소를 더하는 단계",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 연산",
      "l3": "집합의 연산법칙",
      "l4": "드모르간 법칙"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_OPERATION_LAW",
      "templateKey": "TPL_OPERATION_LAW_COMPOSITE",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "드모르간법칙",
            "quote": "드모르간 법칙에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "여집합과 드모르간 법칙으로 A-B와 B-A를 각각 구한 뒤 대칭차집합의 원소를 합하였다."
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
    "templateKey": "TPL_OPERATION_LAW_COMPOSITE",
    "rpmPrimaryRecordId": "H1-RPM-091",
    "subUnit": "집합의 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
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
    "content": "다음은 양의 실수 $x, y, z$에 대하여 $x+y+z=5$일 때, $\\sqrt{x+1}+\\sqrt{y+1}+\\sqrt{z+1}\\le 2\\sqrt{6}$이 성립함을 귀류법을 이용하여 증명한 것이다.\n\n\n결론을 부정하여 $\\sqrt{x+1}+\\sqrt{y+1}+\\sqrt{z+1}>2\\sqrt{6}$이라 가정하고 양변을 제곱하면 (가)$+2\\sqrt{(x+1)(y+1)}+2\\sqrt{(y+1)(z+1)}+2\\sqrt{(z+1)(x+1)}>24$ $\\therefore \\sqrt{(x+1)(y+1)}+\\sqrt{(y+1)(z+1)}+\\sqrt{(z+1)(x+1)}>8$ …… ① 한편 산술·기하평균의 관계에 의하여 $x+y+$(나)$\\ge 2\\sqrt{(x+1)(y+1)}$, $y+z+$(나)$\\ge 2\\sqrt{(y+1)(z+1)}$, $z+x+$(나)$\\ge 2\\sqrt{(z+1)(x+1)}$이므로 $2\\sqrt{(x+1)(y+1)}+2\\sqrt{(y+1)(z+1)}+2\\sqrt{(z+1)(x+1)}\\le$(다) 이는 ①에 모순이다.\n\n\n위의 (가), (나), (다)에 알맞은 값을 각각 $p, q, r$이라 할 때, $p+q+r$의 값은? [4.4점]",
    "choices": [
      "$24$",
      "$25$",
      "$26$",
      "$27$",
      "$28$"
    ],
    "answer": "③",
    "solution": "제곱식의 제곱항 합은 $(x+1)+(y+1)+(z+1)=x+y+z+3=5+3=8$이므로 $p=8$이다. $(x+1)+(y+1)=x+y+2$이므로 산술·기하평균의 관계에서 $q=2$이다. 세 부등식의 좌변을 모두 더하면 $2(x+y+z)+6=2\\cdot 5+6=16$이므로 $r=16$이다. 따라서 $p+q+r=8+2+16=26$이고 정답은 ③이다.",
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
    "difficultyReason": "세 무리식 합의 상한 부등식을 귀류법과 산술·기하평균 부등식으로 증명하는 과정의 빈칸을 채우는 문항이다.",
    "level": "중",
    "primaryMethod": "귀류법으로 제곱한 식의 상수항 합 $p=(x+1)+(y+1)+(z+1)=8$, 산술·기하평균 상수항 $q=2$, 합산 우변 $r=16$을 구해 $p+q+r=26$을 계산하는 방법",
    "decisiveStep": "조건 $x+y+z=5$를 대입해 $(가)=8$, $(나)=2$, $(다)=16$을 차례로 결정하는 단계",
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
    "crossConceptKeys": [
      "CC_AM_GM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "산술기하평균",
            "quote": "산술·기하평균의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "제곱 전개식의 합과 산술·기하평균 부등식의 양변 합산으로 빈칸 p, q, r을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임.",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": "TPL_INEQUALITY_CONTRADICTION",
    "rpmPrimaryRecordId": "H1-RPM-098",
    "subUnit": "증명과 절대부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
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
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": null,
    "category": "여러 가지 부등식 > 절대부등식",
    "tags": [
      "방정식과 부등식",
      "여러 가지 부등식",
      "절대부등식",
      "산술·기하평균"
    ],
    "content": "$a>0$, $b>0$이고 $2a+b+ab=16$일 때, $ab$의 최댓값은? [4.4점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$2a>0, b>0$이므로 산술·기하평균의 관계에 의하여 $2a+b\\ge 2\\sqrt{2ab}$이다. 따라서 $ab+2\\sqrt{2ab}\\le 16$이고, $t=\\sqrt{2ab}>0$이라 두면 $ab=\\dfrac{t^2}{2}$이므로 $\\dfrac{t^2}{2}+2t\\le 16$, 즉 $t^2+4t-32=(t-4)(t+8)\\le 0$이다. $t>0$이므로 $t\\le 4$, 즉 $ab=\\dfrac{t^2}{2}\\le 8$이다. 등호는 $2a=b$이고 $ab=8$ ($a=2, b=4$)일 때 성립하므로 최댓값은 $8$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절대부등식 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 곱이 섞인 등식 조건에서 산술·기하평균 부등식과 치환 이차부등식으로 곱의 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "양수 $2a, b$에 산술·기하평균을 적용해 $ab+2\\sqrt{2ab}\\le 16$을 얻고 $t=\\sqrt{2ab}$ 치환으로 이차부등식 $t^2+4t-32\\le 0$을 풀어 $ab\\le 8$을 구하는 방법",
    "decisiveStep": "$2a+b\\ge 2\\sqrt{2ab}$를 원식에 대입한 뒤 $t=\\sqrt{2ab}>0$으로 치환해 이차부등식을 푸는 단계",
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
    "crossConceptKeys": [
      "CC_INEQUALITY_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "산술기하평균",
            "quote": "산술·기하평균의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "2a+b에 산술·기하평균을 적용한 뒤 √(2ab)=t로 치환해 이차부등식을 풀었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임.",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_PRODUCT_EXTREMUM",
    "rpmPrimaryRecordId": "H1-RPM-049",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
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
    "content": "전체집합 $U=\\{2^n\\mid n<7\\}\\cup\\{5\\}$ ($n$은 자연수)의 부분집합 $A$에 대하여 집합 $A$의 모든 원소의 합을 $S(A)$라 하자. $U$의 두 부분집합 $X, Y$가 다음 조건을 만족시킬 때, 집합 $X$의 개수는? [4.6점]\n\n\n(가) $X^C\\cup Y^C=U$ (나) $U-X=X^C-(X\\cup Y^C)$ (다) $S(X)-S(Y)>0$ (라) $n(X)$의 값은 홀수",
    "choices": [
      "$31$",
      "$30$",
      "$29$",
      "$28$",
      "$27$"
    ],
    "answer": "①",
    "solution": "$U=\\{2, 4, 5, 8, 16, 32, 64\\}$이고 $S(U)=131$이다. (가)에서 $X\\cap Y=\\varnothing$이고, (나)에서 $X^C=X^C\\cap Y$, 즉 $X^C\\subset Y$이므로 $Y=X^C$이다. (다)에서 $S(X)>S(X^C)=131-S(X) \\implies S(X)>65.5$이다. (i) $64\\in X$일 때: $n(X)$가 홀수이려면 나머지 $6$개 원소 중 짝수 개를 골라야 한다($2^5=32$가지). 단, 아무것도 고르지 않으면 $S(X)=64<65.5$이므로 제외하면 $31$가지이다. (ii) $64\\notin X$일 때: 나머지 $6$개 원소의 합은 $67$인데, $n(X)$가 홀수이려면 최대 $5$개만 고를 수 있고 이때 합이 최대 $67-2=65<65.5$이므로 조건 (다)에 어긋난다. 따라서 구하는 집합 $X$의 개수는 $31$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합 연산 조건과 원소 합 부등식, 원소 수 홀짝 조건을 결합해 부분집합 개수를 경우 분류로 세는 문항이다.",
    "level": "상",
    "primaryMethod": "(가), (나)에서 $Y=X^C$를 도출하고 $S(X)>65.5$와 $n(X)$ 홀수 조건에 따라 최대 원소 $64$ 포함 여부로 나누어 $31$개를 구하는 방법",
    "decisiveStep": "원소 $64$를 포함하면 나머지 $6$개에서 짝수 개(공집합 제외 $2^5-1=31$)를 고르고, $64$를 제외하면 불가능함을 보이는 단계",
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
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "포함관계",
            "quote": "$X^C\\subset Y$",
            "evidenceType": "IMPLIED",
            "justification": "집합 조건으로 Y=X^C를 확정한 뒤 64 포함 여부와 원소 수 홀짝 조건으로 경우를 나누어 세었다."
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
    "templateKey": "TPL_SUBSET_COUNT_SET_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-083",
    "subUnit": "집합의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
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
    "content": "$f(0)=2$인 이차함수 $f(x)$에 대하여 정의역과 공역이 모두 실수 전체인 함수 $g(x)$를 $g(x)=\\begin{cases}f(x)&(x\\le 1)\\\\ |f(x)-8|&(x>1)\\end{cases}$라 하자. 함수 $g(x)$가 일대일대응일 때, $g(1)+g(2)$의 값은? [4.6점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$x\\le 1$에서 음의 값을 제한 없이 가지려면 $f(x)$는 위로 볼록한 이차함수여야 하며, 양 구간 모두에서 일대일이 되려면 대칭축은 $x=1$이어야 한다. $v=f(1)$이라 하면 첫째 구간의 치역은 $(-\\infty, v]$이다. $x>1$에서 $f(x)<v$이고 오른쪽 구간이 일대일이려면 $v\\le8$이어야 하므로 $g(x)=8-f(x)$의 치역은 $(8-v, \\infty)$이다. 두 치역이 빈틈없이 만나려면 $v=8-v$, 즉 $v=4$여야 한다. 축이 $x=1$이고 $f(0)=2$이므로 대칭성에 의해 $f(2)=2$이다. 따라서 $g(1)=f(1)=4$, $g(2)=|f(2)-8|=6$이므로 $g(1)+g(2)=10$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 포함된 구간별 이차함수가 실수 전체에서 일대일대응이 되기 위한 축·치역 조건을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "구간별 함수 $g(x)$가 일대일대응이 되려면 위로 볼록 이차함수 $f$의 축이 $x=1$이고 두 치역 경계 $v=8-v$가 일치해야 함을 이용해 $g(1)+g(2)=10$을 구하는 방법",
    "decisiveStep": "축이 $h=1$이어야 양 구간에서 단조감소함을 밝히고 치역 연결 $v=8-v \\implies v=4$와 대칭성 $f(2)=f(0)=2$를 이용하는 단계",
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
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "치역",
            "quote": "첫째 구간의 치역",
            "evidenceType": "IMPLIED",
            "justification": "두 구간에서 일대일대응이 되기 위한 위로 볼록·축 x=1 조건과 치역 연결 v=8-v를 풀었다."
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
    "rpmPrimaryRecordId": "H1-RPM-106",
    "subUnit": "함수의 뜻과 대응",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "essay",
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
    "content": "[단답형 1] 자연수 $k$의 양의 약수의 집합을 $A_k$라 하자. 세 조건 $p, q, r$이 $p: x\\in A_{36}$, $q: x\\in A_m$, $r: x\\in A_n$일 때, 조건 $p$가 $q$이기 위한 필요조건이지만 충분조건이 아니고, $r$이기 위한 충분조건이지만 필요조건이 아닐 때, $m$의 최댓값과 $n$의 최솟값의 합을 구하시오. [4점]",
    "choices": [],
    "answer": "$90$",
    "solution": "$p$가 $q$이기 위한 필요조건이지만 충분조건이 아니므로 $A_m\\subsetneq A_{36}$이다. 따라서 $m$은 $36$의 진약수이므로 최댓값은 $18$이다. $p$가 $r$이기 위한 충분조건이지만 필요조건이 아니므로 $A_{36}\\subsetneq A_n$이다. 따라서 $n$은 $36$이 아닌 $36$의 배수이므로 최솟값은 $72$이다. 그러므로 구하는 합은 $18+72=90$이다.",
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
    "difficultyReason": "양의 약수 집합의 진부분집합 포함관계를 필요·충분조건과 연결해 최대·최소 자연수의 합을 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "약수 집합 포함관계 $A_m\\subsetneq A_{36}\\subsetneq A_n$에서 $36$의 진약수 최댓값 $m=18$과 진배수 최솟값 $n=72$의 합 $90$을 구하는 방법",
    "decisiveStep": "필요조건·충분조건 방향을 진부분집합 포함 $A_m\\subsetneq A_{36}\\subsetneq A_n$으로 바꾸는 단계",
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
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "약수",
            "quote": "$36$의 진약수",
            "evidenceType": "IMPLIED",
            "justification": "필요조건·충분조건을 약수 집합의 진부분집합 포함관계로 바꾸어 진약수 최댓값과 배수 최솟값을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임.",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_SET_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-096",
    "subUnit": "필요조건과 충분조건",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "단답형",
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
    "content": "[단답형 2] 정삼각형 $ABC$의 내부에 한 변의 길이가 각각 $x, y$인 두 정삼각형 $T_1, T_2$가 두 밑변이 $BC$ 위에서 끝점 하나만 맞대어 변 전체를 덮도록 놓여 있다. 큰 정삼각형의 한 변의 길이를 고정한다. 정삼각형 $ABC$에서 두 정삼각형 $T_1, T_2$를 제외한 부분의 넓이의 최댓값이 $2\\sqrt{3}$일 때, 정삼각형 $ABC$의 둘레의 길이를 구하시오. [5점]",
    "choices": [],
    "answer": "$12$",
    "solution": "제외한 부분의 넓이는 $\\dfrac{\\sqrt{3}}{4}\\bigl((x+y)^2-x^2-y^2\\bigr)=\\dfrac{\\sqrt{3}}{2}xy$이다. $x>0, y>0$이므로 산술·기하평균의 관계에 의하여 $xy\\le\\dfrac{(x+y)^2}{4}$ (등호는 $x=y$일 때 성립)이다. 따라서 넓이의 최댓값은 $\\dfrac{\\sqrt{3}}{8}(x+y)^2=2\\sqrt{3}$이므로 $(x+y)^2=16$, 즉 $BC=x+y=4$이다. 그러므로 정삼각형 $ABC$의 둘레의 길이는 $3\\times 4=12$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "정삼각형 내부 내접 도형은 AUTHOR_GUIDE 도식 규격 외여서 발문에 두 작은 정삼각형 변의 길이 x, y와 BC=x+y 조건을 완결 명시해 독립 풀이 가능하게 구성함.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q19"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 그래프·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "VISUAL_SPEC_PENDING",
        "sourceQid": "Q19"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정삼각형 내부에 내접하는 두 정삼각형을 제외한 도형의 넓이 최댓값에 산술·기하평균을 적용해 둘레를 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "정삼각형 넓이 차 $\\dfrac{\\sqrt{3}}{4}\\{(x+y)^2-x^2-y^2\\}=\\dfrac{\\sqrt{3}}{2}xy$에 산술·기하평균을 적용해 최댓값 $\\dfrac{\\sqrt{3}}{8}(x+y)^2=2\\sqrt{3}$에서 둘레 $12$를 구하는 방법",
    "decisiveStep": "남은 부분 넓이를 $\\dfrac{\\sqrt{3}}{2}xy$로 정리하고 $xy\\le\\dfrac{(x+y)^2}{4}$를 적용하는 단계",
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
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_AM_GM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "산술기하평균",
            "quote": "산술·기하평균의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "정삼각형 넓이 차를 (√3/2)xy로 정리한 뒤 산술·기하평균 부등식으로 변의 길이 합을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-06)로 이동한 단원임.",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
    "templateKey": "TPL_AMGM_PRODUCT_EXTREMUM",
    "subUnit": "증명과 절대부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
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
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "그래프 대칭"
    ],
    "content": "[서술형 1] 함수 $f(x)=x^2+\\dfrac{11}{4}$ ($x\\ge 0$)에 대하여 $y=f(x)$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 직선 $y=-x+k$와 만나는 두 점을 각각 $A, B$라 하자. 선분 $AB$의 길이가 최소가 될 때, 삼각형 $OAB$의 넓이를 구하는 과정을 서술하시오. (단, $k$는 $\\dfrac{11}{4}$ 이상인 상수이고, $O$는 원점이다.) [10점]",
    "choices": [],
    "answer": "$\\dfrac{35}{8}$",
    "solution": "두 함수 $y=f(x)$와 $y=f^{-1}(x)$의 그래프는 직선 $y=x$에 대하여 대칭이고, 직선 $y=-x+k$는 직선 $y=x$에 수직이므로 교점 $A$의 좌표를 $(t, f(t))$ ($t\\ge 0$)라 하면 $B$의 좌표는 $(f(t), t)$이다. 따라서 $\\overline{AB}=\\sqrt{(f(t)-t)^2+(t-f(t))^2}=\\sqrt{2}|f(t)-t|$이다. $f(t)-t=t^2-t+\\dfrac{11}{4}=\\left(t-\\dfrac{1}{2}\\right)^2+\\dfrac{5}{2}>0$이므로 $t=\\dfrac{1}{2}$일 때 $\\overline{AB}$가 최소이다. 이때 $f\\left(\\dfrac{1}{2}\\right)=\\dfrac{1}{4}+\\dfrac{11}{4}=3$이므로 $A\\left(\\dfrac{1}{2}, 3\\right)$, $B\\left(3, \\dfrac{1}{2}\\right)$이다. 그러므로 삼각형 $OAB$의 넓이는 $\\dfrac{1}{2}\\left|3\\cdot 3-\\dfrac{1}{2}\\cdot\\dfrac{1}{2}\\right|=\\dfrac{1}{2}\\cdot\\dfrac{35}{4}=\\dfrac{35}{8}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 역함수의 그래프가 기울기 $-1$인 직선과 만나는 두 점 사이의 최소 거리를 구해 삼각형 넓이를 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$y=f(x)$와 $y=f^{-1}(x)$ 위의 두 교점 $A(t, f(t)), B(f(t), t)$의 거리 $\\sqrt{2}|f(t)-t|$를 완전제곱식으로 최소화해 $t=\\dfrac{1}{2}$일 때 $\\triangle OAB=\\dfrac{35}{8}$을 구하는 방법",
    "decisiveStep": "$f(t)-t=\\left(t-\\dfrac{1}{2}\\right)^2+\\dfrac{5}{2}$에서 $t=\\dfrac{1}{2}$일 때 최솟값이 됨을 보이고 좌표 $A\\left(\\dfrac{1}{2},3\\right), B\\left(3,\\dfrac{1}{2}\\right)$로 넓이를 구하는 단계",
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
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "$f(t)-t=t^2-t+\\dfrac{11}{4}=\\left(t-\\dfrac{1}{2}\\right)^2+\\dfrac{5}{2}>0$",
            "evidenceType": "IMPLIED",
            "justification": "y=x 대칭성으로 A, B 좌표를 (t,f(t)), (f(t),t)로 두고 f(t)-t의 완전제곱식 최솟값으로 넓이를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY",
    "rpmPrimaryRecordId": "H1-RPM-105",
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
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "대응과 함수"
    ],
    "content": "[서술형 2] $a>0$인 실수 $a$와 자연수 $b$에 대하여 세 집합 $A=\\{(x, y)\\mid y=x, y=x^2-2x-4\\}$, $B=\\{(x, y)\\mid y=x, (x-2a)^2+(y-a)^2=a^2\\}$, $C=\\{(x, y)\\mid y=x, y=|bx+4-4b|\\}$가 있다. $n(A\\cup B\\cup C)=3$일 때, $a+b$의 값을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$5$",
    "solution": "세 집합은 모두 직선 $y=x$ 위의 교점 집합이므로 각 교점의 $x$좌표의 합집합 원소 개수가 $3$이어야 한다. (i) 집합 $A$: $x=x^2-2x-4 \\implies (x-4)(x+1)=0$이므로 $x=-1, 4$이다. (ii) 집합 $B$: $(x-2a)^2+(x-a)^2=a^2 \\implies 2(x-a)(x-2a)=0$이므로 $x=a, 2a$이다 ($a>0$). (iii) 집합 $C$: $x=|bx+4-4b|$에서 $b=1$이면 $x=|x|$로 해가 무수히 많아 $n(C)=\\infty$가 되므로 $b>1$이다. 그러면 $x=4$ 또는 $x=\\dfrac{4(b-1)}{b+1}$ ($0<\\dfrac{4(b-1)}{b+1}<4$)이다. 이미 $-1, 4$가 존재하고 양수 $a<2a$, $0<\\dfrac{4(b-1)}{b+1}<4$가 합쳐져 합집합의 원소가 $3$개가 되려면 $2a=4$이고 $a=\\dfrac{4(b-1)}{b+1}$이어야 한다. 따라서 $a=2$이고 $\\dfrac{4(b-1)}{b+1}=2 \\implies 2(b-1)=b+1 \\implies b=3$이다. 그러므로 $a+b=2+3=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선, 원, 절댓값 그래프와 직선 $y=x$의 교점 집합의 합집합 원소 수 조건으로 미지수를 확정하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$A, B, C$의 $y=x$ 위 교점 $x$좌표를 각각 $\\{-1, 4\\}$, $\\{a, 2a\\}$, $\\left\\{4, \\dfrac{4(b-1)}{b+1}\\right\\}$로 구한 뒤 합집합 원소가 $3$개가 되도록 $2a=4, a=\\dfrac{4(b-1)}{b+1}$을 연립해 $a+b=5$를 구하는 방법",
    "decisiveStep": "$b=1$이면 해가 무수히 많아 불가함을 배제하고 $0<\\dfrac{4(b-1)}{b+1}<4$가 $a=2$와 같아야 함을 판정하는 단계",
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
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION",
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_2학기_중간_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "원소",
            "quote": "합집합의 원소가 $3$개",
            "evidenceType": "IMPLIED",
            "justification": "세 식을 y=x와 연립해 교점 x좌표를 구하고 원소 수가 3개가 되도록 양수 근들을 일치시켰다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-03, H22-C2-05, H22-C2-07)가 결합된 단원임.",
    "problemTypeKey": "PT_SET_CONSTRUCTION",
    "templateKey": "TPL_SET_EQUATION_SOLUTION",
    "rpmPrimaryRecordId": "H1-RPM-085",
    "subUnit": "집합의 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
  }
];
