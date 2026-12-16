window.examTitle = "19_매산여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2019 매산여고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "19_매산여고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/19_매산여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    2,
    2,
    5,
    5,
    1,
    5,
    4,
    4,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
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
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "방정식과 부등식 > 복소수의 뜻과 성질",
    "tags": [
      "복소수",
      "켤레복소수",
      "음수의 제곱근"
    ],
    "content": "다음 중 옳은 것은? (단, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) [3.6점]",
    "choices": [
      "$0$은 허수이다.",
      "$-5$의 허수부분은 $-5i$이다.",
      "복소수 $z$에 대하여 $z+\\overline{z}$는 항상 실수이다.",
      "$\\sqrt{-9}\\sqrt{-4}=6$이다.",
      "$3-2i$의 켤레복소수는 $-3+2i$이다."
    ],
    "answer": "③",
    "solution": "① $0$은 실수이므로 허수가 아니다. (거짓)\n② $-5=-5+0i$이므로 허수부분은 $0$이다. (거짓)\n③ $z=a+bi$ ($a, b$는 실수)라 하면 $z+\\overline{z}=(a+bi)+(a-bi)=2a$이므로 항상 실수이다. (참)\n④ $\\sqrt{-9}\\sqrt{-4}=(3i)(2i)=-6$이다. (거짓)\n⑤ $3-2i$의 켤레복소수는 $3+2i$이다. (거짓)",
    "questionPlan": {
      "reason": "복소수와 켤레복소수의 기본 개념을 판별하는 순수 개념 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선지의 정의 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 개념 판별 유형의 하난도 문항으로, $z+\\overline{z}=2a$가 항상 실수임을 확인한다.",
    "primaryMethod": "복소수의 실수·허수 구분, 허수부분, 켤레복소수, 음수의 제곱근 정의를 대조한다.",
    "decisiveStep": "$z+\\overline{z}=2a$가 항상 실수임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "방정식과 부등식 > 복소수",
    "tags": [
      "복소수",
      "순허수",
      "제곱이 음의 실수"
    ],
    "content": "복소수 $z=(1-i)x^2-(2-4i)x-3+5i$에 대하여 $z^2$이 음의 실수가 되도록 하는 실수 $x$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$5$",
      "$3$",
      "$1$",
      "$-1$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "$z=(x^2-2x-3)+(-x^2+4x+5)i$이다.\n$z^2$이 음의 실수가 되려면 $z$가 순허수이어야 하므로 실수부분은 $0$이고 허수부분은 $0$이 아니어야 한다.\n$x^2-2x-3=(x-3)(x+1)=0$에서 $x=3$ 또는 $x=-1$이다.\n$x=-1$이면 $-x^2+4x+5=-1-4+5=0$이므로 $z=0$이 되어 성립하지 않고,\n$x=3$이면 $-x^2+4x+5=-9+12+5=8\\ne 0$이므로 성립한다.\n따라서 구하는 실수 $x$의 값은 $3$이다.",
    "questionPlan": {
      "reason": "z^2이 음의 실수일 조건을 순허수 조건으로 바꾸어 푸는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "실수부분=0과 허수부분!=0 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱이 음의 실수 조건 유형의 중난도 문항으로, $x^2-2x-3=0$의 두 해 중 $-x^2+4x+5\\ne 0$을 만족시키는 $x=3$을 선택한다.",
    "primaryMethod": "$z^2<0$ 조건을 실수부분 $0$, 허수부분 $\\ne 0$으로 해석해 $z=0$이 되는 해를 제외하는 문항이다.",
    "decisiveStep": "$x^2-2x-3=0$의 두 해 중 $-x^2+4x+5\\ne 0$을 만족시키는 $x=3$을 선택한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PURE_IMAGINARY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "방정식과 부등식 > 복소수",
    "tags": [
      "복소수",
      "거듭제곱"
    ],
    "content": "$(1+i)+(1+i)^2+(1+i)^3+(1+i)^4=a+bi$일 때, $a-b$의 값은? (단, $a$, $b$는 실수이고 $i=\\sqrt{-1}$이다.) [3.7점]",
    "choices": [
      "$-12$",
      "$-10$",
      "$-5$",
      "$0$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$(1+i)^2=2i$, $(1+i)^3=2i(1+i)=-2+2i$, $(1+i)^4=(2i)^2=-4$이므로\n$(1+i)+(1+i)^2+(1+i)^3+(1+i)^4=(1+i)+2i+(-2+2i)+(-4)=-5+5i$이다.\n따라서 $a=-5$, $b=5$이므로 $a-b=-5-5=-10$이다.",
    "questionPlan": {
      "reason": "(1+i)의 거듭제곱을 계산해 복소수의 상등으로 계수를 구하는 순수 연산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "거듭제곱 전개와 동류항 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1+i의 거듭제곱 유형의 중난도 문항으로, $(1+i)^2=2i$로부터 $(1+i)^3, (1+i)^4$을 차례로 구해 모두 더한다.",
    "primaryMethod": "$(1+i)^2=2i$를 이용해 연속 거듭제곱을 순차 계산하고 실수부·허수부를 비교하는 문항이다.",
    "decisiveStep": "$(1+i)^2=2i$로부터 $(1+i)^3, (1+i)^4$을 차례로 구해 모두 더한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "방정식과 부등식 > 이차방정식의 판별식",
    "tags": [
      "이차방정식",
      "판별식",
      "실근"
    ],
    "content": "실근을 갖는 이차방정식인 것만을 &lt;보기&gt;에서 있는 대로 고른 것은? [3.9점]<br><br>&lt;보기&gt;<br>ㄱ. $x^2-6x+9=0$<br>ㄴ. $3x^2-2x+1=0$<br>ㄷ. $2x^2+5x+3=0$<br>ㄹ. $x^2-3x+4=0$<br>ㅁ. $4x^2-4x+1=0$",
    "choices": [
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㅁ",
      "ㄱ, ㄷ, ㅁ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $\\dfrac{D}{4}=(-3)^2-9=0\\ge 0$ (실근)\nㄴ. $\\dfrac{D}{4}=(-1)^2-3\\times 1=-2<0$ (허근)\nㄷ. $D=5^2-4\\times 2\\times 3=1>0$ (실근)\nㄹ. $D=(-3)^2-4\\times 1\\times 4=-7<0$ (허근)\nㅁ. $\\dfrac{D}{4}=(-2)^2-4\\times 1=0\\ge 0$ (실근)\n따라서 실근을 갖는 것은 ㄱ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "reason": "다섯 개의 이차방정식에 대해 판별식 D>=0 여부를 판별하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 방정식의 판별식 부호 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 판별 유형의 중난도 문항으로, 판별식 $D\\ge 0$인 ㄱ, ㄷ, ㅁ을 골라낸다.",
    "primaryMethod": "중근을 포함한 실근 조건 $D\\ge 0$을 각 보기에 적용해 판별하는 문항이다.",
    "decisiveStep": "판별식 $D\\ge 0$인 ㄱ, ㄷ, ㅁ을 골라낸다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "방정식과 부등식 > 근과 계수의 관계",
    "tags": [
      "근과 계수의 관계",
      "곱셈 공식의 변형"
    ],
    "content": "이차방정식 $x^2-4x+6=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha^3+\\beta^3$의 값은? [3.9점]",
    "choices": [
      "$8$",
      "$4$",
      "$0$",
      "$-4$",
      "$-8$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=6$이다.\n따라서 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=4^3-3\\times 6\\times 4=64-72=-8$이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계와 세제곱 합 공식을 결합한 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈 공식 변형 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 합 유형의 중난도 문항으로, $\\alpha+\\beta=4, \\alpha\\beta=6$을 $(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에 대입한다.",
    "primaryMethod": "근과 계수의 관계로 구한 합과 곱을 세제곱 합 변형 공식에 대입하는 문항이다.",
    "decisiveStep": "$\\alpha+\\beta=4, \\alpha\\beta=6$을 $(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에 대입한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "직선",
      "접선"
    ],
    "content": "이차함수 $y=x^2-2mx+m+2$의 그래프가 직선 $y=2x-3$과 접할 때, 실수 $m$이 될 수 있는 모든 값의 합은? [4점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "이차함수 $y=x^2-2mx+m+2$의 그래프와 직선 $y=2x-3$이 접하므로 이차방정식 $x^2-2mx+m+2=2x-3$, 즉 $x^2-2(m+1)x+m+5=0$이 중근을 가져야 한다.\n$\\dfrac{D}{4}=(m+1)^2-(m+5)=m^2+m-4=0$이다.\n이 이차방정식의 판별식이 $1^2-4(1)(-4)=17>0$이므로 서로 다른 두 실근을 갖는다.\n따라서 근과 계수의 관계에 의하여 모든 실수 $m$의 값의 합은 $-1$이다.",
    "questionPlan": {
      "reason": "포물선과 직선이 접할 조건을 판별식 D=0으로 풀어 근의 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식과 근과 계수의 관계만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접할 조건 유형의 중난도 문항으로, $\\frac{D}{4}=m^2+m-4=0$에서 근과 계수의 관계로 합 $-1$을 구한다.",
    "primaryMethod": "연립방정식의 판별식 $D=0$으로 $m$에 대한 이차방정식을 얻고 실근 존재 확인 후 합을 구하는 문항이다.",
    "decisiveStep": "$\\frac{D}{4}=m^2+m-4=0$에서 근과 계수의 관계로 합 $-1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식 > 다항식의 나눗셈",
    "tags": [
      "다항식의 나눗셈",
      "몫과 나머지"
    ],
    "content": "두 다항식 $A=3x^3+x^2-4x+2$, $B=x^2-x+2$에 대하여 $A=BQ+R$의 꼴로 나타낼 때, $Q(1)-R(2)$의 값은? (단, $Q$는 몫, $R$은 나머지이다.) [3.7점]",
    "choices": [
      "$-11$",
      "$11$",
      "$15$",
      "$21$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "$3x^3+x^2-4x+2$를 $x^2-x+2$로 직접 나누면\n$3x^3+x^2-4x+2=(x^2-x+2)(3x+4)+(-6x-6)$이다.\n따라서 $Q(x)=3x+4$, $R(x)=-6x-6$이므로 $Q(1)=7$, $R(2)=-18$이고\n$Q(1)-R(2)=7-(-18)=25$이다.",
    "questionPlan": {
      "reason": "삼차다항식을 이차다항식으로 나눈 몫과 나머지를 구해 함숫값의 차를 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "다항식의 나눗셈과 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫과 나머지의 함숫값 유형의 중난도 문항으로, $A=BQ+R$에서 $Q(x)=3x+4$, $R(x)=-6x-6$을 구한다.",
    "primaryMethod": "다항식의 나눗셈으로 몫 $Q(x)$와 나머지 $R(x)$를 구한 뒤 $Q(1)-R(2)$를 계산하는 문항이다.",
    "decisiveStep": "$A=BQ+R$에서 $Q(x)=3x+4$, $R(x)=-6x-6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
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
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식 > 다항식의 나눗셈",
    "tags": [
      "조립제법",
      "몫과 나머지"
    ],
    "content": "다항식 $P(x)=2x^3-5x^2+4x+1$을 $2x-1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(x)+R$은? [3.8점]",
    "choices": [
      "$x^2-2x+1$",
      "$2x^2-4x+4$",
      "$x^2+2x+3$",
      "$x^2-2x+3$",
      "$2x^2-4x+2$"
    ],
    "answer": "④",
    "solution": "조립제법을 이용하여 $P(x)$를 $x-\\dfrac{1}{2}$로 나누면\n$P(x)=\\left(x-\\dfrac{1}{2}\\right)(2x^2-4x+2)+2=(2x-1)(x^2-2x+1)+2$이다.\n따라서 몫은 $Q(x)=x^2-2x+1$, 나머지는 $R=2$이므로 $Q(x)+R=x^2-2x+3$이다.",
    "questionPlan": {
      "reason": "일차항 계수가 2인 일차식으로 나눈 몫과 나머지를 조립제법으로 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차식 계수 보정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "ax+b로 나눈 몫과 나머지 유형의 중난도 문항으로, $2x^2-4x+2$를 $2$로 나눈 $x^2-2x+1$이 $2x-1$로 나눈 몫임을 확인한다.",
    "primaryMethod": "$x-\\frac{1}{2}$로 나눈 몫을 $2$로 나누어 $2x-1$로 나눈 실제 몫을 구하는 문항이다.",
    "decisiveStep": "$2x^2-4x+2$를 $2$로 나눈 $x^2-2x+1$이 $2x-1$로 나눈 몫임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-005",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "다항식 > 항등식",
    "tags": [
      "항등식",
      "미정계수법"
    ],
    "content": "등식 $x^2+5x-4=a(x-1)(x+3)+b(x-1)+c$가 $x$의 값에 관계없이 항상 성립할 때, 세 상수 $a$, $b$, $c$에 대하여 $abc$의 값은? [3.7점]",
    "choices": [
      "$-6$",
      "$2$",
      "$4$",
      "$6$",
      "$12$"
    ],
    "answer": "④",
    "solution": "최고차항의 계수를 비교하면 $a=1$이다.\n주어진 항등식의 양변에 $x=1$을 대입하면 $c=1+5-4=2$이다.\n양변에 $x=-3$을 대입하면 $-4b+c=(-3)^2+5(-3)-4=-10$이므로 $-4b+2=-10$에서 $b=3$이다.\n따라서 $abc=1\\times 3\\times 2=6$이다.",
    "questionPlan": {
      "reason": "항등식에 수치대입법과 계수비교법을 적용해 세 계수의 곱을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입과 계수비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수치대입법 유형의 중난도 문항으로, $a=1$, $x=1$ 대입으로 $c=2$, $x=-3$ 대입으로 $b=3$을 구한다.",
    "primaryMethod": "$x=1$, $x=-3$ 대입과 최고차항 계수 비교로 $a, b, c$를 순차 결정해 곱을 구하는 문항이다.",
    "decisiveStep": "$a=1$, $x=1$ 대입으로 $c=2$, $x=-3$ 대입으로 $b=3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "다항식 > 인수분해",
    "tags": [
      "복이차식",
      "인수분해"
    ],
    "content": "다항식 $9x^4-10x^2+1$을 계수가 정수인 일차식의 곱으로 완전히 인수분해한 것은? [3.7점]",
    "choices": [
      "$(3x-1)(3x+1)(x-1)(x+1)$",
      "$(9x-1)(x+1)(x-1)^2$",
      "$(3x-1)^2(x+1)^2$",
      "$(3x+1)(3x-1)(x^2+1)$",
      "$(9x^2+1)(x-1)(x+1)$"
    ],
    "answer": "①",
    "solution": "$9x^4-10x^2+1=(9x^2-1)(x^2-1)=(3x-1)(3x+1)(x-1)(x+1)$이다.",
    "questionPlan": {
      "reason": "복이차식을 합차 공식으로 네 일차식의 곱으로 인수분해하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차식 분해와 합차 공식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 차 유형의 중난도 문항으로, $(9x^2-1)(x^2-1)$에 합차 공식을 두 번 적용한다.",
    "primaryMethod": "복이차식 $9x^4-10x^2+1$을 두 이차식의 곱으로 분해한 뒤 각각 합차 공식을 적용하는 문항이다.",
    "decisiveStep": "$(9x^2-1)(x^2-1)$에 합차 공식을 두 번 적용한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식 > 다항식의 연산",
    "tags": [
      "다항식",
      "다항식의 사칙연산",
      "합답형"
    ],
    "content": "세 다항식 $A=2x^2-xy+y^2$, $B=x^2+3xy$, $C=2xy-x^2+y^2$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [3.8점]<br><br>&lt;보기&gt;<br>ㄱ. $(2A-B)-(A-2B)$를 계산하면 $x^2$의 계수는 $3$이다.<br>ㄴ. $A-C=3x^2-3xy+2y^2$이다.<br>ㄷ. $(A-C)B=3x^4+9x^3y-9x^2y^2$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $(2A-B)-(A-2B)=A+B=(2x^2-xy+y^2)+(x^2+3xy)=3x^2+2xy+y^2$이므로 $x^2$의 계수는 $3$이다. (참)\nㄴ. $A-C=(2x^2-xy+y^2)-(2xy-x^2+y^2)=3x^2-3xy$이다. (거짓)\nㄷ. $(A-C)B=(3x^2-3xy)(x^2+3xy)=3x^4+6x^3y-9x^2y^2$이다. (거짓)\n따라서 옳은 것은 ㄱ이다.",
    "questionPlan": {
      "reason": "세 다항식의 덧셈·뺄셈·곱셈 연산을 <보기> 명제로 판정하는 순수 연산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항 정리와 전개만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연산 합답형 유형의 상난도 문항으로, $(2A-B)-(A-2B)=A+B$로 먼저 줄이고 $A-C=3x^2-3xy$를 구해 ㄴ, ㄷ의 오류를 판정한다.",
    "primaryMethod": "문자의 식을 먼저 간단히 정리한 뒤 다항식을 대입해 계수와 항을 검증하는 문항이다.",
    "decisiveStep": "$(2A-B)-(A-2B)=A+B$로 먼저 줄이고 $A-C=3x^2-3xy$를 구해 ㄴ, ㄷ의 오류를 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-002",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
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
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "다항식 > 나머지정리와 인수정리",
    "tags": [
      "나머지정리",
      "인수정리",
      "고차식의 인수분해"
    ],
    "content": "다항식 $P(x)=x^4+2x^3+ax^2+bx-6$은 $x-1$로 나누어떨어지고, $x-2$로 나누었을 때의 나머지가 $36$이다. 다음 중 $P(x)$의 인수가 아닌 것은? (단, $a$, $b$는 상수) [4점]",
    "choices": [
      "$x-1$",
      "$x-2$",
      "$x+2$",
      "$x^2+x+3$",
      "$(x-1)(x+2)$"
    ],
    "answer": "②",
    "solution": "$P(1)=1+2+a+b-6=0$이므로 $a+b=3$이다.\n$P(2)=16+16+4a+2b-6=36$이므로 $2a+b=5$이다.\n두 식을 연립하면 $a=2$, $b=1$이므로 $P(x)=x^4+2x^3+2x^2+x-6$이다.\n$P(1)=0$, $P(-2)=16-16+8-2-6=0$이므로 조립제법으로 인수분해하면\n$P(x)=(x-1)(x+2)(x^2+x+3)$이다.\n한편 $P(2)=36\\ne 0$이므로 $x-2$는 $P(x)$의 인수가 아니다.",
    "questionPlan": {
      "reason": "나머지정리로 사차다항식의 미정계수를 구한 뒤 인수분해하여 인수가 아닌 것을 찾는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립방정식과 인수정리 인수분해만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "고차식 인수분해 유형의 상난도 문항으로, $P(1)=0, P(2)=36$으로 $a=2, b=1$을 구하고 $P(x)=(x-1)(x+2)(x^2+x+3)$으로 인수분해한다.",
    "primaryMethod": "미정계수 $a, b$를 구한 뒤 사차식을 인수분해해 인수가 아닌 식을 골라내는 문항이다.",
    "decisiveStep": "$P(1)=0, P(2)=36$으로 $a=2, b=1$을 구하고 $P(x)=(x-1)(x+2)(x^2+x+3)$으로 인수분해한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식 > 다항식의 연산",
    "tags": [
      "다항식의 활용",
      "정육면체"
    ],
    "content": "겉면만 초록색이고 한 모서리의 길이가 $n$ ($n\\ge 3$인 자연수)인 정육면체를 각 모서리의 길이가 $1$인 작은 정육면체로 등분하였다. 초록색 면의 수가 $0$개인 작은 정육면체의 개수가 $125$일 때, 초록색 면의 수가 $2$개인 작은 정육면체의 개수는? [4.1점]",
    "choices": [
      "$48$",
      "$60$",
      "$72$",
      "$84$",
      "$150$"
    ],
    "answer": "②",
    "solution": "겉면이 칠해지지 않은 작은 정육면체는 내부에 한 모서리의 길이가 $n-2$인 정육면체 모양으로 모여 있으므로 그 개수는 $(n-2)^3$이다.\n$(n-2)^3=125=5^3$에서 $n-2=5$, 즉 $n=7$이다.\n초록색 면의 수가 $2$개인 작은 정육면체는 $12$개의 모서리에서 양 끝 꼭짓점을 제외한 부분에 위치하므로 그 개수는 $12(n-2)=12\\times 5=60$이다.",
    "questionPlan": {
      "reason": "정육면체 분할에서 칠해진 면의 수에 따른 개수를 다항식으로 세어 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세제곱근 판정과 모서리 개수 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육면체 분할 유형의 상난도 문항으로, $(n-2)^3=125$에서 $n-2=5$를 얻고 $12(n-2)$를 계산한다.",
    "primaryMethod": "칠해지지 않은 개수 $(n-2)^3=125$에서 $n-2=5$를 구한 뒤 $2$면이 칠해진 개수 $12(n-2)$를 구하는 문항이다.",
    "decisiveStep": "$(n-2)^3=125$에서 $n-2=5$를 얻고 $12(n-2)$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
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
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "최댓값과 최솟값"
    ],
    "content": "$0\\le x\\le 4$에서 이차함수 $y=-x^2+6x-k^2+1$의 최댓값이 $6$일 때, 이 범위에서 이차함수의 최솟값은? (단, $k$는 실수) [4.1점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$2$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$y=-(x-3)^2-k^2+10$이다.\n위로 볼록한 그래프이고 꼭짓점의 $x$좌표 $3$이 구간 $0\\le x\\le 4$에 포함되므로 최댓값은 $x=3$일 때 $-k^2+10$이다.\n$-k^2+10=6$에서 $k^2=4$이므로 $y=-(x-3)^2+6$이다.\n축 $x=3$으로부터 가장 먼 $x=0$에서 최솟값을 가지므로 최솟값은 $-(0-3)^2+6=-9+6=-3$이다.",
    "questionPlan": {
      "reason": "제한된 범위에서 이차함수의 최댓값 조건으로 상수항을 정한 뒤 최솟값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형과 끝점 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 범위의 최대·최소 유형의 상난도 문항으로, $y=-(x-3)^2-k^2+10$의 최댓값 $-k^2+10=6$에서 $k^2=4$를 구하고 $x=0$에서의 값을 계산한다.",
    "primaryMethod": "최댓값 조건으로 $k^2=4$를 구하고 축에서 가장 먼 경계 $x=0$에서 최솟값을 구하는 문항이다.",
    "decisiveStep": "$y=-(x-3)^2-k^2+10$의 최댓값 $-k^2+10=6$에서 $k^2=4$를 구하고 $x=0$에서의 값을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "다항식 > 인수분해",
    "tags": [
      "인수분해",
      "치환"
    ],
    "content": "다항식 $(x-2)(x-1)(x+2)(x+3)-a$가 $(x-3)(x+b)f(x)$로 인수분해될 때, 두 자연수 $a$, $b$와 이차식 $f(x)$에 대하여 $a+f(b)$의 값은? [4.3점]",
    "choices": [
      "$76$",
      "$80$",
      "$84$",
      "$88$",
      "$92$"
    ],
    "answer": "③",
    "solution": "$(x-2)(x+3)=x^2+x-6$, $(x-1)(x+2)=x^2+x-2$이므로 $x^2+x=t$로 치환하면\n$(t-6)(t-2)-a=t^2-8t+12-a$이다.\n주어진 식이 $x-3$을 인수로 가지므로 $x=3$일 때 $t=3^2+3=12$를 대입하면\n$12^2-8\\times 12+12-a=60-a=0$에서 $a=60$이다.\n따라서 $t^2-8t-48=(t-12)(t+4)=(x^2+x-12)(x^2+x+4)=(x-3)(x+4)(x^2+x+4)$이다.\n그러므로 $b=4$, $f(x)=x^2+x+4$이고 $a+f(b)=60+f(4)=60+(16+4+4)=84$이다.",
    "questionPlan": {
      "reason": "네 일차식의 곱을 치환해 인수분해하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리와 치환 인수분해만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱과 치환 유형의 상난도 문항으로, $x^2+x=t$로 치환하고 $x=3$일 때 $t=12$를 대입해 $a=60$을 구한다.",
    "primaryMethod": "공통부분 $x^2+x$를 치환한 뒤 $x-3$ 인수 조건으로 $a$를 먼저 구하고 나머지 인수를 분해하는 문항이다.",
    "decisiveStep": "$x^2+x=t$로 치환하고 $x=3$일 때 $t=12$를 대입해 $a=60$을 구한다.",
    "crossConceptKeys": [
      "CC_FACTOR_REMAINDER"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "방정식과 부등식 > 복소수",
    "tags": [
      "복소수",
      "켤레복소수",
      "실수 조건"
    ],
    "content": "허수 $z$에 대하여 $z-\\dfrac{3}{\\overline{z}}$와 $\\dfrac{z-1}{\\overline{z}}$가 모두 실수일 때, $z\\overline{z}-z-\\overline{z}$의 값은? (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.2점]",
    "choices": [
      "$-2$",
      "$0$",
      "$1$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$z-\\dfrac{3}{\\overline{z}}$가 실수이므로 그 켤레복소수와 같다. 즉 $z-\\dfrac{3}{\\overline{z}}=\\overline{z}-\\dfrac{3}{z}$에서\n$z-\\overline{z}=3\\left(\\dfrac{1}{\\overline{z}}-\\dfrac{1}{z}\\right)=\\dfrac{3(z-\\overline{z})}{z\\overline{z}}$이다.\n$z$가 허수이므로 $z-\\overline{z}\\ne 0$이고, 양변을 $z-\\overline{z}$로 나누면 $z\\overline{z}=3$이다.\n또한 $\\dfrac{z-1}{\\overline{z}}$가 실수이므로 $\\dfrac{z-1}{\\overline{z}}=\\dfrac{\\overline{z}-1}{z}$에서\n$z(z-1)=\\overline{z}(\\overline{z}-1)$, 즉 $(z-\\overline{z})(z+\\overline{z}-1)=0$이다.\n$z-\\overline{z}\\ne 0$이므로 $z+\\overline{z}=1$이다.\n따라서 $z\\overline{z}-z-\\overline{z}=z\\overline{z}-(z+\\overline{z})=3-1=2$이다.",
    "questionPlan": {
      "reason": "복소수가 실수일 조건 z=bar(z)를 연립해 합과 곱을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "켤레복소수 상등과 인수분해만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수와 실수 조건 유형의 상난도 문항으로, $z-\\frac{3}{\\overline{z}}=\\overline{z}-\\frac{3}{z}$에서 $z\\overline{z}=3$을, $\\frac{z-1}{\\overline{z}}=\\frac{\\overline{z}-1}{z}$에서 $z+\\overline{z}=1$을 얻는다.",
    "primaryMethod": "두 복소수 식이 실수라는 조건에 $w=\\overline{w}$를 적용하고 $z-\\overline{z}\\ne 0$으로 약분해 합과 곱을 구하는 문항이다.",
    "decisiveStep": "$z-\\frac{3}{\\overline{z}}=\\overline{z}-\\frac{3}{z}$에서 $z\\overline{z}=3$을, $\\frac{z-1}{\\overline{z}}=\\frac{\\overline{z}-1}{z}$에서 $z+\\overline{z}=1$을 얻는다.",
    "crossConceptKeys": [
      "CC_CONJUGATE_REAL_CONDITION"
    ],
    "conditionKeys": [
      "COND_IMAGINARY_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "근과 계수의 관계",
      "포물선"
    ],
    "content": "이차방정식 $x^2-3x+1=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 세 점 $(\\alpha, \\beta)$, $(\\beta, \\alpha)$, $(0, 2)$를 지나는 포물선 $y=f(x)$에 대하여 $f(4)$의 값은? [4.4점]",
    "choices": [
      "$-14$",
      "$-12$",
      "$-10$",
      "$-8$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=1$이므로 $\\beta=3-\\alpha$, $\\alpha=3-\\beta$이다.\n따라서 두 점 $(\\alpha, \\beta)$, $(\\beta, \\alpha)$는 직선 $y=3-x$ 위의 점이므로\n방정식 $f(x)-(3-x)=0$의 두 근이 $\\alpha$, $\\beta$이다.\n$f(x)$의 최고차항의 계수를 $a$ ($a\\ne 0$)라 하면 $f(x)-(3-x)=a(x^2-3x+1)$이다.\n점 $(0, 2)$를 지나므로 $f(0)-3=a(1)$, 즉 $2-3=a$에서 $a=-1$이다.\n그러므로 $f(x)=-(x^2-3x+1)+3-x=-x^2+2x+2$이고 $f(4)=-16+8+2=-6$이다.",
    "questionPlan": {
      "reason": "두 근의 대칭 좌표를 직선과의 교점으로 해석해 이차함수를 작성하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수식 작성과 지나는 점 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수와 포물선 유형의 상난도 문항으로, $\\alpha+\\beta=3$으로 두 점이 $y=3-x$ 위에 있음을 확인하고 $f(0)=2$로 $a=-1$을 구한다.",
    "primaryMethod": "두 점 $(\\alpha, \\beta), (\\beta, \\alpha)$가 직선 $y=3-x$ 위에 있음을 파악해 $f(x)-(3-x)=a(x^2-3x+1)$을 세우는 문항이다.",
    "decisiveStep": "$\\alpha+\\beta=3$으로 두 점이 $y=3-x$ 위에 있음을 확인하고 $f(0)=2$로 $a=-1$을 구한다.",
    "crossConceptKeys": [
      "CC_VIETA_QUAD_FUNC"
    ],
    "conditionKeys": [
      "COND_NONZERO_LEADING"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "방정식과 부등식 > 이차함수의 최대·최소",
    "tags": [
      "이차함수",
      "대칭성",
      "접선"
    ],
    "content": "이차함수 $y=f(x)$가 다음 조건을 모두 만족시킬 때, $f(6)$의 값은? [4.5점]<br><br>(가) 모든 실수 $x$에 대하여 $f(3-x)=f(3+x)$이다.<br>(나) $1\\le x\\le 4$에서 함수 $y=f(x)$의 최댓값은 $8$, 최솟값은 $0$이다.<br>(다) 이차함수 $y=f(x)$의 그래프와 직선 $y=8x-32$는 접한다.",
    "choices": [
      "$2$",
      "$8$",
      "$10$",
      "$18$",
      "$32$"
    ],
    "answer": "④",
    "solution": "조건 (가)에 의하여 이차함수 $y=f(x)$의 축의 방정식은 $x=3$이므로 $f(x)=a(x-3)^2+q$ ($a\\ne 0$)로 놓을 수 있다.\n(i) $a>0$일 때: 구간 $1\\le x\\le 4$에서 최솟값은 $f(3)=q=0$, 최댓값은 $f(1)=4a=8$이므로 $a=2$, 즉 $f(x)=2(x-3)^2$이다.\n조건 (다)에서 $2(x-3)^2=8x-32$, 즉 $2x^2-20x+50=2(x-5)^2=0$이므로 접한다. (성립)\n(ii) $a<0$일 때: 최댓값은 $f(3)=q=8$, 최솟값은 $f(1)=4a+8=0$이므로 $a=-2$, 즉 $f(x)=-2(x-3)^2+8$이다.\n$-2(x-3)^2+8=8x-32$, 즉 $x^2-2x-11=0$의 판별식이 $D/4=1+11=12\\ne 0$이므로 접하지 않는다. (모순)\n따라서 $f(x)=2(x-3)^2$이므로 $f(6)=2(6-3)^2=18$이다.",
    "questionPlan": {
      "reason": "이차함수의 대칭성, 제한된 구간의 최대·최소, 직선과의 접선 조건을 경우 나누어 판정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭축 설정과 두 경우의 판별식 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭성·최대최소·접선 유형의 상난도 문항으로, 축 $x=3$으로 $f(x)=a(x-3)^2+q$를 세우고 $a>0, a<0$의 두 후보 중 $y=8x-32$와 접하는 $2(x-3)^2$을 택한다.",
    "primaryMethod": "$a>0$과 $a<0$ 두 경우로 나누어 구간 최대·최소 조건으로 식을 세운 뒤 접선 조건으로 유일한 함수를 고르는 문항이다.",
    "decisiveStep": "축 $x=3$으로 $f(x)=a(x-3)^2+q$를 세우고 $a>0, a<0$의 두 후보 중 $y=8x-32$와 접하는 $2(x-3)^2$을 택한다.",
    "crossConceptKeys": [
      "CC_FUNC_SYMMETRY_TANGENT"
    ],
    "conditionKeys": [
      "COND_AXIS_SYMMETRY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-037",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "방정식과 부등식 > 음수의 제곱근",
    "tags": [
      "음수의 제곱근",
      "복소수의 연산"
    ],
    "content": "등식 $\\sqrt{-4}\\sqrt{-9}+\\dfrac{\\sqrt{48}}{\\sqrt{-3}}-\\sqrt{-3}\\sqrt{12}=a+bi$를 만족시키는 실수 $a$, $b$에 대하여 $a+b$의 값을 구하시오. (단, $i=\\sqrt{-1}$) [4점]",
    "choices": [],
    "answer": "$-16$",
    "solution": "$\\sqrt{-4}\\sqrt{-9}=(2i)(3i)=6i^2=-6$,\n$\\dfrac{\\sqrt{48}}{\\sqrt{-3}}=\\dfrac{4\\sqrt{3}}{\\sqrt{3}i}=\\dfrac{4}{i}=-4i$,\n$\\sqrt{-3}\\sqrt{12}=(\\sqrt{3}i)(2\\sqrt{3})=6i$이다.\n따라서 $-6+(-4i)-6i=-6-10i$이므로 $a=-6$, $b=-10$이고 $a+b=-16$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근을 허수단위 i로 고쳐 계산하는 순수 연산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제곱근의 허수단위 변환과 실수화만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 사칙연산 유형의 상난도 문항으로, $\\sqrt{-4}\\sqrt{-9}=-6$, $\\frac{\\sqrt{48}}{\\sqrt{-3}}=-4i$, $\\sqrt{-3}\\sqrt{12}=6i$를 각각 계산해 더한다.",
    "primaryMethod": "모든 음수의 제곱근을 $\\sqrt{a}i$ 형태로 바꾼 뒤 나눗셈과 곱셈의 부호를 정확히 계산하는 문항이다.",
    "decisiveStep": "$\\sqrt{-4}\\sqrt{-9}=-6$, $\\frac{\\sqrt{48}}{\\sqrt{-3}}=-4i$, $\\sqrt{-3}\\sqrt{12}=6i$를 각각 계산해 더한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식 > 곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "역수의 합"
    ],
    "content": "$x>0$인 실수 $x$에 대하여 $x^2-4x-1=0$일 때, $x^3+\\dfrac{1}{x^3}$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$34\\sqrt{5}$",
    "solution": "$x\\ne 0$이므로 $x^2-4x-1=0$의 양변을 $x$로 나누면 $x-4-\\dfrac{1}{x}=0$, 즉 $x-\\dfrac{1}{x}=4$이다.\n$\\left(x+\\dfrac{1}{x}\\right)^2=\\left(x-\\dfrac{1}{x}\\right)^2+4=4^2+4=20$이고 $x>0$이므로 $x+\\dfrac{1}{x}=2\\sqrt{5}$이다.\n따라서 $x^3+\\dfrac{1}{x^3}=\\left(x+\\dfrac{1}{x}\\right)^3-3\\left(x+\\dfrac{1}{x}\\right)=(2\\sqrt{5})^3-3(2\\sqrt{5})=40\\sqrt{5}-6\\sqrt{5}=34\\sqrt{5}$이다.",
    "questionPlan": {
      "reason": "이차방정식을 x로 나누어 역수의 차를 구하고 곱셈 공식 변형으로 세제곱 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제곱 관계식과 세제곱 변형 공식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수의 거듭제곱 유형의 상난도 문항으로, $(x+\\frac{1}{x})^2=(x-\\frac{1}{x})^2+4=20$에서 $x+\\frac{1}{x}=2\\sqrt{5}$를 구해 세제곱 합에 대입한다.",
    "primaryMethod": "$x-\\frac{1}{x}=4$에서 양수 조건을 이용해 $x+\\frac{1}{x}=2\\sqrt{5}$를 먼저 구한 뒤 세제곱 합을 계산하는 문항이다.",
    "decisiveStep": "$(x+\\frac{1}{x})^2=(x-\\frac{1}{x})^2+4=20$에서 $x+\\frac{1}{x}=2\\sqrt{5}$를 구해 세제곱 합에 대입한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_X"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "다항식 > 나머지정리와 인수정리",
    "tags": [
      "나머지정리",
      "인수정리",
      "삼차다항식의 작성"
    ],
    "content": "[서술형 1] $x$에 대한 다항식 $f(x)$가 다음 조건을 만족시킨다. [7점]<br><br>(가) 두 다항식 $f(x)-x^3$과 $ax^2-5x+2$ ($a\\ne 0$인 실수)의 최고차항이 서로 같다.<br>(나) $f(x)$를 $x-1$로 나눈 나머지와 $x+2$로 나눈 나머지가 모두 $4$이다.<br>(다) $f(x)$를 $x-2$로 나눈 나머지는 $16$이다.<br><br>$f(3)$의 값을 구하는 풀이과정을 자세히 서술하시오.",
    "choices": [],
    "answer": "$44$",
    "solution": "조건 (가)에 의하여 $f(x)-x^3$의 최고차항이 $ax^2$ ($a\\ne 0$)이므로 $f(x)$는 $x^3$의 계수가 $1$인 삼차다항식이다.\n조건 (나)에 의하여 $f(1)=4$, $f(-2)=4$이므로 삼차다항식 $f(x)-4$는 $x-1$과 $x+2$를 인수로 갖는다.\n따라서 $f(x)-4=(x-1)(x+2)(x+k)$ ($k$는 상수)로 놓을 수 있다.\n조건 (다)에서 $f(2)=16$이므로 $f(2)-4=12=(2-1)(2+2)(2+k)=4(2+k)$이다.\n따라서 $2+k=3$에서 $k=1$이므로 $f(x)=(x-1)(x+2)(x+1)+4=x^3+2x^2-x+2$이다. ($a=2\\ne 0$ 성립)\n그러므로 $f(3)=(3-1)(3+2)(3+1)+4=2\\times 5\\times 4+4=44$이다.",
    "questionPlan": {
      "reason": "최고차항 조건과 나머지정리 조건을 결합해 삼차다항식을 결정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수식 작성과 함숫값 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식의 작성 유형의 상난도 문항으로, $f(x)-4=(x-1)(x+2)(x+k)$로 놓고 $f(2)=16$으로 $k=1$을 구해 $f(3)$을 계산한다.",
    "primaryMethod": "최고차항 조건 (가)에서 $f(x)$의 차수와 최고차항 계수 $1$을 알아낸 뒤 인수정리로 식을 세우는 서술형 문항이다.",
    "decisiveStep": "$f(x)-4=(x-1)(x+2)(x+k)$로 놓고 $f(2)=16$으로 $k=1$을 구해 $f(3)$을 계산한다.",
    "crossConceptKeys": [
      "CC_FACTOR_REMAINDER"
    ],
    "conditionKeys": [
      "COND_NONZERO_LEADING"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "방정식과 부등식 > 이차방정식과 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계"
    ],
    "content": "[서술형 2] 이차방정식 $x^2+ax+b=0$의 두 근이 $2$, $\\alpha$이고, 이차방정식 $x^2-(b-2)x+a+1=0$의 두 근이 $-1$, $\\beta$일 때, $\\alpha$, $\\beta$를 두 근으로 하는 이차방정식이 $x^2+mx+n=0$이다. 이때 $m+n$의 값을 구하는 풀이과정을 자세히 서술하시오. (단, $a$, $b$, $m$, $n$은 상수) [7점]",
    "choices": [],
    "answer": "$1$",
    "solution": "$x=2$가 $x^2+ax+b=0$의 근이므로 $4+2a+b=0$, 즉 $b=-2a-4$이다.\n$x=-1$이 $x^2-(b-2)x+a+1=0$의 근이므로 $1+(b-2)+a+1=0$, 즉 $a+b=0$이다.\n두 식을 연립하여 풀면 $a+(-2a-4)=0$에서 $a=-4$, $b=4$이다.\n첫 번째 방정식은 $x^2-4x+4=(x-2)^2=0$이므로 $\\alpha=2$이다.\n두 번째 방정식은 $x^2-2x-3=(x+1)(x-3)=0$이므로 $\\beta=3$이다.\n$2$와 $3$을 두 근으로 하는 이차방정식은 $(x-2)(x-3)=x^2-5x+6=0$이므로 $m=-5$, $n=6$이다.\n따라서 $m+n=-5+6=1$이다.",
    "questionPlan": {
      "reason": "두 이차방정식의 근을 대입해 미정계수를 연립하고 새로운 이차방정식을 세우는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근 대입 연립과 이차방정식 작성만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립과 이차방정식 작성 유형의 상난도 문항으로, $4+2a+b=0$과 $a+b=0$에서 $a=-4, b=4$를 구하고 $\\alpha=2, \\beta=3$을 얻는다.",
    "primaryMethod": "두 방정식에 주어진 근을 대입해 $a, b$를 구한 뒤 나머지 근 $\\alpha, \\beta$로 새 이차방정식을 세우는 서술형 문항이다.",
    "decisiveStep": "$4+2a+b=0$과 $a+b=0$에서 $a=-4, b=4$를 구하고 $\\alpha=2, \\beta=3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "접선",
      "판별식"
    ],
    "content": "[서술형 3] 이차함수 $y=-\\dfrac{1}{2}x^2+3x-5$의 그래프에 접하고 점 $(0, 3)$을 지나는 두 직선의 방정식을 구하는 풀이과정을 자세히 서술하시오. [7점]",
    "choices": [],
    "answer": "$y=7x+3$ 또는 $y=-x+3$",
    "solution": "점 $(0, 3)$을 지나고 기울기가 $m$인 직선의 방정식을 $y=mx+3$이라 하자.\n이 직선이 이차함수 $y=-\\dfrac{1}{2}x^2+3x-5$의 그래프와 접하므로 연립방정식\n$-\\dfrac{1}{2}x^2+3x-5=mx+3$, 즉 $x^2+2(m-3)x+16=0$이 중근을 가져야 한다.\n판별식 $\\dfrac{D}{4}=(m-3)^2-16=0$에서 $(m-3)^2=16$이므로 $m-3=4$ 또는 $m-3=-4$, 즉 $m=7$ 또는 $m=-1$이다.\n따라서 구하는 두 직선의 방정식은 $y=7x+3$ 또는 $y=-x+3$이다.",
    "questionPlan": {
      "reason": "포물선 밖의 한 점을 지나고 포물선에 접하는 두 직선의 방정식을 판별식으로 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직선 방정식 설정과 판별식 D=0 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 밖의 점에서 그은 접선 유형의 상난도 문항으로, $x^2+2(m-3)x+16=0$의 짝수 판별식 $(m-3)^2-16=0$에서 $m=7, -1$을 구한다.",
    "primaryMethod": "점 $(0, 3)$을 지나는 직선 $y=mx+3$을 세우고 포물선과의 연립방정식에서 $D=0$으로 기울기 $m$을 구하는 서술형 문항이다.",
    "decisiveStep": "$x^2+2(m-3)x+16=0$의 짝수 판별식 $(m-3)^2-16=0$에서 $m=7, -1$을 구한다.",
    "crossConceptKeys": [
      "CC_QUAD_TANGENT_EXTERNAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-036",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  }
];
