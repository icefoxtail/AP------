window.examTitle = "19_왕운중_1학기_기말_중3_유사3";
window.examDisplayTitle = "2019 왕운중 1학기 기말고사 중3 수학 유사3";
window.examMeta = {
  "stem": "19_왕운중_1학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1final/19_왕운중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 24,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    2,
    5,
    4,
    5,
    5,
    2,
    3,
    3,
    1,
    1,
    4,
    3,
    1,
    2,
    5,
    4,
    2,
    1,
    4
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q01",
    "sourceQuestionNo": 1,
    "displayNo": 1,
    "sourceOrdinal": 1,
    "points": 3.5,
    "score": 3.5,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "〈보기〉 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "식 정리",
      "판별"
    ],
    "content": "다음 〈보기〉 중 $x$에 대한 이차방정식이 <u>아닌</u> 것만을 있는 대로 고른 것은? [3.5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $x(x + 2) = x^2 - 3$<br>\nㄴ. $3x^2 - 2x = 2x^2 + 5$<br>\nㄷ. $(x - 1)^2 = 4 - x$<br>\nㄹ. $x^2 - 5x + 6$<br>\nㅁ. $2x(x + 1) = 2x^2 - 4x + 7$\n</div>",
    "choices": [
      "ㄱ, ㄹ",
      "ㄹ, ㅁ",
      "ㄱ, ㄹ, ㅁ",
      "ㄱ, ㅁ",
      "ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "각 식을 정리하면 다음과 같다.\nㄱ. $x^2 + 2x = x^2 - 3 \\implies 2x + 3 = 0$이므로 일차방정식이다.\nㄴ. $x^2 - 2x - 5 = 0$이므로 이차방정식이다.\nㄷ. $x^2 - 2x + 1 = 4 - x \\implies x^2 - x - 3 = 0$이므로 이차방정식이다.\nㄹ. 등호가 없으므로 방정식이 아니라 다항식이다.\nㅁ. $2x^2 + 2x = 2x^2 - 4x + 7 \\implies 6x - 7 = 0$이므로 일차방정식이다.\n따라서 이차방정식이 아닌 것은 ㄱ, ㄹ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "전개·이항 후 이차항 소거 및 등호 유무로 이차방정식 아닌 것을 고르는 문항",
    "primaryMethod": "이항하여 ax^2+bx+c=0 꼴 판별",
    "decisiveStep": "ㄱ, ㅁ의 이차항 소거 및 ㄹ의 다항식 구분",
    "crossConceptKeys": [],
    "conditionKeys": [
      "보기 조합"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-029",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q02",
    "sourceQuestionNo": 2,
    "displayNo": 2,
    "sourceOrdinal": 2,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주어진 집합에서 이차방정식의 해 찾기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "집합의 원소",
      "해 구하기"
    ],
    "content": "다섯 수 $-1,0,1,2,3$ 중에서 이차방정식 $x^2+2x-8=0$의 해를 모두 고른 것은? [4점]",
    "choices": [
      "$-4$",
      "$2$",
      "$1, \\; 2$",
      "$-4, \\; 2$",
      "$-2, \\; 4$"
    ],
    "answer": "②",
    "solution": "$x^2 + 2x - 8 = 0$의 좌변을 인수분해하면\n$(x + 4)(x - 2) = 0$\n$x = -4$ 또는 $x = 2$\n그런데 $x$의 값은 $-1, \\; 0, \\; 1, \\; 2, \\; 3$ 중 하나이므로 구하는 해는 $2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "인수분해 후 주어진 x의 값 범위 안의 해만 선택하는 문항",
    "primaryMethod": "인수분해 후 범위 제한 적용",
    "decisiveStep": "-4 제외하고 2만 선택",
    "crossConceptKeys": [],
    "conditionKeys": [
      "변역 제한"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q03",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 갖는 이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근",
      "완전제곱식"
    ],
    "content": "다음 중 중근을 갖는 이차방정식은? [4점]",
    "choices": [
      "$9x^2 = 16$",
      "$(x - 2)(x + 2) = 0$",
      "$x(x + 6) = 9$",
      "$x^2 + 4x - 4 = 0$",
      "$4x^2 - 20x + 25 = 0$"
    ],
    "answer": "⑤",
    "solution": "중근을 가지려면 우변이 $0$일 때 좌변이 완전제곱식 꼴이어야 한다.\n$4x^2 - 20x + 25 = (2x - 5)^2 = 0$이므로 $x = \\dfrac{5}{2}$를 중근으로 갖는다.\n나머지 방정식은 모두 서로 다른 두 근을 갖는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "좌변이 완전제곱식이 되는 이차방정식을 판별하는 기본 문항",
    "primaryMethod": "완전제곱식 판별",
    "decisiveStep": "(2x-5)^2=0 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "보기 판별"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q04",
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근 풀이 과정의 오류 지점 찾기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "제곱근 풀이",
      "오류 찾기"
    ],
    "content": "다음은 제곱근을 이용하여 $3(x + 2)^2 - 24 = 0$의 해를 구하는 과정이다. 처음으로 <u>잘못된</u> 부분은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n$3(x + 2)^2 - 24 = 0$<br>\n(가) $3(x + 2)^2 = 24$<br>\n(나) $(x + 2)^2 = 8$<br>\n(다) $x + 2 = \\pm 2\\sqrt{2}$<br>\n(라) $x = 2 \\pm 2\\sqrt{2}$<br>\n(마) $x = 2 + 2\\sqrt{2}$ 또는 $x = 2 - 2\\sqrt{2}$\n</div>",
    "choices": [
      "(가)",
      "(나)",
      "(다)",
      "(라)",
      "(마)"
    ],
    "answer": "④",
    "solution": "(다)에서 $x + 2 = \\pm 2\\sqrt{2}$의 좌변 $+2$를 우변으로 이항하면 부호가 바뀌어\n$x = -2 \\pm 2\\sqrt{2}$가 되어야 한다.\n따라서 처음으로 잘못된 부분은 (라)이므로 정답은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "제곱근 풀이 중 이항 부호 오류 지점을 찾는 문항",
    "primaryMethod": "단계별 등식 변형 검증",
    "decisiveStep": "(다)→(라) 이항 시 +2 부호 변경 누락 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "오류 탐색"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-033",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q05",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식 유도 과정 빈칸 식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식 유도",
      "완전제곱식"
    ],
    "content": "다음은 이차방정식의 근의 공식을 유도하는 과정이다. (가)~(마)에 들어갈 식으로 옳지 <u>않은</u> 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\n$ax^2 + bx + c = 0$ ($a \\neq 0$, $b^2-4ac\\ge 0$)의 양변을 $a$로 나누면<br>\n$x^2 + \\dfrac{b}{a}x + \\dfrac{c}{a} = 0$<br>\n$x^2 + \\dfrac{b}{a}x = \\text{(가)}$<br>\n$x^2 + \\dfrac{b}{a}x + \\text{(나)} = \\text{(가)} + \\text{(나)}$<br>\n$(x + \\text{(다)})^2 = \\text{(라)}$<br>\n$x + \\dfrac{b}{2a} = \\pm\\sqrt{\\text{(라)}}$<br>\n$\\therefore x = \\text{(마)}$\n</div>",
    "choices": [
      "(다) $\\dfrac{b}{2a}$",
      "(라) $\\dfrac{b^2 - 4ac}{4a^2}$",
      "(나) $\\dfrac{b^2}{4a^2}$",
      "(가) $-\\dfrac{c}{a}$",
      "(마) $\\dfrac{b \\pm \\sqrt{b^2 - 4ac}}{2a}$"
    ],
    "answer": "⑤",
    "solution": "상수항을 이항하면 (가)는 $-\\dfrac{c}{a}$이다.\n양변에 더하는 수 (나)는 $\\left(\\dfrac{b}{2a}\\right)^2 = \\dfrac{b^2}{4a^2}$이다.\n좌변을 인수분해하면 (다)는 $\\dfrac{b}{2a}$이고, 우변을 통분하면 (라)는 $\\dfrac{b^2 - 4ac}{4a^2}$이다.\n마지막으로 $\\dfrac{b}{2a}$를 이항하면 (마)는 $\\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$가 되어야 한다.\n따라서 옳지 않은 것은 (마)이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "근의 공식 유도 과정에서 각 빈칸의 정확한 식을 검증하는 문항",
    "primaryMethod": "완전제곱식 유도 과정 점검",
    "decisiveStep": "(마)의 분자 부호 -b 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "빈칸 정오"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-034",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q06",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식의 근을 이용한 식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 정의",
      "식의 값"
    ],
    "content": "$\\dfrac{1}{2}x^2 - \\dfrac{3}{2}x - 5 = 0$의 두 근 중 작은 근을 $p$라 하고, $3x^2 - 7x - 2 = 0$의 한 근을 $q$라 할 때, $p(3q^2 - 7q + 3)$의 값은? [4점]",
    "choices": [
      "$25$",
      "$10$",
      "$2$",
      "$-2$",
      "$-10$"
    ],
    "answer": "⑤",
    "solution": "$\\dfrac{1}{2}x^2 - \\dfrac{3}{2}x - 5 = 0$의 양변에 $2$를 곱하면\n$x^2 - 3x - 10 = 0$\n$(x - 5)(x + 2) = 0$이므로 $x = 5$ 또는 $x = -2$이다.\n두 근 중 작은 근은 $p = -2$이다.\n또 $q$가 $3x^2 - 7x - 2 = 0$의 한 근이므로 $3q^2 - 7q - 2 = 0$, 즉 $3q^2 - 7q = 2$이다.\n따라서 $p(3q^2 - 7q + 3) = -2(2 + 3) = -10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "한 방정식에서 p를 구하고 다른 방정식의 대입 항등식으로 식의 값을 구하는 문항",
    "primaryMethod": "인수분해 및 근 대입 치환",
    "decisiveStep": "3q^2-7q=2를 직접 대입",
    "crossConceptKeys": [],
    "conditionKeys": [
      "두 근 비교"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q07",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "소수 계수 이차방정식의 근의 공식 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "소수 계수",
      "근의 공식"
    ],
    "content": "이차방정식 $0.2x^2 - 0.6x - 0.4 = 0$의 해는? [4점]",
    "choices": [
      "$x = \\dfrac{3 \\pm \\sqrt{17}}{4}$",
      "$x = \\dfrac{3 \\pm \\sqrt{17}}{2}$",
      "$x = \\dfrac{3 \\pm \\sqrt{13}}{2}$",
      "$x = \\dfrac{-3 \\pm \\sqrt{17}}{2}$",
      "$x = 3 \\pm \\sqrt{17}$"
    ],
    "answer": "②",
    "solution": "양변에 $10$을 곱하면 $2x^2 - 6x - 4 = 0$이고, 양변을 $2$로 나누면\n$x^2 - 3x - 2 = 0$이다.\n근의 공식을 이용하면\n$x = \\dfrac{-(-3) \\pm \\sqrt{(-3)^2 - 4 \\cdot 1 \\cdot (-2)}}{2 \\cdot 1} = \\dfrac{3 \\pm \\sqrt{17}}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "소수 계수를 정수로 정리한 뒤 근의 공식을 적용하는 문항",
    "primaryMethod": "10을 곱하고 약분한 뒤 근의 공식 적용",
    "decisiveStep": "x^2-3x-2=0에 근의 공식 대입",
    "crossConceptKeys": [],
    "conditionKeys": [
      "계수 정수화"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q08",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "최고차항 계수와 두 근이 주어진 이차방정식 계수 연산",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "두 근이 주어질 때",
      "미정계수"
    ],
    "content": "이차방정식 $ax^2 + bx - c = 0$은 최고차항의 계수가 $3$이고, 두 근이 $-2, \\; 4$인 이차방정식이다. 이때 $a - b + c$의 값은? (단, $a, b, c$는 상수) [4점]",
    "choices": [
      "$21$",
      "$27$",
      "$33$",
      "$39$",
      "$45$"
    ],
    "answer": "③",
    "solution": "최고차항의 계수가 $3$이고 두 근이 $-2, \\; 4$인 이차방정식은\n$3(x + 2)(x - 4) = 0$\n$3(x^2 - 2x - 8) = 0$\n$3x^2 - 6x - 24 = 0$\n이를 $ax^2 + bx - c = 0$과 비교하면 $a = 3, \\; b = -6, \\; c = 24$이다.\n따라서 $a - b + c = 3 - (-6) + 24 = 33$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 근과 최고차항 계수로 식을 전개해 상수항 부호(-c)에 유의하며 계수를 구하는 문항",
    "primaryMethod": "a(x-α)(x-β)=0 전개 비교",
    "decisiveStep": "-c=-24에서 c=24 결정",
    "crossConceptKeys": [],
    "conditionKeys": [
      "계수 부호 주의"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-032",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q09",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근의 비가 주어질 때 이차방정식 계수 사이의 관계식",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "두 근의 비",
      "계수 관계식"
    ],
    "content": "이차방정식 $ax^2 + bx + c = 0$의 두 근의 비가 $3 : 4$일 때, $a, b, c$ 사이의 관계식으로 옳은 것은? (단, $a \\neq 0$) [4.5점]",
    "choices": [
      "$b^2 = 12ac$",
      "$49b^2 = 12ac$",
      "$12b^2 = 49ac$",
      "$6b^2 = 49ac$",
      "$7b^2 = 12ac$"
    ],
    "answer": "③",
    "solution": "두 근의 비가 $3 : 4$이므로 두 근을 $3k, \\; 4k$ ($k \\neq 0$)라고 놓자.\n최고차항의 계수가 $a$이고 두 근이 $3k, \\; 4k$인 이차방정식은\n$a(x - 3k)(x - 4k) = 0$\n$ax^2 - 7akx + 12ak^2 = 0$\n주어진 식 $ax^2 + bx + c = 0$과 비교하면\n$b = -7ak$, $c = 12ak^2$이다.\n첫째 식에서 $k = -\\dfrac{b}{7a}$이므로 이를 둘째 식에 대입하면\n$c = 12a\\left(-\\dfrac{b}{7a}\\right)^2 = \\dfrac{12b^2}{49a}$\n양변에 $49a$를 곱하면 $12b^2 = 49ac$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "두 근을 3k, 4k로 놓고 인수분해 식 전개 후 매개변수 k를 소거하는 상 난도 문항",
    "primaryMethod": "두 근 3k, 4k 설정 후 전개 및 k 소거",
    "decisiveStep": "k=-b/(7a)를 c=12ak^2에 대입",
    "crossConceptKeys": [],
    "conditionKeys": [
      "매개변수 소거"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-031",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "원의 반지름 증가와 넓이 증가량 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "원의 넓이",
      "동심원"
    ],
    "content": "그림과 같이 반지름의 길이가 $5\\text{ cm}$인 원에서 반지름의 길이를 $x\\text{ cm}$만큼 늘였더니 넓이가 $39\\pi\\text{ cm}^2$만큼 더 늘었다. 이때 $x$의 값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "①",
    "solution": "반지름이 $(5 + x)\\text{ cm}$인 원의 넓이에서 원래 원의 넓이를 뺀 값이 $39\\pi\\text{ cm}^2$이므로\n$\\pi(5 + x)^2 - \\pi \\cdot 5^2 = 39\\pi$\n양변을 $\\pi$로 나누면\n$(5 + x)^2 - 25 = 39$\n$(5 + x)^2 = 64$\n$x > 0$이므로 $5 + x = 8$, 따라서 $x = 3$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_1학기_기말_중3_유사3_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "동심원의 넓이 차를 이용해 이차방정식을 세우는 기본 활용 문항",
    "primaryMethod": "늘어난 넓이 = 큰 원 - 작은 원",
    "decisiveStep": "(5+x)^2 = 64에서 양수 해 선택",
    "crossConceptKeys": [],
    "conditionKeys": [
      "동심원"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "image": "assets/images/19_왕운중_1학기_기말_중3_유사3/q10-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 3.5,
    "score": 3.5,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "볼록한 방향에 따른 이차함수 그래프 찾기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "아래로 볼록",
      "이차항 계수의 부호"
    ],
    "content": "다음 이차함수 중 그래프가 아래로 볼록한 것은? [3.5점]",
    "choices": [
      "$y = \\dfrac{2}{3}(x + 1)^2 - 4$",
      "$y = -x^2 + 3$",
      "$y = -5(x + 3)^2$",
      "$y = -\\dfrac{1}{4}(x - 2)^2 + 1$",
      "$y = -2x^2$"
    ],
    "answer": "①",
    "solution": "이차함수 $y = a(x - p)^2 + q$의 그래프는 $a > 0$일 때 아래로 볼록하다.\n이차항의 계수가 양수인 것은 $y = \\dfrac{2}{3}(x + 1)^2 - 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.96,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "이차항 계수의 부호로 포물선의 볼록 방향을 판별하는 기본 문항",
    "primaryMethod": "a > 0 판별",
    "decisiveStep": "이차항 계수 2/3 > 0 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "계수 부호"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "식 정리를 통한 이차함수 여부 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "뜻",
      "식 정리"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수인 것은? [4점]",
    "choices": [
      "$y = x^2 - (x + 2)^2$",
      "$y = \\dfrac{4}{x^2}$",
      "$y = x(x^2 - 1)$",
      "$y = 2x^2 - (x - 1)^2$",
      "$y = 3x - 5$"
    ],
    "answer": "④",
    "solution": "각 식의 우변을 정리하면 다음과 같다.\n$y = 2x^2 - (x^2 - 2x + 1) = x^2 + 2x - 1$이므로 이차함수이다.\n나머지 식은 각각 일차함수($y = -4x - 4$, $y = 3x - 5$), 분수함수($y = \\dfrac{4}{x^2}$), 삼차함수($y = x^3 - x$)이므로 이차함수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "우변 전개 후 x^2항이 살아남는 식을 찾는 문항",
    "primaryMethod": "우변 전개하여 y=ax^2+bx+c (a≠0) 확인",
    "decisiveStep": "2x^2 - x^2 = x^2 소거되지 않음 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "식 정리"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "특정 사분면 미통과 조건을 만족하는 이차항 계수 범위",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "사분면 조건",
      "y절편"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$는 $x = -2$일 때 최댓값이 $8$이다. 이 함수의 그래프가 제$1$사분면을 지나지 않을 때, 상수 $a$의 값의 범위는? [4점]",
    "choices": [
      "$-2 \\le a < 0$",
      "$a < -2$",
      "$a \\le -2$",
      "$a \\le -4$",
      "$a \\ge -2$"
    ],
    "answer": "③",
    "solution": "$x = -2$일 때 최댓값이 $8$이므로 그래프는 위로 볼록($a < 0$)하고 꼭짓점은 $(-2, 8)$이다.\n따라서 식을 $y = a(x + 2)^2 + 8$로 놓을 수 있다.\n꼭짓점 $(-2, 8)$이 제$2$사분면 위에 있으므로, 이 그래프가 제$1$사분면을 지나지 않으려면 $y$절편이 $0$ 이하이어야 한다.\n$x = 0$일 때 $y = 4a + 8 \\le 0$\n$4a \\le -8 \\implies a \\le -2$\n이는 $a < 0$을 만족하므로 구하는 상수 $a$의 값의 범위는 $a \\le -2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "최댓값 조건에서 a<0을 얻고 제1사분면 미통과 조건으로 y절편 ≤ 0 등호 포함 여부를 판별하는 상 난도 문항",
    "primaryMethod": "표준형 설정 및 y절편 ≤ 0 부등식 풀이",
    "decisiveStep": "원점을 지날 때(y(0)=0)도 제1사분면을 지나지 않으므로 등호 포함",
    "crossConceptKeys": [],
    "conditionKeys": [
      "제1사분면 미통과",
      "경계 등호"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 4.5,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값·최솟값이 주어진 이차함수의 상수항 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값",
      "표준형"
    ],
    "content": "이차함수 $y = 2x^2 - 8x + k$의 최솟값이 $3$일 때, 상수 $k$의 값은? [4.5점]",
    "choices": [
      "$11$",
      "$7$",
      "$5$",
      "$-1$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "$y = 2x^2 - 8x + k$를 표준형으로 고치면\n$y = 2(x^2 - 4x + 4 - 4) + k = 2(x - 2)^2 - 8 + k$\n이차함수의 최솟값이 $3$이므로 $-8 + k = 3$\n따라서 $k = 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "표준형 변형을 통해 최솟값으로부터 상수항 k를 구하는 기본 문항",
    "primaryMethod": "완전제곱식 변형 후 꼭짓점 y좌표 비교",
    "decisiveStep": "-8+k=3에서 k=11 도출",
    "crossConceptKeys": [],
    "conditionKeys": [
      "최솟값"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선과 직선의 교점과 원점으로 이루어진 삼각형 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "일차함수",
      "삼각형의 넓이"
    ],
    "content": "그림과 같이 이차함수 $y = x^2$의 그래프와 일차함수 $y = x + 6$의 그래프가 두 점 $\\mathrm{A, B}$에서 만날 때, $\\triangle\\mathrm{AOB}$의 넓이는? (단, $\\mathrm{O}$는 원점) [4점]",
    "choices": [
      "$18$",
      "$15$",
      "$12$",
      "$10$",
      "$8$"
    ],
    "answer": "②",
    "solution": "두 그래프의 교점 $\\mathrm{A, B}$의 $x$좌표를 구하기 위해 연립하면\n$x^2 = x + 6 \\implies x^2 - x - 6 = 0$\n$(x + 2)(x - 3) = 0 \\implies x = -2$ 또는 $x = 3$\n따라서 두 교점의 좌표는 $\\mathrm{A}(-2, 4), \\; \\mathrm{B}(3, 9)$이다.\n직선 $y = x + 6$이 $y$축과 만나는 점을 $\\mathrm{C}$라고 하면 $\\mathrm{C}(0, 6)$이므로 $\\overline{\\mathrm{OC}} = 6$이다.\n$\\triangle\\mathrm{AOB} = \\triangle\\mathrm{AOC} + \\triangle\\mathrm{BOC}$\n$= \\dfrac{1}{2} \\times 6 \\times 2 + \\dfrac{1}{2} \\times 6 \\times 3 = 6 + 9 = 15$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "19_왕운중_1학기_기말_중3_유사3_plans/q15-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "포물선과 직선의 두 교점을 구하고 y절편으로 삼각형을 분할해 넓이를 구하는 문항",
    "primaryMethod": "연립방정식으로 교점 구하기 및 y축 분할 넓이 합",
    "decisiveStep": "y절편 (0,6) 기준 두 삼각형 넓이 합산",
    "crossConceptKeys": [
      "M3-03-QUADRATIC_EQUATION"
    ],
    "conditionKeys": [
      "원점 삼각형"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/19_왕운중_1학기_기말_중3_유사3/q15-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "여러 y=ax^2 그래프의 볼록 방향·폭·대칭·축 비교",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "y=ax^2",
      "그래프의 성질"
    ],
    "content": "다음 이차함수들의 그래프에 대한 설명으로 옳은 것은? [4점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $y = \\dfrac{1}{4}x^2$ &nbsp;&nbsp; ㄴ. $y = -\\dfrac{1}{3}x^2$ &nbsp;&nbsp; ㄷ. $y = 3x^2$<br>\nㄹ. $y = -3x^2$ &nbsp;&nbsp; ㅁ. $y = \\dfrac{5}{2}x^2$ &nbsp;&nbsp; ㅂ. $y = -5x^2$\n</div>",
    "choices": [
      "아래로 볼록한 것은 ㄴ, ㄹ, ㅂ이다.",
      "그래프의 폭이 가장 좁은 것은 ㅁ이다.",
      "$y$축에 서로 대칭인 것은 ㄷ과 ㄹ이다.",
      "그래프는 모두 원점을 지나고, 축은 모두 $x$축이다.",
      "그래프의 폭이 가장 넓은 것은 ㄱ이다."
    ],
    "answer": "⑤",
    "solution": "① 틀리다. 아래로 볼록한 것은 이차항의 계수가 양수인 ㄱ, ㄷ, ㅁ이다.\n② 틀리다. 이차항 계수의 절댓값이 가장 큰 ㅂ의 폭이 가장 좁다.\n③ 틀리다. ㄷ과 ㄹ은 $x$축에 대하여 대칭이다.\n④ 틀리다. 모두 원점을 지나지만 축은 $y$축이다.\n⑤ 옳다. ㄱ은 이차항 계수의 절댓값이 $\\dfrac{1}{4}$로 가장 작으므로 폭이 가장 넓다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "6개의 y=ax^2 그래프의 볼록성, 폭, 대칭, 축의 성질을 비교하는 문항",
    "primaryMethod": "계수의 부호 및 절댓값 비교",
    "decisiveStep": "|a|가 가장 작은 ㄱ(1/4)이 폭이 가장 넓음 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "6개 함수 비교"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일반형 이차함수의 그래프 성질 정오 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "일반형",
      "성질"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$ ($a \\neq 0$)의 그래프에 대한 설명 중 옳지 <u>않은</u> 것은? [4점]",
    "choices": [
      "축의 방정식은 $x = -\\dfrac{b}{2a}$이다.",
      "$a$의 부호에 따라 아래로 볼록과 위로 볼록이 결정된다.",
      "$y$축과 점 $(0, c)$에서 만난다.",
      "$b = 0$이면 꼭짓점은 항상 원점 $(0, 0)$이다.",
      "$|a|$의 값이 클수록 그래프의 폭이 좁아진다."
    ],
    "answer": "④",
    "solution": "$b = 0$이면 식은 $y = ax^2 + c$이므로 꼭짓점의 좌표는 $(0, c)$이다.\n$c \\neq 0$이면 꼭짓점은 원점이 아니므로 $b = 0$이라고 해서 꼭짓점이 항상 원점인 것은 아니다.\n나머지 설명은 모두 옳다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "일반형 이차함수에서 각 계수의 역할을 정확히 아는지 점검하는 문항",
    "primaryMethod": "계수별 기하적 의미 판별",
    "decisiveStep": "b=0일 때 꼭짓점은 (0, c)임을 확인",
    "crossConceptKeys": [],
    "conditionKeys": [
      "정오 판별"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "일차함수 그래프에서 얻은 계수 부호로 이차함수 개형 판별",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "일차함수",
      "계수의 부호"
    ],
    "content": "다음 그림은 일차함수 $y = ax + b$의 그래프이다. 이때 이차함수 $y = ax^2 + bx + ab$의 그래프에 대한 설명으로 옳은 것은? [4점]",
    "choices": [
      "축의 방정식 $x = -\\dfrac{b}{2a}$에서 $-\\dfrac{b}{2a} < 0$이다.",
      "아래로 볼록하고 꼭짓점이 제$4$사분면에 있다.",
      "그래프는 제$1, 2$사분면만 지난다.",
      "위로 볼록하고 꼭짓점이 제$2$사분면에 있다.",
      "아래로 볼록하고 $y$축과의 교점이 $x$축 위에 있다."
    ],
    "answer": "②",
    "solution": "일차함수 $y = ax + b$의 그래프가 오른쪽 위로 향하므로 기울기 $a > 0$이고,\n$y$축과의 교점이 $x$축 아래에 있으므로 $b < 0$이다.\n따라서 이차함수 $y = ax^2 + bx + ab$에서\n$a > 0$이므로 아래로 볼록하고,\n축의 방정식은 $x = -\\dfrac{b}{2a} > 0$이므로 축이 $y$축의 오른쪽에 있으며,\n$y$절편은 $ab < 0$이므로 $y$축과 $x$축 아래에서 만난다.\n아래로 볼록한 포물선의 축이 $y$축 오른쪽에 있고 $y$절편이 음수이면 꼭짓점은 반드시 $x$축 아래, 즉 제$4$사분면에 있다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_1학기_기말_중3_유사3_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "일차함수 그래프에서 a, b의 부호를 읽어 이차함수의 볼록성·축·y절편·꼭짓점 사분면을 추론하는 문항",
    "primaryMethod": "직선의 기울기·절편 부호 → 포물선 계수 부호 해석",
    "decisiveStep": "a>0, b<0 → -b/(2a)>0, ab<0",
    "crossConceptKeys": [],
    "conditionKeys": [
      "직선 판독"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/19_왕운중_1학기_기말_중3_유사3/q18-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "대칭이동 및 평행이동한 이차함수 식의 계수 비교",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "대칭이동",
      "평행이동"
    ],
    "content": "이차함수 $y = ax^2$ ($a \\neq 0$)의 그래프를 $x$축에 대하여 대칭이동한 후 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $q$만큼 평행이동한 포물선의 식이 $y = -2x^2 + px - 3$이다. 이때 $a + p + q$의 값은? [4점]",
    "choices": [
      "$15$",
      "$11$",
      "$7$",
      "$3$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "$y = ax^2$의 그래프를 $x$축에 대하여 대칭이동하면 $y = -ax^2$이다.\n이를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $q$만큼 평행이동하면\n$y = -a(x - 2)^2 + q = -ax^2 + 4ax - 4a + q$\n이 식이 $y = -2x^2 + px - 3$과 같으므로\n$-a = -2 \\implies a = 2$\n$p = 4a = 8$\n$-4a + q = -3 \\implies -8 + q = -3 \\implies q = 5$\n따라서 $a + p + q = 2 + 8 + 5 = 15$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.9,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "x축 대칭이동과 평행이동을 차례로 적용한 식을 전개해 계수를 비교하는 문항",
    "primaryMethod": "이동 변환 식 세우기 및 전개 계수 비교",
    "decisiveStep": "-a=-2에서 a=2 구한 뒤 p, q 순차 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "대칭+평행이동"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 20,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "SHORT",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "원점을 꼭짓점으로 하고 한 점을 지나는 이차함수 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "원점이 꼭짓점",
      "미정계수"
    ],
    "content": "그림과 같이 원점을 꼭짓점으로 하고 점 $(-3, -18)$을 지나는 이차함수 그래프의 식은? [4점]",
    "choices": [
      "$y = -6x^2$",
      "$y = -3x^2$",
      "$y = -\\dfrac{1}{2}x^2$",
      "$y = -2x^2$",
      "$y = 2x^2$"
    ],
    "answer": "④",
    "solution": "원점을 꼭짓점으로 하는 이차함수의 식은 $y = ax^2$이다.\n이 그래프가 점 $(-3, -18)$을 지나므로 대입하면\n$-18 = a(-3)^2 = 9a \\implies a = -2$\n따라서 구하는 이차함수의 식은 $y = -2x^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "19_왕운중_1학기_기말_중3_유사3_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "원점이 꼭짓점인 포물선 식 y=ax^2에 그래프 위의 점을 대입해 식을 구하는 기본 문항",
    "primaryMethod": "y=ax^2에 점 대입",
    "decisiveStep": "(-3,-18) 대입하여 a=-2 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "그래프 판독"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "image": "assets/images/19_왕운중_1학기_기말_중3_유사3/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "DESC",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어졌을 때 미정계수와 다른 한 근 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "서술형",
      "한 근이 주어질 때"
    ],
    "content": "[서술형 1] 이차방정식 $x^2 + ax + 2a - 1 = 0$의 한 근이 $-3$일 때, $a$의 값과 다른 한 근을 구하고 그 과정을 서술하시오. [총 4점]\n\n(1) $a$의 값을 구하는 과정을 서술하시오. [2점]\n(2) 다른 한 근을 구하는 과정을 서술하시오. [2점]",
    "choices": [],
    "answer": "$a = 8$, 다른 한 근은 $-5$",
    "solution": "(1) 주어진 이차방정식의 한 근이 $-3$이므로 $x = -3$을 대입하면\n$(-3)^2 + a(-3) + 2a - 1 = 0$\n$9 - 3a + 2a - 1 = 0$\n$8 - a = 0 \\implies a = 8$\n(2) $a = 8$을 원래 이차방정식에 대입하면\n$x^2 + 8x + 15 = 0$\n$(x + 3)(x + 5) = 0$\n$x = -3$ 또는 $x = -5$이므로 다른 한 근은 $-5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.95,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "한 근을 대입해 미정계수를 구한 뒤 인수분해로 다른 한 근을 구하는 서술형 문항",
    "primaryMethod": "근 대입 후 인수분해 풀이",
    "decisiveStep": "x=-3 대입 → a=8 → (x+3)(x+5)=0",
    "crossConceptKeys": [],
    "conditionKeys": [
      "서술형",
      "소문항"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-031",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "DESC",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "일차함수 위 두 점이 만드는 직각삼각형 넓이 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "일차함수",
      "삼각형의 넓이",
      "서술형"
    ],
    "content": "[서술형 2] 원점을 $O$라 하자. 그림과 같이 일차함수 $y = 2x$의 그래프 위에 두 점 $\\mathrm{A, P}$가 있다. 두 점 $\\mathrm{A, P}$에서 $x$축 위에 내린 수선의 발을 각각 $\\mathrm{C, Q}$라 하고, 점 $\\mathrm{P}$에서 $\\overline{\\mathrm{AC}}$에 내린 수선의 발을 $\\mathrm{R}$라 하자. 점 $\\mathrm{A}$의 좌표가 $(8, 16)$일 때, 다음 물음에 답하여라. (단, 점 $\\mathrm{P}$는 제$1$사분면에 있고 $\\mathrm{A}$보다 왼쪽에 있다.) [총 6점]\n\n(1) $\\triangle\\mathrm{APR}$의 넓이가 $9$일 때, 점 $\\mathrm{P}$의 좌표를 구하는 과정을 서술하시오. [4점]\n(2) $\\triangle\\mathrm{POQ}$의 넓이는 $\\triangle\\mathrm{APR}$의 넓이의 몇 배인지 그 과정을 서술하시오. [2점]",
    "choices": [],
    "answer": "(1) $\\mathrm{P}(5, 10)$, (2) $\\dfrac{25}{9}$배",
    "solution": "(1) 점 $\\mathrm{P}$의 좌표를 $(t, 2t)$ ($0 < t < 8$)라고 하자.\n$\\overline{\\mathrm{PR}} = 8 - t$, $\\overline{\\mathrm{AR}} = 16 - 2t = 2(8 - t)$이므로 $\\triangle\\mathrm{APR}$의 넓이는\n$\\dfrac{1}{2} \\cdot (8 - t) \\cdot 2(8 - t) = (8 - t)^2 = 9$\n$0 < t < 8$이므로 $8 - t > 0$이고, $8 - t = 3$에서 $t = 5$이다.\n따라서 점 $\\mathrm{P}$의 좌표는 $(5, 10)$이다.\n(2) $\\triangle\\mathrm{POQ}$에서 $\\overline{\\mathrm{OQ}} = 5$, $\\overline{\\mathrm{PQ}} = 10$이므로\n$\\triangle\\mathrm{POQ}$의 넓이는 $\\dfrac{1}{2} \\times 5 \\times 10 = 25$이다.\n따라서 $\\triangle\\mathrm{POQ}$의 넓이는 $\\triangle\\mathrm{APR}$의 넓이의 $\\dfrac{25}{9}$배이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_왕운중_1학기_기말_중3_유사3_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": 0.88,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "일차함수 위 동점 좌표를 설정해 삼각형 넓이 이차방정식을 풀고 두 삼각형 넓이 비를 구하는 서술형 문항",
    "primaryMethod": "좌표 설정 후 넓이 방정식 풀이",
    "decisiveStep": "(8-t)^2=9에서 t=5 도출 후 △POQ 넓이 계산",
    "crossConceptKeys": [],
    "conditionKeys": [
      "서술형",
      "제1사분면"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": false,
    "image": "assets/images/19_왕운중_1학기_기말_중3_유사3/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "DESC",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점이 직선 위에 있을 때 상수와 최솟값 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점",
      "최솟값",
      "서술형"
    ],
    "content": "[서술형 3] 이차함수 $y = 3x^2 - 12x + k$의 그래프의 꼭짓점이 직선 $y = 2x + 1$ 위에 있을 때, 상수 $k$의 값과 이 이차함수의 최솟값을 구하는 과정을 서술하시오. [총 5점]",
    "choices": [],
    "answer": "$k = 17$, 최솟값 $5$",
    "solution": "$y = 3x^2 - 12x + k$를 표준형으로 고치면\n$y = 3(x^2 - 4x + 4 - 4) + k = 3(x - 2)^2 + k - 12$\n이므로 꼭짓점의 좌표는 $(2, k - 12)$이다.\n이 꼭짓점이 직선 $y = 2x + 1$ 위에 있으므로 대입하면\n$k - 12 = 2 \\cdot 2 + 1 = 5 \\implies k = 17$\n또한 이차항의 계수가 $3 > 0$이므로 이 이차함수의 최솟값은 꼭짓점의 $y$좌표인 $5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": 0.92,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "표준형으로 구한 꼭짓점을 직선 식에 대입해 상수와 최솟값을 구하는 서술형 문항",
    "primaryMethod": "표준형 변형 후 직선 대입",
    "decisiveStep": "꼭짓점 (2, k-12)를 y=2x+1에 대입",
    "crossConceptKeys": [],
    "conditionKeys": [
      "서술형",
      "최솟값"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "19_왕운중_1학기_기말_중3_수학_q24",
    "sourceQuestionNo": 24,
    "displayNo": 24,
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "DESC",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 표준형 변환·꼭짓점·축·대칭점 활용 그래프 그리기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "표준형",
      "그래프 그리기",
      "서술형"
    ],
    "content": "[서술형 4] 이차함수 $y = 2x^2 - 8x + 6$에 대하여 다음 물음의 과정을 서술하고 답하시오. [총 5점]\n\n1) 꼭짓점의 좌표 [2점]\n2) 축의 방정식 [1점]\n3) $y$축과 만나는 점을 이용하여 그래프의 개형을 설명하시오. [2점]",
    "choices": [],
    "answer": "꼭짓점 $(2, -2)$, 축 $x = 2$; 아래로 볼록한 그래프는 $(0, 6)$과 $(4, 6)$을 지난다.",
    "solution": "주어진 식을 표준형으로 고치면\n$y = 2(x^2 - 4x + 4 - 4) + 6 = 2(x - 2)^2 - 2$\n1) 꼭짓점의 좌표는 $(2, -2)$이다.\n2) 축의 방정식은 $x = 2$이다.\n3) $y$축과 만나는 점은 $x = 0$일 때 $(0, 6)$이고, 축 $x = 2$에 대칭인 점 $(4, 6)$을 함께 지나며 꼭짓점 $(2, -2)$에서 아래로 볼록한 포물선이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": 0.94,
    "difficultyBoundaryFlag": false,
    "difficultyReason": "일반형 이차함수를 표준형으로 변형하여 꼭짓점, 축, y절편 및 대칭점을 구하는 서술형 문항",
    "primaryMethod": "완전제곱식 변형 및 대칭점 활용",
    "decisiveStep": "2(x-2)^2-2 변환 후 (0,6)과 대칭점 (4,6) 제시",
    "crossConceptKeys": [],
    "conditionKeys": [
      "서술형",
      "소문항"
    ],
    "integrationPattern": "SINGLE",
    "hold": false,
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  }
];
