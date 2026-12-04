/* 2022학년도 향림중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "22_향림중_1학기_중간_중3_유사2";
window.examDisplayTitle = "22_향림중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "22_향림중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/22_향림중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 24,
  totalScore: 100,
  generatedAt: "2026-11-29"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "음의 제곱근 표현 판별 조합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "음의제곱근",
      "보기조합"
    ],
    "content": "다음 &lt;보기&gt;에서 값이 $-6$인 것만을 있는 대로 고른 것은? [3점]<div class='box'>ㄱ. $(-6)^2$의 음의 제곱근<br>ㄴ. $-\\sqrt{36}$<br>ㄷ. $\\sqrt{(-6)^2}$<br>ㄹ. $x^2 = 36$을 만족시키는 $x$의 값<br>ㅁ. $-\\sqrt{(-6)^2}$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ, ㅁ",
      "ㄱ, ㄴ, ㄹ, ㅁ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㅁ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $(-6)^2 = 36$의 음의 제곱근은 $-6$이다. (해당)\nㄴ. $-\\sqrt{36} = -6$이다. (해당)\nㄷ. $\\sqrt{(-6)^2} = |-6| = 6$이다. (제외)\nㄹ. $x^2 = 36$을 만족시키는 $x$의 값은 $\\pm 6$으로 $2$개이다. (제외)\nㅁ. $-\\sqrt{(-6)^2} = -|-6| = -6$이다. (해당)\n따라서 값이 $-6$인 것은 ㄱ, ㄴ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 표현에서 부호와 개수의 차이를 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 보기의 값을 구해 $-6$ 하나와 일치하는 것만 고른다.",
    "decisiveStep": "ㄹ이 $\\pm 6$ 두 값이고 ㄷ이 $+6$임을 가려내는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_VALUE_COMBO",
      "templateKey": null,
      "why": "음의 제곱근 표현 구분"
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
            "term": "값"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 성질 정오 개수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것은 모두 몇 개인가? [3점]<div class='box'>ㄱ. $(-\\sqrt{0.5})^2 = 0.5$<br>ㄴ. $\\sqrt{(-9)^2} = -9$<br>ㄷ. $-\\sqrt{11^2} = -11$<br>ㄹ. $\\left(-\\sqrt{\\frac{2}{7}}\\right)^2 = -\\frac{2}{7}$<br>ㅁ. $-\\sqrt{\\left(-\\frac{3}{4}\\right)^2} = -\\frac{3}{4}$</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "ㄱ. $(-\\sqrt{0.5})^2 = 0.5$ (옳음)\nㄴ. $\\sqrt{(-9)^2} = |-9| = 9 \\neq -9$ (거짓)\nㄷ. $-\\sqrt{11^2} = -|11| = -11$ (옳음)\nㄹ. $\\left(-\\sqrt{\\frac{2}{7}}\\right)^2 = \\frac{2}{7} \\neq -\\frac{2}{7}$ (거짓)\nㅁ. $-\\sqrt{\\left(-\\frac{3}{4}\\right)^2} = -\\left|-\\frac{3}{4}\\right| = -\\frac{3}{4}$ (옳음)\n따라서 옳은 것은 ㄱ, ㄷ, ㅁ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안팎의 제곱과 음수 부호 규칙을 5개 식에 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\sqrt{a^2}=|a|$와 $(-\\sqrt{a})^2=a$를 각 보기에 적용한다.",
    "decisiveStep": "ㄱ, ㄷ, ㅁ의 $3$개가 옳음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SIGN_COUNT",
      "templateKey": null,
      "why": "제곱근 부호 성질 개수"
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
            "term": "개수"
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
    "hold": ""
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수 벤다이어그램에서 무리수 분류",
    "category": "제곱근과 실수",
    "tags": [
      "유리수",
      "무리수",
      "벤다이어그램"
    ],
    "content": "다음 &lt;보기&gt;의 수 중 아래 그림에서 어두운 부분에 속하는 수는 모두 몇 개인가? (단, 전체 직사각형은 실수 전체의 집합, 안쪽 타원은 유리수의 집합이다.) [3점]<div class='box'>$\\sqrt{1.44},\\quad 3 - \\sqrt{8},\\quad \\frac{\\pi}{2},\\quad 0.\\dot{2}\\dot{7},\\quad -\\sqrt{\\frac{16}{25}},\\quad \\sqrt{20},\\quad -\\sqrt{0.009}$</div>",
    "choices": [
      "$2$개",
      "$3$개",
      "$5$개",
      "$6$개",
      "$4$개"
    ],
    "answer": "⑤",
    "solution": "실수에서 유리수를 제외한 어두운 부분은 무리수의 영역이다.\n$\\sqrt{1.44} = 1.2$ (유리수)\n$3 - \\sqrt{8} = 3 - 2\\sqrt{2}$ (무리수)\n$\\frac{\\pi}{2}$ (무리수)\n$0.\\dot{2}\\dot{7} = \\frac{27}{99} = \\frac{3}{11}$ (유리수)\n$-\\sqrt{\\frac{16}{25}} = -\\frac{4}{5}$ (유리수)\n$\\sqrt{20} = 2\\sqrt{5}$ (무리수)\n$-\\sqrt{0.009} = -\\sqrt{\\frac{9}{1000}} = -\\frac{3}{10\\sqrt{10}}$ (무리수)\n따라서 무리수는 $3 - \\sqrt{8}$, $\\frac{\\pi}{2}$, $\\sqrt{20}$, $-\\sqrt{0.009}$의 $4$개이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "전체 실수 직사각형 내부에 유리수 타원을 배치해 바깥쪽 무리수 영역을 구분하는 벤다이어그램 작도",
      "spec": "외부 직사각형(실수)과 내부 타원(유리수) 테두리, 무리수 영역 빗금 또는 점선 표기."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "어두운 영역=무리수 라벨이 표시된 벤다이어그램",
      "spec": "무리수 영역 표시."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환소수와 소수점 아래 자릿수가 홀수 개인 제곱근 $-\\sqrt{0.009}$를 정확히 무리수로 가리는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 수를 기약분수 또는 근호 없는 소수로 고칠 수 있는지 판별한다.",
    "decisiveStep": "$-\\sqrt{0.009} = -\\frac{3}{10\\sqrt{10}}$이 무리수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_CLASSIFY",
      "templateKey": null,
      "why": "유리수·무리수 분류"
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
            "term": "유리수판별"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "이중 제곱근과 부호 조건을 결합한 식의 값",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "이중제곱근"
    ],
    "content": "$\\sqrt{625}$의 양의 제곱근을 $a$, $(-7)^2$의 음의 제곱근을 $b$, $\\frac{4}{25}$의 양의 제곱근을 $c$라 할 때, $a + b + 5c$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$0$",
      "$4$",
      "$14$",
      "$20$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{625} = 25$이므로 $25$의 양의 제곱근은 $a = 5$이다.\n$(-7)^2 = 49$이므로 $49$의 음의 제곱근은 $b = -7$이다.\n$\\frac{4}{25}$의 양의 제곱근은 $c = \\frac{2}{5}$이다.\n따라서 $a + b + 5c = 5 + (-7) + 5 \\times \\frac{2}{5} = 5 - 7 + 2 = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{625}=25$의 제곱근과 $(-7)^2=49$의 음의 제곱근을 혼동 없이 구해 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 조건을 먼저 단순한 수로 정리한 뒤 양·음의 제곱근을 구해 대입한다.",
    "decisiveStep": "$a=5, b=-7, c=\\frac{2}{5}$를 구해 $5-7+2=0$을 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DOUBLE_SQRT_EVAL",
      "templateKey": null,
      "why": "이중 제곱근과 식의 값"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT"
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
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "식의값"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 차의 제곱근 부호 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "무리수대소"
    ],
    "content": "$\\sqrt{(2\\sqrt{2} - 3)^2} + \\sqrt{(3 - \\sqrt{10})^2} - \\sqrt{(2 - \\sqrt{2})^2}$을 간단히 한 것은? [4점]",
    "choices": [
      "$\\sqrt{10} - 3\\sqrt{2} + 2$",
      "$-\\sqrt{10} - \\sqrt{2} + 4$",
      "$\\sqrt{10} + \\sqrt{2} - 2$",
      "$\\sqrt{10} - \\sqrt{2} - 2$",
      "$\\sqrt{10} - \\sqrt{2} + 2$"
    ],
    "answer": "④",
    "solution": "$2\\sqrt{2} = \\sqrt{8} < \\sqrt{9} = 3$이므로 $2\\sqrt{2} - 3 < 0$이다.\n$3 = \\sqrt{9} < \\sqrt{10}$이므로 $3 - \\sqrt{10} < 0$이다.\n$2 = \\sqrt{4} > \\sqrt{2}$이므로 $2 - \\sqrt{2} > 0$이다.\n따라서 $\\sqrt{(2\\sqrt{2} - 3)^2} + \\sqrt{(3 - \\sqrt{10})^2} - \\sqrt{(2 - \\sqrt{2})^2}$\n$= (3 - 2\\sqrt{2}) + (\\sqrt{10} - 3) - (2 - \\sqrt{2}) = \\sqrt{10} - \\sqrt{2} - 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 무리수 차의 부호를 각각 판정해 절댓값을 풀고 동류항을 정리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "정수를 근호 안에 넣어 부호를 판정한 뒤 $\\sqrt{A^2}=|A|$를 적용한다.",
    "decisiveStep": "$(3-2\\sqrt{2}) + (\\sqrt{10}-3) - (2-\\sqrt{2})$를 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_DIFF_ABS",
      "templateKey": null,
      "why": "무리수 절댓값 정리"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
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
    "hold": ""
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 부등식을 만족하는 자연수의 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근부등식",
      "자연수합"
    ],
    "content": "부등식 $3 < \\sqrt{2x - 1} \\le 4$를 만족시키는 모든 자연수 $x$의 값의 합은? [4점]",
    "choices": [
      "$13$",
      "$21$",
      "$18$",
      "$26$",
      "$30$"
    ],
    "answer": "②",
    "solution": "부등식의 각 변이 양수이므로 제곱하면\n$9 < 2x - 1 \\le 16$\n각 변에 $1$을 더하면 $10 < 2x \\le 17$이고, $2$로 나누면 $5 < x \\le \\frac{17}{2} = 8.5$이다.\n따라서 이를 만족시키는 자연수 $x$는 $6, 7, 8$이므로 합은 $6 + 7 + 8 = 21$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식의 각 변을 제곱한 뒤 일차부등식을 풀어 자연수 해를 합산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 변을 제곱해 근호를 없애고 $x$의 범위를 구한다.",
    "decisiveStep": "$5 < x \\le 8.5$에서 자연수 $6, 7, 8$을 찾아 더하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_INEQ_SUM",
      "templateKey": null,
      "why": "제곱근 부등식 해의 합"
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
            "term": "자연수합"
          }
        ],
        "method": [
          {
            "term": "제곱근부등식"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 모눈 직각삼각형을 이용한 두 점 사이의 거리",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "무리수위치",
      "피타고라스"
    ],
    "content": "아래 그림에서 모눈 한 칸은 한 변의 길이가 $1$인 정사각형이다. 수직선 위의 점 $A(-1)$을 기준으로, 한 직각삼각형의 빗변의 길이가 $\\overline{AD} = \\sqrt{5}$이고 다른 직각삼각형의 빗변의 길이가 $\\overline{AB} = \\sqrt{10}$일 때, $\\overline{AD} = \\overline{AP}$, $\\overline{AB} = \\overline{AQ}$가 되도록 수직선 위에 두 점 $P, Q$를 정하였다. 이때 두 점 $P, Q$ 사이의 거리 $\\overline{PQ}$는? (단, $P$는 $A$의 왼쪽, $Q$는 $A$의 오른쪽에 있다.) [4점]",
    "choices": [
      "$\\sqrt{10} - \\sqrt{5}$",
      "$2 + \\sqrt{10} + \\sqrt{5}$",
      "$-2 + \\sqrt{10} - \\sqrt{5}$",
      "$\\sqrt{15}$",
      "$\\sqrt{10} + \\sqrt{5}$"
    ],
    "answer": "⑤",
    "solution": "점 $A$의 좌표가 $-1$이고 $P$는 $A$의 왼쪽에, $Q$는 $A$의 오른쪽에 있으므로\n점 $P$에 대응하는 수는 $-1 - \\sqrt{5}$, 점 $Q$에 대응하는 수는 $-1 + \\sqrt{10}$이다.\n따라서 두 점 $P, Q$ 사이의 거리는\n$\\overline{PQ} = (-1 + \\sqrt{10}) - (-1 - \\sqrt{5}) = \\sqrt{10} + \\sqrt{5}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "모눈 위에 점 A(-1)에서 왼쪽으로 가로2·세로1 직각삼각형 빗변 AD=√5, 오른쪽으로 가로3·세로1 직각삼각형 빗변 AB=√10과 수직선 호 P, Q 작도",
      "spec": "1×1 모눈격자, 수직선 위 A(-1), P(-1-√5), Q(-1+√10), 점선 원호 표시. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "P, Q 좌표와 거리 PQ=√10+√5 도식",
      "spec": "수직선 위 P, A, Q 구간 길이 표기."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직선 위 기준점 $-1$로부터 좌우로 무리수 길이만큼 이동한 두 점 사이의 거리를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$P$와 $Q$의 좌표를 각각 구한 뒤 큰 수에서 작은 수를 뺀다.",
    "decisiveStep": "$(-1+\\sqrt{10}) - (-1-\\sqrt{5}) = \\sqrt{10}+\\sqrt{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NUM_LINE_DIST",
      "templateKey": null,
      "why": "수직선 무리수 점 거리"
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
            "term": "모눈"
          },
          {
            "term": "수직선"
          }
        ],
        "goal": [
          {
            "term": "거리"
          }
        ],
        "method": [
          {
            "term": "피타고라스"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 곱셈과 나눗셈 정오 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근곱셈나눗셈",
      "정오판별"
    ],
    "content": "다음 계산 중 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{24} \\div \\sqrt{6} = 4$",
      "$\\sqrt{\\frac{7}{18}} \\times \\sqrt{\\frac{9}{14}} = \\frac{1}{2}$",
      "$\\sqrt{15} \\div \\sqrt{\\frac{3}{5}} = 3$",
      "$(-2\\sqrt{3}) \\times (-3\\sqrt{6}) = 6\\sqrt{2}$",
      "$\\frac{\\sqrt{48}}{\\sqrt{3}} - \\sqrt{16} = 4$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{24} \\div \\sqrt{6} = \\sqrt{4} = 2$이므로 옳지 않다.\n$\\sqrt{\\frac{7}{18}} \\times \\sqrt{\\frac{9}{14}} = \\sqrt{\\frac{7}{18} \\times \\frac{9}{14}} = \\sqrt{\\frac{1}{4}} = \\frac{1}{2}$이므로 옳다.\n$\\sqrt{15} \\div \\sqrt{\\frac{3}{5}} = \\sqrt{15 \\times \\frac{5}{3}} = \\sqrt{25} = 5$이므로 옳지 않다.\n$(-2\\sqrt{3}) \\times (-3\\sqrt{6}) = 6\\sqrt{18} = 18\\sqrt{2}$이므로 옳지 않다.\n$\\frac{\\sqrt{48}}{\\sqrt{3}} - \\sqrt{16} = \\sqrt{16} - 4 = 4 - 4 = 0$이므로 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 제곱근의 약분, 역수 나눗셈, 계수 곱셈을 정확히 구분하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "근호 안의 수끼리 곱하거나 나누어 약분한 뒤 제곱인수를 밖으로 꺼낸다.",
    "decisiveStep": "$\\sqrt{\\frac{7}{18} \\times \\frac{9}{14}} = \\sqrt{\\frac{1}{4}} = \\frac{1}{2}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MUL_DIV",
      "templateKey": null,
      "why": "제곱근 곱셈·나눗셈 정오"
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
            "term": "곱셈나눗셈"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근 곱셈·나눗셈 혼합식에서 미지수 역산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근혼합연산",
      "역산"
    ],
    "content": "$\\frac{4\\sqrt{6}}{3} \\div \\frac{2\\sqrt{2}}{\\sqrt{5}} \\times \\sqrt{k} = 10$을 만족시키는 양수 $k$의 값은? [4점]",
    "choices": [
      "$15$",
      "$5$",
      "$10$",
      "$25$",
      "$45$"
    ],
    "answer": "①",
    "solution": "나눗셈을 역수의 곱셈으로 고쳐 정리하면\n$\\frac{4\\sqrt{6}}{3} \\times \\frac{\\sqrt{5}}{2\\sqrt{2}} \\times \\sqrt{k} = \\frac{2\\sqrt{3}\\cdot\\sqrt{5}}{3}\\sqrt{k} = \\frac{2\\sqrt{15k}}{3}$이다.\n$\\frac{2\\sqrt{15k}}{3} = 10$에서 $\\sqrt{15k} = 15$이므로\n$15k = 225 \\implies k = 15$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 혼합 계산을 정리한 뒤 등식에서 미지수 $k$를 역산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "앞의 나눗셈과 곱셈을 먼저 약분해 간단히 한 후 양변을 제곱한다.",
    "decisiveStep": "$\\sqrt{15k}=15$에서 $k=15$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_MIX_SOLVE",
      "templateKey": null,
      "why": "혼합연산 미지수 역산"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION"
    ],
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
            "term": "등식"
          }
        ],
        "goal": [
          {
            "term": "양수"
          }
        ],
        "method": [
          {
            "term": "역수곱셈"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분배법칙과 분모의 유리화를 통한 유리수 계수 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분배법칙",
      "분모의유리화"
    ],
    "content": "$\\sqrt{5}\\left(\\frac{2}{\\sqrt{5}} - \\frac{3}{\\sqrt{2}}\\right) + \\sqrt{2}\\left(\\frac{5}{\\sqrt{2}} + \\frac{5\\sqrt{5}}{2}\\right) = a + b\\sqrt{10}$일 때, 두 유리수 $a, b$에 대하여 $a + 2b$의 값은? [4점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$11$",
      "$15$"
    ],
    "answer": "③",
    "solution": "괄호를 전개하여 각 항을 정리하면\n$\\sqrt{5} \\cdot \\frac{2}{\\sqrt{5}} - \\frac{3\\sqrt{5}}{\\sqrt{2}} + \\sqrt{2} \\cdot \\frac{5}{\\sqrt{2}} + \\frac{5\\sqrt{10}}{2}$\n$= 2 - \\frac{3\\sqrt{10}}{2} + 5 + \\frac{5\\sqrt{10}}{2} = 7 + \\sqrt{10}$이다.\n$a, b$가 유리수이므로 $a = 7$, $b = 1$이고, $a + 2b = 7 + 2 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙 전개와 분모의 유리화를 거쳐 유리수 부분과 무리수 부분을 분리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 괄호를 전개한 뒤 분모를 유리화하여 유리수와 $\\sqrt{10}$의 계수를 모은다.",
    "decisiveStep": "$7 + \\sqrt{10}$에서 $a=7, b=1$을 구해 $a+2b=9$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_DIST_COEFF",
      "templateKey": null,
      "why": "분배법칙·유리화 계수"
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
            "term": "계수합"
          }
        ],
        "method": [
          {
            "term": "분배법칙"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "실수의 대소 관계 조합 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "보기조합"
    ],
    "content": "다음 &lt;보기&gt;의 대소 관계 중 옳은 것만을 있는 대로 고른 것은? [4점]<div class='box'>ㄱ. $\\sqrt{17} > 4$<br>ㄴ. $\\frac{2}{3} > \\sqrt{\\frac{2}{5}}$<br>ㄷ. $3 - \\sqrt{7} < \\frac{1}{2}$<br>ㄹ. $\\sqrt{11} - 1 < 2$</div>",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. $4 = \\sqrt{16} < \\sqrt{17}$이므로 $\\sqrt{17} > 4$이다. (옳음)\nㄴ. $\\frac{2}{3} = \\sqrt{\\frac{4}{9}} = \\sqrt{\\frac{20}{45}}$, $\\sqrt{\\frac{2}{5}} = \\sqrt{\\frac{18}{45}}$이므로 $\\frac{2}{3} > \\sqrt{\\frac{2}{5}}$이다. (옳음)\nㄷ. $\\sqrt{7} > \\sqrt{6.25} = \\frac{5}{2}$이므로 $-\\sqrt{7} < -\\frac{5}{2}$, 즉 $3 - \\sqrt{7} < \\frac{1}{2}$이다. (옳음)\nㄹ. $\\sqrt{11} > \\sqrt{9} = 3$이므로 $\\sqrt{11} - 1 > 2$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수와 소수의 제곱을 이용해 무리수의 대소를 정밀 비교하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "유리수를 근호 안으로 넣어 비교하거나 양변에 같은 수를 더해 판별한다.",
    "decisiveStep": "ㄷ에서 $\\sqrt{7} > 2.5$를 이용해 $3-\\sqrt{7} < 0.5$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_CMP_COMBO",
      "templateKey": null,
      "why": "실수 대소 조합 판별"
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
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "대소비교"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수의 정수 부분과 소수 부분 계산",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "소수부분"
    ],
    "content": "$6 - \\sqrt{11}$의 정수 부분을 $a$, 소수 부분을 $b$라 할 때, $a + 2b$의 값은? (단, $0 \\le b < 1$) [4점]",
    "choices": [
      "$8 - 2\\sqrt{11}$",
      "$10 - 2\\sqrt{11}$",
      "$12 - 2\\sqrt{11}$",
      "$2\\sqrt{11} - 6$",
      "$6 - 2\\sqrt{11}$"
    ],
    "answer": "②",
    "solution": "$3 < \\sqrt{11} < 4$이므로 $-4 < -\\sqrt{11} < -3$이고,\n각 변에 $6$을 더하면 $2 < 6 - \\sqrt{11} < 3$이다.\n따라서 정수 부분은 $a = 2$이고, 소수 부분은 $b = (6 - \\sqrt{11}) - 2 = 4 - \\sqrt{11}$이다.\n그러므로 $a + 2b = 2 + 2(4 - \\sqrt{11}) = 10 - 2\\sqrt{11}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 무리수가 포함된 식의 부등식 범위를 구해 정수·소수 부분을 분리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$3 < \\sqrt{11} < 4$에서 $6-\\sqrt{11}$의 범위를 먼저 구한다.",
    "decisiveStep": "$a=2$, $b=4-\\sqrt{11}$을 구해 $a+2b=10-2\\sqrt{11}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 분류와 대소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_INT_FRAC_PART",
      "templateKey": null,
      "why": "정수·소수 부분 식 계산"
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
            "term": "식의값"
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
    "hold": ""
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "두 일차식의 곱 항등식에서 미정계수 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의전개",
      "미정계수"
    ],
    "content": "$(3x + ay)(2x - 5y) = 6x^2 + bxy - 10y^2$이 $x, y$에 대한 항등식일 때, 두 상수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$-9$",
      "$9$",
      "$-13$",
      "$13$",
      "$17$"
    ],
    "answer": "④",
    "solution": "좌변을 전개하면 $(3x + ay)(2x - 5y) = 6x^2 + (2a - 15)xy - 5ay^2$이다.\n$-5a = -10$에서 $a = 2$이고,\n$b = 2a - 15 = 4 - 15 = -11$이다.\n따라서 $a - b = 2 - (-11) = 13$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개식의 $y^2$ 계수와 $xy$ 계수를 비교해 $a, b$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "좌변을 전개해 $y^2$의 계수로부터 $a$를 먼저 구한 뒤 $b$를 구한다.",
    "decisiveStep": "$a=2, b=-11$에서 $a-b=13$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_COEFF_XY",
      "templateKey": null,
      "why": "이변수 전개 미정계수"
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
            "term": "항등식"
          }
        ],
        "goal": [
          {
            "term": "상수차"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "음수 조건이 주어진 완전제곱식 계수 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "음수조건"
    ],
    "content": "$(ax + 5)^2 = 16x^2 + bx + c$일 때, $a < 0$인 세 상수 $a, b, c$에 대하여 $a + b + c$의 값은? [4점]",
    "choices": [
      "$-19$",
      "$19$",
      "$61$",
      "$-11$",
      "$69$"
    ],
    "answer": "①",
    "solution": "$(ax + 5)^2 = a^2x^2 + 10ax + 25 = 16x^2 + bx + c$이다.\n$a^2 = 16$이고 $a < 0$이므로 $a = -4$이다.\n따라서 $b = 10a = -40$, $c = 25$이므로\n$a + b + c = -4 + (-40) + 25 = -19$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2=16$에서 $a<0$ 조건을 반영해 $a=-4$를 선택하고 $b$의 부호를 결정하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "완전제곱식을 전개해 $a<0$ 조건으로 $a$를 정한 뒤 $b, c$를 구한다.",
    "decisiveStep": "$a=-4, b=-40, c=25$를 모두 더해 $-19$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQUARE_NEG_COEFF",
      "templateKey": null,
      "why": "음수 조건 완전제곱식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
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
            "term": "계수합"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈 공식 전개 정오 개수 판별",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt; 중 바르게 전개한 것은 모두 몇 개인가? [4점]<div class='box'>ㄱ. $(4a - 3)^2 = 16a^2 - 24a + 9$<br>ㄴ. $(-2x + 3y)^2 = 4x^2 + 12xy + 9y^2$<br>ㄷ. $(-5x + y)(-5x - y) = 25x^2 - y^2$<br>ㄹ. $(x - 3y)(-x - 3y) = x^2 - 9y^2$<br>ㅁ. $(3x + 2)(2x - 5) = 6x^2 - 11x - 10$</div>",
    "choices": [
      "$3$개",
      "$1$개",
      "$2$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "①",
    "solution": "ㄱ. $(4a - 3)^2 = 16a^2 - 24a + 9$ (옳음)\nㄴ. $(-2x + 3y)^2 = 4x^2 - 12xy + 9y^2$ (거짓)\nㄷ. $(-5x + y)(-5x - y) = (-5x)^2 - y^2 = 25x^2 - y^2$ (옳음)\nㄹ. $(x - 3y)(-x - 3y) = (-3y + x)(-3y - x) = 9y^2 - x^2$ (거짓)\nㅁ. $(3x + 2)(2x - 5) = 6x^2 - 11x - 10$ (옳음)\n따라서 바르게 전개한 것은 ㄱ, ㄷ, ㅁ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호가 바뀐 완전제곱식과 합차공식 5개를 모두 검산해 옳은 개수를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 식을 곱셈 공식으로 전개해 부호와 계수를 대조한다.",
    "decisiveStep": "ㄹ이 $9y^2-x^2$임을 가려내어 $3$개를 확정하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_COUNT",
      "templateKey": null,
      "why": "곱셈 공식 정오 개수"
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
            "term": "개수"
          }
        ],
        "method": [
          {
            "term": "곱셈공식"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "연속 합차공식 전개와 지수·상수 합",
    "category": "다항식의 곱셈",
    "tags": [
      "합차공식",
      "연속전개"
    ],
    "content": "$(x - 1)(x + 1)(x^2 + 1)(x^4 + 1)$을 전개한 식이 $x^a - b$일 때, 두 상수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$5$",
      "$7$",
      "$8$",
      "$17$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "앞에서부터 차례로 합차공식을 적용하면\n$(x - 1)(x + 1)(x^2 + 1)(x^4 + 1) = (x^2 - 1)(x^2 + 1)(x^4 + 1)$\n$= (x^4 - 1)(x^4 + 1) = x^8 - 1$이다.\n따라서 $a = 8$, $b = 1$이므로 $a + b = 8 + 1 = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식을 3회 연속 적용해 $x^8 - 1$을 얻고 지수와 상수를 합산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 인수씩 짝지어 합차공식을 연쇄적으로 적용한다.",
    "decisiveStep": "$x^8-1$에서 $a=8, b=1$을 구해 $a+b=9$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CHAIN_DIFF_SQ",
      "templateKey": null,
      "why": "연속 합차공식 전개"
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
            "term": "상수합"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "켤레 무리수 분수 유리화와 대칭식 변형",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "대칭식",
      "곱셈공식변형"
    ],
    "content": "$x = \\frac{\\sqrt{5} - \\sqrt{3}}{\\sqrt{5} + \\sqrt{3}}$, $y = \\frac{\\sqrt{5} + \\sqrt{3}}{\\sqrt{5} - \\sqrt{3}}$일 때, $x^2 - xy + y^2$의 값은? [4점]",
    "choices": [
      "$59$",
      "$62$",
      "$61$",
      "$63$",
      "$67$"
    ],
    "answer": "③",
    "solution": "분모를 각각 유리화하면\n$x = \\frac{(\\sqrt{5} - \\sqrt{3})^2}{(\\sqrt{5} + \\sqrt{3})(\\sqrt{5} - \\sqrt{3})} = \\frac{8 - 2\\sqrt{15}}{2} = 4 - \\sqrt{15}$,\n$y = \\frac{(\\sqrt{5} + \\sqrt{3})^2}{2} = 4 + \\sqrt{15}$이다.\n그러므로 $x + y = 8$, $xy = (4 - \\sqrt{15})(4 + \\sqrt{15}) = 16 - 15 = 1$이다.\n따라서 $x^2 - xy + y^2 = (x + y)^2 - 3xy = 8^2 - 3 \\times 1 = 61$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 근호 분수의 유리화 후 대칭식 변형 $(x+y)^2-3xy$를 적용하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$x, y$를 유리화하여 합과 곱을 구한 뒤 곱셈 공식 변형에 대입한다.",
    "decisiveStep": "$x^2-xy+y^2 = (x+y)^2-3xy = 64-3 = 61$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONALIZE_QUAD_SYM",
      "templateKey": null,
      "why": "유리화 및 대칭식"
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
    "hold": ""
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "분수 제곱근이 자연수가 되는 모든 자연수의 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "약수",
      "자연수합"
    ],
    "content": "$\\sqrt{\\frac{240}{n}}$이 자연수가 되도록 하는 모든 자연수 $n$의 값의 합은? [5점]",
    "choices": [
      "$75$",
      "$255$",
      "$315$",
      "$300$",
      "$330$"
    ],
    "answer": "③",
    "solution": "$240 = 2^4 \\times 3 \\times 5$이므로 $\\sqrt{\\frac{2^4 \\times 3 \\times 5}{n}}$이 자연수가 되려면\n$n$은 $240$의 약수이면서 $3 \\times 5 = 15$를 인수로 가지고, 남은 몫이 제곱수여야 한다.\n즉 $n = 15 \\times d^2$ ($d^2$은 $2^4$의 약수)의 꼴이므로 가능한 $d$는 $1, 2, 4$이다.\n따라서 $n = 15, 60, 240$이고, 모든 자연수 $n$의 값의 합은 $15 + 60 + 240 = 315$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 형태의 제곱수 조건을 소인수분해로 해석해 가능한 모든 자연수 $n$을 빠짐없이 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$240$을 소인수분해하고 몫이 제곱수가 되도록 하는 $n$의 형태를 결정한다.",
    "decisiveStep": "$n = 15 \\times d^2$ ($d=1, 2, 4$)에서 $15, 60, 240$을 모두 찾아 더하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIV_SQRT_NAT_SUM",
      "templateKey": null,
      "why": "분수 제곱근 자연수 조건"
    },
    "crossConceptKeys": [],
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
            "term": "자연수합"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "새롭게 정의된 연산의 제곱근 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "새연산정의",
      "제곱근덧셈뺄셈"
    ],
    "content": "두 실수 $a, b$에 대하여 $a \\star b = 2a - b + \\sqrt{2}$, $a \\triangle b = a + 3b - 2\\sqrt{2}$라 할 때, $(\\sqrt{8} \\triangle \\sqrt{18}) \\star \\sqrt{50}$의 값은? [5점]",
    "choices": [
      "$12\\sqrt{2}$",
      "$13\\sqrt{2}$",
      "$15\\sqrt{2}$",
      "$14\\sqrt{2}$",
      "$16\\sqrt{2}$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{8} = 2\\sqrt{2}$, $\\sqrt{18} = 3\\sqrt{2}$, $\\sqrt{50} = 5\\sqrt{2}$이다.\n먼저 괄호 안을 계산하면\n$\\sqrt{8} \\triangle \\sqrt{18} = 2\\sqrt{2} + 3(3\\sqrt{2}) - 2\\sqrt{2} = 9\\sqrt{2}$이다.\n이어서 $\\star$ 연산을 적용하면\n$9\\sqrt{2} \\star 5\\sqrt{2} = 2(9\\sqrt{2}) - 5\\sqrt{2} + \\sqrt{2} = 14\\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 제곱근을 $k\\sqrt{2}$ 꼴로 고친 뒤 정의된 두 연산을 순서대로 적용하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{8}, \\sqrt{18}, \\sqrt{50}$을 간단히 한 후 괄호 안부터 차례로 대입한다.",
    "decisiveStep": "$9\\sqrt{2} \\star 5\\sqrt{2} = 18\\sqrt{2} - 5\\sqrt{2} + \\sqrt{2} = 14\\sqrt{2}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CUSTOM_OP_RADICAL",
      "templateKey": null,
      "why": "정의된 연산 제곱근 계산"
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
            "term": "연산정의"
          }
        ],
        "goal": [
          {
            "term": "값"
          }
        ],
        "method": [
          {
            "term": "제곱근변형"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "부호 변형된 완전제곱식의 동치식 판별",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "동치식"
    ],
    "content": "다음 중 $(3x - 2y)^2$과 전개식이 같은 것은? [5점]",
    "choices": [
      "$-(3x + 2y)^2$",
      "$(3x + 2y)(3x - 2y)$",
      "$(-3x - 2y)^2$",
      "$(-3x + 2y)^2$",
      "$(2x - 3y)^2$"
    ],
    "answer": "④",
    "solution": "$(3x - 2y)^2 = 9x^2 - 12xy + 4y^2$이다.\n$(-3x + 2y)^2 = \\{-(3x - 2y)\\}^2 = (3x - 2y)^2 = 9x^2 - 12xy + 4y^2$이므로 전개식이 같다.\n나머지 식은 각각 $-9x^2-12xy-4y^2$, $9x^2-4y^2$, $9x^2+12xy+4y^2$, $4x^2-12xy+9y^2$으로 다르다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호를 모두 바꾼 식을 제곱하면 원래 완전제곱식과 같아짐을 판별하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(-A)^2 = A^2$ 성질 또는 직접 전개를 통해 전개식이 같은 식을 찾는다.",
    "decisiveStep": "$(-3x+2y)^2 = (3x-2y)^2$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EQUIV_SQUARE_EXPR",
      "templateKey": null,
      "why": "완전제곱식 동치 판별"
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
            "term": "동치식"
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
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근표를 이용한 제곱근의 차 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "근삿값"
    ],
    "content": "[서술형 1] 다음 제곱근표를 이용하여 $\\sqrt{243} - \\sqrt{0.0212}$의 값을 구하시오. [5점]<div class='question-table-wrap'><table class='question-table'><tr><th>수</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>2.1</td><td>1.449</td><td>1.453</td><td>1.456</td><td>1.459</td></tr><tr><td>2.2</td><td>1.483</td><td>1.487</td><td>1.490</td><td>1.493</td></tr><tr><td>2.3</td><td>1.517</td><td>1.520</td><td>1.523</td><td>1.526</td></tr><tr><td>2.4</td><td>1.549</td><td>1.552</td><td>1.556</td><td>1.559</td></tr></table></div>",
    "choices": [],
    "answer": "$15.4444$",
    "solution": "제곱근표에서 $\\sqrt{2.43} = 1.559$, $\\sqrt{2.12} = 1.456$이다.\n$\\sqrt{243} = \\sqrt{2.43 \\times 100} = 10\\sqrt{2.43} = 15.59$이고,\n$\\sqrt{0.0212} = \\sqrt{\\frac{2.12}{100}} = \\frac{\\sqrt{2.12}}{10} = 0.1456$이다.\n따라서 $\\sqrt{243} - \\sqrt{0.0212} = 15.59 - 0.1456 = 15.4444$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표의 두 값을 읽어 각각 $10$배와 $\\frac{1}{10}$배로 변환한 뒤 뺄셈하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$100$과 $\\frac{1}{100}$의 제곱근 성질을 이용해 표에 있는 수로 바꾼다.",
    "decisiveStep": "$15.59 - 0.1456 = 15.4444$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_DIFF",
      "templateKey": null,
      "why": "제곱근표 차 서술형"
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
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "음수 조건에서 문자를 근호 안으로 넣기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "음수근호변형",
      "제곱근계산"
    ],
    "content": "[서술형 2] $a < 0$, $b < 0$이고 $ab = 16$일 때, $a\\sqrt{\\frac{20b}{a}} + b\\sqrt{\\frac{45a}{b}}$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-20\\sqrt{5}$",
    "solution": "$a < 0$, $b < 0$이므로 $\\frac{b}{a} > 0$, $\\frac{a}{b} > 0$이고, $a = -\\sqrt{a^2}$, $b = -\\sqrt{b^2}$이다.\n따라서 $a\\sqrt{\\frac{20b}{a}} = -\\sqrt{a^2 \\cdot \\frac{20b}{a}} = -\\sqrt{20ab} = -\\sqrt{20 \\times 16} = -8\\sqrt{5}$이고,\n$b\\sqrt{\\frac{45a}{b}} = -\\sqrt{b^2 \\cdot \\frac{45a}{b}} = -\\sqrt{45ab} = -\\sqrt{45 \\times 16} = -12\\sqrt{5}$이다.\n그러므로 $a\\sqrt{\\frac{20b}{a}} + b\\sqrt{\\frac{45a}{b}} = -8\\sqrt{5} - 12\\sqrt{5} = -20\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a<0, b<0$ 조건에서 근호 밖 문자를 안으로 넣을 때 음의 부호를 붙여야 하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$a=-\\sqrt{a^2}, b=-\\sqrt{b^2}$임을 이용해 근호 안으로 넣고 $ab=16$을 대입한다.",
    "decisiveStep": "두 항 모두 음수 부호가 붙어 $-8\\sqrt{5} - 12\\sqrt{5} = -20\\sqrt{5}$가 됨을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_NEG_RADICAL_IN",
      "templateKey": null,
      "why": "음수 근호 변형 서술형"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "음수"
          }
        ],
        "goal": [
          {
            "term": "식의값"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근 혼합 계산과 유리수 계수 차",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "분배법칙"
    ],
    "content": "[서술형 3] $\\frac{36}{\\sqrt{6}} - \\sqrt{2}(3\\sqrt{12} - \\sqrt{8}) + 2\\sqrt{6}$을 간단히 하여 $a + b\\sqrt{6}$의 꼴로 나타낼 때, 두 유리수 $a, b$에 대하여 $a - b$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$2$",
    "solution": "$\\frac{36}{\\sqrt{6}} = \\frac{36\\sqrt{6}}{6} = 6\\sqrt{6}$이고,\n$-\\sqrt{2}(3\\sqrt{12} - \\sqrt{8}) = -3\\sqrt{24} + \\sqrt{16} = -6\\sqrt{6} + 4$이다.\n따라서 주어진 식은 $6\\sqrt{6} + (-6\\sqrt{6} + 4) + 2\\sqrt{6} = 4 + 2\\sqrt{6}$이다.\n$a, b$가 유리수이므로 $a = 4$, $b = 2$이고, $a - b = 4 - 2 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화와 괄호 전개를 수행해 $a+b\\sqrt{6}$ 꼴로 정리하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "유리화와 분배법칙을 적용한 뒤 유리수 부분과 무리수 부분을 각각 모은다.",
    "decisiveStep": "$4 + 2\\sqrt{6}$에서 $a=4, b=2$를 구해 $a-b=2$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_SIMPLIFY_AB",
      "templateKey": null,
      "why": "유리화·전개 계수 차"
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
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "무리수식"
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
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "역수 합의 제곱과 제곱의 합 곱셈 공식 변형",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식변형",
      "역수식"
    ],
    "content": "[서술형 4] $x > 0$이고 $x - \\frac{1}{x} = 3$일 때, $x^2 + \\frac{1}{x^2} + \\left(x + \\frac{1}{x}\\right)^2$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$24$",
    "solution": "곱셈 공식의 변형을 이용하면\n$x^2 + \\frac{1}{x^2} = \\left(x - \\frac{1}{x}\\right)^2 + 2 = 3^2 + 2 = 11$이고,\n$\\left(x + \\frac{1}{x}\\right)^2 = \\left(x - \\frac{1}{x}\\right)^2 + 4 = 3^2 + 4 = 13$이다.\n따라서 구하는 식의 값은 $11 + 13 = 24$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x - \\frac{1}{x}$의 값으로부터 $x^2 + \\frac{1}{x^2}$과 $(x+\\frac{1}{x})^2$을 각각 변형해 구하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "두 식을 모두 $x - \\frac{1}{x}$의 제곱과 상수의 합으로 변형하여 대입한다.",
    "decisiveStep": "$11 + 13 = 24$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RECIPROCAL_SYM_VAR",
      "templateKey": null,
      "why": "역수 곱셈공식 변형"
    },
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "역수식"
          }
        ],
        "goal": [
          {
            "term": "식의값"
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
    "hold": ""
  }
];
