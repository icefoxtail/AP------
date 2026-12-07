/* 2018학년도 동산중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "18_동산중_1학기_중간_중3_유사2";
window.examDisplayTitle = "18_동산중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "18_동산중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/18_동산중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2009",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 25,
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 정의 바른 명제 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "정오판별"
    ],
    "content": "다음 중 옳은 것은? [3점]",
    "choices": [
      "$0$의 제곱근은 없다.",
      "제곱근 $7$은 $\\pm\\sqrt{7}$이다.",
      "$\\sqrt{(-5)^2} = -5$이다.",
      "$16$의 제곱근은 $\\pm 4$이다.",
      "$49$의 제곱근과 $\\sqrt{49}$는 같다."
    ],
    "answer": "④",
    "solution": "$16$의 제곱근은 $\\pm 4$이다. (옳음)\n$0$의 제곱근은 $0$이고, 제곱근 $7$은 $\\sqrt{7}$이며, $\\sqrt{(-5)^2}=5$, $49$의 제곱근은 $\\pm 7$로 $\\sqrt{49}=7$과 다르다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 기본 정의 5가지를 비교하여 참인 명제를 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 명제를 제곱근의 뜻과 $\\sqrt{a^2}=|a|$ 성질로 확인한다.",
    "decisiveStep": "$16$의 제곱근이 $\\pm 4$임을 선택하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF_TRUE",
      "templateKey": null,
      "why": "제곱근 정의 참 판별"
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
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "옳은명제"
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
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_DEFINITION",
    "rpmPrimaryRecordId": "M3-RPM-001",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER",
    "conceptClusterKey": "실수 목록에서 무리수 개수 세기",
    "category": "제곱근과 실수",
    "tags": [
      "무리수판별",
      "개수세"
    ],
    "content": "다음 &lt;보기&gt; 중 무리수는 모두 몇 개인가? [3점]<div class='box'>ㄱ. $\\sqrt{28}$ &nbsp;&nbsp; ㄴ. $-\\sqrt{0.09}$ &nbsp;&nbsp; ㄷ. $0.45$ &nbsp;&nbsp; ㄹ. $\\sqrt{4.9}$<br>ㅁ. $0.3\\dot{4}$ &nbsp;&nbsp; ㅂ. $\\sqrt{144}$ &nbsp;&nbsp; ㅅ. $\\pi - 2$ &nbsp;&nbsp; ㅇ. $\\sqrt{\\frac{1}{16}}$</div>",
    "choices": [
      "$1$개",
      "$3$개",
      "$4$개",
      "$5$개",
      "$6$개"
    ],
    "answer": "②",
    "solution": "ㄱ. $\\sqrt{28} = 2\\sqrt{7}$ (무리수)\nㄴ. $-\\sqrt{0.09} = -0.3$ (유리수)\nㄷ. $0.45$ (유리수)\nㄹ. $\\sqrt{4.9} = \\frac{7}{\\sqrt{10}}$ (무리수)\nㅁ. $0.3\\dot{4} = \\frac{31}{90}$ (유리수)\nㅂ. $\\sqrt{144} = 12$ (유리수)\nㅅ. $\\pi - 2$ (무리수)\nㅇ. $\\sqrt{\\frac{1}{16}} = \\frac{1}{4}$ (유리수)\n따라서 무리수는 ㄱ, ㄹ, ㅅ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수 제곱근과 순환소수, $\\pi$가 포함된 $8$개 수 중 무리수 개수를 세는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근호가 풀리는 수와 유한소수·순환소수를 제외한다.",
    "decisiveStep": "ㄱ, ㄹ, ㅅ의 $3$개가 무리수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_COUNT",
      "templateKey": null,
      "why": "무리수 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "무리수개수"
          }
        ],
        "method": [
          {
            "term": "무리수판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_REAL_NUMBER_CLASSIFICATION_AUDIT",
    "rpmPrimaryRecordId": "M3-RPM-003",
    "problemTypeKey": "PT_M3_REAL_NUMBER_CLASSIFICATION"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "거듭제곱과 제곱근의 양·음의 제곱근 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "양의제곱근",
      "음의제곱근"
    ],
    "content": "$12^2$의 음의 제곱근을 $x$, $\\sqrt{81}$의 양의 제곱근을 $y$라 할 때, $x + y$의 값은? [3점]",
    "choices": [
      "$21$",
      "$3$",
      "$-3$",
      "$-9$",
      "$-15$"
    ],
    "answer": "④",
    "solution": "$12^2 = 144$의 음의 제곱근은 $x = -12$이고,\n$\\sqrt{81} = 9$의 양의 제곱근은 $y = 3$이다.\n따라서 $x + y = -12 + 3 = -9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{81}=9$의 양의 제곱근 $3$을 구해 $-12$와 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$12^2=144$와 $\\sqrt{81}=9$의 제곱근을 각각 구한다.",
    "decisiveStep": "$x = -12, y = 3$에서 $x + y = -9$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SUM_PM",
      "templateKey": null,
      "why": "양·음의 제곱근 합"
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
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "합"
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
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ROOT_VALUE",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 정사각형 대각선 역추적을 통한 좌표 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "정사각형대각선"
    ],
    "content": "$\\square ABCD$는 한 변의 길이가 $2$인 정사각형이다. 변 $BC$가 수직선 위에 있고 $B$는 $C$의 왼쪽에 있으며 $Q$도 수직선 위에 있다. 수직선 위 점 $P$에 대응하는 수가 $5 - 4\\sqrt{2}$이고 $\\overline{AC} = \\overline{CP}$, $\\overline{BD} = \\overline{BQ}$일 때, 점 $Q$에 대응하는 수는? (단, $P$는 $C$의 왼쪽, $Q$는 $B$의 오른쪽에 있다.) [5점]",
    "choices": [
      "$3 - 2\\sqrt{2}$",
      "$5 - 2\\sqrt{2}$",
      "$3 + 2\\sqrt{2}$",
      "$1$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "한 변의 길이가 $2$인 정사각형 $ABCD$의 대각선의 길이는 $\\overline{AC} = \\overline{BD} = 2\\sqrt{2}$이다.\n점 $P$는 $C$에서 왼쪽으로 $2\\sqrt{2}$만큼 떨어져 있으므로 $C = P + 2\\sqrt{2} = (5 - 4\\sqrt{2}) + 2\\sqrt{2} = 5 - 2\\sqrt{2}$이다.\n점 $B$는 $C$의 왼쪽으로 $2$만큼 떨어져 있으므로 $B = C - 2 = 3 - 2\\sqrt{2}$이다.\n점 $Q$는 $B$에서 오른쪽으로 $2\\sqrt{2}$만큼 떨어져 있으므로 $Q = B + 2\\sqrt{2} = (3 - 2\\sqrt{2}) + 2\\sqrt{2} = 3$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "C=5-2√2, B=3-2√2, Q=3 역추적 표시 도식",
      "spec": "B, C, Q 좌표 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $P$의 좌표로부터 $C$, $B$를 거슬러 올라가 점 $Q$의 좌표를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "대각선 $2\\sqrt{2}$를 이용해 $P \\to C \\to B \\to Q$ 순으로 좌표를 구한다.",
    "decisiveStep": "$B = 3 - 2\\sqrt{2}$에서 $Q = B + 2\\sqrt{2} = 3$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQ_DIAG_BACKTRACK",
      "templateKey": null,
      "why": "수직선 대각선 좌표 역추적"
    },
    "crossConceptKeys": [],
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
            "term": "정사각형"
          },
          {
            "term": "점P좌표"
          }
        ],
        "goal": [
          {
            "term": "점Q좌표"
          }
        ],
        "method": [
          {
            "term": "역추적"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_REAL_NUMBER_LINE_TRANSFER",
    "rpmPrimaryRecordId": "M3-RPM-005",
    "problemTypeKey": "PT_M3_REAL_NUMBER_LINE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT",
    "conceptClusterKey": "넓이가 3배인 정사각형의 한 변의 길이 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "정사각형넓이",
      "근호정리"
    ],
    "content": "기존 정사각형 모양의 광장은 한 변의 길이가 $12\\,\\mathrm{m}$이다. 이 광장의 넓이의 $3$배인 정사각형 모양의 새 광장을 만들 때, 새 광장의 한 변의 길이는? [4점]",
    "choices": [
      "$12\\sqrt{3}\\,\\mathrm{m}$",
      "$12\\sqrt{2}\\,\\mathrm{m}$",
      "$15\\,\\mathrm{m}$",
      "$7\\sqrt{3}\\,\\mathrm{m}$",
      "$6\\sqrt{3}\\,\\mathrm{m}$"
    ],
    "answer": "①",
    "solution": "기존 정사각형의 넓이는 $12^2 = 144\\,\\mathrm{m}^2$이므로 새 정사각형의 넓이는 $3 \\times 144 = 432\\,\\mathrm{m}^2$이다.\n따라서 새 정사각형의 한 변의 길이는 $\\sqrt{432} = \\sqrt{12^2 \\times 3} = 12\\sqrt{3}\\,\\mathrm{m}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이가 $3$배가 될 때 한 변의 길이가 $\\sqrt{3}$배 됨을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "새 넓이 $3 \\times 12^2$에 근호를 씌워 정리한다.",
    "decisiveStep": "$\\sqrt{12^2 \\times 3} = 12\\sqrt{3}\\,\\mathrm{m}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQ_AREA_MULT_SIDE",
      "templateKey": null,
      "why": "넓이 배수 정사각형 변"
    },
    "crossConceptKeys": [],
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
            "term": "정사각형"
          }
        ],
        "goal": [
          {
            "term": "새한변"
          }
        ],
        "method": [
          {
            "term": "제곱근"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_SQUARE_ROOT_APPLICATION_LENGTH",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_APPLICATION"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 곱셈·나눗셈 계산 오류 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근곱셈",
      "제곱근나눗셈",
      "오류판별"
    ],
    "content": "다음 계산 중 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{3} \\times \\sqrt{11} = \\sqrt{33}$",
      "$\\sqrt{\\frac{3}{7}} \\times \\sqrt{\\frac{14}{9}} = \\sqrt{\\frac{2}{3}}$",
      "$\\frac{\\sqrt{56}}{\\sqrt{14}} = 2$",
      "$\\frac{\\sqrt{18}}{\\sqrt{3}} = 6$",
      "$2\\sqrt{5} \\times 3\\sqrt{2} = 6\\sqrt{10}$"
    ],
    "answer": "④",
    "solution": "$\\frac{\\sqrt{18}}{\\sqrt{3}} = \\sqrt{\\frac{18}{3}} = \\sqrt{6} \\ne 6$이므로 옳지 않다.\n나머지는 모두 옳다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 수를 나눈 뒤 근호를 빠뜨린 오류를 찾아내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근호 안끼리 약분하고 근호가 유지되는지 확인한다.",
    "decisiveStep": "$\\sqrt{\\frac{18}{3}} = \\sqrt{6}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_OP_FALSE",
      "templateKey": null,
      "why": "제곱근 연산 오류"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수식"
          }
        ],
        "goal": [
          {
            "term": "오류식"
          }
        ],
        "method": [
          {
            "term": "곱셈나눗셈"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_MIXED_OPERATION",
    "rpmPrimaryRecordId": "M3-RPM-008",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근과 거듭제곱 혼합 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "사칙연산"
    ],
    "content": "$\\sqrt{(-7)^2} + (-\\sqrt{6})^2 - \\sqrt{4^2}$을 간단히 하면? [3점]",
    "choices": [
      "$17$",
      "$13$",
      "$9$",
      "$1$",
      "$-5$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{(-7)^2} = 7$, $(-\\sqrt{6})^2 = 6$, $\\sqrt{4^2} = 4$이므로 $7 + 6 - 4 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 제곱근과 제곱식을 양수로 정리해 더하고 빼는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "세 항을 각각 자연수로 바꾼 뒤 계산한다.",
    "decisiveStep": "$7 + 6 - 4 = 9$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SQ_ARITH",
      "templateKey": null,
      "why": "제곱근 제곱 혼합 계산"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "계산"
          }
        ],
        "method": [
          {
            "term": "제곱근의성질"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ROOT_VALUE",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근과 역수 제곱의 사칙연산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근사칙연산",
      "혼합계산"
    ],
    "content": "$-\\sqrt{5^2} \\times \\left(-\\frac{1}{\\sqrt{5}}\\right)^2 + \\sqrt{12^2} \\div \\sqrt{(-3)^2}$을 계산하면? [4점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$-\\sqrt{5^2} = -5$, $\\left(-\\frac{1}{\\sqrt{5}}\\right)^2 = \\frac{1}{5}$, $\\sqrt{12^2} = 12$, $\\sqrt{(-3)^2} = 3$이므로\n$-5 \\times \\frac{1}{5} + 12 \\div 3 = -1 + 4 = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호와 연산 순서에 유의하여 유리수로 정리한 뒤 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 항을 유리수로 고친 뒤 곱셈과 나눗셈을 먼저 계산한다.",
    "decisiveStep": "$-1 + 4 = 3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MIXED_SQRT_RATIONAL",
      "templateKey": null,
      "why": "제곱근 혼합 사칙연산"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근식"
          }
        ],
        "goal": [
          {
            "term": "계산"
          }
        ],
        "method": [
          {
            "term": "사칙연산"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_POWER_DIVISION",
    "rpmPrimaryRecordId": "M3-RPM-008",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "합과 곱 꼴 제곱근이 각각 자연수가 되는 최소 자연수 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "소인수분해"
    ],
    "content": "$a, b$가 자연수일 때, $\\sqrt{24 + a}$와 $\\sqrt{24b}$가 각각 자연수가 되도록 하는 가장 작은 자연수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$8$",
      "$7$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$24 + a$가 $24$보다 큰 가장 작은 제곱수인 $25$가 되어야 하므로 $a = 25 - 24 = 1$이다.\n$24 = 2^3 \\times 3$이므로 $\\sqrt{24b}$가 자연수가 되는 가장 작은 자연수 $b$는 $b = 2 \\times 3 = 6$이다.\n따라서 $a + b = 1 + 6 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "덧셈 제곱수 조건과 곱셈 소인수분해 조건을 각각 풀어 최솟값을 합산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$24$보다 큰 최소 제곱수 $25$와 $24=2^3\\times 3$의 홀수 지수 소인수를 찾는다.",
    "decisiveStep": "$a = 1, b = 6$에서 $a + b = 7$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_ADD_MUL_SQRT_MIN",
      "templateKey": null,
      "why": "덧셈·곱셈 제곱수 최솟값"
    },
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION_SQUARE",
      "CC_RADICAL_NATURAL_CONDITION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두제곱근조건"
          }
        ],
        "goal": [
          {
            "term": "최솟값합"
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
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_SQUARE_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "실수의 대소 관계 옳지 않은 것 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "오류판별"
    ],
    "content": "다음 중 두 수의 대소 관계가 옳지 않은 것은? [4점]",
    "choices": [
      "$-\\sqrt{13} < -\\sqrt{11}$",
      "$6 < \\sqrt{37}$",
      "$\\sqrt{\\frac{9}{2}} > 2$",
      "$-\\sqrt{\\frac{1}{3}} > -\\frac{1}{2}$",
      "$\\sqrt{\\frac{1}{7}} < \\frac{1}{2}$"
    ],
    "answer": "④",
    "solution": "$\\frac{1}{3} > \\frac{1}{4}$이므로 $\\sqrt{\\frac{1}{3}} > \\sqrt{\\frac{1}{4}} = \\frac{1}{2}$이다.\n양변에 $-1$을 곱하면 부등호 방향이 바뀌어 $-\\sqrt{\\frac{1}{3}} < -\\frac{1}{2}$이므로 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 분수 제곱근의 대소 비교에서 부등호 방향 오류를 가려내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "절댓값을 먼저 비교한 뒤 음수 부호를 붙여 부등호 방향을 바꾼다.",
    "decisiveStep": "$-\\sqrt{\\frac{1}{3}} < -\\frac{1}{2}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_INEQ_FALSE",
      "templateKey": null,
      "why": "실수 대소 오류 판별"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수쌍"
          }
        ],
        "goal": [
          {
            "term": "오류부등식"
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
    "hold": "",
    "templateKey": "TPL_M3_REAL_COMPARISON_ORDER",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "무리수 부등식을 만족하는 자연수 개수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근부등식",
      "자연수개수"
    ],
    "content": "부등식 $3 \\le \\sqrt{2x - 5} < 6$을 만족시키는 자연수 $x$의 개수는? [4점]",
    "choices": [
      "$12$개",
      "$14$개",
      "$15$개",
      "$20$개",
      "$27$개"
    ],
    "answer": "②",
    "solution": "각 변을 제곱하면 $9 \\le 2x - 5 < 36 \\implies 14 \\le 2x < 41 \\implies 7 \\le x < 20.5$이다.\n따라서 자연수 $x$는 $7$부터 $20$까지 $20 - 7 + 1 = 14$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 각 변을 제곱해 $x$의 범위를 구하고 양 끝 포함 여부에 따라 개수를 세는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 변을 제곱하여 $x$의 범위를 $7 \\le x < 20.5$로 구한다.",
    "decisiveStep": "$20 - 7 + 1 = 14$개를 세는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_INEQ_NAT_COUNT",
      "templateKey": null,
      "why": "제곱근 부등식 자연수 개수"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부등식"
          }
        ],
        "goal": [
          {
            "term": "자연수개수"
          }
        ],
        "method": [
          {
            "term": "각변제곱"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_REAL_COMPARISON_INTEGER_RANGE",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈 공식의 변형과 범위 조건을 이용한 역수 차 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식변형",
      "역수"
    ],
    "content": "$x + \\frac{1}{x} = 2\\sqrt{7}$일 때, $x - \\frac{1}{x}$의 값은? (단, $x > 1$) [5점]",
    "choices": [
      "$2\\sqrt{6}$",
      "$\\sqrt{26}$",
      "$3\\sqrt{3}$",
      "$4\\sqrt{2}$",
      "$2\\sqrt{10}$"
    ],
    "answer": "①",
    "solution": "$\\left(x - \\frac{1}{x}\\right)^2 = \\left(x + \\frac{1}{x}\\right)^2 - 4 = (2\\sqrt{7})^2 - 4 = 28 - 4 = 24$이므로\n$x - \\frac{1}{x} = \\pm\\sqrt{24} = \\pm 2\\sqrt{6}$이다.\n$x > 1$이므로 $\\frac{1}{x} < 1 < x$, 즉 $x - \\frac{1}{x} > 0$이다. 따라서 $x - \\frac{1}{x} = 2\\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈 공식의 변형으로 제곱값을 구한 뒤 $x > 1$ 조건으로 양수 부호를 선택하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$\\left(x - \\frac{1}{x}\\right)^2 = \\left(x + \\frac{1}{x}\\right)^2 - 4$를 이용하고 $x > 1$로 부호를 결정한다.",
    "decisiveStep": "$x - \\frac{1}{x} > 0$이므로 $2\\sqrt{6}$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식의 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RECIP_DIFF_FROM_SUM",
      "templateKey": null,
      "why": "곱셈공식 변형 역수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "역수합"
          },
          {
            "term": "범위"
          }
        ],
        "goal": [
          {
            "term": "역수차"
          }
        ],
        "method": [
          {
            "term": "곱셈공식변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_MULTIPLICATION_VALUE",
    "rpmPrimaryRecordId": "M3-RPM-019",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "90도 부채꼴에 내접하는 정사각형을 이용한 부채꼴 둘레",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "부채꼴",
      "정사각형대각선"
    ],
    "content": "한 변의 길이가 $5$인 정사각형이 중심각의 크기가 $90^\\circ$인 부채꼴에 놓여 있다. 정사각형의 한 꼭짓점은 부채꼴의 중심이고 그 꼭짓점을 지나는 두 변은 두 반지름 위에 놓이며, 맞은편 꼭짓점은 호 위에 있다. 이때 이 부채꼴의 둘레의 길이는? [4점]",
    "choices": [
      "$10\\sqrt{2} + \\frac{5\\sqrt{2}}{2}\\pi$",
      "$5\\sqrt{2} + \\frac{5\\sqrt{2}}{2}\\pi$",
      "$10\\sqrt{2} + 5\\sqrt{2}\\pi$",
      "$10\\sqrt{2} - \\frac{5\\sqrt{2}}{2}\\pi$",
      "$10\\sqrt{2} + 5\\pi$"
    ],
    "answer": "①",
    "solution": "부채꼴의 반지름의 길이 $R$은 한 변의 길이가 $5$인 정사각형의 대각선 길이와 같으므로 $R = \\sqrt{5^2 + 5^2} = 5\\sqrt{2}$이다.\n호의 길이는 $2\\pi R \\times \\frac{90^\\circ}{360^\\circ} = \\frac{\\pi R}{2} = \\frac{5\\sqrt{2}}{2}\\pi$이다.\n따라서 부채꼴의 둘레의 길이는 $2R + \\frac{5\\sqrt{2}}{2}\\pi = 10\\sqrt{2} + \\frac{5\\sqrt{2}}{2}\\pi$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "반지름 R=5√2, 호의 길이 (5√2/2)π 표시 도식",
      "spec": "반지름 5√2 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내접 정사각형의 대각선이 부채꼴 반지름임을 파악하고 반지름 $2$개와 호의 길이를 합산하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "정사각형의 대각선 길이 $5\\sqrt{2}$를 반지름으로 하여 둘레($2R + \\text{호}$)를 계산한다.",
    "decisiveStep": "$10\\sqrt{2} + \\frac{5\\sqrt{2}}{2}\\pi$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SECTOR_INSCRIBED_SQ_PERIM",
      "templateKey": null,
      "why": "부채꼴 내접 정사각형 둘레"
    },
    "crossConceptKeys": [],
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
            "term": "부채꼴"
          },
          {
            "term": "정사각형"
          }
        ],
        "goal": [
          {
            "term": "둘레"
          }
        ],
        "method": [
          {
            "term": "대각선반지름"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수 묶기 기본 인수분해",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "인수분해"
    ],
    "content": "다항식 $2bxy - 6bx$에서 두 항의 최대공통인수 $2bx$를 묶어 인수분해한 것은? [3점]",
    "choices": [
      "$2b(xy - 3x)$",
      "$2x(by - 3b)$",
      "$2bx(y - 6)$",
      "$bx(2y - 3)$",
      "$2bx(y - 3)$"
    ],
    "answer": "⑤",
    "solution": "두 항의 공통인수는 $2bx$이므로 $2bxy - 6bx = 2bx(y - 3)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "숫자와 문자의 최대공약수 $2bx$를 빠짐없이 묶어내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "공통인수 $2bx$로 두 항을 나눈다.",
    "decisiveStep": "$2bx(y - 3)$으로 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_BASIC",
      "templateKey": null,
      "why": "공통인수 묶기 기본"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "인수분해"
          }
        ],
        "method": [
          {
            "term": "공통인수"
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
    "rpmPrimaryRecordId": "M3-RPM-021",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 되도록 하는 일차항 계수 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "다항식 $9x^2 - \\square x + 16$이 완전제곱식으로 인수분해되도록 하는 $\\square$ 안에 들어갈 알맞은 양수는? [3점]",
    "choices": [
      "$6$",
      "$12$",
      "$24$",
      "$36$",
      "$48$"
    ],
    "answer": "③",
    "solution": "$9x^2 = (3x)^2$, $16 = 4^2$이므로 완전제곱식은 $(3x - 4)^2 = 9x^2 - 24x + 16$이다.\n따라서 $\\square$ 안에 들어갈 양수는 $24$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항과 상수항의 제곱근을 이용해 가운데 항의 계수 $2AB$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2 \\times 3x \\times 4 = 24x$를 이용한다.",
    "decisiveStep": "$\\square = 24$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_MID_COEFF",
      "templateKey": null,
      "why": "완전제곱식 일차항 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "양수계수"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_SQUARE_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-023",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 인수분해를 이용한 소수의 식의 값",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "수의계산"
    ],
    "content": "$x = 4.27$, $y = 5.73$일 때, $3(x^2 + 2xy + y^2)$의 값은? [4점]",
    "choices": [
      "$300$",
      "$200$",
      "$100$",
      "$30$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$3(x^2 + 2xy + y^2) = 3(x + y)^2$이고 $x + y = 4.27 + 5.73 = 10$이므로\n$3 \\times 10^2 = 300$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+y=10$이 되도록 식을 $3(x+y)^2$으로 인수분해해 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2 + 2xy + y^2 = (x+y)^2$으로 묶고 $x+y=10$을 대입한다.",
    "decisiveStep": "$3 \\times 10^2 = 300$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_EVAL_SUM10",
      "templateKey": null,
      "why": "인수분해 수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "소수두값"
          },
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_VALUE",
    "rpmPrimaryRecordId": "M3-RPM-027",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "구간 조건에서 완전제곱식 제곱근 뺄셈 정리",
    "category": "제곱근과 실수",
    "tags": [
      "완전제곱식",
      "절댓값"
    ],
    "content": "$0 < x < 5$일 때, $\\sqrt{x^2 - 10x + 25} - \\sqrt{x^2}$을 간단히 하면? [4점]",
    "choices": [
      "$-5$",
      "$5 - 2x$",
      "$5$",
      "$2x - 5$",
      "$-2x - 5$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{x^2 - 10x + 25} - \\sqrt{x^2} = \\sqrt{(x - 5)^2} - \\sqrt{x^2} = |x - 5| - |x|$이다.\n$0 < x < 5$이므로 $x - 5 < 0$, $x > 0$이다.\n따라서 $(5 - x) - x = 5 - 2x$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 인수분해 후 $0<x<5$ 범위에서 절댓값 부호를 판별해 빼는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$|x - 5| = 5 - x$, $|x| = x$로 절댓값을 푼다.",
    "decisiveStep": "$(5 - x) - x = 5 - 2x$로 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_RADICAL_ABS",
      "templateKey": null,
      "why": "완전제곱식 절댓값"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "범위"
          }
        ],
        "goal": [
          {
            "term": "식간단히"
          }
        ],
        "method": [
          {
            "term": "절댓값"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ABSOLUTE",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해 후 두 일차식 인수의 합 구하기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "일차식합"
    ],
    "content": "$x^2 - 3x - 28$을 일차항의 계수가 $1$인 두 일차식의 곱으로 인수분해할 때, 두 일차식의 합은? [4점]",
    "choices": [
      "$2x + 3$",
      "$2x - 11$",
      "$2x - 3$",
      "$2x + 11$",
      "$2x - 7$"
    ],
    "answer": "③",
    "solution": "$x^2 - 3x - 28 = (x - 7)(x + 4)$이므로 두 일차식의 합은 $(x - 7) + (x + 4) = 2x - 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식을 두 일차식으로 인수분해한 뒤 더하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "합이 $-3$, 곱이 $-28$인 두 수 $-7, 4$를 찾는다.",
    "decisiveStep": "$(x - 7) + (x + 4) = 2x - 3$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUAD_FACTOR_SUM_LIN",
      "templateKey": null,
      "why": "인수분해 두 일차식 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "두인수의합"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_QUADRATIC_FACTORIZATION_SUM",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수 묶기 후 이차식 인수분해 인수 판별",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "인수판별"
    ],
    "content": "상수 $a\\ne0$에 대하여 다음 중 $ax^2 - 2ax - 15a$의 인수가 아닌 것은? [4점]",
    "choices": [
      "$a$",
      "$x - 5$",
      "$x - 3$",
      "$a(x + 3)$",
      "$a(x - 5)$"
    ],
    "answer": "③",
    "solution": "$ax^2 - 2ax - 15a = a(x^2 - 2x - 15) = a(x - 5)(x + 3)$이다.\n따라서 $a$, $x - 5$, $a(x + 3)$, $a(x - 5)$는 모두 인수이지만 $x - 3$은 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $a$를 먼저 묶어낸 뒤 이차식을 인수분해해 인수가 아닌 것을 고르는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a$로 묶은 후 $x^2 - 2x - 15$를 인수분해한다.",
    "decisiveStep": "$a(x - 5)(x + 3)$에서 $x - 3$이 인수가 아님을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_QUAD_NOT_FACTOR",
      "templateKey": null,
      "why": "공통인수 이차식 인수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "인수아닌것"
          }
        ],
        "method": [
          {
            "term": "인수분해"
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
    "rpmPrimaryRecordId": "M3-RPM-021",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해를 이용한 이변수 부정방정식의 자연수 해",
    "category": "인수분해",
    "tags": [
      "부정방정식",
      "이차식인수분해"
    ],
    "content": "두 자연수 $x, y$에 대하여 $x^2 - xy - 2y^2 = 31$일 때, $x + y$의 값은? [5점]",
    "choices": [
      "$10$",
      "$15$",
      "$21$",
      "$29$",
      "$31$"
    ],
    "answer": "⑤",
    "solution": "좌변을 인수분해하면 $(x - 2y)(x + y) = 31$이다.\n$x, y$가 자연수이므로 $x + y \\ge 2$이고 $x + y > x - 2y$이다.\n$31$은 소수이므로 $x + y = 31$, $x - 2y = 1$이어야 한다. (연립하면 $y = 10, x = 21$)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차식을 두 일차식의 곱으로 인수분해한 뒤 소수 약수 조건과 자연수 대소를 이용해 푸는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$(x - 2y)(x + y) = 31$로 인수분해하고 $x+y \\ge 2$ 조건을 적용한다.",
    "decisiveStep": "$31$이 소수이므로 $x + y = 31$임을 확정하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIOPHANTINE_FACTOR",
      "templateKey": null,
      "why": "인수분해 부정방정식"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수"
          },
          {
            "term": "이차방정식"
          }
        ],
        "goal": [
          {
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_INTEGER_CONSTRAINT",
    "rpmPrimaryRecordId": "M3-RPM-028",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수 묶기를 이용한 직사각형 가로 길이 구하기",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "도형길이"
    ],
    "content": "넓이가 $4x^2 + 12x$이고 세로의 길이가 $x + 3$인 직사각형의 가로의 길이는? (단, $x > 0$) [3점]",
    "choices": [
      "$2x$",
      "$3x$",
      "$4x$",
      "$4x + 1$",
      "$x + 4$"
    ],
    "answer": "③",
    "solution": "$4x^2 + 12x = 4x(x + 3)$이고 세로의 길이가 $x + 3$이므로 가로의 길이는 $4x$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "가로 4x 표시 도식",
      "spec": "가로 4x 표기."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 식을 공통인수 $4x$로 묶어 가로 길이를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$4x^2 + 12x = 4x(x + 3)$으로 인수분해한다.",
    "decisiveStep": "가로가 $4x$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RECT_AREA_COMMON_FACTOR",
      "templateKey": null,
      "why": "직사각형 넓이 공통인수"
    },
    "crossConceptKeys": [],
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
            "term": "직사각형"
          }
        ],
        "goal": [
          {
            "term": "가로길이"
          }
        ],
        "method": [
          {
            "term": "공통인수"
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
    "rpmPrimaryRecordId": "M3-RPM-028",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "켤레 무리수 분수의 통분과 합 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "통분"
    ],
    "content": "[서술형 1] 다음 식을 간단히 계산하시오. [6점]<br>$\\frac{5}{5 + \\sqrt{5}} + \\frac{5}{5 - \\sqrt{5}}$",
    "choices": [],
    "answer": "$\\frac{5}{2}$",
    "solution": "두 분수를 통분하면\n$\\frac{5}{5 + \\sqrt{5}} + \\frac{5}{5 - \\sqrt{5}} = \\frac{5(5 - \\sqrt{5}) + 5(5 + \\sqrt{5})}{(5 + \\sqrt{5})(5 - \\sqrt{5})} = \\frac{50}{25 - 5} = \\frac{50}{20} = \\frac{5}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 분모를 가진 두 분수를 통분해 무리수 항을 소거하고 기약분수로 정리하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "두 분수를 통분해 분자의 무리수 항을 소거한다.",
    "decisiveStep": "$\\frac{50}{20} = \\frac{5}{2}$로 약분하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CONJ_FRAC_SUM",
      "templateKey": null,
      "why": "켤레 분수 통분 합"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "무리수분수"
          }
        ],
        "goal": [
          {
            "term": "식간단히"
          }
        ],
        "method": [
          {
            "term": "통분"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_RATIONALIZATION",
    "rpmPrimaryRecordId": "M3-RPM-012",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "주어진 두 근삿값과 반올림 조건을 이용한 어림값 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근표",
      "소수점이동",
      "반올림"
    ],
    "content": "[서술형 2] 다음 두 조건을 만족하도록 $3\\sqrt{6000}$과 $5\\sqrt{0.06}$의 어림값을 각각 구하시오. [4점]<div class='box'>조건 1) $\\sqrt{6}\\approx2.449$, $\\sqrt{60}\\approx7.746$으로 계산한다.<br>조건 2) 소수점 아래 셋째 자리에서 반올림하여 둘째 자리까지 구한다.</div>",
    "choices": [],
    "answer": "$3\\sqrt{6000} \\approx 232.38$, $5\\sqrt{0.06} \\approx 1.22$",
    "solution": "$3\\sqrt{6000} = 3\\sqrt{100 \\times 60} = 30\\sqrt{60} = 30 \\times 7.746 = 232.38$이다.\n$5\\sqrt{0.06} = 5\\sqrt{\\frac{6}{100}} = 0.5\\sqrt{6} = 0.5 \\times 2.449 = 1.2245$이므로 조건 2에 따라 소수점 아래 셋째 자리에서 반올림하면 $1.22$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$100$배 이동으로 기준 무리수를 찾고 소수점 아래 셋째 자리에서 반올림하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{6000}=10\\sqrt{60}$, $\\sqrt{0.06}=\\frac{\\sqrt{6}}{10}$으로 변형해 계산한 뒤 반올림한다.",
    "decisiveStep": "$232.38$과 $1.2245 \\approx 1.22$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_APPROX_ROUND",
      "templateKey": null,
      "why": "제곱근 근삿값 반올림"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "근삿값조건"
          }
        ],
        "goal": [
          {
            "term": "어림값"
          }
        ],
        "method": [
          {
            "term": "소수점이동"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_APPROXIMATION",
    "rpmPrimaryRecordId": "M3-RPM-006",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "전개 후 상수항을 합쳐 다시 인수분해하기",
    "category": "인수분해",
    "tags": [
      "이차식전개",
      "이차식인수분해"
    ],
    "content": "[서술형 3] 다음 식을 인수분해하시오. [4점]<div class='box'>$(x + 3)(x - 5) - 9$</div>(1단계) 주어진 식을 전개하기 (2점)<br>(2단계) 전개한 식을 인수분해하기 (2점)",
    "choices": [],
    "answer": "(1단계) $x^2 - 2x - 15 - 9 = x^2 - 2x - 24$ (2단계) $(x - 6)(x + 4)$",
    "solution": "(1단계) $(x + 3)(x - 5) - 9 = x^2 - 2x - 15 - 9 = x^2 - 2x - 24$이다.\n(2단계) $x^2 - 2x - 24 = (x - 6)(x + 4)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $-9$ 때문에 바로 인수분해되지 않는 식을 전개해 다시 인수분해하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "먼저 괄호를 전개하여 상수항을 정리한 뒤 인수분해한다.",
    "decisiveStep": "$x^2 - 2x - 24 = (x - 6)(x + 4)$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_THEN_FACTOR",
      "templateKey": null,
      "why": "전개 후 재인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "인수분해"
          }
        ],
        "method": [
          {
            "term": "전개후인수분해"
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
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "포함된 두 정사각형 넓이 차의 합차공식 인수분해",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "도형넓이"
    ],
    "content": "[서술형 4] 한 변의 길이가 $5x + 3$인 큰 정사각형 내부에 한 변의 길이가 $2x - 1$인 작은 정사각형이 포함되어 있을 때, 큰 정사각형에서 작은 정사각형을 뺀 부분의 넓이를 식으로 나타내고 그 식을 인수분해하시오. (단, $x > 1$) [6점]<br>(1단계) 큰 정사각형에서 작은 정사각형을 뺀 부분의 넓이를 $x$에 대한 식으로 나타내기 (3점)<br>(2단계) 1단계의 식을 인수분해하기 (3점)",
    "choices": [],
    "answer": "(1단계) $(5x + 3)^2 - (2x - 1)^2$ (또는 $21x^2 + 34x + 8$) (2단계) $(7x + 2)(3x + 4)$",
    "solution": "(1단계) 색칠한 부분의 넓이는 큰 정사각형의 넓이에서 작은 정사각형의 넓이를 뺀 것이므로 $(5x + 3)^2 - (2x - 1)^2$ (전개하면 $21x^2 + 34x + 8$)이다.\n(2단계) 합차 공식을 적용하면 $\\{(5x + 3) + (2x - 1)\\}\\{(5x + 3) - (2x - 1)\\} = (7x + 2)(3x + 4)$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "그림 없이도 정답을 구할 수 있도록 조건을 명시했다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "합차공식 (7x+2)(3x+4) 표시 도식",
      "spec": "인수분해 결과 (7x+2)(3x+4) 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정사각형 넓이 차에 합차공식을 적용할 때 빼는 다항식의 부호를 정확히 처리하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$A^2 - B^2 = (A + B)(A - B)$ 공식을 적용하여 부호 실수 없이 정리한다.",
    "decisiveStep": "$(7x + 2)(3x + 4)$로 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NESTED_SQ_AREA_FACTOR",
      "templateKey": null,
      "why": "포함 정사각형 넓이 차 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "두정사각형"
          }
        ],
        "goal": [
          {
            "term": "넓이인수분해"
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
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-024",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
  }
];
