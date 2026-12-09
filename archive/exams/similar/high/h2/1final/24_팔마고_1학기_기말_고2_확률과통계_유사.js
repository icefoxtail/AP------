window.examTitle = "24_팔마고_1학기_기말_고2_확률과통계_유사";

window.examDisplayTitle = "24_팔마고_1학기_기말_고2_확률과통계_유사";

window.examMeta = {
  "stem": "24_팔마고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/24_팔마고_1학기_기말_고2_확률과통계.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-22"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_DISJOINT_EVENT_IDENTIFY",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "배반사건"
    ],
    "content": "$1, 2, 3, 4, 5, 6$이 각각 적힌 $6$장의 카드 중에서 임의로 $1$장을 택하는 시행에서, 다음 중 사건 $A=\\{2, 4\\}$와 배반인 사건은? (3.7점)",
    "choices": [
      "소수가 적힌 카드가 나오는 사건 $B$",
      "짝수가 적힌 카드가 나오는 사건 $C$",
      "$5$의 배수가 적힌 카드가 나오는 사건 $D$",
      "$8$의 약수가 적힌 카드가 나오는 사건 $E$",
      "$3$으로 나눈 나머지가 $2$인 수가 적힌 카드가 나오는 사건 $F$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} B &=\\{2, 3, 5\\} \\implies A\\cap B =\\{2\\} \\neq \\varnothing \\\\ C &=\\{2, 4, 6\\} \\implies A\\cap C =\\{2, 4\\} \\neq \\varnothing \\\\ D &=\\{5\\} \\implies A\\cap D = \\varnothing \\quad (\\text{배반}) \\\\ E &=\\{1, 2, 4\\} \\implies A\\cap E =\\{2, 4\\} \\neq \\varnothing \\\\ F &=\\{2, 5\\} \\implies A\\cap F =\\{2\\} \\neq \\varnothing \\end{aligned}$$\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6개 원소 집합에서 각 보기의 조건에 맞는 원소를 나열해 교집합 유무만 확인하는 기초 문항이다",
    "primaryMethod": "표본공간 {1..6}에서 각 보기 사건을 원소나열해 A=\\{2,4\\}와 교집합이 공집합인 사건 D=\\{5\\}를 찾는다",
    "decisiveStep": "A∩D = ∅ 확인",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "배반사건 정의를 이용한 사건 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q01",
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
          },
          {
            "term": "배수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "배반사건",
            "src": "stem"
          },
          {
            "term": "판정",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "원소나열법",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "배반사건",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-013"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_INTERVAL_MULTIPLE_PROBABILITY",
    "category": "확률의 뜻과 활용 > 확률의 기본",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "$21$부터 $50$까지의 숫자가 각각 적힌 $30$장의 카드 중 임의로 $1$장의 카드를 골랐을 때, 그것이 $6$의 배수가 적힌 카드일 확률은? (3.7점)",
    "choices": [
      "$\\dfrac{1}{10}$",
      "$\\dfrac{2}{15}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{7}{30}$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} \\text{21부터 50까지 6의 배수: } & 24, 30, 36, 42, 48 ; (5\\text{개}) \\\\ P &= \\dfrac{5}{30} = \\dfrac{1}{6} \\end{aligned}$$\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 내 배수의 개수를 세어 전체 카드 수로 나누는 기초 확률 문항이다",
    "primaryMethod": "21부터 50까지 30개 중 6의 배수 24, 30, 36, 42, 48의 5개 비율 5/30=1/6을 구한다",
    "decisiveStep": "구간 내 6의 배수 개수 5개를 전체 30개로 나눔",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "유한 표본공간의 단순 비율 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q02",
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
            "term": "원소나열법",
            "src": "stem"
          },
          {
            "term": "약분",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_ENDPOINT_PERMUTATION_PROBABILITY",
    "category": "확률의 뜻과 활용 > 확률의 기본",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "$1$부터 $8$까지 숫자가 각각 적힌 $8$장의 카드를 일렬로 나열했을 때, 양 끝에는 모두 홀수가 놓일 확률은? (3.9점)",
    "choices": [
      "$\\dfrac{1}{7}$",
      "$\\dfrac{3}{14}$",
      "$\\dfrac{2}{7}$",
      "$\\dfrac{5}{14}$",
      "$\\dfrac{3}{7}$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} \\text{1부터 8까지 홀수는 } & 1, 3, 5, 7\\text{의 4개} \\\\ P &= \\dfrac{{}_{4}\\mathrm{P}_{2}\\times 6!}{8!} = \\dfrac{4\\times 3}{8\\times 7} = \\dfrac{3}{14} \\end{aligned}$$\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "양 끝 2자리에 홀수 4개를 배치하는 순열과 나머지 배열의 비율을 계산하는 기본 문항이다",
    "primaryMethod": "양 끝에 홀수 4개 중 2개를 배열(4×3)하고 가운데 6!을 곱한 값을 전체 8!로 나누어 3/14를 구한다",
    "decisiveStep": "(4P2 × 6!) / 8! = 12 / 56 = 3/14",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "양 끝 자리 제한 순열의 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "홀수",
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
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "약분",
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
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "CC_CONDITIONAL_FORMULA_DIRECT",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "서로 다른 두 사건 $A, B$에 대하여 $P(A)=\\dfrac{5}{12}$, $P(B)=\\dfrac{1}{2}$, $P(A\\cap B)=\\dfrac{1}{6}$일 때, $P(B\\mid A)$의 값은? (3.9점)",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{7}{12}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} P(B\\mid A) &= \\dfrac{P(A\\cap B)}{P(A)} = \\dfrac{\\frac{1}{6}}{\\frac{5}{12}} = \\dfrac{1}{6}\\times\\dfrac{12}{5} = \\dfrac{2}{5} \\end{aligned}$$\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 교집합 확률을 P(A)로 바로 나누는 기초 조건부확률 문항이다",
    "primaryMethod": "조건부확률 공식 P(B|A)=P(A∩B)/P(A)에 1/6과 5/12를 대입해 2/5를 구한다",
    "decisiveStep": "(1/6) / (5/12) = 2/5 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "조건부확률 정의 공식 직접 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "교집합",
            "src": "stem"
          },
          {
            "term": "확률",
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
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015"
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
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_STATISTICAL_PROBABILITY_RATIO",
    "category": "확률의 뜻과 활용 > 확률의 기본",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "어느 농구선수가 자유투 $250$번 중 $175$번을 성공했다고 한다. 이 기록을 바탕으로 구한 자유투 성공의 통계적 확률은? (3.7점)",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{7}{10}$",
      "$\\dfrac{4}{5}$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} P &= \\dfrac{175}{250} = \\dfrac{7}{10} \\end{aligned}$$\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시행 횟수와 성공 횟수의 비 175/250을 기약분수로 약분하는 기초 문항이다",
    "primaryMethod": "전체 자유투 250회 중 성공 175회의 상대도수 175/250을 약분해 통계적 확률 7/10을 구한다",
    "decisiveStep": "175/250 = 7/10 약분",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "상대도수를 이용한 통계적 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "비율",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "통계적확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "약분",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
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
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_GEOMETRIC_CONCENTRIC_TARGET",
    "category": "확률의 뜻과 활용 > 확률의 기본",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "다음 그림과 같이 반지름의 길이가 $1, 2, 3, 4$인 동심원들로 이루어진 과녁에 활을 $1$번 쏠 때, 반지름 $1$과 $2$ 사이의 고리 모양인 $9$점 영역에 화살이 맞을 확률은? (단, 화살이 과녁의 각 부분에 맞을 확률은 그 부분의 넓이에 비례하고, 화살은 과녁을 벗어나지 않으며 경계선에 맞지 않는다.) (3.7점)",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{5}{16}$",
      "$\\dfrac{3}{8}$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} \\text{전체 과녁 넓이} &= \\pi\\cdot 4^2 = 16\\pi \\\\ 9\\text{점 영역 넓이} &= \\pi\\cdot 2^2 - \\pi\\cdot 1^2 = 3\\pi \\\\ \\therefore P &= \\dfrac{3\\pi}{16\\pi} = \\dfrac{3}{16} \\end{aligned}$$\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "네 동심원과 주어진 9점 고리를 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "같은 고리와 반지름으로 넓이를 비교한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동심원 고리 영역의 넓이 4π-π를 전체 원 넓이 16π로 나누는 기본 기하 확률 문항이다",
    "primaryMethod": "반지름 4인 전체 원 넓이 16π에 대한 반지름 2와 1 사이 고리 넓이 3π의 비율 3/16을 구한다",
    "decisiveStep": "(2^2π - 1^2π) / (4^2π) = 3/16",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "동심원 넓이 비를 이용한 기하적 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "넓이",
            "src": "stem"
          },
          {
            "term": "비율",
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
            "term": "약분",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "image": "assets/images/24_팔마고_1학기_기말_고2_확률과통계_유사/q6-problem.svg",
    "imageAlt": "같은 중심을 가진 네 원의 반지름은 1, 2, 3, 4이고, 두 안쪽 원 사이의 고리만 옅게 표시했다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/24_팔마고_1학기_기말_고2_확률과통계_유사/q6-problem.plan.json",
    "solutionImage": "assets/images/24_팔마고_1학기_기말_고2_확률과통계_유사/q6-problem.svg",
    "solutionImageAlt": "같은 중심을 가진 네 원의 반지름은 1, 2, 3, 4이고, 두 안쪽 원 사이의 고리만 옅게 표시했다.",
    "solutionImageSize": "full"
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
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_TWO_DICE_PROBABILITY_COMPARE",
    "category": "확률의 뜻과 활용 > 확률의 기본",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "$1$부터 $6$까지의 숫자가 각각 적힌 서로 구별되는 정육면체 모양의 주사위 A, B를 동시에 던지는 시행에서, 나온 두 수의 합이 $12$일 확률을 $a$, 두 수가 같을 확률을 $b$, 주사위 A의 눈이 주사위 B의 눈보다 클 확률을 $c$라고 하자. 다음 중 $a, b, c$의 대소를 바르게 비교한 것은? (4.0점)",
    "choices": [
      "$b<a<c$",
      "$b<c<a$",
      "$c<a<b$",
      "$c<b<a$",
      "$a<b<c$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} a &= \\dfrac{1}{36} ;((6,6)) \\\\ b &= \\dfrac{6}{36} = \\dfrac{1}{6} ;((1,1),\\dots,(6,6)) \\\\ c &= \\dfrac{36-6}{2\\times 36} = \\dfrac{15}{36} = \\dfrac{5}{12} \\\\ \\therefore a &< b < c \\end{aligned}$$\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "세 조건에 해당하는 두 주사위 순서쌍 수를 각각 세어 분자 크기를 비교하는 기본 문항이다",
    "primaryMethod": "36가지 순서쌍에서 a=1/36, b=6/36, c=15/36을 각각 구해 대소 관계 a<b<c를 판정한다",
    "decisiveStep": "대칭성 (36-6)/2 = 15가지로 A>B인 경우 수 c=15/36 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "세 사건의 확률 계산 및 대소비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q07",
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
            "term": "대소비교",
            "src": "stem"
          },
          {
            "term": "수학적확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "원소나열법",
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
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012"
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
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONTINGENCY_TABLE_CONDITIONAL",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "다음 표는 직업 체험 교실에 참가한 어느 고등학교 학생 $60$명을 대상으로 체험한 활동을 조사한 것이다. 이 학생들 중에서 임의로 택한 학생 $1$명이 남학생일 때, 그 학생이 코딩 체험을 한 학생일 확률은? (4.2점)\n\n<table class=\"question-table\"><thead><tr><th>구분</th><th>코딩</th><th>디자인</th><th>계</th></tr></thead><tbody><tr><th>남학생</th><td>$12$</td><td>$18$</td><td>$30$</td></tr><tr><th>여학생</th><td>$15$</td><td>$15$</td><td>$30$</td></tr><tr><th>계</th><td>$27$</td><td>$33$</td><td>$60$</td></tr></tbody></table>",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} P(\\text{코딩}\\mid \\text{남학생}) &= \\dfrac{12}{30} = \\dfrac{2}{5} \\end{aligned}$$\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분할표의 해당 행 합계 30과 교차 칸 12를 읽어 바로 약분하는 기초 문항이다",
    "primaryMethod": "분할표에서 남학생 30명 중 코딩 체험 학생 12명의 비율 12/30=2/5를 구한다",
    "decisiveStep": "조건부 표본공간을 남학생 30명으로 축소",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "분할표에서 직접 조건부확률 읽기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "분할표",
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
            "term": "약분",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_ADDITION_RULE_INTERSECTION",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "배반사건"
    ],
    "content": "서로 다른 두 사건 $A, B$에 대하여 $P(A)=\\dfrac{3}{7}$, $P(B)=\\dfrac{4}{7}$, $P(A\\cup B)=\\dfrac{5}{6}$일 때, $P(A\\cap B)$의 값은? (4.3점)",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} P(A\\cap B) &= P(A)+P(B)-P(A\\cup B) \\\\ &= \\dfrac{3}{7}+\\dfrac{4}{7}-\\dfrac{5}{6} = 1 - \\dfrac{5}{6} = \\dfrac{1}{6} \\end{aligned}$$\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "덧셈정리 공식에 세 확률을 대입해 교집합 확률을 구하는 기본 문항이다",
    "primaryMethod": "확률의 덧셈정리 P(A∩B)=P(A)+P(B)-P(A∪B)에 대입해 1/6을 구한다",
    "decisiveStep": "3/7 + 4/7 - 5/6 = 1/6 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "덧셈정리를 이용한 교사건 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "합집합",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "교집합",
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
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-013"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_AT_LEAST_ONE_COMPLEMENT",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건"
    ],
    "content": "책장에 꽂혀 있는 $9$권의 책 중 $4$권은 수학책이고 $5$권은 영어책이다. 이 책장에서 임의로 $2$권의 책을 동시에 꺼낼 때, 적어도 $1$권은 수학책일 확률은? (4.3점)",
    "choices": [
      "$\\dfrac{5}{18}$",
      "$\\dfrac{7}{18}$",
      "$\\dfrac{11}{18}$",
      "$\\dfrac{13}{18}$",
      "$\\dfrac{5}{6}$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} P &= 1 - \\dfrac{{}_{5}\\mathrm{C}_{2}}{{}_{9}\\mathrm{C}_{2}} = 1 - \\dfrac{10}{36} = \\dfrac{26}{36} = \\dfrac{13}{18} \\end{aligned}$$\n\n따라서 정답은 ④이다.",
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
    "difficultyReason": "적어도 1권 조건을 여사건(모두 영어책)으로 바꾸어 조합 비율을 1에서 빼는 기본 문항이다",
    "primaryMethod": "전체 C(9,2)=36에서 2권 모두 영어책인 C(5,2)=10을 여사건으로 빼 13/18을 구한다",
    "decisiveStep": "1 - C(5,2)/C(9,2) = 1 - 10/36 = 13/18",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "적어도 1권 조건의 여사건 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q10",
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
            "term": "조합",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "적어도",
            "src": "stem"
          },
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
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-014"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_PROBABILITY_THEOREMS_JUDGMENT",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "다음 보기는 어떤 시행에서의 서로 다른 두 사건 $A, B$에 대한 설명이다. 항상 옳은 것을 모두 고른 것은? (4.8점)<br><div class=\"question-note-box\">ㄱ. $P(A)=\\dfrac{1}{3}$, $P(B)=\\dfrac{2}{3}$이면 확률의 덧셈정리에 의해 $P(A\\cup B)=1$이다.<br>ㄴ. $P(A)=\\dfrac{3}{5}$, $P(B)=\\dfrac{1}{2}$이면 $A$와 $B$는 서로 배반사건이 아니다.<br>ㄷ. $P(A)>0$, $P(B)>0$일 때, 확률의 곱셈정리에 의하면 $P(A\\cap B)=P(B)\\cdot P(A\\mid B)$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} \\text{ㄱ. } & P(A\\cap B)>0\\text{이면 } P(A\\cup B)<1\\text{이므로 항상 참은 아님} \\quad (\\text{거짓}) \\\\ \\text{ㄴ. } & P(A)+P(B)=\\dfrac{11}{10}>1 \\implies P(A\\cap B)\\ge \\dfrac{1}{10}>0 \\implies \\text{배반 아님} \\quad (\\text{참}) \\\\ \\text{ㄷ. } & \\text{확률의 곱셈정리 정의에 의해 성립} \\quad (\\text{참}) \\end{aligned}$$\n\n따라서 옳은 것은 ㄴ, ㄷ이므로 정답은 ②이다.",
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
    "difficultyReason": "배반사건 조건이 주어지지 않았을 때의 합사건 반례와 확률 합 초과에 의한 비배반 필연성을 구분해야 한다",
    "primaryMethod": "덧셈정리에서 P(A∩B)=0 미보장(ㄱ 거짓), P(A)+P(B)>1의 모순(ㄴ 참), 곱셈정리 정의(ㄷ 참)를 판정한다",
    "decisiveStep": "P(A)+P(B)=11/10>1이므로 교집합 확률이 양수일 수밖에 없음을 판정",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "덧셈정리·배반사건·곱셈정리 명제 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "명제",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률의덧셈정리",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          },
          {
            "term": "반례",
            "src": "stem"
          }
        ],
        "condition": [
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
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_SEQUENTIAL_NO_REPLACEMENT",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "$5$개의 불량품을 포함하여 $20$개의 제품이 들어 있는 상자에서 임의로 제품을 $1$개씩 $2$번 꺼낼 때, 첫 번째는 정상품을, 두 번째는 불량품을 꺼낼 확률은? (단, 꺼낸 제품은 다시 상자에 넣지 않는다.) (4.7점)",
    "choices": [
      "$\\dfrac{11}{76}$",
      "$\\dfrac{13}{76}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{15}{76}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} P &= \\dfrac{15}{20}\\times\\dfrac{5}{19} = \\dfrac{3}{4}\\times\\dfrac{5}{19} = \\dfrac{15}{76} \\end{aligned}$$\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비복원 추출에서 첫 번째 추출 후 남은 19개 중 불량품 5개의 확률을 곱하는 기본 문항이다",
    "primaryMethod": "첫 번째 정상품(15/20)과 비복원 후 두 번째 불량품(5/19)을 곱셈정리로 곱해 15/76을 구한다",
    "decisiveStep": "두 번째 분모를 19로 줄여 (15/20)·(5/19) 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "비복원 순차 추출의 곱셈정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q12",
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
            "term": "확률의곱셈정리",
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
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_DIFFERENT_COLOR_COMPLEMENT",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건"
    ],
    "content": "빨간색, 파란색, 노란색, 초록색 공이 각각 $2$개씩 총 $8$개 들어 있는 주머니에서 임의로 $2$개의 공을 동시에 꺼냈을 때, 서로 다른 색의 공이 나올 확률은? (4.9점)",
    "choices": [
      "$\\dfrac{1}{7}$",
      "$\\dfrac{5}{7}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{6}{7}$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} \\text{전체 경우의 수} &= {}_{8}\\mathrm{C}_{2} = 28 \\\\ \\text{같은 색 2개 경우의 수} &= 4\\times {}_{2}\\mathrm{C}_{2} = 4 \\\\ \\therefore P &= 1 - \\dfrac{4}{28} = \\dfrac{24}{28} = \\dfrac{6}{7} \\end{aligned}$$\n\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "4색이 각각 2개씩 있을 때 같은 색 쌍 4가지를 여사건으로 빼면 바로 풀리는 기본 문항이다",
    "primaryMethod": "전체 C(8,2)=28에서 같은 색 2개를 뽑는 4가지를 여사건으로 빼 6/7을 구한다",
    "decisiveStep": "1 - 4/C(8,2) = 6/7",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "서로 다른 색 추출의 여사건 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q13",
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
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-014"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_WORD_PROBLEM_INTERSECTION_ADDITION",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "배반사건"
    ],
    "content": "어느 플랫폼의 회원 중에서 $\\dfrac{3}{5}$은 학생이고, $\\dfrac{1}{4}$은 웹툰 구독자이며, $\\dfrac{3}{4}$은 학생이거나 웹툰 구독자라고 한다. 이 회원 중에서 임의로 한 명을 택할 때, 그 회원이 학생인 웹툰 구독자일 확률은? (4.9점)",
    "choices": [
      "$\\dfrac{1}{10}$",
      "$\\dfrac{3}{20}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{10}$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} P(A\\cap B) &= P(A)+P(B)-P(A\\cup B) \\\\ &= \\dfrac{3}{5}+\\dfrac{1}{4}-\\dfrac{3}{4} = \\dfrac{3}{5}-\\dfrac{1}{2} = \\dfrac{1}{10} \\end{aligned}$$\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "'~이거나'를 합사건으로, '~인'을 교사건으로 번역해 덧셈정리에 대입하는 기본 문항이다",
    "primaryMethod": "학생 사건 A(3/5)와 웹툰 구독자 B(1/4), 합사건(3/4)에 덧셈정리를 적용해 P(A∩B)=1/10을 구한다",
    "decisiveStep": "문장 속 비율을 P(A), P(B), P(A∪B)로 대응해 교집합 확률 산출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "문장제 합사건·교사건 덧셈정리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "비율",
            "src": "stem"
          },
          {
            "term": "합집합",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "교집합",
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
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-013"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_TWO_AT_LEAST_INCLUSION_EXCLUSION",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건"
    ],
    "content": "상자에 별 모양 배지 $2$개, 하트 모양 배지 $2$개, 별 모양 열쇠고리 $1$개, 하트 모양 열쇠고리 $2$개가 들어 있다. 이 상자에서 임의로 $2$개를 동시에 꺼낼 때, 적어도 하나는 별 모양이고 적어도 하나는 배지일 확률은? (5.1점)",
    "choices": [
      "$\\dfrac{8}{21}$",
      "$\\dfrac{10}{21}$",
      "$\\dfrac{13}{21}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{5}{7}$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} \\text{전체 경우의 수} &= {}_{7}\\mathrm{C}_{2} = 21 \\\\ \\text{별 모양이 없는 경우(하트 4개 중 2개): } & {}_{4}\\mathrm{C}_{2} = 6 \\\\ \\text{배지가 없는 경우(열쇠고리 3개 중 2개): } & {}_{3}\\mathrm{C}_{2} = 3 \\\\ \\text{하트 열쇠고리만 2개인 경우: } & {}_{2}\\mathrm{C}_{2} = 1 \\\\ \\therefore P &= 1 - \\dfrac{6+3-1}{21} = 1 - \\dfrac{8}{21} = \\dfrac{13}{21} \\end{aligned}$$\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "두 가지 '적어도' 조건을 동시에 부정할 때 발생하는 교집합(하트 열쇠고리 2개)의 중복 1가지를 포함배제로 빼야 한다",
    "primaryMethod": "별 없음(6)과 배지 없음(3)의 합사건에서 중복인 하트 열쇠고리 2개(1)를 빼 8/21을 1에서 제한다",
    "decisiveStep": "여사건 합집합 계산 시 하트 열쇠고리 2개 선택 C(2,2)=1 중복 제거",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "이중 '적어도' 조건의 여사건 포함배제"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q15",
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
            "term": "포함배제의원리",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "적어도",
            "src": "stem"
          },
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
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-014"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_BAYES_INVERSE_POPULATION_X",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "어느 고등학교에서 지난 한 달 동안 $1, 2$학년 학생 총 $100$명이 도서관을 이용하였고, 이 중에서 $1$학년은 여학생의 비율이 $60\\%$, $2$학년은 여학생의 비율이 $40\\%$이었다. 도서관을 이용한 학생 중에서 임의로 뽑은 $1$명이 여학생일 때, 그 학생이 $1$학년일 확률은 $50\\%$이다. 이때 이 고등학교에서 지난 한 달 동안 도서관을 이용한 $1$학년 학생 수는? (5.3점)",
    "choices": [
      "$30$명",
      "$40$명",
      "$50$명",
      "$60$명",
      "$70$명"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} 1\\text{학년 학생 수를 } x\\text{라 하면 } & 2\\text{학년 학생 수는 } 100-x \\\\ P(1\\text{학년}\\mid \\text{여}) &= \\dfrac{0.6x}{0.6x + 0.4(100-x)} = 0.5 \\\\ 0.6x &= 0.4(100-x) = 40 - 0.4x \\implies x = 40 \\end{aligned}$$\n\n따라서 정답은 ②이다.",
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
    "difficultyReason": "비율 정보와 사후 조건부확률 50%를 역으로 연결해 미지의 1학년 인원수 x를 일차방정식으로 풀어야 한다",
    "primaryMethod": "1학년 인원 x와 2학년 100-x의 여학생 수 0.6x, 0.4(100-x)로 조건부확률 50% 방정식을 풀어 x=40을 구한다",
    "decisiveStep": "사후확률 0.5로부터 0.6x = 0.4(100-x) 일차방정식 수립",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "사후 조건부확률이 주어진 미지 집단 크기 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "비율",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "원소의개수",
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
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "rpmPrimaryRecordId": "H2-PS-RPM-066"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TOTAL_PROBABILITY_AND_BAYES_SUM",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "서로 다른 두 사건 $A, B$에 대하여 $P(A)=\\dfrac{2}{5}$, $P(B\\mid A)=\\dfrac{3}{4}$, $P(B\\mid A^C)=\\dfrac{1}{3}$일 때, $P(B)+P(A\\mid B)$의 값은? (5.5점)",
    "choices": [
      "$\\dfrac{9}{10}$",
      "$1$",
      "$\\dfrac{11}{10}$",
      "$\\dfrac{6}{5}$",
      "$\\dfrac{13}{10}$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} P(A\\cap B) &= P(A)P(B\\mid A) = \\dfrac{2}{5}\\times\\dfrac{3}{4} = \\dfrac{3}{10} \\\\ P(A^C\\cap B) &= P(A^C)P(B\\mid A^C) = \\dfrac{3}{5}\\times\\dfrac{1}{3} = \\dfrac{1}{5} \\\\ P(B) &= \\dfrac{3}{10}+\\dfrac{1}{5} = \\dfrac{1}{2} \\\\ P(A\\mid B) &= \\dfrac{P(A\\cap B)}{P(B)} = \\dfrac{\\frac{3}{10}}{\\frac{1}{2}} = \\dfrac{3}{5} \\\\ \\therefore P(B)+P(A\\mid B) &= \\dfrac{1}{2}+\\dfrac{3}{5} = \\dfrac{11}{10} \\end{aligned}$$\n\n따라서 정답은 ③이다.",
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
    "difficultyReason": "전확률로 P(B)를 구한 뒤 그 결과를 분모로 사용해 역방향 조건부확률 P(A|B)를 연달아 구해야 한다",
    "primaryMethod": "전확률 정리로 P(B)=1/2를 구하고 베이즈 정리로 P(A|B)=3/5를 구해 합 11/10을 계산한다",
    "decisiveStep": "P(B) = P(A)P(B|A)+P(A^C)P(B|A^C) = 1/2 산출 후 P(A∩B)/P(B) 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "전확률과 역조건부확률의 순차 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q17",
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
            "term": "확률",
            "src": "stem"
          },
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
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "rpmPrimaryRecordId": "H2-PS-RPM-066"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_CASE_TOTAL_PROBABILITY",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "어떤 야구팀이 홈 경기에서 이길 확률은 $\\dfrac{3}{5}$이고, 원정 경기에서 이길 확률은 $\\dfrac{2}{5}$라고 한다. 다음 경기가 홈 경기일 확률이 $\\dfrac{3}{4}$일 때, 다음 경기에서 이 야구팀이 이길 확률은? (5.4점)",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{9}{20}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{11}{20}$",
      "$\\dfrac{13}{20}$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} P(\\text{승리}) &= P(\\text{홈})P(\\text{승리}\\mid\\text{홈}) + P(\\text{원정})P(\\text{승리}\\mid\\text{원정}) \\\\ &= \\dfrac{3}{4}\\times\\dfrac{3}{5} + \\dfrac{1}{4}\\times\\dfrac{2}{5} = \\dfrac{9+2}{20} = \\dfrac{11}{20} \\end{aligned}$$\n\n따라서 정답은 ④이다.",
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
    "difficultyReason": "홈과 원정 두 배반 경우로 나누어 각각의 확률과 조건부 승률을 곱해 합산하는 표준 전확률 문항이다",
    "primaryMethod": "홈 경기(3/4×3/5)와 원정 경기(1/4×2/5)의 승리 확률을 전확률 정리로 합산해 11/20을 구한다",
    "decisiveStep": "P(원정)=1-3/4=1/4과 두 조건부 승률의 가중합 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "두 배반 조건의 전확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q18",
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
            "term": "전확률",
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
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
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
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_QUADRATIC_INTEGER_ROOT_ADDITION",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "배반사건"
    ],
    "content": "[서답형(서술형)1] $1$부터 $30$까지의 자연수 중 하나를 같은 확률로 택하여 $n$이라 한다. $x$에 대한 이차방정식 $6x^2-5nx+n^2=0$의 정수해가 존재할 확률을 풀이과정과 함께 구하시오. (총 4점)\n\n\n> 조건\n> 1. 주어진 방정식의 정수해가 존재할 필요충분조건을 '$n$이 ____인 것이다' 형태로 언급할 것\n\n\n> 2. 확률의 덧셈정리를 이용하는 과정이 포함될 것",
    "choices": [],
    "answer": "$\\dfrac{2}{3}$",
    "solution": "$$\\begin{aligned} &6x^2-5nx+n^2 = (2x-n)(3x-n) = 0 \\implies x = \\dfrac{n}{2} \\text{ 또는 } x = \\dfrac{n}{3} \\\\ &\\text{정수해가 존재할 필요충분조건은 } n\\text{이 } 2\\text{의 배수 또는 } 3\\text{의 배수인 것이다.} \\\\ &2\\text{의 배수 사건 } A,; 3\\text{의 배수 사건 } B\\text{라 하면 } P(A)=\\dfrac{15}{30},; P(B)=\\dfrac{10}{30},; P(A\\cap B)=\\dfrac{5}{30} \\\\ &\\therefore P(A\\cup B) = P(A)+P(B)-P(A\\cap B) = \\dfrac{15+10-5}{30} = \\dfrac{20}{30} = \\dfrac{2}{3} \\end{aligned}$$",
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
    "difficultyReason": "이차방정식의 두 근 n/2, n/3이 정수일 조건을 배수의 합집합으로 번역해 6의 배수 중복을 빼야 하는 서술형이다",
    "primaryMethod": "(2x-n)(3x-n)=0의 근 n/2, n/3에서 정수해 존재 조건을 n이 2 또는 3의 배수로 해석해 덧셈정리로 2/3을 구한다",
    "decisiveStep": "방정식 인수분해 후 2의 배수 또는 3의 배수 합사건 덧셈정리 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "이차방정식 정수근 조건과 확률의 덧셈정리 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem"
          },
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "배수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "정수해",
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
            "term": "인수분해",
            "src": "stem"
          },
          {
            "term": "확률의덧셈정리",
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
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-013"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_CIRCULAR_ADJACENT_SUM_COMPLEMENT",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건"
    ],
    "content": "[서답형(서술형)2] $1$부터 $7$까지의 등번호가 각각 적힌 조끼를 입은 축구선수 $7$명이 원탁에 같은 간격으로 둘러앉을 때, 어떤 이웃한 두 선수의 등번호의 합도 $12$ 이상이 되지 않도록 둘러앉을 확률을 풀이과정과 함께 구하시오. (총 4점)\n\n\n> 조건\n> 1. 확률의 덧셈정리를 이용하는 과정이 포함될 것\n\n\n> 2. 여사건의 확률을 구하는 과정이 포함될 것",
    "choices": [],
    "answer": "$\\dfrac{2}{5}$",
    "solution": "$$\\begin{aligned} &\\text{전체 원순열: } (7-1)! = 6! = 720 \\\\ &\\text{합이 12 이상인 이웃 쌍은 } \\{7, 6\\}\\text{과 } \\{7, 5\\}\\text{뿐이다.} \\\\ &A: 7\\text{과 } 6\\text{이 이웃 } \\implies P(A) = \\dfrac{5!\\times 2}{6!} = \\dfrac{1}{3} \\\\ &B: 7\\text{과 } 5\\text{가 이웃 } \\implies P(B) = \\dfrac{5!\\times 2}{6!} = \\dfrac{1}{3} \\\\ &A\\cap B: 5\\text{-}7\\text{-}6\\text{ 또는 } 6\\text{-}7\\text{-}5 \\\\ &\\implies P(A\\cap B) = \\dfrac{4!\\times 2}{6!} = \\dfrac{1}{15} \\\\ &P(A\\cup B) = \\dfrac{1}{3}+\\dfrac{1}{3}-\\dfrac{1}{15} = \\dfrac{9}{15} = \\dfrac{3}{5} \\\\ &\\therefore P = 1 - P(A\\cup B) = 1 - \\dfrac{3}{5} = \\dfrac{2}{5} \\end{aligned}$$",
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
    "difficultyReason": "원탁에서 합이 12 이상이 되는 두 쌍을 찾아 원순열·덧셈정리·여사건을 모두 연결해 서술해야 한다",
    "primaryMethod": "합이 12 이상인 쌍 {7,6}, {7,5}의 원순열 여사건 합사건 확률 3/5를 덧셈정리로 구해 1에서 뺀다",
    "decisiveStep": "합 ≥12 쌍이 {7,6}, {7,5} 2개뿐임을 확인하고 교사건 5-7-6 묶음 포함배제 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "원순열과 덧셈정리·여사건 결합 서술"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "배치",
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
            "term": "원순열",
            "src": "stem"
          },
          {
            "term": "확률의덧셈정리",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": [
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
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-014"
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
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_STEPWISE_PROBABILITY_SUBQUESTIONS",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "[서답형(서술형)3] 서로 다른 두 사건 $A, B$에 대하여 $P(A)=\\dfrac{1}{2}$, $P(B)=\\dfrac{1}{3}$, $P(B\\mid A)=\\dfrac{2}{5}$일 때, 다음 물음에 답하시오. (총 6점)\n(1) 확률의 곱셈정리를 이용하여 $P(A\\cap B)$의 값을 구하시오. (1점)\n(2) 확률의 덧셈정리를 이용하여 $P(A\\cup B)$의 값을 구하시오. (1점)\n(3) $P(B\\mid A\\cup B)$의 값을 풀이과정과 함께 구하시오. (2점)\n\n\n(4) $P(B^C\\mid A^C)$의 값을 풀이과정과 함께 구하시오. (2점)",
    "choices": [],
    "answer": "(1) $\\dfrac{1}{5}$, (2) $\\dfrac{19}{30}$, (3) $\\dfrac{10}{19}$, (4) $\\dfrac{11}{15}$",
    "solution": "$$\\begin{aligned} \\text{(1) } & P(A\\cap B) = P(A)P(B\\mid A) = \\dfrac{1}{2}\\times\\dfrac{2}{5} = \\dfrac{1}{5} \\\\ \\text{(2) } & P(A\\cup B) = P(A)+P(B)-P(A\\cap B) = \\dfrac{1}{2}+\\dfrac{1}{3}-\\dfrac{1}{5} = \\dfrac{19}{30} \\\\ \\text{(3) } & B\\subset (A\\cup B) \\implies P(B\\mid A\\cup B) = \\dfrac{P(B)}{P(A\\cup B)} = \\dfrac{\\frac{1}{3}}{\\frac{19}{30}} = \\dfrac{10}{19} \\\\ \\text{(4) } & P(B^C\\mid A^C) = \\dfrac{P(A^C\\cap B^C)}{P(A^C)} = \\dfrac{1-P(A\\cup B)}{1-P(A)} = \\dfrac{1-\\frac{19}{30}}{1-\\frac{1}{2}} = \\dfrac{\\frac{11}{30}}{\\frac{1}{2}} = \\dfrac{11}{15} \\end{aligned}$$",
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
    "difficultyReason": "4개 소문항을 통해 교사건, 합사건, 포함관계 조건부확률, 여사건 조건부확률을 단계적으로 연결해야 한다",
    "primaryMethod": "곱셈정리로 P(A∩B)=1/5, 덧셈정리로 P(A∪B)=19/30을 구한 뒤 포함관계와 드모르간 법칙으로 두 조건부확률을 계산한다",
    "decisiveStep": "P(B^C∩A^C) = 1 - P(A∪B) = 11/30 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "곱셈·덧셈·여사건 조건부확률 소문항 연쇄"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q21",
      "format": "서답형",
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
            "term": "교집합",
            "src": "stem"
          },
          {
            "term": "합집합",
            "src": "stem"
          },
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
            "term": "확률의곱셈정리",
            "src": "stem"
          },
          {
            "term": "확률의덧셈정리",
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
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_BRANCH_BAYES_THREE_PART",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "[서답형(서술형)4] 빨간 주머니에 흰 공 $2$개와 검은 공 $3$개가, 파란 주머니에 흰 공 $1$개와 검은 공 $3$개가 들어 있다. 빨간 주머니에서 임의로 공을 하나 꺼낸 다음, 흰 공이 나왔으면 파란 주머니에서 임의로 공을 하나 꺼내고, 검은 공이 나왔으면 그 공을 다시 넣지 않은 채로 빨간 주머니에서 임의로 공을 하나 다시 꺼낸다. 다음 물음에 답하시오. (총 6점)\n(1) 첫 번째에 꺼낸 공은 흰색이고 두 번째에 꺼낸 공은 검은색일 확률을 풀이과정과 함께 구하시오. (1점)\n(2) 두 번째에 꺼낸 공이 검은색일 확률을 풀이과정과 함께 구하시오. (2점)\n\n\n(3) 두 번째에 꺼낸 공이 검은색이었을 때, 첫 번째에 꺼낸 공이 흰색이었을 확률을 풀이과정과 함께 구하시오. (3점)",
    "choices": [],
    "answer": "(1) $\\dfrac{3}{10}$, (2) $\\dfrac{3}{5}$, (3) $\\dfrac{1}{2}$",
    "solution": "$$\\begin{aligned} \\text{(1) } & P(\\text{흰}, \\text{검}) = \\dfrac{2}{5}\\times\\dfrac{3}{4} = \\dfrac{3}{10} \\\\ \\text{(2) } & P(\\text{검}, \\text{검}) = \\dfrac{3}{5}\\times\\dfrac{2}{4} = \\dfrac{3}{10} \\\\ & P(\\text{둘째 검}) = \\dfrac{3}{10}+\\dfrac{3}{10} = \\dfrac{3}{5} \\\\ \\text{(3) } & P(\\text{첫째 흰}\\mid \\text{둘째 검}) = \\dfrac{\\frac{3}{10}}{\\frac{3}{5}} = \\dfrac{1}{2} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 대수·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "stat-chart-figure-v1",
      "reason": "주머니 선택에 따라 확률이 달라지는 두 갈래를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 추출 결과에 따라 두 번째 시행의 대상 주머니가 바뀌는 비대칭 분기 구조를 따라 전확률과 사후확률을 순차 계산해야 한다",
    "primaryMethod": "첫 번째 공 색에 따라 주머니를 전환하거나(파란 주머니 3/4) 비복원 추출(빨간 주머니 2/4)해 전확률 3/5과 사후확률 1/2을 구한다",
    "decisiveStep": "첫째 검은색 후 빨간 주머니 비복원 추출 확률 2/4=1/2 구분",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "조건 분기 시행의 전확률 및 베이즈 사후확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "24_팔마고_1학기_기말_고2_확률과통계_유사_Q22",
      "format": "서답형",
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
            "term": "확률",
            "src": "stem"
          },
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
            "term": "확률의곱셈정리",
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
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "rpmPrimaryRecordId": "H2-PS-RPM-066",
    "solutionImage": "assets/images/24_팔마고_1학기_기말_고2_확률과통계_유사/q22-solution.svg",
    "solutionImageAlt": "첫째가 흰 공이면 파란 주머니에서 둘째 검은 공이 나올 확률이 4분의 3이고, 첫째가 검은 공이면 빨간 주머니에서 그 확률이 2분의 1이다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "첫째 공의 색에 따라 둘째 공의 확률이 달라진다.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/24_팔마고_1학기_기말_고2_확률과통계_유사/q22-solution.plan.json"
  }
];
