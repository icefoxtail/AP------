/* 2021학년도 신흥중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "21_신흥중_1학기_중간_중3_유사2";
window.examDisplayTitle = "21_신흥중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "21_신흥중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/21_신흥중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 23,
  totalScore: 100,
  generatedAt: "2026-12-01"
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
    "conceptClusterKey": "제곱근의 뜻과 성질 옳은 개수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것은 모두 몇 개인가? [3점]<div class='box'>ㄱ. $\\sqrt{36} = 6$<br>ㄴ. $(-7)^2$의 제곱근은 $\\pm 7$이다.<br>ㄷ. $\\sqrt{(-4)^2} = -4$<br>ㄹ. $\\sqrt{81}$의 제곱근은 $\\pm 9$이다.<br>ㅁ. 음수 $-5$의 제곱근은 없다.</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\sqrt{36} = 6$ (옳음)\nㄴ. $(-7)^2 = 49$의 제곱근은 $\\pm 7$이다. (옳음)\nㄷ. $\\sqrt{(-4)^2} = |-4| = 4 \\neq -4$ (거짓)\nㄹ. $\\sqrt{81} = 9$이므로 $9$의 제곱근은 $\\pm 3$이다. (거짓)\nㅁ. 음수의 제곱근은 실수 범위에서 없다. (옳음)\n따라서 옳은 것은 ㄱ, ㄴ, ㅁ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 정의와 $\\sqrt{a^2}=|a|$ 성질을 5개 보기로 점검하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근호의 양의 제곱근 의미와 음수의 제곱근 부재를 확인한다.",
    "decisiveStep": "ㄱ, ㄴ, ㅁ의 $3$개가 옳음을 가려내는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF_COUNT",
      "templateKey": null,
      "why": "제곱근 성질 개수"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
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
            "term": "개수"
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_SQUARE_ROOT_PROPERTY_AUDIT",
    "rpmPrimaryRecordId": "M3-RPM-001"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "conceptClusterKey": "두 문자 부호 조건에서 차를 포함한 제곱근 정리",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "부호판별"
    ],
    "content": "$a > 0$, $b < 0$일 때, $\\sqrt{25a^2} + \\sqrt{(-4b)^2} - \\sqrt{(b - a)^2}$을 간단히 하면? [4점]",
    "choices": [
      "$6a - 5b$",
      "$4a - 3b$",
      "$4a + 3b$",
      "$-4a + 3b$",
      "$6a + 5b$"
    ],
    "answer": "②",
    "solution": "$a > 0$, $b < 0$이므로 $5a > 0$, $-4b > 0$, $b - a < 0$이다.\n따라서 $\\sqrt{25a^2} + \\sqrt{(-4b)^2} - \\sqrt{(b - a)^2}$\n$= |5a| + |-4b| - |b - a| = 5a + (-4b) - \\{-(b - a)\\} = 5a - 4b + b - a = 4a - 3b$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$b-a<0$의 부호 판별과 뺄셈 부호 분배를 함께 처리해야 하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 항을 절댓값으로 바꾼 뒤 $a>0, b<0$ 조건으로 부호를 결정한다.",
    "decisiveStep": "$-|b-a| = -(a-b) = b-a$로 정리해 $4a-3b$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ABS_TWO_VAR",
      "templateKey": null,
      "why": "두 문자 절댓값 정리"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_SIGN_DETERMINATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부호조건"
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_RADICAL_VARIABLE_SIMPLIFY",
    "rpmPrimaryRecordId": "M3-RPM-002"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "곱셈 제곱근이 자연수가 되는 두 번째 작은 수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "소인수분해"
    ],
    "content": "$\\sqrt{168x}$가 자연수가 되도록 하는 자연수 $x$ 중 두 번째로 작은 수는? [4점]",
    "choices": [
      "$42$",
      "$84$",
      "$126$",
      "$168$",
      "$378$"
    ],
    "answer": "④",
    "solution": "$168 = 2^3 \\times 3 \\times 7 = 2^2 \\times 42$이다.\n$\\sqrt{168x}$가 자연수가 되려면 $x = 42m^2$ ($m$은 자연수)의 꼴이어야 한다.\n$m = 1$일 때 $x = 42$, $m = 2$일 때 $x = 42 \\times 4 = 168$이므로 두 번째로 작은 자연수 $x$는 $168$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최소 자연수 $42$에서 멈추지 않고 $m=2$일 때의 두 번째 작은 수를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$168$을 소인수분해해 $x = 42m^2$ 꼴을 세우고 $m=2$를 대입한다.",
    "decisiveStep": "$x = 42 \\times 2^2 = 168$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MUL_SQRT_SECOND",
      "templateKey": null,
      "why": "곱셈 제곱수 두 번째 수"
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
            "term": "자연수"
          }
        ],
        "goal": [
          {
            "term": "두번째작은수"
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_RADICAL_NATURAL_NUMBER_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-002"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "유리수 개수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "유리수",
      "무리수",
      "개수판별"
    ],
    "content": "다음 중 유리수는 모두 몇 개인가? [3점]<div class='box'>$\\sqrt{81},\\quad \\sqrt{\\frac{48}{3}},\\quad -\\sqrt{21},\\quad \\sqrt{169},\\quad 0.2\\dot{7},\\quad \\sqrt{0.9}$</div>",
    "choices": [
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개",
      "$6$개"
    ],
    "answer": "③",
    "solution": "$\\sqrt{81} = 9$ (유리수), $\\sqrt{\\frac{48}{3}} = \\sqrt{16} = 4$ (유리수), $-\\sqrt{21}$ (무리수),\n$\\sqrt{169} = 13$ (유리수), $0.2\\dot{7} = \\frac{25}{90} = \\frac{5}{18}$ (유리수), $\\sqrt{0.9} = \\frac{3}{\\sqrt{10}}$ (무리수)이다.\n따라서 유리수는 $\\sqrt{81}$, $\\sqrt{\\frac{48}{3}}$, $\\sqrt{169}$, $0.2\\dot{7}$의 $4$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 약분과 순환소수, 소수 첫째 자리 제곱근의 유리수 여부를 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근호 안을 약분하거나 소수로 고쳐 근호가 사라지는지 확인한다.",
    "decisiveStep": "$\\sqrt{\\frac{48}{3}}=4$가 유리수이고 $\\sqrt{0.9}$가 무리수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_COUNT",
      "templateKey": null,
      "why": "유리수 개수 판별"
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
            "term": "유리수개수"
          }
        ],
        "method": [
          {
            "term": "유리수판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-003"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 정사각형 대각선 역추적 좌표 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "정사각형대각선",
      "역추적"
    ],
    "content": "다음 수직선 위에 한 변의 길이가 $1$인 정사각형 $ABCD$를 그렸다($B$는 $A$보다 오른쪽에 $1$만큼 떨어진 점). $\\overline{AC} = \\overline{AP}$ ($P$는 $A$의 오른쪽), $\\overline{BD} = \\overline{BQ}$ ($Q$는 $B$의 왼쪽)이고 점 $Q$에 대응하는 수가 $-2 - \\sqrt{2}$일 때, 점 $P$에 대응하는 수는? [5점]",
    "choices": [
      "$-3 + \\sqrt{2}$",
      "$-2 + \\sqrt{2}$",
      "$-1 + \\sqrt{2}$",
      "$-3 - \\sqrt{2}$",
      "$-4 + \\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "정사각형 $ABCD$의 대각선 길이는 $\\overline{AC} = \\overline{BD} = \\sqrt{2}$이다.\n점 $Q$는 $B$에서 왼쪽으로 $\\sqrt{2}$만큼 이동한 점이므로 $B - \\sqrt{2} = -2 - \\sqrt{2}$에서 점 $B$의 좌표는 $-2$이다.\n점 $A$는 $B$보다 왼쪽으로 $1$만큼 떨어진 점이므로 $A$의 좌표는 $-3$이다.\n점 $P$는 $A(-3)$에서 오른쪽으로 $\\sqrt{2}$만큼 이동한 점이므로 $P$에 대응하는 수는 $-3 + \\sqrt{2}$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_중간_중3_유사2/q5-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_중간_중3_유사2/q5-solution.plan.json"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$Q$의 좌표로부터 기준점 $B, A$를 역추적한 뒤 $P$의 좌표를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$Q = B - \\sqrt{2}$에서 $B=-2, A=-3$을 먼저 찾고 $P = A + \\sqrt{2}$를 계산한다.",
    "decisiveStep": "$A=-3$을 구해 $P = -3 + \\sqrt{2}$를 결정하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQ_DIAG_INV_LINE",
      "templateKey": null,
      "why": "정사각형 대각선 역추적"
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
            "term": "수직선"
          }
        ],
        "goal": [
          {
            "term": "좌표"
          }
        ],
        "method": [
          {
            "term": "대각선"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_REAL_NUMBER_LINE",
    "templateKey": "TPL_M3_NUMBER_LINE_SQUARE_ROTATION",
    "rpmPrimaryRecordId": "M3-RPM-005",
    "image": "assets/images/21_신흥중_1학기_중간_중3_유사2/q5-problem.svg",
    "imageAlt": "A와 B가 수직선 위에 있고 정사각형 한 변은 1이다. A 중심 대각선 AC의 반지름은 P에, B 중심 대각선 BD의 반지름은 Q에 닿는다. P의 좌표는 적지 않았다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_중간_중3_유사2/q5-problem.plan.json",
    "solutionImage": "assets/images/21_신흥중_1학기_중간_중3_유사2/q5-solution.svg",
    "solutionImageAlt": "정사각형 대각선은 모두 루트 2이다. A와 B에서 각각 오른쪽, 왼쪽으로 루트 2만큼 이동하면 P와 Q에 이른다.",
    "solutionImageSize": "full"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "공통 항을 이용한 세 무리수의 대소 관계",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "세수비교"
    ],
    "content": "다음 세 수 $a, b, c$의 대소 관계로 옳은 것은? [4점]<div class='box'>$a = \\sqrt{6} + \\sqrt{5},\\qquad b = \\sqrt{6} + 2,\\qquad c = 3 + \\sqrt{5}$</div>",
    "choices": [
      "$b < a < c$",
      "$a < b < c$",
      "$a < c < b$",
      "$b < c < a$",
      "$c < b < a$"
    ],
    "answer": "①",
    "solution": "$a$와 $b$를 비교하면 $\\sqrt{5} > \\sqrt{4} = 2$이므로 $a - b = \\sqrt{5} - 2 > 0$, 즉 $b < a$이다.\n$a$와 $c$를 비교하면 $\\sqrt{6} < \\sqrt{9} = 3$이므로 $a - c = \\sqrt{6} - 3 < 0$, 즉 $a < c$이다.\n따라서 $b < a < c$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통된 무리수 항을 소거해 차의 부호로 세 수의 대소를 가리는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a-b$와 $a-c$의 부호를 각각 판정한다.",
    "decisiveStep": "$b < a$이고 $a < c$임을 연결해 $b < a < c$를 얻는 단계.",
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
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "대소비교"
          }
        ],
        "method": [
          {
            "term": "차의부호"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "templateKey": "TPL_M3_REAL_COMPARISON_ORDER"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 정수 부분 조건을 만족하는 수의 합으로 미지수 역산",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "조건역산"
    ],
    "content": "다음 두 조건을 모두 만족시키는 $x$의 값들의 합이 $\\frac{15}{2}$일 때, 자연수 $n$의 값은? [5점]<div class='box'>(가) $nx$는 자연수이다.<br>(나) $\\sqrt{nx}$의 정수 부분은 $2$이다.</div>",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "조건 (나)에서 $\\sqrt{nx}$의 정수 부분이 $2$이므로 $2 \\le \\sqrt{nx} < 3$이다.\n각 변을 제곱하면 $4 \\le nx < 9$이고, 조건 (가)에 의해 $nx$는 자연수이므로 $nx = 4, 5, 6, 7, 8$이다.\n따라서 가능한 $x$의 값들의 합은 $\\frac{4 + 5 + 6 + 7 + 8}{n} = \\frac{30}{n}$이다.\n$\\frac{30}{n} = \\frac{15}{2}$이므로 $n = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$nx$의 범위를 구해 가능한 $x$의 합을 $n$으로 나타낸 뒤 분수 방정식으로 $n$을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$2 \\le \\sqrt{nx} < 3$에서 자연수 $nx$를 모두 구하고 $x = \\frac{nx}{n}$의 합을 세운다.",
    "decisiveStep": "$\\frac{30}{n} = \\frac{15}{2}$에서 $n=4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_PART_SUM_INV",
      "templateKey": null,
      "why": "정수부분 조건 합 역산"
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
            "term": "정수부분"
          }
        ],
        "goal": [
          {
            "term": "자연수"
          }
        ],
        "method": [
          {
            "term": "부등식"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "세 정사각형을 이어 붙인 도형의 둘레 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정사각형둘레",
      "제곱근덧셈"
    ],
    "content": "왼쪽부터 넓이가 $24\\,\\mathrm{cm}^2$, $54\\,\\mathrm{cm}^2$, $96\\,\\mathrm{cm}^2$인 순서로 세 정사각형을 놓는다. 밑변이 한 직선 위에 놓이도록 빈틈없이 이어 붙여 새로운 도형을 만들었다. 이 도형 전체의 둘레의 길이는? [4점]",
    "choices": [
      "$18\\sqrt{6}\\,\\mathrm{cm}$",
      "$22\\sqrt{6}\\,\\mathrm{cm}$",
      "$24\\sqrt{6}\\,\\mathrm{cm}$",
      "$26\\sqrt{6}\\,\\mathrm{cm}$",
      "$36\\sqrt{6}\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "세 정사각형의 한 변의 길이는 각각 $\\sqrt{24} = 2\\sqrt{6}\\,\\mathrm{cm}$, $\\sqrt{54} = 3\\sqrt{6}\\,\\mathrm{cm}$, $\\sqrt{96} = 4\\sqrt{6}\\,\\mathrm{cm}$이다.\n도형의 가로 방향 변의 길이의 합은 $2(2\\sqrt{6} + 3\\sqrt{6} + 4\\sqrt{6}) = 18\\sqrt{6}\\,\\mathrm{cm}$이고,\n세로 방향 변의 길이의 합은 가장 큰 정사각형의 세로 길이의 $2$배인 $2 \\times 4\\sqrt{6} = 8\\sqrt{6}\\,\\mathrm{cm}$이다.\n따라서 전체 둘레의 길이는 $18\\sqrt{6} + 8\\sqrt{6} = 26\\sqrt{6}\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_중간_중3_유사2/q8-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_중간_중3_유사2/q8-solution.plan.json"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이로부터 한 변의 길이를 $a\\sqrt{6}$ 꼴로 구한 뒤 계단형 도형의 둘레를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "세 변의 길이를 구하고 가로 방향 합과 세로 방향 합을 나누어 계산한다.",
    "decisiveStep": "$18\\sqrt{6} + 8\\sqrt{6} = 26\\sqrt{6}\\,\\mathrm{cm}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_SQ_PERIM",
      "templateKey": null,
      "why": "세 정사각형 도형 둘레"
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
            "term": "넓이"
          }
        ],
        "goal": [
          {
            "term": "둘레"
          }
        ],
        "method": [
          {
            "term": "제곱근덧셈"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_APPLICATION",
    "templateKey": "TPL_M3_GEOMETRIC_PERIMETER_RADICAL_APPLICATION",
    "rpmPrimaryRecordId": "M3-RPM-013",
    "image": "assets/images/21_신흥중_1학기_중간_중3_유사2/q8-problem.svg",
    "imageAlt": "왼쪽부터 넓이가 24, 54, 96 제곱센티미터인 세 정사각형을 크기 순서대로 붙인 모양이다. 합성 도형의 둘레와 계산한 변 길이는 표시하지 않는다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_중간_중3_유사2/q8-problem.plan.json",
    "solutionImage": "assets/images/21_신흥중_1학기_중간_중3_유사2/q8-solution.svg",
    "solutionImageAlt": "왼쪽부터 한 변의 길이는 2루트6, 3루트6, 4루트6 센티미터이다. 전체 둘레 계산에는 도형의 바깥 변만 포함한다.",
    "solutionImageSize": "full"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근 나눗셈과 분배법칙 혼합 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분배법칙",
      "제곱근사칙연산"
    ],
    "content": "$\\frac{3\\sqrt{45} - \\sqrt{20}}{\\sqrt{5}} + 2\\sqrt{3}(\\sqrt{3} - 2)$을 계산하면? [4점]",
    "choices": [
      "$13 - 4\\sqrt{3}$",
      "$7 - 4\\sqrt{3}$",
      "$13 + 4\\sqrt{3}$",
      "$1 - 4\\sqrt{3}$",
      "$13 - 2\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "$\\frac{3\\sqrt{45} - \\sqrt{20}}{\\sqrt{5}} = \\frac{9\\sqrt{5} - 2\\sqrt{5}}{\\sqrt{5}} = \\frac{7\\sqrt{5}}{\\sqrt{5}} = 7$이고,\n$2\\sqrt{3}(\\sqrt{3} - 2) = 6 - 4\\sqrt{3}$이다.\n따라서 주어진 식의 값은 $7 + (6 - 4\\sqrt{3}) = 13 - 4\\sqrt{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자 정리 후 약분과 무리수 분배법칙을 함께 수행하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "분자를 $\\sqrt{5}$로 묶어 약분하고 뒤의 괄호를 전개해 더한다.",
    "decisiveStep": "$7 + 6 - 4\\sqrt{3} = 13 - 4\\sqrt{3}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIX_SIMPLIFY",
      "templateKey": null,
      "why": "약분·분배법칙 계산"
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
            "term": "계산"
          }
        ],
        "method": [
          {
            "term": "약분"
          },
          {
            "term": "분배법칙"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "TPL_M3_RADICAL_MIXED_OPERATION",
    "rpmPrimaryRecordId": "M3-RPM-010"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근표를 이용한 두 제곱근의 차 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "소수점이동"
    ],
    "content": "다음 제곱근표의 일부를 이용하여 $\\sqrt{362} - \\sqrt{0.0341}$의 값을 구하면? [3점]<div class='question-table-wrap'><table class='question-table'><tr><th>수</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>3.4</td><td>1.844</td><td>1.847</td><td>1.849</td><td>1.852</td><td>1.855</td></tr><tr><td>3.5</td><td>1.871</td><td>1.873</td><td>1.876</td><td>1.879</td><td>1.881</td></tr><tr><td>3.6</td><td>1.897</td><td>1.900</td><td>1.903</td><td>1.905</td><td>1.908</td></tr><tr><td>3.7</td><td>1.924</td><td>1.926</td><td>1.929</td><td>1.931</td><td>1.934</td></tr></table></div>",
    "choices": [
      "$18.6603$",
      "$18.8453$",
      "$18.8853$",
      "$19.0115$",
      "$19.2147$"
    ],
    "answer": "②",
    "solution": "제곱근표에서 $\\sqrt{3.62} = 1.903$, $\\sqrt{3.41} = 1.847$이다.\n$\\sqrt{362} = 10\\sqrt{3.62} = 19.03$이고 $\\sqrt{0.0341} = \\frac{\\sqrt{3.41}}{10} = 0.1847$이다.\n따라서 $\\sqrt{362} - \\sqrt{0.0341} = 19.03 - 0.1847 = 18.8453$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표에서 두 값을 읽어 소수점을 이동시킨 뒤 차를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$362 = 3.62 \\times 10^2$, $0.0341 = 3.41 \\times 10^{-2}$으로 변형한다.",
    "decisiveStep": "$19.03 - 0.1847 = 18.8453$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_CALC",
      "templateKey": null,
      "why": "제곱근표 차 계산"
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
            "term": "제곱근표"
          }
        ],
        "goal": [
          {
            "term": "근삿값"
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
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "TPL_M3_RADICAL_APPROXIMATION",
    "rpmPrimaryRecordId": "M3-RPM-006"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "계산 결과가 유리수가 되도록 하는 미지수 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리수조건",
      "분배법칙"
    ],
    "content": "$\\sqrt{3}\\left(\\frac{4}{\\sqrt{3}} - \\frac{2\\sqrt{7}}{3}\\right) - \\sqrt{7}\\left(a\\sqrt{3} - \\frac{1}{\\sqrt{7}}\\right)$을 계산한 결과가 유리수가 되도록 하는 유리수 $a$의 값은? [4점]",
    "choices": [
      "$-\\frac{3}{2}$",
      "$-\\frac{2}{3}$",
      "$\\frac{1}{3}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{2}$"
    ],
    "answer": "②",
    "solution": "괄호를 전개하여 유리수 부분과 $\\sqrt{21}$ 부분으로 정리하면\n$4 - \\frac{2}{3}\\sqrt{21} - a\\sqrt{21} + 1 = 5 - \\left(\\frac{2}{3} + a\\right)\\sqrt{21}$이다.\n이 식이 유리수가 되려면 $\\sqrt{21}$의 계수가 $0$이어야 하므로 $\\frac{2}{3} + a = 0$, 즉 $a = -\\frac{2}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 후 무리수 부분 $\\sqrt{21}$의 계수가 $0$이 되도록 $a$를 정하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "식을 전개하여 유리수 부분과 $\\sqrt{21}$ 부분으로 모은 뒤 무리수 계수를 $0$으로 둔다.",
    "decisiveStep": "$\\frac{2}{3} + a = 0$에서 $a = -\\frac{2}{3}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_COND_COEFF",
      "templateKey": null,
      "why": "유리수 조건 계수 결정"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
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
            "term": "유리수"
          }
        ],
        "method": [
          {
            "term": "분배법칙"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "TPL_M3_RADICAL_RATIONAL_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-010"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈 공식 전개에서 빈칸 계수의 최댓값 비교",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "계수비교"
    ],
    "content": "다음 중 $\\square$ 안에 들어갈 수가 가장 큰 것은? [3점]",
    "choices": [
      "$(x - 4)^2 = x^2 + \\square x + 16$",
      "$(x + 5)(x - 8) = x^2 + \\square x - 40$",
      "$(3x + 1)^2 = 9x^2 + \\square x + 1$",
      "$(2x + 3)(3x - 2) = 6x^2 + \\square x - 6$",
      "$x(x - 3) - (2 + x)(2 - x) = 2x^2 - 3x + \\square$"
    ],
    "answer": "③",
    "solution": "각 등식의 $\\square$에 들어갈 수를 구하면\n$(x - 4)^2 = x^2 - 8x + 16$에서 $\\square = -8$,\n$(3x + 1)^2 = 9x^2 + 6x + 1$에서 $\\square = 6$,\n$(x + 5)(x - 8) = x^2 - 3x - 40$에서 $\\square = -3$,\n$(2x + 3)(3x - 2) = 6x^2 + 5x - 6$에서 $\\square = 5$,\n$x(x - 3) - (2 + x)(2 - x) = x^2 - 3x - (4 - x^2) = 2x^2 - 3x - 4$에서 $\\square = -4$이다.\n따라서 가장 큰 수는 $6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5개 전개식의 특정 계수를 모두 구한 뒤 최댓값을 고르는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 식을 전개해 $\\square$ 값을 구하고 크기를 비교한다.",
    "decisiveStep": "$(3x+1)^2$의 일차항 계수 $6$이 가장 큼을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MAX_BLANK_COEFF",
      "templateKey": null,
      "why": "전개식 빈칸 최댓값"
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
            "term": "최댓값"
          }
        ],
        "method": [
          {
            "term": "전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_POLY_EXPANSION_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-015"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모 유리화 후 제곱합 변형식 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "곱셈공식변형"
    ],
    "content": "$x = \\frac{1}{5 + 2\\sqrt{6}}$, $y = \\frac{1}{5 - 2\\sqrt{6}}$일 때, $x^2 - xy + y^2$의 값은? [4점]",
    "choices": [
      "$97$",
      "$98$",
      "$99$",
      "$100$",
      "$103$"
    ],
    "answer": "①",
    "solution": "분모를 유리화하면 $x = 5 - 2\\sqrt{6}$, $y = 5 + 2\\sqrt{6}$이므로\n$x + y = 10$, $xy = (5 - 2\\sqrt{6})(5 + 2\\sqrt{6}) = 25 - 24 = 1$이다.\n따라서 $x^2 - xy + y^2 = (x + y)^2 - 3xy = 10^2 - 3 \\times 1 = 97$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리화 후 $x+y$와 $xy$를 이용해 대칭식 $(x+y)^2-3xy$를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x, y$를 유리화해 합과 곱을 구한 뒤 변형식에 대입한다.",
    "decisiveStep": "$100 - 3 = 97$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_SYM_DIFF",
      "templateKey": null,
      "why": "유리화 대칭식 계산"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION",
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
          },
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
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "TPL_M3_RADICAL_RATIONALIZATION",
    "rpmPrimaryRecordId": "M3-RPM-012"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 되도록 하는 미정계수 결정",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "두 식 $x^2 + ax + 64$, $4x^2 - 20x + b$가 각각 완전제곱식으로 인수분해될 때, 상수 $a, b$의 값은? [4점]",
    "choices": [
      "$a = \\pm 8$, $b = 25$",
      "$a = \\pm 16$, $b = 25$",
      "$a = \\pm 16$, $b = -25$",
      "$a = 16$, $b = 25$",
      "$a = \\pm 32$, $b = 25$"
    ],
    "answer": "②",
    "solution": "$x^2 + ax + 64 = (x \\pm 8)^2$이어야 하므로 $a = \\pm 16$이다.\n$4x^2 - 20x + b = (2x)^2 - 2 \\cdot 2x \\cdot 5 + b = (2x - 5)^2$이어야 하므로 $b = 5^2 = 25$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수 $a$의 복호 $\\pm$와 이차항 계수가 $4$인 식의 상수항 $b$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x \\pm 8)^2$과 $(2x - 5)^2$의 전개식을 비교한다.",
    "decisiveStep": "$a = \\pm 16$, $b = 25$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_PAIR",
      "templateKey": null,
      "why": "완전제곱식 계수 쌍"
    },
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_CONDITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "완전제곱식"
          }
        ],
        "goal": [
          {
            "term": "상수"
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
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_PERFECT_SQUARE_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-023"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "이차식 완전제곱식 인수분해와 절댓값 합 정리",
    "category": "제곱근과 실수",
    "tags": [
      "완전제곱식",
      "절댓값"
    ],
    "content": "$3 < x < 5$일 때, $\\sqrt{x^2 - 6x + 9} + \\sqrt{x^2 - 10x + 25}$를 간단히 하면? [4점]",
    "choices": [
      "$-2$",
      "$2x - 8$",
      "$8 - 2x$",
      "$2x + 2$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{x^2 - 6x + 9} + \\sqrt{x^2 - 10x + 25} = \\sqrt{(x - 3)^2} + \\sqrt{(x - 5)^2} = |x - 3| + |x - 5|$이다.\n$3 < x < 5$이므로 $x - 3 > 0$, $x - 5 < 0$이다.\n따라서 $(x - 3) + (5 - x) = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안을 완전제곱식으로 고친 뒤 구간 조건으로 절댓값을 푸는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-3)^2, (x-5)^2$으로 인수분해하고 부호를 판별한다.",
    "decisiveStep": "$(x-3) + (5-x) = 2$로 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_RADICAL_SUM",
      "templateKey": null,
      "why": "완전제곱식 절댓값 합"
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
            "term": "인수분해"
          },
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
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ABSOLUTE",
    "rpmPrimaryRecordId": "M3-RPM-002"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "합차공식을 이용한 거듭제곱 수의 약수 판별",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "약수판별"
    ],
    "content": "다음 중 $6^4 - 1$의 약수가 아닌 것은? [5점]",
    "choices": [
      "$5$",
      "$7$",
      "$15$",
      "$35$",
      "$37$"
    ],
    "answer": "③",
    "solution": "합차공식을 적용하면\n$6^4 - 1 = (6^2 - 1)(6^2 + 1) = (36 - 1)(36 + 1) = 35 \\times 37 = 5 \\times 7 \\times 37$이다.\n따라서 $5, 7, 35, 37$은 모두 약수이지만 $3$이 소인수에 없으므로 $15$는 약수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식으로 $6^4-1$을 소인수분해하여 약수가 아닌 수를 가려내는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$6^4 - 1 = (6^2 - 1)(6^2 + 1)$로 인수분해한 뒤 소인수로 분해한다.",
    "decisiveStep": "$6^4 - 1 = 5 \\times 7 \\times 37$에서 $15$가 약수가 아님을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POW_DIFF_DIVISOR",
      "templateKey": null,
      "why": "합차공식 약수 판별"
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
            "term": "거듭제곱"
          }
        ],
        "goal": [
          {
            "term": "약수아닌것"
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
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_DIFFERENCE_OF_SQUARES_CHAIN",
    "rpmPrimaryRecordId": "M3-RPM-026"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 이차식의 공통인수 구하기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "공통인수"
    ],
    "content": "다음 두 다항식의 공통인 인수는? [4점]<div class='box'>$4x^2 + 5x - 6,\\qquad 4x^2 - 11x + 6$</div>",
    "choices": [
      "$x + 2$",
      "$x - 2$",
      "$4x + 3$",
      "$2x - 3$",
      "$4x - 3$"
    ],
    "answer": "⑤",
    "solution": "$4x^2 + 5x - 6 = (4x - 3)(x + 2)$이고,\n$4x^2 - 11x + 6 = (4x - 3)(x - 2)$이다.\n따라서 두 다항식의 공통인 인수는 $4x - 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$ 계수가 $4$인 두 이차식을 각각 인수분해하여 공통인수를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 이차식을 각각 두 일차식의 곱으로 인수분해한다.",
    "decisiveStep": "$(4x-3)(x+2)$와 $(4x-3)(x-2)$에서 공통인수 $4x-3$을 찾는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUAD_COMMON_FACTOR",
      "templateKey": null,
      "why": "두 이차식 공통인수"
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
            "term": "공통인수"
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
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_COMMON_FACTOR_BY_FACTORIZATION",
    "rpmPrimaryRecordId": "M3-RPM-021"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "잘못 보고 인수분해한 두 식으로부터 이차식 복원",
    "category": "인수분해",
    "tags": [
      "잘못보고인수분해",
      "이차식복원"
    ],
    "content": "현수와 수지가 $x^2$의 계수가 $1$인 어떤 이차식을 인수분해하는데 현수는 $x$의 계수를 잘못 보고 $(x - 10)(x + 3)$으로 인수분해하였고, 수지는 상수항을 잘못 보고 $(x - 9)(x + 8)$로 인수분해하였다. 처음 이차식을 바르게 인수분해한 것은? [5점]",
    "choices": [
      "$(x + 6)(x - 5)$",
      "$(x - 10)(x + 3)$",
      "$(x - 6)(x + 5)$",
      "$(x - 15)(x + 2)$",
      "$(x - 3)(x + 10)$"
    ],
    "answer": "③",
    "solution": "현수는 상수항을 바르게 보았으므로 $(x - 10)(x + 3) = x^2 - 7x - 30$에서 상수항은 $-30$이다.\n수지는 $x$의 계수를 바르게 보았으므로 $(x - 9)(x + 8) = x^2 - x - 72$에서 $x$의 계수는 $-1$이다.\n따라서 처음 이차식은 $x^2 - x - 30 = (x - 6)(x + 5)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 학생이 바르게 본 항을 결합해 원래 이차식을 복원하고 다시 인수분해하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "두 식을 전개하여 상수항 $-30$과 $x$의 계수 $-1$을 결합한다.",
    "decisiveStep": "$x^2 - x - 30 = (x - 6)(x + 5)$로 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_MISREAD_FACTOR",
      "templateKey": null,
      "why": "잘못 보고 인수분해 복원"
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
            "term": "바른인수분해"
          }
        ],
        "method": [
          {
            "term": "전개"
          },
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
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_COEFFICIENT",
    "rpmPrimaryRecordId": "M3-RPM-025"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "도형 타일 합을 인수분해하여 만든 직사각형의 둘레",
    "category": "인수분해",
    "tags": [
      "도형넓이",
      "인수분해",
      "둘레"
    ],
    "content": "한 변의 길이가 $x$인 정사각형 $3$개, 가로·세로 길이가 $x$와 $1$인 직사각형 $8$개, 한 변의 길이가 $1$인 정사각형 $4$개로 새 직사각형을 만든다 ($x>0$). 윗줄에는 한 변이 $x$인 정사각형 세 개와 세로가 $x$인 직사각형 두 개를 나란히 놓는다. 아래 두 줄 각각에는 가로가 $x$인 직사각형 세 개와 단위 정사각형 두 개를 나란히 놓는다. 타일이 겹치거나 빈틈이 없을 때, 새 직사각형의 둘레의 길이는? [4점]<br>※ 그림은 조건을 만족하는 타일 배치의 한 예이다.",
    "choices": [
      "$4x + 4$",
      "$6x + 6$",
      "$8x + 4$",
      "$8x + 8$",
      "$3x^2 + 8x + 4$"
    ],
    "answer": "④",
    "solution": "한 줄의 가로 길이는 $x+x+x+1+1=3x+2$이고, 세 줄의 높이를 더하면 세로 길이는 $x+1+1=x+2$이다. 따라서 둘레의 길이는 $2((3x+2)+(x+2))=8x+8$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_중간_중3_유사2/q19-problem.plan.json"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 줄 가로·세로 길이의 합을 계산하는 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타일 넓이의 합을 이차식으로 세워 인수분해하고 둘레까지 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$3x^2+8x+4$를 인수분해해 두 변의 길이를 구한 뒤 $2(\\text{가로}+\\text{세로})$를 계산한다.",
    "decisiveStep": "$(3x+2)(x+2)$에서 둘레 $8x+8$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TILE_RECT_PERIM",
      "templateKey": null,
      "why": "타일 직사각형 둘레"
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
          },
          {
            "term": "타일"
          }
        ],
        "goal": [
          {
            "term": "둘레"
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
    "image": "assets/images/21_신흥중_1학기_중간_중3_유사2/q19-problem.svg",
    "imageAlt": "윗줄에 큰 정사각형 세 개와 세로형 직사각형 두 개가 있다. 아래 두 줄 각각에 가로형 직사각형 세 개와 단위 정사각형 두 개가 있다. 합친 가로, 세로 길이는 표시하지 않는다.",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_신흥중_1학기_중간_중3_유사2/q19-problem.plan.json"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "이항 후 제곱을 이용한 무리수 이차식의 값",
    "category": "다항식의 곱셈",
    "tags": [
      "이항제곱",
      "식의값"
    ],
    "content": "$x = \\sqrt{11} - 3$일 때, $x^2 + 6x - 4$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$x + 3 = \\sqrt{11}$의 양변을 제곱하면 $x^2 + 6x + 9 = 11$, 즉 $x^2 + 6x = 2$이다.\n따라서 $x^2 + 6x - 4 = 2 - 4 = -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항을 이항해 근호만 남기고 양변을 제곱하여 식의 값을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x+3 = \\sqrt{11}$을 제곱해 $x^2+6x$의 값을 구한다.",
    "decisiveStep": "$x^2 + 6x = 2$에서 $2 - 4 = -2$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SHIFT_SQ_EVAL",
      "templateKey": null,
      "why": "이항 제곱 식의 값"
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
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "이항제곱"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_MULTIPLICATION_VALUE",
    "standardUnit": "식의 계산",
    "rpmPrimaryRecordId": "M3-RPM-019"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "두 무리수의 정수 부분과 소수 부분 차 계산",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "소수부분"
    ],
    "content": "[서술형 1] $\\sqrt{15} - 1$의 정수 부분을 $a$, $7 - \\sqrt{10}$의 소수 부분을 $b$라 할 때, $a - b$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$\\sqrt{10} - 2$",
    "solution": "$3 < \\sqrt{15} < 4$이므로 $2 < \\sqrt{15} - 1 < 3$에서 정수 부분은 $a = 2$이다.\n또 $3 < \\sqrt{10} < 4$이므로 $-4 < -\\sqrt{10} < -3 \\implies 3 < 7 - \\sqrt{10} < 4$이다.\n$7 - \\sqrt{10}$의 정수 부분이 $3$이므로 소수 부분은 $b = (7 - \\sqrt{10}) - 3 = 4 - \\sqrt{10}$이다.\n따라서 $a - b = 2 - (4 - \\sqrt{10}) = \\sqrt{10} - 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양의 무리수 식과 음의 무리수 식의 범위를 각각 구해 정수·소수 부분을 분리하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{15}$와 $\\sqrt{10}$의 정수 범위를 이용해 $a, b$를 구한다.",
    "decisiveStep": "$b = 4 - \\sqrt{10}$을 구해 $a - b = \\sqrt{10} - 2$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_FRAC_DIFF_ESSAY",
      "templateKey": null,
      "why": "정수·소수 부분 차 서술형"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "차"
          }
        ],
        "method": [
          {
            "term": "정수부분"
          },
          {
            "term": "소수부분"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-006"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "두 정사각형의 둘레 합과 넓이 합으로 둘레 곱 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식변형",
      "정사각형"
    ],
    "content": "[서술형 2] 한 변의 길이가 각각 $x, y$인 두 정사각형이 있다. 두 정사각형의 둘레의 길이의 합이 $48$이고 넓이의 합이 $80$일 때, 두 정사각형의 둘레의 길이의 곱을 구하시오. [7점]",
    "choices": [],
    "answer": "$512$",
    "solution": "두 정사각형의 둘레의 길이의 합이 $48$이므로 $4x + 4y = 48 \\implies x + y = 12$이다.\n넓이의 합이 $80$이므로 $x^2 + y^2 = 80$이다.\n$x^2 + y^2 = (x + y)^2 - 2xy$에서 $80 = 144 - 2xy \\implies 2xy = 64 \\implies xy = 32$이다.\n따라서 두 정사각형의 둘레의 길이의 곱은 $(4x)(4y) = 16xy = 16 \\times 32 = 512$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레 조건에서 $x+y$를 구하고 넓이 합과 곱셈 공식 변형으로 $xy$를 구해 $16xy$를 계산하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$x+y=12$, $x^2+y^2=80$에서 $xy=32$를 구한 뒤 $16xy$를 계산한다.",
    "decisiveStep": "둘레의 곱이 $xy$가 아닌 $(4x)(4y) = 16xy = 512$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_SQ_PERIM_PROD",
      "templateKey": null,
      "why": "정사각형 둘레 곱 서술형"
    },
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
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
            "term": "정사각형"
          }
        ],
        "goal": [
          {
            "term": "둘레의곱"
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
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_MULTIPLICATION_SUM_PRODUCT",
    "rpmPrimaryRecordId": "M3-RPM-019"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "conceptClusterKey": "정수 인수분해 조건에서 일차항 계수의 최댓값과 최솟값 차",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "최대최소",
      "정수조건"
    ],
    "content": "[서술형 3] $x$에 대한 이차식 $x^2 + kx - 12$가 $(x + a)(x + b)$로 인수분해될 때, 정수 $k$가 될 수 있는 가장 큰 값을 $M$, 가장 작은 값을 $m$이라 하자. 이때 $M - m$의 값을 구하시오. (단, $a, b$는 정수이다.) [6점]",
    "choices": [],
    "answer": "$22$",
    "solution": "$(x + a)(x + b) = x^2 + (a + b)x + ab = x^2 + kx - 12$이므로 $ab = -12$, $k = a + b$이다.\n곱해서 $-12$가 되는 두 정수 $a, b$의 순서쌍(순서 무관)과 그때의 $k = a + b$의 값은\n$(1, -12) \\to -11$, $(-1, 12) \\to 11$, $(2, -6) \\to -4$, $(-2, 6) \\to 4$, $(3, -4) \\to -1$, $(-3, 4) \\to 1$이다.\n따라서 $M = 11$, $m = -11$이므로 $M - m = 11 - (-11) = 22$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$ab=-12$인 모든 정수 쌍을 빠짐없이 나열해 $k=a+b$의 최댓값과 최솟값의 차를 구하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$ab=-12$인 정수 쌍을 모두 찾아 $a+b$를 비교한다.",
    "decisiveStep": "$M=11, m=-11$에서 $M-m=22$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_K_MAX_MIN_DIFF",
      "templateKey": null,
      "why": "인수분해 일차항 최대·최소 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "최대최소차"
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
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_INTEGER_CONSTRAINT",
    "rpmPrimaryRecordId": "M3-RPM-025"
  }
];
