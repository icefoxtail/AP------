/* 2023학년도 금당고 고1 2학기 중간고사 유사시험지 */
window.examTitle = "23_금당고_2학기_중간_고1_유사";
window.examDisplayTitle = "23_금당고_2학기_중간_고1_유사";
window.examMeta = {
  "stem": "23_금당고_2학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/2mid/23_금당고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "subject": "수학(하)",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 100.0,
  "generatedAt": "2026-11-25"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.8,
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
    "content": "다음 중 $(-5, 2)$를 $y$축에 대하여 대칭이동한 점의 좌표는? [3.8점]",
    "choices": [
      "$(-5, -2)$",
      "$(5, 2)$",
      "$(5, -2)$",
      "$(-5, 2)$",
      "$(2, -5)$"
    ],
    "answer": "②",
    "solution": "$y$축에 대한 대칭이동은 $(x, y)\\mapsto(-x, y)$이므로 $(-5, 2)$를 $y$축에 대하여 대칭이동한 점의 좌표는 $(5, 2)$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점의 $y$축 대칭이동 공식을 바로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "점 $(-5,2)$를 $y$축 대칭이동할 때 $x$좌표 부호를 바꾸고 $y$좌표를 유지해 $(5,2)$를 구하는 방법",
    "decisiveStep": "$y$축 대칭변환 $(x,y)\\mapsto(-x,y)$를 점 $(-5,2)$에 적용하는 단계",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대칭이동",
            "quote": "$y$축에 대하여 대칭이동한",
            "evidenceType": "IMPLIED",
            "justification": "y축 대칭변환에서 x좌표 부호를 반대로 바꾸어 대칭점을 구하였다."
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
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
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
    "content": "직선 $y=ax-3$을 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $4$만큼 평행이동한 직선의 방정식이 $y=3x+7$일 때, 상수 $a$의 값은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "평행이동한 직선의 방정식은 $y-4=a(x+2)-3$, 즉 $y=ax+2a+1$이다. 이 식이 $y=3x+7$과 같으므로 $a=3$이고, 상수항도 $2\\cdot 3+1=7$로 일치한다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 평행이동 식을 구해 주어진 직선과 계수를 비교하는 문항이다.",
    "level": "하",
    "primaryMethod": "직선 $y=ax-3$을 $(-2,4)$만큼 평행이동한 식 $y-4=a(x+2)-3$을 $y=3x+7$과 계수 비교해 $a=3$을 구하는 방법",
    "decisiveStep": "$x$ 대신 $x+2$, $y$ 대신 $y-4$를 대입해 정리한 식과 $y=3x+7$을 비교하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "평행이동",
            "quote": "평행이동한 직선의 방정식",
            "evidenceType": "IMPLIED",
            "justification": "x+2와 y-4를 대입해 평행이동한 식을 구하고 기울기를 비교하였다."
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
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합의 뜻과 포함 관계 > 집합과 원소",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합과 원소",
      "원소나열법·조건제시법"
    ],
    "content": "다음 중 집합이 아닌 것은? [3.8점]",
    "choices": [
      "$100$에 가까운 자연수의 모임",
      "$15$의 양의 약수의 모임",
      "제곱하여 $9$가 되는 유리수의 모임",
      "$1$보다 작은 자연수의 모임",
      "$3$의 양의 배수의 모임"
    ],
    "answer": "①",
    "solution": "$1$보다 작은 자연수($\\varnothing$), $15$의 양의 약수, 제곱하여 $9$가 되는 유리수(${-3, 3}$), $3$의 양의 배수는 모두 원소를 분명히 판정할 수 있으므로 집합이다. 반면 '$100$에 가까운 자연수'는 기준이 모호해 원소를 분명히 판정할 수 없다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합과 원소 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합의 뜻에 따라 대상의 소속 여부가 분명한 모임인지 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 모임 중 '가까운'처럼 객관적 기준이 없어 원소를 판별할 수 없는 '$100$에 가까운 자연수의 모임'을 가려내는 방법",
    "decisiveStep": "조건이 명확한 네 모임과 기준이 모호한 모임을 구별하는 단계",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합과 원소",
      "l4": "원소나열법·조건제시법"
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
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "원소",
            "quote": "원소를 분명히 판정할 수 없다",
            "evidenceType": "IMPLIED",
            "justification": "각 모임의 소속 기준이 객관적인지 주관적인지 판별하였다."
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
    "content": "두 집합 $A=\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$와 $12$ 이하의 소수 전체의 집합 $B$에 대하여, 집합 $A-B$의 원소의 개수는? [3.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$12$ 이하의 소수는 $2, 3, 5, 7, 11$이므로 $B=\\{2, 3, 5, 7, 11\\}$이다. 따라서 $A-B=\\{1, 4, 6, 8, 9\\}$이고 원소의 개수는 $5$이며 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여집합과 차집합 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건제시법으로 주어진 소수 집합을 원소나열법으로 바꾸어 차집합 원소 개수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$12$ 이하의 소수 집합 $B=\\{2,3,5,7,11\\}$을 구한 뒤 $A-B=\\{1,4,6,8,9\\}$의 원소 개수 $5$를 구하는 방법",
    "decisiveStep": "소수 집합 $B$를 나열해 $A=\\{1,2,\\ldots,9\\}$에서 제외하는 단계",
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
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "소수",
            "quote": "$12$ 이하의 소수",
            "evidenceType": "IMPLIED",
            "justification": "12 이하의 소수를 모두 나열한 뒤 A에서 B의 원소를 제외하여 원소 개수를 세었다."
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
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "category": "명제 > 명제와 조건",
    "tags": [
      "집합과 명제",
      "명제",
      "명제와 조건",
      "명제의 참·거짓"
    ],
    "content": "다음 중 명제인 것은? [4.0점]",
    "choices": [
      "$\\dfrac{1}{100}$은 매우 작은 수이다.",
      "백두산은 높은 산이다.",
      "모든 소수는 홀수이다.",
      "$x$는 $12$의 양의 약수이다.",
      "$x^2>4$"
    ],
    "answer": "③",
    "solution": "①, ②는 '매우 작다', '높다'의 기준이 모호하고, ③, ④는 $x$의 값에 따라 참·거짓이 달라지는 조건이다. ⑤ '모든 소수는 홀수이다.'는 반례 $2$가 있어 거짓임이 분명하므로 거짓인 명제이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "명제와 조건, 기준이 모호한 문장을 구분해 명제인 것을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "모호한 문장과 미지수가 포함된 조건을 제외하고 거짓임이 명확한 문장 '모든 소수는 홀수이다.'를 명제로 판별하는 방법",
    "decisiveStep": "반례 $2$가 있어 거짓임이 분명하게 판정되는 문장도 명제임을 구별하는 단계",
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
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "소수",
            "quote": "모든 소수는 홀수이다.",
            "evidenceType": "IMPLIED",
            "justification": "반례 2로 인해 거짓임이 명확히 판정되므로 명제임을 구별하였다."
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
    "points": 4,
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
    "content": "실수 $x$에 대한 명제 '$x=-3$이면 $x^2=9$이다.'의 대우는? [4.0점]",
    "choices": [
      "$x^2=9$이면 $x=-3$이다.",
      "$x^2\\ne 9$이면 $x\\ne -3$이다.",
      "$x\\ne -3$이면 $x^2=9$이다.",
      "$x=-3$이면 $x^2\\ne 9$이다.",
      "$x^2\\ne 9$이면 $x=-3$이다."
    ],
    "answer": "②",
    "solution": "가정 $x=-3$과 결론 $x^2=9$의 순서를 바꾸고 각각 부정하면 대우는 '$x^2\\ne 9$이면 $x\\ne -3$이다.'이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역·이·대우 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 조건 명제의 대우를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "명제 $p\\Rightarrow q$의 대우 $\\sim q\\Rightarrow\\sim p$를 적용해 '$x^2\\ne 9$이면 $x\\ne -3$이다.'를 구하는 방법",
    "decisiveStep": "가정 $x=-3$과 결론 $x^2=9$를 바꾸고 각각 부정하는 단계",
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
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부정",
            "quote": "각각 부정하면",
            "evidenceType": "IMPLIED",
            "justification": "명제의 가정과 결론을 맞바꾸고 각각 부정하여 대우를 작성하였다."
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
    "points": 4,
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
    "content": "포물선 $y=3x^2-12x+14$를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $k$만큼 평행이동한 포물선의 꼭짓점이 직선 $y=x$ 위에 있을 때, 상수 $k$의 값은? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$y=3x^2-12x+14=3(x-2)^2+2$이므로 원래 꼭짓점은 $(2, 2)$이다. 이를 $x$축 방향으로 $3$, $y$축 방향으로 $k$만큼 평행이동하면 꼭짓점은 $(5, 2+k)$이다. 이 점이 직선 $y=x$ 위에 있으므로 $2+k=5$에서 $k=3$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 꼭짓점을 구한 뒤 평행이동한 꼭짓점이 직선 위에 놓일 조건을 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "포물선 $y=3(x-2)^2+2$의 꼭짓점 $(2,2)$를 $(3,k)$만큼 평행이동한 점 $(5,2+k)$가 $y=x$ 위에 있도록 $k=3$을 구하는 방법",
    "decisiveStep": "완전제곱식으로 꼭짓점 $(2,2)$를 찾고 평행이동 후 $2+k=5$를 푸는 단계",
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
      "CC_QUADRATIC_VERTEX"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "평행이동",
            "quote": "평행이동한 포물선의 꼭짓점",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 꼭짓점을 구하고 평행이동한 점의 좌표를 직선 y=x에 대입하였다."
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
    "content": "집합 $A$가 $12$의 양의 약수 전체의 집합일 때, $A$의 부분집합 중 적어도 한 개의 짝수를 원소로 갖는 집합의 개수는? [4.2점]",
    "choices": [
      "$60$",
      "$56$",
      "$52$",
      "$62$",
      "$64$"
    ],
    "answer": "①",
    "solution": "$12$의 양의 약수는 $1, 2, 3, 4, 6, 12$의 $6$개이고 그중 홀수는 $1, 3$의 $2$개이다. 전체 부분집합의 개수는 $2^6=64$개이고, 여사건으로 홀수 원소 ${1, 3}$만으로 이루어진 부분집합은 $2^2=4$개이다. 따라서 구하는 부분집합의 개수는 $64-4=60$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분집합 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'적어도 한 개의 짝수' 조건을 여사건(홀수만으로 이루어진 부분집합)으로 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$12$의 양의 약수 $6$개 중 홀수 $\\{1,3\\}$만으로 만든 부분집합 $2^2=4$개를 전체 $2^6=64$개에서 빼서 $60$을 구하는 방법",
    "decisiveStep": "여사건으로 짝수를 하나도 포함하지 않는 부분집합 개수 $2^2=4$를 구해 빼는 단계",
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
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "여사건",
            "quote": "여사건으로 홀수 원소",
            "evidenceType": "IMPLIED",
            "justification": "전체 부분집합 수 64에서 홀수 원소만으로 만든 부분집합 수 4를 빼서 구하였다."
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
    "content": "전체집합 $U$는 자연수 전체의 집합이다. 원소의 개수가 $4$인 $U$의 부분집합 $A$와 $1$이 아닌 자연수 $k$에 대하여 $B={ka\\mid a\\in A}$라 하자. $A\\cap B=\\{3, 12\\}$일 때, $B-A$의 모든 원소의 합은? [4.2점]",
    "choices": [
      "$36$",
      "$40$",
      "$42$",
      "$48$",
      "$45$"
    ],
    "answer": "⑤",
    "solution": "$3\\in B$이므로 어떤 자연수 $a\\in A$에 대하여 $ka=3$이다. $k>1$인 자연수이므로 $k=3$, $a=1$이다. 또한 $12\\in B$이므로 $3a'=12$에서 $4\\in A$이고, $A\\cap B=\\{3, 12\\}$에서 $3, 12\\in A$이다. $n(A)=4$이므로 $A=\\{1, 3, 4, 12\\}$이고 $B=\\{3, 9, 12, 36\\}$이다. 따라서 $B-A=\\{9, 36\\}$이므로 모든 원소의 합은 $9+36=45$이고 정답은 ⑤이다.",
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
    "difficultyReason": "자연수 배수 집합 $B=kA$와 교집합 원소로부터 배수 $k$와 두 집합을 역추적하는 문항이다.",
    "level": "중",
    "primaryMethod": "$3\\in B=\\{ka\\mid a\\in A\\}$와 $k>1$로 $k=3, 1\\in A$를 확정하고 $12\\in B$로 $4\\in A$를 찾아 $B-A=\\{9,36\\}$의 합 $45$를 구하는 방법",
    "decisiveStep": "$ka=3$을 만족하는 자연수 $k>1, a\\in A$가 $k=3, a=1$뿐임을 이용해 $A=\\{1,3,4,12\\}$를 복원하는 단계",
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
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "차집합",
            "quote": "$B-A=\\{9, 36\\}$",
            "evidenceType": "IMPLIED",
            "justification": "3∈B와 k>1 조건으로 k=3, 1∈A를 먼저 정하고 12∈B로 4∈A를 찾아 B-A를 구하였다."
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "두 실수 $a, b$에 대하여 다음 중 조건 $p$가 조건 $q$이기 위한 충분조건이지만 필요조건이 아닌 것은? [4.2점]",
    "choices": [
      "$p: ab=0$, $q: a^2+2ab+b^2=0$",
      "$p: |a+b|=|a-b|$, $q: |a|+|b|=0$",
      "$p: a+b=0$, $q: a^2-b^2=0$",
      "$p: |ab|=ab$, $q: a>0\\text{ 그리고 } b>0$",
      "$p: a^2+b^2=0$, $q: a=b=0$"
    ],
    "answer": "③",
    "solution": "① $a+b=0$이면 $a^2-b^2=(a-b)(a+b)=0$이므로 $p\\Rightarrow q$는 참이다. 반면 $a=1, b=1$이면 $q$는 참이지만 $p$는 거짓이므로 충분조건이지만 필요조건이 아니다. ② $p$는 $ab=0$이므로 $q$의 필요조건이다. ③ $a=1, b=0$이면 $p$는 참이나 $q$는 거짓이다. ④ $a=b=0$이면 $p$는 참이나 $q$는 거짓이다. ⑤ $p$와 $q$는 필요충분조건이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "주어진 두 실수 조건 사이의 포함관계를 판별해 충분조건이지만 필요조건이 아닌 것을 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 쌍의 조건 $p,q$에서 $p\\Rightarrow q$는 참이고 $q\\Rightarrow p$의 반례가 있는 $p: a+b=0, q: a^2-b^2=0$을 찾는 방법",
    "decisiveStep": "나머지 보기의 필요충분·역 성립 여부를 판별하고 $a=b=1$ 반례를 확인하는 단계",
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
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "반례",
            "quote": "$a=1, b=1$",
            "evidenceType": "IMPLIED",
            "justification": "각 보기의 p⇒q와 q⇒p 성립 여부를 대수식과 반례로 판별하였다."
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
    "content": "다음은 자연수 $n$에 대하여 명제 '$n^2$이 $3$의 배수이면 $n$도 $3$의 배수이다.'가 참임을 (가)을(를) 이용하여 증명하는 과정이다. (가), (나), (다)에 들어갈 말로 옳은 것은? [4.2점]\n\n\n[증명] $n^2$이 $3$의 배수일 때, $n$이 $3$의 배수가 아니라고 가정하면 $n=3k+1$ 또는 $n=$(나) ($k$는 음이 아닌 정수)이다. $n=3k+1$일 때 $n^2=3(3k^2+2k)+1$이고, $n=$(나)일 때 $n^2=3($(다)$)+1$이 되어 $n^2$이 $3$의 배수라는 가정과 모순이다.",
    "choices": [
      "대우법, $3k+1$, $3k^2+4k+1$",
      "귀류법, $3k+2$, $3k^2+4k+1$",
      "대우법, $3k+2$, $3k^2+4k+4$",
      "귀류법, $3k+1$, $3k^2+4k$",
      "귀류법, $3k+2$, $3k^2+4k-1$"
    ],
    "answer": "②",
    "solution": "결론의 부정을 가정하여 모순을 이끌어내는 증명법은 귀류법((가))이다. $3$의 배수가 아닌 자연수는 $3k+1$ 또는 $3k+2$((나))이다. $n=3k+2$일 때 $n^2=9k^2+12k+4=3(3k^2+4k+1)+1$이므로 (다)는 $3k^2+4k+1$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증명 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수의 배수 명제를 귀류법으로 증명하는 과정에서 빈칸에 알맞은 식을 추론하는 문항이다.",
    "level": "중",
    "primaryMethod": "결론의 부정을 가정해 $n=3k+1$과 $n=3k+2$로 나누어 $n^2$이 $3$의 배수가 아님을 보이는 귀류법 빈칸을 채우는 방법",
    "decisiveStep": "나머지가 $2$인 정수 $3k+2$를 제곱해 $3(3k^2+4k+1)+1$ 꼴로 묶는 단계",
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
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부정",
            "quote": "결론의 부정을 가정",
            "evidenceType": "IMPLIED",
            "justification": "결론 부정을 가정한 뒤 3k+2를 제곱해 3의 배수에 1을 더한 꼴로 정리해 모순을 확인하였다."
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
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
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
    "content": "$a^2+b^2=4a-6b-13$을 만족시키는 실수 $a, b$에 대하여 직선 $y=2x-1$을 점 $(a, b)$에 대하여 대칭이동한 직선의 방정식은? [4.4점]",
    "choices": [
      "$2x-y-11=0$",
      "$x-2y-13=0$",
      "$2x+y-13=0$",
      "$2x-y-13=0$",
      "$2x-y+13=0$"
    ],
    "answer": "④",
    "solution": "$a^2-4a+b^2+6b+13=0$을 정리하면 $(a-2)^2+(b+3)^2=0$이므로 $a=2, b=-3$이다. 대칭이동한 직선 위의 점을 $(x, y)$라 하면 원래 직선 위의 대응점은 $(4-x, -6-y)$이다. 이를 $y=2x-1$에 대입하면 $-6-y=2(4-x)-1$, 즉 $2x-y-13=0$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 등식에서 실수 해로 대칭점을 먼저 구한 뒤 직선을 점에 대하여 대칭이동하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a^2+b^2=4a-6b-13$을 완전제곱식 $(a-2)^2+(b+3)^2=0$으로 정리해 대칭 중심 $(2,-3)$을 구하고 직선 $y=2x-1$을 점대칭하는 방법",
    "decisiveStep": "실수 조건의 완전제곱식 합 $0$에서 중심 $(2,-3)$을 구한 뒤 $(4-x, -6-y)$를 대입하는 단계",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대칭이동",
            "quote": "대칭이동한 직선의 방정식",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식 합이 0인 조건으로 대칭 중심 (2,-3)을 구하고 점대칭 변환식을 직선에 대입하였다."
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
    "content": "원소가 $8$개 이상인 전체집합 $U$의 두 부분집합 $A, B$에 대하여 $n(A)=5$, $n((A\\cup B)-(A\\cap B))=3$일 때, 모든 $n(B)$의 값의 합은? [4.4점]",
    "choices": [
      "$20$",
      "$18$",
      "$16$",
      "$22$",
      "$24$"
    ],
    "answer": "①",
    "solution": "$n(A-B)=x$, $n(A\\cap B)=y$, $n(B-A)=z$라 하면 $x+y=5$이고 $x+z=3$이다. $x, y, z$는 $0$ 이상의 정수이므로 $x=0, 1, 2, 3$이 가능하다. 이때 $n(B)=y+z=(5-x)+(3-x)=8-2x$이므로 가능한 $n(B)$의 값은 $8, 6, 4, 2$이다. 따라서 모든 $n(B)$의 값의 합은 $8+6+4+2=20$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합·차집합 영역의 원소 개수를 미지수로 두어 가능한 $n(B)$의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$n(A-B)=x$, $n(A\\cap B)=5-x$, $n(B-A)=3-x$로 두어 $x\\in\\{0,1,2,3\\}$에 따른 $n(B)=8-2x$의 합 $20$을 구하는 방법",
    "decisiveStep": "대칭차집합 크기 $x+z=3$과 $x+y=5$를 음이 아닌 정수 $x$로 매개화하는 단계",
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
      "COND_NONNEGATIVE"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "차집합",
            "quote": "$n(A-B)=x$",
            "evidenceType": "IMPLIED",
            "justification": "벤다이어그램 세 영역 원소 수를 음이 아닌 정수 x로 표현해 가능한 n(B)를 모두 더하였다."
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
    "content": "전체집합 $U$의 공집합이 아닌 부분집합 $P, Q, R$이 각각 세 조건 $p, q, r$의 진리집합이라 하자. $P^C\\cup Q=U$, $Q-R=Q$가 성립할 때, 〈보기〉 중 옳은 것의 개수는? [4.4점]\n\n\nㄱ. 명제 $p\\to q$는 참이다. ㄴ. 명제 $r\\to\\sim q$는 참이다. ㄷ. 명제 $q\\to p$가 거짓임을 보이려면 $P\\cap Q^C$의 원소가 존재함을 보이면 된다. ㄹ. $P\\cap R=\\varnothing$ ㅁ. 명제 $r\\to\\sim p$는 참이다.",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$P^C\\cup Q=U$이므로 $P\\subset Q$이고, $Q-R=Q$이므로 $Q\\cap R=\\varnothing$이다. ㄱ. $P\\subset Q$이므로 $p\\to q$는 참이다. ㄴ. $R\\subset Q^C$이므로 $r\\to\\sim q$는 참이다. ㄷ. $q\\to p$의 반례는 $Q\\cap P^C$의 원소이므로 거짓이다. ㄹ. $P\\subset Q$이고 $Q\\cap R=\\varnothing$이므로 $P\\cap R=\\varnothing$은 참이다. ㅁ. $R\\subset Q^C\\subset P^C$이므로 $r\\to\\sim p$는 참이다. 따라서 옳은 것은 ㄱ, ㄴ, ㄹ, ㅁ의 $4$개이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진리집합의 연산 조건으로부터 여러 명제의 참·거짓과 반례 집합을 판정하는 문항이다.",
    "level": "중",
    "primaryMethod": "집합 조건 $P^C\\cup Q=U$ ($P\\subset Q$)와 $Q-R=Q$ ($Q\\cap R=\\varnothing$)로부터 $P\\cap R=\\varnothing$ 및 명제 참·거짓을 판별하는 방법",
    "decisiveStep": "두 집합 조건을 $P\\subset Q$와 $Q\\cap R=\\varnothing$으로 바꾼 뒤 반례 영역 $Q\\cap P^C$를 확인하는 단계",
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
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "포함관계",
            "quote": "$P\\subset Q$이고 $Q\\cap R=\\varnothing$",
            "evidenceType": "IMPLIED",
            "justification": "집합 연산식을 P⊂Q와 Q∩R=∅으로 해석해 다섯 보기의 참·거짓을 판별하였다."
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
    "content": "집합 $A=\\{a, b, c\\}$에 대하여 $P(A)={X\\mid X\\subseteq A}$라 하자. 집합 $P(A)$의 부분집합 중 다음 조건을 만족시키는 집합 $T$의 개수는? [4.4점]\n\n\n(가) 집합 $T$의 원소의 개수는 $3$이다. (나) 집합 $T$의 임의의 두 원소 $X, Y$에 대하여 $X\\cup Y\\in T$, $X\\cap Y\\in T$이다.",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "③",
    "solution": "$T$의 세 원소의 교집합을 $L$, 합집합을 $U$라 하면 조건 (나)에 의해 $L, U\\in T$이고 모든 $X\\in T$에 대하여 $L\\subseteq X\\subseteq U$이다. $n(T)=3$이므로 나머지 원소 $M$에 대하여 포함관계 $L\\subsetneq M\\subsetneq U$가 성립하는 사슬 ${L, M, U}$이면 항상 조건 (나)를 만족한다. 원소 개수 $(n(L), n(M), n(U))$에 따라 경우를 나누면 (i) $(0, 1, 2)$: $1\\times 3\\times 2=6$개 (ii) $(0, 1, 3)$: $1\\times 3\\times 1=3$개 (iii) $(0, 2, 3)$: $1\\times 3\\times 1=3$개 (iv) $(1, 2, 3)$: $3\\times 2\\times 1=6$개 따라서 구하는 집합 $T$의 개수는 $6+3+3+6=18$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교집합과 합집합 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "멱집합 $P(A)$의 원소 $3$개짜리 부분집합 중 합집합·교집합에 닫혀 있는 구조의 개수를 세는 문항이다.",
    "level": "상",
    "primaryMethod": "$T$의 최소·최대 원소 $L, U$ 사이에 남은 한 원소 $M$이 놓이는 사슬 $L\\subsetneq M\\subsetneq U$의 개수를 크기 조합별로 합산해 $18$개를 구하는 방법",
    "decisiveStep": "$n(T)=3$이고 합·교집합에 닫혀 있으면 $T$가 반드시 $L\\subsetneq M\\subsetneq U$의 사슬이어야 함을 파악하는 단계",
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
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "포함관계",
            "quote": "포함관계 $L\\subsetneq M\\subsetneq U$",
            "evidenceType": "IMPLIED",
            "justification": "원소 3개짜리 닫힌 부분집합이 최소·최대 원소 사이의 사슬임을 이용해 원소 크기 조합별로 세었다."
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
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": "H15-SA-12-REFLECTION",
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "x축·y축·원점 대칭"
    ],
    "content": "포물선 $y=(x+a)^2-a^2$을 $y$축에 대하여 대칭이동한 포물선을 $y=f(x)$라 하고, 직선 $y=-\\dfrac{8}{a}x$를 $x$축에 대하여 대칭이동한 직선을 $y=g(x)$라 하자. 두 그래프가 두 점 $A, B$에서 만날 때 선분 $AB$의 중점을 $M$, 점 $M$에서 $y$축에 내린 수선의 발을 $H$라 하자. $\\overline{MH}$의 길이가 최소가 되도록 하는 양수 $a$의 값은? [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$\\sqrt{5}$",
      "$2\\sqrt{2}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$y=(x+a)^2-a^2$을 $y$축에 대하여 대칭이동하면 $f(x)=(-x+a)^2-a^2=x^2-2ax$이고, $y=-\\dfrac{8}{a}x$를 $x$축에 대하여 대칭이동하면 $g(x)=\\dfrac{8}{a}x$이다. 두 그래프의 교점의 $x$좌표는 $x^2-2ax=\\dfrac{8}{a}x$에서 $x=0$ 또는 $x=2a+\\dfrac{8}{a}$이다. 따라서 중점 $M$의 $x$좌표는 $a+\\dfrac{4}{a}>0$이므로 $\\overline{MH}=a+\\dfrac{4}{a}$이다. 산술·기하평균의 관계에 의하여 $a+\\dfrac{4}{a}\\ge 2\\sqrt{a\\cdot\\dfrac{4}{a}}=4$이고, 등호는 $a=\\dfrac{4}{a}$, 즉 $a=2$일 때 성립한다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이동한 이차함수와 직선의 두 교점 중점에서 $y$축까지의 거리 최솟값을 산술·기하평균으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "대칭이동한 포물선 $f(x)=x^2-2ax$와 직선 $g(x)=\\dfrac{8}{a}x$의 교점 중점 $x$좌표 $a+\\dfrac{4}{a}$에 산술·기하평균을 적용해 $a=2$를 구하는 방법",
    "decisiveStep": "두 교점의 $x$좌표 평균 $a+\\dfrac{4}{a}$에 산술·기하평균 등호 조건 $a=\\dfrac{4}{a}$를 적용하는 단계",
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
      "CC_AM_GM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "산술기하평균",
            "quote": "산술·기하평균의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "대칭이동 후 두 교점 x좌표의 평균을 구하고 산술·기하평균 등호 조건으로 양수 a를 구하였다."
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
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "방정식과 부등식",
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=f(x)$가 있다. 중심이 함수 $y=f(x)$의 그래프 위에 있고 반지름의 길이가 $2$인 원 중에서, 원을 $x$축과 $y$축의 방향으로 각각 $m$만큼 평행이동한 원이 $x$축과 $y$축에 동시에 접하도록 하는 실수 $m$이 한 개 이상 존재하는 원의 중심은 서로 다른 세 개이다. 이 중심들의 $x$좌표를 $x_1<x_2<x_3$이라 할 때 $x_1=0$, $x_1+x_2+x_3=6$이고, $x_1\\le x\\le x_3$에서 $f(x)$의 최솟값이 $0$보다 클 때, $8f(1)$의 값은? [4.8점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$24$",
      "$32$"
    ],
    "answer": "①",
    "solution": "원의 중심 $(x, f(x))$를 $(m, m)$만큼 평행이동한 중심 $(x+m, f(x)+m)$이 $x$축과 $y$축에 동시에 접하려면 $x+m=\\pm 2$, $f(x)+m=\\pm 2$여야 한다. 두 식을 빼면 $h(x)=f(x)-x\\in{-4, 0, 4}$이다. 포물선 $y=h(x)$와 세 수평선 $y=-4, 0, 4$의 교점의 개수가 총 $3$개가 되려면 포물선의 꼭짓점이 $y=0$ 위에 있어야 한다. 접점의 $x$좌표를 $u$라 하면 세 교점의 $x$좌표의 합은 $3u=6$이므로 $u=2$이고, 세 $x$좌표는 $0, 2, 4$이다. 따라서 $h(x)=c(x-2)^2$이고, $0\\le x\\le 4$에서 $f(x)>0$이므로 $h(0)=f(0)=4$ (만약 $h(0)=-4$이면 $f(0)=-4<0$ 모순)이다. $4c=4$에서 $c=1$이므로 $f(x)=x+(x-2)^2=x^2-3x+4$이다. $0\\le x\\le 4$에서 최솟값은 $f\\left(\\dfrac{3}{2}\\right)=\\dfrac{7}{4}>0$으로 성립하며 $f(1)=2$이므로 $8f(1)=16$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "그래프와 근 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 위 중심과 평행이동 원의 축 동시접 조건을 포물선과 세 수평선의 교점 수 문제로 환원하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "반지름 $2$인 원의 축 동시접 조건을 $h(x)=f(x)-x\\in\\{-4,0,4\\}$로 변환해 교점이 $3$개인 꼭짓점 조건 $h(x)=c(x-2)^2$과 $h(0)=4$로 $8f(1)=16$을 구하는 방법",
    "decisiveStep": "세 수평선 $y=-4,0,4$와 포물선 $y=h(x)$의 교점이 총 $3$개이려면 $y=0$에 접해야 함을 파악하는 단계",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENCY"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "평행이동",
            "quote": "평행이동한 중심",
            "evidenceType": "IMPLIED",
            "justification": "평행이동한 중심 좌표 조건을 h(x)=f(x)-x의 세 수평선 교점 수로 바꾸어 식을 결정하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학1(H22-C-05)·공통수학2(H22-C2-03, H22-C2-04)가 결합된 단원임."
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
    "content": "[단답형 1] 좌표평면 위에 세 점 $A(-1, 2)$, $B(0, 3)$, $C(7, 8)$과 직선 $y=x$ 위의 두 점 $P, Q$가 있다. $\\overline{AP}+\\overline{PB}+\\overline{BQ}+\\overline{QC}$의 최솟값을 구하시오. [4점]",
    "choices": [],
    "answer": "$6\\sqrt{5}$",
    "solution": "점 $A(-1, 2)$를 직선 $y=x$에 대하여 대칭이동하면 $A'(2, -1)$이고 $\\overline{AP}=\\overline{A'P}$이다. 선분 $A'B$는 직선 $y=x$와 만나므로 $\\overline{AP}+\\overline{PB}\\ge \\overline{A'B}=\\sqrt{(2-0)^2+(-1-3)^2}=\\sqrt{20}=2\\sqrt{5}$이다. 점 $C(7, 8)$을 직선 $y=x$에 대하여 대칭이동하면 $C'(8, 7)$이고 $\\overline{QC}=\\overline{QC'}$이다. 선분 $BC'$ 역시 직선 $y=x$와 만나므로 $\\overline{BQ}+\\overline{QC}\\ge \\overline{BC'}=\\sqrt{(8-0)^2+(7-3)^2}=\\sqrt{80}=4\\sqrt{5}$이다. 따라서 구하는 최솟값은 $2\\sqrt{5}+4\\sqrt{5}=6\\sqrt{5}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "좌표평면 세 점과 y=x 반사 경로 도식은 AUTHOR_GUIDE 도식 규격 외여서 발문에 세 점 좌표를 완결 명시해 독립 풀이 가능하게 구성함.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q18"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·대응 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=x$에 대한 대칭이동으로 두 꺾은선 최단거리의 합을 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "$A(-1,2)$와 $C(7,8)$을 직선 $y=x$에 대칭이동한 $A'(2,-1), C'(8,7)$을 구해 $\\overline{A'B}+\\overline{BC'}=6\\sqrt{5}$를 구하는 방법",
    "decisiveStep": "$P, Q$가 직선 $y=x$ 위를 독립 이동하므로 $A'B$와 $BC'$의 두 선분 거리를 따로 최소화하는 단계",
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
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대칭이동",
            "quote": "대칭이동하면 $A'(2, -1)$",
            "evidenceType": "IMPLIED",
            "justification": "A와 C를 y=x에 대칭이동한 뒤 선분 A'B와 BC'가 y=x와 만남을 확인해 최단거리를 합산하였다."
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
    "content": "[단답형 2] 전체집합 $U$는 자연수 전체의 집합이다. 세 부분집합 $A, B, C$가 $n(A)=3$, $B={1, 2, \\ldots, k}$, $C=\\{2, 3, 5, 7\\}$이고 $A\\cap C\\ne\\varnothing$, $(A-B)-C=\\varnothing$을 만족시킨다. 집합 $A$의 모든 원소의 합이 $25$가 되도록 하는 자연수 $k$의 최솟값을 구하시오. [5점]",
    "choices": [],
    "answer": "$10$",
    "solution": "$(A-B)-C=\\varnothing$은 $A$의 원소 중 $B$에 속하지 않는 원소는 모두 $C=\\{2, 3, 5, 7\\}$에 속해야 함을 뜻한다. 만약 $k\\le 9$이면 $C$의 원소가 모두 $7$ 이하이므로 $A$의 세 원소는 모두 $9$ 이하의 자연수여야 한다. 그런데 $9$ 이하의 서로 다른 세 자연수의 합의 최댓값은 $7+8+9=24<25$이므로 합이 $25$가 될 수 없다. 한편 $k=10$일 때 $A=\\{7, 8, 10\\}$으로 두면 $A\\cap C=\\{7\\}\\ne\\varnothing$, $(A-B)-C=\\varnothing$이고 원소의 합은 $7+8+10=25$로 성립한다. 따라서 구하는 자연수 $k$의 최솟값은 $10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여집합과 차집합 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합의 포함 조건과 원소의 합 조건을 결합해 자연수 $k$의 최솟값을 귀류·극값 비교로 확정하는 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "$(A-B)-C=\\varnothing$에서 $k$보다 큰 원소가 $C=\\{2,3,5,7\\}$에 속해야 함을 파악해 $k\\le 9$의 최대 합 $24$를 배제하고 $k=10$을 구하는 방법",
    "decisiveStep": "$k\\le 9$일 때 가능한 원소가 모두 $9$ 이하이므로 세 원소 합의 최댓값이 $9+8+7=24<25$임을 보이는 단계",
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
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "차집합",
            "quote": "$(A-B)-C=\\varnothing$",
            "evidenceType": "IMPLIED",
            "justification": "k<=9일 때 원소 합의 최댓값이 24로 불가능함을 보이고 k=10의 실제 해를 제시하였다."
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
    "points": 10,
    "questionType": "서답형",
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
    "content": "[서술형 1] 실수 $x$에 대하여 세 조건 $p, q, r$가 $p: x^2+2x-k^2-2k>0$, $q: |x|<3$, $r: x\\le -8$이다. $q$는 $\\sim p$이기 위한 충분조건이고, $p$는 $r$이기 위한 필요조건이 되도록 하는 모든 자연수 $k$의 값의 합을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$12$",
    "solution": "$x^2+2x-k^2-2k=(x-k)(x+k+2)>0$이고 $k$는 자연수이므로 $p$의 진리집합은 $(-\\infty, -k-2)\\cup(k, \\infty)$, $\\sim p$의 진리집합은 $[-k-2, k]$이다. $q$는 $\\sim p$이기 위한 충분조건이므로 $(-3, 3)\\subset[-k-2, k]$에서 $-k-2\\le -3$이고 $k\\ge 3$, 즉 $k\\ge 3$이다. $p$는 $r$이기 위한 필요조건이므로 $(-\\infty, -8]\\subset(-\\infty, -k-2)\\cup(k, \\infty)$에서 $-8<-k-2$, 즉 $k<6$이다. 따라서 $3\\le k<6$인 자연수 $k$는 $3, 4, 5$이고 그 합은 $3+4+5=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요조건·충분조건 대수·집합·명제·식 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 논리적 판별 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식으로 주어진 조건 $p$와 두 구간 조건 사이의 필요·충분조건을 연립해 자연수 $k$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$p$의 여집합 $[-k-2, k]$에 $(-3,3)$이 포함되고 $(-\\infty, -8]$이 $p$에 포함되도록 연립해 자연수 $k\\in\\{3,4,5\\}$의 합 $12$를 구하는 방법",
    "decisiveStep": "$q\\Rightarrow\\sim p$와 $r\\Rightarrow p$를 수직선 포함관계 $(-3,3)\\subset[-k-2,k]$과 $(-\\infty,-8]\\subset(-\\infty,-k-2)\\cup(k,\\infty)$로 변환하는 단계",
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
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "진리집합",
            "quote": "$p$의 진리집합은",
            "evidenceType": "IMPLIED",
            "justification": "이차부등식을 인수분해해 p와 ~p의 진리집합을 구하고 두 포함관계를 연립하였다."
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
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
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
    "content": "[서술형 2] 좌표평면에서 중심이 원점 $O$이고 반지름이 $6$인 원의 원주와 중심이 $(3,0)$이고 반지름이 $3$인 원의 위쪽 반원호(양 끝점을 포함하고 지름은 제외)의 합집합을 $C_1$이라 하자. 도형 $C_1$을 원점에 대하여 대칭이동한 도형을 $C_2$라 하자. 도형 $C_1$ 위의 모든 점의 집합을 $A$, 도형 $C_2$ 위의 모든 점의 집합을 $B$, 직선 $y=a(x+3)$ 위의 모든 점의 집합을 $C$라 하자. $f(a)=n((A\\cup B)\\cap C)$일 때, 함수 $f(a)$를 구하는 과정을 서술하시오. (단, $a$는 실수이다.) [10점]",
    "choices": [],
    "answer": "$f(a)=\\begin{cases}3&(a\\le 0)\\\\ 5&\\left(0<a<\\dfrac{\\sqrt{3}}{3}\\right)\\\\ 4&\\left(a=\\dfrac{\\sqrt{3}}{3}\\right)\\\\ 3&\\left(a>\\dfrac{\\sqrt{3}}{3}\\right)\\end{cases}$",
    "solution": "직선 $C: y=a(x+3)$은 항상 점 $(-3, 0)$을 지난다. 큰 원 $x^2+y^2=36$은 점 $(-3, 0)$을 내부에 포함하므로 모든 실수 $a$에 대해 서로 다른 $2$점에서 만난다. 원점 대칭된 왼쪽 아래 반원 $(x+3)^2+y^2=9$ ($y\\le 0$)의 중심은 $(-3, 0)$이므로 $a\\ne 0$일 때 $1$점에서 만나고, $a=0$일 때 양 끝점 $(-6, 0), (0, 0)$ 중 $(-6, 0)$은 큰 원과 겹치므로 새 교점은 $(0, 0)$ 하나뿐이다. 따라서 큰 원과 아래 반원까지의 교점은 모든 $a$에서 $3$개이다. 오른쪽 위 반원 $(x-3)^2+y^2=9$ ($y\\ge 0$)의 중심 $(3, 0)$에서 직선 $ax-y+3a=0$까지의 거리는 $\\dfrac{|6a|}{\\sqrt{a^2+1}}$이다. 이 거리가 반지름 $3$과 같을 때는 $36a^2=9(a^2+1)$, 즉 $a=\\pm\\dfrac{\\sqrt{3}}{3}$이다. (i) $a<0$일 때 $0\\le x\\le 6$에서 $y=a(x+3)<0$이므로 위 반원과 만나지 않고, $a=0$일 때 양 끝점 $(0,0), (6,0)$은 이미 센 점이므로 교점의 개수는 $3$이다. (ii) $0<a<\\dfrac{\\sqrt{3}}{3}$일 때 위 반원과 서로 다른 $2$점에서 더 만나므로 교점의 개수는 $5$이다. (iii) $a=\\dfrac{\\sqrt{3}}{3}$일 때 위 반원에 접하여 $1$점이 추가되므로 교점의 개수는 $4$이다. (iv) $a>\\dfrac{\\sqrt{3}}{3}$일 때 위 반원과 만나지 않으므로 교점의 개수는 $3$이다. 따라서 $f(a)=\\begin{cases}3&(a\\le 0)\\\\ 5&\\left(0<a<\\dfrac{\\sqrt{3}}{3}\\right)\\\\ 4&\\left(a=\\dfrac{\\sqrt{3}}{3}\\right)\\\\ 3&\\left(a>\\dfrac{\\sqrt{3}}{3}\\right)\\end{cases}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "동심 반원 대칭 도형과 직선 교점 도식은 AUTHOR_GUIDE 도식 규격 외여서 발문에 큰 원과 위 반원의 중심·반지름·대칭 조건을 완결 명시해 독립 풀이 가능하게 구성함.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q21"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도형·그래프·대응 설명은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "kind": "DIAGRAM_OR_GRAPH_v1",
        "sourceQid": "Q21"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭으로 생성된 원·반원 합집합 도형과 정점을 지나는 직선의 교점 개수 함수 $f(a)$를 기울기 구간별로 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$A\\cup B$를 큰 원 $x^2+y^2=36$, 왼쪽 아래 반원, 오른쪽 위 반원 $(x-3)^2+y^2=9$로 분리해 직선 $y=a(x+3)$과의 중복 없는 교점 수 $f(a)$를 구하는 방법",
    "decisiveStep": "정점 $(-3,0)$을 지나는 직선이 큰 원·아래 반원과 항상 중복 없이 $3$개 교점을 만들고 위 반원과의 접선 기울기 $a=\\dfrac{\\sqrt{3}}{3}$에서 개수가 갈림을 판정하는 단계",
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
      "CC_POINT_TO_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "교점",
            "quote": "교점의 개수",
            "evidenceType": "IMPLIED",
            "justification": "합집합 도형을 큰 원과 두 반원으로 분해해 중복 교점을 제외하고 접선 기울기 경계로 구간을 나누었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-03, H22-C2-04)로 이동한 단원임."
  }
];
