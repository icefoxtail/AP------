/* 2023학년도 순천여고 고1 2학기 중간고사 유사시험지 */
window.examTitle = "23_순천여고_2학기_중간_고1_유사";
window.examDisplayTitle = "23_순천여고_2학기_중간_고1_유사";
window.examMeta = {
  "stem": "23_순천여고_2학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/2mid/23_순천여고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "subject": "수학(하)",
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
    "content": "$A=\\{2, a, b+1\\}$, $B=\\{3, 7, b\\}$이고 두 집합에 대하여 $A-B=\\varnothing$일 때, $a+b$의 값으로 가능한 것을 모두 구한 것은? [3.6점]",
    "choices": [
      "$4, 5$",
      "$4, 9$",
      "$5, 9$",
      "$4, 5, 9$",
      "$2, 3, 7$"
    ],
    "answer": "④",
    "solution": "$A-B=\\varnothing$이므로 $A\\subset B$이다. $2\\in A$이므로 $2\\in B=\\{3, 7, b\\}$에서 $b=2$이다. 따라서 $A=\\{2, a, 3\\}$, $B=\\{2, 3, 7\\}$이고 $a\\in B$이므로 $a=2, 3, 7$이 가능하다. 그러므로 $a+b$의 값은 $4, 5, 9$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합의 포함 관계 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차집합이 공집합인 조건을 부분집합 포함관계로 바꾸어 가능한 미정계수 합을 모두 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$A-B=\\varnothing$을 $A\\subset B$로 해석해 $2\\in B$로부터 $b=2$를 구하고 $a\\in\\{2,3,7\\}$에 따른 $a+b$ 값 $4,5,9$를 찾는 방법",
    "decisiveStep": "$2\\in A$이므로 $b=2$로 확정하고 $A=\\{2,a,3\\}\\subset\\{2,3,7\\}$에서 $a$의 후보를 모두 구하는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "포함관계",
            "quote": "$A\\subset B$이다.",
            "evidenceType": "IMPLIED",
            "justification": "A-B=∅을 A⊂B로 바꾸어 b=2를 확정하고 a∈B인 세 경우를 모두 구하였다."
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
    "content": "전체집합 $U=\\{\\varnothing,3,4,\\{2,3\\}\\}$일 때, 다음 중 옳지 않은 것은? [3.7점]",
    "choices": [
      "$\\{3\\}\\subset U$",
      "$\\{2, 3\\}\\subset U$",
      "$\\varnothing\\in U$",
      "$\\{2, 3\\}\\in U$",
      "$4\\in U$"
    ],
    "answer": "②",
    "solution": "$U=\\{\\varnothing,3,4,\\{2,3\\}\\}$에서 집합 자체가 원소인 $\\{2, 3\\}\\in U$는 참이지만, $\\{2, 3\\}\\subset U$가 되려면 $2\\in U$여야 하는데 $2\\notin U$이므로 거짓이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "집합을 원소로 갖는 전체집합에서 원소 기호와 부분집합 기호를 구분하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$U=\\{\\varnothing, 3, 4, \\{2,3\\}\\}$에서 $\\{2,3\\}$이 원소인지 부분집합인지 구별해 $2\\notin U$이므로 $\\{2,3\\}\\subset U$가 거짓임을 판별하는 방법",
    "decisiveStep": "원소 $\\{2,3\\}\\in U$와 부분집합 $\\{2,3\\}\\subset U$의 차이를 $2\\notin U$로 확인하는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "원소",
            "quote": "집합 자체가 원소",
            "evidenceType": "IMPLIED",
            "justification": "집합 {2,3}이 U의 원소인 것과 수 2가 U의 원소가 아님을 구분해 거짓인 보기를 찾았다."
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
    "content": "실수 전체의 집합에서 정의된 두 함수 $f, g$에 대하여 $f$는 항등함수이고 $g$는 상수함수이다. $f(4)=g(1)$일 때, $f(7)+g(7)$의 값은? [3.7점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "③",
    "solution": "$f$는 항등함수이므로 $f(4)=4$, $f(7)=7$이다. $g(1)=f(4)=4$이고 $g$는 상수함수이므로 모든 실수 $x$에 대하여 $g(x)=4$이다. 따라서 $f(7)+g(7)=7+4=11$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 성질 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등함수와 상수함수의 성질을 이용해 함숫값의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "항등함수 $f(4)=4$로부터 상수함수 $g(x)=4$를 확정해 $f(7)+g(7)=7+4=11$을 구하는 방법",
    "decisiveStep": "$f(4)=4$와 $g(1)=4$를 연결해 모든 실수에서 $g(x)=4$임을 얻는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "상수함수",
            "quote": "$g$는 상수함수",
            "evidenceType": "IMPLIED",
            "justification": "항등함수 값 f(4)=4로 상수함수의 상수값 4를 정하고 f(7)+g(7)을 계산하였다."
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
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 함수 $f: X\\to X$가 $f(1)=2$, $f(2)=4$, $f(3)=1$, $f(4)=3$으로 정의될 때, $(f\\circ f)(1)+(f\\circ f^{-1})(3)+(f\\circ f)^{-1}(2)$의 값은? [3.8점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "$(f\\circ f)(1)=f(f(1))=f(2)=4$이다. $f\\circ f^{-1}$은 항등함수이므로 $(f\\circ f^{-1})(3)=3$이다. 또한 $(f\\circ f)(3)=f(f(3))=f(1)=2$이므로 $(f\\circ f)^{-1}(2)=3$이다. 따라서 구하는 값은 $4+3+3=10$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "화살표 대응 다이어그램은 AUTHOR_GUIDE 도식 규격 외여서 발문에 정의역 X와 f(1)~f(4)의 대응값을 명시해 독립 풀이 가능하게 구성함.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q04"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q04"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일대일대응 함수의 대응값으로부터 합성함수와 역함수의 합성 값을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "대응값 $f(1)=2, f(2)=4, f(3)=1, f(4)=3$을 이용해 $(f\\circ f)(1)=4$, $(f\\circ f^{-1})(3)=3$, $(f\\circ f)^{-1}(2)=3$을 더해 $10$을 구하는 방법",
    "decisiveStep": "$(f\\circ f)(3)=2$에서 $(f\\circ f)^{-1}(2)=3$을 역으로 찾는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "합성함수",
            "quote": "$(f\\circ f)(1)=f(f(1))=f(2)=4$",
            "evidenceType": "IMPLIED",
            "justification": "합성 순서를 따라 (f∘f)(1)을 구하고 항등성질과 역추적으로 나머지 두 항을 계산하였다."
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
    "wide": true,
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
    "content": "다음 명제 중 그 대우가 참인 것은? (단, $x, y$는 실수, $A, B, C$는 집합이다.) [3.8점]",
    "choices": [
      "$x<-2$이면 $x^2>4$이다.",
      "$x<0$ 또는 $y<0$이면 $xy<0$이다.",
      "마름모는 정사각형이다.",
      "$x+y\\sqrt{3}=0$이면 $x=0, y=0$이다.",
      "$(A\\cup C)\\subset(B\\cup C)$이면 $A\\subset B$이다."
    ],
    "answer": "①",
    "solution": "명제와 그 대우는 항상 참·거짓이 같다. ① $x<-2$이면 $|x|>2$이므로 $x^2>4$이다(참, 대우도 참). ② $x=y=-1$일 때 $xy=1>0$이므로 거짓이다. ③ 마름모가 모두 정사각형은 아니다(거짓). ④ $x=-\\sqrt{3}, y=1$이 반례이다. ⑤ $A=C=\\{1\\}, B=\\varnothing$이 반례이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "명제와 대우의 동치성을 이용해 대우가 참인 명제를 반례 판별로 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "명제와 그 대우의 참·거짓이 같음을 이용해 참인 명제 '$x<-2$이면 $x^2>4$이다.'를 찾고 나머지는 반례로 배제하는 방법",
    "decisiveStep": "원래 명제의 참·거짓 판정으로 대우의 참·거짓을 동시에 결정하는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "반례",
            "quote": "$x=y=-1$일 때",
            "evidenceType": "IMPLIED",
            "justification": "원래 명제와 대우의 진리값 일치를 이용해 거짓 명제에 반례를 제시하고 참인 명제를 골랐다."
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
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.9,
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
    "content": "집합 $X=\\{x\\mid -2\\le x\\le 3\\}$에서 $X$로의 함수 $f(x)=ax+b$가 역함수를 가지도록 하는 상수 $a, b$에 대하여 $a^2+b^2$의 값은? (단, $a<0$) [3.9점]",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$10$",
      "$13$"
    ],
    "answer": "①",
    "solution": "$a<0$이므로 $f(x)$는 감소함수이다. $X$에서 $X$로의 일대일대응이 되려면 $f(-2)=3$, $f(3)=-2$여야 한다. $-2a+b=3$, $3a+b=-2$를 연립하여 빼면 $5a=-5$이므로 $a=-1$, $b=1$이다. 따라서 $a^2+b^2=(-1)^2+1^2=2$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "닫힌구간에서 정의된 감소 일차함수가 역함수를 가질 조건으로 계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "감소하는 일차함수 $f(x)=ax+b$ ($a<0$)가 $[-2,3]$에서 자기 자신으로 일대일대응이 되도록 $f(-2)=3, f(3)=-2$를 연립해 $a^2+b^2=2$를 구하는 방법",
    "decisiveStep": "감소 조건 $a<0$에 따라 정의역 양 끝 함숫값이 공역 양 끝값과 반대로 대응됨을 세우는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "일대일대응",
            "quote": "일대일대응이 되려면",
            "evidenceType": "IMPLIED",
            "justification": "감소함수 조건에 맞춰 양 끝점 대응 f(-2)=3, f(3)=-2를 연립해 a, b를 구하였다."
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
    "content": "전체집합 $U$에서 정의된 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하면 $(P\\cap Q)\\cup Q^C=U$가 성립한다. 다음 명제 중 항상 참인 것은? [3.9점]",
    "choices": [
      "$q\\to\\sim p$",
      "$q\\to p$",
      "$p\\to q$",
      "$p\\to\\sim q$",
      "$\\sim q\\to p$"
    ],
    "answer": "②",
    "solution": "분배법칙에 의하여 $(P\\cap Q)\\cup Q^C=(P\\cup Q^C)\\cap(Q\\cup Q^C)=(P\\cup Q^C)\\cap U=P\\cup Q^C=U$이다. 따라서 $Q\\subseteq P$이므로 명제 $q\\to p$가 항상 참이고 정답은 ②이다.",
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
    "difficultyReason": "진리집합의 연산 조건을 분배법칙으로 단순화해 항상 참인 명제를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "분배법칙으로 $(P\\cap Q)\\cup Q^C=(P\\cup Q^C)\\cap(Q\\cup Q^C)=P\\cup Q^C=U$를 얻어 $Q\\subset P$, 즉 $q\\to p$가 항상 참임을 구하는 방법",
    "decisiveStep": "분배법칙으로 $Q\\cup Q^C=U$를 소거해 $P\\cup Q^C=U$ ($Q\\subset P$)로 바꾸는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "분배법칙",
            "quote": "분배법칙에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "분배법칙으로 진리집합 등식을 P∪Q^C=U로 정리해 포함관계 Q⊂P를 도출하였다."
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
    "content": "실수 $x$에 대하여 두 조건 $p: |x-a|>3$, $q: x^2-x-30<0$일 때, 명제 $\\sim p\\to q$가 참이 되도록 하는 정수 $a$의 개수는? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$\\sim p: |x-a|\\le 3$의 진리집합은 $[a-3, a+3]$이다. $q: x^2-x-30=(x+5)(x-6)<0$의 진리집합은 $(-5, 6)$이다. $\\sim p\\to q$가 참이 되려면 $[a-3, a+3]\\subset(-5, 6)$이어야 하므로 $a-3>-5$이고 $a+3<6$이다. 따라서 $-2<a<3$이고 정수 $a$는 $-1, 0, 1, 2$의 $4$개이며 정답은 ③이다.",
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
    "difficultyReason": "닫힌구간과 열린구간의 포함관계에서 경계 등호 유무를 정확히 판별해 정수 개수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sim p: [a-3, a+3]$이 $q: (-5, 6)$에 포함되도록 $a-3>-5$와 $a+3<6$을 연립해 정수 $a\\in\\{-1,0,1,2\\}$ $4$개를 구하는 방법",
    "decisiveStep": "닫힌구간 $[a-3, a+3]$이 열린구간 $(-5,6)$에 포함될 때 등호 없는 부등식 $a-3>-5, a+3<6$을 세우는 단계",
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
    "crossConceptKeys": [
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "인수분해",
            "quote": "$q: x^2-x-30=(x+5)(x-6)<0$",
            "evidenceType": "IMPLIED",
            "justification": "이차부등식을 인수분해해 열린구간을 구하고 닫힌구간 포함 조건의 엄격 부등식을 풀었다."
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
    "points": 4,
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
    "content": "명제 '실수 $x, y$에 대하여 $xy+4\\le 2x+2y$이면 $x\\le 2$ 또는 $y\\le 2$이다.'를 대우로 증명하는 과정에서 (가), (나), (다)에 알맞은 것은? [4점]\n\n\n대우는 (가)이면 $xy+4>2x+2y$이다. $xy+4-(2x+2y)=$(나)$(y-2)$이고, (가)이면 이 값은 (다)$0$이다.",
    "choices": [
      "$x>2$이고 $y>2$, $x-2$, $>$",
      "$x>2$ 또는 $y>2$, $x-2$, $>$",
      "$x>2$이고 $y>2$, $2-x$, $<$",
      "$x\\ge 2$ 또는 $y\\ge 2$, $x-2$, $<$",
      "$x\\ge 2$이고 $y\\ge 2$, $2-x$, $>$"
    ],
    "answer": "①",
    "solution": "결론 '$x\\le 2$ 또는 $y\\le 2$'의 부정은 '$x>2$이고 $y>2$'((가))이다. $xy+4-(2x+2y)=xy-2x-2y+4=(x-2)(y-2)$이므로 (나)는 $x-2$이다. $x>2$이고 $y>2$이면 $x-2>0, y-2>0$이므로 $(x-2)(y-2)>0$((다): $>$)이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "드모르간 법칙을 이용한 대우 설정과 인수분해를 통한 대소 비교 증명의 빈칸을 채우는 문항이다.",
    "level": "중",
    "primaryMethod": "결론 $x\\le 2$ 또는 $y\\le 2$의 부정이 '$x>2$이고 $y>2$'임을 구하고 $xy+4-(2x+2y)=(x-2)(y-2)>0$으로 대우 증명을 완성하는 방법",
    "decisiveStep": "$xy+4-2x-2y$를 $(x-2)(y-2)$로 인수분해해 대우 가정에서 양수임을 보이는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "인수분해",
            "quote": "$(x-2)(y-2)>0$",
            "evidenceType": "IMPLIED",
            "justification": "'또는'을 '이고'로 부정한 대우 가정에서 식의 차를 (x-2)(y-2)로 인수분해해 부호를 판별하였다."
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
    "content": "실수 전체의 집합 $\\mathbb{R}$의 두 부분집합 $A=\\{x\\mid x^2+x-20\\le 0\\}$, $B=\\{x\\mid x^2+ax+b>0\\}$가 $A\\cup B=\\mathbb{R}$, $A\\cap B=\\{x\\mid -2<x\\le 4\\}$를 모두 만족시킬 때, $a-b$의 값은? [4점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$x^2+x-20=(x+5)(x-4)\\le 0$이므로 $A=[-5, 4]$이다. $A\\cup B=\\mathbb{R}$이고 $A\\cap B=(-2, 4]$이려면 $B=(-\\infty, -5)\\cup(-2, \\infty)$여야 한다. 따라서 $(x+5)(x+2)>0$, 즉 $x^2+7x+10>0$이므로 $a=7, b=10$이다. 그러므로 $a-b=7-10=-3$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집합의 합집합이 실수 전체이고 교집합이 반열린구간일 조건으로부터 이차부등식 계수를 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$A=[-5,4]$에 대해 $A\\cup B=\\mathbb{R}$, $A\\cap B=(-2,4]$가 되도록 $B=(-\\infty,-5)\\cup(-2,\\infty)$를 결정해 $x^2+7x+10>0$에서 $a-b=-3$을 구하는 방법",
    "decisiveStep": "수직선 위 합집합·교집합 조건으로 $B$의 경계 근 $-5, -2$를 유일하게 확정하는 단계",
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
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "이차부등식",
            "quote": "$(x+5)(x+2)>0$",
            "evidenceType": "IMPLIED",
            "justification": "A의 닫힌구간과 합·교집합 조건으로 이차부등식 B의 두 근 -5, -2를 역산하였다."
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
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2ax+4a^2-6a-24=0$이 실근을 갖도록 하는 정수 $a$의 최솟값은? [4점]",
    "choices": [
      "$1$",
      "$0$",
      "$-1$",
      "$-2$",
      "$-3$"
    ],
    "answer": "④",
    "solution": "이차방정식이 실근을 가지려면 판별식을 $D$라 하면 $\\dfrac{D}{4}=(-a)^2-(4a^2-6a-24)=-3a^2+6a+24\\ge 0$이어야 한다. 양변을 $-3$으로 나누면 $a^2-2a-8=(a-4)(a+2)\\le 0$이므로 $-2\\le a\\le 4$이다. 따라서 정수 $a$의 최솟값은 $-2$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 실근을 가질 판별식 조건에서 정수 매개변수의 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "이차방정식 $x^2-2ax+4a^2-6a-24=0$의 판별식 $\\dfrac{D}{4}=-3a^2+6a+24\\ge 0$을 풀어 $-2\\le a\\le 4$에서 최솟값 $-2$를 구하는 방법",
    "decisiveStep": "짝수 판별식 $\\dfrac{D}{4}\\ge 0$을 정리해 $(a-4)(a+2)\\le 0$을 푸는 단계",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식을 $D$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "실근 조건 D/4>=0에서 이차부등식을 풀어 정수 a의 범위 [-2,4]를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학1(H22-C-04)로 이동한 단원임."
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
    "content": "함수 $f$가 $f\\left(\\dfrac{3-x}{2}\\right)=4x-12$일 때, $(f\\circ g)(x)=x$를 만족시키는 함수 $g(x)$에 대하여 $g(-4)$의 값은? [4점]",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$t=\\dfrac{3-x}{2}$로 놓으면 $x=3-2t$이므로 $f(t)=4(3-2t)-12=-8t$이다. 즉 $f(x)=-8x$이고, $(f\\circ g)(x)=x$이므로 $g(x)=f^{-1}(x)=-\\dfrac{x}{8}$이다. 따라서 $g(-4)=-\\dfrac{-4}{8}=\\dfrac{1}{2}$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성 형태 함수식에서 치환으로 $f(x)$를 구하고 항등함수 합성 조건으로 역함숫값을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$t=\\dfrac{3-x}{2}$로 치환해 $f(t)=-8t$를 구하고 $(f\\circ g)(x)=x$에서 $g(x)=f^{-1}(x)=-\\dfrac{x}{8}$을 구해 $g(-4)=\\dfrac{1}{2}$을 구하는 방법",
    "decisiveStep": "치환으로 $f(x)=-8x$를 먼저 구한 뒤 $g=f^{-1}$ 관계를 적용하는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "치환",
            "quote": "$t=\\dfrac{3-x}{2}$로 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "내부 식을 t로 치환해 f(x)=-8x를 구한 뒤 역함수 관계로 g(-4)를 계산하였다."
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
      "교점 개수"
    ],
    "content": "집합 $A=\\{(x, y)\\mid y=m(x+2)-1\\}$ ($m$은 실수)이고, 집합 $B=\\{(x, y)\\mid x^2+y^2=2\\}$일 때, $n(A\\cap B)=2$를 만족하는 $m$의 범위가 $a<m<b$이다. 이때 $a+b$의 값은? (단, $x, y$는 실수) [4.1점]",
    "choices": [
      "$1$",
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$"
    ],
    "answer": "③",
    "solution": "직선 $mx-y+2m-1=0$과 원 $x^2+y^2=2$가 서로 다른 두 점에서 만나려면 원점과 직선 사이의 거리가 반지름 $\\sqrt{2}$보다 작아야 한다. $\\dfrac{|2m-1|}{\\sqrt{m^2+1}}<\\sqrt{2}$의 양변을 제곱하면 $(2m-1)^2<2(m^2+1)$, 즉 $2m^2-4m-1<0$이다. 이 이차방정식 $2m^2-4m-1=0$의 두 실근이 $a, b$이므로 근과 계수의 관계에 의하여 $a+b=\\dfrac{4}{2}=2$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원과 직선 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원과 직선의 두 교점 조건을 중심-직선 거리 공식과 이차부등식으로 풀어 경계 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "원 $x^2+y^2=2$와 직선 $mx-y+2m-1=0$이 서로 다른 두 점에서 만날 조건 $\\dfrac{|2m-1|}{\\sqrt{m^2+1}}<\\sqrt{2}$를 정리해 근과 계수의 관계로 $a+b=2$를 구하는 방법",
    "decisiveStep": "점과 직선 사이의 거리 부등식을 제곱해 얻은 $2m^2-4m-1<0$의 두 근의 합을 구하는 단계",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원과 직선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
      "templateKey": "TM_CIRCLE_INTERSECTION_COUNT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [
      "CC_POINT_TO_LINE_DISTANCE",
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "근과계수의관계",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "원점-직선 거리가 반지름보다 작다는 부등식을 제곱한 뒤 근과 계수의 관계로 a+b를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-03, H22-C2-05)로 이동한 단원임."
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
    "content": "전체집합 $U=\\{1, 2, \\ldots, 24\\}$의 부분집합 $B_n$을 $n$의 배수인 $U$의 원소 전체의 집합이라 하자. $B_3\\cup X=B_3$, $B_4\\cap X\\ne\\varnothing$을 모두 만족시키는 $U$의 부분집합 $X$의 개수는? (단, $n\\in U$) [4.1점]",
    "choices": [
      "$192$",
      "$200$",
      "$224$",
      "$240$",
      "$256$"
    ],
    "answer": "①",
    "solution": "$B_3\\cup X=B_3$이므로 $X\\subset B_3$이다. $B_3=\\{3, 6, 9, 12, 15, 18, 21, 24\\}$로 원소가 $8$개이고, 이 중 $B_4$에도 속하는 원소는 $12, 24$의 $2$개이다. $B_4\\cap X\\ne\\varnothing$이므로 전체 $B_3$의 부분집합 $2^8=256$개에서 여사건으로 $12, 24$를 모두 포함하지 않는 부분집합 $2^6=64$개를 빼면 $256-64=192$개이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "배수 집합의 포함 조건과 교집합이 공집합이 아닐 조건을 결합해 부분집합의 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$B_3\\cup X=B_3$ ($X\\subset B_3$)과 $B_4\\cap X\\ne\\varnothing$에서 $B_3$의 $8$개 원소 중 $4$의 배수 $12, 24$를 적어도 하나 포함하는 $2^8-2^6=192$개를 구하는 방법",
    "decisiveStep": "$X\\subset B_3$인 부분집합 $2^8$개에서 $12, 24$를 모두 제외한 $2^6$개를 빼는 여사건 계산 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "여사건",
            "quote": "여사건으로 $12, 24$를",
            "evidenceType": "IMPLIED",
            "justification": "포함관계를 X⊂B_3으로 정리하고 12, 24를 모두 포함하지 않는 여사건을 빼서 개수를 구하였다."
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
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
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
    "content": "전체집합 $U$의 공집합이 아닌 세 부분집합 $P, Q, R$이 각각 조건 $p, q, r$의 진리집합이다. $q$는 $p$이기 위한 필요조건, $r$은 $\\sim q$이기 위한 충분조건일 때, 〈보기〉 중 옳은 것만을 있는 대로 고른 것은? [4.1점]\n\n\nㄱ. $P\\cup Q=Q$ ㄴ. $R\\subset P^C$ ㄷ. $Q-R=\\varnothing$ ㄹ. $P^C\\cup Q=U$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄹ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "$q$는 $p$이기 위한 필요조건이므로 포함관계는 $P\\subset Q$이고, $r$은 $\\sim q$이기 위한 충분조건이므로 $R\\subset Q^C$이다. ㄱ. $P\\subset Q$이므로 $P\\cup Q=Q$ (참) ㄴ. $P\\subset Q \\implies Q^C\\subset P^C$이고 $R\\subset Q^C$이므로 $R\\subset P^C$ (참) ㄷ. $R\\subset Q^C$이므로 $Q\\cap R=\\varnothing$, 즉 $Q-R=Q\\ne\\varnothing$ (거짓) ㄹ. $P\\subset Q$이므로 $P^C\\cup Q=U$ (참) 따라서 옳은 것은 ㄱ, ㄴ, ㄹ이고 정답은 ⑤이다.",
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
    "difficultyReason": "두 필요·충분조건에서 진리집합 포함관계를 연결해 보기 집합식의 참·거짓을 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "필요·충분조건을 $P\\subset Q$와 $R\\subset Q^C$로 바꾸어 $P\\cup Q=Q$, $R\\subset P^C$, $P^C\\cup Q=U$의 참·거짓을 판별하는 방법",
    "decisiveStep": "$P\\subset Q$의 여집합 관계 $Q^C\\subset P^C$와 $R\\subset Q^C$를 연결해 $R\\subset P^C$를 도출하는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "포함관계",
            "quote": "포함관계는 $P\\subset Q$",
            "evidenceType": "IMPLIED",
            "justification": "필요·충분조건을 P⊂Q, R⊂Q^C로 바꾸어 네 보기의 집합 연산 성립 여부를 판별하였다."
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
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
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
    "content": "좌표평면에서 직선 $3x+4y=12$ 위의 제1사분면의 점을 $P$, 이 직선이 $x$축, $y$축과 만나는 점을 각각 $A, B$라 하자. 두 선분 $AP, BP$의 길이를 각각 $l_1, l_2$라 할 때, $4l_1 l_2$의 최댓값은? [4.1점]",
    "choices": [
      "$16$",
      "$20$",
      "$24$",
      "$25$",
      "$36$"
    ],
    "answer": "④",
    "solution": "직선 $3x+4y=12$의 $x$절편은 $A(4, 0)$, $y$절편은 $B(0, 3)$이므로 $\\overline{AB}=\\sqrt{4^2+3^2}=5$이다. 점 $P$가 선분 $AB$ 위에 있으므로 $l_1+l_2=5$ ($l_1>0, l_2>0$)이다. 산술·기하평균의 관계에 의하여 $5=l_1+l_2\\ge 2\\sqrt{l_1 l_2}$이므로 $4l_1 l_2\\le (l_1+l_2)^2=25$이다. 등호는 $l_1=l_2=\\dfrac{5}{2}$일 때 성립하므로 최댓값은 $25$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면 선분 위 동점이 나누는 두 선분 길이 곱의 최댓값을 두 점 사이의 거리와 산술·기하평균으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "선분 $AB$의 길이 $l_1+l_2=\\overline{AB}=5$가 일정함을 이용해 $(l_1+l_2)^2\\ge 4l_1 l_2$에서 $4l_1 l_2$의 최댓값 $25$를 구하는 방법",
    "decisiveStep": "점 $P$가 선분 $AB$ 위에 있으므로 $l_1+l_2=5$임을 파악하고 산술·기하평균을 적용하는 단계",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "산술기하평균",
            "quote": "산술·기하평균의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "직선 절편으로 AB=5를 구한 뒤 l1+l2=5에 산술·기하평균 부등식을 적용하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-01, H22-C2-06)로 이동한 단원임."
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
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
    "content": "좌표평면 위에 세 점 $A(0, 8)$, $B(8, 8)$, $C(8, 0)$이 있다. 세 선분 $OA, AB, BC$를 $3:1$로 내분하는 점을 각각 $P, Q, R$이라 하고 세 점 $P, Q, R$을 지나는 원을 $C$라 할 때, 원 $C$의 넓이는? (단, $O$는 원점이다.) [4.2점]",
    "choices": [
      "$16\\pi$",
      "$18\\pi$",
      "$20\\pi$",
      "$22\\pi$",
      "$24\\pi$"
    ],
    "answer": "③",
    "solution": "$3:1$ 내분하는 점의 좌표는 $P(0, 6)$, $Q(6, 8)$, $R(8, 2)$이다. 직선 $PQ$의 기울기는 $\\dfrac{8-6}{6-0}=\\dfrac{1}{3}$이고 직선 $QR$의 기울기는 $\\dfrac{2-8}{8-6}=-3$이므로 두 직선은 서로 수직이다. 따라서 $\\triangle PQR$은 $\\angle Q=90^\\circ$인 직각삼각형이므로 외접원 $C$의 지름은 $\\overline{PR}$이다. $\\overline{PR}^2=(8-0)^2+(2-6)^2=80$이므로 반지름을 $r$이라 하면 $4r^2=80 \\implies r^2=20$이다. 따라서 원 $C$의 넓이는 $20\\pi$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 방정식 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분의 내분점 세 개를 지나는 원의 넓이를 직각삼각형의 외접원 성질로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "세 내분점 $P(0,6), Q(6,8), R(8,2)$에서 $\\overline{PQ}\\perp\\overline{QR}$임을 기울기 곱 $-1$로 확인해 빗변 $\\overline{PR}=\\sqrt{80}$의 외접원 넓이 $20\\pi$를 구하는 방법",
    "decisiveStep": "두 선분 $PQ, QR$의 기울기 곱이 $-1$임을 확인해 직각삼각형 외접원의 지름이 $\\overline{PR}$임을 이용하는 단계",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "중심과 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_EQUATION",
      "templateKey": "TM_CIRCLE_CENTER_RADIUS",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [
      "CC_COORD_SECTION",
      "CC_LINE_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "직각삼각형",
            "quote": "직각삼각형이므로",
            "evidenceType": "IMPLIED",
            "justification": "내분점 P, Q, R을 구하고 기울기 곱 -1로 직각을 확인해 빗변 PR을 지름으로 원 넓이를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-01, H22-C2-03)로 이동한 단원임."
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
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에서 일대일대응 $f: X\\to X$가 다음 조건을 만족시킨다.\n\n\n(가) 모든 $x\\in X$에 대하여 $f(x)\\ne x$이다. (나) $p$가 소수이면 $f(p)$도 소수이다.\n\n\n$f^1(x)=f(x)$, $f^{n+1}(x)=f(f^n(x))$ ($n$은 자연수)로 정의할 때, $f^{105}(3)+f^{105}(1)$의 값은? [4.3점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$2, 3, 5$의 함숫값은 모두 소수이고 서로 다르므로 소수 집합 ${2, 3, 5}$는 자기 자신으로 일대일대응된다. 조건 (가)에 의해 고정점이 없으므로 ${2, 3, 5}$는 하나의 $3$-순환을 이루어 $f^3(p)=p$가 된다. $105=3\\times 35$이므로 $f^{105}(3)=3$이다. 남은 원소 ${1, 4}$도 고정점이 없으므로 $f(1)=4, f(4)=1$인 $2$-순환을 이루며 $105$가 홀수이므로 $f^{105}(1)=4$이다. 따라서 $f^{105}(3)+f^{105}(1)=3+4=7$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합 일대일대응의 불변 부분집합 분할과 고정점 부재 조건에서 거듭 합성 주기를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "고정점이 없는 일대일대응과 소수 보존 조건으로 소수 집합 $\\{2,3,5\\}$의 주기 $3$과 나머지 $\\{1,4\\}$의 주기 $2$를 파악해 $f^{105}(3)+f^{105}(1)=7$을 구하는 방법",
    "decisiveStep": "소수 $3$개가 $3$-순환을 이루고 $\\{1,4\\}$가 $2$-순환을 이루어 $105\\equiv 0\\pmod 3$, $105\\equiv 1\\pmod 2$를 적용하는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "소수",
            "quote": "소수 집합 $\\{2, 3, 5\\}$",
            "evidenceType": "IMPLIED",
            "justification": "소수 집합과 비소수 집합을 분리해 각각 주기 3과 주기 2 순환을 도출한 뒤 105회 합성을 계산하였다."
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
      "정의역 조건"
    ],
    "content": "이차함수 $f(x)$가 $f(0)=f(6)=0$이고, 이차방정식 $f(x)-6(x-6)=0$의 서로 다른 실근의 개수가 $1$이다. 방정식 $(f\\circ f)(x)=k$의 서로 다른 실근의 개수가 $3$일 때, 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$125$",
      "$130$",
      "$135$",
      "$140$",
      "$145$"
    ],
    "answer": "③",
    "solution": "$f(x)=ax(x-6)$ ($a\\ne 0$)이라 하면 $f(x)-6(x-6)=(x-6)(ax-6)=0$이다. 서로 다른 실근이 $1$개뿐이려면 $6=\\dfrac{6}{a}$에서 $a=1$이므로 $f(x)=x(x-6)=(x-3)^2-9$이다. $t=f(x)$로 두면 $t=-9$일 때 $x$가 $1$개, $t>-9$일 때 $2$개, $t<-9$일 때 $0$개이다. $f(t)=k$의 두 근의 합이 $6$이므로 전체 실근이 $3$개가 되려면 한 근이 $t=-9$이고 다른 근은 $15>-9$여야 한다. 따라서 $k=f(-9)=(-9)(-15)=135$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 방정식 조건으로 $f(x)$를 확정한 뒤 자기합성 방정식 $f(f(x))=k$의 실근 개수가 $3$개인 $k$를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)-6(x-6)=0$의 실근 $1$개 조건으로 $f(x)=x(x-6)$을 확정하고 $f(f(x))=k$의 실근 $3$개 조건에서 $t=f(x)$ 중 하나가 꼭짓점 최솟값 $-9$임을 이용해 $k=135$를 구하는 방법",
    "decisiveStep": "이차방정식 $(x-6)(ax-6)=0$의 중근 조건으로 $a=1$을 구한 뒤 $f(t)=k$의 한 근이 최솟값 $-9$가 되도록 $k=f(-9)$를 구하는 단계",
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
      "CC_QUADRATIC_VERTEX"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "합성함수",
            "quote": "방정식 $(f\\circ f)(x)=k$",
            "evidenceType": "IMPLIED",
            "justification": "f(x)=x(x-6)을 확정한 뒤 t=f(x) 치환을 통해 실근 개수가 1+2=3이 되는 꼭짓점 값 t=-9로 k를 구하였다."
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
    "content": "전체집합 $U=\\{1, 2, \\ldots, 16\\}$의 부분집합 $A_k$는 $x(y-k)=24$를 만족하는 $y\\in U$가 존재하는 모든 $x\\in U$의 집합이고, $B=\\left\\{x\\in U\\mid \\dfrac{24-x}{4}\\in U\\right\\}$이다. $n(A_k\\cap B^C)=2$가 되도록 하는 모든 자연수 $k$의 개수는? [4.4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{24-x}{4}\\in U$이려면 $24-x$가 $4$의 양의 배수여야 하므로 $B=\\{4, 8, 12, 16\\}$이다. $x(y-k)=24$에서 $y=k+\\dfrac{24}{x}\\in U$여야 하므로 $x$는 $24$의 양의 약수 중 $16$ 이하인 $\\{1, 2, 3, 4, 6, 8, 12\\}$이다. 이 중 $B^C$에 속하는 후보는 $1, 2, 3, 6$이다. $x=1$이면 $y=k+24>16$으로 불가, $x=2$이면 $k\\le 4$, $x=3$이면 $k\\le 8$, $x=6$이면 $k\\le 12$일 때 가능하다. 따라서 $n(A_k\\cap B^C)=2$가 되려면 $3, 6$만 속해야 하므로 $4<k\\le 8$이고, 자연수 $k$는 $5, 6, 7, 8$의 $4$개이며 정답은 ②이다.",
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
    "difficultyReason": "조건제시법 집합의 원소 포함 조건을 부등식으로 번역해 교집합 크기가 $2$가 되는 자연수 개수를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$B=\\{4,8,12,16\\}$을 제외한 $24$의 약수 후보 $\\{1,2,3,6\\}$ 중 $y=k+\\dfrac{24}{x}\\le 16$이 되는 원소가 정확히 $2$개일 조건 $4<k\\le 8$로 $k$ $4$개를 구하는 방법",
    "decisiveStep": "후보 $x=1,2,3,6$ 각각의 $k$ 상한 $k\\le -8, k\\le 4, k\\le 8, k\\le 12$를 비교해 $2$개만 포함되는 구간 $4<k\\le 8$을 찾는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "약수",
            "quote": "$24$의 양의 약수",
            "evidenceType": "IMPLIED",
            "justification": "B^C 안의 24의 약수 후보 {1,2,3,6}별로 y<=16 조건을 풀어 2개만 남는 자연수 k 범위를 구하였다."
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
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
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
    "content": "[서술형 1] 지호네 반 학생 $35$명을 대상으로 동아리 활동을 조사하였다. 수학 동아리에 참여한 학생이 $20$명, 과학 동아리에 참여한 학생이 $24$명일 때, 두 동아리에 모두 참여한 학생의 최댓값을 $a$, 최솟값을 $b$라 하자. $a, b$를 집합 기호를 이용하여 구하시오. [6점]",
    "choices": [],
    "answer": "$a=20$, $b=9$",
    "solution": "전체집합을 $U$, 수학 동아리 집합을 $M$, 과학 동아리 집합을 $S$라 하면 $n(U)=35$, $n(M)=20$, $n(S)=24$이다. $M\\cap S\\subset M$이므로 $n(M\\cap S)\\le \\min(20, 24)=20$이고, $M\\subset S$일 때 등호가 성립하므로 최댓값은 $a=20$이다. 한편 $n(M\\cup S)=n(M)+n(S)-n(M\\cap S)\\le n(U)=35$이므로 $20+24-n(M\\cap S)\\le 35 \\implies n(M\\cap S)\\ge 9$이다. $M\\cup S=U$일 때 등호가 성립하므로 최솟값은 $b=9$이다.",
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
    "difficultyReason": "두 집합의 교집합 원소 수의 최댓값과 최솟값을 포함배제 원리로 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "교집합 최대 $\\min(20,24)=20$과 합집합 상한 $n(M\\cup S)\\le 35$에서 최소 $20+24-35=9$를 구하는 방법",
    "decisiveStep": "포함관계일 때 최대 $20$, 합집합이 전체 $35$일 때 최소 $9$가 됨을 집합 원소 수 부등식으로 보이는 단계",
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
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "합집합",
            "quote": "$M\\cup S=U$",
            "evidenceType": "IMPLIED",
            "justification": "부분집합 크기 상한으로 교집합 최댓값 20을, 합집합 크기 상한으로 교집합 최솟값 9를 구하였다."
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
    "content": "[서술형 2] 명제 '어떤 실수 $x$에 대하여 $(a-2)x^2+2(a-2)x-3>0$이다.'에 대하여 (1) 주어진 명제의 부정을 쓰고, (2) 그 부정이 참이 되도록 하는 실수 $a$의 범위를 구하시오. [7점]",
    "choices": [],
    "answer": "(1) 모든 실수 $x$에 대하여 $(a-2)x^2+2(a-2)x-3\\le 0$이다. (2) $-1\\le a\\le 2$",
    "solution": "(1) 주어진 명제의 부정은 '모든 실수 $x$에 대하여 $(a-2)x^2+2(a-2)x-3\\le 0$이다.'이다. (2) 모든 실수 $x$에 대해 성립해야 하므로 (i) $a=2$일 때: $-3\\le 0$으로 항상 참이다. (ii) $a>2$일 때: 아래로 볼록한 이차식이므로 항상 $0$ 이하일 수 없다. (iii) $a<2$일 때: 위로 볼록한 이차식의 판별식 $\\dfrac{D}{4}=(a-2)^2+3(a-2)=(a-2)(a+1)\\le 0$이어야 하므로 $-1\\le a<2$이다. (i)~(iii)에서 구하는 범위는 $-1\\le a\\le 2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "존재명제의 부정과 최고차항 계수에 미지수가 포함된 절대이차부등식 조건을 결합한 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "부정 명제 '모든 실수 $x$에 대하여 $(a-2)x^2+2(a-2)x-3\\le 0$이다.'에서 $a=2$인 경우와 $a<2$인 경우의 꼭짓점 최댓값 $-a-1\\le 0$을 나누어 $-1\\le a\\le 2$를 구하는 방법",
    "decisiveStep": "최고차항 계수 $a-2=0$일 때 성립함을 빠뜨리지 않고 $a<2$의 판별식(또는 최댓값) 조건과 합치는 단계",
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
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식 $\\dfrac{D}{4}=(a-2)^2+3(a-2)=(a-2)(a+1)\\le 0$",
            "evidenceType": "IMPLIED",
            "justification": "이차항 계수 a-2의 부호를 0, 양수, 음수로 분류하고 음수일 때 판별식 조건을 풀었다."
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
    "content": "[서술형 3] 정의역이 $\\{x\\mid x\\ge 2\\}$이고 공역이 $\\{y\\mid y\\ge k-4\\}$인 함수 $f(x)=x^2-4x+k$의 역함수를 $g(x)$라 하자. 두 함수 $y=f(x)$와 $y=g(x)$의 그래프가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 범위를 구하시오. [7점]",
    "choices": [],
    "answer": "$6\\le k<\\dfrac{25}{4}$",
    "solution": "$f(x)=(x-2)^2+k-4$는 $x\\ge2$에서 증가한다.\n두 그래프의 교점을 $(u,v)$라 하면 $f(u)=v$, $f(v)=u$이다.\n$u<v$라고 가정하면 증가성에 의해 $f(u)<f(v)$이다.\n즉 $v<u$가 되어 가정과 모순이다.\n$u>v$일 때도 같은 방법으로 모순이므로 $u=v$이다.\n따라서 교점은 모두 직선 $y=x$ 위에 있다.\n 따라서 방정식 $x^2-4x+k=x$, 즉 $h(x)=x^2-5x+k=0$이 $x\\ge 2$에서 서로 다른 두 실근을 가져야 한다. (i) 판별식 $D=25-4k>0 \\implies k<\\dfrac{25}{4}$ (ii) 축의 방정식 $x=\\dfrac{5}{2}>2$ (항상 성립) (iii) 경계값 조건 $h(2)=4-10+k=k-6\\ge 0 \\implies k\\ge 6$ 따라서 구하는 실수 $k$의 범위는 $6\\le k<\\dfrac{25}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 대수·극한·함수 식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 정의역에서 증가하는 이차함수와 역함수의 그래프가 서로 다른 두 점에서 만날 조건을 근의 분리로 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "증가함수 $f(x)=(x-2)^2+k-4$ ($x\\ge 2$)와 역함수의 교점이 $y=x$ 위에 있음을 이용해 $x^2-5x+k=0$이 $x\\ge 2$에서 서로 다른 두 실근을 가질 조건 $6\\le k<\\dfrac{25}{4}$를 구하는 방법",
    "decisiveStep": "판별식 $25-4k>0$, 대칭축 $\\dfrac{5}{2}>2$, 경계 함숫값 $f(2)-2=k-6\\ge 0$을 연립하는 단계",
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
      "CC_QUADRATIC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_순천여고_2학기_중간_고1_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "판별식",
            "quote": "판별식 $D=25-4k>0 \\implies",
            "evidenceType": "IMPLIED",
            "justification": "증가함수와 역함수의 교점이 y=x 위에 있음을 이용해 x>=2에서 두 근을 가질 근의 분리 조건을 연립하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임."
  }
];
