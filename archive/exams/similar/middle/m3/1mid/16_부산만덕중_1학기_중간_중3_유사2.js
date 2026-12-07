/* 2016학년도 부산만덕중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "16_부산만덕중_1학기_중간_중3_유사2";
window.examDisplayTitle = "16_부산만덕중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "16_부산만덕중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/16_부산만덕중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2009",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 26,
  totalScore: 100,
  generatedAt: "2026-12-02"
};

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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 바르게 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "개념판별"
    ],
    "content": "다음 중 제곱근을 바르게 구한 것은? [3점]",
    "choices": [
      "$0$의 제곱근은 없다.",
      "$12$의 제곱근은 $6$과 $-6$이다.",
      "$11$의 제곱근은 $\\pm\\sqrt{11}$이다.",
      "$\\dfrac{5}{4}$의 제곱근은 $\\pm\\dfrac{\\sqrt{5}}{4}$이다.",
      "$2.5$의 제곱근은 $0.5$와 $-0.5$이다."
    ],
    "answer": "③",
    "solution": "• $11$의 제곱근은 $\\pm\\sqrt{11}$이다. (참)\n• $0$의 제곱근은 $0$이다.\n• $12$의 제곱근은 $\\pm\\sqrt{12} = \\pm 2\\sqrt{3}$이다.\n• $\\dfrac{5}{4}$의 제곱근은 $\\pm\\sqrt{\\dfrac{5}{4}} = \\pm\\dfrac{\\sqrt{5}}{2}$이다.\n• $2.5$의 제곱근은 $\\pm\\sqrt{2.5}$이다. ($0.5^2 = 0.25$)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수·소수·$0$·양수의 제곱근을 바르게 구했는지 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "제곱해서 주어진 수가 되는 수 두 개(또는 $0$)를 확인한다.",
    "decisiveStep": "$11$의 제곱근이 $\\pm\\sqrt{11}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_FIND_CORRECT",
      "templateKey": null,
      "why": "제곱근 바르게 구하기"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_NEGATIVE_SQUARE_ROOT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개제곱근"
          }
        ],
        "goal": [
          {
            "term": "옳은것"
          }
        ],
        "method": [
          {
            "term": "제곱근의뜻"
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
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "두 정사각형의 넓이를 이용한 직사각형 넓이",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "직사각형넓이",
      "제곱근곱셈"
    ],
    "content": "아래 그림과 같이 직사각형 $\\mathrm{ABCD}$의 가로와 세로의 길이를 각각 한 변으로 하는 두 정사각형을 그렸더니 그 넓이가 각각 $3$과 $7$이 되었다. 이때 직사각형 $\\mathrm{ABCD}$의 넓이는? [3점]",
    "choices": [
      "$3$",
      "$\\sqrt{10}$",
      "$\\sqrt{21}$",
      "$5$",
      "$21$"
    ],
    "answer": "③",
    "solution": "직사각형 $\\mathrm{ABCD}$의 가로의 길이는 $\\sqrt{3}$, 세로의 길이는 $\\sqrt{7}$이다.\n따라서 직사각형 $\\mathrm{ABCD}$의 넓이는 $\\sqrt{3} \\times \\sqrt{7} = \\sqrt{21}$이다.",
    "questionPlan": {"mode":"ENGINE_PLAN","capability":"construction-spike-v1","planPath":"archive/tools/geometry-equation/production/plans/16_부산만덕중_1학기_중간_중3_유사2/q02-problem.plan.json"},
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정사각형 넓이로부터 직사각형의 가로·세로 길이를 제곱근으로 구해 곱하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "가로 $\\sqrt{3}$과 세로 $\\sqrt{7}$을 곱해 넓이를 구한다.",
    "decisiveStep": "$\\sqrt{3} \\times \\sqrt{7} = \\sqrt{21}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RECT_SIDE_SQ_AREA",
      "templateKey": null,
      "why": "정사각형 변 직사각형 넓이"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두정사각형넓이3,7"
          }
        ],
        "goal": [
          {
            "term": "직사각형넓이"
          }
        ],
        "method": [
          {
            "term": "제곱근곱셈"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/16_부산만덕중_1학기_중간_중3_유사2/q02-problem.svg",
    "imageAlt": "직사각형 ABCD의 가로변 AB에는 넓이 3인 정사각형, 세로변 AD에는 넓이 7인 정사각형이 붙어 있다.",
    "imageSizeOverride": "tall",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/16_부산만덕중_1학기_중간_중3_유사2/q02-problem.plan.json"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 성질 사칙연산 정오 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "사칙연산"
    ],
    "content": "다음 중 계산이 옳은 것은? [3점]",
    "choices": [
      "$\\sqrt{64} - \\sqrt{(-5)^2} = -3$",
      "$(\\sqrt{0.7})^2 - \\sqrt{1.69} = 0.6$",
      "$(\\sqrt{3})^2 + \\sqrt{(-11)^2} = -8$",
      "$\\sqrt{6^2} \\times \\sqrt{(-4)^2} = 24$",
      "$(-\\sqrt{27})^2 \\div \\sqrt{(-9)^2} = -3$"
    ],
    "answer": "④",
    "solution": "• $\\sqrt{6^2} \\times \\sqrt{(-4)^2} = 6 \\times 4 = 24$ (참)\n• $\\sqrt{64} - \\sqrt{(-5)^2} = 8 - 5 = 3$\n• $(\\sqrt{0.7})^2 - \\sqrt{1.69} = 0.7 - 1.3 = -0.6$\n• $(\\sqrt{3})^2 + \\sqrt{(-11)^2} = 3 + 11 = 14$\n• $(-\\sqrt{27})^2 \\div \\sqrt{(-9)^2} = 27 \\div 9 = 3$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 성질을 적용할 때 음수의 제곱의 양의 제곱근을 양수로 꺼내 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 항을 양수로 꺼낸 뒤 사칙연산을 수행해 등식이 성립하는 것을 찾는다.",
    "decisiveStep": "$6 \\times 4 = 24$만 옳음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_PROP_CALC_TF",
      "templateKey": null,
      "why": "제곱근 성질 계산 판별"
    },
    "crossConceptKeys": [
      "CC_SQUARE_OF_SQUARE_ROOT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근등식5개"
          }
        ],
        "goal": [
          {
            "term": "옳은계산"
          }
        ],
        "method": [
          {
            "term": "제곱근성질"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "유리수와 제곱근의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "음수제곱근비교"
    ],
    "content": "다음 중 두 수의 대소를 비교한 것으로 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{0.03} > 0.3$",
      "$\\sqrt{\\dfrac{1}{3}} < \\dfrac{1}{2}$",
      "$4 > \\sqrt{17}$",
      "$-\\dfrac{7}{2} < -\\sqrt{11}$",
      "$-3 < -\\sqrt{10}$"
    ],
    "answer": "④",
    "solution": "• $\\dfrac{7}{2} = \\sqrt{\\dfrac{49}{4}} = \\sqrt{12.25} > \\sqrt{11}$이므로 $-\\dfrac{7}{2} < -\\sqrt{11}$이다. (참)\n• $0.3 = \\sqrt{0.09} > \\sqrt{0.03}$\n• $\\dfrac{1}{2} = \\sqrt{\\dfrac{1}{4}} < \\sqrt{\\dfrac{1}{3}}$\n• $4 = \\sqrt{16} < \\sqrt{17}$\n• $-3 = -\\sqrt{9} > -\\sqrt{10}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수·분수·음수를 근호 안에 넣어 두 수의 대소를 비교하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "유리수를 근호 안으로 넣고 음수는 절댓값이 클수록 작음을 적용한다.",
    "decisiveStep": "$-\\frac{7}{2} = -\\sqrt{12.25} < -\\sqrt{11}$이 참임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SURD_PAIR_COMPARE",
      "templateKey": null,
      "why": "두 수 대소 비교"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_ORDERING"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부등식5개"
          }
        ],
        "goal": [
          {
            "term": "옳은것"
          }
        ],
        "method": [
          {
            "term": "제곱근대소비교"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수인 것 모두 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "무리수",
      "순환소수제곱근"
    ],
    "content": "&lt;보기&gt; 중에서 무리수인 것을 모두 찾으면? [3점]<div class='box'>ㄱ. $\\sqrt{25}$ &nbsp;&nbsp;&nbsp;&nbsp; ㄴ. $\\sqrt{0.\\dot{1}}$ &nbsp;&nbsp;&nbsp;&nbsp; ㄷ. $3\\sqrt{5}$<br>ㄹ. $\\sqrt{2.\\dot{6}}$ &nbsp;&nbsp;&nbsp;&nbsp; ㅁ. $\\sqrt{6} - 2$ &nbsp;&nbsp;&nbsp;&nbsp; ㅂ. $\\sqrt{20} - 2\\sqrt{5}$</div>",
    "choices": [
      "ㄱ, ㄷ, ㅁ",
      "ㄴ, ㄷ, ㅁ",
      "ㄴ, ㄹ, ㅂ",
      "ㄷ, ㅁ, ㅂ",
      "ㄷ, ㄹ, ㅁ"
    ],
    "answer": "⑤",
    "solution": "• ㄱ. $\\sqrt{25} = 5$ (유리수)\n• ㄴ. $\\sqrt{0.\\dot{1}} = \\sqrt{\\dfrac{1}{9}} = \\dfrac{1}{3}$ (유리수)\n• ㄷ. $3\\sqrt{5}$ (무리수)\n• ㄹ. $\\sqrt{2.\\dot{6}} = \\sqrt{\\dfrac{24}{9}} = \\dfrac{2\\sqrt{6}}{3}$ (무리수)\n• ㅁ. $\\sqrt{6} - 2$ (무리수)\n• ㅂ. $\\sqrt{20} - 2\\sqrt{5} = 2\\sqrt{5} - 2\\sqrt{5} = 0$ (유리수)\n따라서 무리수는 ㄷ, ㄹ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환소수의 제곱근과 동류항이 소거되는 식($\\sqrt{20}-2\\sqrt{5}=0$)을 구분해 무리수를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "순환소수를 분수로 고쳐 제곱수 여부를 확인하고 $\\sqrt{20}-2\\sqrt{5}=0$임을 계산한다.",
    "decisiveStep": "ㄷ, ㄹ, ㅁ만 무리수임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_SELECT_ALL",
      "templateKey": null,
      "why": "무리수 모두 고르기"
    },
    "crossConceptKeys": [
      "CC_IRRATIONAL_NUMBER_DEF"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기6개실수"
          }
        ],
        "goal": [
          {
            "term": "무리수선택"
          }
        ],
        "method": [
          {
            "term": "분수변환"
          },
          {
            "term": "동류항소거"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근표 읽기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근표",
      "표읽기"
    ],
    "content": "다음은 제곱근표의 일부이다. 이 표를 이용하여 제곱근의 근삿값을 구한 것으로 옳은 것은? [3점]\n\n| 수 | 0 | 1 | 2 | 3 | 4 |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| 2.1 | 1.449 | 1.453 | 1.456 | 1.459 | 1.463 |\n| 2.2 | 1.483 | 1.487 | 1.490 | 1.493 | 1.497 |\n| 2.3 | 1.517 | 1.520 | 1.523 | 1.526 | 1.530 |\n| 2.4 | 1.549 | 1.552 | 1.556 | 1.559 | 1.562 |\n| 2.5 | 1.581 | 1.584 | 1.587 | 1.591 | 1.594 |\n\n| 수 | 5 | 6 | 7 | 8 | 9 |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| 2.1 | 1.466 | 1.470 | 1.473 | 1.476 | 1.480 |\n| 2.2 | 1.500 | 1.503 | 1.507 | 1.510 | 1.513 |\n| 2.3 | 1.533 | 1.536 | 1.539 | 1.543 | 1.546 |\n| 2.4 | 1.565 | 1.568 | 1.572 | 1.575 | 1.578 |\n| 2.5 | 1.597 | 1.600 | 1.603 | 1.606 | 1.609 |",
    "choices": [
      "$\\sqrt{2.11} \\approx 1.456$",
      "$\\sqrt{2.23} \\approx 1.497$",
      "$\\sqrt{2.38} \\approx 1.543$",
      "$\\sqrt{2.4} \\approx 1.552$",
      "$\\sqrt{2.57} \\approx 1.597$"
    ],
    "answer": "③",
    "solution": "표에서 $2.3$의 가로줄과 $8$의 세로줄이 만나는 수는 $1.543$이므로 $\\sqrt{2.38} = 1.543$이다.\n• $\\sqrt{2.11} = 1.453$, $\\sqrt{2.23} = 1.493$, $\\sqrt{2.4} = \\sqrt{2.40} = 1.549$, $\\sqrt{2.57} = 1.603$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표의 가로줄(처음 두 자리)과 세로줄(셋째 자리) 교차 칸을 바르게 읽는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2.3$의 행과 $8$의 열이 만나는 값을 표에서 찾는다.",
    "decisiveStep": "$\\sqrt{2.38} = 1.543$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_READ",
      "templateKey": null,
      "why": "제곱근표 읽기"
    },
    "crossConceptKeys": [
      "CC_SQRT_TABLE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근표"
          }
        ],
        "goal": [
          {
            "term": "옳은값"
          }
        ],
        "method": [
          {
            "term": "행열읽기"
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
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "자유낙하 시간 공식에 대입해 제곱근 정리",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "실생활응용",
      "근호변형"
    ],
    "content": "지면으로부터 $h\\,\\text{m}$의 높이에서 물체를 떨어뜨렸을 때, 땅에 닿을 때까지 걸리는 시간은 $\\sqrt{\\dfrac{h}{4.9}}$초라고 한다. $245\\,\\text{m}$의 높이에서 물체를 떨어뜨렸을 때, 땅에 닿을 때까지 걸리는 시간을 $a\\sqrt{b}$초($a, b$는 자연수, $b$는 가장 작은 자연수)로 나타낼 때, $a + b$의 값은? [4점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$12$"
    ],
    "answer": "①",
    "solution": "$h = 245$를 대입하면 $\\sqrt{\\dfrac{245}{4.9}} = \\sqrt{\\dfrac{2450}{49}} = \\sqrt{50} = 5\\sqrt{2}$이다.\n따라서 $a = 5, b = 2$이므로 $a + b = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공식에 높이를 대입해 분수 근호 안을 정수로 약분한 뒤 $a\\sqrt{b}$ 꼴로 바꾸어 $a+b$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "분모·분자에 $10$을 곱해 $49$로 약분한 뒤 제곱인수를 밖으로 꺼낸다.",
    "decisiveStep": "$a, b$를 구해 합 $a + b$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FALL_TIME_SURD",
      "templateKey": null,
      "why": "낙하 시간 제곱근"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "시간공식"
          },
          {
            "term": "높이h"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "분수약분근호변형"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "대소 조건이 있는 두 문자의 제곱근 식 정리",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "부호판별"
    ],
    "content": "$b < a < 0$일 때, $\\sqrt{(-3a)^2} - (\\sqrt{-b})^2 + \\sqrt{(a - b)^2}$을 간단히 하면? [4점]",
    "choices": [
      "$-2a$",
      "$-4a + 2b$",
      "$2a - 2b$",
      "$-2a + 2b$",
      "$-4a$"
    ],
    "answer": "①",
    "solution": "$b < a < 0$이므로 $-3a > 0$, $-b > 0$, $a - b > 0$이다.\n따라서 $\\sqrt{(-3a)^2} = -3a$, $(\\sqrt{-b})^2 = -b$, $\\sqrt{(a - b)^2} = a - b$이다.\n주어진 식에 대입하면 $(-3a) - (-b) + (a - b) = -3a + b + a - b = -2a$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$b < a < 0$ 조건에서 $-3a, -b, a-b$의 부호가 모두 양수임을 파악해 식을 정리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$b < a < 0$에서 $-3a > 0$, $-b > 0$, $a - b > 0$임을 판정한다.",
    "decisiveStep": "$-3a + b + a - b = -2a$로 간단히 하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TWO_VAR_SIGN",
      "templateKey": null,
      "why": "두 문자 부호 식 정리"
    },
    "crossConceptKeys": [
      "CC_SQUARE_OF_SQUARE_ROOT"
    ],
    "conditionKeys": [
      "COND_SIGN_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "b<a<0"
          },
          {
            "term": "제곱근식"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "부호판별"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "세 무리수의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "무리수비교"
    ],
    "content": "세 수 $\\mathrm{A} = \\sqrt{72}$, $\\mathrm{B} = 5 - \\sqrt{2}$, $\\mathrm{C} = \\sqrt{18} + 1$의 대소 관계로 옳은 것은? [4점]",
    "choices": [
      "$\\mathrm{A} < \\mathrm{B} < \\mathrm{C}$",
      "$\\mathrm{A} < \\mathrm{C} < \\mathrm{B}$",
      "$\\mathrm{C} < \\mathrm{B} < \\mathrm{A}$",
      "$\\mathrm{B} < \\mathrm{C} < \\mathrm{A}$",
      "$\\mathrm{B} < \\mathrm{A} < \\mathrm{C}$"
    ],
    "answer": "④",
    "solution": "$\\mathrm{A} = 6\\sqrt{2}$, $\\mathrm{C} = 3\\sqrt{2} + 1$이다.\n$\\mathrm{C} - \\mathrm{B} = (3\\sqrt{2} + 1) - (5 - \\sqrt{2}) = 4\\sqrt{2} - 4 = \\sqrt{32} - \\sqrt{16} > 0$이므로 $\\mathrm{B} < \\mathrm{C}$이다.\n$\\mathrm{A} - \\mathrm{C} = 6\\sqrt{2} - (3\\sqrt{2} + 1) = 3\\sqrt{2} - 1 = \\sqrt{18} - \\sqrt{1} > 0$이므로 $\\mathrm{C} < \\mathrm{A}$이다.\n따라서 $\\mathrm{B} < \\mathrm{C} < \\mathrm{A}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{72}=6\\sqrt{2}$, $\\sqrt{18}=3\\sqrt{2}$로 변형한 뒤 차의 부호로 대소를 비교하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\mathrm{C} - \\mathrm{B}$와 $\\mathrm{A} - \\mathrm{C}$의 부호를 각각 판별한다.",
    "decisiveStep": "$\\mathrm{B} < \\mathrm{C} < \\mathrm{A}$ 순서를 확정하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_SURD_ORDER",
      "templateKey": null,
      "why": "세 무리수 대소 비교"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_ORDERING"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "세수A,B,C"
          }
        ],
        "goal": [
          {
            "term": "대소관계"
          }
        ],
        "method": [
          {
            "term": "차의부호판별"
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
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 정사각형과 좌우 대응점의 일차결합",
    "category": "제곱근과 실수",
    "tags": [
      "수직선무리수",
      "정사각형"
    ],
    "content": "모눈 한 칸의 가로와 세로의 길이가 각각 $1$인 모눈종이 위의 수직선에서, 점 $\\mathrm{A}(1)$을 한 꼭짓점으로 하고 가로 $2$, 세로 $1$인 직각삼각형의 빗변을 한 변으로 하는 정사각형 $\\mathrm{ABCD}$가 있다. 점 $\\mathrm{A}$를 중심으로 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AP}}$가 되도록 점 $\\mathrm{A}$의 왼쪽에 점 $\\mathrm{P}$를, $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AQ}}$가 되도록 점 $\\mathrm{A}$의 오른쪽에 점 $\\mathrm{Q}$를 각각 잡았다. 점 $\\mathrm{P}$에 대응하는 수를 $a$, 점 $\\mathrm{Q}$에 대응하는 수를 $b$라 할 때, $3a - 2b$의 값은? [4점]",
    "choices": [
      "$1 - 5\\sqrt{5}$",
      "$1 - 4\\sqrt{5}$",
      "$5 - 5\\sqrt{5}$",
      "$1 - \\sqrt{5}$",
      "$1 + 5\\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "정사각형 $\\mathrm{ABCD}$의 한 변의 길이는 $\\sqrt{2^2 + 1^2} = \\sqrt{5}$이다.\n점 $\\mathrm{A}(1)$을 중심으로 왼쪽에 점 $\\mathrm{P}$, 오른쪽에 점 $\\mathrm{Q}$를 잡았으므로\n$a = 1 - \\sqrt{5}$, $b = 1 + \\sqrt{5}$이다.\n따라서 $3a - 2b = 3(1 - \\sqrt{5}) - 2(1 + \\sqrt{5}) = 3 - 3\\sqrt{5} - 2 - 2\\sqrt{5} = 1 - 5\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "grid_square_two_arcs_number_line",
      "description": "모눈 한 칸이 1인 수직선 위 점 A(1)을 꼭짓점으로 하는 한 변 sqrt(5)인 정사각형 ABCD에서 A를 중심으로 왼쪽에 P, 오른쪽에 Q를 잡은 그림",
      "labels": [
        "P(a)",
        "A(1)",
        "Q(b)",
        "B",
        "C",
        "D"
      ],
      "reason": "모눈종이 위 기울어진 정사각형과 좌우 원호 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울어진 정사각형의 한 변 $\\sqrt{5}$를 구한 뒤 기준점 $1$의 좌우 좌표 $a, b$에 대해 $3a - 2b$를 계산하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a = 1 - \\sqrt{5}$, $b = 1 + \\sqrt{5}$를 구해 $3a - 2b$에 대입한다.",
    "decisiveStep": "$3(1-\\sqrt{5}) - 2(1+\\sqrt{5}) = 1 - 5\\sqrt{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQ_NUM_LINE_COMB",
      "templateKey": null,
      "why": "수직선 정사각형 좌표 결합"
    },
    "crossConceptKeys": [
      "CC_NUMBER_LINE_IRRATIONAL",
      "CC_RADICAL_ADD_SUB"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기준점A(1)"
          },
          {
            "term": "한변√5정사각형"
          }
        ],
        "goal": [
          {
            "term": "3a-2b"
          }
        ],
        "method": [
          {
            "term": "수직선좌표"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/16_부산만덕중_1학기_중간_중3_유사2/q10-solution.svg",
    "solutionImageAlt": "한 변의 길이가 √5이므로 A(1)에서 왼쪽 P와 오른쪽 Q까지의 거리가 각각 √5이다.",
    "solutionImageCaption": "한 변의 길이가 √5이므로 A(1)에서 왼쪽 P와 오른쪽 Q까지의 거리가 각각 √5이다."
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "0<a<1일 때 네 수의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "범위비교"
    ],
    "content": "$a > 1$일 때, 다음 네 수를 **작은 것부터** 차례대로 나열한 것은? [4점]<div class='box'>$a,\\quad a^2,\\quad \\sqrt{a},\\quad \\sqrt{\\dfrac{1}{a}}$</div>",
    "choices": [
      "$\\sqrt{a},\\; \\sqrt{\\dfrac{1}{a}},\\; a,\\; a^2$",
      "$a^2,\\; a,\\; \\sqrt{a},\\; \\sqrt{\\dfrac{1}{a}}$",
      "$\\sqrt{\\dfrac{1}{a}},\\; a,\\; \\sqrt{a},\\; a^2$",
      "$\\sqrt{\\dfrac{1}{a}},\\; \\sqrt{a},\\; a,\\; a^2$",
      "$a,\\; \\sqrt{a},\\; \\sqrt{\\dfrac{1}{a}},\\; a^2$"
    ],
    "answer": "④",
    "solution": "$a > 1$이므로 예를 들어 $a = 4$를 대입하면 $\\sqrt{\\dfrac{1}{a}} = \\dfrac{1}{2}$, $\\sqrt{a} = 2$, $a = 4$, $a^2 = 16$이다.\n일반적으로 $a > 1$일 때 $\\sqrt{\\dfrac{1}{a}} < 1 < \\sqrt{a} < a < a^2$이므로 작은 것부터 나열하면 $\\sqrt{\\dfrac{1}{a}},\\; \\sqrt{a},\\; a,\\; a^2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a > 1$ 범위에서 역수의 제곱근, 제곱근, 자기 자신, 제곱의 대소 관계를 비교하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a > 1$에서 $\\sqrt{\\frac{1}{a}} < 1$이고 $1 < \\sqrt{a} < a < a^2$임을 비교한다.",
    "decisiveStep": "$\\sqrt{\\frac{1}{a}}, \\sqrt{a}, a, a^2$ 순서를 확정하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_VAR_POWER_ORDER",
      "templateKey": null,
      "why": "범위별 거듭제곱 대소"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_ORDERING"
    ],
    "conditionKeys": [
      "COND_SIGN_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "a>1"
          },
          {
            "term": "네수"
          }
        ],
        "goal": [
          {
            "term": "작은것부터나열"
          }
        ],
        "method": [
          {
            "term": "대소비교"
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
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근의 덧셈과 뺄셈 정오 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근덧셈뺄셈",
      "분모의유리화"
    ],
    "content": "다음 중 계산이 옳은 것은? [4점]",
    "choices": [
      "$6\\sqrt{5} - \\dfrac{15}{\\sqrt{5}} = 2\\sqrt{5}$",
      "$\\sqrt{50} + \\sqrt{18} - \\sqrt{98} = 2\\sqrt{2}$",
      "$\\sqrt{8} - \\sqrt{32} + \\sqrt{72} = -4\\sqrt{2}$",
      "$\\sqrt{12} - \\dfrac{6}{\\sqrt{3}} + \\sqrt{27} = 4\\sqrt{3}$",
      "$\\sqrt{27} - \\sqrt{48} - \\sqrt{75} = -6\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "• $\\sqrt{27} - \\sqrt{48} - \\sqrt{75} = 3\\sqrt{3} - 4\\sqrt{3} - 5\\sqrt{3} = -6\\sqrt{3}$ (참)\n• $6\\sqrt{5} - 3\\sqrt{5} = 3\\sqrt{5}$\n• $5\\sqrt{2} + 3\\sqrt{2} - 7\\sqrt{2} = \\sqrt{2}$\n• $2\\sqrt{2} - 4\\sqrt{2} + 6\\sqrt{2} = 4\\sqrt{2}$\n• $2\\sqrt{3} - 2\\sqrt{3} + 3\\sqrt{3} = 3\\sqrt{3}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 변형과 분모의 유리화가 섞인 $5$개 식의 덧셈·뺄셈 중 옳은 하나를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "다섯 식을 각각 $k\\sqrt{a}$ 꼴로 간단히 하여 좌우변을 확인한다.",
    "decisiveStep": "$3\\sqrt{3} - 4\\sqrt{3} - 5\\sqrt{3} = -6\\sqrt{3}$만 옳음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ADD_SUB_TF",
      "templateKey": null,
      "why": "제곱근 덧셈뺄셈 판별"
    },
    "crossConceptKeys": [
      "CC_RADICAL_ADD_SUB",
      "CC_RATIONALIZE_DENOMINATOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근등식5개"
          }
        ],
        "goal": [
          {
            "term": "옳은계산"
          }
        ],
        "method": [
          {
            "term": "근호변형"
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
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "음의 무리수를 포함한 식의 정수·소수 부분과 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정수부분소수부분",
      "분모의유리화"
    ],
    "content": "$6 - \\sqrt{5}$의 정수 부분을 $a$, 소수 부분을 $b$라 할 때, $\\dfrac{4}{2a - b}$의 값은? [5점]",
    "choices": [
      "$3 + \\sqrt{5}$",
      "$\\dfrac{3 + \\sqrt{5}}{2}$",
      "$4 - \\sqrt{5}$",
      "$\\dfrac{3 + \\sqrt{5}}{4}$",
      "$3 - \\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "$2 < \\sqrt{5} < 3$이므로 $-3 < -\\sqrt{5} < -2$, 즉 $3 < 6 - \\sqrt{5} < 4$이다.\n따라서 정수 부분은 $a = 3$이고, 소수 부분은 $b = (6 - \\sqrt{5}) - 3 = 3 - \\sqrt{5}$이다.\n그러므로 $2a - b = 6 - (3 - \\sqrt{5}) = 3 + \\sqrt{5}$이고,\n$\\dfrac{4}{2a - b} = \\dfrac{4}{3 + \\sqrt{5}} = \\dfrac{4(3 - \\sqrt{5})}{9 - 5} = 3 - \\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$6 - \\sqrt{5}$의 범위를 부등호 반전으로 구해 $a, b$를 찾은 뒤 분모를 유리화해 약분하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$3 < 6 - \\sqrt{5} < 4$에서 $a = 3, b = 3 - \\sqrt{5}$를 구한 뒤 $\\frac{4}{3+\\sqrt{5}}$를 유리화한다.",
    "decisiveStep": "$\\frac{4(3-\\sqrt{5})}{4} = 3 - \\sqrt{5}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_FRAC_RATIONALIZE",
      "templateKey": null,
      "why": "정수·소수부분과 유리화"
    },
    "crossConceptKeys": [
      "CC_INTEGER_FRACTIONAL_PART",
      "CC_RATIONALIZE_DENOMINATOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "6-√5"
          }
        ],
        "goal": [
          {
            "term": "4/(2a-b)"
          }
        ],
        "method": [
          {
            "term": "정수소수부분"
          },
          {
            "term": "유리화"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "제곱근의 사칙연산과 분모의 유리화 혼합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "혼합계산",
      "분모의유리화"
    ],
    "content": "$(\\sqrt{5^3} - \\sqrt{80}) \\div \\sqrt{(-5)^2} + 2\\sqrt{20} \\times \\dfrac{1}{\\sqrt{5} - 1}$을 간단히 하면? [4점]",
    "choices": [
      "$10 + \\sqrt{5}$",
      "$5 + \\dfrac{6\\sqrt{5}}{5}$",
      "$5 + \\dfrac{4\\sqrt{5}}{5}$",
      "$4 + \\dfrac{6\\sqrt{5}}{5}$",
      "$5 - \\dfrac{6\\sqrt{5}}{5}$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{5^3} - \\sqrt{80} = 5\\sqrt{5} - 4\\sqrt{5} = \\sqrt{5}$이고 $\\sqrt{(-5)^2} = 5$이므로 앞부분은 $\\dfrac{\\sqrt{5}}{5}$이다.\n뒷부분은 $2\\sqrt{20} = 4\\sqrt{5}$이고 $\\dfrac{1}{\\sqrt{5} - 1} = \\dfrac{\\sqrt{5} + 1}{4}$이므로\n$4\\sqrt{5} \\times \\dfrac{\\sqrt{5} + 1}{4} = \\sqrt{5}(\\sqrt{5} + 1) = 5 + \\sqrt{5}$이다.\n따라서 전체 식은 $\\dfrac{\\sqrt{5}}{5} + 5 + \\sqrt{5} = 5 + \\dfrac{6\\sqrt{5}}{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 변형, 나눗셈, 분모의 유리화가 모두 포함된 혼합 식을 순서대로 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "앞 항을 $\\frac{\\sqrt{5}}{5}$로 정리하고 뒷 항의 분모를 유리화하여 $4$를 약분한다.",
    "decisiveStep": "$\\frac{\\sqrt{5}}{5} + 5 + \\sqrt{5} = 5 + \\frac{6\\sqrt{5}}{5}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIXED_CALC",
      "templateKey": null,
      "why": "제곱근 혼합 계산"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV",
      "CC_RATIONALIZE_DENOMINATOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "혼합제곱근식"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "근호변형"
          },
          {
            "term": "유리화"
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
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "계단형 복합 도형의 넓이와 제곱근 곱셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "도형넓이",
      "제곱근곱셈"
    ],
    "content": "가로 $\\sqrt{10}$, 세로 $\\sqrt2$인 직사각형을 가로 $\\sqrt5$, 세로 $\\sqrt8$인 직사각형 위에 겹치지 않게 붙였다. 이 도형 전체의 넓이는? [4점]",
    "choices": [
      "$2\\sqrt{5} + 2\\sqrt{10}$",
      "$3\\sqrt{5} + 2\\sqrt{10}$",
      "$2\\sqrt{5} + 3\\sqrt{10}$",
      "$4\\sqrt{5} + 2\\sqrt{10}$",
      "$2\\sqrt{5} + 4\\sqrt{10}$"
    ],
    "answer": "①",
    "solution": "위쪽 직사각형의 넓이는 $\\sqrt{10} \\times \\sqrt{2} = \\sqrt{20} = 2\\sqrt{5}$이고,\n아래쪽 직사각형의 넓이는 $\\sqrt{5} \\times \\sqrt{8} = \\sqrt{40} = 2\\sqrt{10}$이다.\n따라서 도형 전체의 넓이는 $2\\sqrt{5} + 2\\sqrt{10}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "l_shape_composite_rectangles",
      "description": "위쪽 가로 sqrt(10)·세로 sqrt(2), 아래쪽 가로 sqrt(5)·세로 sqrt(8)인 두 직사각형이 이어진 ㄱ자 모양 도형",
      "labels": [
        "sqrt(10)",
        "sqrt(2)",
        "sqrt(5)",
        "sqrt(8)"
      ],
      "reason": "복합 ㄱ자 평면도형 치수 표기 SVG 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ㄱ자 모양 복합 도형을 두 직사각형으로 나누어 각각의 넓이를 제곱근 곱셈으로 더하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "위쪽과 아래쪽 두 직사각형으로 분할해 각각의 넓이를 구해 더한다.",
    "decisiveStep": "$2\\sqrt{5} + 2\\sqrt{10}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMPOSITE_RECT_AREA",
      "templateKey": null,
      "why": "복합 도형 넓이"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV",
      "CC_RADICAL_ADD_SUB"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "ㄱ자도형변길이"
          }
        ],
        "goal": [
          {
            "term": "전체넓이"
          }
        ],
        "method": [
          {
            "term": "도형분할"
          },
          {
            "term": "제곱근곱셈"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/16_부산만덕중_1학기_중간_중3_유사2/q15-solution.svg",
    "solutionImageAlt": "위쪽은 넓이가 2√5, 아래쪽은 2√10인 직사각형이다.",
    "solutionImageCaption": "위쪽은 넓이가 2√5, 아래쪽은 2√10인 직사각형이다."
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "연속 제곱근의 곱을 a*sqrt(b)로 나타내기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근곱셈",
      "소인수분해"
    ],
    "content": "$\\sqrt{2} \\times \\sqrt{3} \\times \\sqrt{4} \\times \\sqrt{5} \\times \\sqrt{6} \\times \\sqrt{7} \\times \\sqrt{8} = a\\sqrt{70}$일 때, 유리수 $a$의 값은? [4점]",
    "choices": [
      "$12$",
      "$16$",
      "$24$",
      "$36$",
      "$48$"
    ],
    "answer": "③",
    "solution": "근호 안의 수를 소인수분해하여 합치면\n$2 \\times 3 \\times 2^2 \\times 5 \\times (2 \\times 3) \\times 7 \\times 2^3 = 2^7 \\times 3^2 \\times 5 \\times 7$이다.\n따라서 $\\sqrt{2^7 \\times 3^2 \\times 5 \\times 7} = 2^3 \\times 3 \\times \\sqrt{2 \\times 5 \\times 7} = 24\\sqrt{70}$이므로 $a = 24$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속 자연수의 제곱근 곱에서 소인수 지수가 짝수인 부분만 근호 밖으로 꺼내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "소인수 $2, 3, 5, 7$의 개수를 세어 짝수 지수를 밖으로 꺼낸다.",
    "decisiveStep": "$2^3 \\times 3 = 24$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CONSEC_SQRT_PROD",
      "templateKey": null,
      "why": "연속 제곱근 곱"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MUL_DIV"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연속제곱근곱"
          }
        ],
        "goal": [
          {
            "term": "유리수a"
          }
        ],
        "method": [
          {
            "term": "소인수분해"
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
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수로 인수분해 바르게 한 것 찾기",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "정오판별"
    ],
    "content": "다음 중 각 항의 최대공통인수를 모두 묶어 인수분해한 것은? [3점]",
    "choices": [
      "$x^2 - 5x = x^2(1 - 5x)$",
      "$3x^2 + 9x = 3(x^2 + 3x)$",
      "$6a^2 b - 8ab^2 = 2ab(3a - 2b)$",
      "$bx^2 - 7bx = bx(x - 7)$",
      "$12x^2 y + 18xy = 6x(2xy + 3y)$"
    ],
    "answer": "④",
    "solution": "• $bx^2 - 7bx = bx(x - 7)$ (참)\n• $x^2 - 5x = x(x - 5)$\n• $3x^2 + 9x = 3x(x + 3)$\n• $6a^2 b - 8ab^2 = 2ab(3a - 4b)$\n• $12x^2 y + 18xy = 6xy(2x + 3)$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수를 빠짐없이 묶어 낸 올바른 인수분해를 찾는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 항의 최대공약수와 공통 문자를 모두 묶었는지 확인한다.",
    "decisiveStep": "$bx(x - 7)$만 옳음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_CORRECT",
      "templateKey": null,
      "why": "공통인수 바른 식"
    },
    "crossConceptKeys": [
      "CC_COMMON_FACTOR"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "공통인수식5개"
          }
        ],
        "goal": [
          {
            "term": "옳은인수분해"
          }
        ],
        "method": [
          {
            "term": "공통인수묶기"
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
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "도형의 넓이에 이용되는 인수분해 공식 고르기",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "도형응용"
    ],
    "content": "반지름의 길이가 $a, b$ ($a > b$)인 두 동심원으로 이루어진 원환에서 색칠한 도넛 모양 부분의 넓이를 인수분해 공식을 이용하여 구하려고 할 때, 가장 알맞은 공식은? [3점]",
    "choices": [
      "$a^2 + 2ab + b^2 = (a + b)^2$",
      "$a^2 - 2ab + b^2 = (a - b)^2$",
      "$a^2 - b^2 = (a + b)(a - b)$",
      "$x^2 + (a + b)x + ab = (x + a)(x + b)$",
      "$acx^2 + (ad + bc)x + bd = (ax + b)(cx + d)$"
    ],
    "answer": "③",
    "solution": "색칠한 부분의 넓이는 큰 원의 넓이 $\\pi a^2$에서 작은 원의 넓이 $\\pi b^2$을 뺀 $\\pi(a^2 - b^2)$이므로 합차 공식 $a^2 - b^2 = (a + b)(a - b)$를 이용한다.",
    "questionPlan": {"mode":"ENGINE_PLAN","capability":"construction-spike-v1","planPath":"archive/tools/geometry-equation/production/plans/16_부산만덕중_1학기_중간_중3_유사2/q18-problem.plan.json"},
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원환의 넓이 $\\pi(a^2 - b^2)$ 계산에 합차 공식이 쓰임을 파악하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "넓이 식 $\\pi a^2 - \\pi b^2 = \\pi(a^2 - b^2)$에서 필요한 공식을 선택한다.",
    "decisiveStep": "합차 공식 $a^2 - b^2 = (a+b)(a-b)$를 고르는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_ANNULUS_FACTOR_FORMULA",
      "templateKey": null,
      "why": "원환 넓이 인수분해 공식"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "동심원반지름a,b"
          }
        ],
        "goal": [
          {
            "term": "적합한공식"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/16_부산만덕중_1학기_중간_중3_유사2/q18-problem.svg",
    "imageAlt": "두 동심원의 반지름을 각각 a와 b로 표시하고, 두 원 사이의 도넛 모양만 칠했다.",
    "imageSizeOverride": "tall",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/16_부산만덕중_1학기_중간_중3_유사2/q18-problem.plan.json"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 빈칸 채우기 정오 판별",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "빈칸판별"
    ],
    "content": "주어진 식을 완전제곱식으로 인수분해하려고 할 때, $\\square$ 안에 들어갈 수 있는 값을 빠짐없이 바르게 나열한 것은? [4점]",
    "choices": [
      "$36a^2 + \\square ab + 25b^2, \\quad \\square = \\pm 60$",
      "$x^2 + 16x + \\square, \\quad \\square = 81$",
      "$a^2 + \\square a + 49, \\quad \\square = 14$",
      "$9a^2 - 24a + \\square, \\quad \\square = 36$",
      "$4x^2 + 20xy + \\square y^2, \\quad \\square = 100$"
    ],
    "answer": "①",
    "solution": "• $36a^2 + \\square ab + 25b^2 = (6a \\pm 5b)^2 \\implies \\square = \\pm 2 \\times 6 \\times 5 = \\pm 60$ (참)\n• $x^2 + 16x + 64 = (x + 8)^2$\n• $a^2 + \\square a + 49$에서 $\\square = \\pm 14$ ($-14$ 누락)\n• $9a^2 - 24a + 16 = (3a - 4)^2$\n• $4x^2 + 20xy + 25y^2 = (2x + 5y)^2$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식에서 상수항과 일차항 계수($\\pm$ 부호 포함)를 정확히 구했는지 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "양 끝 항의 제곱근의 곱의 $2$배와 절반의 제곱 공식을 각각 검산한다.",
    "decisiveStep": "$\\square = \\pm 60$만 옳음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQUARE_BLANK_TF",
      "templateKey": null,
      "why": "완전제곱식 빈칸 판별"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_TRINOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "완전제곱식5개"
          }
        ],
        "goal": [
          {
            "term": "옳은□"
          }
        ],
        "method": [
          {
            "term": "완전제곱식조건"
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
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해 바르게 된 것 찾기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "정오판별"
    ],
    "content": "다음 중 인수분해가 바르게 된 것은? [3점]",
    "choices": [
      "$x^2 - 7x + 6 = (x - 2)(x - 3)$",
      "$6x^2 - 11x + 3 = (2x - 3)(3x - 1)$",
      "$x^2 + 13x + 30 = (x + 15)(x + 2)$",
      "$9x^2 - 12x + 4 = (3x - 1)(3x - 4)$",
      "$10x^2 - 13x - 3 = (2x + 3)(5x - 1)$"
    ],
    "answer": "②",
    "solution": "• $(2x - 3)(3x - 1) = 6x^2 - 11x + 3$ (참)\n• $x^2 - 7x + 6 = (x - 1)(x - 6)$\n• $x^2 + 13x + 30 = (x + 3)(x + 10)$\n• $9x^2 - 12x + 4 = (3x - 2)^2$\n• $(2x + 3)(5x - 1) = 10x^2 + 13x - 3$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각선 인수분해의 상수항·일차항 부호와 계수를 전개해 검증하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 보기의 우변을 전개해 좌변과 일치하는지 확인한다.",
    "decisiveStep": "$(2x-3)(3x-1) = 6x^2 - 11x + 3$만 옳음을 판별하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_CORRECT_ONE",
      "templateKey": null,
      "why": "올바른 인수분해"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식인수분해5개"
          }
        ],
        "goal": [
          {
            "term": "옳은것"
          }
        ],
        "method": [
          {
            "term": "전개검산"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 되도록 하는 두 상수 k의 차",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$9x^2 + (4k - 1)x + 16$이 완전제곱식이 되기 위한 상수 $k$의 값 중 가장 큰 값과 가장 작은 값의 차는? [5점]",
    "choices": [
      "$12$",
      "$13$",
      "$18$",
      "$23$",
      "$24$"
    ],
    "answer": "①",
    "solution": "$9x^2 + (4k - 1)x + 16 = (3x \\pm 4)^2 = 9x^2 \\pm 24x + 16$이므로\n$4k - 1 = 24$ 또는 $4k - 1 = -24$이다.\n각각 풀면 $k = \\dfrac{25}{4}$ 또는 $k = -\\dfrac{23}{4}$이다.\n따라서 가장 큰 값과 가장 작은 값의 차는 $\\dfrac{25}{4} - \\left(-\\dfrac{23}{4}\\right) = \\dfrac{48}{4} = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4k-1 = \\pm 24$의 두 경우를 모두 풀어 분수 $k$의 최댓값과 최솟값의 차를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$4k-1=24$와 $4k-1=-24$에서 두 $k$를 각각 구해 큰 값에서 작은 값을 뺀다.",
    "decisiveStep": "$\\frac{25}{4} - (-\\frac{23}{4}) = 12$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_PARAM_DIFF",
      "templateKey": null,
      "why": "완전제곱식 상수 차"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_TRINOMIAL"
    ],
    "conditionKeys": [
      "COND_CASE_SPLIT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "9x^2+(4k-1)x+16"
          },
          {
            "term": "완전제곱식"
          }
        ],
        "goal": [
          {
            "term": "k최대최소차"
          }
        ],
        "method": [
          {
            "term": "부호경우분기"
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
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 항등식을 이용한 두 미정계수의 곱",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "계수비교"
    ],
    "content": "$3x^2 + (2a - 1)x - 20$이 $(x - b)(3x + 4)$로 인수분해될 때, 두 상수 $a$와 $b$의 곱 $ab$는? [4점]",
    "choices": [
      "$-30$",
      "$-25$",
      "$-15$",
      "$-5$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$(x - b)(3x + 4) = 3x^2 + (4 - 3b)x - 4b$이다.\n상수항을 비교하면 $-4b = -20 \\implies b = 5$이다.\n$x$의 계수를 비교하면 $2a - 1 = 4 - 3(5) = -11 \\implies 2a = -10 \\implies a = -5$이다.\n따라서 $ab = (-5) \\times 5 = -25$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 우변을 전개하여 상수항과 일차항 계수를 차례로 비교하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "상수항 $-4b = -20$에서 $b$를 먼저 구한 뒤 일차항 계수로 $a$를 구한다.",
    "decisiveStep": "$a = -5, b = 5$에서 $ab = -25$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_TWO_PARAM_PROD",
      "templateKey": null,
      "why": "인수분해 미정계수 곱"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2+(2a-1)x-20"
          },
          {
            "term": "(x-b)(3x+4)"
          }
        ],
        "goal": [
          {
            "term": "ab"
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
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "일부 계수를 잘못 보고 인수분해한 문제 복원",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "잘못본문제"
    ],
    "content": "$x^2$의 계수가 $3$인 어떤 이차식을 은지는 상수항을 잘못 보고 $(x - 3)(3x - 1)$로 인수분해하였고, 도윤이는 일차항의 계수를 잘못 보고 $(x + 4)(3x - 2)$로 인수분해하였다. 처음 이차식을 바르게 인수분해하면? [4점]",
    "choices": [
      "$(x + 4)(3x - 2)$",
      "$(x - 2)(3x + 4)$",
      "$(x - 4)(3x + 2)$",
      "$(x + 2)(3x - 4)$",
      "$(x - 1)(3x + 8)$"
    ],
    "answer": "③",
    "solution": "은지의 식 $(x - 3)(3x - 1) = 3x^2 - 10x + 3$에서 바르게 본 $x$의 계수는 $-10$이다.\n도윤이의 식 $(x + 4)(3x - 2) = 3x^2 + 10x - 8$에서 바르게 본 상수항은 $-8$이다.\n따라서 처음 이차식은 $3x^2 - 10x - 8$이고, 이를 바르게 인수분해하면 $(x - 4)(3x + 2)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 학생이 바르게 본 항을 취합해 원래 이차식을 복원한 뒤 다시 인수분해하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "상수항을 잘못 본 식에서 일차항 계수를, 일차항 계수를 잘못 본 식에서 상수항을 취한다.",
    "decisiveStep": "복원한 이차식을 바르게 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MISREAD_FACTOR_RESTORE",
      "templateKey": null,
      "why": "잘못 본 계수 복원"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두잘못본인수분해"
          }
        ],
        "goal": [
          {
            "term": "바른인수분해"
          }
        ],
        "method": [
          {
            "term": "계수복원"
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-RADICAL_OPERATIONS",
    "conceptClusterKey": "곱셈 공식 변형을 이용한 제곱근 대수식 정리",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근성질",
      "곱셈공식변형"
    ],
    "content": "$a > 1$일 때, $\\sqrt{\\left(a + \\dfrac{1}{a}\\right)^2 - 4} - \\sqrt{\\left(a - \\dfrac{1}{a}\\right)^2 + 4}$를 간단히 하면? [5점]",
    "choices": [
      "$\\dfrac{2}{a}$",
      "$-\\dfrac{2}{a}$",
      "$2a$",
      "$-2a$",
      "$0$"
    ],
    "answer": "②",
    "solution": "$\\left(a + \\dfrac{1}{a}\\right)^2 - 4 = a^2 + 2 + \\dfrac{1}{a^2} - 4 = \\left(a - \\dfrac{1}{a}\\right)^2$,\n$\\left(a - \\dfrac{1}{a}\\right)^2 + 4 = a^2 - 2 + \\dfrac{1}{a^2} + 4 = \\left(a + \\dfrac{1}{a}\\right)^2$이다.\n$a > 1$이므로 $a - \\dfrac{1}{a} > 0$, $a + \\dfrac{1}{a} > 0$이다.\n따라서 주어진 식은 $\\left(a - \\dfrac{1}{a}\\right) - \\left(a + \\dfrac{1}{a}\\right) = -\\dfrac{2}{a}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식으로 변형한 뒤 $a > 1$ 조건에서 부호를 판별해 차를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "근호 안을 $(a \\mp \\frac{1}{a})^2$으로 고치고 $a > 1$이므로 둘 다 양수로 꺼낸다.",
    "decisiveStep": "$(a - \\frac{1}{a}) - (a + \\frac{1}{a}) = -\\frac{2}{a}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_RECIP_IDENTITY",
      "templateKey": null,
      "why": "곱셈공식 변형 제곱근"
    },
    "crossConceptKeys": [
      "CC_SQUARE_OF_SQUARE_ROOT",
      "CC_PERFECT_SQUARE_TRINOMIAL"
    ],
    "conditionKeys": [
      "COND_SIGN_CONSTRAINT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "a>1"
          },
          {
            "term": "역수제곱근차"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식변형"
          },
          {
            "term": "부호판별"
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
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "일차 인수를 이용한 상수항 구하기",
    "category": "인수분해",
    "tags": [
      "이차식인수",
      "미정계수"
    ],
    "content": "$x - 5$가 $3x^2 - 13x + a$의 인수일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-15$",
      "$-10$",
      "$-5$",
      "$5$",
      "$10$"
    ],
    "answer": "②",
    "solution": "이차항 계수가 $3$이고 한 인수가 $x - 5$이므로 $3x^2 - 13x + a = (x - 5)(3x + k)$라 놓으면\n일차항 계수는 $k - 15 = -13 \\implies k = 2$이다.\n따라서 상수항은 $a = -5 \\times 2 = -10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 인수가 $x - 5$일 때 나머지 일차 인수를 $(3x + k)$로 두어 $a$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x - 5)(3x + k)$의 일차항 계수 $k - 15 = -13$에서 $k = 2$를 구한다.",
    "decisiveStep": "$a = -5 \\times 2 = -10$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_GIVEN_ONE",
      "templateKey": null,
      "why": "일차 인수 이용 상수 구하기"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-13x+a"
          },
          {
            "term": "인수x-5"
          }
        ],
        "goal": [
          {
            "term": "상수a"
          }
        ],
        "method": [
          {
            "term": "나머지인수결정"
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
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "종이접기 도형에서 선분 제곱의 차 인수분해",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "종이접기응용"
    ],
    "content": "가로의 길이가 $a$, 세로의 길이가 $b$ ($3b < 2a < 4b$)인 직사각형 모양의 종이를 다음과 같이 차례로 세 번 접었다.<br>1단계: 왼쪽에서 세로의 길이 $b$를 한 변으로 하는 정사각형이 겹치도록 접어 남는 직사각형의 가로를 $a - b$, 세로를 $b$로 만든다.<br>2단계: 1단계에서 남은 직사각형에서 가로 $a - b$를 한 변으로 하는 정사각형을 접어 남는 직사각형의 세로 $\\overline{\\mathrm{EG}}$를 $2b - a$로 만든다.<br>3단계: 2단계에서 남은 직사각형에서 세로 $2b - a$를 한 변으로 하는 정사각형을 접어 남는 직사각형의 가로 $\\overline{\\mathrm{FJ}}$를 $2a - 3b$로 만든다.<br>이때 $\\overline{\\mathrm{EG}}^2 - \\overline{\\mathrm{FJ}}^2$을 $a, b$에 관한 두 다항식의 곱으로 바르게 나타낸 것은? [5점]",
    "choices": [
      "$(a + b)(5b - 3a)$",
      "$(a - b)(3a - 5b)$",
      "$(2a - b)(3b - a)$",
      "$(3a - 4b)(2b - a)$",
      "$(a - b)(5b - 3a)$"
    ],
    "answer": "⑤",
    "solution": "$\\overline{\\mathrm{EG}} = 2b - a$, $\\overline{\\mathrm{FJ}} = 2a - 3b$이므로 합차 공식을 이용하면\n$\\overline{\\mathrm{EG}}^2 - \\overline{\\mathrm{FJ}}^2 = (2b - a)^2 - (2a - 3b)^2$\n$= \\{(2b - a) + (2a - 3b)\\}\\{(2b - a) - (2a - 3b)\\}$\n$= (a - b)(5b - 3a)$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "paper_folding_three_squares",
      "description": "가로 a, 세로 b(3b<2a<4b) 직사각형을 세 번 연속 정사각형으로 접어 남긴 선분 EG(길이 2b-a)와 FJ(길이 2a-3b)를 나타낸 도형",
      "labels": [
        "a",
        "b",
        "EG",
        "FJ"
      ],
      "reason": "연속 종이접기 분할 직사각형 도형 SVG 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 종이를 $3$단계 접어 얻은 두 선분 길이의 제곱 차를 합차 공식으로 인수분해하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "합차 공식 $\\overline{\\mathrm{EG}}^2 - \\overline{\\mathrm{FJ}}^2 = (\\overline{\\mathrm{EG}}+\\overline{\\mathrm{FJ}})(\\overline{\\mathrm{EG}}-\\overline{\\mathrm{FJ}})$에 두 식을 대입해 동류항을 정리한다.",
    "decisiveStep": "$(2b-a+2a-3b)(2b-a-2a+3b) = (a-b)(5b-3a)$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FOLD_RECT_DIFF_SQ",
      "templateKey": null,
      "why": "종이접기 합차 인수분해"
    },
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직사각형종이a,b"
          },
          {
            "term": "3단계접기"
          }
        ],
        "goal": [
          {
            "term": "EG^2-FJ^2인수분해"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
