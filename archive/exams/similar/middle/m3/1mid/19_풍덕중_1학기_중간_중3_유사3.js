window.examTitle = "19_풍덕중_1학기_중간_중3_유사3";
window.examDisplayTitle = "2019년 풍덕중학교 1학기 중간고사 중3 유사3";
window.examMeta = {
  "stem": "19_풍덕중_1학기_중간_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1mid/19_풍덕중_1학기_중간_중3_기출.js",
  "examFolder": "1mid",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 25,
  "totalScore": 100,
  "generatedAt": "2026-12-15",
  "ans_seq": [
    2,
    5,
    1,
    3,
    4,
    2,
    4,
    1,
    5,
    3,
    5,
    1,
    3,
    4,
    2,
    5,
    1,
    4,
    2,
    3,
    5,
    4
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "conceptClusterKey": "근호 없이 나타낸 제곱근의 표현 참거짓 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "근호제거"
    ],
    "content": "다음 중 수를 근호를 사용하지 않고 나타낸 것으로 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{64} = \\pm 8$",
      "$-\\sqrt{(-13)^2} = -13$",
      "$\\sqrt{(-9)^2} = -9$",
      "$(-\\sqrt{11})^2 = -11$",
      "$-\\sqrt{0.25} = 0.5$"
    ],
    "answer": "②",
    "solution": "① $\\sqrt{64}$는 $64$의 양의 제곱근이므로 $8$이다.\n② $(-13)^2 = 169$이므로 $-\\sqrt{(-13)^2} = -13$으로 옳다.\n③ $\\sqrt{(-9)^2} = 9$이다.\n④ $(-\\sqrt{11})^2 = 11$이다.\n⑤ $-\\sqrt{0.25} = -0.5$이다.\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 기호의 부호와 괄호 안 음수의 제곱 처리 규칙을 정확히 구별해 옳은 표현을 찾는 문항이다.",
    "primaryMethod": "각 보기의 양·음의 제곱근 부호와 제곱 위치를 확인해 참·거짓을 판별한다.",
    "decisiveStep": "$-\\sqrt{(-13)^2} = -|-13| = -13$임을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "음의 제곱근 차의 정수 부분 조건을 만족하는 자연수 개수",
    "category": "제곱근과 실수",
    "tags": [
      "무리수의정수부분",
      "부등식해석"
    ],
    "content": "$5 - \\sqrt{x}$의 정수 부분이 $1$일 때, 이를 만족시키는 자연수 $x$의 개수는? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$5 - \\sqrt{x}$의 정수 부분이 $1$이므로 $1 \\le 5 - \\sqrt{x} < 2$이다.\n각 변에서 $5$를 빼면 $-4 \\le -\\sqrt{x} < -3$이고, $-1$을 곱하면 부등호 방향이 바뀌어 $3 < \\sqrt{x} \\le 4$가 된다.\n각 변을 제곱하면 $9 < x \\le 16$이므로 자연수 $x$는 $10, 11, 12, 13, 14, 15, 16$의 $7$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$-\\sqrt{x}$가 포함된 식의 정수 부분 범위에서 부등호 방향 전환에 주의해 자연수 개수를 구하는 문항이다.",
    "primaryMethod": "$1 \\le 5 - \\sqrt{x} < 2$를 $\\sqrt{x}$에 대한 부등식으로 변형한 뒤 제곱한다.",
    "decisiveStep": "$3 < \\sqrt{x} \\le 4$에서 등호 포함 여부에 주의해 $9 < x \\le 16$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_INT_PART_FRAC_PART",
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_APPLICATION"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "분모에 미지수가 있는 분수 제곱근의 유리수 조건",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근과유리수",
      "소인수분해"
    ],
    "content": "$20\\le x\\le35$인 자연수 $x$ 중 $\\sqrt{\\frac{252}{x}}$가 무리수가 되는 $x$의 개수는? [4점]",
    "choices": [
      "$15$",
      "$14$",
      "$13$",
      "$12$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$252=36\\times7$이므로 $\\sqrt{\\frac{252}{x}}$가 유리수가 되려면 $x=7k^2$($k$는 자연수)이어야 한다.\n$20\\le7k^2\\le35$에서 $k=2$이므로 $x=28$ 하나이다.\n전체 자연수는 $35-20+1=16$개이므로 무리수가 되는 경우는 $16-1=15$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근이 유리수가 되는 예외를 소인수분해로 찾고 전체 자연수 개수에서 제외하는 문항이다.",
    "primaryMethod": "252 = 6² × 7을 이용해 252/x가 유리수의 제곱이 되는 자연수 x를 찾고 나머지를 센다.",
    "decisiveStep": "20 이상 35 이하에서 유리수가 되는 경우는 x=28 하나이므로 16-1=15를 구하는 단계.",
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION_SQUARE",
      "CC_RADICAL_NATURAL_CONDITION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_APPLICATION"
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
    "conceptClusterKey": "한 무리수의 소수 부분으로 정수배 무리수 소수 부분 나타내기",
    "category": "제곱근과 실수",
    "tags": [
      "무리수의소수부분",
      "식의표현"
    ],
    "content": "$\\sqrt{6}$의 소수 부분을 $a$라 할 때, $\\sqrt{54}$의 소수 부분을 $a$를 사용하여 나타내면? [4점]",
    "choices": [
      "$3a + 1$",
      "$3a - 2$",
      "$3a - 1$",
      "$3a + 2$",
      "$a - 1$"
    ],
    "answer": "③",
    "solution": "$2 < \\sqrt{6} < 3$이므로 $\\sqrt{6}$의 정수 부분은 $2$, 소수 부분은 $a = \\sqrt{6} - 2$, 즉 $\\sqrt{6} = a + 2$이다.\n한편 $7 < \\sqrt{54} < 8$이므로 $\\sqrt{54}$의 정수 부분은 $7$이고, 소수 부분은 $\\sqrt{54} - 7 = 3\\sqrt{6} - 7$이다.\n여기에 $\\sqrt{6} = a + 2$를 대입하면 $3(a + 2) - 7 = 3a - 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리수의 정수 부분을 각각 구한 뒤 한 무리수를 소수 부분 문자로 치환해 정리하는 문항이다.",
    "primaryMethod": "$\\sqrt{6} = a + 2$와 $\\sqrt{54} = 3\\sqrt{6}$을 연결해 소수 부분을 구한다.",
    "decisiveStep": "$3(a + 2) - 7 = 3a - 1$로 정리하는 단계.",
    "crossConceptKeys": [
      "CC_INT_PART_FRAC_PART"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_APPLICATION"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 덧셈과 뺄셈 기본 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의덧셈뺄셈",
      "근호정리"
    ],
    "content": "$2\\sqrt{45} - \\sqrt{125} + \\sqrt{80}$을 간단히 하면? [4점]",
    "choices": [
      "$2\\sqrt{5}$",
      "$3\\sqrt{5}$",
      "$4\\sqrt{5}$",
      "$5\\sqrt{5}$",
      "$6\\sqrt{5}$"
    ],
    "answer": "④",
    "solution": "$2\\sqrt{45} = 2 \\times 3\\sqrt{5} = 6\\sqrt{5}$, $\\sqrt{125} = 5\\sqrt{5}$, $\\sqrt{80} = 4\\sqrt{5}$이다.\n따라서 $2\\sqrt{45} - \\sqrt{125} + \\sqrt{80} = 6\\sqrt{5} - 5\\sqrt{5} + 4\\sqrt{5} = 5\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 무리수의 근호 안 제곱인수를 밖으로 꺼내어 동류항처럼 계산하는 기본 문항이다.",
    "primaryMethod": "모든 항을 $k\\sqrt{5}$ 꼴로 고쳐 계수를 합산한다.",
    "decisiveStep": "$(6 - 5 + 4)\\sqrt{5} = 5\\sqrt{5}$를 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 안 문자를 넣어 곱의 제곱근 역산하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의곱셈",
      "조건식이용"
    ],
    "content": "$a > 0$, $b > 0$이고 $a\\sqrt{\\frac{9b}{a}} + b\\sqrt{\\frac{16a}{b}} = 35$일 때, $\\sqrt{ab}$의 값은? [4점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$25$"
    ],
    "answer": "②",
    "solution": "$a > 0$, $b > 0$이므로 $a\\sqrt{\\frac{9b}{a}} = \\sqrt{\\frac{9a^2b}{a}} = 3\\sqrt{ab}$이고, $b\\sqrt{\\frac{16a}{b}} = \\sqrt{\\frac{16ab^2}{b}} = 4\\sqrt{ab}$이다.\n주어진 등식에 대입하면 $3\\sqrt{ab} + 4\\sqrt{ab} = 7\\sqrt{ab} = 35$이므로 $\\sqrt{ab} = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 조건에서 근호 밖 문자를 제곱해 근호 안으로 넣어 동류항을 정리하는 문항이다.",
    "primaryMethod": "$a\\sqrt{\\frac{9b}{a}} = 3\\sqrt{ab}$, $b\\sqrt{\\frac{16a}{b}} = 4\\sqrt{ab}$로 변형한다.",
    "decisiveStep": "$7\\sqrt{ab} = 35$에서 $\\sqrt{ab} = 5$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_APPLICATION"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "음수 구간 조건에서 세 제곱근 절댓값 식 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근과절댓값",
      "음수구간부호"
    ],
    "content": "$-3 < x < -1$일 때, 다음 식을 간단히 하면? [4점]<div class='box'>$\\sqrt{(x + 3)^2} + \\sqrt{(x + 1)^2} - \\sqrt{(1 - x)^2}$</div>",
    "choices": [
      "$-x + 1$",
      "$-x - 1$",
      "$x - 1$",
      "$x + 1$",
      "$3x + 3$"
    ],
    "answer": "④",
    "solution": "$-3 < x < -1$이므로 $x + 3 > 0$, $x + 1 < 0$, $1 - x > 0$이다.\n따라서 $\\sqrt{(x + 3)^2} = x + 3$, $\\sqrt{(x + 1)^2} = -(x + 1) = -x - 1$, $\\sqrt{(1 - x)^2} = 1 - x$이다.\n주어진 식은 $(x + 3) + (-x - 1) - (1 - x) = x + 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 범위에서 일차식 세 개의 부호를 판별해 제곱근을 절댓값으로 풀어내는 문항이다.",
    "primaryMethod": "$-3 < x < -1$에서 각 괄호 안의 부호를 조사해 괄호를 연다.",
    "decisiveStep": "$(x + 3) + (-x - 1) - (1 - x) = x + 1$을 부호 실수 없이 정리하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_APPLICATION"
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
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "세 실수의 차를 이용한 대소 관계 비교",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소관계",
      "제곱비교"
    ],
    "content": "$A = 2\\sqrt{5} - 1$, $B = 3$, $C = \\sqrt{5} + 1$일 때, 세 수 $A, B, C$의 대소 관계가 옳은 것은? [4점]",
    "choices": [
      "$B < C < A$",
      "$B < A < C$",
      "$C < B < A$",
      "$C < A < B$",
      "$A < C < B$"
    ],
    "answer": "①",
    "solution": "$B - C = 3 - (\\sqrt{5} + 1) = 2 - \\sqrt{5} = \\sqrt{4} - \\sqrt{5} < 0$이므로 $B < C$이다.\n또 $C - A = (\\sqrt{5} + 1) - (2\\sqrt{5} - 1) = 2 - \\sqrt{5} < 0$이므로 $C < A$이다.\n따라서 세 수의 대소 관계는 $B < C < A$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 차를 구해 근호를 씌워 비교하는 과정을 두 번 적용해 세 실수의 순서를 정하는 문항이다.",
    "primaryMethod": "$B - C$와 $C - A$의 부호를 각각 $\\sqrt{4}$와 $\\sqrt{5}$의 비교로 판정한다.",
    "decisiveStep": "$2 - \\sqrt{5} < 0$을 이용해 $B < C < A$를 연결하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_APPLICATION"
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "두 무리수 문자로 다른 두 제곱근의 합 나타내기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의표현",
      "소수점변환"
    ],
    "content": "$\\sqrt{5} = a$, $\\sqrt{50} = b$일 때, $\\sqrt{200} + \\sqrt{0.45}$를 $a, b$를 사용하여 나타내면? [4점]",
    "choices": [
      "$0.2a + 3b$",
      "$0.3a + b$",
      "$0.5a + 2b$",
      "$3a + 0.2b$",
      "$0.3a + 2b$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{200} = \\sqrt{4 \\times 50} = 2\\sqrt{50} = 2b$이다.\n또 $\\sqrt{0.45} = \\sqrt{\\frac{45}{100}} = \\frac{3\\sqrt{5}}{10} = 0.3a$이다.\n따라서 $\\sqrt{200} + \\sqrt{0.45} = 0.3a + 2b$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수와 소수 꼴의 제곱근을 $100$의 거듭제곱 단위로 분리해 주어진 두 문자로 나타내는 문항이다.",
    "primaryMethod": "$200 = 4 \\times 50$과 $0.45 = \\frac{9 \\times 5}{100}$으로 분해한다.",
    "decisiveStep": "$\\sqrt{0.45} = 0.3\\sqrt{5} = 0.3a$와 $\\sqrt{200} = 2b$를 더하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "유리화 후 근호 소거 이차식 변형을 이용한 곱셈식 값",
    "category": "다항식의 곱셈",
    "tags": [
      "분모의유리화",
      "식의값변형"
    ],
    "content": "$x = \\frac{\\sqrt{6} + \\sqrt{5}}{\\sqrt{6} - \\sqrt{5}}$일 때, $(x^2 - 22x + 5)(x^2 - 22x - 3)$의 값은? [4점]",
    "choices": [
      "$-24$",
      "$-20$",
      "$-16$",
      "$-12$",
      "$16$"
    ],
    "answer": "③",
    "solution": "분모를 유리화하면 $x = \\frac{(\\sqrt{6} + \\sqrt{5})^2}{(\\sqrt{6} - \\sqrt{5})(\\sqrt{6} + \\sqrt{5})} = 11 + 2\\sqrt{30}$이다.\n$x - 11 = 2\\sqrt{30}$의 양변을 제곱하면 $x^2 - 22x + 121 = 120$이므로 $x^2 - 22x = -1$이다.\n따라서 $(x^2 - 22x + 5)(x^2 - 22x - 3) = (-1 + 5)(-1 - 3) = 4 \\times (-4) = -16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리화한 뒤 유리수 부분을 이항해 제곱함으로써 이차식 $x^2 - 22x$의 값을 구해 대입하는 심화 문항이다.",
    "primaryMethod": "$x - 11 = 2\\sqrt{30}$을 제곱해 $x^2 - 22x = -1$을 얻는다.",
    "decisiveStep": "$-1$을 두 인수의 $x^2 - 22x$ 자리에 대입해 $4 \\times (-4) = -16$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": null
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 정리와 분수 유리화를 결합한 뺄셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "제곱근계산"
    ],
    "content": "$\\sqrt{128} - \\frac{9}{2\\sqrt{2}} - 3\\sqrt{2}$를 간단히 하면? [4점]",
    "choices": [
      "$\\frac{3\\sqrt2}{4}$",
      "$\\frac{5\\sqrt2}{4}$",
      "$\\frac{7\\sqrt2}{4}$",
      "$\\frac{9\\sqrt2}{4}$",
      "$\\frac{11\\sqrt2}{4}$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{128} = 8\\sqrt{2}$이고, $\\frac{9}{2\\sqrt{2}} = \\frac{9\\sqrt{2}}{4}$이다.\n따라서 $\\sqrt{128} - \\frac{9}{2\\sqrt{2}} - 3\\sqrt{2} = 8\\sqrt{2} - \\frac{9\\sqrt{2}}{4} - 3\\sqrt{2} = 5\\sqrt{2} - \\frac{9\\sqrt{2}}{4} = \\frac{11\\sqrt{2}}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수의 근호 정리와 분모의 유리화를 수행한 뒤 분수 계수를 통분해 계산하는 문항이다.",
    "primaryMethod": "$\\sqrt{128} = 8\\sqrt{2}$와 $\\frac{9}{2\\sqrt{2}} = \\frac{9\\sqrt{2}}{4}$로 고쳐 통분한다.",
    "decisiveStep": "$5\\sqrt{2} - \\frac{9\\sqrt{2}}{4} = \\frac{11\\sqrt{2}}{4}$로 통분 계산하는 단계.",
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "일차항 계수가 1이 아닌 인수로 이차식 미정계수 구하기",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "미정계수"
    ],
    "content": "다항식 $4x^2 + Ax - 15$가 $2x + 3$을 인수로 가질 때, 상수 $A$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$4x^2 + Ax - 15$가 $2x + 3$을 인수로 가지므로 다른 일차 인수를 $2x + k$라 하면 $4x^2 + Ax - 15 = (2x + 3)(2x + k)$이다.\n상수항을 비교하면 $3k = -15$이므로 $k = -5$이다.\n전개하면 $(2x + 3)(2x - 5) = 4x^2 - 4x - 15$이므로 $A = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항과 상수항을 이용해 나머지 일차 인수를 결정한 뒤 일차항 계수를 구하는 문항이다.",
    "primaryMethod": "$(2x + 3)(2x + k)$로 놓고 상수항 비교로 $k$를 정한다.",
    "decisiveStep": "$k = -5$에서 일차항 계수 $A = 3 \\times 2 + 2 \\times (-5) = -4$를 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "분수 계수 이차식의 완전제곱식 일차항 계수 조건",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "인수분해"
    ],
    "content": "다항식 $\\frac{1}{9}x^2 - kx + 25$가 완전제곱식이 되도록 하는 양수 $k$의 값은? [4점]",
    "choices": [
      "$\\frac{5}{3}$",
      "$\\frac{8}{3}$",
      "$\\frac{10}{3}$",
      "$5$",
      "$\\frac{20}{3}$"
    ],
    "answer": "③",
    "solution": "$\\frac{1}{9}x^2 = \\left(\\frac{1}{3}x\\right)^2$, $25 = 5^2$이므로 주어진 식이 완전제곱식이 되려면 $\\left(\\frac{1}{3}x \\pm 5\\right)^2$ 꼴이어야 한다.\n$k > 0$이므로 $\\left(\\frac{1}{3}x - 5\\right)^2 = \\frac{1}{9}x^2 - \\frac{10}{3}x + 25$에서 $k = \\frac{10}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 분수인 이차식이 완전제곱식이 되도록 양수인 일차항 계수를 역산하는 문항이다.",
    "primaryMethod": "$\\left(\\frac{1}{3}x - 5\\right)^2$의 전개식과 계수를 비교한다.",
    "decisiveStep": "$2 \\times \\frac{1}{3} \\times 5 = \\frac{10}{3}$으로 $k$를 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "사다리꼴 넓이 이차식 인수분해로 아랫변 길이 구하기",
    "category": "인수분해",
    "tags": [
      "인수분해활용",
      "도형넓이"
    ],
    "content": "윗변의 길이가 $x + 2$, 높이가 $3x - 2$인 사다리꼴의 넓이가 $6x^2 + 5x - 6$일 때, 이 사다리꼴의 아랫변의 길이는? (단, $x > 1$) [4점]",
    "choices": [
      "$2x + 3$",
      "$2x + 5$",
      "$3x + 2$",
      "$3x + 4$",
      "$4x + 6$"
    ],
    "answer": "④",
    "solution": "사다리꼴의 넓이 $6x^2 + 5x - 6$을 인수분해하면 $(3x - 2)(2x + 3)$이다.\n아랫변의 길이를 $L$이라 하면 $\\frac{1}{2}\\{(x + 2) + L\\}(3x - 2) = (3x - 2)(2x + 3)$이다.\n$x > 1$이므로 $3x - 2 > 0$으로 양변을 나누면 $\\frac{1}{2}(x + 2 + L) = 2x + 3$, 즉 $x + 2 + L = 4x + 6$이다.\n따라서 아랫변의 길이는 $L = 3x + 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사다리꼴 넓이 식을 인수분해한 뒤 $\\frac{1}{2}$을 곱하는 과정에서 윗변을 빼 아랫변을 역산하는 문항이다.",
    "primaryMethod": "$6x^2 + 5x - 6 = (3x - 2)(2x + 3)$으로 인수분해해 공식에 대입한다.",
    "decisiveStep": "$x + 2 + L = 2(2x + 3) = 4x + 6$에서 $L = 3x + 4$를 구하는 단계.",
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차공식 연속 인수분해를 이용한 거듭제곱 식의 약수 합",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "약수의합"
    ],
    "content": "$5^6-1$의 $10$보다 작은 모든 자연수 약수의 합은? [4점]",
    "choices": [
      "$38$",
      "$40$",
      "$42$",
      "$44$",
      "$46$"
    ],
    "answer": "②",
    "solution": "$5^6-1=(5^3-1)(5^3+1)=124\\times126=2^3\\times3^2\\times7\\times31$이다.\n$10$보다 작은 약수는 $1,2,3,4,6,7,8,9$이다.\n$1+2+3+4+6+7+8+9=40$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱의 차를 인수분해하고 10 미만의 약수를 빠짐없이 열거해 합하는 문항이다.",
    "primaryMethod": "5^6-1=(5³-1)(5³+1)=124×126을 소인수분해한다.",
    "decisiveStep": "2³×3²×7×31에서 10 미만의 약수 1, 2, 3, 4, 6, 7, 8, 9를 더해 40을 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "상수항이 포함된 3+1 꼴 다항식의 인수분해",
    "category": "인수분해",
    "tags": [
      "다항식인수분해",
      "완전제곱식합차"
    ],
    "content": "다항식 $9a^2 - 16b^2 - 12a + 4$를 인수분해하면? [4점]",
    "choices": [
      "$(3a + 4b + 2)(3a - 4b - 2)$",
      "$(3a + 4b - 2)(3a + 4b + 2)$",
      "$(3a - 4b + 2)(3a - 4b - 2)$",
      "$(3a + 2b - 2)(3a - 2b - 2)$",
      "$(3a + 4b - 2)(3a - 4b - 2)$"
    ],
    "answer": "⑤",
    "solution": "완전제곱식을 이루는 세 항 $9a^2 - 12a + 4$를 묶으면 $9a^2 - 16b^2 - 12a + 4 = (9a^2 - 12a + 4) - 16b^2 = (3a - 2)^2 - (4b)^2$이다.\n합차공식을 적용하면 $(3a - 2 + 4b)(3a - 2 - 4b) = (3a + 4b - 2)(3a - 4b - 2)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 항 중 상수항을 포함한 세 항으로 완전제곱식을 만들고 나머지 한 항과 합차공식으로 묶는 문항이다.",
    "primaryMethod": "$(9a^2 - 12a + 4) - (4b)^2$으로 3+1 군을 나눈다.",
    "decisiveStep": "$(3a - 2)^2 - (4b)^2 = (3a + 4b - 2)(3a - 4b - 2)$로 인수분해하는 단계.",
    "crossConceptKeys": [
      "CC_GROUPING_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "정수 인수분해 조건에서 일차항 계수 불가능한 값",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "정수계수조건"
    ],
    "content": "$x^2+Ax-24$가 계수가 정수인 두 일차식의 곱으로 인수분해될 때, 가능한 양의 정수 $A$의 개수는? [4점]",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$1$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$(x+m)(x+n)=x^2+(m+n)x+mn$이므로 $mn=-24$, $A=m+n$이다.\n$A>0$이 되도록 정수쌍을 정하면 $(m,n)=(-1,24),(-2,12),(-3,8),(-4,6)$이다.\n가능한 $A$는 $23,10,5,2$이므로 모두 $4$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱이 -24인 정수 쌍의 합을 구하고 양수인 경우만 빠짐없이 세는 문항이다.",
    "primaryMethod": "mn=-24인 정수 쌍에 대해 A=m+n의 양의 값을 열거한다.",
    "decisiveStep": "양의 정수 A는 23, 10, 5, 2이므로 가능한 값이 4개임을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "자연수 합 조건에서 상수항의 최댓값과 최솟값의 차",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "자연수최대최소"
    ],
    "content": "$x^2 + 15x + k$가 $(x + a)(x + b)$로 인수분해될 때, 자연수 $k$의 최댓값과 최솟값의 차는? (단, $a, b$는 자연수) [4점]",
    "choices": [
      "$36$",
      "$38$",
      "$40$",
      "$42$",
      "$44$"
    ],
    "answer": "④",
    "solution": "$a + b = 15$이고 $k = ab$이며, $a, b$는 자연수이다.\n합이 $15$인 두 자연수의 곱 $ab$는 두 수의 차가 가장 클 때($1, 14$) 최솟값 $1 \\times 14 = 14$를 가지고, 두 수의 차가 가장 작을 때($7, 8$) 최댓값 $7 \\times 8 = 56$을 가진다.\n따라서 최댓값과 최솟값의 차는 $56 - 14 = 42$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합이 일정한 두 자연수의 곱의 최댓값과 최솟값을 구해 그 차를 계산하는 문항이다.",
    "primaryMethod": "$a + b = 15$인 자연수 쌍에서 $ab$의 최대·최소를 찾는다.",
    "decisiveStep": "$56 - 14 = 42$를 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "conceptClusterKey": "공통부분 치환을 이용한 이차식 인수분해",
    "category": "인수분해",
    "tags": [
      "치환인수분해",
      "이차식"
    ],
    "content": "$(2a + b)^2 - 6(2a + b) - 16$을 인수분해하면? [4점]",
    "choices": [
      "$(2a + b - 4)(2a + b + 4)$",
      "$(2a + b - 8)(2a + b + 2)$",
      "$(2a + b + 8)(2a + b - 2)$",
      "$(2a - b - 8)(2a - b + 2)$",
      "$(2a + b - 8)(2a + b - 2)$"
    ],
    "answer": "②",
    "solution": "$2a + b = A$로 치환하면 주어진 식은 $A^2 - 6A - 16$이다.\n이를 인수분해하면 $(A - 8)(A + 2)$이고, $A = 2a + b$를 다시 대입하면 $(2a + b - 8)(2a + b + 2)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 $2a + b$를 한 문자로 치환하여 이차식을 인수분해한 뒤 되돌리는 문항이다.",
    "primaryMethod": "$2a + b = A$로 치환해 $A^2 - 6A - 16$을 인수분해한다.",
    "decisiveStep": "$(A - 8)(A + 2)$에 $A = 2a + b$를 대입하는 단계.",
    "crossConceptKeys": [
      "CC_SUBSTITUTION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해 후 두 일차식 인수의 합 구하기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "인수의합"
    ],
    "content": "정수 계수이고 최고차항의 계수가 양수인 두 일차식의 곱으로 $6x^2+11x-10$을 인수분해할 때, 두 일차식의 합은? [4점]",
    "choices": [
      "$5x - 3$",
      "$5x + 1$",
      "$5x + 3$",
      "$6x + 3$",
      "$6x - 3$"
    ],
    "answer": "③",
    "solution": "$6x^2+11x-10=(2x+5)(3x-2)$이다.\n두 일차식의 최고차항 계수는 모두 양수이다. 따라서 두 일차식의 합은\n$(2x+5)+(3x-2)=5x+3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $1$이 아닌 이차식을 인수분해하여 두 일차 인수를 구하고 합을 계산하는 문항이다.",
    "primaryMethod": "대각선 곱셈으로 $6x^2 + 11x - 10 = (2x + 5)(3x - 2)$를 구한다.",
    "decisiveStep": "$(2x + 5) + (3x - 2) = 5x + 3$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 변형을 이용한 큰 수의 계산",
    "category": "인수분해",
    "tags": [
      "인수분해수계산",
      "완전제곱식"
    ],
    "content": "인수분해를 이용하여 다음 식을 계산하면? [4점]<div class='box'>$2024^2 - 2024 \\times 4038 + 2019^2$</div>",
    "choices": [
      "$9$",
      "$16$",
      "$20$",
      "$24$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "$4038 = 2 \\times 2019$이므로 $2024 = a$, $2019 = b$로 놓으면 주어진 식은 $a^2 - 2ab + b^2 = (a - b)^2$이다.\n따라서 $(2024 - 2019)^2 = 5^2 = 25$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가운데 곱해진 수 $4038$을 $2 \\times 2019$로 분해하여 완전제곱식 $(a - b)^2$ 꼴을 파악하는 문항이다.",
    "primaryMethod": "$4038 = 2 \\times 2019$로 보고 $a^2 - 2ab + b^2 = (a - b)^2$을 적용한다.",
    "decisiveStep": "$(2024 - 2019)^2 = 25$를 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "최고차항 계수가 1이 아닌 이차방정식의 한 근으로 미정계수 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의대입"
    ],
    "content": "이차방정식 $2x^2 + (a - 3)x - 12 = 0$의 한 근이 $x = 3$일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$x = 3$이 이차방정식의 근이므로 식에 대입하면 $2 \\times 3^2 + 3(a - 3) - 12 = 0$이다.\n정리하면 $18 + 3a - 9 - 12 = 0$, 즉 $3a - 3 = 0$이므로 $a = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 해를 대입해 미정계수 $a$에 대한 일차방정식을 풀어내는 문항이다.",
    "primaryMethod": "$x = 3$을 방정식에 대입해 $a$를 구한다.",
    "decisiveStep": "$18 + 3a - 9 - 12 = 0$에서 $a = 1$을 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": null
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "일차식 차 꼴 제곱근이 자연수가 되는 모든 자연수 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근과자연수",
      "서술형"
    ],
    "content": "[서술형 1] $\\sqrt{52 - 2n}$이 자연수가 되도록 하는 자연수 $n$을 모두 구하시오. [4점]",
    "choices": [],
    "answer": "$8, 18, 24$",
    "solution": "$\\sqrt{52 - 2n}$이 자연수가 되려면 $52 - 2n$은 $52$보다 작은 짝수인 제곱수여야 한다.\n$52$보다 작은 자연수의 제곱 중 짝수는 $4, 16, 36$이다.\n① $52 - 2n = 4$일 때 $2n = 48$이므로 $n = 24$\n② $52 - 2n = 16$일 때 $2n = 36$이므로 $n = 18$\n③ $52 - 2n = 36$일 때 $2n = 16$이므로 $n = 8$\n따라서 구하는 자연수 $n$은 $8, 18, 24$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 $52 - 2n$이 짝수이면서 양의 제곱수여야 함을 파악해 모든 자연수 $n$을 구하는 서술형 문항이다.",
    "primaryMethod": "$52 - 2n$이 $52$ 미만의 짝수 제곱수($4, 16, 36$)가 되는 경우를 모두 구한다.",
    "decisiveStep": "$n = 24, 18, 8$ 세 값을 모두 빠짐없이 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_NATURAL_CONDITION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_APPLICATION"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 이차식의 인수분해와 공통인수 구하기",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "공통인수",
      "서술형"
    ],
    "content": "[서술형 2] 두 이차식 $3x^2-10x-8$과 $6x^2+x-2$의 공통인수 중 계수의 최대공약수가 $1$이고 최고차항 계수가 양수인 일차식을 구하시오. [4점]",
    "choices": [],
    "answer": "$3x + 2$",
    "solution": "$3x^2-10x-8=(3x+2)(x-4)$\n$6x^2+x-2=(3x+2)(2x-1)$\n두 식의 공통인수 중 조건을 만족하는 일차식은 $3x+2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $1$이 아닌 두 이차식을 각각 인수분해해 공통된 일차 인수를 찾는 서술형 문항이다.",
    "primaryMethod": "두 다항식을 대각선 곱셈으로 인수분해해 공통 인수를 비교한다.",
    "decisiveStep": "두 식 모두 $(3x + 2)$를 인수로 가짐을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 연속 치환을 이용한 식의 값 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "식의값",
      "서술형"
    ],
    "content": "[서술형 3] $x - y = \\sqrt{11} + 4$일 때, $x^2 - 2xy + y^2 - 8x + 8y + 16$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$11$",
    "solution": "주어진 식을 변형하면\n$x^2 - 2xy + y^2 - 8x + 8y + 16 = (x - y)^2 - 8(x - y) + 16 = (x - y - 4)^2$이다.\n여기에 $x - y = \\sqrt{11} + 4$를 대입하면\n$((\\sqrt{11} + 4) - 4)^2 = (\\sqrt{11})^2 = 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "앞의 세 항을 $(x - y)^2$로 묶고 다시 $(x - y - 4)^2$의 완전제곱식으로 인수분해해 대입하는 서술형 문항이다.",
    "primaryMethod": "$x - y$를 한 덩어리로 보고 전체 식을 $(x - y - 4)^2$으로 인수분해한다.",
    "decisiveStep": "$(\\sqrt{11} + 4 - 4)^2 = 11$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_SUBSTITUTION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": null,
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": null
  }
];
