window.examTitle = "23_매산중_1학기_기말_중3_유사2";
window.examDisplayTitle = "23 매산중 1학기 기말 중3 유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수의 뜻과 판별",
    "category": "인수분해",
    "tags": [
      "인수의 뜻",
      "다항식"
    ],
    "content": "다음에서 다항식 $p(q - 3)(r + 2)$의 인수가 <strong>아닌</strong> 것은? [3점]",
    "choices": [
      "$p(r + 2)$",
      "$p$",
      "$q - 3$",
      "$r + 2$",
      "$q + 3$"
    ],
    "answer": "⑤",
    "solution": "$p(q - 3)(r + 2)$의 인수는 $p$, $q - 3$, $r + 2$ 및 이들의 곱으로 이루어진 식이므로 $q + 3$은 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 다항식의 인수가 아닌 일차식을 구별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 곱의 형태에서 인수로 포함되지 않은 식을 찾는다.",
    "decisiveStep": "주어진 곱의 세 인수와 그 곱으로 만들 수 없는 q+3을 구별한다.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_DEFINITION",
      "templateKey": null,
      "why": "인수 아닌 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "p(q-3)(r+2)"
          }
        ],
        "goal": [
          {
            "term": "인수아닌것"
          }
        ],
        "method": [
          {
            "term": "인수판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_FACTOR_IDENTIFY",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-025"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식의 인수분해",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "이차식"
    ],
    "content": "다항식 $x^2 - 6x - 27$을 인수분해한 것은? [3점]",
    "choices": [
      "$(x + 9)(x - 3)$",
      "$(x - 9)(x - 3)$",
      "$(x - 27)(x + 1)$",
      "$(x - 9)(x + 3)$",
      "$(x + 9)(x + 3)$"
    ],
    "answer": "④",
    "solution": "곱이 $-27$이고 합이 $-6$인 두 수는 $-9$와 $3$이므로 $x^2 - 6x - 27 = (x - 9)(x + 3)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 곱 조건으로 이차식을 인수분해하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "곱이 $-27$, 합이 $-6$인 두 정수를 찾는다.",
    "decisiveStep": "곱이 −27이고 합이 −6인 두 정수 −9,3을 찾아 이차식을 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "이차식 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-6x-27"
          }
        ],
        "goal": [
          {
            "term": "인수분해식"
          }
        ],
        "method": [
          {
            "term": "합곱인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_FACTOR_FORM",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-025"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 전개 계수 비교",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "계수 비교"
    ],
    "content": "$3x^2 + Bx - 8 = (3x + 2)(x + A)$일 때, 상수 $A, B$의 값은? [4점]",
    "choices": [
      "$A = -4, B = 10$",
      "$A = 4, B = -10$",
      "$A = -4, B = -14$",
      "$A = 4, B = 14$",
      "$A = -4, B = -10$"
    ],
    "answer": "⑤",
    "solution": "$(3x + 2)(x + A) = 3x^2 + (3A + 2)x + 2A$이므로\n$2A = -8 \\implies A = -4$, $B = 3(-4) + 2 = -10$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변을 전개해 상수항과 일차항 계수를 비교하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2A=-8$로 $A=-4$를 구하고 $B=3A+2$를 계산한다.",
    "decisiveStep": "인수분해의 항등식으로 해석할 때 상수항 2A=−8과 일차항 B=3A+2를 비교한다. 항등식 조건은 운영 확인 필요.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "인수분해 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(3x+2)(x+A)"
          }
        ],
        "goal": [
          {
            "term": "A,B"
          }
        ],
        "method": [
          {
            "term": "전개계수비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_COEFFICIENT",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-025"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 될 조건",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "다음 식이 완전제곱식이 되도록 $\\square$ 안에 알맞은 양수를 구하면? [4점]<br>$$16x^2 - \\square xy + 49y^2$$",
    "choices": [
      "$28$",
      "$36$",
      "$42$",
      "$56$",
      "$64$"
    ],
    "answer": "④",
    "solution": "$16x^2 - \\square xy + 49y^2 = (4x)^2 - \\square xy + (7y)^2$이므로\n$\\square = 2 \\times 4 \\times 7 = 56$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 공식 $(4x-7y)^2$의 가운데 항 계수를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2\\times 4\\times 7$을 계산해 양수 $\\square$를 구한다.",
    "decisiveStep": "제곱항의 제곱근 4x,7y의 곱을 두 배 하여 중간항의 양수 계수 56을 구한다.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_PERFECT_SQUARE",
      "templateKey": null,
      "why": "완전제곱식 가운데 항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "16x^2-□xy+49y^2"
          }
        ],
        "goal": [
          {
            "term": "양수□"
          }
        ],
        "method": [
          {
            "term": "완전제곱식공식"
          }
        ],
        "condition": [
          {
            "term": "양수조건"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_SQUARE_CONDITION",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-023"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 공식을 이용한 수의 계산",
    "category": "인수분해",
    "tags": [
      "인수분해 공식",
      "수의 계산"
    ],
    "content": "인수분해 공식을 이용하여 $103^2 - 6 \\times 103 + 9$를 계산하려고 할 때, 가장 편리한 인수분해 공식은? [3점]",
    "choices": [
      "$a^2 - 2ab + b^2 = (a - b)^2$",
      "$a^2 + 2ab + b^2 = (a + b)^2$",
      "$x^2 + (a + b)x + ab = (x + a)(x + b)$",
      "$a^2 - b^2 = (a + b)(a - b)$",
      "$acx^2 + (ad + bc)x + bd = (ax + b)(cx + d)$"
    ],
    "answer": "①",
    "solution": "$103^2 - 2 \\times 103 \\times 3 + 3^2 = (103 - 3)^2 = 100^2 = 10000$이므로 $a^2 - 2ab + b^2 = (a - b)^2$ 공식을 이용하는 것이 가장 편리하다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식의 구조 $103^2 - 2\\cdot 103\\cdot 3 + 3^2$에 맞는 완전제곱식 공식을 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$a=103, b=3$으로 치환해 대응하는 공식을 찾는다.",
    "decisiveStep": "103²−6×103+9를 (103−3)²으로 만드는 완전제곱 공식을 고른다.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_EVALUATION",
      "templateKey": null,
      "why": "수의 계산 공식 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "103^2-6*103+9"
          }
        ],
        "goal": [
          {
            "term": "인수분해공식"
          }
        ],
        "method": [
          {
            "term": "구조대응"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_NUMERICAL_FACTORIZATION_APPLICATION",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-026"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "넓이 타일 모델 인수분해와 둘레의 길이",
    "category": "인수분해",
    "tags": [
      "타일 넓이 모델",
      "둘레의 길이"
    ],
    "content": "한 변의 길이가 $x$인 정사각형 타일 $3$개를 가로로 놓고, 그 오른쪽에 긴 변을 세로로 둔 $x\\times1$ 타일 $2$개를 나란히 붙인다. 그 아래에는 $x\\times1$ 타일을 긴 변을 가로로 하여 한 줄에 $3$개씩 두 줄로 붙이고, 오른쪽 아래 빈 곳에는 $1\\times1$ 타일을 $2$개씩 두 줄로 붙인다. 새로 만든 직사각형의 둘레의 길이는? (단, $x>1$이다.) [4점]",
    "choices": [
      "$8x + 8$",
      "$4x + 4$",
      "$4x + 6$",
      "$6x + 8$",
      "$8x + 4$"
    ],
    "answer": "①",
    "solution": "직사각형의 전체 넓이는 $3x^2 + 8x + 4 = (3x + 2)(x + 2)$이다.\n따라서 새로 만든 직사각형의 가로와 세로의 길이는 각각 $3x + 2$, $x + 2$이므로\n둘레의 길이는 $2\\{(3x + 2) + (x + 2)\\} = 2(4x + 4) = 8x + 8$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "algebra_tile_rectangle_perimeter",
      "description": "넓이 x^2 타일 3개, x 타일 8개, 1 타일 4개를 이어 붙인 직사각형 넓이 모델",
      "labels": [
        "x",
        "1"
      ],
      "reason": "대수 타일 15개 직사각형 배열 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타일 넓이의 합을 크로스 인수분해해 두 변을 구한 뒤 둘레의 길이(2배)까지 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$3x^2+8x+4=(3x+2)(x+2)$로 가로·세로를 구하고 둘레 공식을 적용한다.",
    "decisiveStep": "타일 넓이 3x²+8x+4를 (3x+2)(x+2)로 인수분해하고 두 변으로 둘레 8x+8을 구한다.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "타일 직사각형 둘레"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "타일15개"
          }
        ],
        "goal": [
          {
            "term": "직사각형둘레"
          }
        ],
        "method": [
          {
            "term": "인수분해·둘레"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-020"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 뜻과 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이항 정리"
    ],
    "content": "다음에서 $x$에 대한 이차방정식인 것은? [3점]",
    "choices": [
      "$x^2 - 2x + 5 = \\dfrac{3}{x}$",
      "$3x^2 = 4x - 7$",
      "$x^3 + 2x^2 - 1 = x^3 + 2x^2$",
      "$2x^2 - 3x = 2x^2 + 5$",
      "$x^3 - 2x = x^2$"
    ],
    "answer": "②",
    "solution": "$3x^2 = 4x - 7 \\implies 3x^2 - 4x + 7 = 0$이므로 이차방정식이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수식·삼차식·이차항 소거 식을 제외하고 이차방정식을 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "이항 후 $ax^2+bx+c=0\\;(a\\ne 0)$ 꼴이 되는 식을 찾는다.",
    "decisiveStep": "각 등식을 이항·정리하여 영이 아닌 이차항을 갖는 다항방정식인지 판별한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개등식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식"
          }
        ],
        "method": [
          {
            "term": "이항정리"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION",
    "templateKey": "",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-029"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 해 확인",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "대입"
    ],
    "content": "다음에서 $[\\quad]$ 안의 수가 주어진 이차방정식의 해인 것은? [3점]",
    "choices": [
      "$(x - 3)(x + 5) = 0 \\quad [5]$",
      "$x^2 - 36 = 0 \\quad [-6]$",
      "$x^2 + 2x - 8 = 0 \\quad [-2]$",
      "$(x - 1)^2 = 9 \\quad [1]$",
      "$(x + 2)(x - 4) = 1 \\quad [-2]$"
    ],
    "answer": "②",
    "solution": "$x^2 - 36 = 0$에 $x = -6$을 대입하면 $(-6)^2 - 36 = 0$으로 참이 된다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 수를 대입해 등식이 성립하는 방정식을 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$[\\quad]$ 안의 수를 $x$에 대입해 참이 되는 것을 고른다.",
    "decisiveStep": "각 주어진 수를 방정식에 대입하여 등식이 성립하는지를 확인한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "해 대입 확인"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개방정식과수"
          }
        ],
        "goal": [
          {
            "term": "해인것"
          }
        ],
        "method": [
          {
            "term": "대입확인"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERIFY_ROOT_OF_QUADRATIC_EQUATION",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-030"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근 중 작은 근과 공통근",
    "category": "이차방정식",
    "tags": [
      "공통근",
      "근 대입"
    ],
    "content": "이차방정식 $x^2 + x - 12 = 0$의 두 근 중 작은 근이 이차방정식 $x^2 + kx - 12 = 0$의 한 근일 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-1$",
      "$0$",
      "$1$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$x^2 + x - 12 = (x + 4)(x - 3) = 0$이므로 두 근은 $x = -4$ 또는 $x = 3$이다.\n작은 근은 $x = -4$이므로 $x^2 + kx - 12 = 0$에 대입하면\n$(-4)^2 - 4k - 12 = 0 \\implies 4 - 4k = 0 \\implies k = 1$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 방정식의 두 근 중 작은 근을 택해 두 번째 방정식에 대입하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+4)(x-3)=0$에서 작은 근 $x=-4$를 대입해 $k$를 구한다.",
    "decisiveStep": "첫 방정식을 인수분해하여 작은 근 −4를 구한 뒤 둘째 방정식에 대입해 k=1을 얻는다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "작은 근 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+x-12=0"
          }
        ],
        "goal": [
          {
            "term": "상수k"
          }
        ],
        "method": [
          {
            "term": "인수분해·대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_SUBSTITUTION",
    "templateKey": "",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-031"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 갖는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "다음에서 중근을 갖는 이차방정식은? [3점]",
    "choices": [
      "$x(x - 8) = -16$",
      "$(x + 4)(x - 4) = 0$",
      "$4x^2 = 4x - 3$",
      "$9(x + 1)^2 = 4$",
      "$x^2 - 5x = -6$"
    ],
    "answer": "①",
    "solution": "$x(x - 8) = -16 \\implies x^2 - 8x + 16 = 0 \\implies (x - 4)^2 = 0$이므로 중근 $x = 4$를 갖는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변의 항을 이항해 정리한 뒤 완전제곱식이 되는 방정식을 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "모든 항을 좌변으로 이항해 완전제곱식 $=0$ 꼴을 찾는다.",
    "decisiveStep": "상수항을 이항하여 (x−4)²=0인 방정식을 찾아 중근을 판별한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 방정식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "중근"
          }
        ],
        "goal": [
          {
            "term": "이차방정식"
          }
        ],
        "method": [
          {
            "term": "이항·완전제곱식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_DOUBLE_ROOT_IDENTIFY",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-032"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "제곱근 풀이",
      "유리수 계수"
    ],
    "content": "이차방정식 $2(x + 5)^2 = 14$의 해가 $x = a \\pm \\sqrt{b}$일 때, $a + b$의 값은? (단, $a, b$는 유리수이다.) [3점]",
    "choices": [
      "$-12$",
      "$2$",
      "$3$",
      "$9$",
      "$12$"
    ],
    "answer": "②",
    "solution": "양변을 $2$로 나누면 $(x + 5)^2 = 7 \\implies x = -5 \\pm \\sqrt{7}$이다.\n따라서 $a = -5$, $b = 7$이므로 $a + b = -5 + 7 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 $2$로 나누고 제곱근으로 해를 구해 $a+b$를 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(x+5)^2=7$에서 $x=-5\\pm\\sqrt{7}$을 구한다.",
    "decisiveStep": "양변을 2로 나누고 제곱근을 취해 −5±√7을 얻은 뒤 a+b=2를 구한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "제곱근 해 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2(x+5)^2=14"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "제곱근풀이"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_SOLVE_QUADRATIC_VIA_COMPLETED_SQUARE_ROOT",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-033"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "소수 계수 이차방정식의 근의 공식",
    "category": "이차방정식",
    "tags": [
      "소수 계수",
      "근의 공식"
    ],
    "content": "이차방정식 $0.4x^2 - 0.6x + 0.1 = 0$의 해는? [4점]",
    "choices": [
      "$x = \\dfrac{-3 \\pm \\sqrt{5}}{4}$",
      "$x = \\dfrac{3 \\pm \\sqrt{13}}{4}$",
      "$x = \\dfrac{3 \\pm \\sqrt{5}}{2}$",
      "$x = \\dfrac{3 \\pm \\sqrt{5}}{4}$",
      "$x = \\dfrac{6 \\pm \\sqrt{5}}{8}$"
    ],
    "answer": "④",
    "solution": "양변에 $10$을 곱하면 $4x^2 - 6x + 1 = 0$이다.\n근의 공식에 대입하면 $x = \\dfrac{6 \\pm \\sqrt{36 - 16}}{8} = \\dfrac{6 \\pm 2\\sqrt{5}}{8} = \\dfrac{3 \\pm \\sqrt{5}}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변에 $10$을 곱해 정수 계수로 만든 뒤 근의 공식을 적용하고 약분하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$4x^2-6x+1=0$에 근의 공식을 적용해 $2$로 약분한다.",
    "decisiveStep": "소수 계수를 정수로 만든 뒤 근의 공식의 분자·판별식·분모를 계산하고 근호를 정리한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_QUADRATIC_FORMULA",
      "templateKey": null,
      "why": "소수 계수 근의 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "0.4x^2-0.6x+0.1=0"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "10곱하기·근의공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "",
    "templateKey": "",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-035"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식과 계수 구하기",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "미정계수"
    ],
    "content": "이차방정식 $3x^2 - 7x + p = 0$의 해가 $x = \\dfrac{q \\pm \\sqrt{61}}{6}$일 때, 유리수 $p, q$의 값은? [4점]",
    "choices": [
      "$p = 1, q = 7$",
      "$p = -1, q = -7$",
      "$p = -2, q = 7$",
      "$p = 1, q = -7$",
      "$p = -1, q = 7$"
    ],
    "answer": "⑤",
    "solution": "근의 공식에 대입하면 $x = \\dfrac{7 \\pm \\sqrt{49 - 12p}}{6}$이다.\n주어진 해와 비교하면 $q = 7$, $49 - 12p = 61 \\implies -12p = 12 \\implies p = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식의 분자와 근호 안을 비교해 $p, q$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{7\\pm\\sqrt{49-12p}}{6}$과 주어진 해를 비교한다.",
    "decisiveStep": "근의 공식 (7±√(49−12p))/6과 제시된 근을 비교하여 q=7,p=−1을 결정한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_QUADRATIC_FORMULA",
      "templateKey": null,
      "why": "근의 공식 p, q"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-7x+p=0"
          }
        ],
        "goal": [
          {
            "term": "p,q"
          }
        ],
        "method": [
          {
            "term": "근의공식비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "",
    "templateKey": "",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-035"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "나이 차와 곱 이차방정식 활용",
    "category": "이차방정식의 활용",
    "tags": [
      "나이 활용",
      "이차방정식 활용"
    ],
    "content": "은우와 동생의 나이의 차는 $6$살이다. 두 사람의 나이의 곱이 $187$일 때, 은우의 나이는? (단, 은우의 나이 $>$ 동생의 나이) [4점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "④",
    "solution": "동생의 나이를 $x$살 $(x > 0)$이라 하면 은우의 나이는 $(x + 6)$살이다.\n$x(x + 6) = 187 \\implies x^2 + 6x - 187 = 0 \\implies (x - 11)(x + 17) = 0$\n$x > 0$이므로 동생은 $11$살, 은우는 $11 + 6 = 17$살이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나이 차와 곱 방정식을 풀어 동생 나이를 구한 뒤 은우의 나이를 구하는 활용 문항이다.",
    "level": "중",
    "primaryMethod": "$x(x+6)=187$을 풀어 $x=11$을 구하고 $x+6$을 계산한다.",
    "decisiveStep": "동생 나이를 x로 두어 x(x+6)=187을 세우고 양의 근 11에 6을 더한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "나이 차 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "나이차6"
          },
          {
            "term": "곱187"
          }
        ],
        "goal": [
          {
            "term": "은우나이"
          }
        ],
        "method": [
          {
            "term": "이차방정식활용"
          }
        ],
        "condition": [
          {
            "term": "x>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_EQUATION_WORD_PROBLEM_QUANTITY",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
    "subUnit": "이차방정식의 활용",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-037"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 뜻과 판별",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수의 뜻",
      "보기 판별"
    ],
    "content": "다음 &lt;보기&gt;에서 $y$가 $x$에 대한 이차함수인 것을 모두 찾으면? [4점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>&lt;보기&gt;</div>ㄱ. $y = 2(x - 1)^2 - 2x^2$<br>ㄴ. $y = -x^2 + 5x - 3$<br>ㄷ. $y = (x + 2)(3 - x)$<br>ㄹ. $y = \\dfrac{4}{x^2} + 3x$</div>",
    "choices": [
      "ㄴ",
      "ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "• ㄱ. $y = 2x^2 - 4x + 2 - 2x^2 = -4x + 2$ (일차함수)\n• ㄴ. $y = -x^2 + 5x - 3$ (이차함수)\n• ㄷ. $y = -x^2 + x + 6$ (이차함수)\n• ㄹ. 분모에 $x^2$이 있으므로 이차함수가 아니다.\n따라서 이차함수인 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$ 소거와 분수식 함정을 피해 이차함수만을 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 정리해 $y=ax^2+bx+c\\;(a\\ne 0)$ 꼴을 고른다.",
    "decisiveStep": "함수식을 전개하고 이차항이 소거되는지와 분모에 변수가 남는지 확인한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "이차함수 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기4개식"
          }
        ],
        "goal": [
          {
            "term": "이차함수인것"
          }
        ],
        "method": [
          {
            "term": "전개판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_DEFINITION_POLYNOMIAL",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-043"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 함숫값 판별",
    "category": "이차함수의 그래프",
    "tags": [
      "함숫값",
      "계산"
    ],
    "content": "이차함수 $f(x) = -x^2 + 3x + 2$에 대하여 다음 함숫값 중에서 <strong>옳지 않은</strong> 것은? [3점]",
    "choices": [
      "$f(-2) = -8$",
      "$f(2) = 2$",
      "$f(-1) = -2$",
      "$f(0) = 2$",
      "$f(1) = 4$"
    ],
    "answer": "②",
    "solution": "$f(2) = -(2)^2 + 3(2) + 2 = -4 + 6 + 2 = 4 \\ne 2$이므로 옳지 않은 것은 $f(2) = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 $x$값을 대입해 잘못 계산된 함숫값을 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 $x$값을 $f(x)$에 차례로 대입해 확인한다.",
    "decisiveStep": "각 x를 함수식에 대입하여 제시된 함숫값과 비교한다. 현행 중3 소단원 바인딩은 별도 필요.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VALUE",
      "templateKey": null,
      "why": "함숫값 옳지 않은 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=-x^2+3x+2"
          }
        ],
        "goal": [
          {
            "term": "옳지않은함숫값"
          }
        ],
        "method": [
          {
            "term": "대입확인"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_FUNCTION_VALUE_DIRECT",
    "problemTypeKey": "PT_FUNCTION_VALUE",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-044"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2 그래프의 성질",
    "category": "이차함수의 그래프",
    "tags": [
      "이차함수 성질",
      "기본형"
    ],
    "content": "다음에서 이차함수 $y = 4x^2$의 그래프에 대한 설명으로 <strong>옳은</strong> 것은? [3점]",
    "choices": [
      "$x$축에 대하여 대칭인 포물선이다.",
      "축의 방정식은 $y = 0$이다.",
      "원점을 꼭짓점으로 하고 아래로 볼록하다.",
      "$y = 6x^2$의 그래프보다 폭이 좁다.",
      "$y = -4x^2$의 그래프와 $y$축에 대하여 대칭이다."
    ],
    "answer": "③",
    "solution": "$y = 4x^2$은 $a = 4 > 0$이므로 원점을 꼭짓점으로 하고 아래로 볼록한 포물선이다.\n• $y$축 대칭이며 축의 방정식은 $x = 0$이다.\n• $|4| < |6|$이므로 $y = 6x^2$보다 폭이 넓다.\n• $y = -4x^2$과는 $x$축에 대하여 대칭이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=4x^2$의 꼭짓점, 볼록 방향, 대칭축, 폭을 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$a=4>0$의 성질을 선지별로 확인한다.",
    "decisiveStep": "a=4의 부호·절댓값으로 꼭짓점, 대칭축, 개구 방향과 폭을 판단한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "기본형 옳은 설명"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=4x^2"
          }
        ],
        "goal": [
          {
            "term": "옳은설명"
          }
        ],
        "method": [
          {
            "term": "성질판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-045"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선의 평행이동 식 구하기",
    "category": "이차함수의 그래프",
    "tags": [
      "평행이동",
      "표준형"
    ],
    "content": "이차함수 $y = -\\dfrac{1}{3}x^2$의 그래프를 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $-3$만큼 평행이동한 그래프의 식은? [3점]",
    "choices": [
      "$y = -\\dfrac{1}{3}(x + 4)^2 - 3$",
      "$y = \\dfrac{1}{3}(x - 4)^2 - 3$",
      "$y = -\\dfrac{1}{3}(x - 4)^2 + 3$",
      "$y = -\\dfrac{1}{3}(x - 4)^2 - 3$",
      "$y = -3(x - 4)^2 - 3$"
    ],
    "answer": "④",
    "solution": "$y = -\\dfrac{1}{3}x^2$을 $x$축 방향으로 $4$만큼, $y$축 방향으로 $-3$만큼 평행이동하면 $y = -\\dfrac{1}{3}(x - 4)^2 - 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 방향에 맞는 표준형 식을 작성하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(x-4)^2$과 $-3$을 평행이동 공식에 대입한다.",
    "decisiveStep": "오른쪽으로 4, 아래로 3 이동한 값을 x−4와 상수항 −3으로 반영한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-1/3x^2"
          },
          {
            "term": "이동(4,-3)"
          }
        ],
        "goal": [
          {
            "term": "평행이동식"
          }
        ],
        "method": [
          {
            "term": "평행이동공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_FORMULA",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-049"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프 개형에서 표준형 계수 부호 판별",
    "category": "이차함수의 그래프",
    "tags": [
      "부호 판별",
      "꼭짓점"
    ],
    "content": "이차함수 $y = a(x - p)^2 + q$의 그래프가 오른쪽 그림과 같이 위로 볼록하고 꼭짓점이 제$1$사분면 위에 있을 때, 상수 $a, p, q$의 부호를 바르게 구한 것은? [4점]",
    "choices": [
      "$a < 0,\\; p > 0,\\; q > 0$",
      "$a < 0,\\; p > 0,\\; q < 0$",
      "$a < 0,\\; p < 0,\\; q > 0$",
      "$a > 0,\\; p > 0,\\; q > 0$",
      "$a > 0,\\; p < 0,\\; q < 0$"
    ],
    "answer": "①",
    "solution": "포물선이 위로 볼록하므로 $a < 0$이고, 꼭짓점 $(p, q)$가 제$1$사분면 위에 있으므로 $p > 0$, $q > 0$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_vertex_q1_downward",
      "description": "위로 볼록하고 꼭짓점이 제1사분면에 위치한 포물선 y=a(x-p)^2+q",
      "labels": [
        "O",
        "x",
        "y"
      ],
      "reason": "사분면 위 꼭짓점과 볼록 방향 판별용 포물선 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "볼록 방향과 꼭짓점의 사분면으로부터 $a, p, q$의 부호를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "위로 볼록($a<0$)과 제1사분면 꼭짓점($p>0, q>0$)을 읽는다.",
    "decisiveStep": "위로 볼록한 개구 방향에서 a<0, 제1사분면 꼭짓점에서 p>0,q>0을 읽는다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "표준형 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "위로볼록·제1사분면꼭짓점"
          }
        ],
        "goal": [
          {
            "term": "a,p,q부호"
          }
        ],
        "method": [
          {
            "term": "개형부호판독"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS_READ",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_COEFFICIENT_SIGNS",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-048"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동 후 계수 곱 구하기",
    "category": "이차함수의 그래프",
    "tags": [
      "평행이동",
      "계수의 곱"
    ],
    "content": "이차함수 $y = a(x - 6)^2 - 5$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $8$만큼 평행이동하였더니 이차함수 $y = -\\dfrac{3}{2}(x + b)^2 + c$의 그래프가 되었다. 이때 상수 $a, b, c$에 대하여 $abc$의 값은? [4점]",
    "choices": [
      "$6$",
      "$12$",
      "$18$",
      "$24$",
      "$30$"
    ],
    "answer": "③",
    "solution": "$y = a(x - 6)^2 - 5$를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $8$만큼 평행이동하면\n$y = a(x - 6 + 2)^2 - 5 + 8 = a(x - 4)^2 + 3$\n이 식이 $y = -\\dfrac{3}{2}(x + b)^2 + c$와 일치하므로 $a = -\\dfrac{3}{2}$, $b = -4$, $c = 3$이다.\n따라서 $abc = \\left(-\\dfrac{3}{2}\\right) \\times (-4) \\times 3 = 18$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 부호와 $(x+b)^2$ 꼴의 $b$ 부호를 정확히 맞춰 $abc$를 계산하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "평행이동 식 $a(x-4)^2+3$을 $-\\frac{3}{2}(x+b)^2+c$와 비교해 $a, b, c$를 구한다.",
    "decisiveStep": "꼭짓점 (6,−5)을 (4,3)으로 이동하고 같은 이차항계수를 유지해 abc를 계산한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 계수 곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평행이동(-2,8)"
          }
        ],
        "goal": [
          {
            "term": "abc"
          }
        ],
        "method": [
          {
            "term": "표준형이동·비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_DISPLACEMENT",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-049"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "삼각형 넓이 인수분해와 높이 구하기",
    "category": "인수분해",
    "tags": [
      "서술형",
      "삼각형 넓이",
      "인수분해"
    ],
    "content": "오른쪽 그림과 같이 밑변의 길이가 $2x - 8$인 삼각형의 넓이가 $x^2 + 2x - 24$일 때, 이 삼각형의 높이를 구하는 풀이 과정과 답을 쓰시오. (단, $x > 4$) [4점]",
    "choices": [],
    "answer": "$x + 6$",
    "solution": "삼각형의 높이를 $h$라 하면 삼각형의 넓이 공식에 의해\n$\\dfrac{1}{2} \\times (2x - 8) \\times h = x^2 + 2x - 24$\n$(x - 4)h = (x - 4)(x + 6)$\n$x > 4$이므로 구하는 삼각형의 높이는 $x + 6$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "triangle_base_area_polynomial",
      "description": "밑변의 길이가 2x-8이고 넓이가 x^2+2x-24인 삼각형 도형",
      "labels": [
        "2x-8"
      ],
      "reason": "밑변 다항식이 표기된 삼각형 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 공식의 $\\frac{1}{2}$을 처리하고 이차식을 인수분해해 높이를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{2}(2x-8)h=(x-4)h$와 $(x-4)(x+6)$을 비교한다.",
    "decisiveStep": "넓이 다항식을 (x−4)(x+6)으로 인수분해하고 양의 밑변의 절반 x−4를 나눈다.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "삼각형 높이 인수분해"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "밑변2x-8"
          },
          {
            "term": "넓이x^2+2x-24"
          }
        ],
        "goal": [
          {
            "term": "높이"
          }
        ],
        "method": [
          {
            "term": "넓이공식·인수분해"
          }
        ],
        "condition": [
          {
            "term": "x>4"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-027"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차 공식을 이용한 두 정사각형의 둘레 합",
    "category": "인수분해",
    "tags": [
      "서술형",
      "합차 공식",
      "정사각형"
    ],
    "content": "오른쪽 그림과 같이 한 변의 길이가 각각 $x, y$ ($x > y$)인 두 정사각형이 있다. 두 정사각형의 한 변의 길이의 차 $x - y = 4$이고, 넓이의 차가 $72$일 때, 두 정사각형의 둘레의 길이의 합을 구하는 풀이 과정과 답을 쓰시오. [4점]",
    "choices": [],
    "answer": "$72$",
    "solution": "두 정사각형의 넓이의 차가 $72$이므로 $x^2 - y^2 = 72$이다.\n합차 공식을 이용해 인수분해하면 $(x + y)(x - y) = 72$이다.\n$x - y = 4$를 대입하면 $4(x + y) = 72 \\implies x + y = 18$이다.\n따라서 두 정사각형의 둘레의 길이의 합은 $4x + 4y = 4(x + y) = 4 \\times 18 = 72$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "two_squares_side_x_y",
      "description": "한 변의 길이가 각각 x, y (x>y)인 두 정사각형 도형",
      "labels": [
        "x",
        "y"
      ],
      "reason": "한 변 x, y 두 정사각형 비교 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식으로 $x+y$를 구한 뒤 두 정사각형의 둘레 합 $4(x+y)$까지 역산하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$x^2-y^2=(x+y)(x-y)=72$에서 $x+y=18$을 구하고 $4(x+y)$를 계산한다.",
    "decisiveStep": "넓이 차를 (x+y)(x−y)로 인수분해하여 x+y=18을 얻고 네 배 한다.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_DIFFERENCE_OF_SQUARES",
      "templateKey": null,
      "why": "합차 공식 둘레 합"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "x-y=4"
          },
          {
            "term": "넓이차72"
          }
        ],
        "goal": [
          {
            "term": "둘레합"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          }
        ],
        "condition": [
          {
            "term": "x>y"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "subUnit": "인수분해",
    "standardUnit": "다항식의 곱셈과 인수분해",
    "standardUnitOrder": 2,
    "rpmPrimaryRecordId": "M3-RPM-027"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식 정리와 계수 합·해 구하기",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "인수분해 풀이"
    ],
    "content": "이차방정식 $3x^2 - 11x = 2x^2 - 24$를 $x^2 + ax + b = 0$의 꼴로 나타낼 때, 상수 $a, b$에 대하여 $a + b$의 값을 구하고 $x^2 + ax + b = 0$의 해를 구하는 풀이 과정과 답을 쓰시오. [4점]",
    "choices": [],
    "answer": "$a + b = 13$, $x = 3$ 또는 $x = 8$",
    "solution": "우변의 항을 모두 좌변으로 이항하면 $x^2 - 11x + 24 = 0$이다.\n따라서 $a = -11$, $b = 24$이므로 $a + b = -11 + 24 = 13$이다.\n$(x - 3)(x - 8) = 0$이므로 해는 $x = 3$ 또는 $x = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 일반형으로 정리해 $a+b$와 두 근을 모두 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "이항 정리로 $a, b$를 구하고 인수분해로 해를 구한다.",
    "decisiveStep": "이항하여 x²−11x+24=0으로 만들고 (x−3)(x−8)=0에서 두 근을 구한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "정리와 해 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "3x^2-11x=2x^2-24"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          },
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "이항·인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_ZERO_PRODUCT_SOLVE",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ZERO_PRODUCT",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-032"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "연속하는 두 홀수 근의 제곱 차 조건",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "연속하는 홀수",
      "근과 계수"
    ],
    "content": "이차방정식 $x^2 + ax + b = 0$이 다음 조건을 모두 만족시킬 때, 상수 $a, b$의 값을 구하는 풀이 과정과 답을 쓰시오. [5점]<br><div class='note-box'>(가) 자연수 중 연속하는 두 홀수를 근으로 갖는다.<br>(나) 두 근의 제곱의 차는 $48$이다.</div>",
    "choices": [],
    "answer": "$a = -24$, $b = 143$",
    "solution": "연속하는 두 홀수를 $n$, $n + 2$ ($n$은 자연수)라 하면 두 근의 제곱의 차가 $48$이므로\n$(n + 2)^2 - n^2 = 48 \\implies 4n + 4 = 48 \\implies 4n = 44 \\implies n = 11$\n따라서 두 근은 $11$과 $13$이다.\n$(x - 11)(x - 13) = x^2 - 24x + 143 = 0$이므로 $a = -24$, $b = 143$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속하는 두 홀수의 제곱의 차로 두 근을 구한 뒤 이차방정식을 전개해 계수를 결정하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$(n+2)^2-n^2=48$로 두 근 $11, 13$을 구해 $(x-11)(x-13)=0$을 전개한다.",
    "decisiveStep": "연속 홀수 n,n+2의 제곱차 48로 n=11을 구한 뒤 (x−11)(x−13)을 전개해 계수를 복원한다.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "연속 홀수 근 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "연속두홀수근"
          },
          {
            "term": "제곱차48"
          }
        ],
        "goal": [
          {
            "term": "a,b"
          }
        ],
        "method": [
          {
            "term": "근구하기·식전개"
          }
        ],
        "condition": [
          {
            "term": "자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_QUADRATIC_EQUATION",
    "templateKey": "",
    "subUnit": "이차방정식",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 3,
    "rpmPrimaryRecordId": "M3-RPM-037"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "여러 이차함수의 볼록 방향·대칭·폭 비교",
    "category": "이차함수의 그래프",
    "tags": [
      "서술형",
      "그래프 성질",
      "폭과 대칭"
    ],
    "content": "아래의 이차함수에 대하여 (1), (2), (3)을 구하는 풀이 과정과 답을 쓰시오. [4점]<br><div class='note-box'>(ㄱ) $y = -\\dfrac{9}{2}x^2$ &emsp; (ㄴ) $y = \\dfrac{3}{5}x^2$ &emsp; (ㄷ) $y = 6x^2$<br>(ㄹ) $y = -\\dfrac{1}{2}x^2$ &emsp; (ㅁ) $y = \\dfrac{5}{2}x^2$ &emsp; (ㅂ) $y = -\\dfrac{3}{5}x^2$</div>(1) 그래프가 아래로 볼록한 것을 모두 고르시오.<br>(2) 그래프가 $x$축에 대하여 대칭인 것끼리 짝 지으시오.<br>(3) 그래프의 폭이 가장 넓은 것을 고르시오.",
    "choices": [],
    "answer": "(1) ㄴ, ㄷ, ㅁ  (2) ㄴ과 ㅂ  (3) ㄹ",
    "solution": "(1) $x^2$의 계수가 양수이면 아래로 볼록하므로 ㄴ, ㄷ, ㅁ이다.\n(2) $x$축에 대하여 대칭인 두 이차함수는 $x^2$의 계수의 절댓값이 같고 부호가 반대이므로 ㄴ과 ㅂ이다.\n(3) $x^2$의 계수의 절댓값이 가장 작을수록 폭이 넓으므로 $\\left|-\\dfrac{1}{2}\\right| = \\dfrac{1}{2}$이 가장 작은 ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6개 이차함수의 계수 부호와 절댓값 크기를 비교해 세 소문항에 답하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "계수의 부호(볼록 방향), 절댓값과 부호 반대($x$축 대칭), 절댓값 최솟값(가장 넓은 폭)을 비교한다.",
    "decisiveStep": "이차항계수의 부호로 개구 방향, 반대 부호·같은 절댓값으로 x축 대칭, 절댓값 최소로 폭을 비교한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "기본형 종합 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_25",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "6개이차함수"
          }
        ],
        "goal": [
          {
            "term": "아래볼록·대칭짝·가장넓은것"
          }
        ],
        "method": [
          {
            "term": "계수부호·절댓값"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_PROPERTIES_STATEMENTS",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-045"
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "대칭이동 후 평행이동한 식과 꼭짓점",
    "category": "이차함수의 그래프",
    "tags": [
      "서술형",
      "대칭이동",
      "평행이동"
    ],
    "content": "이차함수 $y = -4x^2$의 그래프와 $x$축에 대하여 대칭인 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $7$만큼 평행이동한 그래프의 식을 구하고 이 그래프의 꼭짓점의 좌표를 구하는 풀이 과정과 답을 쓰시오. [4점]",
    "choices": [],
    "answer": "그래프의 식: $y = 4(x + 3)^2 + 7$, 꼭짓점의 좌표: $(-3, 7)$",
    "solution": "$y = -4x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = 4x^2$이다.\n이를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $7$만큼 평행이동하면 $y = 4(x + 3)^2 + 7$이다.\n따라서 꼭짓점의 좌표는 $(-3, 7)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭이동과 평행이동을 차례로 적용해 식과 꼭짓점을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y=4x^2$을 구한 뒤 평행이동 공식에 대입한다.",
    "decisiveStep": "x축 대칭으로 이차항계수 부호를 바꾼 뒤 왼쪽 3·위쪽 7 이동을 식과 꼭짓점에 반영한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "대칭·평행이동 서술형"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_VERTICAL_TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_26",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=-4x^2"
          },
          {
            "term": "대칭·이동(-3,7)"
          }
        ],
        "goal": [
          {
            "term": "식과꼭짓점"
          }
        ],
        "method": [
          {
            "term": "대칭·평행이동"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_TRANSLATION_REFLECTION",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-049"
  },
  {
    "id": 27,
    "sourceQid": "27",
    "sourceQuestionNo": "27",
    "displayNo": "27",
    "sourceOrdinal": 27,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "축의 방정식과 y축 교점 조건",
    "category": "이차함수의 그래프",
    "tags": [
      "서술형",
      "축의 방정식",
      "y절편"
    ],
    "content": "이차함수 $y = 2(x + p)^2 - q$의 그래프가 직선 $x = -4$를 축으로 하고, 이차함수 $y = 3(x - 2)^2 + 5$의 그래프와 $y$축에서 만날 때, 상수 $p, q$에 대하여 $p + q$의 값을 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$19$",
    "solution": "$y = 2(x + p)^2 - q$의 축의 방정식은 $x = -p$이므로 $-p = -4 \\implies p = 4$이다.\n$y = 3(x - 2)^2 + 5$의 그래프가 $y$축과 만나는 점은 $x = 0$일 때 $y = 3(0 - 2)^2 + 5 = 17$, 즉 $(0, 17)$이다.\n$y = 2(x + 4)^2 - q$의 그래프도 점 $(0, 17)$을 지나므로\n$17 = 2(0 + 4)^2 - q = 32 - q \\implies q = 15$\n따라서 $p + q = 4 + 15 = 19$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축의 방정식 부호와 $y$축 교점 조건을 연립해 $p, q$를 구하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "축 $x=-p=-4$로 $p=4$를 구하고 $y$절편 $(0,17)$을 대입해 $q$를 구한다.",
    "decisiveStep": "축 x=−4에서 p=4를 구하고 다른 포물선의 y절편 17을 대입하여 q=15를 결정한다.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "축과 y축 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "PENDING_23_MS_1F_U2_27",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "축x=-4"
          },
          {
            "term": "y축교점"
          }
        ],
        "goal": [
          {
            "term": "p+q"
          }
        ],
        "method": [
          {
            "term": "축·y절편대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_VERTEX_FORM_COEFFICIENT",
    "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
    "subUnit": "이차함수의 그래프",
    "standardUnit": "이차함수와 그래프",
    "standardUnitOrder": 4,
    "rpmPrimaryRecordId": "M3-RPM-054"
  }
];
