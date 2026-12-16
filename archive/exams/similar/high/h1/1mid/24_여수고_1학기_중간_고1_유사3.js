window.examTitle = "24_여수고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2024 여수고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "24_여수고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/24_여수고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 23,
  "totalScore": 99.9,
  "ans_seq": [
    3,
    3,
    2,
    2,
    4,
    1,
    1,
    4,
    1,
    5,
    5,
    1,
    3,
    5,
    5,
    2,
    2,
    3,
    4,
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1,
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "동류항",
      "계수의 합"
    ],
    "content": "세 다항식 $A=x^2-2x+3$, $B=2x^2+x-1$, $C=-x^2+3x+2$에 대하여 $3A-(2B-C)=ax^2+bx+c$일 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [3.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "주어진 식을 정리하면\n$$3A-(2B-C)=3A-2B+C$$\n$$=3(x^2-2x+3)-2(2x^2+x-1)+(-x^2+3x+2)$$\n동류항끼리 모으면\n$$=(3-4-1)x^2+(-6-2+3)x+(9+2+2)=-2x^2-5x+13$$\n따라서 $a=-2$, $b=-5$, $c=13$이므로\n$$a+b+c=-2+(-5)+13=6$$",
    "questionPlan": {
      "reason": "세 다항식의 일차결합 3A-(2B-C)를 계산해 계수의 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "괄호를 풀어 동류항을 정리하고 a=-2, b=-5, c=13의 합 6을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 다항식 $A, B, C$를 새로 설정하고 $3A-(2B-C)$의 전개 계수 합을 구하게 했다.",
    "primaryMethod": "$3A-2B+C$에 $A, B, C$를 대입해 동류항끼리 정리한다.",
    "decisiveStep": "$-2x^2-5x+13$에서 $a+b+c=6$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-002",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 포물선과 상수함수의 위치 관계",
    "tags": [
      "이차함수",
      "직선",
      "교점"
    ],
    "content": "이차함수 $y=x^2-6x+4$의 그래프와 직선 $y=k$가 만나지 않도록 하는 정수 $k$의 최댓값은? [3.5점]",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "③",
    "solution": "이차함수 $y=x^2-6x+4$를 표준형으로 변형하면\n$$y=(x-3)^2-5$$\n이 그래프는 아래로 볼록하고 최솟값이 $-5$이므로, 직선 $y=k$와 만나지 않으려면\n$$k<-5$$\n따라서 정수 $k$의 최댓값은 $-6$이다.",
    "questionPlan": {
      "reason": "이차함수 y=x^2-6x+4와 수평선 y=k가 만나지 않는 정수 k의 최댓값을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 (x-3)^2-5의 최솟값 -5보다 작은 정수 최댓값 -6을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차함수의 최솟값 $-5$를 구한 뒤 직선 $y=k$와 만나지 않는 정수 최댓값 $-6$을 찾게 했다.",
    "primaryMethod": "표준형 $y=(x-3)^2-5$에서 최솟값 $-5$를 구한다.",
    "decisiveStep": "만나지 않는 조건 $k<-5$에서 정수 최댓값 $-6$을 결정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-034",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1,
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 곱셈공식의 변형",
    "tags": [
      "곱셈공식",
      "유리식",
      "대칭식"
    ],
    "content": "$x=\\sqrt{3}+1$, $y=\\sqrt{3}-1$일 때, $\\dfrac{x^3}{y}+\\dfrac{y^3}{x}$의 값은? [3.6점]",
    "choices": [
      "$24$",
      "$28$",
      "$32$",
      "$36$",
      "$40$"
    ],
    "answer": "②",
    "solution": "주어진 $x, y$의 합과 곱은\n$$x+y=2\\sqrt{3}, \\quad xy=(\\sqrt{3}+1)(\\sqrt{3}-1)=2$$\n곱셈공식의 변형에 의하여\n$$x^2+y^2=(x+y)^2-2xy=(2\\sqrt{3})^2-2\\cdot 2=12-4=8$$\n$$x^4+y^4=(x^2+y^2)^2-2(xy)^2=8^2-2\\cdot 2^2=64-8=56$$\n따라서\n$$\\frac{x^3}{y}+\\frac{y^3}{x}=\\frac{x^4+y^4}{xy}=\\frac{56}{2}=28$$",
    "questionPlan": {
      "reason": "켤레 무리수 x, y에 대해 x^3/y+y^3/x의 값을 곱셈공식 변형으로 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x+y=2sqrt(3), xy=2에서 x^2+y^2=8, x^4+y^4=56을 순차 계산해 28을 얻는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차수를 $4$차로 높인 $\\frac{x^3}{y}+\\frac{y^3}{x}$를 물어 $x^2+y^2$에서 $x^4+y^4$로 두 단계 변형하게 했다.",
    "primaryMethod": "$x+y=2\\sqrt{3}$, $xy=2$에서 $x^2+y^2=8$을 먼저 구한다.",
    "decisiveStep": "$x^4+y^4=(x^2+y^2)^2-2(xy)^2=56$을 이용해 $\\frac{56}{2}=28$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "standardUnit": "이차방정식",
    "standardUnitOrder": 6,
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "두 근의 차"
    ],
    "content": "이차방정식 $x^2-6x+3k+2=0$의 두 근의 차가 $4$일 때, 상수 $k$의 값은? [3.6점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2-6x+3k+2=0$의 두 근을 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의하여\n$$\\alpha+\\beta=6, \\quad \\alpha\\beta=3k+2$$\n두 근의 차가 $4$이므로 $|\\alpha-\\beta|=4$이다. 양변을 제곱하면\n$$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=6^2-4(3k+2)=36-12k-8=28-12k$$\n따라서 $28-12k=4^2=16$이므로\n$$12k=12 \\implies k=1$$",
    "questionPlan": {
      "reason": "이차방정식의 두 근의 차가 4일 때 상수항의 미정계수 k를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(alpha-beta)^2=(alpha+beta)^2-4*alpha*beta=16 식을 세워 k=1을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 차를 $4$로, 상수항을 $3k+2$로 새로 설정해 근과 계수의 관계로 $k=1$을 구하게 했다.",
    "primaryMethod": "근과 계수의 관계로 $\\alpha+\\beta=6$, $\\alpha\\beta=3k+2$를 세운다.",
    "decisiveStep": "$(\\alpha-\\beta)^2=36-4(3k+2)=16$을 풀어 $k=1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 나머지정리",
    "tags": [
      "나머지정리",
      "미정계수"
    ],
    "content": "다항식 $P(x)=x^3+ax^2+bx-4$를 $x^2-x-6$으로 나누었을 때의 나머지가 $2x+8$일 때, 상수 $a, b$에 대하여 $ab$의 값은? [3.6점]",
    "choices": [
      "$-12$",
      "$-8$",
      "$-7$",
      "$-6$",
      "$-4$"
    ],
    "answer": "④",
    "solution": "나눗셈의 몫을 $Q(x)$라 하면 $x^2-x-6=(x-3)(x+2)$이므로\n$$P(x)=(x-3)(x+2)Q(x)+2x+8$$\n양변에 $x=3$과 $x=-2$를 각각 대입하면\n$$P(3)=27+9a+3b-4=2(3)+8=14 \\implies 9a+3b=-9 \\implies 3a+b=-3$$\n$$P(-2)=-8+4a-2b-4=2(-2)+8=4 \\implies 4a-2b=16 \\implies 2a-b=8$$\n두 식을 더하면 $5a=5$에서 $a=1$이고, $b=-6$이다.\n따라서 $ab=1\\times(-6)=-6$이다.",
    "questionPlan": {
      "reason": "삼차다항식을 인수분해되는 이차식으로 나눈 나머지로 두 미정계수 a, b를 구해 ab를 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=3, x=-2를 대입해 3a+b=-3과 2a-b=8을 연립하여 a=1, b=-6, ab=-6을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수를 $(x-3)(x+2)$로 바꾸고 나머지 $2x+8$을 이용해 연립일차방정식 $a=1, b=-6$을 풀게 했다.",
    "primaryMethod": "$x^2-x-6=(x-3)(x+2)$의 근 $x=3, -2$를 대입해 두 식을 얻는다.",
    "decisiveStep": "$3a+b=-3$과 $2a-b=8$을 연립해 $a=1, b=-6$, $ab=-6$을 구한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 거듭제곱",
    "tags": [
      "복소수",
      "거듭제곱",
      "주기성"
    ],
    "content": "복소수 $\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{24}+\\left(\\dfrac{1-i}{1+i}\\right)^{25}$을 간단히 하면? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$1-i$",
      "$1+i$",
      "$-1-i$",
      "$-1+i$",
      "$2i$"
    ],
    "answer": "①",
    "solution": "각 밑의 제곱과 분모 실수화를 먼저 계산하면\n$$\\left(\\frac{1+i}{\\sqrt{2}}\\right)^2=\\frac{1+2i-1}{2}=i$$\n$$\\frac{1-i}{1+i}=\\frac{(1-i)^2}{(1+i)(1-i)}=\\frac{-2i}{2}=-i$$\n따라서 $i^4=1$이고 $(-i)^4=1$이므로\n$$\\left(\\frac{1+i}{\\sqrt{2}}\\right)^{24}=i^{12}=(i^4)^3=1$$\n$$\\left(\\frac{1-i}{1+i}\\right)^{25}=(-i)^{25}=\\{(-i)^4\\}^6(-i)=-i$$\n그러므로 구하는 식의 값은 $1-i$이다.",
    "questionPlan": {
      "reason": "복소수 (1+i)/sqrt(2)의 24제곱과 (1-i)/(1+i)의 25제곱의 합을 간단히 하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제곱과 실수화로 i와 -i로 바꾼 뒤 4주기 성질로 1-i를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호와 지수를 $24, 25$로 바꾸어 $i^{12}+(-i)^{25}=1-i$가 나오도록 새로 구성했다.",
    "primaryMethod": "$\\left(\\frac{1+i}{\\sqrt{2}}\\right)^2=i$와 $\\frac{1-i}{1+i}=-i$로 간단히 한다.",
    "decisiveStep": "$i^{12}+(-i)^{25}=1-i$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3,
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 복이차식의 인수분해",
    "tags": [
      "인수분해",
      "복이차식",
      "합답형"
    ],
    "content": "다음 &lt;보기&gt;의 다항식 중 $x^4-5x^2+4$의 인수인 것만을 있는 대로 고른 것은? [3.8점]<br><br>&lt;보기&gt;<br>ㄱ. $x-1$<br>ㄴ. $x+4$<br>ㄷ. $x^2-4$<br>ㄹ. $x^3+2x^2-x-2$<br>ㅁ. $x^2+x+2$",
    "choices": [
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㅁ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ, ㅁ"
    ],
    "answer": "①",
    "solution": "주어진 다항식을 인수분해하면\n$$x^4-5x^2+4=(x^2-1)(x^2-4)=(x-1)(x+1)(x-2)(x+2)$$\n<보기>의 각 식을 인수분해하여 확인하면 다음과 같다.\nㄱ. $x-1$은 인수이다.\nㄴ. $x+4$는 인수가 아니다.\nㄷ. $x^2-4=(x-2)(x+2)$이므로 인수이다.\nㄹ. $x^3+2x^2-x-2=x^2(x+2)-(x+2)=(x+2)(x-1)(x+1)$이므로 인수이다.\nㅁ. $x^2+x+2$는 인수가 아니다.\n따라서 인수인 것은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "reason": "사차 복이차식 x^4-5x^2+4를 인수분해한 뒤 보기 다항식 중 인수인 것을 고르는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(x-1)(x+1)(x-2)(x+2)로 인수분해한 뒤 보기의 각 식과 대조해 ㄱ, ㄷ, ㄹ을 고르는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복이차식 $x^4-5x^2+4$의 4개 일차인수 조합으로 삼차 인수 $x^3+2x^2-x-2$까지 판별하게 했다.",
    "primaryMethod": "$x^4-5x^2+4=(x-1)(x+1)(x-2)(x+2)$로 완전히 인수분해한다.",
    "decisiveStep": "보기의 삼차식 ㄹ이 $(x+2)(x-1)(x+1)$임을 확인해 ㄱ, ㄷ, ㄹ을 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1,
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 조립제법과 나눗셈",
    "tags": [
      "다항식의 나눗셈",
      "조립제법",
      "몫",
      "나머지"
    ],
    "content": "다항식 $2x^3-5x^2+5x-4$를 $2x-3$으로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(1)+R$의 값은? [3.8점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "④",
    "solution": "$2x^3-5x^2+5x-4$를 $x-\\dfrac{3}{2}$로 나눈 몫과 나머지를 조립제법으로 구하면\n$$2x^3-5x^2+5x-4=\\left(x-\\frac{3}{2}\\right)(2x^2-2x+2)-1$$\n우변의 일차식에 $2$를 곱하고 몫을 $2$로 나누면\n$$2x^3-5x^2+5x-4=(2x-3)(x^2-x+1)-1$$\n따라서 몫은 $Q(x)=x^2-x+1$, 나머지는 $R=-1$이므로\n$$Q(1)+R=(1-1+1)+(-1)=0$$",
    "questionPlan": {
      "reason": "삼차다항식을 일차식 2x-3으로 나눈 몫 Q(x)와 나머지 R을 구해 Q(1)+R을 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조립제법 후 일차항 계수 2로 몫을 보정해 Q(x)=x^2-x+1, R=-1을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수를 $2x-3$으로 바꾸어 조립제법의 몫을 $2$로 나누는 보정 단계를 포함시켰다.",
    "primaryMethod": "조립제법으로 $x-\\frac{3}{2}$로 나눈 식 $(x-\\frac{3}{2})(2x^2-2x+2)-1$을 구한다.",
    "decisiveStep": "$2x-3$으로 변형해 $Q(x)=x^2-x+1, R=-1$을 얻어 $Q(1)+R=0$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 활용 > 제한된 범위에서의 최대·최소",
    "tags": [
      "이차함수",
      "제한된 범위",
      "최댓값"
    ],
    "content": "$k\\le x\\le 3$에서 이차함수 $y=x^2-2x-4$의 최댓값이 $11$일 때, 상수 $k$의 값은? (단, $k<1$) [3.8점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "이차함수 $y=x^2-2x-4=(x-1)^2-5$의 그래프는 아래로 볼록하고 대칭축이 $x=1$이다.\n$k<1$이므로 구간 $k\\le x\\le 3$에서 최댓값은 구간의 양 끝점 $x=k$ 또는 $x=3$에서 갖는다.\n$x=3$일 때의 함숫값은 $y=(3-1)^2-5=-1\\ne 11$이므로, 최댓값 $11$은 $x=k$에서 갖는다.\n따라서 $k^2-2k-4=11$에서\n$$k^2-2k-15=(k-5)(k+3)=0$$\n$k<1$이므로 $k=-3$이다.",
    "questionPlan": {
      "reason": "구간 k<=x<=3에서 아래로 볼록한 이차함수의 최댓값이 11일 때 왼쪽 끝점 k를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭축 x=1과 오른쪽 끝값 -1을 확인해 x=k에서 최댓값 11이 됨을 보여 k=-3을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 이차함수에서 왼쪽 끝점 $k$가 미지수인 구간 $k\\le x\\le 3$의 최댓값 $11$ 조건으로 $k=-3$을 구하게 했다.",
    "primaryMethod": "표준형 $y=(x-1)^2-5$에서 $x=3$의 함숫값 $-1$을 확인한다.",
    "decisiveStep": "$x=k$에서 $k^2-2k-4=11$ ($k<1$)을 풀어 $k=-3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 항등식과 x축 접선 조건",
    "tags": [
      "이차함수",
      "판별식",
      "항등식"
    ],
    "content": "이차함수 $y=x^2+2(k-a)x+k^2-6k+b$의 그래프가 실수 $k$의 값에 관계없이 항상 $x$축에 접할 때, 상수 $a, b$에 대하여 $ab$의 값은? [3.9점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$24$",
      "$27$"
    ],
    "answer": "⑤",
    "solution": "이차함수의 그래프가 $x$축에 접하므로 이차방정식 $x^2+2(k-a)x+k^2-6k+b=0$의 판별식 $D=0$이어야 한다.\n$$\\frac{D}{4}=(k-a)^2-(k^2-6k+b)=(k^2-2ak+a^2)-(k^2-6k+b)$$\n$$=(6-2a)k+(a^2-b)=0$$\n이 등식이 실수 $k$의 값에 관계없이 항상 성립하므로\n$$6-2a=0, \\quad a^2-b=0$$\n따라서 $a=3$, $b=3^2=9$이므로 $ab=27$이다.",
    "questionPlan": {
      "reason": "매개변수 k의 값에 관계없이 항상 x축에 접하는 이차함수의 계수 ab를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 D/4=0을 k에 대한 항등식으로 정리해 (6-2a)k+(a^2-b)=0에서 a=3, b=9를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수 $2(k-a)$와 상수항 $k^2-6k+b$를 새로 구성해 $a=3, b=9$를 구하게 했다.",
    "primaryMethod": "판별식 $\\frac{D}{4}=(k-a)^2-(k^2-6k+b)=0$을 $k$에 대해 정리한다.",
    "decisiveStep": "$k$에 대한 항등식 조건에서 $6-2a=0, a^2-b=0$을 풀어 $ab=27$을 얻는다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 삼차식으로 나눈 나머지",
    "tags": [
      "나머지정리",
      "삼차식 나머지"
    ],
    "content": "다항식 $P(x)$를 $(x-2)^2$으로 나누었을 때의 나머지가 $3x-1$이고, $x+1$로 나누었을 때의 나머지가 $5$이다. $P(x)$를 $(x-2)^2(x+1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(0)$의 값은? [3.9점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "다항식 $P(x)$를 $(x-2)^2(x+1)$로 나누었을 때의 몫을 $Q(x)$라 하면, 나머지 $R(x)$는 이차 이하의 다항식이고 $(x-2)^2$으로 나눈 나머지가 $3x-1$이므로\n$$P(x)=(x-2)^2(x+1)Q(x)+a(x-2)^2+3x-1$$\n즉, $R(x)=a(x-2)^2+3x-1$이다.\n한편 $P(x)$를 $x+1$로 나눈 나머지가 $5$이므로 $P(-1)=R(-1)=5$이다.\n$$a(-1-2)^2+3(-1)-1=5 \\implies 9a-4=5 \\implies a=1$$\n따라서 $R(x)=(x-2)^2+3x-1=x^2-x+3$이므로 $R(0)=3$이다.",
    "questionPlan": {
      "reason": "이차완전제곱식과 일차식 나머지 조건으로 삼차식 나눗셈의 나머지 R(0)을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R(x)=a(x-2)^2+3x-1로 두고 P(-1)=5에서 a=1을 구해 R(0)=3을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수를 $(x-2)^2(x+1)$로 바꾸고 $R(x)=x^2-x+3$의 상수항 $R(0)=3$을 구하게 했다.",
    "primaryMethod": "$R(x)=a(x-2)^2+3x-1$로 놓고 $P(-1)=5$를 대입해 $a=1$을 구한다.",
    "decisiveStep": "$R(x)=x^2-x+3$을 구해 $R(0)=3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "나머지정리와 인수분해 > 조건부 항등식",
    "tags": [
      "항등식",
      "미정계수법"
    ],
    "content": "$2x+y=1$을 만족시키는 모든 실수 $x, y$에 대하여 등식 $ax^2+bxy+cy^2=4$가 항상 성립할 때, 상수 $a, b, c$에 대하여 $a+b+c$의 값은? [4.0점]",
    "choices": [
      "$36$",
      "$32$",
      "$28$",
      "$24$",
      "$20$"
    ],
    "answer": "①",
    "solution": "$2x+y=1$에서 $y=1-2x$를 주어진 등식에 대입하면\n$$ax^2+bx(1-2x)+c(1-2x)^2=4$$\n좌변을 $x$에 대하여 내림차순으로 정리하면\n$$(a-2b+4c)x^2+(b-4c)x+c=4$$\n이 등식이 모든 실수 $x$에 대하여 항상 성립하므로\n$$a-2b+4c=0, \\quad b-4c=0, \\quad c=4$$\n따라서 $c=4$, $b=4c=16$, $a=2b-4c=32-16=16$이다.\n그러므로 $a+b+c=16+16+4=36$이다.",
    "questionPlan": {
      "reason": "관계식 2x+y=1을 만족하는 모든 실수 x, y에 대한 항등식에서 계수 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y=1-2x를 대입해 x에 대한 항등식으로 정리하고 c=4, b=16, a=16을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "관계식을 $2x+y=1$, 우변을 $4$로 바꾸어 $y=1-2x$ 대입 후 $a=16, b=16, c=4$를 구하게 했다.",
    "primaryMethod": "$y=1-2x$를 대입하여 $(a-2b+4c)x^2+(b-4c)x+c=4$로 정리한다.",
    "decisiveStep": "항등식 조건으로 $c=4, b=16, a=16$을 구해 합 $36$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 다항식의 나눗셈과 함숫값",
    "tags": [
      "나머지정리",
      "다항식의 나눗셈",
      "몫"
    ],
    "content": "다항식 $P(x)$를 $x^3+3x$로 나누었을 때의 몫은 $x-2$, 나머지는 $2x+5$이다. $P(x)$를 $x+1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(2)-R$의 값은? [4.1점]",
    "choices": [
      "$-21$",
      "$-19$",
      "$-17$",
      "$-15$",
      "$-13$"
    ],
    "answer": "③",
    "solution": "주어진 조건에서\n$$P(x)=(x^3+3x)(x-2)+2x+5$$\n또한 $P(x)$를 $x+1$로 나누었을 때의 몫이 $Q(x)$, 나머지가 $R$이므로\n$$P(x)=(x+1)Q(x)+R$$\n나머지정리에 의하여 $R=P(-1)$이므로\n$$R=(-1-3)(-1-2)+2(-1)+5=(-4)(-3)+3=15$$\n한편 $x=2$를 두 식에 각각 대입하면\n$$P(2)=(8+6)(2-2)+2(2)+5=9$$\n$$P(2)=3Q(2)+R=3Q(2)+15$$\n따라서 $3Q(2)+15=9$에서 $3Q(2)=-6 \\implies Q(2)=-2$이다.\n그러므로 $Q(2)-R=-2-15=-17$이다.",
    "questionPlan": {
      "reason": "나눗셈 항등식으로 표현된 P(x)를 x+1로 나눈 몫 Q(2)와 나머지 R의 차를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "R=P(-1)=15를 먼저 구한 뒤 P(2)=3Q(2)+15=9에서 Q(2)=-2를 구해 -17을 얻는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수 $x^3+3x$와 몫 $x-2$를 새로 설정하고 $x=2$ 대입으로 $P(2)$에서 $Q(2)=-2$를 역산하게 했다.",
    "primaryMethod": "나머지정리로 $R=P(-1)=15$를 구한다.",
    "decisiveStep": "$P(2)=3Q(2)+15=9$에서 $Q(2)=-2$를 구해 $Q(2)-R=-17$을 얻는다.",
    "crossConceptKeys": [
      "CC_POLYNOMIAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "standardUnit": "인수분해",
    "standardUnitOrder": 3,
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 공통부분 치환과 완전제곱식",
    "tags": [
      "인수분해",
      "치환",
      "완전제곱식"
    ],
    "content": "다항식 $(x-2)(x+2)(x+4)(x+8)+k$가 $x$에 대한 이차식의 완전제곱식이 되도록 하는 상수 $k$의 값은? [4.1점]",
    "choices": [
      "$100$",
      "$121$",
      "$128$",
      "$136$",
      "$144$"
    ],
    "answer": "⑤",
    "solution": "네 일차식의 상수항의 합이 같아지도록 짝지어 전개하면\n$$(x-2)(x+8)=x^2+6x-16, \\quad (x+2)(x+4)=x^2+6x+8$$\n$t=x^2+6x$로 치환하면 주어진 다항식은\n$$(t-16)(t+8)+k=t^2-8t-128+k=(t-4)^2-144+k$$\n이 식이 $x$에 대한 이차식 $(t-4)^2=(x^2+6x-4)^2$의 완전제곱식이 되려면 상수항이 $0$이어야 하므로\n$$-144+k=0 \\implies k=144$$",
    "questionPlan": {
      "reason": "네 일차식의 곱에 상수 k를 더해 이차식의 완전제곱식이 되도록 k를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "상수항 합이 6으로 같은 쌍끼리 묶어 치환하고 t^2-8t-128+k가 완전제곱식이 되는 k=144를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차인수 $(x-2)(x+2)(x+4)(x+8)$의 짝짓기 합을 $6$으로 새로 구성해 $k=144$를 구하게 했다.",
    "primaryMethod": "$(x-2)(x+8)$과 $(x+2)(x+4)$로 짝지어 $t=x^2+6x$로 치환한다.",
    "decisiveStep": "$(t-16)(t+8)+k=(t-4)^2-144+k$에서 $k=144$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-015",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "복소수 > 이차방정식의 허근 조건과 순서쌍",
    "tags": [
      "이차방정식",
      "허근",
      "판별식",
      "순서쌍"
    ],
    "content": "$1\\le m\\le 5$, $1\\le n\\le 4$인 두 자연수 $m, n$에 대하여 이차방정식 $x^2-mx+n=0$이 서로 다른 두 허근을 갖도록 하는 순서쌍 $(m, n)$의 개수는? [4.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2-mx+n=0$이 서로 다른 두 허근을 가지려면 판별식 $D<0$이어야 한다.\n$$D=m^2-4n<0 \\implies m^2<4n$$\n$1\\le m\\le 5$, $1\\le n\\le 4$인 자연수 $(m, n)$을 $m$의 값에 따라 나누어 세면 다음과 같다.\n- $m=1$: $1<4n \\implies n=1, 2, 3, 4$ ($4$개)\n- $m=2$: $4<4n \\implies n=2, 3, 4$ ($3$개)\n- $m=3$: $9<4n \\implies n=3, 4$ ($2$개)\n- $m=4$: $16<4n \\implies n>4$ (없음)\n- $m=5$: $25<4n \\implies n>6.25$ (없음)\n따라서 구하는 순서쌍 $(m, n)$의 개수는 $4+3+2=9$이다.",
    "questionPlan": {
      "reason": "제한된 자연수 m, n 범위에서 x^2-mx+n=0이 허근을 갖는 순서쌍 개수를 세는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 m^2<4n을 m=1~5별로 나누어 n의 개수를 합산해 9개를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "범위를 $1\\le m\\le 5, 1\\le n\\le 4$로 바꾸어 $m=1, 2, 3$에서만 해가 존재하는 순서쌍 $9$개를 세게 했다.",
    "primaryMethod": "허근 조건 $D=m^2-4n<0$, 즉 $m^2<4n$을 세운다.",
    "decisiveStep": "$m=1(4), m=2(3), m=3(2)$을 합산해 순서쌍 $9$개를 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-031",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 우함수 사차식의 인수분해",
    "tags": [
      "다항식의 나눗셈",
      "인수정리",
      "항등식"
    ],
    "content": "사차다항식 $P(x)=x^4+ax^2+b$가 $x^2-3x+5$로 나누어떨어질 때, 상수 $a, b$에 대하여 $a+b$의 값은? [4.3점]",
    "choices": [
      "$22$",
      "$26$",
      "$28$",
      "$30$",
      "$34$"
    ],
    "answer": "②",
    "solution": "다항식 $P(x)=x^4+ax^2+b$는 $x$의 짝수 차수 항만으로 이루어져 있으므로 모든 $x$에 대하여 $P(-x)=P(x)$이다.\n$P(x)$가 $x^2-3x+5$로 나누어떨어지므로 $x$ 대신 $-x$를 대입하면 $P(x)=P(-x)$는 $(-x)^2-3(-x)+5=x^2+3x+5$로도 나누어떨어진다.\n두 이차식은 서로소이고 $P(x)$는 최고차항 계수가 $1$인 사차식이므로\n$$P(x)=(x^2-3x+5)(x^2+3x+5)=(x^2+5)^2-(3x)^2=x^4+x^2+25$$\n따라서 $a=1$, $b=25$이므로 $a+b=1+25=26$이다.",
    "questionPlan": {
      "reason": "짝수 차수 항만 있는 사차다항식이 x^2-3x+5로 나누어떨어질 때 계수 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(-x)=P(x) 대칭성으로 x^2+3x+5도 인수임을 파악해 (x^2+5)^2-9x^2=x^4+x^2+25에서 a+b=26을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수를 $x^2-3x+5$로 바꾸어 대칭성 $P(-x)=P(x)$와 합차공식 전개로 $a=1, b=25$를 구하게 했다.",
    "primaryMethod": "$P(-x)=P(x)$이므로 $P(x)$가 $x^2+3x+5$로도 나누어떨어짐을 파악한다.",
    "decisiveStep": "$(x^2-3x+5)(x^2+3x+5)=x^4+x^2+25$에서 $a+b=26$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "나머지정리와 인수분해 > 연조립제법과 항등식",
    "tags": [
      "항등식",
      "연조립제법",
      "내림차순"
    ],
    "content": "다항식 $x^3-5x^2+8x-7=a(x-2)^3+b(x-2)^2+c(x-2)+d$가 $x$에 대한 항등식일 때, 상수 $a, b, c, d$에 대하여 $a+2b+3c+4d$의 값은? [4.3점]",
    "choices": [
      "$-11$",
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "$t=x-2$로 치환하면 $x=t+2$이므로\n$$x^3-5x^2+8x-7=(t+2)^3-5(t+2)^2+8(t+2)-7$$\n전개하여 정리하면\n$$=(t^3+6t^2+12t+8)-(5t^2+20t+20)+(8t+16)-7$$\n$$=t^3+t^2-3=(x-2)^3+(x-2)^2-3$$\n따라서 $a=1$, $b=1$, $c=0$, $d=-3$이므로\n$$a+2b+3c+4d=1+2(1)+3(0)+4(-3)=-9$$",
    "questionPlan": {
      "reason": "삼차다항식을 (x-2)의 거듭제곱으로 전개한 항등식 계수의 가중합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "t=x-2 치환(또는 연조립제법)으로 a=1, b=1, c=0, d=-3을 구해 a+2b+3c+4d=-9를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x-2)$의 거듭제곱 전개에서 일차항 계수 $c=0$이 되도록 식을 구성하고 가중합 $a+2b+3c+4d=-9$를 묻도록 발전시켰다.",
    "primaryMethod": "$t=x-2$ 치환 또는 $x=2$ 연조립제법으로 $(x-2)$의 내림차순 계수를 구한다.",
    "decisiveStep": "$a=1, b=1, c=0, d=-3$에서 $a+2b+3c+4d=-9$를 계산한다.",
    "crossConceptKeys": [
      "CC_POLYNOMIAL_DIVISION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "standardUnit": "복소수",
    "standardUnitOrder": 4,
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 켤레복소수 크기 조건과 부정방정식",
    "tags": [
      "복소수",
      "켤레복소수",
      "부정방정식"
    ],
    "content": "두 복소수 $z_1=a+bi$, $z_2=c+di$ ($a, b, c, d$는 자연수이고 $a>b$, $c<d$)가 $z_1\\overline{z_1}=34$, $z_2\\overline{z_2}=13$을 만족시킬 때, 복소수 $z_1z_2$의 실수부분과 허수부분의 합은? (단, $\\overline{z_1}, \\overline{z_2}$는 각각 $z_1, z_2$의 켤레복소수이고 $i=\\sqrt{-1}$이다.) [4.6점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "③",
    "solution": "$z_1\\overline{z_1}=a^2+b^2=34$이고 $a, b$는 $a>b$인 자연수이므로 제곱의 합이 $34$가 되는 경우는 $a=5, b=3$뿐이다. (즉, $z_1=5+3i$)\n또한 $z_2\\overline{z_2}=c^2+d^2=13$이고 $c, d$는 $c<d$인 자연수이므로 $c=2, d=3$이다. (즉, $z_2=2+3i$)\n따라서\n$$z_1z_2=(5+3i)(2+3i)=10+15i+6i+9i^2=1+21i$$\n그러므로 $z_1z_2$의 실수부분은 $1$, 허수부분은 $21$이므로 합은 $1+21=22$이다.",
    "questionPlan": {
      "reason": "두 복소수의 켤레곱이 34, 13인 자연수 쌍을 찾은 뒤 곱 z1*z2의 실수부분과 허수부분 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a^2+b^2=34에서 (5,3), c^2+d^2=13에서 (2,3)을 구하고 z1*z2=1+21i의 실수부·허수부 합 22를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "크기 제곱을 $34, 13$으로 바꾸고 두 복소수의 곱 $z_1z_2$의 실수부분과 허수부분 합을 구하게 했다.",
    "primaryMethod": "$a^2+b^2=34$ ($a>b$)에서 $(5, 3)$, $c^2+d^2=13$ ($c<d$)에서 $(2, 3)$을 찾는다.",
    "decisiveStep": "$z_1z_2=(5+3i)(2+3i)=1+21i$에서 $1+21=22$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "나머지정리와 인수분해 > 인수정리를 이용한 이차식 추론",
    "tags": [
      "인수정리",
      "이차다항식",
      "나누어떨어짐"
    ],
    "content": "최고차항의 계수가 $1$인 이차다항식 $P(x)$에 대하여 $P(2)\\ne 0$이고, 다항식 $P(x)P(x-3)$이 $(x-2)(x-5)$로 나누어떨어질 때, $P(6)$의 값은? [4.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$P(x)P(x-3)$이 $(x-2)(x-5)$로 나누어떨어지므로 인수정리에 의하여 $x=2$와 $x=5$를 대입한 값이 각각 $0$이어야 한다.\n(1) $x=2$ 대입: $P(2)P(-1)=0$. 조건에서 $P(2)\\ne 0$이므로 $P(-1)=0$이다.\n(2) $x=5$ 대입: $P(5)P(2)=0$. 조건에서 $P(2)\\ne 0$이므로 $P(5)=0$이다.\n최고차항의 계수가 $1$인 이차다항식 $P(x)$가 $P(-1)=0$과 $P(5)=0$을 동시에 만족시키므로\n$$P(x)=(x+1)(x-5)$$\n따라서 $P(6)=(6+1)(6-5)=7$이다.",
    "questionPlan": {
      "reason": "P(2)!=0 조건과 P(x)P(x-3)의 나누어떨어짐 조건으로 이차다항식 P(x)를 유일 결정해 P(6)을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=2, 5 대입과 P(2)!=0으로 P(-1)=0, P(5)=0을 확정해 P(x)=(x+1)(x-5), P(6)=7을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "배제 조건 $P(2)\\ne 0$과 제수 $(x-2)(x-5)$를 새로 구성해 $P(-1)=0, P(5)=0$을 동시에 확정하게 했다.",
    "primaryMethod": "$x=2, 5$를 $P(x)P(x-3)=0$에 대입하고 $P(2)\\ne 0$을 적용해 $P(-1)=0, P(5)=0$을 얻는다.",
    "decisiveStep": "$P(x)=(x+1)(x-5)$에서 $P(6)=7$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "standardUnit": "이차방정식과 이차함수",
    "standardUnitOrder": 5,
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 포물선 위의 세 점과 삼각형 넓이",
    "tags": [
      "이차함수",
      "직선의 기울기",
      "삼각형 넓이"
    ],
    "content": "이차함수 $f(x)=x^2-6x+t$의 그래프 위의 서로 다른 두 점 $A(a, k)$, $B(b, k)$ ($a<b<c$)에 대하여, 점 $B$를 지나고 기울기가 $5$인 직선이 이 그래프와 다시 만나는 점을 $C(c, d)$라 하자. 점 $C$를 지나고 기울기가 $3$인 직선이 점 $A$를 지날 때, 삼각형 $ABC$의 넓이는? [4.8점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "④",
    "solution": "두 점 $A(a, k)$, $B(b, k)$의 $y$좌표가 같으므로 이차함수 $f(x)=x^2-6x+t$의 대칭축 $x=3$에 대하여\n$$\\frac{a+b}{2}=3 \\implies a+b=6$$\n직선 $BC$의 기울기가 $5$이므로\n$$\\frac{f(c)-f(b)}{c-b}=\\frac{(c^2-6c+t)-(b^2-6b+t)}{c-b}=b+c-6=5 \\implies b+c=11$$\n마찬가지로 직선 $AC$의 기울기가 $3$이므로\n$$\\frac{f(c)-f(a)}{c-a}=a+c-6=3 \\implies a+c=9$$\n두 식 $b+c=11$, $a+c=9$를 변끼리 빼면 $b-a=2$이다.\n$a+b=6$과 $b-a=2$를 연립하면 $a=2, b=4$이고 $c=7$이다.\n이때 $d-k=f(7)-f(4)=(49-42+t)-(16-24+t)=15$이므로 삼각형 $ABC$의 넓이는\n$$\\frac{1}{2}\\times(b-a)\\times(d-k)=\\frac{1}{2}\\times 2\\times 15=15$$",
    "questionPlan": {
      "engine": "polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        0,
        8
      ],
      "range": [
        -2,
        18
      ],
      "curves": [
        {
          "id": "f",
          "expr": "x*x - 6*x + 10",
          "color": "#111111",
          "label": "y = f(x)"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 2,
          "label": "A(a,k)"
        },
        {
          "x": 4,
          "y": 2,
          "label": "B(b,k)"
        },
        {
          "x": 7,
          "y": 17,
          "label": "C(c,d)"
        }
      ],
      "mode": "OK"
    },
    "solutionPlan": {
      "engine": "polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        0,
        8
      ],
      "range": [
        -2,
        18
      ],
      "curves": [
        {
          "id": "f",
          "expr": "x*x - 6*x + 10",
          "color": "#111111"
        },
        {
          "id": "l_bc",
          "expr": "5*x - 18",
          "color": "#2563eb",
          "style": "dashed",
          "label": "기울기 5"
        },
        {
          "id": "l_ac",
          "expr": "3*x - 4",
          "color": "#dc2626",
          "style": "dashed",
          "label": "기울기 3"
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 2,
          "label": "A(2,k)"
        },
        {
          "x": 4,
          "y": 2,
          "label": "B(4,k)"
        },
        {
          "x": 7,
          "y": 17,
          "label": "C(7,d)"
        }
      ],
      "mode": "OK"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 $x=3$과 두 직선의 기울기 $5, 3$을 새로 설정해 $t$ 소거 후 $a=2, b=4, c=7$과 넓이 $15$를 구하게 했다.",
    "primaryMethod": "대칭성 $a+b=6$과 기울기 식 $b+c-6=5$, $a+c-6=3$을 세운다.",
    "decisiveStep": "연립해 $a=2, b=4, c=7$을 구한 뒤 높이 차 $d-k=15$로 넓이 $15$를 계산한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFF"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "standardUnit": "나머지정리와 인수분해",
    "standardUnitOrder": 2,
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "나머지정리와 인수분해 > 항등식 계수 합",
    "tags": [
      "단답형",
      "항등식",
      "수치대입법"
    ],
    "content": "등식 $(3x-1)^4=a_4x^4+a_3x^3+a_2x^2+a_1x+a_0$이 $x$에 대한 항등식일 때, $a_3+a_1$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-120$",
    "solution": "주어진 항등식의 양변에 $x=1$과 $x=-1$을 각각 대입하면\n$$x=1 \\implies (3-1)^4=16=a_4+a_3+a_2+a_1+a_0$$\n$$x=-1 \\implies (-3-1)^4=256=a_4-a_3+a_2-a_1+a_0$$\n첫째 식에서 둘째 식을 빼면\n$$16-256=2(a_3+a_1) \\implies -240=2(a_3+a_1)$$\n따라서 $a_3+a_1=-120$이다.",
    "questionPlan": {
      "reason": "항등식 (3x-1)^4 전개식의 홀수 차수 계수 합 a_3+a_1을 수치대입법으로 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=1, x=-1 대입 후 두 식을 빼서 2(a_3+a_1)=-240, 즉 -120을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식을 $3x-1$로 바꾸고 짝수항 합 대신 홀수 차수 계수 합 $a_3+a_1=-120$을 구하게 했다.",
    "primaryMethod": "항등식에 $x=1$과 $x=-1$을 각각 대입해 두 식을 얻는다.",
    "decisiveStep": "두 식을 빼서 $2(a_3+a_1)=16-256=-240$에서 $-120$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "standardUnit": "다항식의 연산",
    "standardUnitOrder": 1,
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 나눗셈 항등식과 나머지정리",
    "tags": [
      "서술형",
      "다항식의 나눗셈",
      "나머지정리"
    ],
    "content": "[서술형] 다항식 $P(x)$를 $x^2-2x-8$로 나누었을 때의 몫이 $x^2+3x-1$이고 나머지가 $4x+3$일 때, 다항식 $P(x)$를 $x-4$로 나누었을 때의 나머지를 구하는 과정과 정답을 서술하시오. [7점]",
    "choices": [],
    "answer": "$19$",
    "solution": "다항식 $P(x)$를 $x^2-2x-8$로 나누었을 때의 몫이 $x^2+3x-1$이고 나머지가 $4x+3$이므로 나눗셈에 대한 항등식을 세우면\n$$P(x)=(x^2-2x-8)(x^2+3x-1)+4x+3$$\n이때 $x^2-2x-8=(x-4)(x+2)$이므로\n$$P(x)=(x-4)(x+2)(x^2+3x-1)+4x+3$$\n다항식 $P(x)$를 $x-4$로 나누었을 때의 나머지는 나머지정리에 의하여 $P(4)$와 같으므로 $x=4$를 대입하면\n$$P(4)=0\\cdot(4+2)(16+12-1)+4(4)+3=16+3=19$$\n따라서 구하는 나머지는 $19$이다.",
    "questionPlan": {
      "reason": "나눗셈 항등식으로 주어진 다항식 P(x)를 x-4로 나눈 나머지를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(x)=(x-4)(x+2)(x^2+3x-1)+4x+3에 x=4를 대입해 나머지 19를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제수 $x^2-2x-8=(x-4)(x+2)$가 $x-4$를 인수로 갖도록 구성해 $P(4)=19$를 효율적으로 구하게 했다.",
    "primaryMethod": "$P(x)=(x^2-2x-8)(x^2+3x-1)+4x+3$으로 나눗셈 항등식을 세운다.",
    "decisiveStep": "$x=4$를 대입해 $P(4)=4(4)+3=19$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 8,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "standardUnit": "이차함수의 활용",
    "standardUnitOrder": 13,
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차함수의 활용 > 제한된 범위에서의 최대·최소",
    "tags": [
      "단답형",
      "이차함수",
      "제한된 범위",
      "최댓값",
      "최솟값"
    ],
    "content": "실수 $a, b$에 대하여 이차함수 $f(x)=x^2-2ax+b$에서 $a=-\\dfrac{3}{2}$일 때, $0\\le x\\le 2$에서 $f(x)$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M=3m$일 때, $2a+b$의 값을 구하시오. [8점]",
    "choices": [],
    "answer": "$2$",
    "solution": "$a=-\\dfrac{3}{2}$을 $f(x)=x^2-2ax+b$에 대입하면\n$$f(x)=x^2+3x+b=\\left(x+\\frac{3}{2}\\right)^2+b-\\frac{9}{4}$$\n그래프는 아래로 볼록하고 대칭축은 $x=-\\dfrac{3}{2}$이다.\n대칭축 $x=-\\dfrac{3}{2}$이 구간 $0\\le x\\le 2$의 왼쪽에 있으므로, 이 구간에서 $f(x)$는 $x=0$일 때 최솟값 $m$, $x=2$일 때 최댓값 $M$을 갖는다.\n$$m=f(0)=b, \\quad M=f(2)=4+6+b=b+10$$\n조건 $M=3m$에 대입하면\n$$b+10=3b \\implies 2b=10 \\implies b=5$$\n따라서 $2a+b=2\\left(-\\dfrac{3}{2}\\right)+5=-3+5=2$이다.",
    "questionPlan": {
      "reason": "구간 0<=x<=2에서 대칭축이 구간 밖에 있는 이차함수의 최댓값 M=3m 조건으로 2a+b를 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(x)=x^2+3x+b의 최솟값 m=b, 최댓값 M=b+10을 구해 b+10=3b에서 b=5, 2a+b=2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a=-\\frac{3}{2}$, 구간 $0\\le x\\le 2$로 바꾸어 $m=b, M=b+10$에서 $b=5$와 $2a+b=2$를 구하게 했다.",
    "primaryMethod": "대칭축 $x=-\\frac{3}{2}<0$이므로 $0\\le x\\le 2$에서 $m=f(0)=b$, $M=f(2)=b+10$을 구한다.",
    "decisiveStep": "$b+10=3b$에서 $b=5$를 구해 $2a+b=-3+5=2$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  }
];
