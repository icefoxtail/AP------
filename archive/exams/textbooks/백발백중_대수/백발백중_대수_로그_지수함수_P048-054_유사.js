window.examTitle = "백발백중_대수_로그_지수함수_P048-054_유사";
window.examDisplayTitle = "백발백중_대수_로그_지수함수_P048-054_유사";
window.examMeta = {
  "stem": "백발백중_대수_로그_지수함수_P048-054_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "(2022개정)100발100중 대수(상)_빔수업용.pdf",
  "sourcePdfFileId": "1OQkOOLrqeglQTJQ1X6TYSjG2dyxoTl-o",
  "pageRange": "P048-054",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 20,
  "generatedAt": "2026-11-29",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P048-Q01",
    "sourceLocation": "P048 #1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "좌표평면 위에 서로 다른 세 점 $\\mathrm{A}(0, -\\log_2 25)$, $\\mathrm{B}(2a, \\log_2 11)$, $\\mathrm{C}(-\\log_2 25, a)$를 꼭짓점으로 하는 삼각형 $\\mathrm{ABC}$가 있다. 삼각형 $\\mathrm{ABC}$의 무게중심의 좌표가 $(b, \\log_8 11)$일 때, $2^{a+3b}$의 값은?",
    "choices": [
      "$125$",
      "$225$",
      "$625$",
      "$1225$",
      "$3125$"
    ],
    "answer": "③",
    "solution": "삼각형 $\\mathrm{ABC}$의 무게중심의 좌표는 $$\\left(\\dfrac{0 + 2a - \\log_2 25}{3},; \\dfrac{-\\log_2 25 + \\log_2 11 + a}{3}\\right)$$ 이고, 이것이 $(b, \\log_8 11)$과 일치하므로 $$\\begin{aligned} b &= \\dfrac{2a - \\log_2 25}{3} \\quad \\cdots\\cdots; \\text{㉠} \\[4pt] \\log_8 11 &= \\dfrac{-\\log_2 25 + \\log_2 11 + a}{3} \\quad \\cdots\\cdots; \\text{㉡} \\end{aligned}$$ 이다. ㉡에서 $\\log_8 11 = \\log_{2^3} 11 = \\dfrac{1}{3}\\log_2 11$이므로 $$\\begin{aligned} \\dfrac{1}{3}\\log_2 11 &= \\dfrac{-\\log_2 25 + \\log_2 11 + a}{3} \\[4pt] \\therefore  a &= \\log_2 25 \\end{aligned}$$ 이를 ㉠에 대입하면 $3b = 2\\log_2 25 - \\log_2 25 = \\log_2 25$이므로 $$a + 3b = \\log_2 25 + \\log_2 25 = \\log_2 25^2 = \\log_2 625$$ 따라서 $$2^{a+3b} = 2^{\\log_2 625} = 625$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 세 꼭짓점과 무게중심 좌표가 수식으로 주어진 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 공식과 로그의 밑변환으로 a=log_2 25, 3b=log_2 25를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 무게중심 좌표 공식과 로그의 밑변환 성질을 결합해 미지수를 소거하고 거듭제곱 값을 구하는 3단계 수능형 문항이다.",
    "primaryMethod": "무게중심의 y좌표 등식 (-log_2 25 + log_2 11 + a)/3 = (1/3)log_2 11에서 a=log_2 25를 구하고 3b=log_2 25를 더해 2^(a+3b)=625를 얻는다.",
    "decisiveStep": "log_8 11 = (1/3)log_2 11로 밑을 2로 통일하여 무게중심의 y좌표 등식에서 log_2 11을 소거하고 a=log_2 25를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 2,
    "sourceQid": "P048-Q02",
    "sourceLocation": "P048 #2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "좌표평면 위에 서로 다른 세 점 $\\mathrm{A}(a, -\\log_2 9)$, $\\mathrm{B}(-\\log_2 6, 2a)$, $\\mathrm{C}(\\log_2 15, a)$를 꼭짓점으로 하는 삼각형 $\\mathrm{ABC}$가 있다. 삼각형 $\\mathrm{ABC}$의 무게중심의 좌표가 $(\\log_8 15, b)$일 때, $2^{a+3b}$의 값은?",
    "choices": [
      "$72$",
      "$96$",
      "$108$",
      "$120$",
      "$144$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $\\mathrm{ABC}$의 무게중심의 좌표는 $$\\left(\\dfrac{a - \\log_2 6 + \\log_2 15}{3},; \\dfrac{-\\log_2 9 + 2a + a}{3}\\right)$$ 이고, 이것이 $(\\log_8 15, b)$와 일치하므로 $$\\begin{aligned} \\dfrac{a - \\log_2 6 + \\log_2 15}{3} &= \\log_8 15 \\quad \\cdots\\cdots; \\text{㉠} \\[4pt] \\dfrac{3a - \\log_2 9}{3} &= b \\quad \\cdots\\cdots; \\text{㉡} \\end{aligned}$$ 이다. ㉠에서 $\\log_8 15 = \\dfrac{1}{3}\\log_2 15$이므로 $$a - \\log_2 6 + \\log_2 15 = \\log_2 15 \\implies a = \\log_2 6$$ 이를 ㉡에 대입하면 $$3b = 3\\log_2 6 - \\log_2 9 = \\log_2 \\dfrac{6^3}{9} = \\log_2 24$$ 이므로 $$a + 3b = \\log_2 6 + \\log_2 24 = \\log_2 (6 \\times 24) = \\log_2 144$$ 따라서 $$2^{a+3b} = 2^{\\log_2 144} = 144$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 무게중심 좌표와 로그 연산을 결합한 수식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심의 x좌표에서 a=log_2 6을 구하고 3b=log_2 24와 합치는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 무게중심 공식과 밑이 2인 로그의 성질을 결합해 2^(a+3b)의 값을 구하는 3단계 문항이다.",
    "primaryMethod": "무게중심의 x좌표 등식에서 a=log_2 6을 구하고 3b = 3*log_2 6 - log_2 9 = log_2 24와 더해 2^(a+3b) = 144를 계산한다.",
    "decisiveStep": "무게중심의 x좌표 (a - log_2 6 + log_2 15)/3 = (1/3)log_2 15에서 양변의 (1/3)log_2 15를 소거해 a=log_2 6을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 3,
    "sourceQid": "P049-Q03",
    "sourceLocation": "P049 #3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "자연수 전체의 집합의 두 부분집합 $$A = {a, b, c}, \\quad B = {\\log_2 a, \\log_2 b, \\log_2 c}$$ 에 대하여 $a + b = 12$이고 집합 $B$의 모든 원소의 합이 $9$일 때, 집합 $A$의 모든 원소의 합을 구하시오. (단, $a$, $b$, $c$는 서로 다른 세 자연수이다.)",
    "choices": [],
    "answer": "$28$",
    "solution": "두 집합 $A$, $B$가 자연수 전체의 집합의 부분집합이므로 $\\log_2 a$, $\\log_2 b$, $\\log_2 c$는 모두 서로 다른 자연수이다. 즉, $a$, $b$, $c$는 모두 $2^k$ ($k$는 자연수) 꼴의 자연수이다. 이때 $a + b = 12$를 만족시키는 서로 다른 두 수는 $2^2 = 4$와 $2^3 = 8$뿐이므로 $${a, b} = {4, 8}, \\quad {\\log_2 a, \\log_2 b} = {2, 3}$$ 이다. 집합 $B = {2, 3, \\log_2 c}$의 모든 원소의 합이 $9$이므로 $$2 + 3 + \\log_2 c = 9 \\implies \\log_2 c = 4 \\implies c = 2^4 = 16$$ 따라서 $A = {4, 8, 16}$이므로 집합 $A$의 모든 원소의 합은 $$4 + 8 + 16 = 28$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 부분집합의 로그 원소 조건으로부터 원소의 합을 구하는 단답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a, b, c가 2^k 꼴임을 이용해 a+b=12에서 {a,b}={4,8}, c=16을 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합 B가 자연수의 부분집합이라는 조건을 2의 거듭제곱 조건으로 해석해 미지 원소를 결정하는 4단계 수능형 문항이다.",
    "primaryMethod": "집합 B의 원소가 자연수이므로 a, b, c는 2^k(k는 자연수) 꼴이고 a+b=12에서 {a, b}={4, 8}, 원소 합 2+3+log_2 c=9에서 c=16을 구해 합 28을 얻는다.",
    "decisiveStep": "log_2 a, log_2 b, log_2 c가 자연수라는 조건으로부터 a, b, c가 2의 거듭제곱이어야 함을 도출해 a+b=12의 해를 {4, 8}로 유일하게 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_DEFINITION",
    "templateKey": "TPL_H22A_01_LOG_DEFINITION_073",
    "rpmPrimaryRecordId": "H2-M1-RPM-073"
  },
  {
    "id": 4,
    "sourceQid": "P049-Q04",
    "sourceLocation": "P049 #4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "자연수 전체의 집합의 두 부분집합 $$A = {a, b, c}, \\quad B = {\\log_2 a, \\log_2 b, \\log_2 c}$$ 에 대하여 $a = \\log_2 b$이고 집합 $B$의 모든 원소의 합이 $7$일 때, 집합 $A$의 모든 원소의 합을 구하시오. (단, $a$, $b$, $c$는 서로 다른 세 자연수이다.)",
    "choices": [],
    "answer": "$22$",
    "solution": "두 집합 $A$, $B$가 자연수 전체의 집합의 부분집합이므로 $\\log_2 a$, $\\log_2 b$, $\\log_2 c$는 모두 자연수이고, $a$, $b$, $c$는 모두 $2^k$ ($k$는 자연수) 꼴이다. 조건에서 $a = \\log_2 b$이므로 $$b = 2^a$$ 이고, 집합 $B$의 모든 원소의 합이 $7$이므로 $$\\log_2 a + \\log_2 b + \\log_2 c = \\log_2 (abc) = 7 \\implies abc = 2^7$$ 이다. 이때 $a$는 $2^k$ ($k$는 자연수) 꼴이므로 $a = 2,; 4,; 8,; \\dots$이다.\n\n\n* $a = 2$일 때: $b = 2^2 = 4$이고 $\\log_2 a = 1$, $\\log_2 b = 2$이므로 $$1 + 2 + \\log_2 c = 7 \\implies \\log_2 c = 4 \\implies c = 16$$ 이때 $A = {2, 4, 16}$이다.\n* $a = 4$일 때: $b = 2^4 = 16$이고 $\\log_2 a = 2$, $\\log_2 b = 4$이므로 $$2 + 4 + \\log_2 c = 7 \\implies \\log_2 c = 1 \\implies c = 2$$ 이때도 $A = {4, 16, 2} = {2, 4, 16}$이다.\n* $a \\ge 8$일 때: $\\log_2 a + \\log_2 b = \\log_2 a + a \\ge 3 + 8 = 11 > 7$이므로 성립하지 않는다.\n\n\n따라서 $A = {2, 4, 16}$이므로 집합 $A$의 모든 원소의 합은 $$2 + 4 + 16 = 22$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 부분집합과 로그 조건으로부터 집합 A의 원소의 합을 구하는 단답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a=2^k와 b=2^a에서 A={2, 4, 16}을 확정하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수 로그 원소 조건과 지수 관계 b=2^a를 결합하여 가능한 2의 거듭제곱 조합을 추론하는 4단계 발전 문항이다.",
    "primaryMethod": "a, b, c가 2^k(k는 자연수) 꼴이고 b=2^a, log_2 a + a + log_2 c = 7임으로부터 집합 A={2, 4, 16}을 확정하여 원소의 합 22를 구한다.",
    "decisiveStep": "log_2 a + log_2 b + log_2 c = log_2 a + a + log_2 c = 7에서 a=2^k가 8 이상이면 좌변이 7보다 커지므로 A={2, 4, 16}으로 유일하게 결정됨을 보이는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
    "rpmPrimaryRecordId": "H2-M1-RPM-075"
  },
  {
    "id": 5,
    "sourceQid": "P050-Q05",
    "sourceLocation": "P050 #5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log_4 2n^2 - \\dfrac{1}{2}\\log_2 \\sqrt{n}$의 값이 $30$ 이하의 자연수가 되도록 하는 자연수 $n$의 개수를 구하시오.",
    "choices": [],
    "answer": "$10$",
    "solution": "주어진 식을 밑이 $2$인 로그로 변환하여 정리하고 그 값을 $k$ ($k$는 $30$ 이하의 자연수)라 하면 $$\\begin{aligned} \\log_4 2n^2 - \\dfrac{1}{2}\\log_2 \\sqrt{n} &= \\dfrac{1}{2}\\log_2 \\left(2n^2\\right) - \\dfrac{1}{4}\\log_2 n \\[4pt] &= \\dfrac{1}{2}(1 + 2\\log_2 n) - \\dfrac{1}{4}\\log_2 n \\[4pt] &= \\dfrac{2 + 3\\log_2 n}{4} = k \\end{aligned}$$ 이므로 $$3\\log_2 n = 4k - 2 \\implies \\log_2 n = \\dfrac{4k - 2}{3} \\implies n = 2^{\\frac{4k-2}{3}}$$ 이다. 이때 $n$이 자연수이려면 $\\dfrac{4k - 2}{3}$가 음이 아닌 정수이어야 하므로 $4k - 2 = 2(2k - 1)$이 $3$의 배수, 즉 $2k - 1$이 $3$의 양의 배수이어야 한다. $2k - 1 = 3m$ ($m$은 홀수인 자연수)이라 하면 $1 \\le k \\le 30$에서 $1 \\le 2k - 1 \\le 59$이므로 $$3m \\in {3,; 9,; 15,; 21,; 27,; 33,; 39,; 45,; 51,; 57}$$ 의 $10$개이다. (즉, $k = 2,; 5,; 8,; \\dots,; 29$의 $10$개) 따라서 조건을 만족시키는 자연수 $n$의 개수는 **$10$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 식의 값이 30 이하의 자연수가 되는 자연수 n의 개수를 구하는 단답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "n=2^((4k-2)/3)에서 2k-1이 3의 배수인 k의 개수를 세는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 다른 두 로그의 차를 단일 로그로 합치고 자연수 n이 존재하기 위한 지수의 배수 조건을 푸는 4단계 수능 기출 유사 문항이다.",
    "primaryMethod": "주어진 식을 (2+3*log_2 n)/4 = k(1<=k<=30)로 정리해 n=2^((4k-2)/3)이 자연수가 되는 k=2, 5, 8, ..., 29의 개수 10을 구한다.",
    "decisiveStep": "n = 2^((4k-2)/3)이 자연수가 되려면 지수의 분자 4k-2 = 2(2k-1)이 3의 배수이어야 함을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 6,
    "sourceQid": "P050-Q06",
    "sourceLocation": "P050 #6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LOG",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LOG"
    ],
    "content": "$\\log_3 3n^2 - \\dfrac{1}{2}\\log_9 n$의 값이 $60$ 이하의 자연수가 되도록 하는 자연수 $n$의 개수를 구하시오.",
    "choices": [],
    "answer": "$9$",
    "solution": "주어진 식을 밑이 $3$인 로그로 정리하고 그 값을 $k$ ($k$는 $60$ 이하의 자연수)라 하면 $$\\begin{aligned} \\log_3 3n^2 - \\dfrac{1}{2}\\log_9 n &= 1 + 2\\log_3 n - \\dfrac{1}{4}\\log_3 n \\[4pt] &= 1 + \\dfrac{7}{4}\\log_3 n = k \\end{aligned}$$ 이므로 $$\\dfrac{7}{4}\\log_3 n = k - 1 \\implies \\log_3 n = \\dfrac{4(k - 1)}{7} \\implies n = 3^{\\frac{4(k-1)}{7}}$$ 이다. 이때 $n$이 자연수이려면 $\\dfrac{4(k - 1)}{7}$이 음이 아닌 정수이어야 하므로 $k - 1$은 $0$ 또는 $7$의 양의 배수이어야 한다. $1 \\le k \\le 60$에서 $0 \\le k - 1 \\le 59$이므로 $$k - 1 \\in {0,; 7,; 14,; 21,; 28,; 35,; 42,; 49,; 56}$$ 즉, $k = 1,; 8,; 15,; 22,; 29,; 36,; 43,; 50,; 57$의 $9$개이다. 따라서 조건을 만족시키는 자연수 $n$의 개수는 **$9$**이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 식의 값이 60 이하의 자연수가 되도록 하는 자연수 n의 개수를 구하는 단답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "n=3^(4(k-1)/7)에서 k-1이 0 또는 7의 배수인 k의 개수를 세는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 3으로 통일해 n을 유리수 지수 거듭제곱으로 나타내고 k-1=0을 포함한 7의 배수 개수를 구하는 4단계 발전 문항이다.",
    "primaryMethod": "1 + (7/4)log_3 n = k(1<=k<=60)에서 n = 3^(4(k-1)/7)을 얻고 k-1이 0 또는 7의 배수인 k=1, 8, ..., 57의 개수 9를 구한다.",
    "decisiveStep": "n = 3^(4(k-1)/7)이 자연수가 되는 경우에 k-1=0(즉 k=1, n=1)도 포함됨을 놓치지 않고 세는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
    "templateKey": "TPL_H22A_01_LOG_PROPERTIES_076",
    "rpmPrimaryRecordId": "H2-M1-RPM-076"
  },
  {
    "id": 7,
    "sourceQid": "P053-Q01",
    "sourceLocation": "P053 #01",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "<보기>에서 지수함수인 것만을 있는 대로 고르시오.\n\n\n<보기> ㄱ. $y = 5^x$ $\\qquad$ ㄴ. $y = (-3)^x$ $\\qquad$ ㄷ. $y = \\left(\\dfrac{2}{7}\\right)^x$ ㄹ. $y = 0.2^x$ $\\qquad$ ㅁ. $y = x^5$ $\\qquad$ ㅂ. $y = (\\sqrt{5})^x$",
    "choices": [],
    "answer": "ㄱ, ㄷ, ㄹ, ㅂ",
    "solution": "지수함수는 $a > 0$, $a \\ne 1$인 상수 $a$에 대하여 $y = a^x$ 꼴인 함수이다.\n\n\n* ㄱ, ㄷ, ㄹ, ㅂ: 밑이 각각 $5$, $\\dfrac{2}{7}$, $0.2$, $\\sqrt{5}$로 $1$이 아닌 양수이므로 지수함수이다.\n* ㄴ: 밑 $-3 < 0$이므로 지수함수가 아니다.\n* ㅁ: 다항함수이다.\n\n\n따라서 지수함수인 것은 ㄱ, ㄷ, ㄹ, ㅂ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 정의(y=a^x, a>0, a!=1)에 맞는 식을 고르는 개념 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 함수의 밑이 1이 아닌 양수이고 독립변수 x가 지수에 있는지 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 y=a^x의 밑 조건(a>0, a!=1)과 형태를 직접 확인하는 1단계 기본 개념 문항이다.",
    "primaryMethod": "지수함수의 정의 y=a^x(a>0, a!=1)에 따라 밑이 0보다 작거나(ㄴ) 변수가 밑에 있는 다항함수(ㅁ)를 제외하고 ㄱ, ㄷ, ㄹ, ㅂ을 고른다.",
    "decisiveStep": "y=(-3)^x는 밑이 음수이고 y=x^5는 다항함수이므로 지수함수가 아님을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 8,
    "sourceQid": "P053-Q02",
    "sourceLocation": "P053 #02",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "다음 지수함수의 그래프의 개형을 그리고, 반드시 지나는 두 점 $(0, 1)$, $(1, a)$의 좌표와 점근선의 방정식을 각각 구하시오.\n(1) $y = 4^x$\n\n\n(2) $y = \\left(\\dfrac{1}{4}\\right)^x$",
    "choices": [],
    "answer": "(1) 지나는 점: $(0, 1)$, $(1, 4)$, 점근선: $y = 0$ (2) 지나는 점: $(0, 1)$, $\\left(1, \\dfrac{1}{4}\\right)$, 점근선: $y = 0$",
    "solution": "(1) 함수 $y = 4^x$의 그래프는 두 점 $(-1, \\dfrac{1}{4})$, $(0, 1)$, $(1, 4)$를 지나고, 밑 $4 > 1$이므로 $x$의 값이 증가할 때 $y$의 값도 증가하는 곡선이다. 점근선은 $x$축, 즉 직선 $y = 0$이다.\n\n\n(2) 함수 $y = \\left(\\dfrac{1}{4}\\right)^x$의 그래프는 두 점 $(-1, 4)$, $(0, 1)$, $\\left(1, \\dfrac{1}{4}\\right)$을 지나고, 밑 $0 < \\dfrac{1}{4} < 1$이므로 $x$의 값이 증가할 때 $y$의 값은 감소하는 곡선이다. 점근선은 $x$축, 즉 직선 $y = 0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 식이 주어지고 그래프를 그리는 문항으로 발문에는 그림이 없음."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2,
        2
      ],
      "yRange": [
        -0.5,
        5
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "4^x",
          "domain": [
            -1.8,
            1.1
          ],
          "style": "solid",
          "label": "y=4^x"
        },
        {
          "expr": "(1/4)^x",
          "domain": [
            -1.1,
            1.8
          ],
          "style": "dashed",
          "label": "y=(1/4)^x"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 1,
          "style": "filled",
          "label": "(0, 1)"
        },
        {
          "x": 1,
          "y": 4,
          "style": "filled",
          "label": "(1, 4)"
        },
        {
          "x": -1,
          "y": 4,
          "style": "filled",
          "label": "(-1, 4)"
        }
      ]
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 밑의 크기에 따른 그래프 개형, 정점 (0, 1), 점근선 y=0을 확인하는 1단계 기본 문항이다.",
    "primaryMethod": "지수함수 y=4^x(증가, (0,1), (1,4))와 y=(1/4)^x(감소, (0,1), (1,1/4))의 그래프 개형과 공통 점근선 y=0을 구한다.",
    "decisiveStep": "밑 4>1일 때 증가하고 0<1/4<1일 때 감소하며 두 그래프가 y축에 대칭이고 점근선이 y=0임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 9,
    "sourceQid": "P053-Q03",
    "sourceLocation": "P053 #03",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "지수함수 $y = 3^x$에 대한 설명으로 <보기>에서 옳은 것만을 있는 대로 고르시오.\n\n\n<보기> ㄱ. 정의역은 실수 전체의 집합이다. ㄴ. 치역은 실수 전체의 집합이다. ㄷ. 일대일함수이다. ㄹ. 그래프의 점근선의 방정식은 $y = 0$이다. ㅁ. $x_1 < x_2$이면 $3^{x_1} > 3^{x_2}$이다.",
    "choices": [],
    "answer": "ㄱ, ㄷ, ㄹ",
    "solution": "함수 $y = 3^x$에 대하여:\n\n\n* ㄱ: 정의역은 실수 전체의 집합이다. (참)\n* ㄴ: 모든 실수 $x$에 대하여 $3^x > 0$이므로 치역은 양의 실수 전체의 집합 ${y \\mid y > 0}$이다. (거짓)\n* ㄷ: 실수 전체에서 순증가하므로 일대일함수이다. (참)\n* ㄹ: 그래프의 점근선은 $x$축이므로 점근선의 방정식은 $y = 0$이다. (참)\n* ㅁ: 밑 $3 > 1$이므로 $x$의 값이 증가하면 $y$의 값도 증가한다. 즉, $x_1 < x_2$이면 $3^{x_1} < 3^{x_2}$이다. (거짓)\n\n\n따라서 옳은 것은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 y=3^x의 정의역, 치역, 점근선, 단조성을 묻는 보기 판별 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 기본 성질 5가지를 항목별로 대조하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 y=3^x의 정의역, 치역, 일대일함수, 점근선, 증가 성질을 직접 판별하는 1단계 기본 문항이다.",
    "primaryMethod": "지수함수 y=3^x의 정의역(실수 전체, ㄱ 참), 치역(양의 실수, ㄴ 거짓), 일대일함수(ㄷ 참), 점근선(y=0, ㄹ 참), 증가성(ㅁ 거짓)을 판별해 ㄱ, ㄷ, ㄹ을 고른다.",
    "decisiveStep": "치역이 실수 전체가 아니라 양의 실수 전체 {y|y>0}이고 밑 3>1이므로 증가함수임을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 10,
    "sourceQid": "P053-Q04",
    "sourceLocation": "P053 #04",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "다음 두 수의 대소를 비교하시오.\n(1) $16^{\\frac{1}{3}}$, $(\\sqrt[5]{2})^6$\n\n\n(2) $\\dfrac{1}{\\sqrt{27}}$, $\\sqrt[3]{\\dfrac{1}{81}}$",
    "choices": [],
    "answer": "(1) $16^{\\frac{1}{3}} > (\\sqrt[5]{2})^6$ (2) $\\dfrac{1}{\\sqrt{27}} < \\sqrt[3]{\\dfrac{1}{81}}$",
    "solution": "(1) 두 수를 밑이 $2$인 거듭제곱으로 나타내면 $$16^{\\frac{1}{3}} = \\left(2^4\\right)^{\\frac{1}{3}} = 2^{\\frac{4}{3}}, \\quad (\\sqrt[5]{2})^6 = \\left(2^{\\frac{1}{5}}\\right)^6 = 2^{\\frac{6}{5}}$$ 이다. 이때 $\\dfrac{4}{3} = \\dfrac{20}{15} > \\dfrac{18}{15} = \\dfrac{6}{5}$이고 밑 $2$가 $1$보다 크므로 $$2^{\\frac{4}{3}} > 2^{\\frac{6}{5}} \\implies 16^{\\frac{1}{3}} > (\\sqrt[5]{2})^6$$\n\n\n(2) 두 수를 밑이 $\\dfrac{1}{3}$인 거듭제곱으로 나타내면 $$\\dfrac{1}{\\sqrt{27}} = \\left(\\dfrac{1}{3}\\right)^{\\frac{3}{2}}, \\quad \\sqrt[3]{\\dfrac{1}{81}} = \\left(\\dfrac{1}{3}\\right)^{\\frac{4}{3}}$$ 이다. 이때 $\\dfrac{3}{2} > \\dfrac{4}{3}$이고 밑 $\\dfrac{1}{3}$이 $1$보다 작으므로 $$\\left(\\dfrac{1}{3}\\right)^{\\frac{3}{2}} < \\left(\\dfrac{1}{3}\\right)^{\\frac{4}{3}} \\implies \\dfrac{1}{\\sqrt{27}} < \\sqrt[3]{\\dfrac{1}{81}}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 단조성을 이용해 두 거듭제곱근의 대소를 비교하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 통일하고 지수의 대소를 비교하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 지수로 밑을 통일한 뒤 밑이 1보다 큰지 작은지에 따라 지수함수의 증감을 적용해 대소를 비교하는 2단계 문항이다.",
    "primaryMethod": "(1)은 밑을 2(2>1)로 통일해 4/3 > 6/5로부터 16^(1/3) > (root(2,5))^6을, (2)는 밑을 1/3(0<1/3<1)로 통일해 3/2 > 4/3으로부터 1/sqrt(27) < cbrt(1/81)을 판정한다.",
    "decisiveStep": "(2)에서 밑 1/3이 1보다 작으므로 지수의 대소 3/2 > 4/3과 거듭제곱의 대소 방향이 반대가 됨을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 11,
    "sourceQid": "P053-Q05",
    "sourceLocation": "P053 #05",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "지수함수 $y = 3^x$의 그래프를 이용하여 다음 함수의 그래프를 그리고, 치역과 점근선의 방정식을 각각 구하시오.\n(1) $y = 3^{x-1} + 2$\n\n\n(2) $y = -3^x$",
    "choices": [],
    "answer": "(1) 치역: ${y \\mid y > 2}$, 점근선의 방정식: $y = 2$ (2) 치역: ${y \\mid y < 0}$, 점근선의 방정식: $y = 0$",
    "solution": "(1) 함수 $y = 3^{x-1} + 2$의 그래프는 함수 $y = 3^x$의 그래프를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $2$만큼 평행이동한 것이므로:\n\n\n* 치역: ${y \\mid y > 2}$\n* 점근선의 방정식: $y = 2$\n\n\n(2) 함수 $y = -3^x$의 그래프는 함수 $y = 3^x$의 그래프를 $x$축에 대하여 대칭이동한 것이므로:\n\n\n* 치역: ${y \\mid y < 0}$\n* 점근선의 방정식: $y = 0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 식이 주어지고 평행이동·대칭이동 그래프와 치역·점근선을 구하는 문항으로 발문 그림이 없음."
    },
    "solutionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -2,
        3
      ],
      "yRange": [
        -4,
        6
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "3^x",
          "domain": [
            -1.8,
            1.5
          ],
          "style": "dotted",
          "label": "y=3^x"
        },
        {
          "expr": "3^(x - 1) + 2",
          "domain": [
            -1.8,
            2.2
          ],
          "style": "solid",
          "label": "y=3^(x-1)+2"
        },
        {
          "expr": "-3^x",
          "domain": [
            -1.8,
            1.2
          ],
          "style": "dashed",
          "label": "y=-3^x"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": 2,
          "style": "dashed",
          "label": "y=2"
        }
      ],
      "points": [
        {
          "x": 1,
          "y": 3,
          "style": "filled",
          "label": "(1, 3)"
        },
        {
          "x": 0,
          "y": -1,
          "style": "filled",
          "label": "(0, -1)"
        }
      ]
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프의 평행이동과 대칭이동에 따른 치역과 점근선의 변화를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "y=3^x의 평행이동 y=3^(x-1)+2에서 치역 {y|y>2}, 점근선 y=2를 구하고, x축 대칭이동 y=-3^x에서 치역 {y|y<0}, 점근선 y=0을 구한다.",
    "decisiveStep": "y축의 방향으로 +2만큼 평행이동하면 점근선이 y=0에서 y=2로 이동하고 x축에 대칭이동하면 치역의 부호가 y<0으로 반전됨을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 12,
    "sourceQid": "P053-Q06",
    "sourceLocation": "P053 #06",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "다음 함수의 최댓값과 최솟값을 각각 구하시오.\n(1) $y = \\left(\\dfrac{1}{2}\\right)^{x+1}$ ($-2 \\le x \\le 2$)\n\n\n(2) $y = 3^{x-1} - 2$ ($1 \\le x \\le 4$)",
    "choices": [],
    "answer": "(1) 최댓값: $2$, 최솟값: $\\dfrac{1}{8}$ (2) 최댓값: $25$, 최솟값: $-1$",
    "solution": "(1) 밑 $\\dfrac{1}{2}$이 $1$보다 작으므로 $x$의 값이 증가할 때 $y$의 값은 감소한다. 따라서 $-2 \\le x \\le 2$에서 함수 $y = \\left(\\dfrac{1}{2}\\right)^{x+1}$은:\n\n\n* $x = -2$일 때 최댓값 $\\left(\\dfrac{1}{2}\\right)^{-2+1} = \\left(\\dfrac{1}{2}\\right)^{-1} = 2$\n* $x = 2$일 때 최솟값 $\\left(\\dfrac{1}{2}\\right)^{2+1} = \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8}$ 을 갖는다.\n\n\n(2) 밑 $3$이 $1$보다 크므로 $x$의 값이 증가할 때 $y$의 값도 증가한다. 따라서 $1 \\le x \\le 4$에서 함수 $y = 3^{x-1} - 2$는:\n\n\n* $x = 4$일 때 최댓값 $3^{4-1} - 2 = 27 - 2 = 25$\n* $x = 1$일 때 최솟값 $3^{1-1} - 2 = 1 - 2 = -1$ 을 갖는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "닫힌구간에서 지수함수의 최댓값과 최솟값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 크기에 따라 구간 양 끝점의 함숫값을 대입하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 밑의 크기에 따른 증가·감소를 판단해 닫힌구간 양 끝점에서 최대·최소를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "(1)은 감소함수이므로 x=-2에서 최댓값 2, x=2에서 최솟값 1/8을 구하고, (2)는 증가함수이므로 x=4에서 최댓값 25, x=1에서 최솟값 -1을 구한다.",
    "decisiveStep": "밑이 1보다 작은 (1)에서는 구간의 왼쪽 끝점에서 최댓값을 갖고 밑이 1보다 큰 (2)에서는 오른쪽 끝점에서 최댓값을 가짐을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
    "rpmPrimaryRecordId": "H2-M1-RPM-085"
  },
  {
    "id": 13,
    "sourceQid": "P053-Q07",
    "sourceLocation": "P053 #07",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "다음 방정식을 푸시오.\n(1) $3^{2x-1} = \\sqrt{3}$\n(2) $\\left(\\dfrac{1}{9}\\right)^{-x+2} = \\left(\\dfrac{1}{27}\\right)^{2x-1}$\n\n\n(3) $9^{x^2+2x} = \\left(\\dfrac{1}{27}\\right)^{2x-4}$",
    "choices": [],
    "answer": "(1) $x = \\dfrac{3}{4}$ (2) $x = \\dfrac{7}{8}$ (3) $x = -6$ 또는 $x = 1$",
    "solution": "(1) $3^{2x-1} = \\sqrt{3}$에서 $3^{2x-1} = 3^{\\frac{1}{2}}$이므로 $$2x - 1 = \\dfrac{1}{2} \\implies 2x = \\dfrac{3}{2} \\implies x = \\dfrac{3}{4}$$\n\n\n(2) 양변의 밑을 $\\dfrac{1}{3}$로 통일하면 $$\\left(\\dfrac{1}{3}\\right)^{2(-x+2)} = \\left(\\dfrac{1}{3}\\right)^{3(2x-1)}$$ 이므로 $$-2x + 4 = 6x - 3 \\implies 8x = 7 \\implies x = \\dfrac{7}{8}$$\n\n\n(3) 양변의 밑을 $3$으로 통일하면 $$3^{2(x^2+2x)} = 3^{-3(2x-4)}$$ 이므로 $$\\begin{aligned} 2x^2 + 4x &= -6x + 12 \\\\ x^2 + 5x - 6 &= 0 \\\\ (x + 6)(x - 1) &= 0 \\ \\therefore  x &= -6 ;\\text{또는}; x = 1 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양변의 밑을 같게 할 수 있는 기본 지수방정식 풀이 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변의 밑을 3 또는 1/3으로 통일해 지수끼리 같다고 놓는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수법칙으로 양변의 밑을 통일한 뒤 지수를 비교해 일차·이차방정식을 푸는 2단계 기본 문항이다.",
    "primaryMethod": "양변의 밑을 3(또는 1/3)으로 통일하여 지수끼리 같다는 일차·이차방정식을 풀어 (1) 3/4, (2) 7/8, (3) -6 또는 1을 구한다.",
    "decisiveStep": "(3)에서 9=3^2과 1/27=3^(-3)을 밑 3으로 통일해 이차방정식 2x^2+4x=-6x+12로 전환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_081",
    "rpmPrimaryRecordId": "H2-M1-RPM-081"
  },
  {
    "id": 14,
    "sourceQid": "P053-Q08",
    "sourceLocation": "P053 #08",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "다음 부등식을 푸시오.\n(1) $3^{x-2} \\le 243$\n(2) $27^{-x-2} > 3^{x+5}$\n\n\n(3) $\\left(\\dfrac{1}{2}\\right)^{x^2-7} \\le \\dfrac{1}{8^{x+1}}$",
    "choices": [],
    "answer": "(1) $x \\le 7$ (2) $x < -\\dfrac{11}{4}$ (3) $x \\le -2$ 또는 $x \\ge 5$",
    "solution": "(1) $3^{x-2} \\le 243$에서 $3^{x-2} \\le 3^5$이고 밑 $3 > 1$이므로 $$x - 2 \\le 5 \\implies x \\le 7$$\n\n\n(2) $27^{-x-2} > 3^{x+5}$에서 $3^{-3x-6} > 3^{x+5}$이고 밑 $3 > 1$이므로 $$-3x - 6 > x + 5 \\implies -4x > 11 \\implies x < -\\dfrac{11}{4}$$\n\n\n(3) $\\left(\\dfrac{1}{2}\\right)^{x^2-7} \\le \\left(\\dfrac{1}{2}\\right)^{3(x+1)}$이고 밑 $0 < \\dfrac{1}{2} < 1$이므로 부등호의 방향이 바뀌어 $$\\begin{aligned} x^2 - 7 &\\ge 3x + 3 \\\\ x^2 - 3x - 10 &\\ge 0 \\\\ (x + 2)(x - 5) &\\ge 0 \\ \\therefore  x \\le -2 &;\\text{또는}; x \\ge 5 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "양변의 밑을 통일해 푸는 기본 지수부등식 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 크기(3>1, 0<1/2<1)에 따른 부등호 방향을 적용해 일차·이차부등식을 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변의 밑을 통일하고 밑이 1보다 큰지 작은지에 따라 부등호 방향을 결정해 부등식을 푸는 2단계 기본 문항이다.",
    "primaryMethod": "밑이 3>1인 (1), (2)는 부등호 방향을 유지해 x<=7, x<-11/4을 구하고, 밑이 1/2<1인 (3)은 부등호 방향을 바꾸어 x^2-3x-10>=0에서 x<=-2 또는 x>=5를 구한다.",
    "decisiveStep": "(3)에서 밑 1/2이 1보다 작으므로 지수끼리 비교할 때 부등호 방향이 반대로 바뀌어 x^2-7 >= 3x+3이 됨을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
    "templateKey": "TPL_H22A_02_EXP_INEQUALITY_083",
    "rpmPrimaryRecordId": "H2-M1-RPM-083"
  },
  {
    "id": 15,
    "sourceQid": "P053-Q09",
    "sourceLocation": "P053 #09",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "어느 도시에서는 버스 정류장에 설치된 온열 기구의 수를 해마다 전년 대비 $50%$씩 늘리려고 한다. 현재 $320$대의 온열 기구가 설치되어 있을 때, 설치된 온열 기구가 $2430$대가 되는 것은 몇 년 후인지 구하시오.",
    "choices": [],
    "answer": "$5$년 후",
    "solution": "현재 온열 기구 $320$대에서 해마다 $50%$씩 늘릴 때, $n$년 후 설치된 온열 기구가 $2430$대가 된다고 하면 $$\\begin{aligned} 320 \\times \\left(1 + \\dfrac{50}{100}\\right)^n &= 2430 \\[4pt] 320 \\times \\left(\\dfrac{3}{2}\\right)^n &= 2430 \\[4pt] \\left(\\dfrac{3}{2}\\right)^n &= \\dfrac{2430}{320} = \\dfrac{243}{32} = \\left(\\dfrac{3}{2}\\right)^5 \\end{aligned}$$ 이므로 $n = 5$이다. 따라서 온열 기구가 $2430$대가 되는 것은 $5$년 후이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일정 비율 증가에 관한 지수방정식 실생활 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "320*(3/2)^n=2430에서 (3/2)^n=(3/2)^5을 풀어 n=5를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해마다 일정 비율로 증가하는 상황을 지수방정식으로 세우고 밑을 3/2로 통일해 해를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "320*(1+0.5)^n = 2430에서 (3/2)^n = 243/32 = (3/2)^5을 유도하여 n=5(5년 후)를 구한다.",
    "decisiveStep": "2430/320을 약분한 243/32이 밑 3/2의 5제곱 (3/2)^5과 같음을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
    "templateKey": "TPL_H22A_02_EXP_EQUATION_081",
    "rpmPrimaryRecordId": "H2-M1-RPM-081"
  },
  {
    "id": 16,
    "sourceQid": "P054-Q01",
    "sourceLocation": "P054 #01",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $f(x) = a^x$ ($a > 1$)에 대하여 $y = f(x)$의 그래프가 두 점 $(3, m)$, $(7, n)$을 지날 때, $f(k) = m^2n$을 만족시키는 상수 $k$의 값은?",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "①",
    "solution": "함수 $y = f(x) = a^x$의 그래프가 두 점 $(3, m)$, $(7, n)$을 지나므로 $$f(3) = a^3 = m, \\quad f(7) = a^7 = n$$ 이다. 따라서 $$f(k) = m^2n = \\left(a^3\\right)^2 \\times a^7 = a^6 \\times a^7 = a^{13} = f(13)$$ 이고, 지수함수 $f(x) = a^x$ ($a > 1$)은 일대일함수이므로 $$k = 13$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        8
      ],
      "yRange": [
        -0.5,
        10
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "1.35^x",
          "domain": [
            -0.8,
            7.5
          ],
          "style": "solid",
          "label": "y=f(x)"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            3,
            0
          ],
          "to": [
            3,
            2.46
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            0,
            2.46
          ],
          "to": [
            3,
            2.46
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            7,
            0
          ],
          "to": [
            7,
            8.17
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            0,
            8.17
          ],
          "to": [
            7,
            8.17
          ],
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": 3,
          "y": 2.46,
          "style": "filled",
          "label": "(3, m)"
        },
        {
          "x": 7,
          "y": 8.17,
          "style": "filled",
          "label": "(7, n)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "m=a^3, n=a^7을 m^2*n에 대입해 a^13을 얻는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 그래프 위의 두 점의 좌표를 대입하고 지수법칙과 일대일함수의 성질로 미지수를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "f(3)=a^3=m, f(7)=a^7=n에서 f(k)=m^2*n=(a^3)^2*a^7=a^13을 유도하고 지수함수의 일대일 성질로 k=13을 구한다.",
    "decisiveStep": "m^2*n을 밑 a의 거듭제곱 (a^3)^2 * a^7 = a^(6+7) = a^13으로 나타내어 f(13)과 같음을 보이는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 17,
    "sourceQid": "P054-Q02",
    "sourceLocation": "P054 #02",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "다음 중 함수 $y = \\left(\\dfrac{1}{3}\\right)^x$에 대한 설명으로 옳은 것은?",
    "choices": [
      "상수함수이다.",
      "그래프는 점 $(0, 3)$을 지난다.",
      "치역은 ${y \\mid y > 1}$이다.",
      "그래프는 함수 $y = 3^x$의 그래프와 $y$축에 대하여 대칭이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "④",
    "solution": "① 함수 $y = \\left(\\dfrac{1}{3}\\right)^x$은 밑이 $\\dfrac{1}{3}$인 지수함수이다. (거짓) ② $x = 0$일 때 $y = \\left(\\dfrac{1}{3}\\right)^0 = 1$이므로 그래프는 점 $(0, 1)$을 지난다. (거짓) ③ 모든 실수 $x$에 대하여 $\\left(\\dfrac{1}{3}\\right)^x > 0$이므로 치역은 ${y \\mid y > 0}$이다. (거짓) ④ $y = \\left(\\dfrac{1}{3}\\right)^x = 3^{-x}$이므로 그래프는 함수 $y = 3^x$의 그래프와 $y$축에 대하여 대칭이다. (참) ⑤ 밑 $0 < \\dfrac{1}{3} < 1$이므로 $x$의 값이 증가하면 $y$의 값은 감소한다. (거짓)\n\n\n따라서 옳은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수 y=(1/3)^x의 기본 성질을 판별하는 선지 선택형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정점 (0,1), 치역 y>0, y축 대칭성, 감소 성질을 항목별로 확인하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1보다 작은 지수함수 y=(1/3)^x의 그래프 성질과 대칭성을 확인하는 1단계 기본 문항이다.",
    "primaryMethod": "함수 y=(1/3)^x=3^(-x)의 정점 (0, 1), 치역 {y|y>0}, 감소 성질 및 y=3^x와의 y축 대칭성을 확인하여 옳은 것 ④를 고른다.",
    "decisiveStep": "y=(1/3)^x = 3^(-x)이므로 y=3^x에 x 대신 -x를 대입한 것과 같아 두 그래프가 y축에 대칭임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  },
  {
    "id": 18,
    "sourceQid": "P054-Q03",
    "sourceLocation": "P054 #03",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 9^x$의 그래프를 평행이동 또는 대칭이동하여 겹칠 수 있는 그래프의 식인 것만을 <보기>에서 있는 대로 고른 것은?\n\n\n<보기> ㄱ. $y = -9^x$ $\\qquad$ ㄴ. $y = 3^{2x} + 2$ ㄷ. $y = 3^{3x-6}$ $\\qquad$ ㄹ. $y = 3 \\times 9^{x-1} - 5$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. $y = -9^x$의 그래프는 함수 $y = 9^x$의 그래프를 $x$축에 대하여 대칭이동한 것이다. (참)\n\n\nㄴ. $y = 3^{2x} + 2 = 9^x + 2$이므로 함수 $y = 9^x$의 그래프를 $y$축의 방향으로 $2$만큼 평행이동한 것이다. (참)\n\n\nㄷ. $y = 3^{3x-6} = \\left(3^3\\right)^{x-2} = 27^{x-2}$이므로 밑이 $27 \\ne 9$이다. 따라서 평행이동 또는 대칭이동하여 $y = 9^x$의 그래프와 겹칠 수 없다. (거짓)\n\n\nㄹ. $y = 3 \\times 9^{x-1} - 5 = 9^{\\frac{1}{2}} \\times 9^{x-1} - 5 = 9^{x - \\frac{1}{2}} - 5$이므로 함수 $y = 9^x$의 그래프를 $x$축의 방향으로 $\\dfrac{1}{2}$만큼, $y$축의 방향으로 $-5$만큼 평행이동한 것이다. (참)\n\n\n따라서 겹칠 수 있는 그래프의 식인 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동 또는 대칭이동으로 y=9^x와 겹쳐지는 지수함수를 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 식을 밑이 9인 거듭제곱 꼴로 변형해 밑의 일치 여부를 확인하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수식 앞의 양수 계수를 지수의 평행이동으로 바꾸고 밑이 9(또는 1/9)인지 판별하는 3단계 문항이다.",
    "primaryMethod": "각 식을 y = +-9^(+-x+p)+q 꼴로 정리하여 밑이 9로 같은 ㄱ(-9^x), ㄴ(9^x+2), ㄹ(9^(x-1/2)-5)을 고르고 밑이 27인 ㄷ을 제외한다.",
    "decisiveStep": "ㄹ에서 양의 계수 3=9^(1/2)을 지수로 합쳐 3*9^(x-1) = 9^(x-1/2)의 평행이동 꼴로 변환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 19,
    "sourceQid": "P054-Q04",
    "sourceLocation": "P054 #04",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 2^{x+a} + b$의 그래프의 점근선이 직선 $y = -1$이고 점 $(5, 3)$을 지날 때, 상수 $a$, $b$에 대하여 $a - b$의 값은?",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "함수 $y = 2^{x+a} + b$의 그래프는 함수 $y = 2^x$의 그래프를 $x$축의 방향으로 $-a$만큼, $y$축의 방향으로 $b$만큼 평행이동한 것이므로 점근선의 방정식은 $$y = b$$ 이다. 주어진 그래프의 점근선이 직선 $y = -1$이므로 $$b = -1$$ 또, 함수 $y = 2^{x+a} - 1$의 그래프가 점 $(5, 3)$을 지나므로 $$\\begin{aligned} 3 &= 2^{5+a} - 1 \\\\ 2^{5+a} &= 4 = 2^2 \\\\ 5 + a &= 2 \\implies a = -3 \\end{aligned}$$ 따라서 $$a - b = -3 - (-1) = -2$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -1,
        6
      ],
      "yRange": [
        -2,
        4
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^(x - 3) - 1",
          "domain": [
            -1,
            5.4
          ],
          "style": "solid",
          "label": "y=2^(x+a)+b"
        }
      ],
      "lines": [
        {
          "type": "horizontal",
          "y": -1,
          "style": "dashed",
          "label": "y=-1"
        },
        {
          "type": "segment",
          "from": [
            5,
            0
          ],
          "to": [
            5,
            3
          ],
          "style": "dotted"
        },
        {
          "type": "segment",
          "from": [
            0,
            3
          ],
          "to": [
            5,
            3
          ],
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": 5,
          "y": 3,
          "style": "filled",
          "label": "(5, 3)"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그래프에서 점근선 y=-1(b=-1)과 지나는 점 (5, 3)을 대입해 a=-3을 구하는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프의 점근선과 지나는 점의 좌표를 이용해 평행이동 상수를 구하는 2단계 기본 문항이다.",
    "primaryMethod": "점근선 y=-1에서 b=-1을 구하고 지나는 점 (5, 3)을 y=2^(x+a)-1에 대입해 2^(5+a)=4(a=-3)를 구하여 a-b=-2를 얻는다.",
    "decisiveStep": "지수함수 y=2^(x+a)+b의 점근선이 y=b임을 이용해 b=-1을 먼저 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H2-M1-RPM-080"
  },
  {
    "id": 20,
    "sourceQid": "P054-Q05",
    "sourceLocation": "P054 #05",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-02-EXPONENTIAL_FUNCTION"
    ],
    "content": "함수 $y = 2^x$의 그래프 위의 점 중에서 $y$좌표가 $\\dfrac{1}{4}$인 점을 $\\mathrm{A}$, 점 $\\mathrm{A}$가 아닌 한 점을 $\\mathrm{B}$라 하자. 선분 $\\mathrm{AB}$를 $1 : 2$로 내분하는 점 $\\mathrm{C}$가 $y$축 위에 있을 때, 점 $\\mathrm{B}$의 $y$좌표는?",
    "choices": [
      "$8$",
      "$16$",
      "$24$",
      "$32$",
      "$64$"
    ],
    "answer": "②",
    "solution": "점 $\\mathrm{A}$는 함수 $y = 2^x$의 그래프 위의 점이고 $y$좌표가 $\\dfrac{1}{4}$이므로 $$2^x = \\dfrac{1}{4} = 2^{-2} \\implies x = -2$$ 에서 $\\mathrm{A}\\left(-2, \\dfrac{1}{4}\\right)$이다. 점 $\\mathrm{B}$의 좌표를 $\\left(b, 2^b\\right)$이라 하면 선분 $\\mathrm{AB}$를 $1 : 2$로 내분하는 점 $\\mathrm{C}$가 $y$축 위에 있으므로 점 $\\mathrm{C}$의 $x$좌표는 $0$이다. $$\\dfrac{1 \\times b + 2 \\times (-2)}{1 + 2} = 0 \\implies b - 4 = 0 \\implies b = 4$$ 따라서 점 $\\mathrm{B}$의 $y$좌표는 $$2^4 = 16$$",
    "questionPlan": {
      "type": "cartesian-2d",
      "xRange": [
        -3,
        5
      ],
      "yRange": [
        -1,
        18
      ],
      "axes": {
        "showX": true,
        "showY": true,
        "xLabel": "x",
        "yLabel": "y"
      },
      "functions": [
        {
          "expr": "2^x",
          "domain": [
            -2.8,
            4.1
          ],
          "style": "solid",
          "label": "y=2^x"
        }
      ],
      "lines": [
        {
          "type": "segment",
          "from": [
            -2,
            0.25
          ],
          "to": [
            4,
            16
          ],
          "style": "solid",
          "label": "AB"
        },
        {
          "type": "segment",
          "from": [
            -2,
            0.25
          ],
          "to": [
            0,
            0.25
          ],
          "style": "dotted"
        }
      ],
      "points": [
        {
          "x": -2,
          "y": 0.25,
          "style": "filled",
          "label": "A"
        },
        {
          "x": 0,
          "y": 5.5,
          "style": "filled",
          "label": "C"
        },
        {
          "x": 4,
          "y": 16,
          "style": "filled",
          "label": "B"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A(-2, 1/4)와 내분점 C의 x좌표 0으로부터 B의 x좌표 b=4, y좌표 2^4=16을 구하는 대수 풀이이므로 추가 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수 그래프 위의 점의 좌표와 선분의 내분점 공식을 결합해 미지 점의 y좌표를 구하는 3단계 문항이다.",
    "primaryMethod": "2^x=1/4에서 A(-2, 1/4)을 구하고 선분 AB를 1:2로 내분하는 점 C의 x좌표 (b-4)/3=0에서 b=4를 얻어 점 B의 y좌표 2^4=16을 구한다.",
    "decisiveStep": "선분 AB를 1:2로 내분하는 점 C가 y축 위에 있으므로 x좌표 내분식 (1*b + 2*(-2))/(1+2) = 0에서 b=4를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H2-M1-RPM-079"
  }
];
