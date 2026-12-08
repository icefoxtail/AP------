/* 2019학년도 연향중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "19_연향중_1학기_중간_중3_유사2";
window.examDisplayTitle = "19_연향중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "19_연향중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/19_연향중_1학기_중간_중3_기출.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2009",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 23,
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
    "conceptClusterKey": "제곱근의 정의 옳은 명제 모두 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "모두고르기"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것을 모두 고른 것은? [3점]<div class='box'>ㄱ. $0$의 제곱근은 $0$ 하나뿐이다.<br>ㄴ. 제곱근 $15$는 $\\pm\\sqrt{15}$이다.<br>ㄷ. 음수의 제곱근은 음수이다.<br>ㄹ. $-4$는 $16$의 음의 제곱근이다.<br>ㅁ. $(-5)^2$의 양의 제곱근은 $5$이다.</div>",
    "choices": [
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄷ, ㅁ",
      "ㄱ, ㄹ, ㅁ",
      "ㄴ, ㄹ, ㅁ",
      "ㄱ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. $0$의 제곱근은 $0$ 하나뿐이다. (참)\nㄴ. 제곱근 $15$는 $\\sqrt{15}$이다. (거짓)\nㄷ. 음수의 제곱근은 없다. (거짓)\nㄹ. $(-4)^2 = 16$이므로 $-4$는 $16$의 음의 제곱근이다. (참)\nㅁ. $(-5)^2 = 25$의 양의 제곱근은 $5$이다. (참)\n따라서 옳은 것은 ㄱ, ㄹ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 $15$와 $15$의 제곱근, 음수의 제곱근 존재 여부를 종합 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 명제를 제곱근의 정의에 비추어 참·거짓을 판별한다.",
    "decisiveStep": "ㄱ, ㄹ, ㅁ이 참임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF_SELECT",
      "templateKey": null,
      "why": "제곱근 명제 참 고르기"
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
            "term": "제곱근명제"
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
    "templateKey": "TPL_M3_SQUARE_ROOT_PROPERTY_AUDIT",
    "rpmPrimaryRecordId": "M3-RPM-001",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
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
    "conceptClusterKey": "무리수가 포함된 완전제곱식 제곱근의 부호 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "절댓값"
    ],
    "content": "$\\sqrt{(6 - \\sqrt{37})^2} + \\sqrt{(\\sqrt{37} + 6)^2}$을 간단히 하면? [4점]",
    "choices": [
      "$-2\\sqrt{37}$",
      "$-12$",
      "$12$",
      "$2\\sqrt{37}$",
      "$12+2\\sqrt{37}$"
    ],
    "answer": "④",
    "solution": "$6 = \\sqrt{36} < \\sqrt{37}$이므로 $6 - \\sqrt{37} < 0$, $\\sqrt{37} + 6 > 0$이다.\n따라서 $\\sqrt{(6 - \\sqrt{37})^2} + \\sqrt{(\\sqrt{37} + 6)^2} = |6 - \\sqrt{37}| + |\\sqrt{37} + 6| = (\\sqrt{37} - 6) + (\\sqrt{37} + 6) = 2\\sqrt{37}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$6 < \\sqrt{37}$을 비교해 첫째 항의 부호를 반전시켜 정리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$6 = \\sqrt{36} < \\sqrt{37}$이므로 $6 - \\sqrt{37} < 0$임을 이용해 절댓값을 푼다.",
    "decisiveStep": "$(\\sqrt{37} - 6) + (\\sqrt{37} + 6) = 2\\sqrt{37}$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SURD_SQ_ABS_SUM",
      "templateKey": null,
      "why": "무리수 제곱근 절댓값"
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
            "term": "무리수제곱근"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "수직선 위 무리수 변 정사각형 대각선 작도 거리 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "정사각형대각선"
    ],
    "content": "한 변의 길이가 $\\sqrt{5}$인 정사각형 $ABCD$에서 두 점 $B,C$는 수직선 위에 있다. 점 $B$가 나타내는 수가 $0$, 점 $C$가 나타내는 수가 $\\sqrt{5}$이고 $\\overline{AC} = \\overline{PC}$, $\\overline{BD} = \\overline{BQ}$일 때, 두 점 $P, Q$에 대응하는 수 $x, y$에 대하여 두 수 $x$와 $y$ 사이의 거리는? (단, $P,Q$는 수직선 위에 있고 $P$는 $C$의 왼쪽, $Q$는 $B$의 오른쪽에 있다.) [5점]",
    "choices": [
      "$2\\sqrt{10} - \\sqrt{5}$",
      "$2\\sqrt{10} + \\sqrt{5}$",
      "$\\sqrt{10} - \\sqrt{5}$",
      "$\\sqrt{10} + \\sqrt{5}$",
      "$2\\sqrt{5} - \\sqrt{10}$"
    ],
    "answer": "①",
    "solution": "정사각형 $ABCD$의 한 변의 길이가 $\\sqrt{5}$이므로 대각선의 길이는 $\\overline{AC} = \\overline{BD} = \\sqrt{(\\sqrt{5})^2 + (\\sqrt{5})^2} = \\sqrt{10}$이다.\n점 $C(\\sqrt{5})$의 왼쪽에 있는 점 $P$의 좌표는 $x = \\sqrt{5} - \\sqrt{10}$이고,\n점 $B(0)$의 오른쪽에 있는 점 $Q$의 좌표는 $y = 0 + \\sqrt{10} = \\sqrt{10}$이다.\n따라서 두 수 $x$와 $y$ 사이의 거리는 $y - x = \\sqrt{10} - (\\sqrt{5} - \\sqrt{10}) = 2\\sqrt{10} - \\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 조건을 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "대각선 길이 √10 및 x=√5-√10, y=√10 표시 도식",
      "spec": "두 점 좌표와 거리 2√10-√5 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변이 무리수 $\\sqrt{5}$인 정사각형의 대각선 $\\sqrt{10}$으로 두 좌표를 구해 거리를 계산하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "피타고라스 정리로 대각선 $\\sqrt{10}$을 구해 $x, y$를 정한 뒤 $y - x$를 계산한다.",
    "decisiveStep": "$\\sqrt{10} - (\\sqrt{5} - \\sqrt{10}) = 2\\sqrt{10} - \\sqrt{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SURD_SIDE_SQ_DIST",
      "templateKey": null,
      "why": "무리수 변 정사각형 수직선 거리"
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
            "term": "두점거리"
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
    "templateKey": "TPL_M3_NUMBER_LINE_SQUARE_ROTATION",
    "rpmPrimaryRecordId": "M3-RPM-005",
    "problemTypeKey": "PT_M3_REAL_NUMBER_LINE"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수와 수직선 성질 옳지 않은 것 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수의성질",
      "오류판별"
    ],
    "content": "다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "수직선 위의 한 점에는 실수가 하나씩 대응한다.",
      "서로 다른 두 유리수 사이에는 유리수만 존재한다.",
      "유한소수는 모두 유리수이다.",
      "순환하지 않는 무한소수는 무리수이다.",
      "$\\sqrt{7}$과 $\\sqrt{8}$ 사이에는 무수히 많은 무리수가 있다."
    ],
    "answer": "②",
    "solution": "서로 다른 두 유리수 사이에는 유리수뿐만 아니라 무수히 많은 무리수도 존재하므로 '유리수만 존재한다'는 설명은 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수의 조밀성과 수직선 일대일 대응 중 거짓인 명제를 찾아내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "서로 다른 두 유리수 사이에 무리수가 존재함을 확인한다.",
    "decisiveStep": "'유리수만 존재한다'가 거짓임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_PROP_FALSE",
      "templateKey": null,
      "why": "실수 성질 오류 판별"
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
            "term": "실수명제"
          }
        ],
        "goal": [
          {
            "term": "오류명제"
          }
        ],
        "method": [
          {
            "term": "실수의조밀성"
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
    "conceptClusterKey": "이항 분모 유리화 뺄셈 후 유리수 계수 차 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "유리수계수"
    ],
    "content": "$\\frac{\\sqrt{5}}{\\sqrt{5} + 2} - \\frac{3}{\\sqrt{5} - 2} = a + b\\sqrt{5}$일 때, 유리수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$4$",
      "$2$",
      "$-1$",
      "$-4$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "$\\frac{\\sqrt{5}}{\\sqrt{5} + 2} = \\frac{\\sqrt{5}(\\sqrt{5} - 2)}{(\\sqrt{5} + 2)(\\sqrt{5} - 2)} = 5 - 2\\sqrt{5}$이고,\n$\\frac{3}{\\sqrt{5} - 2} = \\frac{3(\\sqrt{5} + 2)}{(\\sqrt{5} - 2)(\\sqrt{5} + 2)} = 3\\sqrt{5} + 6$이다.\n따라서 $(5 - 2\\sqrt{5}) - (3\\sqrt{5} + 6) = -1 - 5\\sqrt{5}$이므로 $a = -1$, $b = -5$이고 $a - b = -1 - (-5) = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이항 무리수 분모를 각각 유리화해 뺀 뒤 유리수 부분과 무리수 계수를 분리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 분모의 켤레 무리수를 분모·분자에 곱해 유리화한다.",
    "decisiveStep": "$a = -1, b = -5$에서 $a - b = 4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_BINOM_RAT_SUB_AB",
      "templateKey": null,
      "why": "이항 유리화 계수 차"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수분수"
          }
        ],
        "goal": [
          {
            "term": "계수차"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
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
    "conceptClusterKey": "두 무리수 문자를 이용한 제곱근 표현 계수 곱",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근변형",
      "문자표현"
    ],
    "content": "$\\sqrt{3} = a$, $\\sqrt{5} = b$일 때, $\\sqrt{135} = m\\,ab$, $\\sqrt{0.6} = n\\,ab$이라 하자. 두 유리수 $m, n$의 곱 $mn$의 값은? [4점]",
    "choices": [
      "$\\frac{16}{5}$",
      "$3$",
      "$\\frac{9}{5}$",
      "$\\frac{5}{3}$",
      "$\\frac{3}{5}$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{135} = \\sqrt{3^2 \\times 15} = 3\\sqrt{15} = 3ab$이므로 $m = 3$이고,\n$\\sqrt{0.6} = \\sqrt{\\frac{3}{5}} = \\frac{\\sqrt{15}}{5} = \\frac{1}{5}ab$이므로 $n = \\frac{1}{5}$이다.\n따라서 $mn = 3 \\times \\frac{1}{5} = \\frac{3}{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수와 소수의 제곱근을 $ab = \\sqrt{15}$ 꼴로 바꾸어 계수 $m, n$을 곱하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$135 = 9 \\times 15$, $0.6 = \\frac{15}{25}$로 변형한다.",
    "decisiveStep": "$m = 3, n = \\frac{1}{5}$에서 $mn = \\frac{3}{5}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPRESS_TWO_SURDS_PROD",
      "templateKey": null,
      "why": "제곱근 문자 표현 계수 곱"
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
            "term": "두제곱근"
          }
        ],
        "goal": [
          {
            "term": "계수곱"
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
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_LETTER_REPRESENTATION",
    "rpmPrimaryRecordId": "M3-RPM-007",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "두 종류 무리수의 덧셈·뺄셈 정리 및 계수 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근덧셈뺄셈",
      "동류항"
    ],
    "content": "$8\\sqrt{2} + \\sqrt{108} - 2\\sqrt{3} - \\sqrt{50} = a\\sqrt{2} + b\\sqrt{3}$일 때, 유리수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{108} = 6\\sqrt{3}$, $\\sqrt{50} = 5\\sqrt{2}$이므로\n$8\\sqrt{2} + 6\\sqrt{3} - 2\\sqrt{3} - 5\\sqrt{2} = 3\\sqrt{2} + 4\\sqrt{3}$이다.\n따라서 $a = 3$, $b = 4$이므로 $a + b = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{2}$ 항과 $\\sqrt{3}$ 항으로 정리해 각각의 계수 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근호 안 제곱수를 꺼낸 뒤 $\\sqrt{2}, \\sqrt{3}$끼리 모은다.",
    "decisiveStep": "$a = 3, b = 4$에서 $a + b = 7$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TWO_SURD_COEFF_SUM",
      "templateKey": null,
      "why": "두 무리수 동류항 계수 합"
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
            "term": "무리수식"
          }
        ],
        "goal": [
          {
            "term": "계수합"
          }
        ],
        "method": [
          {
            "term": "동류항정리"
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
    "rpmPrimaryRecordId": "M3-RPM-009",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "실수의 대소 관계 옳은 부등식 개수 세기",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt; 중에서 대소 관계가 옳은 것은 모두 몇 개인가? [4점]<div class='box'>ㄱ. $4\\sqrt{3} < 7$ &nbsp;&nbsp; ㄴ. $-3\\sqrt{2} < -\\sqrt{17}$ &nbsp;&nbsp; ㄷ. $0.7 < \\sqrt{0.7}$<br>ㄹ. $\\sqrt{18} < 3\\sqrt{2}$ &nbsp;&nbsp; ㅁ. $\\frac{1}{\\sqrt{5}} < \\frac{1}{2}$</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "④",
    "solution": "ㄱ. $4\\sqrt{3} = \\sqrt{48} < \\sqrt{49} = 7$ (옳음)\nㄴ. $-3\\sqrt{2} = -\\sqrt{18} < -\\sqrt{17}$ (옳음)\nㄷ. $0.7 = \\sqrt{0.49} < \\sqrt{0.7}$ (옳음)\nㄹ. $\\sqrt{18} = 3\\sqrt{2}$이므로 등호가 성립한다. (거짓)\nㅁ. $\\sqrt{5} > 2$이므로 역수를 취하면 $\\frac{1}{\\sqrt{5}} < \\frac{1}{2}$이다. (옳음)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ, ㅁ의 $4$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수, 소수, 분수 역수를 포함한 $5$개 부등식의 참·거짓을 판별해 개수를 세는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근호 안으로 수를 넣어 크기를 비교한다.",
    "decisiveStep": "ㄱ, ㄴ, ㄷ, ㅁ의 $4$개가 옳음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INEQ_TRUE_COUNT",
      "templateKey": null,
      "why": "부등식 참 개수 판별"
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
            "term": "부등식보기"
          }
        ],
        "goal": [
          {
            "term": "옳은개수"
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
    "templateKey": "TPL_M3_REAL_NUMBER_INTERVAL_ESTIMATION",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON"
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
    "conceptClusterKey": "주어진 두 제곱근 근삿값을 이용한 소수점 이동 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "소수점이동"
    ],
    "content": "$\\sqrt{5} \\approx 2.236$, $\\sqrt{50} \\approx 7.071$이다. 이 근삿값을 이용하여 올바르게 어림한 것은? [4점]",
    "choices": [
      "$\\sqrt{500} \\approx 22.36$",
      "$\\sqrt{0.5} \\approx 0.2236$",
      "$\\sqrt{5000} \\approx 707.1$",
      "$\\sqrt{0.05} \\approx 0.7071$",
      "$\\sqrt{0.005} \\approx 0.02236$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{500}=10\\sqrt5$이므로 $\\sqrt{500}\\approx10\\cdot2.236=22.36$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5$와 $50$ 중 올바른 기준 수를 선택해 $10^k$배 이동하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근호 안을 $5 \\times 10^{2k}$ 또는 $50 \\times 10^{2k}$ 꼴로 바꾼다.",
    "decisiveStep": "$\\sqrt{500} = 10\\sqrt{5} = 22.36$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SHIFT_SELECT",
      "templateKey": null,
      "why": "제곱근 소수점 이동 판별"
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
            "term": "제곱근근삿값"
          }
        ],
        "goal": [
          {
            "term": "바른계산"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "합과 곱이 모두 유리수가 될 조건에서 미정계수 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리수될조건",
      "무리수상등"
    ],
    "content": "두 수 $4 + a\\sqrt{5}$와 $b - 6\\sqrt{5}$의 합과 곱이 모두 유리수가 되도록 하는 유리수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$2$",
      "$6$",
      "$10$",
      "$24$"
    ],
    "answer": "④",
    "solution": "두 수의 합은 $(4 + b) + (a - 6)\\sqrt{5}$이므로 유리수가 되려면 $a - 6 = 0 \\implies a = 6$이다.\n두 수의 곱은 $(4 + 6\\sqrt{5})(b - 6\\sqrt{5}) = (4b - 180) + (6b - 24)\\sqrt{5}$이므로 유리수가 되려면 $6b - 24 = 0 \\implies b = 4$이다.\n따라서 $a + b = 6 + 4 = 10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 유리수일 조건으로 $a$를 먼저 정하고 곱이 유리수일 조건으로 $b$를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "합과 곱을 전개해 $\\sqrt{5}$의 계수가 $0$이 되도록 연립한다.",
    "decisiveStep": "$a = 6, b = 4$에서 $a + b = 10$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_SUM_PROD_COND",
      "templateKey": null,
      "why": "합과 곱이 유리수 조건"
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
            "term": "유리수조건"
          }
        ],
        "goal": [
          {
            "term": "계수합"
          }
        ],
        "method": [
          {
            "term": "무리수계수0"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_RADICAL_RATIONAL_CONDITION",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION"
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
    "conceptClusterKey": "정수 부분과 소수 부분 기호 정의 식 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정수부분",
      "소수부분"
    ],
    "content": "$[\\sqrt{39}] - \\langle \\sqrt{18} \\rangle \\times \\sqrt{2}$의 값은? (단, $[x]$는 $x$의 정수 부분, $\\langle x \\rangle$는 $x$의 소수 부분이다.) [4점]",
    "choices": [
      "$2\\sqrt{2}$",
      "$6 - 4\\sqrt{2}$",
      "$4\\sqrt{2}$",
      "$12 - 4\\sqrt{2}$",
      "$6 + 4\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "$6 < \\sqrt{39} < 7$이므로 $[\\sqrt{39}] = 6$이다.\n또 $4 < \\sqrt{18} < 5$이므로 $\\langle \\sqrt{18} \\rangle = \\sqrt{18} - 4 = 3\\sqrt{2} - 4$이다.\n따라서 $[\\sqrt{39}] - \\langle \\sqrt{18} \\rangle \\times \\sqrt{2} = 6 - (3\\sqrt{2} - 4)\\sqrt{2} = 6 - (6 - 4\\sqrt{2}) = 4\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 부분과 소수 부분의 기호를 해석해 무리수 곱셈·뺄셈을 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$[\\sqrt{39}]=6$과 $\\langle\\sqrt{18}\\rangle=3\\sqrt{2}-4$를 대입해 전개한다.",
    "decisiveStep": "$6 - (6 - 4\\sqrt{2}) = 4\\sqrt{2}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_FRAC_SYMBOL_CALC",
      "templateKey": null,
      "why": "정수·소수 기호 식 계산"
    },
    "crossConceptKeys": [
      "CC_INT_PART_FRAC_PART"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "기호정의"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "정수소수부분"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_INTEGER_DECIMAL_PART_EVALUATION",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON"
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
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "무리수 길이 비가 주어진 직사각형 카드의 넓이 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "길이비",
      "직사각형넓이"
    ],
    "content": "어떤 직사각형 모양 카드의 가로와 세로의 길이의 비가 $\\sqrt{6} : 1$이다. 가로의 길이가 $\\sqrt{150}\\,\\mathrm{cm}$일 때, 이 카드의 넓이는? [4점]",
    "choices": [
      "$30\\sqrt{6}\\,\\mathrm{cm}^2$",
      "$25\\sqrt{6}\\,\\mathrm{cm}^2$",
      "$25\\,\\mathrm{cm}^2$",
      "$5\\sqrt{6}\\,\\mathrm{cm}^2$",
      "$5\\,\\mathrm{cm}^2$"
    ],
    "answer": "②",
    "solution": "세로의 길이를 $x\\,\\mathrm{cm}$라 하면 $\\sqrt{150} : x = \\sqrt{6} : 1$이므로\n$x = \\frac{\\sqrt{150}}{\\sqrt{6}} = \\sqrt{25} = 5\\,\\mathrm{cm}$이다.\n따라서 이 카드의 넓이는 $\\sqrt{150} \\times 5 = 5\\sqrt{6} \\times 5 = 25\\sqrt{6}\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수 비례식으로 세로 길이를 구한 뒤 카드의 넓이까지 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "세로 $x = \\frac{\\sqrt{150}}{\\sqrt{6}} = 5$를 구한 뒤 가로와 곱한다.",
    "decisiveStep": "$5\\sqrt{6} \\times 5 = 25\\sqrt{6}\\,\\mathrm{cm}^2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SURD_RATIO_RECT_AREA",
      "templateKey": null,
      "why": "무리수 비 직사각형 넓이"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION"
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
            "term": "길이비"
          }
        ],
        "goal": [
          {
            "term": "넓이"
          }
        ],
        "method": [
          {
            "term": "비례식"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "부호가 반대인 공통인수 묶어 인수분해하기",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "부호변형"
    ],
    "content": "$2ax(m - n) + 3a(n - m)$을 바르게 인수분해한 것은? [4점]",
    "choices": [
      "$a(2x + 3)(m - n)$",
      "$a(2x - 3)(n - m)$",
      "$2a(x - 3)(m - n)$",
      "$(2ax + 3a)(m - n)$",
      "$a(2x - 3)(m - n)$"
    ],
    "answer": "⑤",
    "solution": "$n - m = -(m - n)$이므로\n$2ax(m - n) + 3a(n - m) = 2ax(m - n) - 3a(m - n) = a(2x - 3)(m - n)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n-m = -(m-n)$ 변형과 공통인수 $a$까지 빠짐없이 묶어내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$n-m$을 $-(m-n)$으로 고쳐 공통인수 $a(m-n)$으로 묶는다.",
    "decisiveStep": "$a(2x - 3)(m - n)$으로 완전 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_OPP_SIGN_COMMON_FACTOR",
      "templateKey": null,
      "why": "반대 부호 공통인수 묶기"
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
    "templateKey": "TPL_M3_COMMON_FACTOR_IDENTIFICATION",
    "rpmPrimaryRecordId": "M3-RPM-021",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "conceptClusterKey": "사차식 합차공식 연속 완전 인수분해",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "사차식인수분해"
    ],
    "content": "$x^4 - 16y^4$을 완전히 인수분해하면? [4점]",
    "choices": [
      "$(x^2 + 4y^2)(x^2 - 4y^2)$",
      "$(x^2 + 4y^2)(x - 2y)^2$",
      "$(x^2 + 4y^2)(x + 2y)(x - 2y)$",
      "$(x^2 - 4y^2)(x + 2y)(x - 2y)$",
      "$(x + 2y)^2(x - 2y)^2$"
    ],
    "answer": "③",
    "solution": "$x^4 - 16y^4 = (x^2)^2 - (4y^2)^2 = (x^2 + 4y^2)(x^2 - 4y^2) = (x^2 + 4y^2)(x + 2y)(x - 2y)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2 - 4y^2$을 한 번 더 합차공식으로 끝까지 인수분해하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "합차공식을 두 번 연속 적용한다.",
    "decisiveStep": "$(x^2 + 4y^2)(x + 2y)(x - 2y)$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUARTIC_DIFF_SQ_FULL",
      "templateKey": null,
      "why": "사차식 완전 인수분해"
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
            "term": "사차식"
          }
        ],
        "goal": [
          {
            "term": "완전인수분해"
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
    "templateKey": "TPL_M3_DIFFERENCE_OF_SQUARES_CHAIN",
    "rpmPrimaryRecordId": "M3-RPM-024",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 되도록 하는 모든 상수 a의 합",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$9x^2 + (a - 1)x + 16$이 완전제곱식이 되도록 하는 모든 상수 $a$의 값의 합은? [4점]",
    "choices": [
      "$-23$",
      "$-2$",
      "$0$",
      "$2$",
      "$25$"
    ],
    "answer": "④",
    "solution": "$9x^2 = (3x)^2$, $16 = 4^2$이므로 완전제곱식은 $(3x + 4)^2$ 또는 $(3x - 4)^2$이다.\n$(3x \\pm 4)^2 = 9x^2 \\pm 24x + 16$이므로 $a - 1 = 24$ 또는 $a - 1 = -24$이다.\n따라서 $a = 25$ 또는 $a = -23$이므로 모든 상수 $a$의 값의 합은 $25 + (-23) = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 $a-1$일 때 $\\pm 24$ 두 경우의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a - 1 = \\pm 24$로 두 경우를 모두 구해 더한다.",
    "decisiveStep": "$25 + (-23) = 2$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_K_SUM",
      "templateKey": null,
      "why": "완전제곱식 상수 합"
    },
    "crossConceptKeys": [
      "CC_LOGICAL_OR_CASE_SPLIT"
    ],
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
            "term": "상수합"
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
    "templateKey": "TPL_M3_PERFECT_SQUARE_CONDITION",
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
    "conceptClusterKey": "인수분해 공식 적용 오류 판별",
    "category": "인수분해",
    "tags": [
      "인수분해공식",
      "오류판별"
    ],
    "content": "다음 중 인수분해한 것이 옳지 않은 것은? [4점]",
    "choices": [
      "$4x^2 + 3x - 1 = (x - 1)(4x - 1)$",
      "$x^2 - 16 = (x + 4)(x - 4)$",
      "$x^2 - 6x + 9 = (x - 3)^2$",
      "$x^2 + 5x - 24 = (x + 8)(x - 3)$",
      "$16x^2 + 8xy + y^2 = (4x + y)^2$"
    ],
    "answer": "①",
    "solution": "$(x - 1)(4x - 1) = 4x^2 - 5x + 1 \\ne 4x^2 + 3x - 1$이므로 옳지 않다.\n($4x^2 + 3x - 1 = (x + 1)(4x - 1)$)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호가 잘못된 이차식 인수분해를 전개 검산으로 찾아내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 전개하여 좌변과 일치하지 않는 식을 찾는다.",
    "decisiveStep": "$(x - 1)(4x - 1) = 4x^2 - 5x + 1$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_FALSE",
      "templateKey": null,
      "why": "인수분해 오류 판별"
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
            "term": "오류식"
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
    "templateKey": "TPL_M3_FACTORIZATION_IDENTITY_CHECK",
    "rpmPrimaryRecordId": "M3-RPM-025",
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
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식과 합차공식을 이용한 수 계산 차 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "합차공식",
      "수의계산"
    ],
    "content": "$A = 45^2 + 10 \\times 45 + 25$, $B = 11.5^2 \\times 8 - 8.5^2 \\times 8$일 때, $A - B$의 값은? [4점]",
    "choices": [
      "$1980$",
      "$2020$",
      "$2040$",
      "$2120$",
      "$2500$"
    ],
    "answer": "②",
    "solution": "$A = 45^2 + 2 \\times 45 \\times 5 + 5^2 = (45 + 5)^2 = 50^2 = 2500$이고,\n$B = 8(11.5^2 - 8.5^2) = 8(11.5 + 8.5)(11.5 - 8.5) = 8 \\times 20 \\times 3 = 480$이다.\n따라서 $A - B = 2500 - 480 = 2020$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식과 합차공식을 각각 적용해 두 수의 차를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$A$는 $(45+5)^2$, $B$는 $8(11.5+8.5)(11.5-8.5)$로 정리한다.",
    "decisiveStep": "$2500 - 480 = 2020$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_CALC_DIFF_AB",
      "templateKey": null,
      "why": "인수분해 수 계산 차"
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
            "term": "두수식"
          }
        ],
        "goal": [
          {
            "term": "차"
          }
        ],
        "method": [
          {
            "term": "인수분해공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_NUMERIC",
    "rpmPrimaryRecordId": "M3-RPM-026",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3-1",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통부분 치환을 이용한 사차식 인수분해와 인수 판별",
    "category": "인수분해",
    "tags": [
      "치환인수분해",
      "인수판별"
    ],
    "content": "$(x^2 - 4x)^2 - 2x^2 + 8x - 15$의 인수가 아닌 것은? [4점]",
    "choices": [
      "$x - 5$",
      "$x + 3$",
      "$x + 1$",
      "$x - 1$",
      "$x - 3$"
    ],
    "answer": "②",
    "solution": "$-2x^2 + 8x = -2(x^2 - 4x)$이므로 $x^2 - 4x = t$로 치환하면\n$t^2 - 2t - 15 = (t - 5)(t + 3) = (x^2 - 4x - 5)(x^2 - 4x + 3) = (x - 5)(x + 1)(x - 1)(x - 3)$이다.\n따라서 인수가 아닌 것은 $x + 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분 $x^2-4x$를 치환해 인수분해한 뒤 각 이차 인수를 끝까지 분해해야 풀리는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$x^2 - 4x = t$로 치환하여 인수분해한 다음 다시 이차식을 인수분해한다.",
    "decisiveStep": "$(x - 5)(x + 1)(x - 1)(x - 3)$으로 완전 인수분해하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SUBST_FACTOR_NOT",
      "templateKey": null,
      "why": "치환 인수분해 인수 판별"
    },
    "crossConceptKeys": [
      "CC_SUBSTITUTION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "치환가능식"
          }
        ],
        "goal": [
          {
            "term": "인수아닌것"
          }
        ],
        "method": [
          {
            "term": "치환인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_FACTORIZATION_SUBSTITUTION",
    "rpmPrimaryRecordId": "M3-RPM-022",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3 수학",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "합차공식을 이용한 동심원 유사 도형 넓이 역산",
    "category": "다항식의 곱셈",
    "tags": [
      "합차공식",
      "원넓이"
    ],
    "content": "네 점 $A,C,D,B$가 이 순서로 한 직선 위에 놓여 있다. 세 원의 중심은 모두 선분 $AB$ 위에 있고, 점 $D$는 선분 $BC$의 중점이다. $\\overline{AD}$를 지름으로 하는 원의 둘레의 길이가 $16\\pi\\,\\mathrm{cm}$이고, 가장 큰 원(지름 $\\overline{AB}$)에서 가장 작은 원(지름 $\\overline{AC}$)을 제외한 나머지 부분의 넓이가 $80\\pi\\,\\mathrm{cm}^2$일 때, $\\overline{CD}$의 길이는? [4점]",
    "choices": [
      "$\\frac{5}{4}\\,\\mathrm{cm}$",
      "$3\\,\\mathrm{cm}$",
      "$4\\,\\mathrm{cm}$",
      "$5\\,\\mathrm{cm}$",
      "$8\\,\\mathrm{cm}$"
    ],
    "answer": "④",
    "solution": "$\\overline{AD}$를 지름으로 하는 원의 둘레가 $16\\pi\\,\\mathrm{cm}$이므로 $\\overline{AD} = 16\\,\\mathrm{cm}$이다.\n점 $D$가 $\\overline{BC}$의 중점이므로 $\\overline{CD} = \\overline{DB} = a$라 하면 $\\overline{AC} = 16 - a$, $\\overline{AB} = 16 + a$이다.\n색칠한 부분의 넓이는 $\\frac{\\pi}{4}\\{(16 + a)^2 - (16 - a)^2\\} = \\frac{\\pi}{4}(32 \\times 2a) = 16a\\pi$이다.\n$16a\\pi = 80\\pi$이므로 $a = 5\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 조건을 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "AD=16, AC=16-a, AB=16+a 표시 도식",
      "spec": "CD=DB=a 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중점 조건으로 지름을 $16\\pm a$로 두고 합차공식으로 넓이 방정식을 세우는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$\\overline{CD}=a$로 두어 두 원의 지름을 $16+a, 16-a$로 나타낸 뒤 합차공식을 쓴다.",
    "decisiveStep": "$16a\\pi = 80\\pi \\implies a = 5$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_CIRCLES_DIFF_SQ",
      "templateKey": null,
      "why": "세 원 도형 넓이 역산"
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
            "term": "세원"
          }
        ],
        "goal": [
          {
            "term": "선분길이"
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
    "rpmPrimaryRecordId": "M3-RPM-020",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "주어진 일차 인수를 갖는 이차식의 상수항 구하기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "미정계수"
    ],
    "content": "$x - 3$이 $2x^2 - 11x + a$의 인수일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-15$",
      "$-5$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$2x^2 - 11x + a = (x - 3)(2x + k) = 2x^2 + (k - 6)x - 3k$라 하면\n$k - 6 = -11 \\implies k = -5$이므로 $a = -3k = 15$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 일차식 $(x-3)$을 이용해 다른 일차 인수를 정하고 상수항 $a$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x - 3)(2x + k)$를 전개해 일차항 계수를 비교한다.",
    "decisiveStep": "$k = -5$에서 $a = 15$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_GIVEN_FACTOR_CONST_A",
      "templateKey": null,
      "why": "일차 인수 미정계수"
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
            "term": "일차인수"
          }
        ],
        "goal": [
          {
            "term": "상수항"
          }
        ],
        "method": [
          {
            "term": "전개비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_M3_COMMON_FACTOR_PARAMETER_DETERMINATION",
    "rpmPrimaryRecordId": "M3-RPM-028",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "이중 제곱근 값 구한 뒤 다른 무리수를 문자로 표현",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "문자표현"
    ],
    "content": "[서술형 1] $\\sqrt{25}$의 음의 제곱근을 $a$, $\\sqrt{(-25)^2}$의 양의 제곱근을 $b$라 할 때, 다음 물음에 답하시오. [6점]<br>(1) $a, b$의 값을 각각 구하시오. (3점)<br>(2) $\\sqrt{125}$를 $a, b$를 사용한 식으로 나타내시오. (3점)",
    "choices": [],
    "answer": "(1) $a = -\\sqrt{5}$, $b = 5$ (2) $-ab$",
    "solution": "(1) $\\sqrt{25} = 5$의 음의 제곱근은 $a = -\\sqrt{5}$이고,\n$\\sqrt{(-25)^2} = 25$의 양의 제곱근은 $b = 5$이다.\n(2) $\\sqrt{125} = 5\\sqrt{5} = b \\times (-a) = -ab$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{25}$와 $\\sqrt{(-25)^2}$의 제곱근을 혼동 없이 구한 뒤 $\\sqrt{125}$를 문자로 표현하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{25}=5$, $\\sqrt{(-25)^2}=25$로 먼저 고친 뒤 제곱근을 구한다.",
    "decisiveStep": "$a = -\\sqrt{5}, b = 5$에서 $\\sqrt{125} = -ab$임을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DOUBLE_SQRT_EXPR_AB",
      "templateKey": null,
      "why": "제곱근 구해 문자 표현"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "문자표현"
          }
        ],
        "method": [
          {
            "term": "근호정리"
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
    "rpmPrimaryRecordId": "M3-RPM-001",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY"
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_LINE",
    "conceptClusterKey": "수직선 위 정사각형 대각선 작도 좌표의 일차결합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "수직선",
      "무리수계산"
    ],
    "content": "[서술형 2] 수직선 위의 점 $P$는 $2$에서 왼쪽으로 $\\sqrt2$만큼, 점 $Q$는 $4$에서 오른쪽으로 $\\sqrt2$만큼 떨어져 있다. 두 점 $P,Q$에 대응하는 수를 각각 $p, q$라 할 때, $3p - q$의 값을 구하는 풀이 과정과 답을 서술하시오. [7점]",
    "choices": [],
    "answer": "$2 - 4\\sqrt{2}$",
    "solution": "한 변의 길이가 $1$인 정사각형의 대각선의 길이는 $\\sqrt{1^2 + 1^2} = \\sqrt{2}$이다.\n점 $P$는 기준점 $2$에서 왼쪽으로 $\\sqrt{2}$만큼 이동한 점이므로 $p = 2 - \\sqrt{2}$이고,\n점 $Q$는 기준점 $4$에서 오른쪽으로 $\\sqrt{2}$만큼 이동한 점이므로 $q = 4 + \\sqrt{2}$이다.\n따라서 $3p - q = 3(2 - \\sqrt{2}) - (4 + \\sqrt{2}) = 6 - 3\\sqrt{2} - 4 - \\sqrt{2} = 2 - 4\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "누락된 그림의 조건을 발문에 직접 명시했다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "p=2-√2, q=4+√2 표시 도식",
      "spec": "p, q 좌표 표기."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직선 위 두 무리수 좌표를 읽어 $3p - q$를 계산하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "기준점 $2, 4$와 이동 방향(좌/우)으로 $p, q$를 구해 대입한다.",
    "decisiveStep": "$3(2 - \\sqrt{2}) - (4 + \\sqrt{2}) = 2 - 4\\sqrt{2}$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_LINE_LIN_COMB",
      "templateKey": null,
      "why": "수직선 좌표 일차결합"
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
            "term": "수직선점"
          }
        ],
        "goal": [
          {
            "term": "일차결합"
          }
        ],
        "method": [
          {
            "term": "좌표읽기"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "대수 타일 직사각형의 넓이 인수분해와 둘레 구하기",
    "category": "인수분해",
    "tags": [
      "대수타일",
      "도형둘레"
    ],
    "content": "[서술형 3] 넓이가 $x^2$인 정사각형 $1$개, 넓이가 $x$인 직사각형 $8$개, 넓이가 $1$인 정사각형 $15$개를 빈틈없이 붙여 하나의 큰 직사각형을 만들 때, 다음 물음에 답하시오. [7점]<br>(1) 큰 직사각형의 넓이를 인수분해한 식으로 나타내시오. (3점)<br>(2) 이 직사각형의 가로와 세로가 각각 $x$에 자연수를 더한 식으로 주어질 때, 둘레의 길이를 $x$에 대한 식으로 구하시오. (4점)",
    "choices": [],
    "answer": "(1) $(x + 3)(x + 5)$ (2) $4x + 16$",
    "solution": "(1) 큰 직사각형의 넓이는 $x^2 + 8x + 15 = (x + 3)(x + 5)$이다.\n(2) 직사각형의 가로와 세로의 길이가 각각 $x + 3$, $x + 5$이므로\n둘레의 길이는 $2\\{(x + 3) + (x + 5)\\} = 2(2x + 8) = 4x + 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대수 타일 넓이의 합을 인수분해해 변의 길이를 찾고 둘레까지 구하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$x^2 + 8x + 15$를 인수분해하여 가로·세로 식을 구한다.",
    "decisiveStep": "$2\\{(x + 3) + (x + 5)\\} = 4x + 16$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_ALGEBRA_TILE_TWO_STEP",
      "templateKey": null,
      "why": "대수 타일 넓이·둘레"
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
            "term": "대수타일"
          }
        ],
        "goal": [
          {
            "term": "넓이와둘레"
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
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "rpmPrimaryRecordId": "M3-RPM-028",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION"
  }
];
