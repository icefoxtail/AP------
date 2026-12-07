/* 2022학년도 강남여고 고1 2학기 중간고사 유사시험지 */
window.examTitle = "22_강남여고_2학기_중간_고1_유사";
window.examDisplayTitle = "22_강남여고_2학기_중간_고1_유사";
window.examMeta = {
  "stem": "22_강남여고_2학기_중간_고1_유사",
  "sourceArchiveFile": "original/high/h1/2mid/22_강남여고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "subject": "고1",
  "curriculum": "2015",
  "questionCount": 24,
  "totalScore": 100.0,
  "generatedAt": "2026-11-25"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 2.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": null,
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "거리 공식"
    ],
    "content": "세 점 $A(2, -1)$, $B(4, -3)$, $C(a, 1)$에 대하여 $\\overline{AC}=\\overline{BC}$를 만족시키는 상수 $a$의 값은? [2.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$\\overline{AC}^2=(a-2)^2+(1+1)^2=(a-2)^2+4$이고, $\\overline{BC}^2=(a-4)^2+(1+3)^2=(a-4)^2+16$이다. $\\overline{AC}^2=\\overline{BC}^2$이므로 전개하면 $-4a+8=-8a+32$, 즉 $4a=24$에서 $a=6$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점까지의 거리가 같다는 조건을 거리 제곱 등식으로 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\overline{AC}^2=\\overline{BC}^2$ 등식을 세워 $(a-2)^2+4=(a-4)^2+16$을 전개하고 $a=6$을 구하는 방법",
    "decisiveStep": "두 점 사이의 거리 제곱 등식으로 일차방정식 $4a=24$를 얻는 단계",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "방정식",
            "quote": "전개하면 $-4a+8=-8a+32$",
            "evidenceType": "IMPLIED",
            "justification": "거리 제곱 등식을 전개해 이차항을 소거하고 일차방정식을 풀어 a=6을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-01)로 이동한 단원임.",
    "problemTypeKey": "PT_COORD_EQUIDISTANT",
    "templateKey": "TPL_EQUIDISTANT_UNKNOWN"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 2.8,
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
    "content": "$x, y, z$가 실수일 때, 다음 중 참인 명제는? [2.8점]",
    "choices": [
      "$x^2+y^2=0$이면 $x=0$이고 $y=0$이다.",
      "$(x-1)(y-4)=0$이면 $x=1$이고 $y=4$이다.",
      "$x>0$이면 $x>2$이다.",
      "$xz=yz$이면 $x=y$이다.",
      "$xy>0$이면 $x>0$이고 $y>0$이다."
    ],
    "answer": "①",
    "solution": "① $x^2,y^2\\ge0$이므로 합이 $0$이면 $x=y=0$이다. (참) ② $x=1,y=0$이면 왼쪽 등식이 성립하지만 $y=4$가 아니다. (거짓) ③ $x=1$, ④ $z=0, x=1, y=2$, ⑤ $x=-1, y=-2$가 각각 반례이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "실수 조건이 주어진 명제들의 참·거짓을 반례와 제곱 성질로 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "네 거짓 명제에 구체적 반례를 제시하고 실수 제곱의 합 조건 '$x^2+y^2=0$이면 $x=0$이고 $y=0$이다.'가 참임을 판별하는 방법",
    "decisiveStep": "실수의 제곱이 $0$ 이상이라는 성질로 $x^2+y^2=0\\implies x=y=0$이 참임을 확인하는 단계",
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
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "반례",
            "quote": "반례이다.",
            "evidenceType": "IMPLIED",
            "justification": "거짓인 네 명제에 반례를 들고 실수 제곱 합이 0인 명제만 참임을 판별하였다."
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
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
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
    "content": "정의역이 집합 $X=\\{-1, 0, a\\}$인 두 함수 $f(x)=x^2+3x$, $g(x)=x^3+x$에 대하여 $f=g$일 때, 상수 $a$의 값은? (단, $n(X)=3$) [3점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$f(-1)=-2=g(-1)$, $f(0)=0=g(0)$이고 $f(a)=g(a)$에서 $a^2+3a=a^3+a$이다. 정리하면 $a^3-a^2-2a=a(a-2)(a+1)=0$이므로 $a=0, 2, -1$이다. $n(X)=3$이므로 $a\\ne -1, a\\ne 0$이어야 하여 $a=2$이고 정답은 ③이다.",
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
    "difficultyReason": "두 함수가 같을 조건과 집합의 원소 중복 금지 조건 $n(X)=3$을 결합한 문항이다.",
    "level": "하",
    "primaryMethod": "$f(a)=g(a)$에서 $a^3-a^2-2a=a(a-2)(a+1)=0$을 풀고 $n(X)=3$ 조건으로 $-1, 0$을 제외해 $a=2$를 구하는 방법",
    "decisiveStep": "삼차방정식의 세 근 $0, 2, -1$ 중 집합 $X=\\{-1, 0, a\\}$의 원소 수가 $3$이 되는 $a=2$를 고르는 단계",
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
      "COND_DISTINCT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "인수분해",
            "quote": "$a^3-a^2-2a=a(a-2)(a+1)=0$",
            "evidenceType": "IMPLIED",
            "justification": "f(a)=g(a) 방정식을 인수분해해 세 근을 구하고 n(X)=3 조건으로 a=2를 확정하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_FUNCTION_EQUALITY",
    "templateKey": "TPL_EQUAL_FUNCTION_FINITE_DOMAIN"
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
    "content": "함수 $f(x)=ax+b$가 $f(1)=1$, $f^{-1}(7)=4$를 만족시킬 때, $f(2)$의 값은? [3.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$f^{-1}(7)=4$는 $f(4)=7$과 같으므로 $a+b=1$, $4a+b=7$이다. 두 식을 빼면 $3a=6$에서 $a=2$이고 $b=-1$이다. 따라서 $f(x)=2x-1$이므로 $f(2)=2\\cdot 2-1=3$이고 정답은 ③이다.",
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
    "difficultyReason": "일차함수의 함숫값과 역함숫값 조건을 연립해 다른 함숫값을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$f^{-1}(7)=4$를 $f(4)=7$로 바꾸어 $f(1)=1$과 연립해 $a=2, b=-1$을 구한 뒤 $f(2)=3$을 구하는 방법",
    "decisiveStep": "역함숫값 조건을 $f(4)=7$로 고쳐 일차식 계수 $a, b$를 연립하는 단계",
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
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "연립방정식",
            "quote": "두 식을 빼면 $3a=6$",
            "evidenceType": "IMPLIED",
            "justification": "역함숫값 조건을 f(4)=7로 바꾼 뒤 두 일차방정식을 연립해 a, b를 구하였다."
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
    "templateKey": "TPL_INVERSE_AFFINE_INPUT"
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": null,
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "선분의 내분·외분",
      "외분점"
    ],
    "content": "두 점 $A(-2, 1)$, $B(1, 4)$에 대하여 선분 $AB$를 $k:4$로 외분하는 점이 직선 $x+y+7=0$ 위에 있을 때, 양수 $k$의 값은? [3.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "선분 $AB$를 $k:4$로 외분하는 점의 좌표는 $\\left(\\dfrac{k-4(-2)}{k-4}, \\dfrac{4k-4(1)}{k-4}\\right)=\\left(\\dfrac{k+8}{k-4}, \\dfrac{4k-4}{k-4}\\right)$ ($k\\ne 4$)이다. 이 점이 직선 $x+y+7=0$ 위에 있으므로 $\\dfrac{k+8+4k-4}{k-4}+7=0$이다. $5k+4+7(k-4)=0 \\implies 12k=24 \\implies k=2$ (양수이며 $k\\ne 4$)이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분의 내분·외분 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분의 외분점 공식과 직선 위의 점 조건을 결합해 외분비 $k$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "선분 $AB$를 $k:4$로 외분하는 점 $\\left(\\dfrac{k+8}{k-4}, \\dfrac{4k-4}{k-4}\\right)$를 직선 $x+y+7=0$에 대입해 $k=2$를 구하는 방법",
    "decisiveStep": "외분점 좌표를 $k$에 대한 분수식으로 세워 직선 방정식에 대입하는 단계",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "외분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_EXTERNAL",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "외분",
            "quote": "외분하는 점의 좌표는",
            "evidenceType": "IMPLIED",
            "justification": "외분점 공식으로 점 좌표를 k로 표현한 뒤 직선 방정식에 대입해 k를 풀었다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-01)로 이동한 단원임."
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": null,
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "도형의 방정식",
      "평면좌표",
      "두 점 사이의 거리",
      "도형의 변 길이"
    ],
    "content": "네 점 $A(a, 1)$, $B(b, -1)$, $C(7, 3)$, $D(3, 5)$를 꼭짓점으로 하는 사각형 $ABCD$가 마름모가 될 때, $a+b$의 값으로 가능한 모든 수의 합은? (단, $a>0$) [3.6점]",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "④",
    "solution": "마름모는 평행사변형이므로 두 대각선 $AC, BD$의 중점이 일치한다. $\\dfrac{a+7}{2}=\\dfrac{b+3}{2}$에서 $b=a+4$이다. 또한 이웃한 두 변의 길이가 같으므로 $\\overline{AB}^2=\\overline{BC}^2$에서 $(b-a)^2+(-1-1)^2=(7-b)^2+(3+1)^2$이다. $4^2+4=(3-a)^2+16 \\implies (a-3)^2=4$이므로 $a=1$ 또는 $a=5$이다. 따라서 $(a, b)=(1, 5)$ 또는 $(5, 9)$이며 $a+b$는 $6$ 또는 $14$이므로 합은 $6+14=20$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행사변형의 대각선 이등분 성질과 마름모의 이웃 변 길이 일치 조건을 연립하는 문항이다.",
    "level": "중",
    "primaryMethod": "마름모의 두 대각선 중점 일치로 $b=a+4$를 얻고 이웃한 두 변의 길이 $\\overline{AB}=\\overline{BC}$로 $(3-a)^2+16=20$을 풀어 가능한 $a+b$의 합 $20$을 구하는 방법",
    "decisiveStep": "대각선 중점 일치 $b=a+4$와 변 길이 등식 $(3-a)^2=4$를 연립해 두 해 $(1,5), (5,9)$를 모두 구하는 단계",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "도형의 변 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "평행사변형",
            "quote": "마름모는 평행사변형이므로",
            "evidenceType": "IMPLIED",
            "justification": "대각선 중점 일치로 b=a+4를 구하고 이웃 변 길이 제곱 등식으로 a=1, 5를 모두 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-01)로 이동한 단원임.",
    "problemTypeKey": "PT_COORD_FIGURE_PROPERTIES",
    "templateKey": "TPL_FIGURE_RHOMBUS"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "집합의 뜻과 포함 관계 > 집합과 원소",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합과 원소",
      "원소나열법·조건제시법"
    ],
    "content": "다음 보기 중 옳은 것을 모두 고른 것은? [3.6점]\n\n\nㄱ. $4\\in\\{2, 4, 6\\}$ ㄴ. $0\\in\\varnothing$ ㄷ. $12\\notin\\{x\\mid x\\text{는 } 12\\text{ 미만인 자연수}\\}$ ㄹ. $n(\\{a, b\\})=2$ (단, $a\\ne b$)",
    "choices": [
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. $4$는 집합의 원소이므로 참이다. ㄴ. 공집합에는 원소가 없으므로 $0\\in\\varnothing$은 거짓이다. ㄷ. $12$는 $12$ 미만이 아니므로 참이다. ㄹ. 서로 다른 두 원소 $a, b$를 가지므로 원소의 개수는 $2$이다(참). 따라서 옳은 것은 ㄱ, ㄷ, ㄹ이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합과 원소 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원소 기호와 집합의 원소 개수 표현의 참·거짓을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "원소 기호 $\\in, \\notin$, 공집합의 성질 $0\\notin\\varnothing$, 유한집합 원소 수 $n(\\{a,b\\})=2$를 확인해 옳은 보기 ㄱ, ㄷ, ㄹ을 고르는 방법",
    "decisiveStep": "공집합에는 어떠한 원소도 속하지 않으므로 ㄴ이 거짓임을 판별하는 단계",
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
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "원소",
            "quote": "서로 다른 두 원소",
            "evidenceType": "IMPLIED",
            "justification": "원소 포함 여부, 공집합 정의, 조건제시법 경계, 서로 다른 원소 개수를 차례로 확인하였다."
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
    "templateKey": "TPL_ELEMENT_MEMBERSHIP_BASIC"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "content": "$a>0$, $b>0$이고 $3a+4b=96$일 때, $ab$의 최댓값을 $M$, 그때의 $a, b$의 값을 각각 $m, n$이라 하자. $M+m+n$의 값은? [3.7점]",
    "choices": [
      "$216$",
      "$218$",
      "$220$",
      "$222$",
      "$224$"
    ],
    "answer": "③",
    "solution": "$3a>0$, $4b>0$인 두 양수에 대하여 산술·기하평균의 관계에 의하여 $96=3a+4b\\ge 2\\sqrt{3a\\cdot 4b}=2\\sqrt{12ab}$이므로 $\\sqrt{12ab}\\le 48 \\implies 12ab\\le 2304 \\implies ab\\le 192$이다. 등호는 $3a=4b=48$일 때 성립하므로 $m=16$, $n=12$, $M=192$이다. 따라서 $M+m+n=192+16+12=220$이고 정답은 ③이다.",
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
    "difficultyReason": "일차합이 일정한 두 양수의 곱의 최댓값과 그때의 미지수 값을 산술·기하평균으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "양수 조건 $3a+4b=96$에 산술·기하평균을 적용해 $ab\\le 192$와 등호 조건 $3a=4b=48$ ($a=16, b=12$)을 구해 $220$을 계산하는 방법",
    "decisiveStep": "산술·기하평균 부등식 $96\\ge 2\\sqrt{12ab}$의 등호 성립 조건 $3a=4b=48$을 구하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "산술기하평균",
            "quote": "산술·기하평균의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "3a+4b=96에 산술·기하평균 부등식을 적용해 곱의 최댓값 192와 등호 조건을 구하였다."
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
    "templateKey": "TPL_AMGM_PRODUCT_EXTREMUM"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": null,
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "x축·y축·원점 대칭"
    ],
    "content": "제$1$사분면 위의 점 $A(a, a+6)$을 직선 $y=x$에 대하여 대칭이동시킨 점을 $B$, 점 $B$를 원점에 대하여 대칭이동시킨 점을 $C$라 하자. 삼각형 $ABC$의 넓이가 $84$일 때, $a$의 값은? [3.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$y=x$ 대칭에 의해 $B(a+6, a)$이고 원점 대칭에 의해 $C(-a-6, -a)$이다. $\\overline{BC}=2\\sqrt{(a+6)^2+a^2}$이고, 직선 $BC$의 방정식은 $ax-(a+6)y=0$이다. 점 $A(a, a+6)$에서 직선 $BC$까지의 거리는 $\\dfrac{|a^2-(a+6)^2|}{\\sqrt{a^2+(a+6)^2}}=\\dfrac{12(a+3)}{\\sqrt{a^2+(a+6)^2}}$ ($a>0$)이다. 따라서 $\\triangle ABC$의 넓이는 $\\dfrac{1}{2}\\times 2\\sqrt{a^2+(a+6)^2}\\times\\dfrac{12(a+3)}{\\sqrt{a^2+(a+6)^2}}=12(a+3)=84$이므로 $a=4$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=x$ 대칭과 원점 대칭으로 만든 삼각형의 넓이 조건에서 좌표를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$A(a,a+6)$의 대칭점 $B(a+6,a), C(-a-6,-a)$에 대해 직선 $BC$의 길이와 점 $A$까지의 거리로 $\\triangle ABC$ 넓이 $12(a+3)=84$를 풀어 $a=4$를 구하는 방법",
    "decisiveStep": "선분 $BC$ 길이 $2\\sqrt{(a+6)^2+a^2}$와 높이 $\\dfrac{12(a+3)}{\\sqrt{(a+6)^2+a^2}}$을 곱해 근호를 소거하는 단계",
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
      "CC_POINT_TO_LINE_DISTANCE",
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "점",
            "quote": "점 $A(a, a+6)$에서 직선 $BC$까지의 거리",
            "evidenceType": "IMPLIED",
            "justification": "y=x와 원점 대칭으로 B, C 좌표를 구하고 밑변 BC와 점-직선 거리 높이로 넓이를 계산하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-01, H22-C2-04)로 이동한 단원임.",
    "problemTypeKey": "PT_MOVE_COMPOSITE",
    "templateKey": "TT_COMPOSITE_POINT"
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
    "content": "전체집합 $U=\\{x\\mid x\\text{는 } 10\\text{ 이하의 자연수}\\}$의 두 부분집합 $A=\\{2, 4\\}$, $B=\\{2, 5, 7, 9\\}$에 대하여 $A\\cup X=X$, $(B-A)\\cap X=\\{5, 9\\}$를 만족시키는 $U$의 부분집합 $X$의 개수는? [4점]",
    "choices": [
      "$16$",
      "$24$",
      "$32$",
      "$48$",
      "$64$"
    ],
    "answer": "③",
    "solution": "$A\\cup X=X$이므로 $A\\subset X$, 즉 $2, 4\\in X$이다. $B-A=\\{5, 7, 9\\}$이고 $(B-A)\\cap X=\\{5, 9\\}$이므로 $5, 9\\in X$, $7\\notin X$이다. 남은 원소 $1, 3, 6, 8, 10$의 $5$개는 자유롭게 선택할 수 있으므로 가능한 $X$의 개수는 $2^5=32$이고 정답은 ③이다.",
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
    "difficultyReason": "합집합과 차집합·교집합 조건으로 부분집합의 필수·제외 원소를 정해 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$A\\cup X=X$ ($2,4\\in X$)와 $(B-A)\\cap X=\\{5,9\\}$ ($5,9\\in X, 7\\notin X$)로 필수·제외 원소를 정해 나머지 $5$개 원소의 부분집합 수 $2^5=32$를 구하는 방법",
    "decisiveStep": "$B-A=\\{5,7,9\\}$에서 $5,9$는 포함하고 $7$은 제외해야 함을 구분하는 단계",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "차집합",
            "quote": "$B-A=\\{5, 7, 9\\}$",
            "evidenceType": "IMPLIED",
            "justification": "포함관계와 차집합 조건으로 필수 원소 4개와 제외 원소 1개를 정한 뒤 2^5을 계산하였다."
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
    "templateKey": "TPL_SUBSET_COUNT_REQUIRED_FORBIDDEN"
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
    "content": "전체집합 $U$에 대하여 세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 하자. 세 명제 $p\\to\\sim q$, $\\sim q\\to r$, $q\\to\\sim r$가 모두 참일 때, 〈보기〉 중 항상 옳은 것을 모두 고른 것은? [4.1점]\n\n\nㄱ. $P\\cap Q=\\varnothing$ ㄴ. $P\\cap R=R$ ㄷ. $Q\\cup R=U$",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$p\\to\\sim q$에서 $P\\subset Q^C$이므로 $P\\cap Q=\\varnothing$이다(ㄱ 참). $\\sim q\\to r$에서 $Q^C\\subset R$이고, $q\\to\\sim r$에서 $Q\\subset R^C \\iff R\\subset Q^C$이므로 $R=Q^C$이다. 따라서 $Q\\cup R=Q\\cup Q^C=U$이다(ㄷ 참). 한편 $P\\subset R$이므로 $P\\cap R=P$이며 항상 $R$과 같지는 않다(ㄴ 거짓). 따라서 옳은 것은 ㄱ, ㄷ이고 정답은 ④이다.",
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
    "difficultyReason": "세 조건 명제의 참 조건을 진리집합 포함관계로 바꾸어 집합 상등과 항등식을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "세 명제에서 $P\\subset Q^C$, $Q^C\\subset R$, $Q\\subset R^C$ ($R\\subset Q^C$)를 이끌어 $R=Q^C$임을 도출하고 $P\\cap Q=\\varnothing$, $Q\\cup R=U$를 판별하는 방법",
    "decisiveStep": "$Q^C\\subset R$과 $R\\subset Q^C$를 합쳐 $R=Q^C$를 얻고 $P\\cap R=P\\ne R$임을 확인하는 단계",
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
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "포함관계",
            "quote": "$P\\subset Q^C$",
            "evidenceType": "IMPLIED",
            "justification": "세 명제를 포함관계로 바꾸어 R=Q^C를 도출하고 각 보기의 집합 연산 성립 여부를 판별하였다."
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
    "templateKey": "TPL_TRUTHSET_CHAINED_INCLUSION"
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
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "합성함수 계산"
    ],
    "content": "$X=\\{1, 2, 3, 4\\}$에 대하여 $X$에서 $X$로의 두 함수 $f, g$가 일대일대응이고, $f(1)=3$, $g(1)=2$, $g(2)=4$, $(g\\circ f)(4)=1$, $(g\\circ f)(2)=4$일 때, $f(2)+g(3)$의 값은? [4.3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$g(f(2))=4=g(2)$이고 $g$가 일대일대응이므로 $f(2)=2$이다. $f(1)=3, f(2)=2$이므로 $f(4)$는 남은 $1, 4$ 중 하나이다. 그런데 $g(f(4))=1$이고 $g(1)=2\\ne 1$이므로 $f(4)\\ne 1$, 즉 $f(4)=4$이고 $g(4)=1$이다. 따라서 $g$의 남은 함숫값 $g(3)=3$이므로 $f(2)+g(3)=2+3=5$이고 정답은 ③이다.",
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
    "difficultyReason": "두 일대일대응 함수의 합성 조건에서 단사성을 이용해 함숫값을 차례로 확정하는 문항이다.",
    "level": "중",
    "primaryMethod": "일대일대응 조건으로 $g(f(2))=4=g(2)$에서 $f(2)=2$를 확정하고 $g(f(4))=1$, $g(1)=2$를 이용해 $f(4)=4, g(4)=1$ 및 $f(2)+g(3)=5$를 구하는 방법",
    "decisiveStep": "일대일성으로 $f(2)=2$를 구하고 $g(1)=2\\ne 1$을 이용해 $f(4)=4$를 확정하는 단계",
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
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "함숫값",
            "quote": "남은 함숫값",
            "evidenceType": "IMPLIED",
            "justification": "일대일대응의 단사성으로 f(2)=2를 먼저 구하고 g(1)=2를 이용해 f(4)=4와 g(3)=3을 확정하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_FINITE_BIJECTION",
    "templateKey": "TPL_FINITE_BIJECTION_COMPOSITION_DEDUCTION"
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
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": null,
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "도형의 넓이·최소거리"
    ],
    "content": "점 $A(5, 4)$와 직선 $mx-y+3m+2=0$ 사이의 거리의 최댓값을 $M$, 그때의 $m$의 값을 $m_0$이라 할 때, $m_0 M$의 값은? [4.4점]",
    "choices": [
      "$16\\sqrt{17}$",
      "$8\\sqrt{17}$",
      "$4\\sqrt{17}$",
      "$-4\\sqrt{17}$",
      "$-8\\sqrt{17}$"
    ],
    "answer": "⑤",
    "solution": "직선 $m(x+3)-(y-2)=0$은 $m$의 값에 관계없이 정점 $P(-3, 2)$를 지난다. 점 $A(5, 4)$와 이 직선 사이의 거리는 직선이 $\\overline{AP}$에 수직일 때 최대이며, 최댓값은 $M=\\overline{AP}=\\sqrt{(5-(-3))^2+(4-2)^2}=\\sqrt{68}=2\\sqrt{17}$이다. $\\overline{AP}$의 기울기는 $\\dfrac{4-2}{5-(-3)}=\\dfrac{1}{4}$이므로 수직인 직선의 기울기 $m_0=-4$이다. 따라서 $m_0 M=(-4)(2\\sqrt{17})=-8\\sqrt{17}$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점과 직선 사이의 거리 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 직선이 지나는 정점과 고정점 사이의 거리 최댓값 및 그때의 기울기를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "직선 $mx-y+3m+2=0$이 정점 $P(-3,2)$를 지남을 파악하고 $\\overline{AP}$에 수직일 때 거리 최댓값 $M=2\\sqrt{17}$과 기울기 $m=-4$를 구해 $mM=-8\\sqrt{17}$을 구하는 방법",
    "decisiveStep": "직선이 항상 지나는 정점 $P(-3,2)$를 찾고 직선이 $\\overline{AP}$와 수직일 때 최대임을 적용하는 단계",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "도형의 넓이·최소거리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_DISTANCE_AREA_APPLICATION",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [
      "CC_TWO_POINT_DISTANCE",
      "CC_LINE_PERPENDICULAR"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "기울기",
            "quote": "$\\overline{AP}$의 기울기는",
            "evidenceType": "IMPLIED",
            "justification": "직선이 지나는 정점 P(-3,2)를 구한 뒤 AP와 수직일 때 거리가 최대임을 이용해 m0와 M을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-02)로 이동한 단원임.",
    "problemTypeKey": "PT_LINE_DISTANCE_EXTREMUM",
    "templateKey": "TPL_DISTANCE_EXTREMUM_SINGLE_POINT"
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
    "content": "실수 전체의 집합 $\\mathbb{R}$의 세 부분집합 $A=\\{x\\mid x^2-7x+10>0\\}$, $B=\\{x\\mid x^2+ax+b\\le 0\\}$, $C=\\{x\\mid x^2+2x+5>0\\}$에 대하여 $A\\cup B=C$, $A\\cap B=\\{x\\mid -2\\le x<2\\}$일 때, $ab$의 값은? [4.4점]",
    "choices": [
      "$15$",
      "$20$",
      "$25$",
      "$30$",
      "$35$"
    ],
    "answer": "④",
    "solution": "$A=\\{x\\mid x<2\\text\\{ 또는 \\} x>5\\}$이고 $x^2+2x+5=(x+1)^2+4>0$이므로 $C=\\mathbb{R}$이다. $A\\cup B=\\mathbb{R}$이려면 $B$가 $[2, 5]$를 포함해야 하고 $A\\cap B=[-2, 2)$이므로 $B=[-2, 5]$이다. 따라서 $x^2+ax+b=(x+2)(x-5)=x^2-3x-10$이므로 $a=-3, b=-10$이고 $ab=30$이며 정답은 ④이다.",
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
    "difficultyReason": "이차부등식으로 주어진 세 집합의 합집합·교집합 조건으로부터 이차부등식 계수를 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$A=\\{x\\mid x<2\\text{ 또는 } x>5\\}$와 $C=\\mathbb{R}$에 대해 $A\\cup B=\\mathbb{R}$, $A\\cap B=[-2, 2)$가 되도록 $B=[-2, 5]$를 결정해 $ab=30$을 구하는 방법",
    "decisiveStep": "$C=\\mathbb{R}$임을 판별하고 수직선 위 합·교집합 조건으로 $B=[-2, 5]$의 두 경계 근을 구하는 단계",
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
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "이차부등식",
            "quote": "$x^2+ax+b=(x+2)(x-5)=x^2-3x-10$",
            "evidenceType": "IMPLIED",
            "justification": "C=R임을 확인하고 A와 B의 합·교집합 조건으로 B=[-2,5]의 계수 a, b를 역산하였다."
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
    "templateKey": "TPL_RECONSTRUCT_FROM_REGIONS"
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
    "content": "민지는 친구와 함께 다음 규칙으로 게임을 하였다. 각 카드의 한쪽에는 정수, 다른 쪽에는 한글 자음 또는 모음 하나가 적혀 있다.\n\n\n* 「카드의 한쪽 면에 홀수가 적혀 있으면 반대쪽 면에는 모음이 적혀 있다.」를 만족하는 카드를 확인한다.\n* 아래 4장의 카드 중 2장의 카드를 골라 반대쪽 면을 확인한다. [ ㄱ, ㅏ, 4, 5 ]\n\n\n민지가 규칙에 맞는지 확인하기 위해 반대쪽 면을 반드시 확인해야 하는 두 카드를 고른 것은? [4.5점]",
    "choices": [
      "ㄱ, ㅏ",
      "ㄱ, 4",
      "4, 5",
      "ㅏ, 5",
      "ㄱ, 5"
    ],
    "answer": "⑤",
    "solution": "명제 '$p$이면 $q$이다'가 거짓이 되는 경우는 가정이 참이고 결론이 거짓일 때뿐이다. 카드 5는 홀수이므로 반대쪽 면이 모음인지 확인해야 하고, 카드 ㄱ은 모음이 아니므로 반대쪽 면이 홀수라면 규칙을 어기게 되어 확인해야 한다. 카드 ㅏ(모음)와 4(짝수)는 반대쪽 면과 무관하게 규칙을 어기지 않는다. 따라서 확인할 카드는 ㄱ과 5이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 규칙 문장을 조건 명제와 그 대우로 해석해 반례 확인 대상 카드를 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "명제 '한쪽 면이 홀수이면 반대쪽 면은 모음이다.'가 거짓이 되는 경우($p$ 참·$q$ 거짓)를 막기 위해 홀수 카드 $5$와 자음 카드 ㄱ을 확인하는 방법",
    "decisiveStep": "가정이 참인 카드($5$)와 결론이 거짓인 카드(자음 ㄱ)만 뒤집어 확인하면 됨을 판별하는 단계",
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
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "반례",
            "quote": "규칙을 어기게 되어",
            "evidenceType": "IMPLIED",
            "justification": "조건 명제의 거짓 조건(가정 참, 결론 거짓)에 해당하는 카드 5와 ㄱ을 판별하였다."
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
    "templateKey": "TPL_IMPLICATION_FALSIFICATION"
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
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-TANGENT",
    "conceptClusterKey": null,
    "category": "원의 방정식 > 원의 접선",
    "tags": [
      "도형의 방정식",
      "원의 방정식",
      "원의 접선",
      "기울기가 주어진 접선"
    ],
    "content": "원 $x^2+y^2=5$ 위의 점 $(x, y)$에 대하여 $\\dfrac{y}{x+5}$의 값이 최대일 때 원 위의 점을 $P$라 하자. 직선 $OP$의 기울기는? (단, $O$는 원점) [4.6점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{y}{x+5}=t$라 하면 직선 $y=t(x+5)$ ($tx-y+5t=0$)가 원 $x^2+y^2=5$와 만날 때 $t$의 최댓값을 구하는 문제이다. 원점과 직선 사이의 거리가 반지름 $\\sqrt{5}$와 같을 때 접하므로 $\\dfrac{|5t|}{\\sqrt{t^2+1}}=\\sqrt{5} \\implies 25t^2=5t^2+5 \\implies t^2=\\dfrac{1}{4}$이다. 최댓값은 $t=\\dfrac{1}{2}$이며, 접선 $y=\\dfrac{1}{2}(x+5)$와 원의 접점은 $x^2+\\dfrac{1}{4}(x+5)^2=5 \\implies (x+1)^2=0$에서 $P(-1, 2)$이다. 따라서 직선 $OP$의 기울기는 $\\dfrac{2}{-1}=-2$이고 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 접선 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수식 $\\dfrac{y}{x+5}$의 기하적 의미를 두 점을 잇는 직선의 기울기로 해석해 원의 접선으로 최댓값을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$\\dfrac{y}{x+5}$를 점 $(-5, 0)$과 원 $x^2+y^2=5$ 위의 점 $(x,y)$를 잇는 직선의 기울기 $t$로 해석해 접선 조건으로 접점 $P(-1, 2)$를 구하는 방법",
    "decisiveStep": "원점과 접선 $y=t(x+5)$ 사이 거리가 반지름 $\\sqrt{5}$와 같을 때 기울기 최댓값 $t=\\dfrac{1}{2}$을 구하는 단계",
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
      "CC_POINT_TO_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "접선",
            "quote": "접선 $y=\\dfrac{1}{2}(x+5)$",
            "evidenceType": "IMPLIED",
            "justification": "y/(x+5)를 (-5,0)을 지나는 직선 기울기로 해석해 접선 조건에서 접점 P(-1,2)를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-03)로 이동한 단원임.",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_FROM_EXTERNAL_POINT",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_강남여고_2학기_중간_고1_유사/q16-solution.plan.json",
    "solutionImage": "assets/images/22_강남여고_2학기_중간_고1_유사/q16-solution.svg"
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
    "content": "집합 $X=\\{a, b, c, d, e, f\\}$에 대하여 함수 $f: X\\to X$가 일대일대응이고 $f(a)=f^{-1}(a)$를 만족시킬 때, 함수 $f$의 개수는? [4.7점]",
    "choices": [
      "$240$",
      "$264$",
      "$288$",
      "$312$",
      "$360$"
    ],
    "answer": "①",
    "solution": "$f(a)=f^{-1}(a)$의 양변에 $f$를 적용하면 $f(f(a))=a$이므로 두 경우로 나눌 수 있다. (i) $f(a)=a$인 경우: 나머지 $5$개 원소의 대응은 $5!=120$가지이다. (ii) $f(a)\\ne a$인 경우: $f(a)$로 갈 원소를 $b, c, d, e, f$ 중 $5$가지로 정하면 그 원소는 반드시 $a$로 가야 하므로 나머지 $4$개 원소의 대응은 $4!=24$가지이다. 따라서 $5\\times 24=120$가지이다. 그러므로 전체 함수의 개수는 $120+120=240$이고 정답은 ①이다.",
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
    "difficultyReason": "일대일대응 조건과 $f(a)=f^{-1}(a)$ 조건을 만족하는 함수의 개수를 경우 분류로 세는 문항이다.",
    "level": "상",
    "primaryMethod": "$f(a)=f^{-1}(a)$를 $f(f(a))=a$로 해석해 $f(a)=a$인 경우($5!=120$)와 $f(a)=b\\ne a, f(b)=a$인 경우($5\\times 4!=120$)를 합산해 $240$개를 구하는 방법",
    "decisiveStep": "원소 $6$개 집합에서 $a$가 고정점인 경우와 다른 한 원소와 $2$-순환을 이루는 경우로 나누어 세는 단계",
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
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "경우분류",
            "quote": "두 경우로 나눌 수 있다.",
            "evidenceType": "IMPLIED",
            "justification": "f(f(a))=a 조건을 f(a)=a와 f(a)≠a의 두 경우로 분류해 순열 개수를 합산하였다."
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
    "templateKey": "TPL_CONSTRAINED_FUNCTION_COUNT"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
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
    "content": "네 조건 $p, q, r, s$에 대하여 명제 $q\\to\\sim p$, $s\\to\\sim r$와 (가)가 모두 참일 때, 이들로부터 $p\\to\\sim r$가 참임을 보일 수 있다. (가)에 알맞은 것은? [5점]",
    "choices": [
      "$q\\to\\sim r$",
      "$r\\to p$",
      "$\\sim s\\to p$",
      "$s\\to\\sim p$",
      "$\\sim s\\to q$"
    ],
    "answer": "⑤",
    "solution": "$q\\to\\sim p$의 대우는 $p\\to\\sim q$이다. (가)가 $\\sim s\\to q$이면 그 대우 $\\sim q\\to s$도 참이므로 $p\\to\\sim q$, $\\sim q\\to s$, $s\\to\\sim r$를 차례로 연결하여 $p\\to\\sim r$가 참임을 보일 수 있다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "세 조건 명제의 대우와 삼단논법을 결합해 결론 $p\\to\\sim r$를 유도할 보조 조건을 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "명제 $q\\to\\sim p$의 대우 $p\\to\\sim q$와 $s\\to\\sim r$ 사이에 연결고리 $\\sim q\\to s$ (또는 대우 $\\sim s\\to q$)를 찾아 삼단논법을 완성하는 방법",
    "decisiveStep": "$p\\to\\sim q$와 $s\\to\\sim r$를 이어주는 명제 $\\sim q\\to s$의 대우 $\\sim s\\to q$를 고르는 단계",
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
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "삼단논법",
            "quote": "차례로 연결하여",
            "evidenceType": "IMPLIED",
            "justification": "q→~p의 대우 p→~q와 s→~r를 잇는 대우 명제 ~q→s를 삼단논법으로 연결하였다."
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.1,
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
    "content": "이차함수 $f(x)=\\dfrac{1}{3}x(x-4)$에 대하여 부등식 $f(f(x))\\le 0$을 만족시키는 정수 $x$의 값의 합은? [5.1점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$t=f(x)$로 놓으면 $f(t)=\\dfrac{1}{3}t(t-4)\\le 0$이므로 $0\\le t\\le 4$, 즉 $0\\le f(x)\\le 4$이다. (i) $f(x)=\\dfrac{1}{3}x(x-4)\\ge 0 \\implies x\\le 0$ 또는 $x\\ge 4$ (ii) $\\dfrac{1}{3}x(x-4)\\le 4 \\implies x^2-4x-12=(x-6)(x+2)\\le 0 \\implies -2\\le x\\le 6$ (i), (ii)의 공통 범위는 $[-2, 0]\\cup[4, 6]$이다. 따라서 정수 $x$는 $-2, -1, 0, 4, 5, 6$이고 그 합은 $-2-1+0+4+5+6=12$이며 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "이차함수 그래프 도식은 AUTHOR_GUIDE 도식 규격 외여서 발문에 f(x)=1/3 x(x-4) 식을 완결 명시해 독립 풀이 가능하게 구성함.",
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
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 자기합성 부등식 $f(f(x))\\le 0$을 두 단계 이차부등식으로 분해해 정수 해의 합을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$f(f(x))\\le 0$을 $0\\le f(x)\\le 4$로 바꾸어 $f(x)=\\dfrac{1}{3}x(x-4)\\ge 0$ ($x\\le 0$ 또는 $x\\ge 4$)과 $f(x)\\le 4$ ($-2\\le x\\le 6$)의 공통 정수 합 $12$를 구하는 방법",
    "decisiveStep": "바깥 부등식 $f(t)\\le 0$의 해 $0\\le t\\le 4$를 구한 뒤 속함수 부등식 $0\\le f(x)\\le 4$를 연립하는 단계",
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
      "CC_QUADRATIC_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "합성함수",
            "quote": "$t=f(x)$로 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "t=f(x)로 치환해 0<=f(x)<=4 조건을 얻고 두 이차부등식의 공통 정수 해를 합하였다."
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
    "templateKey": "TPL_COMPOSITION_INEQUALITY"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.2,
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
    "content": "양수 $a$에 대하여 이차함수 $f(x)=x^2-2ax$의 그래프와 직선 $g(x)=\\dfrac{2}{a}x$가 두 점 $O, A$에서 만난다. 이 이차함수의 꼭짓점을 $B$, 선분 $AB$의 중점을 $C$라 하고 $C$에서 $y$축에 내린 수선의 발을 $H$라 할 때, $\\overline{CH}$의 길이의 최솟값은? (단, $O$는 원점) [5.2점]",
    "choices": [
      "$2$",
      "$\\sqrt{5}$",
      "$\\sqrt{6}$",
      "$\\sqrt{7}$",
      "$2\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "$x^2-2ax=\\dfrac{2}{a}x$에서 $x\\left(x-2a-\\dfrac{2}{a}\\right)=0$이므로 점 $A$의 $x$좌표는 $2a+\\dfrac{2}{a}$이다. 꼭짓점 $B$의 $x$좌표는 $a$이므로 중점 $C$의 $x$좌표는 $\\dfrac{1}{2}\\left(a+2a+\\dfrac{2}{a}\\right)=\\dfrac{3a}{2}+\\dfrac{1}{a}>0$이다. 따라서 $\\overline{CH}=\\dfrac{3a}{2}+\\dfrac{1}{a}$이고, 산술·기하평균의 관계에 의하여 $\\overline{CH}\\ge 2\\sqrt{\\dfrac{3a}{2}\\cdot\\dfrac{1}{a}}=2\\sqrt{\\dfrac{3}{2}}=\\sqrt{6}$이다. 그러므로 최솟값은 $\\sqrt{6}$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "포물선과 직선 교점·중점 도식은 AUTHOR_GUIDE 도식 규격 외여서 발문에 f(x), g(x) 식과 점 O, A, B, C, H 관계를 완결 명시해 독립 풀이 가능하게 구성함.",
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
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 교점·꼭짓점의 중점에서 $y$축까지의 거리 최솟값을 산술·기하평균으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "교점 $A$의 $x$좌표 $2a+\\dfrac{2}{a}$와 꼭짓점 $B$의 $x$좌표 $a$의 평균 $\\overline{CH}=\\dfrac{3a}{2}+\\dfrac{1}{a}$에 산술·기하평균을 적용해 최솟값 $\\sqrt{6}$을 구하는 방법",
    "decisiveStep": "중점 $C$의 $x$좌표 $\\dfrac{3a}{2}+\\dfrac{1}{a}$에 산술·기하평균 $2\\sqrt{\\dfrac{3}{2}}$을 적용하는 단계",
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
      "CC_AM_GM",
      "CC_QUADRATIC_VERTEX"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "산술기하평균",
            "quote": "산술·기하평균의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "교점 A와 꼭짓점 B의 x좌표 평균으로 CH 길이를 a의 식으로 나타낸 뒤 산술·기하평균을 적용하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-07)로 이동한 단원임.",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_FUNCTION_GRAPH_GEOMETRY_DISTANCE_LENGTH"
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
    "content": "[서술형 1] 두 함수 $f(x)=ax+b$, $g(x)=3x+a$가 $(f\\circ g)(x)=6x+5$를 만족할 때, $f^{-1}(5)$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$2$",
    "solution": "$(f\\circ g)(x)=f(3x+a)=a(3x+a)+b=3ax+a^2+b=6x+5$이다. 양변의 계수를 비교하면 $3a=6 \\implies a=2$, $a^2+b=5 \\implies 4+b=5 \\implies b=1$이다. 따라서 $f(x)=2x+1$이고, $f^{-1}(5)=k$라 두면 $f(k)=2k+1=5$에서 $k=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수 항등식에서 계수 비교로 $f(x)$를 구한 뒤 역함숫값을 계산하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$f(g(x))=a(3x+a)+b=3ax+a^2+b$를 $6x+5$와 계수 비교해 $a=2, b=1$을 구한 뒤 $f^{-1}(5)=2$를 구하는 방법",
    "decisiveStep": "일차항 계수 $3a=6$과 상수항 $a^2+b=5$로 $f(x)=2x+1$을 확정하는 단계",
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
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "계수비교",
            "quote": "계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "합성식 f(g(x))를 전개해 계수 비교로 a, b를 구한 뒤 f(k)=5를 풀어 역함숫값을 구하였다."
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
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": null,
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "도형의 방정식",
      "직선의 방정식",
      "두 직선의 위치 관계",
      "평행"
    ],
    "content": "[서술형 2] 두 직선 $(a+3)x+4y+1=0$과 $x+ay-1=0$이 평행하기 위한 $a$의 값을 $\\alpha$, 일치하기 위한 $a$의 값을 $\\beta$, 수직이기 위한 $a$의 값을 $\\gamma$라 할 때, $\\alpha\\beta\\gamma$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{12}{5}$",
    "solution": "두 직선이 평행 또는 일치하려면 $\\dfrac{a+3}{1}=\\dfrac{4}{a}$, 즉 $a^2+3a-4=(a-1)(a+4)=0$이므로 $a=1$ 또는 $a=-4$이다. $a=-4$이면 $-x+4y+1=0$과 $x-4y-1=0$이 되어 일치하므로 $\\beta=-4$이고, $a=1$이면 $4x+4y+1=0$과 $x+y-1=0$으로 상수항의 비가 달라 평행하므로 $\\alpha=1$이다. 한편 두 직선이 수직일 조건은 $(a+3)\\cdot 1+4\\cdot a=0$이므로 $5a=-3$, 즉 $\\gamma=-\\dfrac{3}{5}$이다. 따라서 $\\alpha\\beta\\gamma=1\\cdot(-4)\\cdot\\left(-\\dfrac{3}{5}\\right)=\\dfrac{12}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 위치 관계 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차방정식 직선의 평행, 일치, 수직 조건을 계수 관계로 판별해 매개변수 곱을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "두 직선의 평행·일치 조건 $a(a+3)=4$에서 $\\alpha=1, \\beta=-4$를 구하고 수직 조건 $(a+3)\\cdot 1+4\\cdot a=0$에서 $\\gamma=-\\dfrac{3}{5}$을 구해 곱 $\\dfrac{12}{5}$를 구하는 방법",
    "decisiveStep": "일치 조건(상수항 비까지 같음)과 평행 조건(상수항 비만 다름)을 $a=1, -4$에서 구분하는 단계",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "평행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PARALLEL_PARAMETER",
      "why": "high1.json(2015 수학(상)·수학(하)) 레코드에서 단원·소단원·풀이 유형이 일치하는 후보 키를 선택함."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "계수비교",
            "quote": "두 직선이 수직일 조건",
            "evidenceType": "IMPLIED",
            "justification": "일반형 두 직선의 계수 비로 평행·일치를 구분하고 내적 형태의 수직 조건을 풀어 γ를 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-02)로 이동한 단원임.",
    "problemTypeKey": "PT_LINE_RELATION",
    "templateKey": "TPL_RELATION_MULTIPLE_POSITION"
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": null,
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-12",
    "subUnitKey": "H15-SA-12-REFLECTION",
    "conceptClusterKey": null,
    "category": "도형의 이동 > 대칭이동",
    "tags": [
      "도형의 방정식",
      "도형의 이동",
      "대칭이동",
      "x축·y축·원점 대칭"
    ],
    "content": "[서술형 3] 원 $x^2+y^2-6x+4y+4=0$을 원점에 대하여 대칭이동시키면 직선 $y=mx$에 접한다고 한다. 상수 $m$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{5}{12}$",
    "solution": "$x^2+y^2-6x+4y+4=(x-3)^2+(y+2)^2-9=0 \\implies (x-3)^2+(y+2)^2=9$이므로 중심은 $(3, -2)$, 반지름은 $3$이다. 원점에 대하여 대칭이동하면 중심은 $(-3, 2)$이고 반지름은 $3$이다. 이 원이 직선 $y=mx$ ($mx-y=0$)에 접하므로 중심과 직선 사이의 거리가 $3$과 같다. $\\dfrac{|-3m-2|}{\\sqrt{m^2+1}}=3$의 양변을 제곱하면 $9m^2+12m+4=9m^2+9$이므로 $12m=5$, 즉 $m=\\dfrac{5}{12}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭이동 식·개념 계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 원점 대칭이동과 원과 직선의 접선 조건을 결합해 직선의 기울기를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "원 $(x-3)^2+(y+2)^2=9$를 원점 대칭한 중심 $(-3,2)$, 반지름 $3$과 직선 $y=mx$의 접선 조건 $\\dfrac{|-3m-2|}{\\sqrt{m^2+1}}=3$을 풀어 $m=\\dfrac{5}{12}$를 구하는 방법",
    "decisiveStep": "중심과 접선 거리 등식 양변을 제곱할 때 $9m^2$이 소거되어 $12m=5$를 얻는 단계",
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
      "CC_POINT_TO_LINE_DISTANCE",
      "CC_CIRCLE_TANGENCY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "접선",
            "quote": "직선 $y=mx$ ($mx-y=0$)에 접하므로",
            "evidenceType": "IMPLIED",
            "justification": "원을 표준형으로 고쳐 원점 대칭한 뒤 중심-직선 거리=반지름 식을 제곱해 m을 구하였다."
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "high1.json에 courseKey·conceptClusterKey 필드가 없어 null로 두고 사유를 남김. 2022 개정에서는 공통수학2(H22-C2-03, H22-C2-04)로 이동한 단원임.",
    "problemTypeKey": "PT_MOVE_CIRCLE_REFLECTION",
    "templateKey": "TT_CIRCLE_REFLECTION_TANGENCY"
  },
  {
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "questionType": "서답형",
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
    "content": "[서술형 4] $f(x)=\\begin{cases}x^2+2&(x\\ge 0)\\\\ x+2&(x<0)\\end{cases}$, $g(x)=x+4$에 대하여 $h=f^{-1}\\circ g\\circ f$로 정의할 때, $h(-1)+h(-5)$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "$\\sqrt{3}-1$",
    "solution": "함수 $f$의 구간별 치역은 $x\\ge 0$일 때 $y\\ge 2$, $x<0$일 때 $y<2$이다. (i) $h(-1)$: $f(-1)=-1+2=1$, $g(1)=1+4=5$이다. $5\\ge 2$이므로 $x^2+2=5$ ($x\\ge 0$)에서 $f^{-1}(5)=\\sqrt{3}$이다. (ii) $h(-5)$: $f(-5)=-5+2=-3$, $g(-3)=-3+4=1$이다. $1<2$이므로 $x+2=1$ ($x<0$)에서 $f^{-1}(1)=-1$이다. 따라서 $h(-1)+h(-5)=\\sqrt{3}-1$이다.",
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
    "difficultyReason": "구간별로 정의된 일대일대응 함수와 일차함수의 합성·역함수 합 $h(-1)+h(-5)$를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$h=f^{-1}\\circ g\\circ f$에 $-1$과 $-5$를 차례로 대입해 $g(f(-1))=5$, $g(f(-5))=1$을 구한 뒤 치역 범위에 맞는 역함수 식으로 $\\sqrt{3}-1$을 구하는 방법",
    "decisiveStep": "역함숫값 $f^{-1}(5)$는 $x\\ge 0$ 구간($x^2+2=5$), $f^{-1}(1)$은 $x<0$ 구간($x+2=1$)에서 풀어야 함을 구별하는 단계",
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
      "questionUid": "22_강남여고_2학기_중간_고1_유사_Q24",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "역함수",
            "quote": "$f^{-1}(5)=\\sqrt{3}$",
            "evidenceType": "IMPLIED",
            "justification": "합성 순서를 따라 g(f(x)) 값을 구한 뒤 치역 범위에 맞는 역함수 식에 대입하였다."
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
    "templateKey": "TPL_INVERSE_CONJUGATION"
  }
];
