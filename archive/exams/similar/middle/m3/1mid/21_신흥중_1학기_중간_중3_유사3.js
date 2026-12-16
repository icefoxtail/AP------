/* 2021학년도 신흥중 중3 1학기 중간 발전형 유사시험지 (유사3) */
window.examTitle = "21_신흥중_1학기_중간_중3_유사3";
window.examDisplayTitle = "21_신흥중_1학기_중간_중3_유사3";
window.examMeta = {
  "stem": "21_신흥중_1학기_중간_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1mid/21_신흥중_1학기_중간_중3_수학.js",
  "examFolder": "1mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-12-12",
  "ans_seq": [
    4,
    1,
    5,
    3,
    2,
    4,
    1,
    5,
    2,
    3,
    5,
    2,
    4,
    1,
    3,
    2,
    5,
    1,
    3,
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
    "conceptClusterKey": "제곱근의 뜻과 근호 성질 옳지 않은 개수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt; 중 옳지 않은 것은 모두 몇 개인가? [3점]<div class='box'>ㄱ. $\\sqrt{144} = 12$<br>ㄴ. $\\sqrt{(-6)^2} = -6$<br>ㄷ. $\\sqrt{64}$의 제곱근은 $\\pm 8$이다.<br>ㄹ. 제곱근 $15$는 $\\pm\\sqrt{15}$이다.<br>ㅁ. 음수 $-7$의 제곱근은 실수 범위에서 존재한다.</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "④",
    "solution": "ㄱ. $\\sqrt{144} = 12$ (옳음)\nㄴ. $\\sqrt{(-6)^2} = |-6| = 6 \\neq -6$ (거짓)\nㄷ. $\\sqrt{64} = 8$이므로 $8$의 제곱근은 $\\pm\\sqrt{8} = \\pm 2\\sqrt{2}$이다. (거짓)\nㄹ. 제곱근 $15$는 $15$의 양의 제곱근 $\\sqrt{15}$를 뜻한다. (거짓)\nㅁ. 음수의 제곱근은 실수 범위에서 존재하지 않는다. (거짓)\n따라서 옳지 않은 것은 ㄴ, ㄷ, ㄹ, ㅁ의 $4$개이다.",
    "questionPlan": {
      "reason": "텍스트 명제 판별 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제곱근의 정의와 근호 성질 판별로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 정의 오류 개수 판별",
    "primaryMethod": "근호의 양의 제곱근 의미와 $\\sqrt{a^2}=|a|$, 음수의 제곱근 부재 성질을 각 보기에 적용한다.",
    "decisiveStep": "ㄴ, ㄷ, ㄹ, ㅁ의 $4$가지가 모두 거짓임을 가려내는 단계.",
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-001",
    "problemTypeKey": null,
    "templateKey": null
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "두 문자 부호 조건에서 차를 포함한 제곱근 정리",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "부호판별"
    ],
    "content": "$a < 0$, $b > 0$일 때, $\\sqrt{36a^2} - \\sqrt{(-5b)^2} + \\sqrt{(a - b)^2}$을 간단히 하면? [4점]",
    "choices": [
      "$-7a - 4b$",
      "$-5a - 6b$",
      "$7a + 4b$",
      "$-7a + 4b$",
      "$5a - 4b$"
    ],
    "answer": "①",
    "solution": "$a < 0$, $b > 0$이므로 $6a < 0$, $-5b < 0$, $a - b < 0$이다.\n따라서 $\\sqrt{36a^2} - \\sqrt{(-5b)^2} + \\sqrt{(a - b)^2} = |6a| - |-5b| + |a - b|$\n$= (-6a) - (5b) + \\{-(a - b)\\} = -6a - 5b - a + b = -7a - 4b$이다.",
    "questionPlan": {
      "reason": "제곱근 절댓값 정리 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부호 판정과 동류항 정리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 문자 부호 조건 절댓값 정리",
    "primaryMethod": "각 항을 절댓값으로 바꾼 뒤 $a<0, b>0$ 조건으로 부호를 결정한다.",
    "decisiveStep": "$|-5b|=5b$ 앞의 뺄셈과 $|a-b|=-a+b$를 합쳐 $-7a-4b$를 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_SIGN_DETERMINATION"
    ],
    "conditionKeys": [
      "COND_NEGATIVE",
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
    "templateKey": null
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "곱셈 꼴 제곱근이 자연수가 되는 범위 내 자연수 개수",
    "category": "제곱근과 실수",
    "tags": [
      "소인수분해",
      "제곱수조건"
    ],
    "content": "$\\sqrt{180x}$가 자연수가 되도록 하는 $100$ 이하의 자연수 $x$의 개수는? [4점]",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "⑤",
    "solution": "$180 = 2^2 \\times 3^2 \\times 5$이므로 $\\sqrt{180x}$가 자연수가 되려면 $x = 5k^2$ ($k$는 자연수) 꼴이어야 한다.\n$5k^2 \\le 100$에서 $k^2 \\le 20$이므로 가능한 자연수 $k$는 $1, 2, 3, 4$이다.\n따라서 $x$는 $5, 20, 45, 80$의 모두 $4$개이다.",
    "questionPlan": {
      "reason": "소인수분해 조건 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제곱수 꼴 분리와 부등식 범위 카운팅으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈 꼴 제곱근 자연수 범위 개수",
    "primaryMethod": "$180$을 소인수분해하여 $x = 5k^2$ 꼴을 얻은 뒤 $5k^2 \\le 100$을 만족하는 $k$의 개수를 센다.",
    "decisiveStep": "$k^2 \\le 20$에서 $k=1, 2, 3, 4$로 $4$개임을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION_SQUARE",
      "CC_RADICAL_NATURAL_CONDITION"
    ],
    "conditionKeys": [
      "COND_NATURAL",
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
    "templateKey": null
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
    "conceptClusterKey": "실수 목록에서 무리수 개수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "무리수",
      "유리수",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt;의 수 중 무리수는 모두 몇 개인가? [3점]<div class='box'>$\\sqrt{121},\\quad \\sqrt{\\frac{75}{3}},\\quad -\\sqrt{29},\\quad \\pi - 3,\\quad 0.3\\dot{6},\\quad \\sqrt{1.6}$</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "$\\sqrt{121} = 11$ (유리수)\n$\\sqrt{\\frac{75}{3}} = \\sqrt{25} = 5$ (유리수)\n$-\\sqrt{29}$ (무리수)\n$\\pi - 3$ (무리수)\n$0.3\\dot{6} = \\frac{33}{90} = \\frac{11}{30}$ (유리수)\n$\\sqrt{1.6} = \\sqrt{\\frac{16}{10}} = \\frac{2\\sqrt{10}}{5}$ (무리수)\n따라서 무리수는 $3$개이다.",
    "questionPlan": {
      "reason": "수의 분류 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "약분·순환소수·근호 정리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 목록 무리수 개수 판별",
    "primaryMethod": "분수 약분과 소수 제곱근을 정리해 근호가 남는 수와 $\\pi$가 포함된 수를 찾는다.",
    "decisiveStep": "$\\sqrt{\\frac{75}{3}}=5$는 유리수, $\\sqrt{1.6}$은 무리수임을 구분하여 $3$개를 세는 단계.",
    "crossConceptKeys": [
      "CC_REPEATING_DECIMAL_RATIONAL",
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-003",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 정사각형 대각선 작도에서 한 점으로부터 다른 점 좌표 역추적",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "무리수작도"
    ],
    "content": "다음 그림과 같이 수직선 위에 한 변의 길이가 $1$인 정사각형 $ABCD$를 그렸다($B$는 $A$보다 오른쪽에 $1$만큼 떨어진 점). $\\overline{AC} = \\overline{AP}$ ($P$는 $A$의 오른쪽), $\\overline{BD} = \\overline{BQ}$ ($Q$는 $B$의 왼쪽)이고 점 $P$에 대응하는 수가 $1 + \\sqrt{2}$일 때, 점 $Q$에 대응하는 수는? [5점]",
    "choices": [
      "$1-\\sqrt{2}$",
      "$2-\\sqrt{2}$",
      "$3-\\sqrt{2}$",
      "$4-\\sqrt{2}$",
      "$5-\\sqrt{2}$"
    ],
    "answer": "②",
    "solution": "정사각형 $ABCD$의 대각선의 길이는 $\\sqrt{1^2 + 1^2} = \\sqrt{2}$이므로 $\\overline{AP} = \\overline{BQ} = \\sqrt{2}$이다.\n점 $P$는 $A$의 오른쪽에 있으므로 $A$의 좌표는 $(1 + \\sqrt{2}) - \\sqrt{2} = 1$이다.\n$B$는 $A$보다 오른쪽에 $1$만큼 떨어져 있으므로 $B$의 좌표는 $1 + 1 = 2$이다.\n점 $Q$는 $B(2)$의 왼쪽에 있으므로 점 $Q$에 대응하는 수는 $2 - \\sqrt{2}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_1학기_중간_중3_유사3_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직선 정사각형 작도 기준점 역추적",
    "primaryMethod": "$P$의 좌표에서 $\\sqrt{2}$를 빼 $A$의 좌표를 구하고, $B = A + 1$에서 $\\sqrt{2}$를 빼 $Q$를 구한다.",
    "decisiveStep": "$A=1$로부터 $B=2$를 구해 $Q = 2 - \\sqrt{2}$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_RADICAL_CONSTRUCT"
    ],
    "conditionKeys": [
      "COND_RIGHT_DIRECTION",
      "COND_LEFT_DIRECTION"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/21_신흥중_1학기_중간_중3_유사3/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-005",
    "problemTypeKey": null,
    "templateKey": null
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
    "conceptClusterKey": "공통 항 소거를 이용한 세 무리수의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "무리수비교"
    ],
    "content": "다음 세 수 $a, b, c$의 대소 관계로 옳은 것은? [4점]<div class='box'>$a = \\sqrt{7} + \\sqrt{6},\\qquad b = \\sqrt{7} + 2,\\qquad c = 3 + \\sqrt{6}$</div>",
    "choices": [
      "$a < b < c$",
      "$a < c < b$",
      "$b < c < a$",
      "$b < a < c$",
      "$c < a < b$"
    ],
    "answer": "④",
    "solution": "$a$와 $b$를 비교하면 $a - b = (\\sqrt{7} + \\sqrt{6}) - (\\sqrt{7} + 2) = \\sqrt{6} - 2 > 0$이므로 $b < a$이다.\n$a$와 $c$를 비교하면 $c - a = (3 + \\sqrt{6}) - (\\sqrt{7} + \\sqrt{6}) = 3 - \\sqrt{7} > 0$이므로 $a < c$이다.\n따라서 $b < a < c$이다.",
    "questionPlan": {
      "reason": "세 무리수 대소 비교 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 수씩 짝지어 차의 부호를 판정함으로써 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통 항이 있는 세 무리수의 대소 비교",
    "primaryMethod": "$a, b$에서 공통 항 $\\sqrt{7}$을, $a, c$에서 공통 항 $\\sqrt{6}$을 빼서 크기를 비교한다.",
    "decisiveStep": "$\\sqrt{6} > 2$에서 $b < a$, $3 > \\sqrt{7}$에서 $a < c$임을 연결하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": null,
    "templateKey": null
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
    "conceptClusterKey": "무리수 정수 부분 조건을 만족하는 수들의 합에서 미지수 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "부등식응용"
    ],
    "content": "다음 두 조건을 모두 만족시키는 $x$의 값들의 합이 $14$일 때, 자연수 $n$의 값은? [5점]<div class='box'>(가) $nx$는 자연수이다.<br>(나) $\\sqrt{nx}$의 정수 부분은 $3$이다.</div>",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "조건 (나)에서 $3 \\le \\sqrt{nx} < 4$이므로 세 변을 제곱하면 $9 \\le nx < 16$이다.\n조건 (가)에 의해 $nx$는 자연수이므로 $nx$의 값은 $9, 10, 11, 12, 13, 14, 15$이다.\n따라서 $x = \\frac{9}{n}, \\frac{10}{n}, \\dots, \\frac{15}{n}$이고, 이 값들의 합은 $\\frac{9 + 10 + 11 + 12 + 13 + 14 + 15}{n} = \\frac{84}{n}$이다.\n$\\frac{84}{n} = 14$에서 $n = 6$이다.",
    "questionPlan": {
      "reason": "조건 추론 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 범위의 자연수 나열과 합 방정식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 부분 조건을 만족하는 수의 합으로 계수 구하기",
    "primaryMethod": "정수 부분 조건을 부등식 $9 \\le nx < 16$으로 바꾸어 가능한 $nx$를 모두 구한 뒤 합이 $14$가 되는 $n$을 구한다.",
    "decisiveStep": "$nx = 9, 10, \\dots, 15$의 합 $84$를 $n$으로 나눈 값이 $14$임을 푸는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY",
      "CC_LINEAR_EQUATION"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-006",
    "problemTypeKey": null,
    "templateKey": null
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
    "conceptClusterKey": "넓이가 주어진 세 정사각형 연쇄 도형의 둘레 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "도형둘레",
      "제곱근응용"
    ],
    "content": "다음 그림과 같이 넓이가 각각 $20\\,\\mathrm{cm}^2$, $45\\,\\mathrm{cm}^2$, $80\\,\\mathrm{cm}^2$인 세 정사각형을 왼쪽부터 주어진 순서대로 밑변이 한 직선 위에 놓이도록 빈틈없이 이어 붙여 새로운 도형을 만들었다. 이 도형 전체의 둘레의 길이는? [4점]",
    "choices": [
      "$18\\sqrt{5}\\,\\mathrm{cm}$",
      "$20\\sqrt{5}\\,\\mathrm{cm}$",
      "$22\\sqrt{5}\\,\\mathrm{cm}$",
      "$24\\sqrt{5}\\,\\mathrm{cm}$",
      "$26\\sqrt{5}\\,\\mathrm{cm}$"
    ],
    "answer": "⑤",
    "solution": "세 정사각형의 한 변의 길이는 각각 $c = \\sqrt{20} = 2\\sqrt{5}$, $b = \\sqrt{45} = 3\\sqrt{5}$, $a = \\sqrt{80} = 4\\sqrt{5}$이다.\n도형 전체의 둘레의 길이는 $2(a + b + c) + 2a = 4a + 2b + 2c$이다.\n따라서 $4(4\\sqrt{5}) + 2(3\\sqrt{5}) + 2(2\\sqrt{5}) = 16\\sqrt{5} + 6\\sqrt{5} + 4\\sqrt{5} = 26\\sqrt{5}\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_1학기_중간_중3_유사3_plans/q08-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 정사각형 연쇄 도형의 둘레",
    "primaryMethod": "각 정사각형의 넓이에 제곱근을 취해 변 길이를 구하고 전체 둘레 식 $4a+2b+2c$에 대입한다.",
    "decisiveStep": "세로 단차의 합이 가장 큰 변 $a$와 같음을 이용해 $4a + 2b + 2c = 26\\sqrt{5}$를 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION",
      "CC_GEOMETRIC_PERIMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/21_신흥중_1학기_중간_중3_유사3/q08-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": null,
    "templateKey": null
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
    "conceptClusterKey": "분수 유리화와 분배법칙이 섞인 근호 식 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "분배법칙"
    ],
    "content": "$\\frac{4\\sqrt{28} - \\sqrt{63}}{\\sqrt{7}} + 3\\sqrt{5}(\\sqrt{5} - 1)$을 계산하면? [4점]",
    "choices": [
      "$10-3\\sqrt{5}$",
      "$20-3\\sqrt{5}$",
      "$26-3\\sqrt{5}$",
      "$20+3\\sqrt{5}$",
      "$26+3\\sqrt{5}$"
    ],
    "answer": "②",
    "solution": "$\\frac{4\\sqrt{28} - \\sqrt{63}}{\\sqrt{7}} = \\frac{8\\sqrt{7} - 3\\sqrt{7}}{\\sqrt{7}} = \\frac{5\\sqrt{7}}{\\sqrt{7}} = 5$이고,\n$3\\sqrt{5}(\\sqrt{5} - 1) = 15 - 3\\sqrt{5}$이다.\n따라서 구하는 값은 $5 + 15 - 3\\sqrt{5} = 20 - 3\\sqrt{5}$이다.",
    "questionPlan": {
      "reason": "근호 사칙연산 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "약분과 분배법칙 전개로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 약분과 분배법칙 근호 계산",
    "primaryMethod": "분자를 $\\sqrt{7}$의 동류항으로 정리해 약분하고 뒤의 식을 분배법칙으로 전개한다.",
    "decisiveStep": "$\\frac{5\\sqrt{7}}{\\sqrt{7}} = 5$와 $15 - 3\\sqrt{5}$를 더해 $20 - 3\\sqrt{5}$를 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION",
      "CC_RADICAL_MIXED_OPERATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-011",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근표와 소수점 짝수 칸 이동을 이용한 두 값의 차",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "소수점이동"
    ],
    "content": "다음 제곱근표의 일부를 이용하여 $\\sqrt{432} - \\sqrt{0.0413}$의 근삿값을 구하면? [3점]<div class='question-table-wrap'><table class='question-table'><tr><th>수</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>4.1</td><td>2.025</td><td>2.027</td><td>2.030</td><td>2.032</td><td>2.035</td></tr><tr><td>4.2</td><td>2.049</td><td>2.052</td><td>2.054</td><td>2.057</td><td>2.059</td></tr><tr><td>4.3</td><td>2.074</td><td>2.076</td><td>2.078</td><td>2.081</td><td>2.083</td></tr><tr><td>4.4</td><td>2.098</td><td>2.100</td><td>2.102</td><td>2.105</td><td>2.107</td></tr></table></div>",
    "choices": [
      "$20.4768$",
      "$20.5668$",
      "$20.5768$",
      "$20.6768$",
      "$20.9832$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{432} = \\sqrt{4.32 \\times 100} = 10\\sqrt{4.32} \\approx 10 \\times 2.078 = 20.78$이고,\n$\\sqrt{0.0413} = \\sqrt{\\frac{4.13}{100}} = \\frac{\\sqrt{4.13}}{10} \\approx \\frac{2.032}{10} = 0.2032$이다.\n따라서 $\\sqrt{432} - \\sqrt{0.0413} \\approx 20.78 - 0.2032 = 20.5768$이다.",
    "questionPlan": {
      "reason": "제곱근표가 HTML로 직접 주어져 추가 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표 조회와 소수 자릿수 맞춤 뺄셈으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표를 이용한 두 제곱근의 차",
    "primaryMethod": "근호 안의 수에서 소수점을 짝수 칸 이동시켜 표의 값을 찾고 차를 계산한다.",
    "decisiveStep": "$20.78 - 0.2032 = 20.5768$을 정확히 계산하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-006",
    "problemTypeKey": null,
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 식의 계산 결과가 유리수가 되도록 하는 미정계수",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리수조건",
      "분배법칙"
    ],
    "content": "$\\sqrt{5}\\left(\\frac{3}{\\sqrt{5}} - \\frac{3\\sqrt{2}}{5}\\right) + \\sqrt{2}\\left(a\\sqrt{5} - \\frac{2}{\\sqrt{2}}\\right)$을 계산한 결과가 유리수가 되도록 하는 유리수 $a$의 값은? [4점]",
    "choices": [
      "$-\\frac{5}{3}$",
      "$-\\frac{3}{5}$",
      "$-\\frac{2}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{3}{5}$"
    ],
    "answer": "⑤",
    "solution": "괄호를 전개하여 정리하면\n$\\left(3 - \\frac{3\\sqrt{10}}{5}\\right) + (a\\sqrt{10} - 2) = 1 + \\left(a - \\frac{3}{5}\\right)\\sqrt{10}$이다.\n이 값이 유리수가 되려면 무리수 부분의 계수가 $0$이어야 하므로 $a - \\frac{3}{5} = 0$, 즉 $a = \\frac{3}{5}$이다.",
    "questionPlan": {
      "reason": "유리수 조건 미정계수 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 후 무리수 부분 계수 소거로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 식이 유리수가 될 조건",
    "primaryMethod": "식을 전개해 유리수 부분과 $\\sqrt{10}$이 포함된 부분으로 나눈 뒤 $\\sqrt{10}$의 계수를 $0$으로 둔다.",
    "decisiveStep": "$a - \\frac{3}{5} = 0$에서 $a = \\frac{3}{5}$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_MIXED_OPERATIONS",
      "CC_RATIONAL_IRRATIONAL_SEPARATION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "다섯 전개식 빈칸 중 가장 작은 수 고르기",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "계수비교"
    ],
    "content": "다음 중 $\\square$ 안에 들어갈 수가 가장 작은 것은? [3점]",
    "choices": [
      "$(x + 5)^2 = x^2 + \\square x + 25$",
      "$(x - 6)^2 = x^2 + \\square x + 36$",
      "$(x + 3)(x - 9) = x^2 + \\square x - 27$",
      "$(3x - 2)(2x + 1) = 6x^2 + \\square x - 2$",
      "$x(x - 4) - (3 + x)(3 - x) = 2x^2 - 4x + \\square$"
    ],
    "answer": "②",
    "solution": "각 식을 전개하여 $\\square$의 값을 구하면 다음과 같다.\n① $(x + 5)^2 = x^2 + 10x + 25$에서 $\\square = 10$\n② $(x - 6)^2 = x^2 - 12x + 36$에서 $\\square = -12$\n③ $(x + 3)(x - 9) = x^2 - 6x - 27$에서 $\\square = -6$\n④ $(3x - 2)(2x + 1) = 6x^2 - x - 2$에서 $\\square = -1$\n⑤ $x^2 - 4x - (9 - x^2) = 2x^2 - 4x - 9$에서 $\\square = -9$\n따라서 가장 작은 수는 ② $-12$이다.",
    "questionPlan": {
      "reason": "전개 계수 비교 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "다섯 식의 전개와 크기 비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 전개 빈칸 최솟값 고르기",
    "primaryMethod": "다섯 식을 각각 전개해 $\\square$에 들어갈 수를 구한 뒤 최솟값을 찾는다.",
    "decisiveStep": "②의 $\\square = -12$가 ⑤의 $-9$보다 작음을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-182",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "켤레 분수 유리화 후 대칭식의 값 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "곱셈공식의변형"
    ],
    "content": "$x = \\frac{1}{4 + \\sqrt{15}}$, $y = \\frac{1}{4 - \\sqrt{15}}$일 때, $x^2 + xy + y^2$의 값은? [4점]",
    "choices": [
      "$60$",
      "$61$",
      "$62$",
      "$63$",
      "$65$"
    ],
    "answer": "④",
    "solution": "분모를 유리화하면 $x = 4 - \\sqrt{15}$, $y = 4 + \\sqrt{15}$이다.\n따라서 $x + y = 8$, $xy = 16 - 15 = 1$이다.\n$x^2 + xy + y^2 = (x + y)^2 - xy = 8^2 - 1 = 63$이다.",
    "questionPlan": {
      "reason": "대칭식 계산 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "유리화와 곱셈 공식 변형으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리화 켤레 수 대칭식 계산",
    "primaryMethod": "분모를 유리화해 $x+y$와 $xy$를 구한 뒤 $(x+y)^2 - xy$에 대입한다.",
    "decisiveStep": "$x+y=8, xy=1$에서 $64 - 1 = 63$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOMINATOR",
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-012",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 이차식이 완전제곱식이 될 조건",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "두 식 $x^2 + ax + 81$, $9x^2 - 24x + b$가 각각 완전제곱식으로 인수분해될 때, 가능한 상수 $a, b$의 값을 모두 바르게 나타낸 것은? [4점]",
    "choices": [
      "$a = \\pm 18$, $b = 16$",
      "$a = \\pm 9$, $b = 16$",
      "$a = \\pm 18$, $b = -16$",
      "$a = 18$, $b = 16$",
      "$a = \\pm 36$, $b = 16$"
    ],
    "answer": "①",
    "solution": "$x^2 + ax + 81 = (x \\pm 9)^2 = x^2 \\pm 18x + 81$이므로 $a = \\pm 18$이다.\n$9x^2 - 24x + b = (3x)^2 - 2 \\cdot 3x \\cdot 4 + 4^2 = (3x - 4)^2$이므로 $b = 16$이다.",
    "questionPlan": {
      "reason": "완전제곱식 조건 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 계수 관계식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 완전제곱식 미정계수 구하기",
    "primaryMethod": "일차항 계수는 부호가 양·음 두 개 가능하고 상수항은 항상 양수임에 유의해 $a, b$를 구한다.",
    "decisiveStep": "$a = \\pm 18$로 두 부호를 모두 챙기고 $b = 4^2 = 16$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_CONDITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-023",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "범위 조건에서 완전제곱식 제곱근 뺄셈 정리",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "완전제곱식"
    ],
    "content": "$-3 < x < 2$일 때, $\\sqrt{x^2 + 6x + 9} - \\sqrt{x^2 - 4x + 4}$를 간단히 하면? [4점]",
    "choices": [
      "$5$",
      "$-5$",
      "$2x + 1$",
      "$2x - 1$",
      "$1 - 2x$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{x^2 + 6x + 9} - \\sqrt{x^2 - 4x + 4} = \\sqrt{(x + 3)^2} - \\sqrt{(x - 2)^2} = |x + 3| - |x - 2|$이다.\n$-3 < x < 2$이므로 $x + 3 > 0$, $x - 2 < 0$이다.\n따라서 $|x + 3| - |x - 2| = (x + 3) - \\{-(x - 2)\\} = x + 3 + x - 2 = 2x + 1$이다.",
    "questionPlan": {
      "reason": "근호 식 정리 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변환과 부호 판별로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "범위 조건 완전제곱식 제곱근 정리",
    "primaryMethod": "근호 안을 완전제곱식으로 바꾼 뒤 $-3 < x < 2$ 조건으로 부호를 판정한다.",
    "decisiveStep": "$-|x-2| = +(x-2)$가 되어 $(x+3) + (x-2) = 2x + 1$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_SIGN_DETERMINATION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "거듭제곱의 차 인수분해를 이용한 약수 판별",
    "category": "인수분해",
    "tags": [
      "인수분해활용",
      "약수판별"
    ],
    "content": "다음 중 $8^4 - 1$의 약수가 아닌 것은? [5점]",
    "choices": [
      "$21$",
      "$25$",
      "$35$",
      "$39$",
      "$65$"
    ],
    "answer": "②",
    "solution": "합차 공식을 적용하면\n$8^4 - 1 = (8^2 + 1)(8^2 - 1) = 65 \\times 63 = (5 \\times 13) \\times (3^2 \\times 7) = 3^2 \\times 5 \\times 7 \\times 13$이다.\n따라서 $21 = 3 \\times 7$, $35 = 5 \\times 7$, $39 = 3 \\times 13$, $65 = 5 \\times 13$은 모두 약수이지만,\n$25 = 5^2$은 소인수 $5$가 한 번만 들어 있으므로 약수가 아니다.",
    "questionPlan": {
      "reason": "수의 인수분해 활용 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합차 공식 분해와 소인수 비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱 차의 인수분해와 약수 판별",
    "primaryMethod": "$8^4 - 1$을 합차 공식으로 인수분해해 소인수분해 결과를 구한 뒤 각 선지를 판별한다.",
    "decisiveStep": "소인수분해 결과 $3^2 \\times 5 \\times 7 \\times 13$에 $5$가 $1$개뿐이므로 $25$가 약수가 아님을 찾는 단계.",
    "crossConceptKeys": [
      "CC_FACTORIZATION_DIFF_SQUARES",
      "CC_PRIME_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-026",
    "problemTypeKey": null,
    "templateKey": null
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
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 이차식의 공통인 인수 찾기",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "공통인수"
    ],
    "content": "다음 두 다항식의 공통인 인수는? [4점]<div class='box'>$5x^2 + 7x - 6,\\qquad 5x^2 - 13x + 6$</div>",
    "choices": [
      "$x + 2$",
      "$x - 2$",
      "$5x + 3$",
      "$x - 3$",
      "$5x - 3$"
    ],
    "answer": "⑤",
    "solution": "$5x^2 + 7x - 6 = (5x - 3)(x + 2)$이고,\n$5x^2 - 13x + 6 = (5x - 3)(x - 2)$이다.\n따라서 두 다항식의 공통인 인수는 $5x - 3$이다.",
    "questionPlan": {
      "reason": "두 다항식 인수분해 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차식 인수분해 비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식의 공통인수 찾기",
    "primaryMethod": "두 이차식을 각각 인수분해하여 공통으로 들어 있는 일차식을 찾는다.",
    "decisiveStep": "두 식 모두 $(5x - 3)$을 인수로 가짐을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_FACTORIZATION_CROSS_METHOD"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "잘못 보고 인수분해한 두 식에서 원래 이차식 복원",
    "category": "인수분해",
    "tags": [
      "인수분해활용",
      "잘못보고푼문제"
    ],
    "content": "지민이와 태호가 $x^2$의 계수가 $1$인 어떤 이차식을 인수분해하는데 지민이는 $x$의 계수를 잘못 보고 $(x - 12)(x + 2)$로 인수분해하였고, 태호는 상수항을 잘못 보고 $(x - 11)(x + 6)$으로 인수분해하였다. 처음 이차식을 바르게 인수분해한 것은? [5점]",
    "choices": [
      "$(x - 8)(x + 3)$",
      "$(x + 8)(x - 3)$",
      "$(x - 12)(x + 2)$",
      "$(x - 6)(x + 4)$",
      "$(x - 24)(x + 1)$"
    ],
    "answer": "①",
    "solution": "지민이는 상수항을 바르게 보았으므로 $(x - 12)(x + 2) = x^2 - 10x - 24$에서 상수항은 $-24$이다.\n태호는 $x$의 계수를 바르게 보았으므로 $(x - 11)(x + 6) = x^2 - 5x - 66$에서 $x$의 계수는 $-5$이다.\n따라서 처음 이차식은 $x^2 - 5x - 24$이고, 이를 바르게 인수분해하면 $(x - 8)(x + 3)$이다.",
    "questionPlan": {
      "reason": "이차식 복원 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 후 계수 조합과 인수분해로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "잘못 보고 인수분해한 이차식 복원",
    "primaryMethod": "두 사람의 식을 각각 전개해 옳게 본 상수항과 일차항 계수를 조합한 뒤 인수분해한다.",
    "decisiveStep": "$x^2 - 5x - 24 = (x - 8)(x + 3)$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULAS",
      "CC_FACTORIZATION_CROSS_METHOD"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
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
    "conceptClusterKey": "대수 막대 타일 넓이 합 인수분해를 이용한 직사각형 둘레",
    "category": "인수분해",
    "tags": [
      "도형활용",
      "인수분해"
    ],
    "content": "다음 그림과 같이 넓이가 $x^2$인 정사각형 $2$개, 두 변의 길이가 $x$와 $1$인 직사각형 $7$개, 넓이가 $1$인 정사각형 $6$개(총 $15$개)를 그림의 배열대로 겹치지 않게 빈틈없이 이어 붙여 하나의 새로운 직사각형을 만들 때, 이 직사각형의 둘레의 길이는? [4점]",
    "choices": [
      "$3x + 5$",
      "$4x + 8$",
      "$6x + 10$",
      "$6x + 8$",
      "$2x^2 + 7x + 6$"
    ],
    "answer": "③",
    "solution": "모든 조각의 넓이의 합은 $2x^2 + 7x + 6$이다.\n이를 인수분해하면 $2x^2 + 7x + 6 = (2x + 3)(x + 2)$이므로 새로 만든 직사각형의 가로와 세로의 길이는 각각 $2x + 3$, $x + 2$이다.\n따라서 직사각형의 둘레의 길이는 $2\\{(2x + 3) + (x + 2)\\} = 2(3x + 5) = 6x + 10$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_신흥중_1학기_중간_중3_유사3_plans/q19-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대수 타일 직사각형의 둘레",
    "primaryMethod": "전체 넓이 $2x^2 + 7x + 6$을 인수분해하여 직사각형의 가로와 세로 길이를 구한 뒤 둘레를 계산한다.",
    "decisiveStep": "$(2x + 3)(x + 2)$로 인수분해해 둘레 $2(3x+5) = 6x + 10$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_FACTORIZATION_CROSS_METHOD",
      "CC_GEOMETRIC_PERIMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/21_신흥중_1학기_중간_중3_유사3/q19-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-022",
    "problemTypeKey": null,
    "templateKey": null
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
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 대입 시 이항 후 제곱을 이용한 식의 값",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "식의값",
      "곱셈공식"
    ],
    "content": "$x = \\sqrt{13} - 4$일 때, $x^2 + 8x + 7$의 값은? [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$2$",
      "$4$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$-4$를 이항하면 $x + 4 = \\sqrt{13}$이다.\n양변을 제곱하면 $x^2 + 8x + 16 = 13$이므로 $x^2 + 8x = -3$이다.\n따라서 $x^2 + 8x + 7 = -3 + 7 = 4$이다.",
    "questionPlan": {
      "reason": "식의 값 계산 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이항 후 양변 제곱으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항 후 제곱을 이용한 이차식의 값",
    "primaryMethod": "유리수 $-4$를 좌변으로 이항하여 근호만 남긴 뒤 양변을 제곱해 $x^2 + 8x$를 구한다.",
    "decisiveStep": "$x^2 + 8x = -3$을 얻고 $+7$을 더해 $4$를 구하는 단계.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
    "templateKey": null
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
    "conceptClusterKey": "두 무리수의 정수 부분과 소수 부분 차 서술형",
    "category": "제곱근과 실수",
    "tags": [
      "서술형",
      "정수부분",
      "소수부분"
    ],
    "content": "[서술형 1] $\\sqrt{21} - 2$의 정수 부분을 $a$, $8 - \\sqrt{15}$의 소수 부분을 $b$라 할 때, $a - b$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$\\sqrt{15} - 2$",
    "solution": "$4 < \\sqrt{21} < 5$이므로 $2 < \\sqrt{21} - 2 < 3$이다. 따라서 정수 부분은 $a = 2$이다.\n$3 < \\sqrt{15} < 4$이므로 $-4 < -\\sqrt{15} < -3$, 즉 $4 < 8 - \\sqrt{15} < 5$이다.\n따라서 $8 - \\sqrt{15}$의 정수 부분은 $4$이고, 소수 부분은 $b = (8 - \\sqrt{15}) - 4 = 4 - \\sqrt{15}$이다.\n그러므로 $a - b = 2 - (4 - \\sqrt{15}) = \\sqrt{15} - 2$이다.",
    "questionPlan": {
      "reason": "정수·소수 부분 서술형 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 범위 추정과 뺄셈 정리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리수의 정수·소수 부분 차 서술형",
    "primaryMethod": "각 무리수의 범위를 부등식으로 구해 정수 부분을 찾고, 소수 부분 $b$를 구해 $a-b$를 계산한다.",
    "decisiveStep": "$8 - \\sqrt{15}$의 정수 부분이 $4$이므로 $b = 4 - \\sqrt{15}$임을 구하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-006",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "두 정사각형의 둘레 합과 넓이 합 조건으로 둘레 곱 구하기 서술형",
    "category": "다항식의 곱셈",
    "tags": [
      "서술형",
      "곱셈공식의변형",
      "도형활용"
    ],
    "content": "[서술형 2] 한 변의 길이가 각각 $x, y$인 두 정사각형이 있다. 두 정사각형의 둘레의 길이의 합이 $56$이고 넓이의 합이 $106$일 때, 두 정사각형의 둘레의 길이의 곱을 구하시오. [7점]",
    "choices": [],
    "answer": "$720$",
    "solution": "두 정사각형의 둘레의 길이의 합이 $56$이므로 $4x + 4y = 56$, 즉 $x + y = 14$이다.\n넓이의 합이 $106$이므로 $x^2 + y^2 = 106$이다.\n곱셈 공식 $(x + y)^2 = x^2 + 2xy + y^2$에서 $14^2 = 106 + 2xy$, 즉 $196 = 106 + 2xy$이므로 $2xy = 90$, $xy = 45$이다.\n따라서 두 정사각형의 둘레의 길이의 곱은 $(4x)(4y) = 16xy = 16 \\times 45 = 720$이다.",
    "questionPlan": {
      "reason": "곱셈 공식 변형 도형 서술형 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭식 변형과 둘레 곱 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정사각형 둘레 합·넓이 합에서 둘레 곱 서술형",
    "primaryMethod": "$x+y=14$와 $x^2+y^2=106$에서 $xy$를 구한 뒤 $(4x)(4y) = 16xy$를 계산한다.",
    "decisiveStep": "구하는 값이 $xy$가 아니라 둘레의 곱 $16xy$임을 확인해 $720$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [
      "COND_POSITIVE_GEOM"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-020",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해 계수의 최댓값·최솟값 응용 서술형",
    "category": "인수분해",
    "tags": [
      "서술형",
      "이차식인수분해"
    ],
    "content": "[서술형 3] $x$에 대한 이차식 $x^2 + kx - 18$이 $(x + a)(x + b)$로 인수분해될 때, 정수 $k$가 될 수 있는 가장 큰 값을 $M$, 가장 작은 값을 $m$이라 하자. 이때 $M^2 - m$의 값을 구하시오. (단, $a, b$는 정수이다.) [6점]",
    "choices": [],
    "answer": "$306$",
    "solution": "$x^2 + kx - 18 = (x + a)(x + b) = x^2 + (a + b)x + ab$이므로 $ab = -18$, $k = a + b$이다.\n곱해서 $-18$이 되는 두 정수 $(a, b)$의 순서쌍은 $(-1, 18), (1, -18), (-2, 9), (2, -9), (-3, 6), (3, -6)$ 등이므로\n$k = a + b$의 값은 $\\pm 17, \\pm 7, \\pm 3$이다.\n따라서 $M = 17$, $m = -17$이므로 $M^2 - m = 17^2 - (-17) = 289 + 17 = 306$이다.",
    "questionPlan": {
      "reason": "인수분해 정수 조건 서술형 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "상수항의 약수 쌍 나열과 최대·최소 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식 일차항 계수 최대·최소 서술형",
    "primaryMethod": "곱이 $-18$인 두 정수 쌍을 모두 찾아 $k = a+b$의 최댓값 $M$과 최솟값 $m$을 구한다.",
    "decisiveStep": "$M=17, m=-17$에서 $M^2 - m = 289 + 17 = 306$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_FACTORIZATION_CROSS_METHOD",
      "CC_INTEGER_DIVISOR_PAIRS"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
  }
];
