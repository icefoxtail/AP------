/* 2020학년도 순천고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "20_순천고_1학기_중간_고1_유사2";
window.examDisplayTitle = "20_순천고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "20_순천고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/20_순천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "generatedAt": "2026-12-03"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "다항식",
      "연립다항식"
    ],
    "content": "두 다항식 $A$, $B$에 대하여 $A+2B=5x^2-3x+7$, $A-B=2x^2+3x-2$일 때, $2A-B$를 구하면? [3.8점]",
    "choices": [
      "$5x^2-4x-1$",
      "$5x^2+4x-1$",
      "$5x^2+4x+5$",
      "$7x^2-2x-1$",
      "$4x^2+2x-1$"
    ],
    "answer": "②",
    "solution": "주어진 두 식을 변끼리 빼면 $(A+2B)-(A-B)=3B$이므로\n$$3B=(5x^2-3x+7)-(2x^2+3x-2)=3x^2-6x+9$$\n따라서 $B=x^2-2x+3$이다.\n이를 $A-B=2x^2+3x-2$에 대입하면\n$$A=(2x^2+3x-2)+(x^2-2x+3)=3x^2+x+1$$\n그러므로\n$$2A-B=2(3x^2+x+1)-(x^2-2x+3)=6x^2+2x+2-x^2+2x-3=5x^2+4x-1$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 다항식의 합·차 관계식으로부터 각 다항식을 연립하여 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 소거와 동류항 정리만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 일차 결합식에서 미지 다항식을 소거·대입해 정리하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$A+2B$와 $A-B$를 빼서 $B$를 먼저 구한 뒤 $A$를 역산하여 $2A-B$를 계산한다.",
    "decisiveStep": "두 식의 차 $3B=3x^2-6x+9$에서 다항식 $B$를 정확히 분리한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "high1.json H1-RPM-002(DIRECT_ACTIVE): 주어진 다항식 관계식에서 A, B를 연립해 2A-B를 구함"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A$, $B$에 대하여"
          }
        ],
        "method": [
          {
            "term": "동류항",
            "src": "solution",
            "quote": "6x^2+2x+2-x^2+2x-3=5x^2+4x-1",
            "evidenceType": "IMPLIED",
            "justification": "전개 후 차수별 동류항의 계수를 합산함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$A+2B=5x^2-3x+7$"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립 소거로 B와 A를 구한 뒤 2A-B의 동류항을 정리함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "rpmPrimaryRecordId": "H1-RPM-002"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산",
    "tags": [
      "직육면체",
      "곱셈공식"
    ],
    "content": "직육면체 모양의 상자에서 공간대각선의 길이가 $\\sqrt{29}\\,\\mathrm{cm}$이고, 모든 모서리의 길이의 합이 $36\\,\\mathrm{cm}$일 때, 이 상자의 겉넓이를 구하면? [3.8점]",
    "choices": [
      "$26\\,\\mathrm{cm}^2$",
      "$29\\,\\mathrm{cm}^2$",
      "$40\\,\\mathrm{cm}^2$",
      "$48\\,\\mathrm{cm}^2$",
      "$52\\,\\mathrm{cm}^2$"
    ],
    "answer": "⑤",
    "solution": "직육면체의 가로, 세로, 높이를 각각 $a$, $b$, $c$라 하면\n모든 모서리의 길이의 합이 $4(a+b+c)=36$이므로 $a+b+c=9$이다.\n또 대각선 $AG$의 길이가 $\\sqrt{29}$이므로\n$$a^2+b^2+c^2=(\\sqrt{29})^2=29$$\n곱셈 공식의 변형에 의하여 상자의 겉넓이 $2(ab+bc+ca)$는\n$$2(ab+bc+ca)=(a+b+c)^2-(a^2+b^2+c^2)=9^2-29=81-29=52\\,(\\mathrm{cm}^2)$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "공간대각선 AG와 세 모서리 길이가 표시된 3차원 직육면체 투상 도형이 필요하여 엔진 3D 투영 확장이 필요함",
      "constructionSpec": {
        "kind": "cuboid_3d",
        "vertices": [
          "A",
          "B",
          "C",
          "D",
          "E",
          "F",
          "G",
          "H"
        ],
        "visibleEdges": "solid",
        "hiddenEdges": "dashed",
        "highlightSegment": {
          "from": "A",
          "to": "G",
          "style": "solid_accent",
          "label": "√29"
        },
        "edgeLabels": {
          "AB": "a",
          "BC": "b",
          "CG": "c"
        },
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 변의 합과 제곱의 합으로부터 겉넓이를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체의 대각선 길이와 모서리 합 조건으로부터 겉넓이를 역으로 구하는 표준 변형 문항이다.",
    "level": "중하",
    "primaryMethod": "모서리 합에서 $a+b+c=9$를, 대각선 길이에서 $a^2+b^2+c^2=29$를 얻어 곱셈 공식으로 겉넓이를 역산한다.",
    "decisiveStep": "$(a+b+c)^2-(a^2+b^2+c^2)=2(ab+bc+ca)$가 곧 직육면체의 겉넓이임을 연결한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "high1.json H1-RPM-003(DIRECT_ACTIVE): 대각선 길이와 모서리 합에서 직육면체 겉넓이를 역산함"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "겉넓이",
            "src": "stem",
            "quote": "이 상자의 겉넓이를 구하면?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "2(ab+bc+ca)=(a+b+c)^2-(a^2+b^2+c^2)",
            "evidenceType": "EXPLICIT",
            "justification": "세 항의 합의 제곱 공식을 변형해 겉넓이를 계산함"
          }
        ],
        "given": [
          {
            "term": "직육면체",
            "src": "stem",
            "quote": "직육면체 모양의 상자에서"
          },
          {
            "term": "대각선",
            "src": "stem",
            "quote": "대각선 $AG$의 길이가 $\\sqrt{29}\\,\\mathrm{cm}$이고"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "대각선 제곱과 모서리 합에 곱셈공식 변형을 적용해 겉넓이를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리",
    "tags": [
      "항등식",
      "곱셈공식"
    ],
    "content": "등식 $x^2+(a+b-3)x+ab-2=x^2+2x+2$가 $x$의 값에 관계없이 항상 성립할 때, $a^3+b^3$의 값을 구하면? (단, $a$, $b$는 상수) [3.8점]",
    "choices": [
      "$55$",
      "$60$",
      "$65$",
      "$70$",
      "$75$"
    ],
    "answer": "③",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 양변의 동류항의 계수를 비교하면\n$$a+b-3=2,\\quad ab-2=2$$\n즉 $a+b=5$, $ab=4$이다.\n따라서 곱셈 공식의 변형에 의하여\n$$a^3+b^3=(a+b)^3-3ab(a+b)=5^3-3\\cdot 4\\cdot 5=125-60=65$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 계수 비교로 합과 곱을 구한 뒤 세제곱의 합을 계산하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수 비교와 곱셈 공식 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변의 계수 비교로 대칭식의 기본값을 구하고 세제곱 합 공식을 적용하는 문항이다.",
    "level": "중하",
    "primaryMethod": "$x$에 대한 항등식의 계수 비교로 $a+b=5$, $ab=4$를 얻은 뒤 세제곱의 합 공식에 대입한다.",
    "decisiveStep": "양변의 일차항과 상수항 계수를 정확히 비교해 $a+b$와 $ab$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "high1.json H1-RPM-007(DIRECT_ACTIVE): 항등식 계수 비교 후 세제곱의 합 계산"
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "a^3+b^3=(a+b)^3-3ab(a+b)",
            "evidenceType": "IMPLIED",
            "justification": "a^3+b^3 값을 구하기 위해 곱셈공식 변형을 적용함"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "주어진 등식이 $x$에 대한 항등식이므로",
            "evidenceType": "EXPLICIT",
            "justification": "x의 값에 관계없이 항상 성립하므로 항등식 성질을 사용함"
          }
        ],
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "등식 $x^2+(a+b-3)x+ab-2=x^2+2x+2$가 $x$의 값에 관계없이 항상 성립할 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "항등식 계수 비교로 합과 곱을 구하고 세제곱의 합을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "rpmPrimaryRecordId": "H1-RPM-007"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "인수"
    ],
    "content": "다항식 $x^3+(1-a)x^2-(a+2)x+2a$가 최고차항의 계수가 각각 $1$인 세 일차식의 곱으로 인수분해될 때, 세 일차인수의 합을 구하면? (단, $a\\ne 1$, $a\\ne -2$인 상수) [4.1점]",
    "choices": [
      "$3x+a-1$",
      "$3x-a-1$",
      "$2x-a+2$",
      "$3x-a+1$",
      "$3x-a+3$"
    ],
    "answer": "④",
    "solution": "$P(x)=x^3+(1-a)x^2-(a+2)x+2a$라 하면\n$$P(1)=1+(1-a)-(a+2)+2a=0$$\n이므로 인수정리에 의하여 $x-1$을 인수로 가진다.\n조립제법 또는 내림차순 정리를 이용하면\n$$P(x)=(x-1)(x^2+(2-a)x-2a)=(x-1)(x+2)(x-a)$$\n따라서 세 일차인수는 $x-1$, $x+2$, $x-a$이고, 그 합은\n$$(x-1)+(x+2)+(x-a)=3x-a+1$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수를 포함한 삼차다항식을 인수분해하여 일차인수의 합을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 인수분해 과정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 일차인수를 하나 찾고 나머지 이차식을 인수분해해 세 일차인수의 합까지 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1$을 대입해 인수정리로 $x-1$을 찾은 뒤, 이차인수를 $(x+2)(x-a)$로 인수분해해 세 인수를 더한다.",
    "decisiveStep": "$a$에 관계없이 $P(1)=0$이 성립함을 찾아 삼차식을 완전히 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "high1.json H1-RPM-014(DIRECT_ACTIVE): 매개변수 포함 삼차식의 단계적 인수분해 후 인수 합 도출"
    },
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "세 일차인수의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "세 일차식의 곱으로 인수분해될 때"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3+(1-a)x^2-(a+2)x+2a$가"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "인수정리로 x-1을 찾고 나머지 이차식을 인수분해하여 세 일차인수의 합을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "rpmPrimaryRecordId": "H1-RPM-014"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "복소수",
      "거듭제곱"
    ],
    "content": "자연수 $n$에 대하여 $f(n)=\\left(\\dfrac{1-i}{1+i}\\right)^n - \\left(\\dfrac{1+i}{1-i}\\right)^n$이라 할 때, $f(n)=2i$를 만족시키는 $100$ 이하의 자연수 $n$의 개수는? (단, $i=\\sqrt{-1}$) [3.9점]",
    "choices": [
      "$24$",
      "$25$",
      "$26$",
      "$33$",
      "$50$"
    ],
    "answer": "②",
    "solution": "분모를 실수화하면\n$$\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{(1+i)(1-i)}=\\dfrac{-2i}{2}=-i,\\quad \\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{(1-i)(1+i)}=\\dfrac{2i}{2}=i$$\n따라서 $f(n)=(-i)^n-i^n$이다.\n$n=1, 2, 3, 4$일 때의 값을 구하면\n$n=1$: $f(1)=-i-i=-2i$\n$n=2$: $f(2)=-1-(-1)=0$\n$n=3$: $f(3)=i-(-i)=2i$\n$n=4$: $f(4)=1-1=0$\n주기 $4$로 반복되므로 $f(n)=2i$가 되려면 $n=4k-1$ ($k$는 자연수) 꼴이어야 한다.\n$1\\le 4k-1\\le 100$에서 $1\\le k\\le 25$이므로 구하는 자연수 $n$의 개수는 $25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 분수식의 실수화와 i의 거듭제곱 주기성을 이용해 조건을 만족하는 자연수 개수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화와 주기 4 판별만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 지수 계산을 넘어 복소수 거듭제곱이 특정 허수값을 갖는 자연수 개수를 세는 문항이다.",
    "level": "중하",
    "primaryMethod": "$\\dfrac{1-i}{1+i}=-i$, $\\dfrac{1+i}{1-i}=i$로 정리한 뒤 주기 $4$에 따라 $f(n)=2i$가 되는 $n$의 조건을 찾는다.",
    "decisiveStep": "$n=1,2,3,4$ 중 $n=3$일 때만 $(-i)^n-i^n=2i$가 성립함을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "high1.json H1-RPM-025(DIRECT_ACTIVE): i의 거듭제곱 주기성을 이용한 자연수 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "\\left(\\dfrac{1-i}{1+i}\\right)^n - \\left(\\dfrac{1+i}{1-i}\\right)^n"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "분모를 실수화하면",
            "evidenceType": "IMPLIED",
            "justification": "복소수 분수식의 분모를 실수화해 -i와 i의 거듭제곱 주기를 구함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "분모를 실수화한 뒤 주기 4의 순환에서 조건을 만족하는 자연수 개수를 셈"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수",
    "tags": [
      "허근",
      "켤레복소수"
    ],
    "content": "이차방정식 $x^2+x+1=0$의 한 허근을 $\\omega$라 할 때, $\\dfrac{\\omega}{1+\\omega^2}+\\dfrac{\\overline{\\omega}}{1+\\overline{\\omega}^2}+\\omega^{10}+\\overline{\\omega}^{10}$의 값은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4.2점]",
    "choices": [
      "$0$",
      "$-1$",
      "$-2$",
      "$-3$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "$\\omega$와 $\\overline{\\omega}$는 모두 이차방정식 $x^2+x+1=0$의 근이므로\n$$\\omega^2+\\omega+1=0,\\quad \\overline{\\omega}^2+\\overline{\\omega}+1=0$$\n이고, 양변에 $x-1$을 곱하면 $x^3=1$이므로 $\\omega^3=1$, $\\overline{\\omega}^3=1$이다.\n또한 근과 계수의 관계에 의하여 $\\omega+\\overline{\\omega}=-1$이다.\n따라서 $1+\\omega^2=-\\omega$, $1+\\overline{\\omega}^2=-\\overline{\\omega}$이고, $\\omega^{10}=(\\omega^3)^3\\omega=\\omega$, $\\overline{\\omega}^{10}=\\overline{\\omega}$이므로\n$$\\dfrac{\\omega}{1+\\omega^2}+\\dfrac{\\overline{\\omega}}{1+\\overline{\\omega}^2}+\\omega^{10}+\\overline{\\omega}^{10}=\\dfrac{\\omega}{-\\omega}+\\dfrac{\\overline{\\omega}}{-\\overline{\\omega}}+\\omega+\\overline{\\omega}=-1-1+(-1)=-3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 x^3=1의 허근과 켤레복소수 성질을 이용해 대칭식의 값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허근 성질과 주기성만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "성질의 진위 판별 대신 분수식과 고차항이 결합된 식의 값을 직접 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$1+\\omega^2=-\\omega$, $1+\\overline{\\omega}^2=-\\overline{\\omega}$로 분모를 간단히 하고 $\\omega^3=1$과 $\\omega+\\overline{\\omega}=-1$을 적용한다.",
    "decisiveStep": "$\\omega^{10}+\\overline{\\omega}^{10}=\\omega+\\overline{\\omega}=-1$로 차수를 낮추어 합산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "high1.json H1-RPM-026(DIRECT_ACTIVE): 허근의 차수 축소 및 켤레복소수 합 계산"
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "\\overline{\\omega}$는 $\\omega$의 켤레복소수이다."
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+x+1=0$의 한 허근을"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\overline{\\omega}$는 $\\omega$의 켤레복소수이다."
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "이차방정식의 허근 성질과 주기성, 합을 결합해 식의 값을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_ROOT_OF_UNITY_PERIOD",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "판별식",
      "실근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k+1)x+k^2+3k-2=0$이 실근을 갖도록 하는 정수 $k$의 최댓값을 구하면? [3.8점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "이차방정식이 실근을 가지려면 판별식 $D\\ge 0$이어야 한다.\n$$\\dfrac{D}{4}=(k+1)^2-(k^2+3k-2)=k^2+2k+1-k^2-3k+2=3-k\\ge 0$$\n따라서 $k\\le 3$이므로 정수 $k$의 최댓값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 판별식 부등식으로부터 정수 매개변수의 최댓값을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 부등식에서 등호 포함 여부와 정수 최댓값을 묻는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "실근 조건 $\\dfrac{D}{4}\\ge 0$에서 일차부등식 $3-k\\ge 0$을 풀어 정수 $k$의 최댓값을 구한다.",
    "decisiveStep": "중근을 포함한 실근 조건이므로 $D>0$이 아니라 $D\\ge 0$을 적용한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 판별식 D>=0을 이용한 정수 계수 최댓값 결정"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(k+1)x+k^2+3k-2=0$이 실근을 갖도록"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D\\ge 0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "실근 존재 조건으로 짝수 판별식을 사용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "짝수 판별식 D/4 >= 0을 풀어 정수 k의 최댓값을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "rpmPrimaryRecordId": "H1-RPM-028"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식",
    "tags": [
      "중근",
      "항등식",
      "판별식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k+a)x+k^2+6k+b=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값을 구하면? [4점]",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "③",
    "solution": "이차방정식이 중근을 가지므로 판별식 $D=0$이어야 한다.\n$$\\dfrac{D}{4}=(k+a)^2-(k^2+6k+b)=k^2+2ak+a^2-k^2-6k-b=2(a-3)k+(a^2-b)=0$$\n이 등식이 실수 $k$의 값에 관계없이 항상 성립하므로\n$$a-3=0,\\quad a^2-b=0$$\n따라서 $a=3$, $b=9$이므로 $a+b=3+9=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중근 조건의 판별식을 k에 대한 항등식으로 풀어 두 상수를 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 항등식 계수 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수가 $a, b$ 두 개로 확장되어 판별식 전개 후 $k$에 대한 항등식 정리가 필요한 문항이다.",
    "level": "중",
    "primaryMethod": "판별식 $\\dfrac{D}{4}=0$을 $k$에 대하여 내림차순 정리한 뒤 항등식 조건으로 $a, b$를 구한다.",
    "decisiveStep": "$k$의 계수 $2(a-3)=0$과 상수항 $a^2-b=0$을 동시에 연립한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "high1.json H1-RPM-028(DIRECT_ACTIVE): 중근 판별식과 k에 대한 항등식 결합"
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "항상 중근을 가질 때"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "중근 조건으로 판별식 D/4=0을 세움"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $k$의 값에 관계없이 항상 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "k에 관한 항등식 조건으로 계수를 0으로 놓음"
          }
        ]
      },
      "reasons": {
        "method": "판별식 D/4=0을 k에 대한 항등식으로 해석하여 a, b를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_DISCRIMINANT_PARAMETER_IDENTITY",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "rpmPrimaryRecordId": "H1-RPM-028"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "복소수",
    "tags": [
      "음수의 제곱근",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2+7x+9=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $(\\sqrt{\\alpha}+\\sqrt{\\beta})^2+\\sqrt{\\alpha}\\sqrt{\\beta}$의 값을 구하면? [4.6점]",
    "choices": [
      "$-34$",
      "$-30$",
      "$-16$",
      "$4$",
      "$10$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2+7x+9=0$의 판별식은 $D=7^2-4\\cdot 1\\cdot 9=13>0$이므로 $\\alpha, \\beta$는 서로 다른 두 실근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=-7<0$, $\\alpha\\beta=9>0$이므로 $\\alpha<0$, $\\beta<0$이다.\n두 수가 모두 음수이므로 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}=-\\sqrt{9}=-3$이다.\n따라서\n$$(\\sqrt{\\alpha}+\\sqrt{\\beta})^2+\\sqrt{\\alpha}\\sqrt{\\beta}=(\\alpha+\\beta+2\\sqrt{\\alpha}\\sqrt{\\beta})+\\sqrt{\\alpha}\\sqrt{\\beta}=\\alpha+\\beta+3\\sqrt{\\alpha}\\sqrt{\\beta}$$\n$$=-7+3\\cdot(-3)=-16$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 부호를 판별한 뒤 음수의 제곱근 곱셈 성질을 적용해 식의 값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 부호 판정과 음수 제곱근 성질만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근의 부호 판정과 음수의 제곱근 성질을 이중으로 결합해 오답 경로를 정교하게 걸러내는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "판별식과 근과 계수의 관계로 $\\alpha<0, \\beta<0$임을 확인하고 $\\sqrt{\\alpha}\\sqrt{\\beta}=-\\sqrt{\\alpha\\beta}$를 적용한다.",
    "decisiveStep": "$\\sqrt{\\alpha}\\sqrt{\\beta}$가 $+\\sqrt{\\alpha\\beta}$가 아닌 $-\\sqrt{\\alpha\\beta}$임을 부호 조건으로 정확히 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": null,
      "why": "high1.json H1-RPM-032(DIRECT_ACTIVE): 두 근의 부호 판별과 음수의 제곱근 곱셈 법칙 결합"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "서로 다른 두 실근이다.",
            "evidenceType": "IMPLIED",
            "justification": "판별식 양수 조건으로 두 근이 실수임을 먼저 확인함"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+7x+9=0$의 두 근을"
          }
        ],
        "given": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식은 $D=7^2-4\\cdot 1\\cdot 9=13>0$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "실근 여부를 확인하기 위해 판별식을 계산함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 근의 부호가 모두 음수임을 밝히고 음수의 제곱근 곱셈 법칙을 적용함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_COMPLEX_OPERATION_NEGATIVE_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식의 근과 계수",
    "tags": [
      "근과 계수의 관계",
      "이차방정식"
    ],
    "content": "이차방정식 $2x^2-3x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha+\\dfrac{1}{\\beta}$, $\\beta+\\dfrac{1}{\\alpha}$를 두 근으로 하고 $x^2$의 계수가 $4$인 이차방정식을 구하면? [3.8점]",
    "choices": [
      "$4x^2+9x+18=0$",
      "$4x^2-9x+9=0$",
      "$4x^2-6x+18=0$",
      "$2x^2-9x+9=0$",
      "$4x^2-9x+18=0$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=\\dfrac{3}{2}$, $\\alpha\\beta=2$이다.\n새로운 두 근의 합 $S$는\n$$S=\\left(\\alpha+\\dfrac{1}{\\beta}\\right)+\\left(\\beta+\\dfrac{1}{\\alpha}\\right)=(\\alpha+\\beta)+\\dfrac{\\alpha+\\beta}{\\alpha\\beta}=\\dfrac{3}{2}+\\dfrac{\\frac{3}{2}}{2}=\\dfrac{3}{2}+\\dfrac{3}{4}=\\dfrac{9}{4}$$\n새로운 두 근의 곱 $P$는\n$$P=\\left(\\alpha+\\dfrac{1}{\\beta}\\right)\\left(\\beta+\\dfrac{1}{\\alpha}\\right)=\\alpha\\beta+1+1+\\dfrac{1}{\\alpha\\beta}=2+2+\\dfrac{1}{2}=\\dfrac{9}{2}$$\n따라서 $x^2$의 계수가 $4$인 이차방정식은\n$$4\\left(x^2-\\dfrac{9}{4}x+\\dfrac{9}{2}\\right)=0 \\implies 4x^2-9x+18=0$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "변형된 두 근의 합과 곱을 근과 계수의 관계로 계산하여 이차방정식을 작성하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 유리식 정리만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 역수 근이 아니라 α+1/β 꼴의 대칭 변형 근으로 이차방정식을 구성하는 문항이다.",
    "level": "중하",
    "primaryMethod": "$\\alpha+\\beta=\\dfrac{3}{2}$, $\\alpha\\beta=2$로부터 새 두 근의 합과 곱을 구한 뒤 $x^2$의 계수가 $4$인 방정식을 세운다.",
    "decisiveStep": "두 근의 곱 $\\left(\\alpha+\\dfrac{1}{\\beta}\\right)\\left(\\beta+\\dfrac{1}{\\alpha}\\right)=\\alpha\\beta+2+\\dfrac{1}{\\alpha\\beta}$를 정확히 전개한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "high1.json H1-RPM-030(DIRECT_ACTIVE): 변형된 두 근 α+1/β, β+1/α로 새 이차방정식 구성"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $2x^2-3x+4=0$의 두 근을"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "근과 계수의 관계로 새 두 근의 합과 곱을 구함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2$의 계수가 $4$인 이차방정식을 구하면?"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "근과 계수의 관계로 변형된 두 근의 합과 곱을 계산해 이차방정식을 작성함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-030"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "판별식"
    ],
    "content": "이차함수 $y=x^2-6x+2a-1$의 그래프가 $x$축과 만나지 않도록 하는 자연수 $a$의 최솟값을 구하면? [3.8점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$11$",
      "$19$"
    ],
    "answer": "①",
    "solution": "이차함수 $y=x^2-6x+2a-1$의 그래프가 $x$축과 만나지 않으려면 이차방정식 $x^2-6x+2a-1=0$의 판별식 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=(-3)^2-(2a-1)=9-2a+1=10-2a<0$$\n따라서 $a>5$이므로 자연수 $a$의 최솟값은 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 그래프와 x축의 위치 관계를 판별식으로 해석해 자연수 최솟값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수 판별식 부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축과 만나지 않는 조건의 판별식 부등식과 자연수 최솟값 경계를 묻는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x$축과 만나지 않는 조건을 $x^2-6x+2a-1=0$의 판별식 $D<0$으로 바꾼 뒤 자연수 최솟값을 구한다.",
    "decisiveStep": "$a>5$에서 등호가 빠지므로 최솟값이 $5$가 아니라 $6$임을 정확히 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "high1.json H1-RPM-033(DIRECT_ACTIVE): 이차함수와 x축이 만나지 않을 조건 D<0 적용"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-6x+2a-1$의 그래프가"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "x축과 만나지 않으므로 허근 조건 D<0을 사용함"
          }
        ],
        "given": [
          {
            "term": "그래프",
            "src": "stem",
            "quote": "그래프가 $x$축과 만나지 않도록"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "이차함수와 x축의 교점이 없을 조건 D/4 < 0을 풀어 자연수 최솟값을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "rpmPrimaryRecordId": "H1-RPM-033"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "접선",
      "사분면"
    ],
    "content": "이차함수 $y=x^2-2x+5$의 그래프와 직선 $y=mx+1$이 제$1$사분면 위의 한 점에서 접할 때, 상수 $m$의 값을 구하면? [3.8점]",
    "choices": [
      "$-6$",
      "$-2$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "이차함수와 직선의 방정식을 연립하면\n$$x^2-2x+5=mx+1 \\implies x^2-(m+2)x+4=0$$\n두 그래프가 접하므로 이 이차방정식의 판별식 $D=0$이어야 한다.\n$$D=(m+2)^2-16=0 \\implies m+2=\\pm 4$$\n따라서 $m=2$ 또는 $m=-6$이다.\n$m=2$일 때 $x^2-4x+4=0$에서 접점의 좌표는 $(2, 5)$로 제$1$사분면 위에 있다.\n$m=-6$일 때 $x^2+4x+4=0$에서 접점의 좌표는 $(-2, 13)$으로 제$2$사분면 위에 있다.\n그러므로 구하는 상수 $m$의 값은 $2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 접선 조건을 판별식으로 풀고 접점의 사분면 조건으로 선택하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 접점 좌표 확인만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 기울기를 미지수로 두고 접점의 사분면 조건으로 두 해 중 하나를 선택하게 하는 문항이다.",
    "level": "중",
    "primaryMethod": "연립방정식의 판별식 $D=0$으로 두 기울기 후보를 구한 뒤 접점이 제$1$사분면에 있는 경우를 선택한다.",
    "decisiveStep": "접점의 $x$좌표 $\\dfrac{m+2}{2}>0$을 확인해 $m=2$와 $m=-6$을 구분한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-036(DIRECT_ACTIVE): 이차함수와 직선의 접선 조건 및 접점 위치 판별"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x+5$의 그래프와"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이어야 한다.",
            "evidenceType": "EXPLICIT",
            "justification": "두 그래프가 접하므로 연립방정식의 판별식을 0으로 둠"
          }
        ],
        "given": [
          {
            "term": "그래프",
            "src": "stem",
            "quote": "직선 $y=mx+1$이 제$1$사분면 위의 한 점에서 접할 때"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "연립방정식의 판별식 D=0을 풀고 접점의 사분면 조건으로 m을 결정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "rpmPrimaryRecordId": "H1-RPM-036"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$-1\\le x\\le 3$에서 이차함수 $y=x^2-4x+k$의 최댓값과 최솟값의 합이 $7$일 때, 상수 $k$의 값을 구하면? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "주어진 이차함수를 표준형으로 변형하면\n$$y=(x-2)^2+k-4$$\n축 $x=2$가 범위 $-1\\le x\\le 3$에 포함되므로\n$x=2$일 때 최솟값은 $k-4$이다.\n또 축 $x=2$로부터 더 멀리 떨어진 경계값 $x=-1$에서 최댓값을 가지므로\n최댓값은 $(-1)^2-4(-1)+k=k+5$이다.\n최댓값과 최솟값의 합이 $7$이므로\n$$(k+5)+(k-4)=7 \\implies 2k+1=7 \\implies k=3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간에서 이차함수의 최대·최소를 축과 경계값으로 구해 상수를 역산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환과 구간 양 끝값 비교만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서의 최댓값과 최솟값의 합 조건으로부터 미정 상수를 역산하는 문항이다.",
    "level": "중하",
    "primaryMethod": "표준형 $y=(x-2)^2+k-4$에서 축 $x=2$가 구간에 포함됨을 확인해 최솟값과 최댓값을 $k$로 나타낸다.",
    "decisiveStep": "축으로부터 거리 비교를 통해 $x=3$이 아닌 $x=-1$에서 최댓값이 나옴을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "high1.json H1-RPM-037(DIRECT_ACTIVE): 제한 구간 이차함수의 최대·최소 합으로 상수항 역산"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합이 $7$일 때"
          }
        ],
        "method": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축 $x=2$가 범위 $-1\\le x\\le 3$에 포함되므로",
            "evidenceType": "EXPLICIT",
            "justification": "대칭축의 위치를 기준으로 구간 내 최솟값과 최댓값을 판정함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+k$의"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합이 $7$일 때"
          }
        ]
      },
      "reasons": {
        "method": "대칭축과 구간 경계에서의 함숫값을 구해 합 조건으로 k를 역산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "rpmPrimaryRecordId": "H1-RPM-037"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "최솟값"
    ],
    "content": "$x^2+y^2=9$를 만족시키는 실수 $x$, $y$에 대하여 $y^2-6x+5$의 최댓값과 최솟값을 각각 $M$, $m$이라 할 때, $M-m$의 값을 구하면? [4.1점]",
    "choices": [
      "$10$",
      "$24$",
      "$28$",
      "$32$",
      "$36$"
    ],
    "answer": "⑤",
    "solution": "$x^2+y^2=9$에서 $y^2=9-x^2\\ge 0$이므로 실수 $x$의 범위는 $-3\\le x\\le 3$이다.\n$y^2=9-x^2$을 대입하면\n$$y^2-6x+5=(9-x^2)-6x+5=-x^2-6x+14=-(x+3)^2+23$$\n$-3\\le x\\le 3$에서 이 이차함수의 축 $x=-3$이 구간의 왼쪽 끝점이므로\n$x=-3$일 때 최댓값 $M=23$을 갖고,\n$x=3$일 때 최솟값 $m=-(3+3)^2+23=-36+23=-13$을 갖는다.\n따라서 $M-m=23-(-13)=36$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위 실수 조건에서 y^2>=0으로 x의 범위를 추출한 뒤 이차함수의 최대·최소 차를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "변수 소거와 제한 구간 이차함수 최대·최소 계산만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 조건 $y^2\\ge 0$으로부터 $x$의 범위를 도출하고 $M-m$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y^2=9-x^2\\ge 0$에서 $-3\\le x\\le 3$을 얻고, $-(x+3)^2+23$의 최댓값과 최솟값의 차를 구한다.",
    "decisiveStep": "실수 $y$에 대하여 $y^2\\ge 0$이라는 숨은 범위 조건 $-3\\le x\\le 3$을 빠뜨리지 않는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 조건식 x^2+y^2=9의 실수 범위 추출 후 이차식 최대·최소 차 계산"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값과 최솟값을 각각 $M$, $m$이라 할 때"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "이 이차함수의 축 $x=-3$이",
            "evidenceType": "EXPLICIT",
            "justification": "일변수 이차함수로 바꾼 뒤 제한 구간에서 최대·최소를 구함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "만족시키는 실수 $x$, $y$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최댓값과 최솟값을 각각 $M$, $m$이라 할 때"
          }
        ]
      },
      "reasons": {
        "method": "y^2>=0 조건으로 x의 범위를 구하고 이차함수의 최대·최소 차를 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "rpmPrimaryRecordId": "H1-RPM-038"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값",
      "교점"
    ],
    "content": "최고차항의 계수가 $a$ ($a>0$)인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(5)$의 값을 구하면? [4.6점]\n(가) 함수 $y=f(x)$의 그래프와 직선 $y=-2ax-13$이 만나는 두 점의 $x$좌표는 $1$과 $5$이다.\n(나) $1\\le x\\le 5$에서 $f(x)$의 최솟값은 $-35$이다.",
    "choices": [
      "$-27$",
      "$-29$",
      "$-31$",
      "$-33$",
      "$-35$"
    ],
    "answer": "④",
    "solution": "조건 (가)에 의하여 방정식 $f(x)-(-2ax-13)=0$의 두 근이 $1$과 $5$이고 $f(x)$의 최고차항 계수가 $a$이므로\n$$f(x)+2ax+13=a(x-1)(x-5)=a(x^2-6x+5)$$\n따라서\n$$f(x)=ax^2-8ax+5a-13=a(x-4)^2-11a-13$$\n$a>0$이고 축 $x=4$가 구간 $1\\le x\\le 5$에 속하므로 최솟값은 $f(4)=-11a-13$이다.\n조건 (나)에서 $-11a-13=-35$이므로 $11a=22$, 즉 $a=2$이다.\n그러므로 $f(x)=2x^2-16x-3$이고,\n$$f(5)=2\\cdot 25-16\\cdot 5-3=50-80-3=-33$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과의 교점 조건으로 이차함수를 인수형으로 세운 뒤 구간 최솟값으로 계수를 확정해 함숫값을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차의 함수 작성과 표준형 변형만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과의 교점 조건으로 이차식을 구성하고 구간 내 최솟값에서 계수 $a$를 구해 $f(5)$까지 계산하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)-(-2ax-13)=a(x-1)(x-5)$로 식을 세운 뒤, 구간 내 꼭짓점 $x=4$에서 최솟값 $-35$를 이용해 $a$와 $f(5)$를 구한다.",
    "decisiveStep": "직선과의 차를 $a(x-1)(x-5)$로 두어 $f(x)$의 축이 $x=4$임을 구하고 구간 최솟값 조건과 연결한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "high1.json H1-RPM-038(DIRECT_ACTIVE): 교점 조건으로 이차함수 작성 후 구간 최솟값으로 계수 결정"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$가 다음 조건을 만족시킬 때"
          }
        ],
        "method": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$f(x)$의 최솟값은 $-35$이다."
          }
        ],
        "given": [
          {
            "term": "그래프",
            "src": "stem",
            "quote": "함수 $y=f(x)$의 그래프와 직선 $y=-2ax-13$이 만나는"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 함수의 차를 인수형으로 세우고 꼭짓점 최솟값 조건으로 a와 f(5)를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_RECONSTRUCT_MULTI_CONDITION",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "rpmPrimaryRecordId": "H1-RPM-038"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식",
    "tags": [
      "연립방정식",
      "해"
    ],
    "content": "연립방정식 $\\begin{cases}x-y=1\\\\x^2+xy+y^2=19\\end{cases}$의 두 해를 $(a_1, b_1)$, $(a_2, b_2)$라 할 때, $a_1b_1+a_2b_2$의 값을 구하면? [3.8점]",
    "choices": [
      "$-12$",
      "$-1$",
      "$0$",
      "$6$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$x-y=1$에서 $x=y+1$을 두 번째 식에 대입하면\n$$(y+1)^2+y(y+1)+y^2=19$$\n$$3y^2+3y-18=0 \\implies y^2+y-6=0 \\implies (y+3)(y-2)=0$$\n따라서 $y=2$ 또는 $y=-3$이다.\n$y=2$일 때 $x=3$이고, $y=-3$일 때 $x=-2$이므로 두 해는 $(3, 2)$, $(-2, -3)$이다.\n그러므로 $a_1b_1+a_2b_2=3\\cdot 2+(-2)\\cdot(-3)=6+6=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차식과 이차식으로 이루어진 연립방정식의 두 해를 구해 곱의 합을 계산하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 소거와 이차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립이차방정식의 두 해를 모두 구하고 각 해의 곱의 합을 구하도록 목표를 전환한 문항이다.",
    "level": "중하",
    "primaryMethod": "$x=y+1$을 이차식에 대입해 $y$에 대한 이차방정식을 푼 뒤 두 순서쌍 $(3,2), (-2,-3)$을 구한다.",
    "decisiveStep": "두 해 각각의 곱 $a_1b_1, a_2b_2$를 구해 부호 실수 없이 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "이차식이 포함된 연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_DIRECT",
      "why": "high1.json H1-RPM-041(DIRECT_ACTIVE): 일차·이차 연립방정식 풀이 후 두 해의 곱의 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "두 해를 $(a_1, b_1)$, $(a_2, b_2)$라 할 때"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem",
            "quote": "연립방정식 $\\begin{cases}x-y=1\\\\x^2+xy+y^2=19\\end{cases}$의"
          }
        ],
        "given": [
          {
            "term": "해",
            "src": "solution",
            "quote": "두 해는 $(3, 2)$, $(-2, -3)$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "대입법으로 구한 두 순서쌍 해를 사용해 값을 계산함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "일차식을 이차식에 대입해 두 해를 모두 구한 뒤 곱의 합을 계산함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_SYSTEM_DIRECT",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "rpmPrimaryRecordId": "H1-RPM-041"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "절댓값",
      "부등식",
      "정수"
    ],
    "content": "부등식 $|x-2|+2|x+1|\\le 9$를 만족시키는 모든 정수 $x$의 개수를 구하면? [3.8점]",
    "choices": [
      "$8$",
      "$7$",
      "$6$",
      "$5$",
      "$3$"
    ],
    "answer": "②",
    "solution": "절댓값 기호 안의 식이 $0$이 되는 $x=-1$, $x=2$를 기준으로 구간을 나눈다.\n(i) $x<-1$일 때: $-(x-2)-2(x+1)\\le 9 \\implies -3x\\le 9 \\implies x\\ge -3$이므로 $-3\\le x<-1$\n(ii) $-1\\le x<2$일 때: $-(x-2)+2(x+1)\\le 9 \\implies x+4\\le 9 \\implies x\\le 5$이므로 $-1\\le x<2$\n(iii) $x\\ge 2$일 때: $(x-2)+2(x+1)\\le 9 \\implies 3x\\le 9 \\implies x\\le 3$이므로 $2\\le x\\le 3$\n(i), (ii), (iii)을 합하면 $-3\\le x\\le 3$이다.\n따라서 정수 $x$는 $-3, -2, -1, 0, 1, 2, 3$의 $7$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 절댓값 항의 계수가 다른 일차부등식을 구간 분할로 풀어 정수해 개수를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 부호 판정과 일차부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 서로 다른 두 절댓값 항의 합 부등식을 구간 분할로 풀어 정수해 개수를 세는 문항이다.",
    "level": "중하",
    "primaryMethod": "$x=-1, 2$를 경계로 세 구간으로 나누어 절댓값을 풀고 합집합 $-3\\le x\\le 3$의 정수 개수를 센다.",
    "decisiveStep": "두 번째 절댓값 앞의 계수 $2$를 각 구간 부호 전환에 빠짐없이 곱한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-046(DIRECT_ACTIVE): 절댓값 두 개 포함 부등식의 구간 분할 및 정수해 개수 판별"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "만족시키는 모든 정수 $x$의 개수를 구하면?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "절댓값 기호 안의 식이 $0$이 되는",
            "evidenceType": "EXPLICIT",
            "justification": "절댓값 안이 0이 되는 경계점으로 구간을 나누어 품"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $|x-2|+2|x+1|\\le 9$를"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "x=-1과 x=2를 기준으로 세 구간으로 나누어 해의 범위와 정수 개수를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "rpmPrimaryRecordId": "H1-RPM-046"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-ABSOLUTE_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "절댓값",
      "부등식",
      "정수"
    ],
    "content": "부등식 $\\sqrt{(3x-2)^2}\\le x+6$을 만족시키는 정수 $x$의 최댓값과 최솟값의 합을 구하면? [4점]",
    "choices": [
      "$-1$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{(3x-2)^2}=|3x-2|$이므로 주어진 부등식은 $|3x-2|\\le x+6$이다.\n(i) $x<\\dfrac{2}{3}$일 때: $-(3x-2)\\le x+6 \\implies -4x\\le 4 \\implies x\\ge -1$이므로 $-1\\le x<\\dfrac{2}{3}$\n(ii) $x\\ge \\dfrac{2}{3}$일 때: $3x-2\\le x+6 \\implies 2x\\le 8 \\implies x\\le 4$이므로 $\\dfrac{2}{3}\\le x\\le 4$\n따라서 부등식의 해는 $-1\\le x\\le 4$이다.\n정수 $x$의 최댓값은 $4$, 최솟값은 $-1$이므로 그 합은 $4+(-1)=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 안의 완전제곱식을 절댓값으로 바꾼 뒤 일차부등식을 풀어 정수해의 최대·최소 합을 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 변환과 구간 분할 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 기호 속 완전제곱식을 절댓값으로 환원하고 정수해의 최댓값과 최솟값 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{(3x-2)^2}=|3x-2|$로 바꾼 뒤 $x=\\dfrac{2}{3}$를 기준으로 두 구간으로 나누어 해 $-1\\le x\\le 4$를 구한다.",
    "decisiveStep": "$\\sqrt{A^2}=|A|$ 성질을 적용해 우변 $x+6$과의 부등식을 정확히 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER",
      "why": "high1.json H1-RPM-046(DIRECT_ACTIVE): 제곱근 완전제곱식을 절댓값 부등식으로 환원 후 정수 최대·최소 합 계산"
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $x$의 최댓값과 최솟값의 합을 구하면?"
          }
        ],
        "method": [
          {
            "term": "절댓값",
            "src": "solution",
            "quote": "\\sqrt{(3x-2)^2}=|3x-2|$이므로",
            "evidenceType": "IMPLIED",
            "justification": "제곱근 안의 제곱을 절댓값으로 변환해 구간을 나눔"
          }
        ],
        "given": [
          {
            "term": "부등식",
            "src": "stem",
            "quote": "부등식 $\\sqrt{(3x-2)^2}\\le x+6$을"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "제곱근 안의 완전제곱을 절댓값으로 바꾸어 부등식을 풀고 정수 최대·최소 합을 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_ABSOLUTE_PIECEWISE_CASE",
    "problemTypeKey": "PT_H1_ABSOLUTE_VALUE_EQUATION_INEQUALITY",
    "rpmPrimaryRecordId": "H1-RPM-046"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "연립부등식",
      "이차부등식"
    ],
    "content": "연립부등식 $\\begin{cases}3x-1>x+3\\\\x^2-7x+10\\le 0\\end{cases}$의 해가 $a<x\\le b$일 때, $b^2-a^2$의 값을 구하면? [4점]",
    "choices": [
      "$21$",
      "$24$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "①",
    "solution": "첫 번째 부등식 $3x-1>x+3$을 풀면 $2x>4 \\implies x>2$이다.\n두 번째 부등식 $x^2-7x+10\\le 0$을 인수분해하면 $(x-2)(x-5)\\le 0$이므로 $2\\le x\\le 5$이다.\n두 부등식의 공통 범위는 $2<x\\le 5$이다.\n따라서 $a=2$, $b=5$이므로 $b^2-a^2=5^2-2^2=25-4=21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식과 이차부등식의 연립 해의 경계값으로부터 식의 값을 구하는 순수 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 공통 범위 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차부등식과 이차부등식의 경계값이 $x=2$에서 겹칠 때 등호 포함 여부를 정확히 가려야 하는 문항이다.",
    "level": "중하",
    "primaryMethod": "일차부등식 해 $x>2$와 이차부등식 해 $2\\le x\\le 5$의 공통 범위 $2<x\\le 5$에서 $a, b$를 구한다.",
    "decisiveStep": "두 범위의 공통 경계 $x=2$에서 등호가 제외되어 $2<x\\le 5$가 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-047(DIRECT_ACTIVE): 일차·이차 연립부등식 공통 범위 경계값 계산"
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "해",
            "src": "stem",
            "quote": "해가 $a<x\\le b$일 때"
          }
        ],
        "method": [
          {
            "term": "연립부등식",
            "src": "stem",
            "quote": "연립부등식 $\\begin{cases}3x-1>x+3\\\\x^2-7x+10\\le 0\\end{cases}$의"
          }
        ],
        "given": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "두 부등식의 공통 범위는 $2<x\\le 5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 부등식의 해의 교집합으로 연립부등식의 해를 구함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 부등식을 각각 풀고 경계 x=2의 등호 제외 여부를 반영해 공통 범위를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "rpmPrimaryRecordId": "H1-RPM-047"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-SYSTEM_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "연립부등식",
      "부등식"
    ],
    "content": "어느 물류 창고에서 계약된 상자 전체를 포장하기 위해 하루에 $8$상자씩 포장하면 $25$일째에 모두 끝나고, 하루에 $10$상자씩 포장하면 $20$일째에 모두 끝난다. 이 상자를 하루에 $12$상자씩 포장하면 며칠째에 모두 끝나는지 구하면? [4.5점]",
    "choices": [
      "$17$일째",
      "$18$일째",
      "$19$일째",
      "$20$일째",
      "$25$일째"
    ],
    "answer": "①",
    "solution": "포장해야 하는 전체 상자의 수를 $N$이라 하자.\n하루에 $8$상자씩 $25$일째에 모두 끝나므로 $24$일간 포장한 $8\\times 24$보다는 많고 $25$일간 포장할 수 있는 $8\\times 25$ 이하이다.\n$$192 < N \\le 200$$\n또 하루에 $10$상자씩 $20$일째에 모두 끝나므로\n$$190 < N \\le 200$$\n두 부등식의 공통 범위는 $192 < N \\le 200$이다.\n하루에 $12$상자씩 포장할 때 걸리는 일수를 구하기 위해 각 변을 $12$로 나누면\n$$\\dfrac{192}{12} < \\dfrac{N}{12} \\le \\dfrac{200}{12} \\implies 16 < \\dfrac{N}{12} \\le 16\\dfrac{2}{3}$$\n따라서 $16$일 동안 $192$상자를 포장하고 남은 상자를 $17$일째에 모두 포장하게 되므로 $17$일째에 모두 끝난다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "작업 완료 일수 조건을 연립부등식으로 세워 전체 물량의 범위를 구한 뒤 일수를 판정하는 문장제임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립부등식 작성과 나눗셈 범위 판정만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완료 일수 조건의 양 끝 등호 유무를 정확히 부등식으로 세워 새로운 작업 속도의 완료 일수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "전체 상자 수 $N$에 대해 $8\\cdot 24 < N \\le 8\\cdot 25$와 $10\\cdot 19 < N \\le 10\\cdot 20$을 연립한 뒤 $12$로 나눈 범위에서 완료 일수를 구한다.",
    "decisiveStep": "완료 일수 조건을 $8\\cdot 24 < N \\le 8\\cdot 25$처럼 좌측 개구간, 우측 폐구간 부등식으로 정확히 세운다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "연립일차부등식",
      "l4": "정수해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
      "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
      "why": "high1.json H1-RPM-045(DIRECT_ACTIVE): 작업 완료 일수 문장제를 연립일차부등식으로 모델링"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "연립부등식",
            "src": "solution",
            "quote": "두 부등식의 공통 범위는 $192 < N \\le 200$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 작업 조건을 부등식으로 세워 공통 범위를 구함"
          }
        ],
        "method": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "각 변을 $12$로 나누면",
            "evidenceType": "IMPLIED",
            "justification": "연립부등식의 각 변을 12로 나누어 완료 일수 범위를 구함"
          }
        ],
        "given": [
          {
            "term": "정수",
            "src": "solution",
            "quote": "전체 상자의 수를 $N$이라 하자.",
            "evidenceType": "IMPLIED",
            "justification": "상자 수 N이 자연수(정수)임을 바탕으로 일수를 판정함"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "두 포장 조건을 부등식으로 세워 공통 범위를 구한 뒤 12로 나누어 완료 일수를 판정함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "rpmPrimaryRecordId": "H1-RPM-046"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리",
    "tags": [
      "나머지정리",
      "나머지"
    ],
    "content": "다항식 $P(x)$를 $x-1$로 나누었을 때의 나머지가 $4$이고, $x+2$로 나누었을 때의 나머지가 $-5$이다. 다항식 $(x+1)P(x)$를 $(x-1)(x+2)$로 나누었을 때의 나머지를 구하시오. [6점, 부분점수 있음.]",
    "choices": [],
    "answer": "$x+7$",
    "solution": "나머지정리에 의하여 $P(1)=4$, $P(-2)=-5$이다.\n다항식 $(x+1)P(x)$를 이차식 $(x-1)(x+2)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하면\n$$(x+1)P(x)=(x-1)(x+2)Q(x)+ax+b$$\n양변에 $x=1$을 대입하면\n$$2P(1)=a+b \\implies a+b=8$$\n양변에 $x=-2$를 대입하면\n$$(-1)P(-2)=-2a+b \\implies -2a+b=5$$\n두 식을 연립하여 빼면 $3a=3$이므로 $a=1$, $b=7$이다.\n따라서 구하는 나머지는 $x+7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리로 얻은 함숫값을 변형 다항식 (x+1)P(x)의 나눗셈 항등식에 대입해 일차 나머지를 구하는 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 연립일차방정식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "피제다항식을 $(x+1)P(x)$로 변형해 수치대입 시 앞 계수 변화를 놓치지 않도록 한 서술형 문항이다.",
    "level": "중하",
    "primaryMethod": "$P(1)=4, P(-2)=-5$를 얻은 뒤 $(x+1)P(x)=(x-1)(x+2)Q(x)+ax+b$에 $x=1, -2$를 대입해 연립한다.",
    "decisiveStep": "나누어지는 식이 $P(x)$가 아니라 $(x+1)P(x)$이므로 대입 시 앞의 인수 $(x+1)$을 함께 곱한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "high1.json H1-RPM-009(DIRECT_ACTIVE): 나머지정리 조건을 변형 다항식 (x+1)P(x)의 이차식 나눗셈에 적용"
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지를 구하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(1)=4$, $P(-2)=-5$이다.",
            "evidenceType": "EXPLICIT",
            "justification": "일차식으로 나눈 나머지 조건에서 나머지정리를 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-1$로 나누었을 때의"
          }
        ],
        "condition": []
      },
      "reasons": {
        "method": "나머지정리로 P(1), P(-2)를 구한 뒤 (x+1)P(x)의 나눗셈 항등식에 수치대입함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "rpmPrimaryRecordId": "H1-RPM-009"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차함수",
    "tags": [
      "절댓값",
      "이차함수",
      "교점"
    ],
    "content": "함수 $f(x)=|x^2-4x+3|$의 그래프와 직선 $y=x+k$가 서로 다른 네 점에서 만나도록 하는 실수 $k$의 값의 범위를 구하시오. [7점, 부분점수 있음.]",
    "choices": [],
    "answer": "$-1<k<-\\dfrac{3}{4}$",
    "solution": "교점의 개수는 $h(x)=|x^2-4x+3|-x=k$의 해의 개수이다. $x\\le1$에서 $h(x)=x^2-5x+3$은 엄격히 감소하며 최솟값은 $-1$이다. $x\\ge3$에서 같은 식은 엄격히 증가하며 최솟값은 $-3$이다.\n\n$1<x<3$에서는 $h(x)=-x^2+3x-3=-(x-\\dfrac32)^2-\\dfrac34$이다. 가운데 구간에서 두 교점이 있으려면 왼쪽 끝값 $-1$보다 높고 꼭짓점의 높이 $-3/4$보다 낮아야 한다. 이 범위에서는 양쪽 바깥 구간에도 교점이 하나씩 있다. 경계에서는 가운데 교점이 하나로 줄거나 끝점에 겹치므로 모두 네 점이 되지 않는다. 따라서 $-1<k<-\\dfrac34$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "절댓값으로 꺾인 이차함수 y=|x^2-4x+3| 그래프와 이동하는 직선 y=x+k의 경계 위치(점 (1,0) 통과 및 위로 볼록 구간 접선)를 나타내는 좌표평면 도식이 필요함",
      "constructionSpec": {
        "kind": "cartesian_curve_and_lines",
        "xRange": [
          -1,
          5
        ],
        "yRange": [
          -2,
          4
        ],
        "curves": [
          {
            "expr": "abs(x^2 - 4*x + 3)",
            "id": "f",
            "label": "y = |x^2-4x+3|"
          }
        ],
        "lines": [
          {
            "expr": "x - 1",
            "style": "dashed",
            "label": "k = -1"
          },
          {
            "expr": "x - 0.75",
            "style": "dashed",
            "label": "k = -3/4"
          }
        ],
        "keyPoints": [
          {
            "x": 1,
            "y": 0,
            "label": "(1,0)"
          },
          {
            "x": 3,
            "y": 0,
            "label": "(3,0)"
          },
          {
            "x": 1.5,
            "y": 0.75,
            "label": "접점"
          }
        ],
        "fill": "none"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "꺾인 점 통과 조건과 접선 판별식 조건을 연립해 경계를 구하는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값으로 접어 올린 이차함수 그래프와 직선의 교점이 4개가 되는 두 경계(꺾인 점 통과, 위로 볼록 구간 접선)를 판별하는 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$y=|x^2-4x+3|$의 구간별 식을 나눈 뒤 점 $(1, 0)$을 지나는 직선과 $1<x<3$ 부분에 접하는 직선 사이의 $k$ 범위를 구한다.",
    "decisiveStep": "접점의 $x$좌표 $\\dfrac{3}{2}$이 구간 $(1, 3)$ 안에 있음을 반드시 확인해 접선 경계 $k=-\\dfrac{3}{4}$을 확정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "high1.json H1-RPM-035(DIRECT_ACTIVE): 절댓값 이차함수 그래프와 직선의 교점 4개 조건 판별"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 네 점에서 만나도록 하는"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(-3)^2-4(k+3)=9-4k-12=-4k-3=0$이므로",
            "evidenceType": "EXPLICIT",
            "justification": "위로 볼록 구간과의 접선 경계를 찾기 위해 판별식 D=0을 사용함"
          }
        ],
        "given": [
          {
            "term": "그래프",
            "src": "stem",
            "quote": "함수 $f(x)=|x^2-4x+3|$의 그래프와"
          }
        ],
        "condition": [
          {
            "term": "절댓값",
            "src": "stem",
            "quote": "함수 $f(x)=|x^2-4x+3|$의"
          }
        ]
      },
      "reasons": {
        "method": "꺾인 점 (1,0) 통과와 위로 볼록 구간 접선 판별식으로 네 교점 범위를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "rpmPrimaryRecordId": "H1-RPM-035"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "subjective",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-08",
    "subUnitKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "conceptClusterKey": "H15-SA-08-QUADRATIC_INEQUALITY",
    "category": "이차방정식",
    "tags": [
      "실근",
      "판별식",
      "이차함수"
    ],
    "content": "이차방정식 $x^2-2kx+3k=0$의 서로 다른 두 실근이 모두 $-1$과 $4$ 사이에 있도록 하는 실수 $k$의 값의 범위를 구하시오. [7점, 부분점수 있음.]",
    "choices": [],
    "answer": "$-\\dfrac{1}{5}<k<0$ 또는 $3<k<\\dfrac{16}{5}$",
    "solution": "$f(x)=x^2-2kx+3k=(x-k)^2-k^2+3k$라 하면 이차방정식 $f(x)=0$의 서로 다른 두 실근이 모두 $-1$과 $4$ 사이에 있기 위한 조건은 다음과 같다.\n(i) 판별식 $D>0$:\n$$\\dfrac{D}{4}=k^2-3k=k(k-3)>0 \\implies k<0 \\text{ 또는 } k>3$$\n(ii) 축의 위치:\n$$-1 < k < 4$$\n(iii) 경계값의 부호 $f(-1)>0$ 및 $f(4)>0$:\n$$f(-1)=1+2k+3k=1+5k>0 \\implies k>-\\dfrac{1}{5}$$\n$$f(4)=16-8k+3k=16-5k>0 \\implies k<\\dfrac{16}{5}$$\n(i), (ii), (iii)의 공통 범위를 구하면\n$$-\\dfrac{1}{5}<k<0 \\text{ 또는 } 3<k<\\dfrac{16}{5}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근이 모두 열린 구간 (-1, 4)에 속할 조건을 판별식·축·양 경계 함숫값으로 연립하는 대수 문항임"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 분리 4조건의 연립부등식 풀이만으로 전개되는 순수 수식 해설임"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단측 경계가 아니라 양측 열린 구간 $(-1, 4)$ 안에 두 실근이 모두 위치하도록 근의 분리 4조건을 모두 점검하는 서술형 심화 문항이다.",
    "level": "상",
    "primaryMethod": "판별식 $D>0$, 축 $-1<k<4$, 경계값 $f(-1)>0$, $f(4)>0$의 네 부등식을 모두 세워 공통 범위를 구한다.",
    "decisiveStep": "판별식 조건 $k<0$ 또는 $k>3$과 양 경계 조건 $-\\dfrac{1}{5}<k<\\dfrac{16}{5}$의 교집합이 두 구간으로 분리됨을 정확히 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "high1.json H1-RPM-048(DIRECT_ACTIVE): 두 근이 열린 구간 (-1, 4) 안에 있을 근의 분리 네 조건 연립"
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단일 정답",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 두 실근이 모두 $-1$과 $4$ 사이에 있도록"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D>0$:",
            "evidenceType": "EXPLICIT",
            "justification": "서로 다른 두 실근 조건으로 판별식 D>0을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2kx+3k=0$의"
          }
        ],
        "condition": [
          {
            "term": "축",
            "src": "solution",
            "quote": "축의 위치:",
            "evidenceType": "EXPLICIT",
            "justification": "대칭축이 구간 (-1, 4) 안에 있어야 하는 조건을 세움"
          }
        ]
      },
      "reasons": {
        "method": "판별식·대칭축·양 경계 함숫값 부호의 네 조건을 연립해 근의 분리 범위를 구함"
      },
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_H1_QUADRATIC_DISCRIMINANT_INTERVAL_ROOT",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "rpmPrimaryRecordId": "H1-RPM-048"
  }
];
