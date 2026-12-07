window.examTitle = "23_강남여고_2학기_중간_고1_유사";
window.examDisplayTitle = "23_강남여고_2학기_중간_고1_유사";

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
    "content": "집합 $A=\\{2, 4, 6\\}$에 대하여 다음 중 옳은 것은? [2.9점]",
    "choices": [
      "$4\\subset A$",
      "$\\{4\\}\\in A$",
      "$\\{4\\}\\subset A$",
      "$6\\notin A$",
      "$\\{8\\}\\subset A$"
    ],
    "answer": "③",
    "solution": "① $4$는 $A$의 원소이므로 $4\\in A$이다. ② $\\{4\\}$는 집합이며 $A$의 원소가 아니다. ③ $\\{4\\}$의 유일한 원소 $4$가 $A$에 속하므로 $\\{4\\}\\subset A$는 옳다. ④ $6\\in A$이다. ⑤ $8\\notin A$이므로 $\\{8\\}\\not\\subset A$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합과 원소, 부분집합 기호의 올바른 사용을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "원소 기호 $\\in$과 부분집합 기호 $\\subset$을 구분하여 $\\{4\\}\\subset A$만 참임을 판별하는 방법",
    "decisiveStep": "원소 $4$로 이루어진 집합 $\\{4\\}$가 $A$의 부분집합임을 구별하는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "원소",
            "quote": "$A$의 원소",
            "evidenceType": "IMPLIED",
            "justification": "각 보기의 왼쪽 대상이 원소인지 집합인지 구분해 기호 참·거짓을 판별하였다."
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
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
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
    "content": "전체집합 $U$의 두 부분집합 $A$, $B$에 대하여 $n(U)=50$, $n(A)=22$, $n(A\\cap B)=8$, $n(A^C\\cap B^C)=15$일 때, $n(B)$의 값은? [3점]",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "⑤",
    "solution": "드모르간 법칙에 의하여 $A^C\\cap B^C=(A\\cup B)^C$이다. $n((A\\cup B)^C)=15$이므로 $n(A\\cup B)=50-15=35$이다. $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$에서 $35=22+n(B)-8$이므로 $n(B)=21$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "드모르간 법칙과 합집합의 원소 개수 공식으로 미지 집합의 원소 수를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "드모르간 법칙 $A^C\\cap B^C=(A\\cup B)^C$로 $n(A\\cup B)=35$를 구한 뒤 포함배제 원리로 $n(B)=21$을 구하는 방법",
    "decisiveStep": "$n((A\\cup B)^C)=15$에서 $n(A\\cup B)=35$를 먼저 구하는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "드모르간법칙",
            "quote": "드모르간 법칙",
            "evidenceType": "IMPLIED",
            "justification": "드모르간 법칙으로 합집합의 원소 수를 구하고 합집합 원소 수 공식에 대입하였다."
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
    "rpmPrimaryRecordId": "H1-RPM-087",
    "subUnit": "집합의 원소의 개수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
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
    "subUnitKey": "H15-SB-01-SET_OPERATION",
    "conceptClusterKey": "H15-SB-01-SET_OPERATION",
    "category": "집합의 연산 > 여집합과 차집합",
    "tags": [
      "집합과 명제",
      "집합의 연산",
      "여집합과 차집합",
      "차집합"
    ],
    "content": "두 집합 $A=\\{4, a, a+3\\}$, $B=\\{6, 2a, a^2-2a+5\\}$에 대하여 $A-B=\\{2\\}$일 때, 집합 $A$의 모든 원소의 합은? (단, $a$는 상수) [3.1점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "$A-B=\\{2\\}$이므로 $2\\in A$여야 한다. $4\\ne 2$이므로 $a=2$ 또는 $a+3=2$ ($a=-1$)이다. (i) $a=2$일 때: $A=\\{2, 4, 5\\}$, $B=\\{4, 5, 6\\}$이므로 $A-B=\\{2\\}$가 성립한다. (ii) $a=-1$일 때: $A=\\{-1, 2, 4\\}$, $B=\\{-2, 6, 8\\}$이므로 $A-B=\\{-1, 2, 4\\}$가 되어 조건에 어긋난다. 따라서 $A=\\{2, 4, 5\\}$이고 모든 원소의 합은 $2+4+5=11$이며 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여집합과 차집합 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차집합의 유일 원소 조건으로 미정계수 후보를 구하고 집합 원소를 대조해 확정하는 문항이다.",
    "level": "하",
    "primaryMethod": "$A-B=\\{2\\}$에서 $2\\in A$가 되는 후보 $a=2$와 $a=-1$을 각각 $B$와 대조해 $a=2$만 성립함을 확인하고 합 $11$을 구하는 방법",
    "decisiveStep": "$a=2$와 $a=-1$일 때 차집합 $A-B$를 직접 계산해 $a=-1$을 배제하는 단계",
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
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "원소",
            "quote": "$2\\in A$여야",
            "evidenceType": "IMPLIED",
            "justification": "2가 A의 원소이므로 a=2와 a=-1을 나누어 B의 원소와 대조하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SET_AGGREGATE",
    "templateKey": "TPL_SET_ELEMENT_SUM",
    "rpmPrimaryRecordId": "H1-RPM-089",
    "subUnit": "집합의 연산",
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
    "content": "전체집합 $U$의 두 부분집합 $A$, $B$에 대하여 $n(U)=45$, $n(A)=26$, $n(B)=21$, $n(A\\cup B)=38$일 때, 집합 $(A\\cap B)\\cup(A\\cup B)^C$의 원소의 개수는? [3.2점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "①",
    "solution": "두 집합 $A\\cap B$와 $(A\\cup B)^C$는 서로소이다. $n(A\\cap B)=26+21-38=9$이고 $n((A\\cup B)^C)=45-38=7$이다. 따라서 구하는 원소의 개수는 $9+7=16$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "벤다이어그램 색칠 영역 도식은 AUTHOR_GUIDE 도식 규격 외여서 발문에 색칠 영역을 나타내는 집합식 (A∩B)∪(A∪B)^C를 명시해 독립 풀이 가능하게 구성함.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q04"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·대응 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q04"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벤다이어그램의 영역을 집합 연산으로 표현하고 두 서로소 영역의 원소 수를 더하는 문항이다.",
    "level": "하",
    "primaryMethod": "영역 $(A\\cap B)\\cup(A\\cup B)^C$가 서로소인 두 집합의 합집합임을 이용해 $n(A\\cap B)=9$와 $n((A\\cup B)^C)=7$을 더하는 방법",
    "decisiveStep": "포함배제 원리로 $n(A\\cap B)=9$를 구하고 여집합 $7$을 더하는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "여집합",
            "quote": "$(A\\cup B)^C$",
            "evidenceType": "IMPLIED",
            "justification": "교집합 원소 수 9와 합집합의 여집합 원소 수 7을 각각 구해 합하였다."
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
    "rpmPrimaryRecordId": "H1-RPM-087",
    "subUnit": "집합의 원소의 개수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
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
    "content": "〈보기〉에서 참인 명제만을 있는 대로 고른 것은? [3.4점]\n\n\nㄱ. 모든 자연수 $x$에 대하여 $3x-2>0$이다. ㄴ. 어떤 자연수 $x$에 대하여 $x^2-4x=0$이다. ㄷ. 어떤 실수 $x$에 대하여 $x^2+2x+5=0$이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. 자연수 $x\\ge 1$이므로 $3x-2\\ge 1>0$이어서 참이다. ㄴ. $x(x-4)=0$을 만족하는 자연수 $x=4$가 존재하므로 참이다. ㄷ. 모든 실수 $x$에 대하여 $x^2+2x+5=(x+1)^2+4>0$이므로 만족하는 실수가 존재하지 않아 거짓이다. 따라서 옳은 것은 ㄱ, ㄴ이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'모든'과 '어떤'이 포함된 전칭·존재 명제의 참·거짓을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "전칭명제 ㄱ은 최솟값 $x=1$로, 존재명제 ㄴ은 해 $x=4$로 참임을 보이고 ㄷ은 완전제곱식 $(x+1)^2+4>0$으로 거짓임을 판별하는 방법",
    "decisiveStep": "ㄷ의 이차식 $x^2+2x+5=(x+1)^2+4>0$에서 실근이 없음을 보이는 단계",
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
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "완전제곱식",
            "quote": "$x^2+2x+5=(x+1)^2+4>0$",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 완전제곱식으로 변형해 0이 되는 실수가 없음을 보였다."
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
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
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
    "content": "조건 '$p: x=2$'가 조건 $q$이기 위한 충분조건일 때, 다음 중 $q$가 될 수 있는 것은? [3.5점]",
    "choices": [
      "$x=3$",
      "$x<4$",
      "$x>3$",
      "$2x+1=7$",
      "$x^2=x+3$"
    ],
    "answer": "②",
    "solution": "$p$가 $q$이기 위한 충분조건이려면 $x=2$일 때 $q$가 참이어야 한다. 각 보기에 $x=2$를 대입하여 참인지 확인하면 $2<4$인 ② $x<4$만 참이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요조건·충분조건 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "충분조건의 정의를 이용해 $x=2$를 포함하는 조건을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$p: x=2$가 $q$이기 위한 충분조건이므로 $x=2$를 대입했을 때 참이 되는 부등식 $x<4$를 찾는 방법",
    "decisiveStep": "진리집합 $\\{2\\}$를 포함하는 조건 $x<4$를 고르는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대입",
            "quote": "$x=2$를 대입하여",
            "evidenceType": "IMPLIED",
            "justification": "각 보기에 x=2를 대입하여 p⇒q가 성립하는 조건을 찾았다."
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
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-096",
    "subUnit": "필요조건과 충분조건",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.7,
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
    "content": "두 집합 $X=\\{1, 2, 3\\}$, $Y=\\{p, q, r\\}$에 대하여 대응 $f: X\\to Y$가 $f(1)=q$, $f(2)=q$, $f(3)=r$로 정의될 때, 이에 대한 설명으로 옳지 않은 것은? [3.7점]",
    "choices": [
      "$Y$의 원소 $p$에 대응하는 $X$의 원소가 없으므로 함수가 아니다.",
      "공역은 $\\{p, q, r\\}$이다.",
      "치역은 $\\{q, r\\}$이다.",
      "$f(1)=q$이다.",
      "정의역은 $\\{1, 2, 3\\}$이다."
    ],
    "answer": "①",
    "solution": "정의역 $X=\\{1, 2, 3\\}$의 모든 원소가 각각 공역 $Y=\\{p, q, r\\}$의 원소 하나에 대응하므로 $f$는 함수이다. 공역의 원소 $p$에 대응하는 정의역의 원소가 없어도 함수 성립에는 문제가 없으며 치역은 $\\{q, r\\}$이다. 따라서 옳지 않은 설명은 ①이고 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "화살표 대응 다이어그램은 AUTHOR_GUIDE 도식 규격 외여서 발문에 f(1), f(2), f(3)의 대응값을 명시해 독립 풀이 가능하게 구성함.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q07"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·대응 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대응 관계에서 정의역·공역·치역과 함수의 성립 조건을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "정의역 $X=\\{1,2,3\\}$의 모든 원소가 공역 $Y=\\{p,q,r\\}$의 원소에 하나씩 대응하므로 치역이 공역과 달라도 함수임을 판별하는 방법",
    "decisiveStep": "공역의 원소 $p$가 선택받지 못해도 함수의 정의를 만족함을 구별하는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "공역",
            "quote": "공역의 원소 $p$",
            "evidenceType": "IMPLIED",
            "justification": "정의역 모든 원소의 단일 대응 여부와 공역 내 미대응 원소 허용 여부를 대조하였다."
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
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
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
    "category": "함수 > 함수의 성질",
    "tags": [
      "함수",
      "함수의 성질",
      "항등함수·상수함수"
    ],
    "content": "집합 $X=\\{-1, 0, 1\\}$에 대하여 다음 중 $X$에서 $X$로의 항등함수인 것은? [3.8점]",
    "choices": [
      "$f(x)=-3x$",
      "$g(x)=x^2$",
      "$j(x)=\\begin{cases}-1&(x\\ge 0)\\\\ |x-1|&(x<0)\\end{cases}$",
      "$i(x)=\\sqrt{x}$",
      "$h(x)=x^5$"
    ],
    "answer": "⑤",
    "solution": "항등함수는 $X$의 모든 원소 $x$에 대해 함숫값이 $x$여야 한다. ① $f(1)=-3\\ne 1$, ② $g(-1)=1\\ne -1$, ④ $i(-1)$은 실수가 아니며, ③ $j(0)=-1\\ne 0$이다. ⑤ $h(x)=x^5$은 $h(-1)=-1$, $h(0)=0$, $h(1)=1$이므로 항등함수이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합에서 항등함수의 정의 $f(x)=x$를 만족하는 식을 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "정의역 $X=\\{-1,0,1\\}$의 세 원소를 대입해 모두 $f(x)=x$를 만족하는 $h(x)=x^5$를 찾는 방법",
    "decisiveStep": "$-1, 0, 1$을 각 함수에 대입해 항등함수가 아닌 반례를 제거하는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "함숫값",
            "quote": "$h(-1)=-1$, $h(0)=0$, $h(1)=1$",
            "evidenceType": "IMPLIED",
            "justification": "정의역 세 원소 -1, 0, 1을 대입해 f(x)=x가 모두 성립하는 식을 확인하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-107",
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
    "points": 3.9,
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
    "content": "두 집합 $X=\\{1, 2, 3, 4\\}$, $Y=\\{4, 5, 6, 7\\}$에 대하여 두 함수 $f: X\\to Y$, $g: Y\\to X$가 $f(1)=6, f(2)=4, f(3)=5, f(4)=7$이고 $g(4)=2, g(5)=1, g(6)=3, g(7)=4$로 정의될 때, $(g\\circ f)(1)+(f\\circ g)(5)$의 값은? [3.9점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$(g\\circ f)(1)=g(f(1))=g(6)=3$이고, $(f\\circ g)(5)=f(g(5))=f(1)=6$이다. 따라서 구하는 값은 $3+6=9$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "화살표 대응 다이어그램은 AUTHOR_GUIDE 도식 규격 외여서 발문에 f와 g의 각 원소 대응값을 명시해 독립 풀이 가능하게 구성함.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·대응 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q09"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합에 정의된 두 함수의 합성함숫값의 합을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 대응값으로 $(g\\circ f)(1)=g(f(1))=g(6)=3$과 $(f\\circ g)(5)=f(g(5))=f(1)=6$을 차례로 계산해 합 $9$를 구하는 방법",
    "decisiveStep": "안쪽 함수 $f(1)=6$과 $g(5)=1$을 먼저 구한 뒤 바깥쪽 함수에 대입하는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "함숫값",
            "quote": "$(g\\circ f)(1)=g(f(1))=g(6)=3$",
            "evidenceType": "IMPLIED",
            "justification": "합성 순서를 따라 내부 함숫값을 먼저 읽고 외부 함수에 대입해 합을 구하였다."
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
    "points": 4,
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
    "content": "함수 $f(x)=ax-5$와 그 역함수 $f^{-1}(x)$가 서로 같을 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "$f(x)=ax-5$가 역함수를 가지므로 $a\\ne 0$이다. $y=ax-5$에서 $x=\\dfrac{y+5}{a}$이므로 $f^{-1}(x)=\\dfrac{1}{a}x+\\dfrac{5}{a}$이다. $f(x)=f^{-1}(x)$이므로 계수를 비교하면 $a=\\dfrac{1}{a}$, $-5=\\dfrac{5}{a}$이다. 두 번째 식에서 $a=-1$이며 첫 번째 식도 만족하므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수가 자기 자신의 역함수와 같을 조건을 계수 비교로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "일차함수 $f(x)=ax-5$의 역함수 $f^{-1}(x)=\\dfrac{1}{a}x+\\dfrac{5}{a}$를 구하고 계수를 비교해 $a=-1$을 구하는 방법",
    "decisiveStep": "$f(x)=f^{-1}(x)$에서 상수항 비교 $-5=\\dfrac{5}{a}$로 $a=-1$을 확정하는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "계수비교",
            "quote": "계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "역함수를 x, y를 바꾸어 직접 구한 뒤 일차항과 상수항 계수를 비교하였다."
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
    "content": "실수 $a$, $b$에 대하여 다음 중 역과 대우가 모두 참인 명제는? [4.1점]",
    "choices": [
      "$a=2$이고 $b=4$이면 $ab=8$이다.",
      "$ab>0$이면 $a>0$이고 $b>0$이다.",
      "두 삼각형이 서로 합동이면 그 둘레의 길이가 같다.",
      "$a^2+b^2=0$이면 $|a|+|b|=0$이다.",
      "$a>b$이면 $a^2>b^2$이다."
    ],
    "answer": "④",
    "solution": "명제와 대우는 참·거짓이 같으므로 원래 명제와 역이 모두 참인 것을 찾으면 된다. ① 역은 $(a,b)=(1,8)$이 반례이다. ② $a=b=-1$일 때 원래 명제가 거짓이다. ③ 둘레가 같아도 합동이 아닌 삼각형이 있으므로 역이 거짓이다. ④ $a^2+b^2=0 \\iff a=b=0 \\iff |a|+|b|=0$이므로 원래 명제(대우)와 역이 모두 참이다. ⑤ $a=1, b=-2$일 때 원래 명제가 거짓이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역·이·대우 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "명제의 역과 대우가 모두 참이 되는 동치 명제를 반례 판별로 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "원래 명제와 대우의 참·거짓이 같으므로 원래 명제와 역이 모두 참인 필요충분조건 명제 '$a^2+b^2=0$이면 $|a|+|b|=0$이다.'를 찾는 방법",
    "decisiveStep": "나머지 네 보기의 역이나 원래 명제에 대한 반례를 들어 거짓임을 제외하는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "반례",
            "quote": "$(a,b)=(1,8)$",
            "evidenceType": "IMPLIED",
            "justification": "거짓인 보기들에 구체적 반례를 제시하고 동치 관계인 ④만 역과 대우가 모두 참임을 확인하였다."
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
    "content": "실수 $x$에 대하여 명제 '$x<2a-4$ 또는 $x>a^2+a-1$이면 $a-2<x<a+3$이다.'의 역이 거짓이 되도록 하는 양의 정수 $a$의 개수는? [4.2점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "주어진 명제의 역은 '$a-2<x<a+3$이면 $x<2a-4$ 또는 $x>a^2+a-1$이다.'이다. 역이 거짓이 되려면 가정 $(a-2, a+3)$과 결론의 부정 $[2a-4, a^2+a-1]$의 공통부분이 공집합이 아니어야 한다. 양의 정수 $a\\ge 1$에 대해 $a^2+a-1 \\ge 2a-4$이고 $a^2+a-1 \\ge a-1 > a-2$이므로, 공통부분이 존재할 조건은 $2a-4 < a+3$, 즉 $a<7$이다. 따라서 양의 정수 $a$는 $1, 2, 3, 4, 5, 6$의 $6$개이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수를 포함한 명제의 역이 거짓이 되도록 반례 구간의 교집합 조건을 푸는 문항이다.",
    "level": "상",
    "primaryMethod": "역의 가정 $(a-2, a+3)$과 역의 결론의 부정 $[2a-4, a^2+a-1]$이 겹치도록 하는 양의 정수 $a\\in\\{1,2,3,4,5,6\\}$ $6$개를 구하는 방법",
    "decisiveStep": "역이 거짓이 될 조건을 두 구간 $(a-2, a+3)$과 $[2a-4, a^2+a-1]$의 공통부분 존재로 번역하는 단계",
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
      "CC_LINEAR_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부정",
            "quote": "결론의 부정",
            "evidenceType": "IMPLIED",
            "justification": "역의 가정 구간과 결론의 부정 구간이 겹칠 부등식 조건 2a-4<a+3을 풀었다."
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
    "points": 4.3,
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
      "코시형 기본"
    ],
    "content": "실수 $x, y$에 대하여 $x^2+y^2=20$일 때, $(2x+y)^2$의 최댓값과 그때의 양수 $x$의 값을 순서대로 적은 것은? [4.3점]",
    "choices": [
      "$80, 2$",
      "$100, 2$",
      "$100, 4$",
      "$120, 4$",
      "$125, 5$"
    ],
    "answer": "③",
    "solution": "$5(x^2+y^2)-(2x+y)^2=x^2-4xy+4y^2=(x-2y)^2\\ge 0$이므로 $(2x+y)^2\\le 5(x^2+y^2)=5\\times 20=100$이다. 등호는 $x=2y$일 때 성립하므로 $x^2+y^2=20$에 대입하면 $5y^2=20$, $y=\\pm 2$이고 양수 $x$는 $x=4$이다. 따라서 최댓값은 $100$, $x=4$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절대부등식 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 제곱합 조건에서 일차결합 제곱의 최댓값과 등호 성립 시 양수 $x$ 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "항등식 $5(x^2+y^2)-(2x+y)^2=(x-2y)^2\\ge 0$으로 $(2x+y)^2\\le 100$과 등호 조건 $x=2y$를 이용해 $x=4$를 구하는 방법",
    "decisiveStep": "완전제곱식 $(x-2y)^2\\ge 0$으로 상한 $100$을 얻고 $x=2y$를 원식에 대입하는 단계",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "절대부등식",
      "l4": "코시형 기본"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_EXTREMUM",
      "templateKey": "TPL_CAUCHY_MINIMUM",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "코시슈바르츠부등식",
            "quote": "$5(x^2+y^2)-(2x+y)^2=x^2-4xy+4y^2=(x-2y)^2\\ge 0$",
            "evidenceType": "IMPLIED",
            "justification": "코시-슈바르츠 형태 항등식을 완전제곱식으로 정리해 최댓값 100과 등호 조건 x=2y를 구하였다."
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
    "templateKey": "TPL_ABSOLUTE_INEQUALITY_EXTREMUM_SQUARE_BOUND",
    "rpmPrimaryRecordId": "H1-RPM-050",
    "subUnit": "절댓값 부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "여러 가지 부등식",
    "standardUnitOrder": 8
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "합성함수 계산"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에서 $X$로의 함수 $f$가 $f(1)=4$, $f(2)=1$, $f(3)=2$, $f(4)=3$일 때, $f^{2023}(1)-f^{2023}(3)$의 값은? (단, $f^1=f$, $f^2=f\\circ f$, $f^{n+1}=f\\circ f^n$, $n$은 자연수) [4.4점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "대응 관계를 따라가면 $1\\mapsto 4\\mapsto 3\\mapsto 2\\mapsto 1$이므로 $f^4$는 항등함수이다. $2023=4\\times 505+3$이므로 $f^{2023}=f^3$이다. $f^3(1)=2$, $f^3(3)=4$이므로 $f^{2023}(1)-f^{2023}(3)=2-4=-2$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "화살표 대응 다이어그램은 AUTHOR_GUIDE 도식 규격 외여서 발문에 f(1)~f(4)의 대응값을 명시해 독립 풀이 가능하게 구성함.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·대응 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합 순환 함수의 높은 거듭 합성 함숫값을 주기를 이용해 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "대응 $1\\mapsto 4\\mapsto 3\\mapsto 2\\mapsto 1$의 주기 $4$를 찾아 $2023\\equiv 3\\pmod 4$로 $f^{2023}(1)-f^{2023}(3)=-2$를 구하는 방법",
    "decisiveStep": "$f^4$가 항등함수임을 이용해 $f^{2023}=f^3$으로 줄이는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "합성함수",
            "quote": "$f^{2023}=f^3$",
            "evidenceType": "IMPLIED",
            "justification": "순환 주기 4를 찾아 2023을 4로 나눈 나머지 3으로 거듭 합성을 축소하였다."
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
    "rpmPrimaryRecordId": "H1-RPM-273",
    "subUnit": "합성함수",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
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
    "content": "전체집합 $U$의 두 부분집합 $A$, $B$에 대하여 $AB$를 $AB=(U-A)\\cup(U-B)$로 정의할 때, 〈보기〉 중 옳은 것만을 있는 대로 고른 것은? [4.5점]\n\n\nㄱ. $AA^C=U$ ㄴ. $A\\varnothing=\\varnothing$ ㄷ. $AU=A^C$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$AB=A^C\\cup B^C=(A\\cap B)^C$이다. ㄱ. $AA^C=A^C\\cup A=U$ (참) ㄴ. $A\\varnothing=A^C\\cup U=U\\ne\\varnothing$ (거짓) ㄷ. $AU=A^C\\cup\\varnothing=A^C$ (참) 따라서 옳은 것은 ㄱ, ㄷ이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여집합과 차집합 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로 정의된 집합 연산을 여집합 식으로 바꾼 뒤 항등식의 참·거짓을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "새 연산 $A*B=(U-A)\\cup(U-B)=A^C\\cup B^C$에 $A^C, \\varnothing, U$를 각각 대입해 참인 보기 ㄱ, ㄷ을 가려내는 방법",
    "decisiveStep": "차집합 정의 $U-A=A^C$로 연산을 단순화해 보기별 우변과 비교하는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "교집합",
            "quote": "$A*B=A^C\\cup B^C=(A\\cap B)^C$이다.",
            "evidenceType": "IMPLIED",
            "justification": "U-A=A^C로 연산을 여집합식으로 바꾼 뒤 세 보기를 각각 계산해 검증하였다."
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
    "rpmPrimaryRecordId": "H1-RPM-090",
    "subUnit": "집합의 연산",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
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
    "content": "자연수 전체의 집합의 두 부분집합 $A=\\{1, 2, 3, 4, 5, 6\\}$, $B=\\{3, 4, 5, 7\\}$에 대하여 $X\\cap A^C=\\varnothing$, $(A-B)\\cup X=X$를 만족시키는 집합 $X$를 $X_1, X_2, \\ldots, X_n$이라 하자. 집합 $X_i$의 모든 원소의 합을 $S_i$라 할 때, $S_1+S_2+\\cdots+S_n$의 값은? [4.6점]",
    "choices": [
      "$112$",
      "$116$",
      "$120$",
      "$124$",
      "$128$"
    ],
    "answer": "③",
    "solution": "$X\\cap A^C=\\varnothing$에서 $X\\subset A$이고, $(A-B)\\cup X=X$에서 $A-B=\\{1, 2, 6\\}\\subset X$이므로 $A-B\\subset X\\subset A$이다. $1, 2, 6$은 반드시 포함되고 $3, 4, 5$는 자유롭게 선택되므로 집합 $X$의 개수는 $n=2^3=8$이다. $1, 2, 6$은 각각 $8$번씩 등장하고, $3, 4, 5$는 각각 $2^2=4$번씩 등장하므로 $S_1+\\cdots+S_8=8(1+2+6)+4(3+4+5)=72+48=120$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포함 조건을 만족하는 모든 부분집합의 원소 총합을 원소별 등장 횟수로 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "필수 원소 $\\{1,2,6\\}$은 $8$번, 선택 원소 $\\{3,4,5\\}$는 각각 $4$번 등장함을 이용해 원소 총합 $120$을 구하는 방법",
    "decisiveStep": "조건을 $A-B\\subset X\\subset A$로 정리하고 각 원소의 등장 횟수를 곱해 합산하는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "포함관계",
            "quote": "$A-B\\subset X\\subset A$",
            "evidenceType": "IMPLIED",
            "justification": "부분집합 조건을 포함관계로 정리하고 필수·선택 원소별 등장 횟수를 곱해 총합을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SET_AGGREGATE",
    "templateKey": "TPL_SUBSET_AGGREGATE_BY_ROLE_FREQUENCY",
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "다음은 $n$이 자연수일 때, $\\sqrt{n(n+2)}$은 유리수가 아님을 증명한 것이다. [4.7점]\n\n\n〈증명〉 $\\sqrt{n(n+2)}$이 유리수라면 $\\sqrt{n(n+2)}=\\dfrac{a}{b}$ ($a, b$는 서로소인 자연수)로 놓을 수 있다. 양변을 제곱하면 $n(n+2)=\\dfrac{a^2}{b^2}$이다. …… ㉠ 그런데 ㉠의 좌변은 자연수이고, $a$와 $b$는 서로소이므로 $b^2=$ □(가). …… ㉡ ㉡을 ㉠에 대입하여 변형하면 $n^2+2n=a^2$이고, $(n+1)^2-a^2=$ □(나)이다. 따라서 $(n+1+a)(n+1-a)=$ □(나)이므로 $n+1+a$, $n+1-a$는 □(다). 이때 어느 경우에나 모순이므로 $\\sqrt{n(n+2)}$은 유리수가 아니다.\n\n\n위의 증명에서 (가), (나), (다)에 알맞은 것은?",
    "choices": [
      "(가) $1$, (나) $1$, (다) 모두 $1$이거나 모두 $-1$",
      "(가) $1$, (나) $1$, (다) 모두 $2$이거나 모두 $-2$",
      "(가) $1$, (나) $2$, (다) 모두 $1$이거나 모두 $-1$",
      "(가) $2$, (나) $1$, (다) 모두 $1$이거나 모두 $-1$",
      "(가) $2$, (나) $4$, (다) 모두 $2$이거나 모두 $-2$"
    ],
    "answer": "①",
    "solution": "$n(n+2)=\\dfrac{a^2}{b^2}$이 자연수이고 $a, b$가 서로소이므로 $b^2=1$이다. 따라서 (가)는 $1$이다. $n^2+2n=a^2$의 양변에 $1$을 더하면 $(n+1)^2-a^2=1$이므로 (나)는 $1$이다. 두 정수의 곱 $(n+1+a)(n+1-a)=1$이므로 $n+1+a$, $n+1-a$는 모두 $1$이거나 모두 $-1$이다(다). 어느 경우든 $a=0$이 되어 자연수 조건에 모순이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "귀류법을 이용한 무리수 증명의 빈칸에 알맞은 수와 인수의 조건을 채우는 문항이다.",
    "level": "중",
    "primaryMethod": "서로소 조건 $a,b$로 $b^2=1$을 유도하고 $(n+1)^2-a^2=1$을 인수분해해 두 인수가 모두 $1$ 또는 $-1$이 되는 모순을 추론하는 방법",
    "decisiveStep": "유리수 가정의 양변 제곱에서 $b=1$을 도출하고 합차 공식으로 $n+1+a=n+1-a$ 모순을 이끌어내는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "유리수",
            "quote": "$\\sqrt{n(n+2)}$이 유리수라면",
            "evidenceType": "IMPLIED",
            "justification": "유리수 가정과 서로소 조건에서 분모 제곱을 1로 확정하고 합차 인수분해로 모순을 도출하였다."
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
    "templateKey": "TPL_IRRATIONALITY_INTEGER_GAP_CONTRADICTION",
    "rpmPrimaryRecordId": "H1-RPM-098",
    "subUnit": "증명과 절대부등식",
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
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 일대일대응인 $f, g$가 $f(1)=4$, $g(2)=3$, $(g\\circ f)(1)=4$, $(g\\circ f)(2)=3$, $(g\\circ f)(3)=(f\\circ g)(3)$을 만족할 때, $f^{-1}(1)+g^{-1}(2)$의 값은? [4.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$f(1)=4$이고 $g(f(1))=4$이므로 $g(4)=4$이다. $g(f(2))=3=g(2)$이고 $g$가 일대일대응이므로 $f(2)=2$이다. 남은 값에서 $f(3), f(4)\\in\\{1, 3\\}$이고 $g(1), g(3)\\in\\{1, 2\\}$이다. 만약 $g(3)=1$이면 $g(f(3))=f(g(3))=f(1)=4$가 되어 $f(3)=4$여야 하는데 $f(1)=4$에 모순이다. 따라서 $g(3)=2$, $g(1)=1$이다. 그러면 $g(f(3))=f(2)=2=g(3)$이므로 $f(3)=3$, $f(4)=1$이다. 그러므로 $f^{-1}(1)=4$, $g^{-1}(2)=3$이고 합은 $4+3=7$이며 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일대일대응 함수의 합성 조건에서 단사성을 이용해 함숫값을 차례로 확정하고 역함숫값 합을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "일대일대응 조건으로 $g(4)=4$와 $f(2)=2$를 먼저 확정하고 $(g\\circ f)(3)=(f\\circ g)(3)$을 경우 분류해 $f^{-1}(1)+g^{-1}(2)=7$을 구하는 방법",
    "decisiveStep": "일대일성에서 $g(f(2))=3=g(2)\\implies f(2)=2$를 이끌고 $g(3)=1$ 모순을 배제해 남은 대응을 확정하는 단계",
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
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "합성함수",
            "quote": "$g(f(2))=3=g(2)$",
            "evidenceType": "IMPLIED",
            "justification": "일대일대응 성질로 g(4)=4, f(2)=2를 먼저 정하고 g(3)의 두 후보를 대조해 전 대응을 확정하였다."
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "합성함수 계산"
    ],
    "content": "두 함수 $f(x)=\\begin{cases}-x^2+2&(x<0)\\\\ 2x+3&(x\\ge 0)\\end{cases}$, $g(x)=x+3$에 대하여 함수 $h(x)$가 $(h\\circ g)(x)=f(x)$를 만족시킬 때, $h(-1)+h(4)$의 값은? [4.9점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "$(h\\circ g)(x)=h(x+3)=f(x)$이다. $t=x+3$으로 두면 $h(t)=f(t-3)$이다. $h(-1)=f(-4)=-(-4)^2+2=-14$이고, $h(4)=f(1)=2\\cdot 1+3=5$이다. 따라서 $h(-1)+h(4)=-14+5=-9$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성 등식 $(h\\circ g)(x)=f(x)$에서 치환으로 $h$의 함숫값을 구간별 함수 $f$로 환원해 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(h\\circ g)(x)=h(x+3)=f(x)$에서 $t=x+3$으로 치환해 $h(t)=f(t-3)$을 얻고 $h(-1)+h(4)=-9$를 구하는 방법",
    "decisiveStep": "$h(x+3)=f(x)$를 $h(t)=f(t-3)$으로 바꾸어 구간별 $f$ 식에 대입하는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "치환",
            "quote": "$t=x+3$으로 두면",
            "evidenceType": "IMPLIED",
            "justification": "t=x+3으로 치환해 h(t)=f(t-3)을 구하고 구간에 맞게 f(-4)와 f(1)을 계산하였다."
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
      "그래프 대칭"
    ],
    "content": "함수 $f(x)=\\begin{cases}-\\dfrac{1}{2}x+2&(x<4)\\\\ -3x+12&(x\\ge 4)\\end{cases}$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프로 둘러싸인 두 부분의 넓이의 합은 $\\dfrac{a}{b}$이다. $a+b$의 값은? (단, $a, b$는 서로소인 자연수) [5점]",
    "choices": [
      "$79$",
      "$81$",
      "$83$",
      "$85$",
      "$87$"
    ],
    "answer": "③",
    "solution": "$y=f(x)$의 꺾이는 점은 $P(4, 0)$이고 $y=x$ 대칭점 $Q(0, 4)$가 역함수의 꺾이는 점이다. 역함수를 구하면 $f^{-1}(x)=\\begin{cases}-2x+4&(x>0)\\\\ -\\dfrac{1}{3}x+4&(x\\le 0)\\end{cases}$이다. 두 그래프의 교점을 구하면 (i) $y=x$ 위 교점: $-\\dfrac{1}{2}x+2=x \\implies R\\left(\\dfrac{4}{3}, \\dfrac{4}{3}\\right)$. (ii) $x\\le 0$에서 $-\\dfrac{1}{2}x+2=-\\dfrac{1}{3}x+4 \\implies A(-12, 8)$, 대칭 교점 $B(8, -12)$. 직선 $y=x$에 대하여 대칭인 두 삼각형 $\\triangle AQR$과 $\\triangle BPR$의 넓이가 같으므로, 구하는 넓이는 $2\\times\\text{넓이}(\\triangle AQR)=\\left|12\\left(\\dfrac{4}{3}-8\\right)-\\left(\\dfrac{4}{3}+12\\right)(-4)\\right|=\\left|-80+\\dfrac{160}{3}\\right|=\\dfrac{80}{3}$이다. 따라서 $a=80, b=3$이므로 $a+b=83$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "두 함수 그래프와 역함수 대칭 도식은 AUTHOR_GUIDE 도식 규격 외여서 발문에 구간별 함수식 f(x)를 완결 명시해 독립 풀이 가능하게 구성함.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·대응 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 일차함수와 그 역함수의 그래프로 둘러싸인 도형의 넓이를 교점 좌표로 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$y=f(x)$와 $y=x$ 대칭인 $y=f^{-1}(x)$의 교점 $A(-12,8), R(\\frac{4}{3},\\frac{4}{3}), B(8,-12)$와 꺾이는 점 $P(4,0), Q(0,4)$를 구해 대칭 두 삼각형 넓이 $\\dfrac{80}{3}$을 구하는 방법",
    "decisiveStep": "$y=f^{-1}(x)$를 구간별로 구해 교점 $(-12,8), (\\frac{4}{3},\\frac{4}{3})$을 찾고 $y=x$ 대칭 삼각형 넓이를 2배하는 단계",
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
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "삼각형",
            "quote": "두 삼각형 $\\triangle AQR$과 $\\triangle BPR$",
            "evidenceType": "IMPLIED",
            "justification": "역함수 구간식을 구해 세 교점을 찾고 y=x 대칭 삼각형 넓이를 2배하여 넓이를 계산하였다."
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
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "매개변수"
    ],
    "content": "[서술형 1] 두 조건 $p: k\\le x\\le 3k$, $q: 3\\le x\\le 18$에 대하여 '$p$이면 $q$이다.'가 참이 되도록 하는 모든 양의 정수 $k$의 값의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$18$",
    "solution": "조건 $p, q$의 진리집합을 각각 $P=[k, 3k]$, $Q=[3, 18]$이라 하자 ($k$는 양의 정수). '$p$이면 $q$이다.'가 참이려면 포함관계 $[k, 3k]\\subset[3, 18]$이 성립해야 한다. 따라서 $k\\ge 3$이고 $3k\\le 18$ ($k\\le 6$)이므로 $3\\le k\\le 6$이다. 양의 정수 $k$는 $3, 4, 5, 6$이고 그 합은 $3+4+5+6=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요조건·충분조건 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건 명제가 참이 되도록 진리집합 구간의 포함관계에서 정수 매개변수 합을 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$p\\Rightarrow q$가 참이므로 $[k,3k]\\subset[3,18]$에서 $k\\ge 3$, $3k\\le 18$을 연립해 양의 정수 $k$의 합 $18$을 구하는 방법",
    "decisiveStep": "진리집합 포함 조건 $[k,3k]\\subset[3,18]$의 양 끝 부등식 $k\\ge 3, 3k\\le 18$을 세우는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "포함관계",
            "quote": "포함관계 $[k, 3k]\\subset[3, 18]$",
            "evidenceType": "IMPLIED",
            "justification": "두 진리집합 구간의 포함관계를 양 끝점 부등식으로 바꾸어 정수 k를 모두 구하였다."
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
    "templateKey": "TPL_NEC_SUFF_INTERVAL_PARAMETER",
    "rpmPrimaryRecordId": "H1-RPM-097",
    "subUnit": "필요조건과 충분조건",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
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
    "content": "[서술형 2] 두 집합 $A=\\{1, 2, 3, 4, 5\\}$, $B=\\{4, 5, 6, 7\\}$에 대하여 $A\\cap X=X$, $(A-B)\\cup X=X$를 만족시키는 집합 $X$를 모두 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$\\{1, 2, 3\\}, \\{1, 2, 3, 4\\}, \\{1, 2, 3, 5\\}, \\{1, 2, 3, 4, 5\\}$",
    "solution": "$A-B=\\{1, 2, 3\\}$이다. 주어진 두 식을 부분집합 관계로 바꾸면 $A\\cap X=X \\iff X\\subset A$이고, $(A-B)\\cup X=X \\iff A-B\\subset X$이다. 따라서 $\\{1, 2, 3\\}\\subset X\\subset\\{1, 2, 3, 4, 5\\}$이므로 원소 $1, 2, 3$은 반드시 포함하고 $4, 5$의 포함 여부에 따라 $X=\\{1, 2, 3\\}, \\{1, 2, 3, 4\\}, \\{1, 2, 3, 5\\}, \\{1, 2, 3, 4, 5\\}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 포함 관계 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합·합집합 항등식을 부분집합 포함관계로 바꾸어 조건을 만족하는 집합 $X$를 모두 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$A\\cap X=X$에서 $X\\subset A$, $(A-B)\\cup X=X$에서 $\\{1,2,3\\}\\subset X$를 도출해 가능한 부분집합 $4$개를 모두 나열하는 방법",
    "decisiveStep": "$A-B=\\{1,2,3\\}$을 먼저 구하고 $\\{1,2,3\\}\\subset X\\subset\\{1,2,3,4,5\\}$를 만족하는 $X$를 적는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "차집합",
            "quote": "$A-B=\\{1, 2, 3\\}$",
            "evidenceType": "IMPLIED",
            "justification": "교집합과 합집합 조건을 포함관계 {1,2,3}⊂X⊂A로 해석해 가능한 집합 4개를 모두 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-05)로 이동한 단원임.",
    "problemTypeKey": "PT_SET_CONSTRUCTION",
    "templateKey": "TPL_SET_EQUATION_SOLUTION",
    "rpmPrimaryRecordId": "H1-RPM-084",
    "subUnit": "집합의 뜻과 표현",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "집합",
    "standardUnitOrder": 1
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
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "대응과 함수"
    ],
    "content": "[서술형 3] 임의의 실수 $x, y$에 대하여 함수 $f$가 $f(x+y)=f(x)f(y)$, $f(x)>0$을 만족하고 $f(1)=9$이다. $f(0)-f\\left(\\dfrac{1}{2}\\right)+f(2)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$79$",
    "solution": "$x=y=0$을 대입하면 $f(0)=f(0)^2$이고, 함숫값이 양수이므로 $f(0)=1$이다. $x=y=\\dfrac{1}{2}$을 대입하면 $f(1)=f\\left(\\dfrac{1}{2}\\right)^2=9$이고 $f\\left(\\dfrac{1}{2}\\right)>0$이므로 $f\\left(\\dfrac{1}{2}\\right)=3$이다. $x=y=1$을 대입하면 $f(2)=f(1)^2=9^2=81$이다. 따라서 $f(0)-f\\left(\\dfrac{1}{2}\\right)+f(2)=1-3+81=79$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수형 함수 방정식에 적절한 값을 대입해 함숫값들을 순차적으로 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "함수 방정식 $f(x+y)=f(x)f(y)$에 $(0,0)$, $(\\frac{1}{2},\\frac{1}{2})$, $(1,1)$을 대입하고 $f(x)>0$을 이용해 $f(0)-f(\\frac{1}{2})+f(2)=79$를 구하는 방법",
    "decisiveStep": "$x=y=0$, $x=y=\\frac{1}{2}$, $x=y=1$을 대입하고 양수 조건으로 $f(0)=1, f(\\frac{1}{2})=3$을 결정하는 단계",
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
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대입",
            "quote": "$x=y=0$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "함수 방정식에 (0,0), (1/2,1/2), (1,1)을 차례로 대입해 양수 조건으로 함숫값을 확정하였다."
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
    "templateKey": "TPL_FUNCTIONAL_EQUATION_MULTIPLICATIVE",
    "subUnit": "함수의 뜻과 대응",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "함수",
    "standardUnitOrder": 3
  },
  {
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "서술형",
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
    "content": "[서술형 4] 실수 $x$에 대하여 $x^2+\\dfrac{16}{4x^2+2}$의 최솟값과 그때의 $x^2$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "최솟값 $\\dfrac{7}{2}$, $x^2=\\dfrac{3}{2}$",
    "solution": "$t=x^2+\\dfrac{1}{2}$로 두면 $t>0$이고 $4x^2+2=4t$이다. 따라서 주어진 식은 $x^2+\\dfrac{16}{4x^2+2}=t+\\dfrac{4}{t}-\\dfrac{1}{2}$이다. 산술·기하평균의 관계에 의해 $t+\\dfrac{4}{t}\\ge 2\\sqrt{t\\cdot\\dfrac{4}{t}}=4$이므로 주어진 식의 최솟값은 $4-\\dfrac{1}{2}=\\dfrac{7}{2}$이다. 등호는 $t=\\dfrac{4}{t}$, 즉 $t=2$일 때 성립하므로 $x^2+\\dfrac{1}{2}=2$에서 $x^2=\\dfrac{3}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환을 통해 분수식의 합과 곱이 상수가 되도록 변형한 뒤 산술·기하평균 부등식으로 최솟값을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$t=x^2+\\dfrac{1}{2}>0$으로 치환해 $t+\\dfrac{4}{t}-\\dfrac{1}{2}$에 산술·기하평균 부등식을 적용해 최솟값 $\\dfrac{7}{2}$과 $x^2=\\dfrac{3}{2}$을 구하는 방법",
    "decisiveStep": "분모 $4x^2+2=4t$에 맞추어 $x^2=t-\\dfrac{1}{2}$로 변형한 뒤 산술·기하평균의 등호 조건 $t=2$를 푸는 단계",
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
      "questionUid": "23_강남여고_2학기_중간_고1_유사_Q24",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "산술기하평균",
            "quote": "산술·기하평균의 관계에 의해",
            "evidenceType": "IMPLIED",
            "justification": "t=x^2+1/2로 치환해 역수 꼴을 만든 뒤 산술·기하평균 부등식과 등호 조건을 구하였다."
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
    "templateKey": "TPL_AMGM_MINIMUM",
    "subUnit": "증명과 절대부등식",
    "subUnitClassificationDepth": "complete_documented",
    "standardUnit": "명제",
    "standardUnitOrder": 2
  }
];
