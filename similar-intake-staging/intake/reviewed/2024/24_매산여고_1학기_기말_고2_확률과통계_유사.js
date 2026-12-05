/* 2024학년도 매산여고 고2 1학기 기말고사 확률과 통계 유사시험지 */
window.examTitle = "24_매산여고_1학기_기말_고2_확률과통계_유사";
window.examDisplayTitle = "24_매산여고_1학기_기말_고2_확률과통계_유사";
window.examMeta = {
  "stem": "24_매산여고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/24_매산여고_1학기_기말_고2_확률과통계.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 95.8,
  "generatedAt": "2026-11-22"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_REPEATED_PERMUTATION_EQUATION",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "중복·원순열"
    ],
    "content": "${}_{n}\\Pi_{3} = 125$일 때, 자연수 $n$의 값을 구하면? [3.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} {}_{n}\\Pi_{3} &= n^3 = 125 = 5^3 \\\\ \\therefore n &= 5 \\end{aligned}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중복순열 공식 n^3=125를 바로 풀어 n=5를 찾는 기초 문항이다",
    "level": "하",
    "primaryMethod": "중복순열 공식 nΠ3=n^3=125에서 자연수 n=5를 구한다",
    "decisiveStep": "n^3 = 125 = 5^3 적용",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "중복순열 정의의 단순 방정식 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "방정식",
            "src": "stem"
          },
          {
            "term": "자연수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "중복순열",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_IDENTICAL_TO_DISTINCT_NONEMPTY",
    "category": "순열과 조합 > 중복조합",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "중복조합",
      "중복을 허용한 선택"
    ],
    "content": "같은 종류의 사탕 10개를 서로 다른 3개의 주머니 A, B, C에 남김없이 나누어 담으려고 한다. 각 주머니에 적어도 1개의 사탕을 나누어 담는 경우의 수는? (단, 주머니는 서로 구별한다.) [3.5점]",
    "choices": [
      "$36$",
      "$28$",
      "$45$",
      "$55$",
      "$66$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} x+y+z &= 10 \\quad (x, y, z \\ge 1) \\\\ x'+y'+z' &= 7 \\quad (x'=x-1\\ge 0,; y'=y-1\\ge 0,; z'=z-1\\ge 0) \\\\ {}_{3}\\mathrm{H}_{7} &= {}_{3+7-1}\\mathrm{C}_{7} = {}_{9}\\mathrm{C}_{2} = \\dfrac{9\\times 8}{2} = 36 \\end{aligned}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중복조합 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최소 1개 조건을 사전 배분 1개씩으로 처리해 3H7을 계산하는 기본 중복조합 문항이다",
    "level": "하",
    "primaryMethod": "각 주머니에 1개씩 먼저 배분해 남은 7개를 3개 주머니에 중복조합 3H7=C(9,2)=36으로 나눈다",
    "decisiveStep": "자연수 해 x+y+z=10을 음이 아닌 정수해 x'+y'+z'=7로 치환",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "같은 대상을 서로 다른 상자에 최소 1개씩 분배"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정수해",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "중복조합",
            "src": "stem"
          },
          {
            "term": "치환",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "적어도",
            "src": "stem"
          },
          {
            "term": "구별가능",
            "src": "stem"
          },
          {
            "term": "구별불가",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_FIND_N_THEN_COEFF",
    "category": "이항정리 > 이항정리",
    "tags": [
      "경우의 수",
      "이항정리",
      "특정 항의 계수"
    ],
    "content": "다항식 $(1+x)^n$의 전개식에서 $x^2$의 계수가 $21$일 때, $x^3$의 계수를 구하면? (단, $n$은 자연수이다.) [3.6점]",
    "choices": [
      "$20$",
      "$28$",
      "$30$",
      "$35$",
      "$42$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} {}_{n}\\mathrm{C}_{2} &= \\dfrac{n(n-1)}{2} = 21 \\implies n(n-1) = 42 = 7\\times 6 \\implies n = 7 \\\\ {}_{7}\\mathrm{C}_{3} &= \\dfrac{7\\times 6\\times 5}{6} = 35 \\end{aligned}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항정리 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합 방정식 C(n,2)=21로 n=7을 먼저 구하고 C(7,3)을 계산하는 2단계 기본 문항이다",
    "level": "하",
    "primaryMethod": "C(n,2)=21에서 n=7을 구한 뒤 x^3의 계수 C(7,3)=35를 계산한다",
    "decisiveStep": "n(n-1)=42에서 자연수 n=7 도출",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항계수 조건으로 차수 n 결정 후 다른 항 계수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem"
          },
          {
            "term": "계수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이항정리",
            "src": "stem"
          },
          {
            "term": "이차방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CIRCULAR_ALTERNATING_SEATING",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "중복·원순열"
    ],
    "content": "남학생 4명과 여학생 4명이 원형의 탁자에 둘러앉을 때, 남학생과 여학생이 교대로 앉는 경우의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.) [3.6점]",
    "choices": [
      "$72$",
      "$144$",
      "$288$",
      "$576$",
      "$720$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} \\text{남학생 4명 원순열: } & (4-1)! = 3! = 6 \\\\ \\text{남학생 사이 4자리에 여학생 4명 배열: } & 4! = 24 \\\\ \\therefore 6\\times 24 &= 144 \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 집단을 원순열로 고정한 뒤 나머지 집단을 직순열로 끼워 넣는 표준 원순열 문항이다",
    "level": "하",
    "primaryMethod": "남학생 4명을 원순열 (4-1)!=6으로 배치한 뒤 사이 4자리에 여학생 4명을 4!=24로 배열해 144를 구한다",
    "decisiveStep": "기준 원순열 (4-1)!과 고정된 빈자리 직순열 4!의 곱",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "원순열과 교대 배열의 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "배치",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "원순열",
            "src": "stem"
          },
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "교대",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_COMBINATION_DIFFERENT_COLOR",
    "category": "확률의 뜻과 활용 > 확률의 기본",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "흰 공 4개와 검은 공 5개가 들어 있는 주머니가 있다. 이 주머니에서 임의로 2개의 공을 동시에 꺼낼 때, 꺼낸 2개의 공의 색이 서로 다를 확률은? [3.7점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{5}{9}$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} \\text{전체 경우의 수} &= {}_{9}\\mathrm{C}_{2} = 36 \\\\ \\text{서로 다른 색을 꺼내는 경우의 수} &= {}_{4}\\mathrm{C}_{1}\\times {}_{5}\\mathrm{C}_{1} = 20 \\\\ \\therefore P &= \\dfrac{20}{36} = \\dfrac{5}{9} \\end{aligned}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "흰 공과 검은 공에서 각각 1개씩 뽑는 조합의 비를 계산하는 기본 확률 문항이다",
    "level": "하",
    "primaryMethod": "전체 C(9,2)=36가지 중 흰 공 1개와 검은 공 1개를 고르는 C(4,1)C(5,1)=20가지의 비율 5/9를 구한다",
    "decisiveStep": "(C(4,1)·C(5,1)) / C(9,2) = 20/36 = 5/9",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "조합을 이용한 서로 다른 색 추출 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표본공간",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "수학적확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_PROBABILITY_DIFFERENCE_SET",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건"
    ],
    "content": "두 사건 $A, B$에 대하여 $P(A)=\\dfrac{2}{5}$, $P(A\\cup B)=\\dfrac{5}{6}$일 때, $P(B\\cap A^C)$의 값을 구하면? [3.7점]",
    "choices": [
      "$\\dfrac{11}{30}$",
      "$\\dfrac{13}{30}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{17}{30}$",
      "$\\dfrac{19}{30}$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} B\\cap A^C &= (A\\cup B)\\setminus A, \\quad A\\subset (A\\cup B) \\\\ P(B\\cap A^C) &= P(A\\cup B) - P(A) \\\\ &= \\dfrac{5}{6} - \\dfrac{2}{5} = \\dfrac{25-12}{30} = \\dfrac{13}{30} \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "P(B∩A^C)가 합집합 확률에서 P(A)를 뺀 값과 같음을 집합 포함관계로 파악하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "차사건 B∩A^C를 (A∪B)\\A로 변형해 P(A∪B)-P(A)=13/30을 계산한다",
    "decisiveStep": "P(B∩A^C) = P(A∪B) - P(A) 관계식 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "합집합과 차집합의 확률 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합집합",
            "src": "stem"
          },
          {
            "term": "여집합",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률의덧셈정리",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_TWO_DICE_SUM_MULTIPLE",
    "category": "확률의 뜻과 활용 > 확률의 기본",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "서로 다른 두 개의 주사위를 동시에 던질 때, 나오는 두 눈의 수의 합이 $4$의 배수일 확률은? [3.7점]",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{7}{36}$",
      "$\\dfrac{2}{9}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{5}{18}$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} \\text{두 눈의 합이 } 4: &; (1,3), (2,2), (3,1) \\quad (3\\text{가지}) \\\\ \\text{두 눈의 합이 } 8: &; (2,6), (3,5), (4,4), (5,3), (6,2) \\quad (5\\text{가지}) \\\\ \\text{두 눈의 합이 } 12: &; (6,6) \\quad (1\\text{가지}) \\\\ \\therefore P &= \\dfrac{3+5+1}{36} = \\dfrac{9}{36} = \\dfrac{1}{4} \\end{aligned}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합의 범위 2~12에서 4의 배수(4, 8, 12)가 되는 순서쌍을 직접 세어 약분하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "두 주사위 눈의 합이 4, 8, 12인 순서쌍 3+5+1=9가지를 전체 36가지로 나누어 1/4을 구한다",
    "decisiveStep": "합이 4, 8, 12인 세 배반 사건의 순서쌍을 빠짐없이 열거",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "두 주사위 순서쌍 열거를 통한 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표본공간",
            "src": "stem"
          },
          {
            "term": "배수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "수학적확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "합의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "구별가능",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_ADJACENT_AND_NONADJACENT_LINE",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "일렬 배열"
    ],
    "content": "3학년 학생 2명과 2학년 학생 3명, 1학년 학생 2명이 일렬로 서서 사진을 찍으려고 한다. 3학년 학생 2명은 서로 이웃하고, 1학년 학생 2명은 서로 이웃하지 않게 서는 경우의 수는? [3.8점]",
    "choices": [
      "$960$",
      "$720$",
      "$840$",
      "$1080$",
      "$1200$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} \\text{3학년 2명을 한 묶음으로 두고 2학년 3명과 배열: } & 4!\\times 2! = 48 \\\\ \\text{배열된 4개 사이 및 양 끝 5자리에 1학년 2명 배치: } & {}_{5}\\mathrm{P}_{2} = 5\\times 4 = 20 \\\\ \\therefore 48\\times 20 &= 960 \\end{aligned}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이웃 묶음 내부 배열(2!), 전체 선배열(4!), 사이 공간 삽입(5P2)의 3단계를 정확히 곱해야 한다",
    "level": "중",
    "primaryMethod": "3학년 2명 묶음(2!)과 2학년 3명의 배열(4!) 사이 5자리에 1학년 2명을 끼워 넣어(5P2) 960을 구한다",
    "decisiveStep": "이웃 묶음 우선 배열 후 5개 빈자리 중 2곳에 비이웃 배치 5P2=20 적용",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "이웃 조건과 이웃 금지 조건이 결합된 일렬 순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "배치",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "이웃",
            "src": "stem"
          },
          {
            "term": "이웃하지않음",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_BINOMIAL_MODULAR_REMAINDER",
    "category": "이항정리 > 이항계수",
    "tags": [
      "경우의 수",
      "이항정리",
      "이항계수",
      "이항계수의 성질"
    ],
    "content": "$15^{11}$을 $16$으로 나누었을 때의 나머지를 구하면? [3.8점]",
    "choices": [
      "$1$",
      "$5$",
      "$15$",
      "$11$",
      "$14$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} 15^{11} &= (16-1)^{11} \\\\ &= \\sum_{r=0}^{10}{}_{11}\\mathrm{C}_{r}\\cdot 16^{11-r}(-1)^r + (-1)^{11} \\\\ &= 16k - 1 = 16(k-1) + 15 \\end{aligned}$$ 따라서 나머지는 $15$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항계수 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "15=16-1로 고쳐 이항정리를 적용한 뒤 음수 나머지 -1을 15로 바꾸는 표준 문항이다",
    "level": "하",
    "primaryMethod": "15^11=(16-1)^11을 이항전개해 16의 배수 항을 제외한 상수항 -1을 양의 나머지 15로 환산한다",
    "decisiveStep": "음의 나머지 (-1)^11 = -1을 제수 16을 더해 15로 보정",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항전개를 이용한 거듭제곱의 나머지 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem"
          },
          {
            "term": "나머지",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이항정리",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_BAYES_TWO_BAG_DRAW",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "주머니 A에는 노란 공 2개와 파란 공 3개가 들어 있고, 주머니 B에는 노란 공 4개와 파란 공 2개가 들어 있다. 두 주머니 A, B 중에서 임의로 하나의 주머니를 택하여 2개의 공을 동시에 꺼냈더니 노란 공 1개와 파란 공 1개가 나왔을 때, 택한 주머니가 A일 확률은? [3.9점]",
    "choices": [
      "$\\dfrac{5}{17}$",
      "$\\dfrac{6}{17}$",
      "$\\dfrac{7}{17}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{9}{17}$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} P(A\\cap E) &= \\dfrac{1}{2}\\times\\dfrac{{}_{2}\\mathrm{C}_{1}{}_{3}\\mathrm{C}_{1}}{{}_{5}\\mathrm{C}_{2}} = \\dfrac{1}{2}\\times\\dfrac{6}{10} = \\dfrac{3}{10} \\\\ P(B\\cap E) &= \\dfrac{1}{2}\\times\\dfrac{{}_{4}\\mathrm{C}_{1}{}_{2}\\mathrm{C}_{1}}{{}_{6}\\mathrm{C}_{2}} = \\dfrac{1}{2}\\times\\dfrac{8}{15} = \\dfrac{4}{15} \\\\ P(A\\mid E) &= \\dfrac{\\frac{3}{10}}{\\frac{3}{10}+\\frac{4}{15}} = \\dfrac{9}{9+8} = \\dfrac{9}{17} \\end{aligned}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 주머니에서 2개 추출 조합 확률을 구한 뒤 전확률로 나누어 사후확률을 구해야 한다",
    "level": "중",
    "primaryMethod": "주머니 A, B에서 노1파1이 나올 확률 3/10과 4/15를 구해 베이즈 정리로 P(A|E)=9/17을 계산한다",
    "decisiveStep": "(3/10) / (3/10 + 4/15) = 9/17",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "두 주머니 분기의 베이즈 사후확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "조건부확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "전확률",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_INDEPENDENT_MATCHING_COUNT",
    "category": "조건부확률 > 독립시행",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행",
      "반복 시행의 확률"
    ],
    "content": "동전 3개와 주사위 1개를 동시에 던질 때, 앞면이 나온 동전의 개수와 주사위의 눈의 수가 같을 확률은? [3.9점]",
    "choices": [
      "$\\dfrac{7}{48}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{5}{48}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{3}{16}$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} \\text{앞면 개수 } k \\in\\{1, 2, 3\\}\\text{일 때 주사위 눈도 } k\\text{일 확률} &= P(X=k)\\cdot\\dfrac{1}{6} \\\\ P &= \\left({}_{3}\\mathrm{C}_{1}+{}_{3}\\mathrm{C}_{2}+{}_{3}\\mathrm{C}_{3}\\right)\\left(\\dfrac{1}{2}\\right)^3\\cdot\\dfrac{1}{6} \\\\ &= \\dfrac{3+3+1}{8}\\times\\dfrac{1}{6} = \\dfrac{7}{48} \\end{aligned}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동전 앞면 개수 k=1,2,3별로 독립시행 확률과 주사위 확률 1/6을 곱해 합산해야 한다",
    "level": "중",
    "primaryMethod": "앞면 개수가 1, 2, 3인 경우 각각에 대해 주사위 눈 일치 확률 1/6을 곱해 합 7/48을 구한다",
    "decisiveStep": "앞면 0개는 주사위 눈(1~6)과 일치 불가이므로 k=1, 2, 3만 합산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행",
      "l4": "반복 시행의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "동전 독립시행과 주사위 눈 일치 확률 합산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "독립시행",
            "src": "stem"
          },
          {
            "term": "독립사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_SUM_TO_UNION",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "두 사건 $A, B$에 대하여 $P(A)=\\dfrac{1}{3}$, $P(B)=\\dfrac{1}{2}$이고, $P(A\\mid B)+P(B\\mid A)=\\dfrac{5}{6}$일 때, $P(A\\cup B)$의 값을 구하면? [4.0점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{7}{12}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{5}{6}$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} P(A\\mid B)+P(B\\mid A) &= \\dfrac{P(A\\cap B)}{P(B)}+\\dfrac{P(A\\cap B)}{P(A)} \\\\ &= 2P(A\\cap B) + 3P(A\\cap B) = 5P(A\\cap B) = \\dfrac{5}{6} \\\\ P(A\\cap B) &= \\dfrac{1}{6} \\\\ P(A\\cup B) &= P(A)+P(B)-P(A\\cap B) = \\dfrac{1}{3}+\\dfrac{1}{2}-\\dfrac{1}{6} = \\dfrac{2}{3} \\end{aligned}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 조건부확률을 P(A∩B)로 묶어 교집합 확률을 먼저 역산한 뒤 합집합 확률을 구하는 2단계 문항이다",
    "level": "중",
    "primaryMethod": "조건부확률 정의로 P(A∩B)의 일차방정식 5P(A∩B)=5/6을 풀어 P(A∩B)=1/6을 구한 뒤 덧셈정리로 2/3을 계산한다",
    "decisiveStep": "P(A∩B)/P(B) + P(A∩B)/P(A) = 5/6에서 P(A∩B)=1/6 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "조건부확률 합과 확률의 덧셈정리 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합집합",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률의덧셈정리",
            "src": "stem"
          },
          {
            "term": "일차방정식",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_PRODUCT_DIVISIBLE_BY_4_COMPLEMENT",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건"
    ],
    "content": "상자에는 $1$부터 $5$까지의 자연수가 하나씩 적힌 $5$장의 카드가 들어 있다. 이 상자에서 임의로 $1$장의 카드를 꺼내어 카드에 적힌 수를 확인하고 다시 넣는 시행을 $3$번 반복한다. 꺼낸 $3$장의 카드에 적힌 수의 곱이 $4$의 배수일 확률은? [4.0점]",
    "choices": [
      "$\\dfrac{54}{125}$",
      "$\\dfrac{71}{125}$",
      "$\\dfrac{82}{125}$",
      "$\\dfrac{98}{125}$",
      "$\\dfrac{44}{125}$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} \\text{전체 경우의 수} &= 5^3 = 125 \\\\ \\text{여사건(곱이 4의 배수가 아님): } &\\text{모두 홀수 } {1,3,5}\\text{ 또는 } 2\\text{가 1번, 홀수 2번} \\\\ \\text{(i) 모두 홀수: } & 3^3 = 27 \\\\ \\text{(ii) } 2\\text{가 1번, 홀수 2번: } & {}_{3}\\mathrm{C}_{1}\\times 1\\times 3^2 = 27 \\\\ \\therefore P &= 1 - \\dfrac{27+27}{125} = \\dfrac{71}{125} \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4의 배수가 아닌 조건을 소인수 2의 지수가 0 또는 1인 두 배반 여사건으로 빠짐없이 분해해야 한다",
    "level": "상",
    "primaryMethod": "곱이 4의 배수가 아닌 여사건(모두 홀수 27가지 + 2가 1번·홀수 2번 27가지)을 125에서 빼 확률 71/125를 구한다",
    "decisiveStep": "소인수 2의 개수가 0개(모두 홀수) 또는 1개(2가 정확히 1회)인 두 여사건 분류",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "소인수 2 개수에 따른 여사건 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "배수",
            "src": "stem"
          },
          {
            "term": "독립시행",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "소인수분해",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "중복허용",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_STAGE_BAYES_COIN_DICE",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "한 개의 주사위를 던져서 나온 눈의 수가 $3$의 배수이면 동전 $3$개를 동시에 던지고, $3$의 배수가 아니면 동전 $2$개를 동시에 던진다. 이 시행에서 앞면이 나온 동전의 개수가 $2$개일 때, 주사위의 눈의 수가 $3$의 배수일 확률은? [4.1점]",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{2}{7}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{4}{7}$",
      "$\\dfrac{3}{7}$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} P(A\\cap E) &= \\dfrac{1}{3}\\times\\dfrac{{}_{3}\\mathrm{C}_{2}}{2^3} = \\dfrac{1}{3}\\times\\dfrac{3}{8} = \\dfrac{1}{8} \\\\ P(A^C\\cap E) &= \\dfrac{2}{3}\\times\\dfrac{{}_{2}\\mathrm{C}_{2}}{2^2} = \\dfrac{2}{3}\\times\\dfrac{1}{4} = \\dfrac{1}{6} \\\\ P(A\\mid E) &= \\dfrac{\\frac{1}{8}}{\\frac{1}{8}+\\frac{1}{6}} = \\dfrac{3}{3+4} = \\dfrac{3}{7} \\end{aligned}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1단계 주사위 사건에 따라 2단계 동전 시행의 시행 횟수가 달라지는 조건부 사후확률을 구해야 한다",
    "level": "중",
    "primaryMethod": "3의 배수 분기(1/3×3/8=1/8)와 비배수 분기(2/3×1/4=1/6)를 합해 사후확률 3/7을 구한다",
    "decisiveStep": "(1/8) / (1/8 + 1/6) = 3/7 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "주사위 결과에 따른 동전 횟수 분기 베이즈 정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "배수",
            "src": "stem"
          },
          {
            "term": "독립시행",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "조건부확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "전확률",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_BALL_TRANSFER_BAYES",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "상자 A에는 흰 공 3개, 검은 공 2개가 들어 있고, 상자 B에는 흰 공 2개, 검은 공 3개가 들어 있다. 상자 A에서 임의로 2개의 공을 동시에 꺼내어 상자 B에 넣은 후, 상자 B에서 임의로 1개의 공을 꺼냈다. 상자 B에서 꺼낸 공이 흰 공일 때, 상자 A에서 상자 B로 이동한 공이 모두 검은 공이었을 확률은? [4.1점]",
    "choices": [
      "$\\dfrac{3}{32}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{1}{16}$",
      "$\\dfrac{5}{32}$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} \\text{(i) 흰2 이동: } & P_1 = \\dfrac{{}_{3}\\mathrm{C}_{2}}{{}_{5}\\mathrm{C}_{2}}\\times\\dfrac{4}{7} = \\dfrac{3}{10}\\times\\dfrac{4}{7} = \\dfrac{12}{70} \\\\ \\text{(ii) 흰1·검1 이동: } & P_2 = \\dfrac{{}_{3}\\mathrm{C}_{1}{}_{2}\\mathrm{C}_{1}}{{}_{5}\\mathrm{C}_{2}}\\times\\dfrac{3}{7} = \\dfrac{6}{10}\\times\\dfrac{3}{7} = \\dfrac{18}{70} \\\\ \\text{(iii) 검2 이동: } & P_3 = \\dfrac{{}_{2}\\mathrm{C}_{2}}{{}_{5}\\mathrm{C}_{2}}\\times\\dfrac{2}{7} = \\dfrac{1}{10}\\times\\dfrac{2}{7} = \\dfrac{2}{70} \\\\ \\therefore P(\\text{검2}\\mid \\text{흰}) &= \\dfrac{2}{12+18+2} = \\dfrac{2}{32} = \\dfrac{1}{16} \\end{aligned}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2개를 동시에 옮기는 3가지 경우(흰2, 흰1검1, 검2)마다 B 상자의 조성이 달라져 전확률과 사후확률을 모두 계산해야 한다",
    "level": "상",
    "primaryMethod": "A에서 B로 옮긴 2개의 공 조합(흰2, 흰1검1, 검2)별 흰 공 추출 확률 12/70, 18/70, 2/70으로 사후확률 1/16을 구한다",
    "decisiveStep": "3가지 이동 경우의 B 내 흰 공 비율(4/7, 3/7, 2/7)을 각각 가중 합산해 2/32=1/16 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "2개 이동에 따른 3분기 베이즈 사후확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "조건부확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "전확률",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_BINOMIAL_VARIANCE_DIRECT",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "한 개의 주사위를 $12$번 던질 때, $6$의 약수의 눈이 나오는 횟수를 $X$라 하자. 이때 $X$의 분산 $V(X)$의 값은? [4.2점]",
    "choices": [
      "$\\dfrac{4}{3}$",
      "$2$",
      "$\\dfrac{8}{3}$",
      "$\\dfrac{10}{3}$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} p &= \\dfrac{4}{6} = \\dfrac{2}{3} ;({1, 2, 3, 6}) \\\\ X &\\sim B\\left(12, \\dfrac{2}{3}\\right) \\\\ V(X) &= 12\\times\\dfrac{2}{3}\\times\\dfrac{1}{3} = \\dfrac{8}{3} \\end{aligned}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "성공확률 2/3를 구하고 이항분포 분산 공식 np(1-p)에 대입하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "6의 약수 확률 p=2/3인 이항분포 B(12, 2/3)에서 분산 공식 np(1-p)=8/3을 계산한다",
    "decisiveStep": "V(X) = 12·(2/3)·(1/3) = 8/3",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "평균·분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이항분포의 분산 공식 직접 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "약수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "공식",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_BINOMIAL_LINEAR_EXPECTATION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "어떤 시행에서 사건 $A$가 일어날 확률이 $p$라 하자. 이 시행을 $30$번 반복하여 사건 $A$가 일어나는 횟수를 $X$라 할 때, $E(2X+3)=23$이 성립한다. 이때 $p$의 값은? [4.2점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} E(2X+3) &= 2E(X)+3 = 23 \\implies E(X) = 10 \\\\ X &\\sim B(30, p) \\implies E(X) = 30p = 10 \\\\ \\therefore p &= \\dfrac{1}{3} \\end{aligned}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선형 기댓값 성질로 E(X)=10을 구한 뒤 이항분포 평균 np=10을 푸는 기본 문항이다",
    "level": "하",
    "primaryMethod": "기댓값 선형성 E(2X+3)=2E(X)+3=23으로 E(X)=10을 구해 30p=10에서 p=1/3을 얻는다",
    "decisiveStep": "2E(X)+3=23과 E(X)=30p의 연결",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "평균·분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이항분포 일차식 기댓값 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "기댓값",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률변수의일차식",
            "src": "stem"
          },
          {
            "term": "일차방정식",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEPENDENT_COMPLEMENT_SUM_PRODUCT",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립사건의 확률"
    ],
    "content": "두 사건 $A, B$는 서로 독립이고, $P(A\\cap B)=\\dfrac{1}{6}$, $P(A^C\\cap B^C)=\\dfrac{1}{3}$일 때, $P(A)+P(B)$의 값은? (단, $P(A)>P(B)$) [4.3점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{5}{6}$",
      "$1$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} P(A\\cap B) &= P(A)P(B) = \\dfrac{1}{6} \\\\ P(A^C\\cap B^C) &= {1-P(A)}{1-P(B)} = 1 - {P(A)+P(B)} + P(A)P(B) = \\dfrac{1}{3} \\\\ 1 - {P(A)+P(B)} + \\dfrac{1}{6} &= \\dfrac{1}{3} \\implies P(A)+P(B) = \\dfrac{5}{6} \\end{aligned}$$ (검산: $P(A)=\\dfrac{1}{2}, P(B)=\\dfrac{1}{3}$으로 조건을 만족한다.) 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여사건의 교집합을 (1-P(A))(1-P(B))로 전개해 곱을 대입하여 합을 구하는 대칭식 문항이다",
    "level": "중",
    "primaryMethod": "여사건 독립성 P(A^C∩B^C)=(1-P(A))(1-P(B))=1/3을 전개하고 P(A)P(B)=1/6을 대입해 합 5/6을 구한다",
    "decisiveStep": "1 - (P(A)+P(B)) + P(A)P(B) = 1/3 식에 P(A)P(B)=1/6 대입",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립",
      "l4": "독립사건의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립사건과 여사건 확률의 대칭식 연립"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "교집합",
            "src": "stem"
          },
          {
            "term": "여집합",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "대칭식",
            "src": "stem"
          },
          {
            "term": "전개",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_SCORE_EQUATION_REPEATED_TRIAL",
    "category": "조건부확률 > 독립시행",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행",
      "반복 시행의 확률"
    ],
    "content": "한 개의 동전을 던져서 앞면이 나오면 $3$점, 뒷면이 나오면 $1$점을 얻는다. 이 동전을 $5$번 던져서 얻은 점수의 합이 $11$점일 확률은? [4.3점]",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{5}{16}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{7}{16}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} \\text{앞면 횟수를 } x\\text{라 하면 } & 3x + (5-x) = 11 \\implies 2x = 6 \\implies x = 3 \\\\ \\therefore P &= {}_{5}\\mathrm{C}_{3}\\left(\\dfrac{1}{2}\\right)^3\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{10}{32} = \\dfrac{5}{16} \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점수 합 조건에서 앞면 횟수를 먼저 방정식으로 구한 뒤 이항확률 공식을 적용하는 2단계 문항이다",
    "level": "중",
    "primaryMethod": "점수 방정식 3x+(5-x)=11에서 앞면 횟수 x=3을 구한 뒤 독립시행 확률 C(5,3)(1/2)^5=5/16을 계산한다",
    "decisiveStep": "득점 일차방정식으로 앞면 횟수 x=3 결정",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행",
      "l4": "반복 시행의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "점수 합 조건이 결합된 독립시행 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "독립시행",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "일차방정식",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-ESTIMATION_BASIC",
    "conceptClusterKey": "CC_SAMPLE_MEAN_EXACT_PROBABILITY",
    "category": "통계적 추정 > 모집단과 표본",
    "tags": [
      "통계",
      "통계적 추정",
      "모집단과 표본",
      "표본평균"
    ],
    "content": "주머니 속에 $1$부터 $6$까지의 자연수가 각각 하나씩 적힌 $6$개의 공이 들어 있다. 이 주머니에서 임의로 $1$개의 공을 꺼내어 공에 적힌 수를 확인하고 다시 넣는 시행을 $4$번 반복한다. 확인한 $4$개의 수의 평균을 $\\overline{X}$라 할 때, $P\\left(\\overline{X}=\\dfrac{3}{2}\\right)$의 값을 구하면? [4.4점]",
    "choices": [
      "$\\dfrac{1}{324}$",
      "$\\dfrac{1}{216}$",
      "$\\dfrac{1}{162}$",
      "$\\dfrac{7}{1296}$",
      "$\\dfrac{5}{648}$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} \\overline{X} &= \\dfrac{X_1+X_2+X_3+X_4}{4} = \\dfrac{3}{2} \\implies X_1+X_2+X_3+X_4 = 6 ; (X_i\\ge 1) \\\\ \\text{순서쌍 개수} &= {}_{4}\\mathrm{H}_{2} = {}_{5}\\mathrm{C}_{2} = 10 \\\\ \\therefore P &= \\dfrac{10}{6^4} = \\dfrac{10}{1296} = \\dfrac{5}{648} \\end{aligned}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모집단과 표본 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표본평균의 정의를 부정방정식으로 바꾸어 중복조합으로 분자의 경우의 수를 세어야 한다",
    "level": "중",
    "primaryMethod": "표본평균 X̄=3/2를 합 X1+X2+X3+X4=6으로 바꾸어 양의 정수해 4H2=10가지를 6^4=1296으로 나눈다",
    "decisiveStep": "표본평균 조건을 부정방정식 합=6의 양의 정수해 개수로 환원",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모집단과 표본",
      "l4": "표본평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "복원추출 표본평균의 특정값 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표본평균",
            "src": "stem"
          },
          {
            "term": "자연수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "중복조합",
            "src": "stem"
          },
          {
            "term": "치환",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "중복허용",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_MEDICAL_DIAGNOSIS_BAYES",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "어떤 바이러스 검사 키트가 실제 감염자를 양성으로 판정할 확률은 $80\\%$이고, 실제 비감염자를 음성으로 판정할 확률은 $90\\%$라고 한다. 감염자 $200$명과 비감염자 $800$명이 있는 집단에서 임의로 한 사람을 택하여 검사했더니 양성 판정을 받았을 때, 이 사람이 실제로 감염자일 확률은? [4.5점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{5}$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} \\text{감염자 중 양성: } & 200\\times 0.8 = 160\\text{명} \\\\ \\text{비감염자 중 양성(위양성): } & 800\\times(1-0.9) = 80\\text{명} \\\\ \\text{전체 양성 판정: } & 160+80 = 240\\text{명} \\\\ \\therefore P(\\text{감염자}\\mid \\text{양성}) &= \\dfrac{160}{240} = \\dfrac{2}{3} \\end{aligned}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음성 판정률 90%에서 위양성률 10%를 여사건으로 끌어내 두 집단의 양성 인원을 합산해 사후확률을 구해야 한다",
    "level": "상",
    "primaryMethod": "감염자 200명의 80%(160명)와 비감염자 800명의 10%(80명)를 합한 240명 중 160명의 비율 2/3을 구한다",
    "decisiveStep": "비감염자의 위양성률 1-0.9=0.1을 적용해 전체 양성 240명 산출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "진단 검사 민감도·특이도의 베이즈 사후확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "비율",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "조건부확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "전확률",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_DISCRETE_TABLE_MEAN_VAR",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "이산확률변수"
    ],
    "content": "[주관식1 (서술형)] 주머니에 $1, 2, 3, 4$의 숫자가 하나씩 적힌 $4$장의 카드가 들어 있다. 이 주머니에서 임의로 $2$장의 카드를 동시에 꺼낼 때, 꺼낸 카드에 적힌 큰 수에서 작은 수를 뺀 차를 확률변수 $X$라 하자. $X$의 확률분포표를 작성하고, $E(X)$와 $V(X)$를 구하시오. [6점]",
    "choices": [],
    "answer": "$P(X=1)=\\dfrac12$, $P(X=2)=\\dfrac13$, $P(X=3)=\\dfrac16$; $E(X)=\\dfrac{5}{3}$, $V(X)=\\dfrac{5}{9}$",
    "solution": "$$\\begin{aligned} \\text{전체 경우의 수} &= {}_{4}\\mathrm{C}_{2} = 6 \\\\ P(X=1) &= \\dfrac{3}{6} = \\dfrac{1}{2} ;({(1,2),(2,3),(3,4)}) \\\\ P(X=2) &= \\dfrac{2}{6} = \\dfrac{1}{3} ;({(1,3),(2,4)}) \\\\ P(X=3) &= \\dfrac{1}{6} ;({(1,4)}) \\end{aligned}$$\n\n<div class=\"question-table-wrap\"><table class=\"question-table\"><thead><tr><th>$x$</th><th>$1$</th><th>$2$</th><th>$3$</th><th>합계</th></tr></thead><tbody><tr><td>$P(X=x)$</td><td>$\\dfrac12$</td><td>$\\dfrac13$</td><td>$\\dfrac16$</td><td>$1$</td></tr></tbody></table></div>\n\n$$\\begin{aligned} E(X) &= 1\\cdot\\dfrac{1}{2}+2\\cdot\\dfrac{1}{3}+3\\cdot\\dfrac{1}{6} = \\dfrac{10}{6} = \\dfrac{5}{3} \\\\ E(X^2) &= 1\\cdot\\dfrac{1}{2}+4\\cdot\\dfrac{1}{3}+9\\cdot\\dfrac{1}{6} = \\dfrac{20}{6} = \\dfrac{10}{3} \\\\ V(X) &= E(X^2)-{E(X)}^2 = \\dfrac{10}{3}-\\dfrac{25}{9} = \\dfrac{5}{9} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률변수와 확률분포 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률변수 X의 값을 분류해 확률분포표를 작성하고 기댓값과 분산을 차례로 계산하는 표준 서술형이다",
    "level": "중",
    "primaryMethod": "4장 중 2장 선택 6가지에서 차 X=1, 2, 3의 확률분포표를 세워 E(X)=5/3과 V(X)=E(X^2)-E(X)^2=5/9를 구한다",
    "decisiveStep": "각 차수별 순서쌍 개수 3, 2, 1로 확률분포표 완성 후 제곱의 평균과 평균의 제곱 차 계산",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "확률변수와 확률분포",
      "l4": "이산확률변수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
      "why": "확률분포표 작성 및 평균·분산 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "이산확률변수",
            "src": "stem"
          },
          {
            "term": "자연수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률분포표",
            "src": "stem"
          },
          {
            "term": "기댓값",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_UNIFORM_DISCRETE_SEARCH_TRANSFORM",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "기댓값"
    ],
    "content": "[주관식2 (서술형)] 열쇠는 다섯 상자 중 임의의 한 상자에 같은 확률로 들어 있다. 열쇠가 들어 있는 상자를 찾을 때까지 미리 정한 순서대로 상자를 하나씩 열어 보는 시도를 하려고 한다. 열쇠를 찾을 때까지 시도한 횟수를 확률변수 $X$라 할 때, 다음 물음에 답하시오. (단, 한 번 확인한 상자는 다시 확인하지 않는다.) [7점]\n(1) 확률변수 $X$의 기댓값 $E(X)$를 구하시오. [3점]\n\n\n(2) 확률변수 $X$에 대하여 $E(aX+1)=13$, $V(aX+1)=32$일 때, 양수 $a$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $3$ (2) $4$",
    "solution": "$$\\begin{aligned} \\text{(1) } & P(X=k) = \\dfrac{1}{5} ; (k=1, 2, 3, 4, 5) \\\\ & E(X) = \\dfrac{1+2+3+4+5}{5} = 3 \\\\ \\text{(2) } & E(aX+1) = aE(X)+1 = 3a+1 = 13 \\implies a = 4 \\\\ & (\\text{확인: } E(X^2)=\\dfrac{1+4+9+16+25}{5}=11,; V(X)=11-9=2,; V(4X+1)=16\\times 2=32) \\end{aligned}$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "일렬로 놓인 동일한 모양의 상자 5개(1~5번 상자, 그중 1개에만 열쇠가 들어 있음) 도식 그림이 필요하다.",
      "constructionSpec": {
        "kind": "DIAGRAM_v1",
        "sourceQid": "Q23"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 시각적 위치·영역 설명은 발문 도형/도식과 연동된다.",
      "constructionSpec": {
        "kind": "DIAGRAM_v1",
        "sourceQid": "Q23"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비복원 순차 탐색의 각 회차 확률이 모두 1/5로 같음을 논증해 기댓값·분산을 구하고 일차변환 방정식을 풀어야 한다",
    "level": "상",
    "primaryMethod": "비복원 순차 탐색 횟수 X가 {1..5}에서 균등확률 1/5을 가짐을 보여 E(X)=3, V(X)=2를 구하고 E(aX+1)=13에서 a=4를 얻는다",
    "decisiveStep": "k번째 발견 확률이 모두 1/5로 균일함을 파악해 E(X)=3 도출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "기댓값과 분산",
      "l4": "기댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_EXPECTATION_TRANSFORM",
      "why": "이산균등분포의 기댓값과 일차식 변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_매산여고_1학기_기말_고2_확률과통계_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "이산확률변수",
            "src": "stem"
          },
          {
            "term": "기댓값",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "기댓값",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률변수의일차식",
            "src": "stem"
          },
          {
            "term": "일차방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "중복불허",
            "src": "stem"
          },
          {
            "term": "양수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
