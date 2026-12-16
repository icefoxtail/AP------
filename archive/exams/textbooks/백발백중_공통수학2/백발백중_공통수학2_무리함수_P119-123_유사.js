/* 백발백중_공통수학2_무리함수_P119-123_유사 */
window.examTitle = "백발백중_공통수학2_무리함수_P119-123_유사";
window.examDisplayTitle = "백발백중_공통수학2_무리함수_P119-123_유사";
window.examMeta = {
  "stem": "백발백중_공통수학2_무리함수_P119-123_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "백발백중_공통수학2(하) (2022개정).pdf",
  "sourcePdfFileId": "1A52XLv33QvN62fNrdegQHfZ_kZxEmGdr",
  "pageRange": "P119-123",
  "grade": "고1",
  "subject": "공통수학2",
  "curriculum": "2022",
  "questionCount": 25,
  "generatedAt": "2026-11-27",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P119-Q01",
    "sourceLocation": "P119 #01",
    "displayNo": 1,
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "무리식 $\\sqrt{x+4}-\\dfrac{1}{\\sqrt{10-2x}}$의 값이 실수가 되도록 하는 모든 정수 $x$의 개수는?",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "주어진 무리식의 값이 실수가 되려면 근호 안의 식의 값이 $0$ 이상이고 분모는 $0$이 아니어야 하므로 $$x+4 \\ge 0,\\quad 10-2x > 0$$ $x+4 \\ge 0$에서 $x \\ge -4$이고, $10-2x > 0$에서 $2x < 10$이므로 $x < 5$이다. 따라서 $-4 \\le x < 5$이므로 정수 $x$는 $-4,-3,-2,-1,0,1,2,3,4$의 $9$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리식의 값이 실수가 되기 위한 정수 x의 개수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근호 안의 식과 분모 조건으로 연립부등식 x+4>=0, 10-2x>0을 풀어 정수 개수를 세는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리식의 실수 조건과 분모가 0이 아닌 조건을 결합해 연립일차부등식의 정수 해를 세는 1단계 기본 문항이다.",
    "primaryMethod": "분자의 근호 조건 x+4>=0과 분모의 근호 조건 10-2x>0을 연립하여 -4<=x<5에 속하는 정수 x의 개수 9를 구한다.",
    "decisiveStep": "분모에 있는 √(10-2x)에서 분모가 0이 될 수 없으므로 등호를 제외한 10-2x>0으로 부등식을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "P119-Q02",
    "sourceLocation": "P119 #02",
    "displayNo": 2,
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "$\\dfrac{3}{\\sqrt{x+3}-\\sqrt{x}}-\\dfrac{3}{\\sqrt{x+3}+\\sqrt{x}}$을 간단히 한 것은? (단, $x>0$)",
    "choices": [
      "$-2\\sqrt{x+3}$",
      "$-2\\sqrt{x}$",
      "$\\sqrt{x}$",
      "$2\\sqrt{x}$",
      "$2\\sqrt{x+3}$"
    ],
    "answer": "④",
    "solution": "각 분수의 분모를 유리화하면 $$\\frac{3}{\\sqrt{x+3}-\\sqrt{x}}-\\frac{3}{\\sqrt{x+3}+\\sqrt{x}}$$ $$=\\frac{3(\\sqrt{x+3}+\\sqrt{x})}{(\\sqrt{x+3}-\\sqrt{x})(\\sqrt{x+3}+\\sqrt{x})}-\\frac{3(\\sqrt{x+3}-\\sqrt{x})}{(\\sqrt{x+3}+\\sqrt{x})(\\sqrt{x+3}-\\sqrt{x})}$$ $$=\\frac{3(\\sqrt{x+3}+\\sqrt{x})}{(x+3)-x}-\\frac{3(\\sqrt{x+3}-\\sqrt{x})}{(x+3)-x}$$ $$=(\\sqrt{x+3}+\\sqrt{x})-(\\sqrt{x+3}-\\sqrt{x})=2\\sqrt{x}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레 분모를 가진 두 무리식의 차를 간단히 하는 대수 연산 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모를 합차 공식으로 유리화한 뒤 동류항 √(x+3)을 소거하는 대수식 정리 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 형태의 분모를 유리화하여 동류항을 정리하는 1단계 기본 연산 문항이다.",
    "primaryMethod": "두 분수의 분모를 합차 공식으로 유리화하여 분모 3을 약분한 뒤 (√(x+3)+√x)-(√(x+3)-√x)=2√x로 정리한다.",
    "decisiveStep": "합차 공식으로 분모를 (x+3)-x=3으로 만들어 분자의 3과 약분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "P119-Q03",
    "sourceLocation": "P119 #03",
    "displayNo": 3,
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "양수 $x$, $y$에 대하여 $x+y=6\\sqrt{2}$, $xy=9$일 때, $\\dfrac{\\sqrt{x}-\\sqrt{y}}{\\sqrt{x}+\\sqrt{y}}$의 값은? (단, $x>y$)",
    "choices": [
      "$2-\\sqrt{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\sqrt{2}-1$",
      "$1$",
      "$\\sqrt{2}$"
    ],
    "answer": "③",
    "solution": "주어진 식의 분모를 유리화하면 $$\\frac{\\sqrt{x}-\\sqrt{y}}{\\sqrt{x}+\\sqrt{y}}=\\frac{(\\sqrt{x}-\\sqrt{y})^2}{(\\sqrt{x}+\\sqrt{y})(\\sqrt{x}-\\sqrt{y})}=\\frac{x+y-2\\sqrt{xy}}{x-y}$$ 이때 곱셈 공식의 변형에 의하여 $$(x-y)^2=(x+y)^2-4xy=(6\\sqrt{2})^2-4\\times 9=72-36=36$$ 이고, $x>y$이므로 $x-y=6$이다. 따라서 구하는 식의 값은 $$\\frac{x+y-2\\sqrt{xy}}{x-y}=\\frac{6\\sqrt{2}-2\\sqrt{9}}{6}=\\frac{6\\sqrt{2}-6}{6}=\\sqrt{2}-1$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 양수의 합과 곱이 주어졌을 때 무리식의 값을 구하는 대수 계산 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모의 유리화와 곱셈 공식의 변형 (x-y)^2=(x+y)^2-4xy를 이용한 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화와 곱셈 공식의 변형을 결합하고 대소 조건으로 부호를 결정하는 2단계 유형 문항이다.",
    "primaryMethod": "주어진 식의 분모를 유리화해 (x+y-2√(xy))/(x-y)로 정리하고 (x-y)^2=(x+y)^2-4xy=36과 x>y에서 x-y=6을 구해 대입하여 √2-1을 얻는다.",
    "decisiveStep": "분모를 유리화한 식의 분모 x-y를 구하기 위해 곱셈 공식의 변형과 x>y 조건으로 x-y=6을 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "P119-Q04",
    "sourceLocation": "P119 #04",
    "displayNo": 4,
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "$f(x)=\\dfrac{1}{\\sqrt{x+10}+\\sqrt{x+9}}$일 때, $f(0)+f(1)+f(2)+\\cdots+f(26)$의 값은?",
    "choices": [
      "$3$",
      "$6-\\sqrt{10}$",
      "$4$",
      "$2\\sqrt{3}$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$f(x)$의 분모를 유리화하면 $$f(x)=\\frac{\\sqrt{x+10}-\\sqrt{x+9}}{(\\sqrt{x+10}+\\sqrt{x+9})(\\sqrt{x+10}-\\sqrt{x+9})}=\\frac{\\sqrt{x+10}-\\sqrt{x+9}}{(x+10)-(x+9)}=\\sqrt{x+10}-\\sqrt{x+9}$$ 따라서 구하는 합은 $$f(0)+f(1)+f(2)+\\cdots+f(26)$$ $$=(\\sqrt{10}-\\sqrt{9})+(\\sqrt{11}-\\sqrt{10})+(\\sqrt{12}-\\sqrt{11})+\\cdots+(\\sqrt{36}-\\sqrt{35})$$ $$=\\sqrt{36}-\\sqrt{9}=6-3=3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리식 f(x)에 x=0, 1, ..., 26을 대입한 함숫값의 합을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(x)=√(x+10)-√(x+9)로 유리화한 뒤 이웃한 항을 연쇄 소거하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화를 통해 일반항을 차의 꼴로 바꾸고 망원급수 소거 규칙을 적용하는 2단계 문항이다.",
    "primaryMethod": "f(x)의 분모를 유리화해 √(x+10)-√(x+9)로 변형한 뒤 x=0부터 26까지 대입해 이웃한 항을 연쇄 소거하여 √36-√9=3을 구한다.",
    "decisiveStep": "f(x)=√(x+10)-√(x+9)로 유리화하여 가운데 항들이 모두 소거되고 양 끝 항 √36과 -√9만 남음을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 5,
    "sourceQid": "P119-Q05",
    "sourceLocation": "P119 #05",
    "displayNo": 5,
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=-\\sqrt{5-x}+2$의 정의역이 $\\{x\\mid x\\le a\\}$, 치역이 $\\{y\\mid y\\le b\\}$일 때, $a+b$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "근호 안의 식의 값이 $0$ 이상이어야 하므로 $$5-x \\ge 0 \\implies x \\le 5$$ 따라서 정의역은 $\\{x\\mid x\\le 5\\}$이므로 $a=5$이다. 또, $-\\sqrt{5-x} \\le 0$이므로 $$y=-\\sqrt{5-x}+2 \\le 2$$ 따라서 치역은 $\\{y\\mid y\\le 2\\}$이므로 $b=2$이다. $$\\therefore; a+b=5+2=7$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 식에서 정의역과 치역의 경계 상수를 구하는 기본 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근호 안이 0 이상인 조건 5-x>=0과 근호 앞 부호 -√(5-x)<=0에서 바로 a=5, b=2를 구하는 1단계 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 식에서 근호 안과 근호 앞의 부호를 이용해 정의역과 치역을 바로 판독하는 1단계 기본 문항이다.",
    "primaryMethod": "근호 안이 0 이상인 조건 5-x>=0에서 정의역 상한 a=5를 구하고 -√(5-x)<=0에서 치역 상한 b=2를 구해 a+b=7을 계산한다.",
    "decisiveStep": "근호 안의 조건 5-x>=0과 근호 앞 음수 부호로부터 x<=5, y<=2를 각각 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "P119-Q06",
    "sourceLocation": "P119 #06",
    "displayNo": 6,
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\dfrac{ax-3}{x+b}$의 그래프의 점근선의 방정식이 $x=-11$, $y=-2$일 때, 함수 $y=\\sqrt{ax+b}$의 정의역에 속하는 자연수의 개수는? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "유리함수 $y=\\dfrac{ax-3}{x+b}$의 그래프의 점근선의 방정식은 $x=-b$, $y=a$이므로 $$-b=-11,\\quad a=-2 \\implies a=-2,\\quad b=11$$ 이를 무리함수의 식에 대입하면 $y=\\sqrt{-2x+11}$이고, 정의역은 근호 안의 식의 값이 $0$ 이상인 실수 전체의 집합이므로 $$-2x+11 \\ge 0 \\implies 2x \\le 11 \\implies x \\le \\frac{11}{2}$$ 따라서 정의역에 속하는 자연수는 $1,2,3,4,5$의 $5$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 점근선 방정식으로부터 계수를 구해 무리함수의 정의역 내 자연수 개수를 세는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점근선 공식 x=-b, y=a로 상수를 구하고 일차부등식 -2x+11>=0을 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 점근선 공식과 무리함수의 정의역 조건을 순차적으로 연결하는 2단계 유형 문항이다.",
    "primaryMethod": "유리함수의 점근선 x=-b=-11, y=a=-2에서 a=-2, b=11을 구한 뒤 무리함수 y=√(-2x+11)의 정의역 조건 x<=11/2를 만족시키는 자연수 개수 5를 구한다.",
    "decisiveStep": "유리함수의 점근선에서 구한 a=-2, b=11을 무리함수에 대입하여 -2x+11>=0을 세우는 단계",
    "crossConceptKeys": [
      "H22-C2-08-FUNCTION_BASIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "P120-Q07",
    "sourceLocation": "P120 #07",
    "displayNo": 7,
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\sqrt{9-3x}+b$의 그래프는 함수 $y=\\sqrt{kx}$ ($k\\ne 0$)의 그래프를 $x$축의 방향으로 $a$만큼, $y$축의 방향으로 $5$만큼 평행이동한 것일 때, $a+b+k$의 값은? (단, $a$, $b$, $k$는 상수이다.)",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "④",
    "solution": "함수 $y=\\sqrt{9-3x}+b$의 식을 변형하면 $$y=\\sqrt{-3(x-3)}+b$$ 이므로 이 그래프는 함수 $y=\\sqrt{-3x}$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $b$만큼 평행이동한 것이다. 따라서 $$k=-3,\\quad a=3,\\quad b=5$$ 이므로 $$a+b+k=3+5+(-3)=5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 평행이동 전후 식을 비교하여 상수 a, b, k를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근호 안의 식 9-3x를 -3(x-3)으로 묶어 평행이동량을 비교하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 식을 표준형으로 묶어 평행이동량과 계수를 비교하는 1~2단계 기본 문항이다.",
    "primaryMethod": "주어진 무리함수를 표준형 y=√(-3(x-3))+b로 변형하여 기본형 y=√(kx)의 평행이동 식 y=√(k(x-a))+5와 비교해 k=-3, a=3, b=5 및 합 5를 구한다.",
    "decisiveStep": "근호 안의 9-3x를 x의 계수 -3으로 묶어 √(-3(x-3))으로 변형하는 단계",
    "crossConceptKeys": [
      "H22-C2-04-TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-267",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 8,
    "sourceQid": "P120-Q08",
    "sourceLocation": "P120 #08",
    "displayNo": 8,
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\sqrt{a(x-3)}$ ($a<0$)의 그래프와 함수 $y=\\dfrac{x-9}{x-3}$의 그래프가 제$1$사분면에서 만날 때, 실수 $a$의 값의 범위는?",
    "choices": [
      "$a<-3$",
      "$a<-2$",
      "$a<0$",
      "$-3<a<0$",
      "$-2<a<0$"
    ],
    "answer": "①",
    "solution": "유리함수의 식을 변형하면 $$y=\\frac{x-9}{x-3}=\\frac{(x-3)-6}{x-3}=-\\frac{6}{x-3}+1$$ 이므로 점근선의 방정식은 $x=3$, $y=1$이고, $x=0$일 때 $y=3$이므로 점 $(0,3)$을 지난다. 한편 $a<0$이므로 무리함수 $y=\\sqrt{a(x-3)}$의 그래프는 점 $(3,0)$에서 시작하여 왼쪽 위로 뻗어 나가며, $x=0$일 때 $y=\\sqrt{-3a}$이다. 따라서 두 그래프가 제$1$사분면($0<x<3$, $y>0$)에서 만나려면 $x=0$에서 무리함수의 함숫값이 유리함수의 $y$절편 $3$보다 커야 하므로 $$\\sqrt{-3a} > 3 \\implies -3a > 9 \\implies a < -3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수와 유리함수가 제1사분면에서 만날 조건을 묻는 문항으로 원본에 발문 그림이 없음."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 시작점이 유리함수의 점근선 위에 놓이는 구조를 파악해 제1사분면 교점 조건을 y절편 부등식으로 전환하는 3단계 문항이다.",
    "primaryMethod": "0<x<3에서 유리함수 y=(x-9)/(x-3)이 (0,3)에서 +∞로 증가하고 무리함수 y=√(a(x-3))이 (3,0)에서 (0,√(-3a))로 증가함을 이용해 y절편 조건 √(-3a)>3에서 a<-3을 구한다.",
    "decisiveStep": "유리함수의 수직점근선 x=3과 무리함수의 시작점 (3,0)의 x좌표가 같으므로 0<x<3에서 교차할 필요충분조건이 x=0에서의 함숫값 비교 √(-3a)>3임을 파악하는 단계",
    "crossConceptKeys": [
      "H22-C2-08-FUNCTION_BASIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 9,
    "sourceQid": "P120-Q09",
    "sourceLocation": "P120 #09",
    "displayNo": 9,
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\sqrt{-4x+36}+a$의 그래프가 제$3$사분면을 지나지 않도록 하는 실수 $a$의 값의 범위는?",
    "choices": [
      "$a \\le -6$",
      "$a < -6$",
      "$a \\ge -6$",
      "$a > -6$",
      "$-9 \\le a < 0$"
    ],
    "answer": "③",
    "solution": "함수 $y=\\sqrt{-4x+36}+a=\\sqrt{-4(x-9)}+a$의 그래프는 함수 $y=\\sqrt{-4x}$의 그래프를 $x$축의 방향으로 $9$만큼, $y$축의 방향으로 $a$만큼 평행이동한 것이다. 따라서 시작점이 $(9,a)$이고 왼쪽 위로 뻗어 나가므로, 이 그래프가 제$3$사분면을 지나지 않으려면 $x=0$일 때의 함숫값($y$절편)이 $0$ 이상이어야 한다. $$\\sqrt{36}+a \\ge 0 \\implies 6+a \\ge 0 \\implies a \\ge -6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수 그래프가 제3사분면을 지나지 않을 조건을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 진행 방향을 파악하고 특정 사분면을 지나지 않기 위한 y절편의 부호 및 경계 등호 포함 여부를 결정하는 2단계 문항이다.",
    "primaryMethod": "시작점이 (9,a)이고 왼쪽 위로 뻗는 무리함수 y=√(-4x+36)+a가 제3사분면을 지나지 않도록 y절편 6+a>=0에서 a>=-6을 구한다.",
    "decisiveStep": "그래프가 원점을 지날 때도 제3사분면을 지나지 않으므로 x=0에서의 함숫값 6+a>=0에 등호를 포함시키는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 10,
    "sourceQid": "P120-Q10",
    "sourceLocation": "P120 #10",
    "displayNo": 10,
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=-\\sqrt{ax+b}+c$의 그래프가 점 $(-3,2)$에서 시작하여 점 $(0,-1)$을 지날 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은?",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "②",
    "solution": "주어진 함수의 그래프는 함수 $y=-\\sqrt{ax}$ ($a>0$)의 그래프를 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $2$만큼 평행이동한 것이므로 $$y=-\\sqrt{a(x+3)}+2$$ 이 그래프가 점 $(0,-1)$을 지나므로 $$-1=-\\sqrt{3a}+2 \\implies \\sqrt{3a}=3 \\implies 3a=9 \\implies a=3$$ 따라서 $$y=-\\sqrt{3(x+3)}+2=-\\sqrt{3x+9}+2$$ 이므로 $a=3$, $b=9$, $c=2$이다. $$\\therefore; a+b+c=3+9+2=14$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 제시된 그래프의 시작점 (-3, 2)와 y절편 (0, -1)을 대입해 미정계수를 구하는 풀이이므로 별도의 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 그래프에서 시작점과 축 교점을 읽어 무리함수의 미정계수를 복원하는 2단계 문항이다.",
    "primaryMethod": "그래프의 시작점 (-3,2)로 표준형 y=-√(a(x+3))+2를 세우고 y절편 (0,-1)을 대입해 a=3, b=9, c=2 및 합 14를 구한다.",
    "decisiveStep": "시작점 (-3,2)를 이용해 y=-√(a(x+3))+2로 식을 세운 뒤 (0,-1)을 대입하여 a=3을 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-270",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "P120-Q11",
    "sourceLocation": "P120 #11",
    "displayNo": 11,
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=-\\sqrt{8-2x}+1$에 대하여 보기에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기> ㄱ. 정의역은 $\\{x\\mid x\\le 4\\}$이고, 치역은 $\\{y\\mid y\\ge 1\\}$이다. ㄴ. 그래프는 제$2$사분면을 지나지 않는다. ㄷ. 그래프를 평행이동하면 $y=-\\sqrt{6-2x}$의 그래프와 겹쳐진다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "함수 $y=-\\sqrt{8-2x}+1=-\\sqrt{-2(x-4)}+1$의 그래프는 함수 $y=-\\sqrt{-2x}$의 그래프를 $x$축의 방향으로 $4$만큼, $y$축의 방향으로 $1$만큼 평행이동한 것이다. ㄱ. 정의역은 $\\{x\\mid x\\le 4\\}$이고, 치역은 $\\{y\\mid y\\le 1\\}$이다. (거짓) ㄴ. 시작점이 $(4,1)$이고 왼쪽 아래로 뻗어 나가며, $x=0$일 때 $y=1-2\\sqrt{2}<0$이므로 그래프는 제$1$, $3$, $4$사분면만을 지나고 제$2$사분면을 지나지 않는다. (참) ㄷ. $y=-\\sqrt{6-2x}=-\\sqrt{-2(x-3)}$이므로 두 함수 모두 $y=-\\sqrt{-2x}$의 그래프를 평행이동한 것이어서 평행이동하면 서로 겹쳐진다. (참) 따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수 식이 주어지고 보기의 성질 참·거짓을 판별하는 합답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 정의역·치역, 사분면 통과 여부, 평행이동 포개짐 조건을 종합 판별하는 2단계 합답형 문항이다.",
    "primaryMethod": "y=-√(-2(x-4))+1로 표준형 변형하여 치역이 y<=1(ㄱ 거짓), y절편 1-2√2<0으로 제2사분면 미통과(ㄴ 참), 기본형 y=-√(-2x) 일치로 평행이동 포개짐(ㄷ 참)을 판정한다.",
    "decisiveStep": "표준형 y=-√(-2(x-4))+1에서 시작점 (4,1), 치역 y<=1, y절편 1-2√2<0, 기본형 y=-√(-2x)를 추출하는 단계",
    "crossConceptKeys": [
      "H22-C2-04-TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-266",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  },
  {
    "id": 12,
    "sourceQid": "P121-Q12",
    "sourceLocation": "P121 #12",
    "displayNo": 12,
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\sqrt{16-x}$의 그래프 위의 점 $\\mathrm{A}$에서 $x$축, $y$축에 내린 수선의 발을 각각 $\\mathrm{B}$, $\\mathrm{C}$라 할 때, 직사각형 $\\mathrm{OBAC}$의 둘레의 길이의 최댓값은? (단, $\\mathrm{O}$는 원점이고, 점 $\\mathrm{A}$는 제$1$사분면 위의 점이다.)",
    "choices": [
      "$\\dfrac{65}{2}$",
      "$32$",
      "$\\dfrac{63}{2}$",
      "$31$",
      "$\\dfrac{61}{2}$"
    ],
    "answer": "①",
    "solution": "점 $\\mathrm{A}$가 제$1$사분면 위의 점이므로 $\\mathrm{A}(a,b)$ ($0<a<16$, $0<b<4$)라 하면 $$b=\\sqrt{16-a} \\implies b^2=16-a \\implies a=16-b^2$$ 이다. 이때 $\\mathrm{B}(a,0)$, $\\mathrm{C}(0,b)$이므로 직사각형 $\\mathrm{OBAC}$의 둘레의 길이는 $$2(\\overline{\\mathrm{OB}}+\\overline{\\mathrm{OC}})=2(a+b)=2(16-b^2+b)$$ $$=-2b^2+2b+32=-2\\left(b-\\frac{1}{2}\\right)^2+\\frac{65}{2} \\quad (0<b<4)$$ 따라서 직사각형 $\\mathrm{OBAC}$의 둘레의 길이의 최댓값은 $b=\\dfrac{1}{2}$일 때 $\\dfrac{65}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 직사각형 OBAC가 포함된 그래프가 제시되어 있고 해설은 a=16-b^2을 이용한 이차함수의 최댓값 풀이이므로 별도의 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수 그래프 위의 점의 좌표를 이차식 관계로 바꾸어 도형 둘레의 최댓값을 이차함수 최대·최소로 해결하는 3단계 활용 문항이다.",
    "primaryMethod": "제1사분면 위의 점 A(a,b)에서 b=√(16-a)를 a=16-b^2(0<b<4)으로 나타내고 직사각형 둘레 2(a+b)=-2(b-1/2)^2+65/2의 최댓값 65/2를 구한다.",
    "decisiveStep": "b=√(16-a)를 제곱하여 a=16-b^2으로 바꿈으로써 둘레 2(a+b)를 b에 대한 이차함수로 치환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 13,
    "sourceQid": "P121-Q13",
    "sourceLocation": "P121 #13",
    "displayNo": 13,
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "두 함수 $y=\\sqrt{x+5}$, $y=\\sqrt{x+4}$의 그래프가 직선 $x=k$ ($k=0,1,2,3,\\cdots$)와 만나는 점을 각각 $\\mathrm{P}_k$, $\\mathrm{Q}_k$라 할 때, $\\overline{\\mathrm{P}_0\\mathrm{Q}_0}+\\overline{\\mathrm{P}_1\\mathrm{Q}_1}+\\overline{\\mathrm{P}2\\mathrm{Q}2}+\\cdots+\\overline{\\mathrm{P}{76}\\mathrm{Q}{76}}$의 값은?",
    "choices": [
      "$10$",
      "$9$",
      "$8$",
      "$7$",
      "$6$"
    ],
    "answer": "④",
    "solution": "두 함수 $y=\\sqrt{x+5}$, $y=\\sqrt{x+4}$의 그래프가 직선 $x=k$와 만나는 점은 각각 $$\\mathrm{P}_k(k,\\sqrt{k+5}),\\quad \\mathrm{Q}_k(k,\\sqrt{k+4})$$ 이므로 선분 $\\mathrm{P}_k\\mathrm{Q}_k$의 길이는 $$\\overline{\\mathrm{P}_k\\mathrm{Q}_k}=\\sqrt{k+5}-\\sqrt{k+4}$$ 이다. 따라서 구하는 합은 $$\\overline{\\mathrm{P}_0\\mathrm{Q}_0}+\\overline{\\mathrm{P}_1\\mathrm{Q}_1}+\\overline{\\mathrm{P}2\\mathrm{Q}2}+\\cdots+\\overline{\\mathrm{P}{76}\\mathrm{Q}{76}}$$ $$=(\\sqrt{5}-\\sqrt{4})+(\\sqrt{6}-\\sqrt{5})+(\\sqrt{7}-\\sqrt{6})+\\cdots+(\\sqrt{81}-\\sqrt{80})$$ $$=-\\sqrt{4}+\\sqrt{81}=-2+9=7$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 두 무리함수 그래프가 제시되어 있고 해설은 P_kQ_k=√(k+5)-√(k+4)의 연쇄 소거 계산이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리함수 그래프 사이의 세로 선분 길이를 일반항으로 세워 망원급수로 합산하는 2단계 문항이다.",
    "primaryMethod": "직선 x=k와 두 무리함수의 교점 사이의 거리 P_kQ_k=√(k+5)-√(k+4)를 k=0부터 76까지 더하여 연쇄 소거로 √81-√4=7을 구한다.",
    "decisiveStep": "선분 P_kQ_k의 길이를 두 함숫값의 차 √(k+5)-√(k+4)로 나타내어 이웃한 항들이 소거됨을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 14,
    "sourceQid": "P121-Q14",
    "sourceLocation": "P121 #14",
    "displayNo": 14,
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "$-3 \\le x \\le a$에서 함수 $y=-\\sqrt{x+4}+6$의 최댓값이 $b$, 최솟값이 $3$일 때, $a+b$의 값은?",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "②",
    "solution": "함수 $y=-\\sqrt{x+4}+6$의 그래프는 오른쪽 아래로 향하므로 $x$의 값이 증가할 때 $y$의 값은 감소한다. 따라서 $-3 \\le x \\le a$에서 $x=-3$일 때 최댓값 $b$를 가지므로 $$b=-\\sqrt{-3+4}+6=-1+6=5$$ 이고, $x=a$일 때 최솟값 $3$을 가지므로 $$-\\sqrt{a+4}+6=3 \\implies \\sqrt{a+4}=3 \\implies a+4=9 \\implies a=5$$ $$\\therefore; a+b=5+5=10$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 정의역에서 무리함수의 최댓값과 최솟값이 주어졌을 때 미지수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단조감소하는 무리함수의 양 끝점 함숫값으로 최댓값과 최솟값을 구하는 1~2단계 기본 문항이다.",
    "primaryMethod": "감소하는 무리함수 y=-√(x+4)+6에서 x=-3일 때 최댓값 b=5를 구하고 x=a일 때 최솟값 -√(a+4)+6=3에서 a=5를 구해 a+b=10을 얻는다.",
    "decisiveStep": "함수가 감소하므로 구간의 왼쪽 끝 x=-3에서 최댓값, 오른쪽 끝 x=a에서 최솟값을 가짐을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 15,
    "sourceQid": "P121-Q15",
    "sourceLocation": "P121 #15",
    "displayNo": 15,
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "$-2 \\le x \\le 5$에서 함수 $f(x)=\\sqrt{-2x+12}+a$의 최댓값이 $8$일 때, $f(a)$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$10$",
      "$9$",
      "$8$",
      "$7$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "함수 $f(x)=\\sqrt{-2x+12}+a=\\sqrt{-2(x-6)}+a$의 그래프는 $x$의 값이 증가할 때 $y$의 값이 감소한다. 따라서 $-2 \\le x \\le 5$에서 $f(x)$는 $x=-2$일 때 최댓값 $8$을 가지므로 $$f(-2)=\\sqrt{-2\\times(-2)+12}+a=\\sqrt{16}+a=4+a=8 \\implies a=4$$ 따라서 $f(x)=\\sqrt{-2x+12}+4$이므로 $$f(a)=f(4)=\\sqrt{-2\\times 4+12}+4=\\sqrt{4}+4=2+4=6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간에서 무리함수의 최댓값으로 상수 a를 구한 뒤 f(a)를 계산하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 증감을 판별해 최댓값 조건으로 미정계수 a를 구하고 다시 함숫값 f(a)를 계산하는 2단계 문항이다.",
    "primaryMethod": "감소하는 무리함수 f(x)=√(-2x+12)+a가 구간 [-2,5]의 왼쪽 끝 x=-2에서 최댓값 f(-2)=4+a=8을 가짐을 이용해 a=4를 구하고 f(4)=6을 계산한다.",
    "decisiveStep": "근호 안의 x의 계수가 음수(-2)이므로 함수가 감소하여 x=-2에서 최댓값 8을 가짐을 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 16,
    "sourceQid": "P121-Q16",
    "sourceLocation": "P121 #16",
    "displayNo": 16,
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "두 집합 $$A=\\left\\{(x,y)\\mid y=\\sqrt{x+4}-1\\right\\},\\quad B=\\left\\{(x,y)\\mid y=x+k\\right\\}$$ 에 대하여 $n(A\\cap B)=2$를 만족시키는 실수 $k$의 값의 범위는 $\\alpha \\le k < \\beta$이다. $\\alpha+\\beta$의 값은?",
    "choices": [
      "$\\dfrac{23}{4}$",
      "$6$",
      "$\\dfrac{25}{4}$",
      "$\\dfrac{13}{2}$",
      "$\\dfrac{27}{4}$"
    ],
    "answer": "③",
    "solution": "$n(A\\cap B)=2$이므로 함수 $y=\\sqrt{x+4}-1$의 그래프와 직선 $y=x+k$가 서로 다른 두 점에서 만나야 한다. (i) 직선 $y=x+k$가 무리함수의 시작점 $(-4,-1)$을 지날 때 $$-1=-4+k \\implies k=3$$ (ii) 직선 $y=x+k$가 함수 $y=\\sqrt{x+4}-1$의 그래프에 접할 때 $$\\sqrt{x+4}-1=x+k \\implies \\sqrt{x+4}=x+k+1$$ 양변을 제곱하여 정리하면 $$x+4=x^2+2(k+1)x+(k+1)^2 \\implies x^2+(2k+1)x+k^2+2k-3=0$$ 이 이차방정식의 판별식을 $D$라 하면 $$D=(2k+1)^2-4(k^2+2k-3)=-4k+13=0 \\implies k=\\frac{13}{4}$$ (i), (ii)에 의하여 서로 다른 두 점에서 만나는 $k$의 값의 범위는 $3 \\le k < \\dfrac{13}{4}$이므로 $$\\alpha=3,\\quad \\beta=\\frac{13}{4} \\implies \\alpha+\\beta=3+\\frac{13}{4}=\\frac{25}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합으로 표현된 무리함수와 직선의 교점 개수가 2가 되는 k의 범위를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합의 원소 개수를 무리함수와 직선의 교점 개수로 해석하고 시작점 통과 경계와 접선 경계를 모두 구해야 하는 3단계 문항이다.",
    "primaryMethod": "무리함수 y=√(x+4)-1과 직선 y=x+k가 두 점에서 만날 조건으로 시작점 (-4,-1)을 지날 때 k=3과 접할 때 판별식 D=-4k+13=0에서 k=13/4를 구해 합 25/4를 얻는다.",
    "decisiveStep": "양변을 제곱한 이차방정식의 판별식 D=0(k=13/4)과 시작점 (-4,-1) 통과 조건(k=3)을 결합해 3<=k<13/4를 결정하는 단계",
    "crossConceptKeys": [
      "H22-C2-05-SET_OPERATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 17,
    "sourceQid": "P122-Q17",
    "sourceLocation": "P122 #17",
    "displayNo": 17,
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\sqrt{|x-4|}$의 그래프와 직선 $y=mx$가 서로 다른 세 점에서 만나도록 하는 실수 $m$의 값의 범위는?",
    "choices": [
      "$0 < m < \\dfrac{1}{4}$",
      "$-\\dfrac{1}{4} < m < 0$",
      "$-\\dfrac{1}{4} < m < \\dfrac{1}{4}$",
      "$0 < m < \\dfrac{1}{2}$",
      "$-\\dfrac{1}{2} < m < \\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "절댓값 기호 안의 식의 부호에 따라 구간을 나누면 $$y=\\begin{cases} \\sqrt{x-4} & (x \\ge 4) \\\\ \\sqrt{-x+4} & (x < 4) \\end{cases}$$ 이다. 직선 $y=mx$는 원점 $(0,0)$을 지나는 직선이므로 서로 다른 세 점에서 만나려면 $m>0$이어야 한다. (i) 직선 $y=mx$가 함수 $y=\\sqrt{x-4}$ ($x\\ge 4$)의 그래프에 접할 때 $$mx=\\sqrt{x-4} \\implies m^2x^2-x+4=0$$ 이 이차방정식의 판별식을 $D$라 하면 $$D=(-1)^2-4\\times m^2\\times 4=1-16m^2=0 \\implies m^2=\\frac{1}{16}$$ $m>0$이므로 $m=\\dfrac{1}{4}$이다. (ii) 직선 $y=mx$가 점 $(4,0)$을 지날 때 $m=0$이다. 따라서 서로 다른 세 점에서 만나도록 하는 $m$의 값의 범위는 $$0 < m < \\frac{1}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 기호를 포함한 무리함수와 원점 직선이 세 점에서 만날 기울기 범위를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 포함된 무리함수를 구간별로 나누어 두 갈래 그래프를 그리고 원점 회전 직선과의 접선 판별식을 결합하는 4단계 심화 문항이다.",
    "primaryMethod": "y=√|x-4|를 x>=4와 x<4의 두 갈래로 나누어 원점 직선 y=mx가 오른쪽 갈래 y=√(x-4)에 접할 때의 기울기 m=1/4과 점 (4,0)을 지날 때의 기울기 m=0 사이인 0<m<1/4를 구한다.",
    "decisiveStep": "x<4 갈래와는 m>0일 때 항상 한 점에서 만나므로 오른쪽 갈래 y=√(x-4)와 서로 다른 두 점에서 만날 조건 0<m<1/4로 귀착시키는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 18,
    "sourceQid": "P122-Q18",
    "sourceLocation": "P122 #18",
    "displayNo": 18,
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=\\sqrt{-3x}$의 그래프 위의 점 $\\mathrm{P}$가 두 점 $\\mathrm{O}(0,0)$, $\\mathrm{A}(-12,6)$ 사이를 움직일 때, 삼각형 $\\mathrm{AOP}$의 넓이의 최댓값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "직선 $\\mathrm{OA}$의 기울기는 $\\dfrac{6-0}{-12-0}=-\\dfrac{1}{2}$이므로, 삼각형 $\\mathrm{AOP}$의 넓이가 최대가 되는 경우는 점 $\\mathrm{P}$가 기울기가 $-\\dfrac{1}{2}$이고 함수 $y=\\sqrt{-3x}$의 그래프에 접하는 직선 $y=-\\dfrac{1}{2}x+k$의 접점일 때이다. $$-\\frac{1}{2}x+k=\\sqrt{-3x}$$ 양변을 제곱하여 정리하면 $$\\frac{1}{4}x^2-kx+k^2=-3x \\implies x^2+4(3-k)x+4k^2=0$$ 이 이차방정식의 판별식을 $D$라 하면 $$\\frac{D}{4}=4(3-k)^2-4k^2=36-24k=0 \\implies k=\\frac{3}{2}$$ 따라서 접선의 방정식은 $y=-\\dfrac{1}{2}x+\\dfrac{3}{2}$, 즉 $x+2y-3=0$이다. $\\triangle\\mathrm{AOP}$에서 선분 $\\mathrm{OA}$를 밑변으로 할 때 높이는 원점 $\\mathrm{O}(0,0)$과 직선 $x+2y-3=0$ 사이의 거리와 같으므로 $$h=\\frac{|-3|}{\\sqrt{1^2+2^2}}=\\frac{3\\sqrt{5}}{5}$$ 또, $\\overline{\\mathrm{OA}}=\\sqrt{(-12)^2+6^2}=6\\sqrt{5}$이므로 삼각형 $\\mathrm{AOP}$의 넓이의 최댓값은 $$\\frac{1}{2}\\times 6\\sqrt{5}\\times \\frac{3\\sqrt{5}}{5}=9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수 그래프 위의 동점 P와 두 고정점 O, A가 이루는 삼각형 넓이의 최댓값을 묻는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곡선 위의 동점이 만드는 삼각형 넓이의 최댓값을 평행 접선 조건, 판별식, 점과 직선 사이의 거리 공식으로 통합해 해결하는 4단계 심화 문항이다.",
    "primaryMethod": "직선 OA와 평행한 접선 y=-x/2+k를 판별식 D/4=36-24k=0으로 구해 k=3/2을 얻고, 밑변 OA=6√5와 점과 직선 사이의 거리 h=3√5/5로 삼각형 넓이의 최댓값 9를 계산한다.",
    "decisiveStep": "삼각형 AOP의 넓이가 최대일 조건을 직선 OA와 평행한 직선이 무리함수에 접할 때로 해석하여 판별식 D=0을 세우는 단계",
    "crossConceptKeys": [
      "H22-C2-01-DISTANCE",
      "H22-C2-02-LINE"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 19,
    "sourceQid": "P122-Q19",
    "sourceLocation": "P122 #19",
    "displayNo": 19,
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "정의역이 $\\{x\\mid x>1\\}$인 함수 $$f(x)=\\begin{cases} \\dfrac{-x+2}{x-1} & (1<x\\le 2) \\\\ -\\sqrt{x-2} & (x>2) \\end{cases}$$ 에 대하여 $f\\left(\\dfrac{11}{10}\\right)\\times f^{-1}(k)=54$일 때, 상수 $k$의 값은?",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "$1 < \\dfrac{11}{10} \\le 2$이므로 유리함수의 식에 대입하면 $$f\\left(\\frac{11}{10}\\right)=\\frac{-\\dfrac{11}{10}+2}{\\dfrac{11}{10}-1}=\\frac{\\dfrac{9}{10}}{\\dfrac{1}{10}}=9$$ 이를 주어진 등식에 대입하면 $$9\\times f^{-1}(k)=54 \\implies f^{-1}(k)=6$$ 역함수의 성질에 의하여 $k=f(6)$이고, $6>2$이므로 무리함수의 식에 대입하면 $$k=f(6)=-\\sqrt{6-2}=-2$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별로 정의된 유리·무리함수에서 함숫값과 역함숫값의 곱 조건으로 상수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=11/10과 x=6이 속하는 정의역 구간에 각각 대입하여 계산하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별로 정의된 유리·무리함수의 정의역 범위를 구분하여 함숫값과 역함수 조건을 처리하는 2단계 문항이다.",
    "primaryMethod": "1<11/10<=2에서 f(11/10)=9를 구해 f^{-1}(k)=6을 얻고, 역함수 성질 k=f(6)을 x>2 구간의 무리함수에 대입하여 k=-√(6-2)=-2를 구한다.",
    "decisiveStep": "f(11/10)=9를 통해 f^{-1}(k)=6을 구한 뒤 역함수를 직접 구하지 않고 k=f(6)으로 바꾸어 x>2 구간 식에 대입하는 단계",
    "crossConceptKeys": [
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 20,
    "sourceQid": "P122-Q20",
    "sourceLocation": "P122 #20",
    "displayNo": 20,
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $f(x)=\\sqrt{ax+b}$에 대하여 $y=f(x)$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 점 $(1,3)$에서 만날 때, $f^{-1}(5)$의 값은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "함수 $y=f(x)$의 그래프가 점 $(1,3)$을 지나므로 $$f(1)=3 \\implies \\sqrt{a+b}=3 \\implies a+b=9 \\quad \\cdots\\cdots\\text{㉠}$$ 또, 역함수 $y=f^{-1}(x)$의 그래프가 점 $(1,3)$을 지나므로 $$f^{-1}(1)=3 \\implies f(3)=1 \\implies \\sqrt{3a+b}=1 \\implies 3a+b=1 \\quad \\cdots\\cdots\\text{㉡}$$ ㉠, ㉡을 연립하여 풀면 $a=-4$, $b=13$이므로 $f(x)=\\sqrt{-4x+13}$이다. $f^{-1}(5)=k$라 하면 $f(k)=5$이므로 $$\\sqrt{-4k+13}=5 \\implies -4k+13=25 \\implies -4k=12 \\implies k=-3$$ $$\\therefore; f^{-1}(5)=-3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원래 함수와 역함수의 교점 좌표가 주어졌을 때 미정계수와 역함숫값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(1)=3, f(3)=1의 연립방정식으로 a=-4, b=13을 구하고 f(k)=5를 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소하는 무리함수와 그 역함수가 직선 y=x 밖의 점 (1,3)에서 만날 때 대칭점 (3,1)도 함께 지남을 이용하는 2단계 문항이다.",
    "primaryMethod": "y=f(x)와 y=f^{-1}(x)가 점 (1,3)에서 만나므로 f(1)=3, f(3)=1을 연립해 a=-4, b=13을 구한 뒤 f(k)=5에서 √(-4k+13)=5를 풀어 f^{-1}(5)=-3을 얻는다.",
    "decisiveStep": "역함수 그래프가 점 (1,3)을 지난다는 조건 f^{-1}(1)=3을 f(3)=1로 바꾸어 f(1)=3과 연립하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 21,
    "sourceQid": "P122-Q21",
    "sourceLocation": "P122 #21",
    "displayNo": 21,
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $f(x)=\\sqrt{10x-6}-1$의 역함수를 $g(x)$라 할 때, 두 함수 $y=f(x)$, $y=g(x)$의 그래프의 두 교점 사이의 거리는?",
    "choices": [
      "$6\\sqrt{2}$",
      "$7\\sqrt{2}$",
      "$8\\sqrt{2}$",
      "$9\\sqrt{2}$",
      "$10\\sqrt{2}$"
    ],
    "answer": "①",
    "solution": "함수 $f(x)=\\sqrt{10x-6}-1$은 $x$의 값이 증가할 때 $y$의 값도 증가하므로, 두 함수 $y=f(x)$와 $y=g(x)$의 그래프의 교점은 함수 $y=f(x)$의 그래프와 직선 $y=x$의 교점과 일치한다. $$\\sqrt{10x-6}-1=x \\implies \\sqrt{10x-6}=x+1$$ 양변을 제곱하여 정리하면 $$10x-6=x^2+2x+1 \\implies x^2-8x+7=0 \\implies (x-1)(x-7)=0$$ 따라서 $x=1$ 또는 $x=7$이므로 두 교점의 좌표는 $(1,1)$, $(7,7)$이다. 두 교점 사이의 거리는 $$\\sqrt{(7-1)^2+(7-1)^2}=6\\sqrt{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "증가하는 무리함수와 그 역함수의 두 교점 사이의 거리를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "증가하는 무리함수와 역함수의 교점을 직선 y=x와의 교점으로 바꾸어 두 점 사이의 거리를 구하는 2단계 대표 유형 문항이다.",
    "primaryMethod": "증가하는 무리함수 f(x)=√(10x-6)-1과 역함수 g(x)의 교점을 y=x와의 교점 방정식 √(10x-6)=x+1로 구해 두 교점 (1,1), (7,7) 사이의 거리 6√2를 계산한다.",
    "decisiveStep": "f(x)와 역함수 g(x)의 교점을 직선 y=x와의 연립방정식 x^2-8x+7=0의 해 x=1, 7로 구하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE",
      "H22-C2-01-DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 22,
    "sourceQid": "P123-Q22",
    "sourceLocation": "P123 #22",
    "displayNo": 22,
    "sourceOrdinal": 22,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $f(x)=\\sqrt{4x+8}+m$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 서로 다른 두 점에서 만나도록 하는 실수 $m$의 값의 범위가 $a < m \\le b$일 때, $ab$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "함수 $f(x)=\\sqrt{4x+8}+m$은 증가하는 함수이므로 역함수 $y=f^{-1}(x)$의 그래프와 서로 다른 두 점에서 만나려면 직선 $y=x$와 서로 다른 두 점에서 만나야 한다. (i) 함수 $y=\\sqrt{4x+8}+m$의 그래프의 시작점 $(-2,m)$이 직선 $y=x$ 위에 있을 때 $$m=-2$$ (ii) 함수 $y=\\sqrt{4x+8}+m$의 그래프가 직선 $y=x$에 접할 때 $$\\sqrt{4x+8}+m=x \\implies \\sqrt{4x+8}=x-m$$ 양변을 제곱하여 정리하면 $$4x+8=x^2-2mx+m^2 \\implies x^2-2(m+2)x+m^2-8=0$$ 이 이차방정식의 판별식을 $D$라 하면 $$\\frac{D}{4}=(m+2)^2-(m^2-8)=4m+12=0 \\implies m=-3$$ (i), (ii)에 의하여 서로 다른 두 점에서 만나는 $m$의 값의 범위는 $-3 < m \\le -2$이므로 $$a=-3,\\quad b=-2 \\implies ab=(-3)\\times(-2)=6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수와 그 역함수가 서로 다른 두 점에서 만나도록 하는 m의 범위를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수와의 두 교점 조건을 y=x와의 위치 관계로 치환하고 시작점 통과 경계와 판별식 D=0 접선 경계를 결합하는 3단계 문항이다.",
    "primaryMethod": "증가하는 무리함수 f(x)=√(4x+8)+m과 역함수가 두 점에서 만날 조건을 y=x와의 두 점 교차로 바꾸어 시작점 (-2,m)이 y=x 위에 있을 때 b=-2와 접할 때 D/4=4m+12=0에서 a=-3을 구해 ab=6을 얻는다.",
    "decisiveStep": "직선 y=x와 두 점에서 만나는 상한은 시작점 (-2,m)이 y=x 위에 놓일 때(m=-2)이고 하한은 접할 때(m=-3)임을 판별하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 23,
    "sourceQid": "P123-Q23",
    "sourceLocation": "P123 #23",
    "displayNo": 23,
    "sourceOrdinal": 23,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $f(x)=\\begin{cases} 2-\\sqrt{4x} & (x\\ge 0) \\\\ \\sqrt{4-4x} & (x<0) \\end{cases}$에 대하여 $(f^{-1}\\circ f^{-1})(a)=25$를 만족시키는 상수 $a$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$(f^{-1}\\circ f^{-1})(a)=f^{-1}(f^{-1}(a))=25$에서 역함수의 성질에 의하여 $$f^{-1}(a)=f(25) \\implies a=f(f(25))$$ 이다. $25\\ge 0$이므로 $$f(25)=2-\\sqrt{4\\times 25}=2-10=-8$$ 이고, $-8<0$이므로 $$a=f(-8)=\\sqrt{4-4\\times(-8)}=\\sqrt{36}=6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 무리함수에서 역함수 2회 합성 등식을 만족시키는 상수 a를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 성질로 a=f(f(25))로 변환한 뒤 25>=0과 -8<0에 맞춰 두 번 대입하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수의 합성 등식을 원래 함수의 합성값 계산으로 전환하고 부호에 따라 구간별 식을 선택해 대입하는 2단계 문항이다.",
    "primaryMethod": "(f^{-1}∘f^{-1})(a)=25를 역함수 성질로 a=f(f(25))로 바꾸고, 25>=0에서 f(25)=-8을 구한 뒤 -8<0 구간 식에 대입해 a=f(-8)=6을 구한다.",
    "decisiveStep": "역함수를 구하지 않고 (f^{-1}∘f^{-1})(a)=25의 양변에 f를 두 번 적용해 a=f(f(25))로 바꾸는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_COMPOSITION",
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 24,
    "sourceQid": "P123-Q24",
    "sourceLocation": "P123 #24",
    "displayNo": 24,
    "sourceOrdinal": 24,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_BASIC",
      "H22-C2-09-RADICAL"
    ],
    "content": "함수 $y=a\\sqrt{b-x}+c$의 그래프가 점 $(1,4)$에서 시작하여 원점 $\\mathrm{O}(0,0)$을 지날 때, 함수 $y=\\dfrac{ax+b}{x+c}$의 그래프에 대한 설명으로 옳은 것은? (단, $a$, $b$, $c$는 상수이다.)",
    "choices": [
      "점근선의 방정식이 $x=4$, $y=4$이고 제$1$, $2$, $4$사분면을 지난다.",
      "점근선의 방정식이 $x=4$, $y=4$이고 제$1$, $3$, $4$사분면을 지난다.",
      "점근선의 방정식이 $x=-4$, $y=-4$이고 $y$절편이 음수여서 제$2$, $3$, $4$사분면을 지난다.",
      "점근선의 방정식이 $x=-4$, $y=-4$이고 $y$절편이 $\\dfrac{1}{4}$이어서 제$1$, $2$, $3$, $4$사분면을 모두 지난다.",
      "점근선의 방정식이 $x=-4$, $y=4$이고 원점을 지난다."
    ],
    "answer": "④",
    "solution": "주어진 무리함수의 그래프는 시작점이 $(1,4)$이고 왼쪽 아래로 뻗어 나가므로 $b=1$, $c=4$ ($a<0$)이다. 즉, $y=a\\sqrt{1-x}+4$의 그래프가 원점 $(0,0)$을 지나므로 $$0=a\\sqrt{1-0}+4 \\implies a=-4$$ 따라서 $a=-4$, $b=1$, $c=4$를 유리함수의 식에 대입하면 $$y=\\frac{-4x+1}{x+4}=\\frac{-4(x+4)+17}{x+4}=\\frac{17}{x+4}-4$$ 이므로 점근선의 방정식은 $x=-4$, $y=-4$이다. 또, $x=0$일 때 $y=\\dfrac{1}{4}>0$이므로 $y$절편이 $\\dfrac{1}{4}$이어서 제$1$, $2$, $3$, $4$사분면을 모두 지나는 ④가 옳다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 그래프에서 미정계수를 복원하고 이를 유리함수에 대입하여 점근선과 y절편 부호로 사분면 개형을 판별하는 3단계 통합 문항이다.",
    "primaryMethod": "무리함수 그래프의 시작점 (1,4)와 원점 (0,0) 통과로 a=-4, b=1, c=4를 구하고 유리함수 y=(-4x+1)/(x+4)=17/(x+4)-4의 점근선 x=-4, y=-4와 y절편 1/4>0을 확인해 개형을 판별한다.",
    "decisiveStep": "무리함수에서 구한 계수 a=-4, b=1, c=4로 유리함수 y=(-4x+1)/(x+4)를 세우고 y절편 1/4>0으로 원점 위쪽 통과 여부를 확인하는 단계",
    "crossConceptKeys": [
      "H22-C2-08-FUNCTION_BASIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 25,
    "sourceQid": "P123-Q25",
    "sourceLocation": "P123 #25",
    "displayNo": 25,
    "sourceOrdinal": 25,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-RADICAL",
    "category": "무리함수",
    "tags": [
      "H22-C2-09",
      "H22-C2-09-FUNCTION_INVERSE",
      "H22-C2-09-RADICAL"
    ],
    "content": "$x>3$에서 정의된 두 함수 $f(x)=\\sqrt{x+3}$, $g(x)=\\dfrac{2x+6}{x-3}$에 대하여 $\\left((g\\circ f)^{-1}\\circ g\\circ g\\right)(15)$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "합성함수의 역함수의 성질 $(g\\circ f)^{-1}=f^{-1}\\circ g^{-1}$에 의하여 $$\\left((g\\circ f)^{-1}\\circ g\\circ g\\right)(15)=\\left(f^{-1}\\circ g^{-1}\\circ g\\circ g\\right)(15)=(f^{-1}\\circ g)(15)=f^{-1}(g(15))$$ 이다. 이때 $$g(15)=\\frac{2\\times 15+6}{15-3}=\\frac{36}{12}=3$$ 이므로 $f^{-1}(g(15))=f^{-1}(3)$이다. $f^{-1}(3)=k$ ($k>3$)라 하면 $f(k)=3$이므로 $$\\sqrt{k+3}=3 \\implies k+3=9 \\implies k=6$$ $$\\therefore; \\left((g\\circ f)^{-1}\\circ g\\circ g\\right)(15)=6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수와 무리함수의 합성함수·역함수 성질을 이용해 함숫값을 계산하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "(g∘f)^{-1}=f^{-1}∘g^{-1}로 식을 f^{-1}(g(15))로 단순화한 뒤 대수적으로 계산하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수의 역함수 성질로 항등함수를 소거하고 유리함수의 함숫값과 무리함수의 역함숫값을 차례로 구하는 2단계 문항이다.",
    "primaryMethod": "역함수 성질 (g∘f)^{-1}=f^{-1}∘g^{-1}로 주어진 합성식을 f^{-1}(g(15))로 단순화한 뒤 g(15)=3을 구하고 f(k)=√(k+3)=3에서 k=6을 구한다.",
    "decisiveStep": "((g∘f)^{-1}∘g∘g)(15)를 (f^{-1}∘g^{-1}∘g∘g)(15)=f^{-1}(g(15))로 소거하여 역함수 계산 횟수를 줄이는 단계",
    "crossConceptKeys": [
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-07-FUNCTION_COMPOSITION",
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  }
];
