window.examTitle = "19_팔마고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2019 팔마고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "19_팔마고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/19_팔마고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    4,
    3,
    5,
    3,
    3,
    1,
    4,
    1,
    2,
    2,
    4,
    5,
    4,
    1,
    5,
    2,
    3
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
      "계수"
    ],
    "content": "세 다항식 $A=2x^3-x^2+3x+1$, $B=x^2-4x+2$, $C=x^3+kx^2-x-3$에 대하여 다항식 $A-2B+C$에서 $x^2$의 계수가 $2$일 때, 이 다항식의 모든 항의 계수의 합은? (단, $k$는 상수) [3.8점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$A-2B+C=(2x^3-x^2+3x+1)-2(x^2-4x+2)+(x^3+kx^2-x-3)$\n$=3x^3+(k-3)x^2+10x-6$이다.\n$x^2$의 계수가 $2$이므로 $k-3=2$에서 $k=5$이다.\n따라서 $A-2B+C=3x^3+2x^2+10x-6$이므로 모든 항의 계수의 합은 $3+2+10-6=9$이다.",
    "questionPlan": {
      "reason": "세 다항식의 일차결합에서 미정계수를 구한 뒤 모든 항의 계수의 합을 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항 정리와 계수 합산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 덧셈·뺄셈 결과에서 $x^2$ 계수 조건으로 $k$를 정하고 계수의 총합을 구하는 하난도 문항이다.",
    "primaryMethod": "$A-2B+C$를 내림차순으로 정리해 $k-3=2$에서 $k=5$를 구한 뒤 계수의 합을 더한다.",
    "decisiveStep": "$-2B$의 상수항 $-4$와 $+C$의 상수항 $-3$의 부호를 정확히 계산해 상수항 $-6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 3.9,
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
    "category": "다항식 > 곱셈 공식",
    "tags": [
      "곱셈공식",
      "합차공식"
    ],
    "content": "$x^2=\\dfrac{1}{2}$일 때, $(2x-1)(2x+1)(4x^2+1)(16x^4+1)$의 값은? [3.9점]",
    "choices": [
      "$3$",
      "$7$",
      "$11$",
      "$15$",
      "$31$"
    ],
    "answer": "④",
    "solution": "합차 공식을 차례로 적용하면\n$(2x-1)(2x+1)(4x^2+1)(16x^4+1)=(4x^2-1)(4x^2+1)(16x^4+1)$\n$=(16x^4-1)(16x^4+1)=256x^8-1$이다.\n$x^2=\\dfrac{1}{2}$이므로 $x^8=(x^2)^4=\\dfrac{1}{16}$이다.\n따라서 구하는 값은 $256\\times\\dfrac{1}{16}-1=16-1=15$이다.",
    "questionPlan": {
      "reason": "연쇄 합차 공식을 적용해 식을 간단히 한 뒤 거듭제곱 값을 대입하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈공식 전개와 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 $2$인 $(2x-1)(2x+1)$에서 출발하는 연쇄 합차 공식 문항이다.",
    "primaryMethod": "합차 공식을 세 번 연속 적용해 $256x^8-1$을 얻은 뒤 $x^8=(x^2)^4=\\dfrac{1}{16}$을 대입한다.",
    "decisiveStep": "$(2x)^2=4x^2$에서 거듭제곱 계수 $256$과 $x^8=\\dfrac{1}{16}$을 정확히 약분한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.0,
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
      "수의 계산"
    ],
    "content": "$\\dfrac{47^3+23^3}{47+23}-47\\times 23$의 값은? [4.0점]",
    "choices": [
      "$484$",
      "$529$",
      "$576$",
      "$625$",
      "$676$"
    ],
    "answer": "③",
    "solution": "$a=47$, $b=23$이라 하면 주어진 식은\n$\\dfrac{a^3+b^3}{a+b}-ab=\\dfrac{(a+b)(a^2-ab+b^2)}{a+b}-ab=(a^2-ab+b^2)-ab=a^2-2ab+b^2=(a-b)^2$이다.\n따라서 구하는 값은 $(47-23)^2=24^2=576$이다.",
    "questionPlan": {
      "reason": "세제곱 합 인수분해 공식을 이용해 수의 식을 완전제곱식으로 변형해 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환과 인수분해 약분만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수식 약분 후 $-ab$가 한 번 더 빠져 $(a-b)^2$의 완전제곱식으로 정리되는 하난도 문항이다.",
    "primaryMethod": "$a=47, b=23$으로 치환해 $\\dfrac{a^3+b^3}{a+b}=a^2-ab+b^2$로 약분한 뒤 $-ab$를 결합해 $(a-b)^2$을 만든다.",
    "decisiveStep": "$(a^2-ab+b^2)-ab=(a-b)^2$임을 파악해 $24^2=576$을 바로 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-018",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.1,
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
      "켤레복소수",
      "실수부분"
    ],
    "content": "복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여 $z+\\overline{z}=4$를 만족시키는 것만을 &lt;보기&gt;에서 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [4.1점]<br>&lt;보기&gt;<br>ㄱ. $2+3i$<br>ㄴ. $\\dfrac{4}{1+i}$<br>ㄷ. $(1+i)^2$<br>ㄹ. $2-i^2$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ"
    ],
    "answer": "⑤",
    "solution": "복소수 $z=a+bi$ ($a, b$는 실수)에 대하여 $z+\\overline{z}=2a=4$이므로 $a=2$, 즉 실수부분이 $2$인 복소수를 찾는다.\nㄱ. $2+3i$의 실수부분은 $2$이므로 조건을 만족시킨다.\nㄴ. $\\dfrac{4}{1+i}=\\dfrac{4(1-i)}{2}=2-2i$이므로 실수부분이 $2$이다.\nㄷ. $(1+i)^2=2i$이므로 실수부분이 $0$이다.\nㄹ. $2-i^2=2-(-1)=3$이므로 실수부분이 $3$이다.\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "켤레복소수와의 합 조건을 실수부분 조건으로 해석해 복소수들을 판별하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 정리와 실수부분 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z+\\overline{z}=4$를 실수부분이 $2$인 조건으로 환원하여 분수식·거듭제곱 복소수를 판별하는 하중난도 문항이다.",
    "primaryMethod": "$z+\\overline{z}=2\\text{Re}(z)=4$에서 실수부분이 $2$인 복소수를 찾는다.",
    "decisiveStep": "ㄴ을 실수화하여 $2-2i$로 만들고 ㄹ의 $2-i^2=3$을 혼동하지 않는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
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
    "category": "방정식과 부등식 > 이차방정식",
    "tags": [
      "이차방정식",
      "판별식",
      "허근"
    ],
    "content": "이차방정식 $x^2-2kx+k^2-2k+8=0$이 허근을 갖도록 하는 자연수 $k$의 개수는? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2-2kx+k^2-2k+8=0$이 허근을 가지려면 판별식 $D<0$이어야 한다.\n$\\dfrac{D}{4}=(-k)^2-(k^2-2k+8)=2k-8<0$\n따라서 $k<4$이므로 이를 만족시키는 자연수 $k$는 $1, 2, 3$의 $3$개이다.",
    "questionPlan": {
      "reason": "이차방정식의 허근 조건을 판별식 부등식으로 풀어 자연수 개수를 세는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 판별식 계산과 자연수 계수만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 판별식에서 $k^2$이 소거되는 일차부등식을 풀어 자연수 개수를 구하는 하중난도 문항이다.",
    "primaryMethod": "짝수 판별식 $\\dfrac{D}{4}=k^2-(k^2-2k+8)<0$을 풀어 $k<4$인 자연수를 센다.",
    "decisiveStep": "판별식의 부호 $2k-8<0$을 정확히 정리해 $k=1, 2, 3$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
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
    "category": "방정식과 부등식 > 이차방정식",
    "tags": [
      "근과 계수의 관계",
      "대칭식"
    ],
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}$의 값은? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이다.\n$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}$이므로\n구하는 값은 $\\dfrac{4^2-2\\times 2}{2^2}=\\dfrac{16-4}{4}=3$이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계를 이용해 역수 제곱의 합을 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분과 곱셈공식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수의 합에서 역수 제곱의 합으로 차수를 높인 하중난도 문항이다.",
    "primaryMethod": "$\\dfrac{1}{\\alpha^2}+\\dfrac{1}{\\beta^2}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{(\\alpha\\beta)^2}$에 합과 곱을 대입한다.",
    "decisiveStep": "분모 $(\\alpha\\beta)^2=4$와 분자 $\\alpha^2+\\beta^2=12$를 정확히 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.2,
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
      "x절편",
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=x^2-8x+k$의 그래프가 $x$축과 서로 다른 두 점 $A$, $B$에서 만나고, 두 점의 $x$좌표의 비가 $1:3$일 때, 상수 $k$의 값은? [4.2점]",
    "choices": [
      "$12$",
      "$10$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": "①",
    "solution": "두 점 $A$, $B$의 $x$좌표를 각각 $\\alpha$, $3\\alpha$라 하면 $\\alpha$와 $3\\alpha$는 이차방정식 $x^2-8x+k=0$의 두 근이다.\n근과 계수의 관계에 의하여 $\\alpha+3\\alpha=8$이므로 $4\\alpha=8$, 즉 $\\alpha=2$이다.\n따라서 두 근은 $2$, $6$이므로 $k=2\\times 6=12$이다.",
    "questionPlan": {
      "reason": "이차함수의 두 $x$절편의 비 조건을 근과 계수의 관계로 풀어 상수항을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "비례식 미지수 설정과 합·곱 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 교점 사이의 거리 대신 두 교점의 $x$좌표의 비 $1:3$ 조건을 준 하중난도 문항이다.",
    "primaryMethod": "두 $x$절편을 $\\alpha, 3\\alpha$로 놓고 합 $4\\alpha=8$에서 $\\alpha=2$를 구한 뒤 곱 $k=3\\alpha^2$을 계산한다.",
    "decisiveStep": "두 근의 비 $1:3$을 $\\alpha, 3\\alpha$로 설정해 두 근의 합으로 바로 $\\alpha$를 결정한다.",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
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
    "category": "방정식과 부등식 > 이차방정식",
    "tags": [
      "근과 계수의 관계",
      "차수 낮추기"
    ],
    "content": "이차방정식 $x^2-5x+2=0$의 두 실근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha^2-4\\alpha+2}+\\dfrac{\\alpha}{\\beta^2-4\\beta+2}$의 값은? [4.3점]",
    "choices": [
      "$\\dfrac{17}{2}$",
      "$\\dfrac{19}{2}$",
      "$10$",
      "$\\dfrac{21}{2}$",
      "$\\dfrac{23}{2}$"
    ],
    "answer": "④",
    "solution": "$\\alpha$, $\\beta$는 이차방정식 $x^2-5x+2=0$의 근이므로 $\\alpha^2-5\\alpha+2=0$, $\\beta^2-5\\beta+2=0$이다.\n따라서 $\\alpha^2-4\\alpha+2=\\alpha$, $\\beta^2-4\\beta+2=\\beta$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=5$, $\\alpha\\beta=2$이므로\n$\\dfrac{\\beta}{\\alpha^2-4\\alpha+2}+\\dfrac{\\alpha}{\\beta^2-4\\beta+2}=\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}=\\dfrac{\\alpha^2+\\beta^2}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}=\\dfrac{25-4}{2}=\\dfrac{21}{2}$이다.",
    "questionPlan": {
      "reason": "근의 대입으로 분모의 이차식을 일차식으로 차수 낮추기 한 뒤 대칭식을 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 낮추기와 근과 계수의 관계 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 근의 성질로 분모를 단일 문자로 줄인 뒤 대칭식 $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$를 구하는 하중난도 문항이다.",
    "primaryMethod": "$\\alpha^2-5\\alpha+2=0$에서 $\\alpha^2-4\\alpha+2=\\alpha$임을 이용해 식을 $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$로 간단히 한다.",
    "decisiveStep": "분모 $\\alpha^2-4\\alpha+2$가 $\\alpha$로 단순화됨을 파악한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.3,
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
      "항등식"
    ],
    "content": "다항식 $P(x)$를 $x+\\dfrac{1}{3}$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 하자. 다항식 $(x+1)P(x)$를 $3x+1$로 나누었을 때의 몫과 나머지는? [4.3점]",
    "choices": [
      "몫: $\\dfrac{x+1}{3}Q(x)+\\dfrac{R}{3}$, 나머지: $\\dfrac{2}{3}R$",
      "몫: $\\dfrac{x+1}{3}Q(x)$, 나머지: $\\dfrac{2}{3}R$",
      "몫: $(x+1)Q(x)+R$, 나머지: $\\dfrac{2}{3}R$",
      "몫: $\\dfrac{x+1}{3}Q(x)+\\dfrac{R}{3}$, 나머지: $R$",
      "몫: $3(x+1)Q(x)+R$, 나머지: $\\dfrac{2}{3}R$"
    ],
    "answer": "①",
    "solution": "조건에 의하여 $P(x)=\\left(x+\\dfrac{1}{3}\\right)Q(x)+R$이다.\n양변에 $x+1$을 곱하면\n$(x+1)P(x)=(x+1)\\left(x+\\dfrac{1}{3}\\right)Q(x)+R(x+1)$\n$=(3x+1)\\cdot\\dfrac{x+1}{3}Q(x)+R\\left\\{\\dfrac{1}{3}(3x+1)+\\dfrac{2}{3}\\right\\}$\n$=(3x+1)\\left\\{\\dfrac{x+1}{3}Q(x)+\\dfrac{R}{3}\\right\\}+\\dfrac{2}{3}R$이다.\n따라서 $(x+1)P(x)$를 $3x+1$로 나누었을 때의 몫은 $\\dfrac{x+1}{3}Q(x)+\\dfrac{R}{3}$이고 나머지는 $\\dfrac{2}{3}R$이다.",
    "questionPlan": {
      "reason": "나눗셈 항등식의 양변에 일차식 $(x+1)$을 곱하고 나누는 식을 상수배 변형해 몫과 나머지를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 변형과 나머지 분리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변에 $(x+1)$을 곱한 뒤 $R(x+1)$을 $3x+1$로 다시 나누어 몫과 나머지를 분리해야 하는 중난도 문항이다.",
    "primaryMethod": "$R(x+1)=\\dfrac{R}{3}(3x+1)+\\dfrac{2}{3}R$로 변형해 몫에 $\\dfrac{R}{3}$을 더하고 상수 나머지 $\\dfrac{2}{3}R$을 분리한다.",
    "decisiveStep": "나머지 항 $R(x+1)$의 차수가 나누는 식 $3x+1$과 같으므로 한 번 더 나누어야 함을 파악한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-006",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.4,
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
      "연조립제법"
    ],
    "content": "등식 $2x^3-7x^2+10x-3=a(x-2)^3+b(x-2)^2+c(x-2)+d$가 $x$에 대한 항등식이 되도록 상수 $a$, $b$, $c$, $d$를 정할 때, $a-2b+c-d$의 값은? [4.4점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$t=x-2$라 하면 $x=t+2$이므로\n$2(t+2)^3-7(t+2)^2+10(t+2)-3$\n$=2(t^3+6t^2+12t+8)-7(t^2+4t+4)+10t+20-3$\n$=2t^3+5t^2+6t+5$이다.\n따라서 $a=2$, $b=5$, $c=6$, $d=5$이므로\n$a-2b+c-d=2-2(5)+6-5=-7$이다.",
    "questionPlan": {
      "reason": "삼차식을 $(x-2)$에 대한 내림차순으로 전개해 계수를 결정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환 전개 또는 연조립제법만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=3$ 대입으로 바로 구할 수 없도록 $a-2b+c-d$를 물어 각 계수를 구하게 한 하중난도 문항이다.",
    "primaryMethod": "$t=x-2$로 치환하거나 $x=2$로 연조립제법을 적용해 $a=2, b=5, c=6, d=5$를 구한다.",
    "decisiveStep": "$b=5$에 $-2$를 곱한 부호 계산 $2-10+6-5=-7$을 정확히 수행한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_CONSTANT_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-007",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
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
      "거듭제곱",
      "주기성"
    ],
    "content": "$z=\\dfrac{1-i}{\\sqrt{2}}$일 때, $z^{10}+2z^8-3z^6+z^4+4z^2$의 값을 $a+bi$라 하자. $a+b$의 값은? (단, $a$, $b$는 실수이고 $i=\\sqrt{-1}$) [4.4점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$z^2=\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^2=\\dfrac{-2i}{2}=-i$이므로 $z^4=(-i)^2=-1$, $z^6=z^4\\cdot z^2=i$, $z^8=(z^4)^2=1$, $z^{10}=z^8\\cdot z^2=-i$이다.\n따라서\n$z^{10}+2z^8-3z^6+z^4+4z^2=(-i)+2(1)-3(i)+(-1)+4(-i)=1-8i$이다.\n그러므로 $a=1$, $b=-8$이고 $a+b=1+(-8)=-7$이다.",
    "questionPlan": {
      "reason": "복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$의 거듭제곱 주기성을 이용해 다항식의 값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$z^2=-i$ 도출과 짝수 거듭제곱 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z=\\dfrac{1-i}{\\sqrt{2}}$에서 $z^2=-i$를 먼저 구해 짝수 차수 거듭제곱을 순환시키는 하중난도 문항이다.",
    "primaryMethod": "$z^2=-i$로부터 $z^4=-1, z^6=i, z^8=1, z^{10}=-i$를 구해 주어진 식에 대입한다.",
    "decisiveStep": "$-3z^6=-3i$와 $+4z^2=-4i$의 부호를 혼동하지 않고 $1-8i$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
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
    "category": "방정식과 부등식 > 이차방정식",
    "tags": [
      "이차방정식",
      "중근",
      "항등식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(2k+a)x+4k^2+12k+b=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 실수 $a$, $b$에 대하여 $ab$의 값은? [4.5점]",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$27$",
      "$36$"
    ],
    "answer": "④",
    "solution": "이차방정식이 항상 중근을 가지므로 판별식 $D=0$이어야 한다.\n$\\dfrac{D}{4}=(2k+a)^2-(4k^2+12k+b)=(4a-12)k+(a^2-b)=0$\n이 등식이 실수 $k$의 값에 관계없이 항상 성립하므로\n$4a-12=0$, $a^2-b=0$에서 $a=3$, $b=9$이다.\n따라서 $ab=3\\times 9=27$이다.",
    "questionPlan": {
      "reason": "매개변수 $k$에 관계없이 항상 중근을 가질 조건을 판별식과 항등식으로 푸는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 판별식 전개와 항등식 계수 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$2k$ 계수를 도입해 $(2k+a)^2$에서 $4k^2$이 소거되도록 구성하고 곱 $ab$를 구하는 중난도 문항이다.",
    "primaryMethod": "짝수 판별식을 정리한 $(4a-12)k+(a^2-b)=0$에 $k$ 항등식 조건을 적용한다.",
    "decisiveStep": "$4k^2$이 소거된 뒤 $k$의 계수 $4a-12=0$과 상수항 $a^2-b=0$을 연립한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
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
      "고차식 인수분해",
      "완전제곱식"
    ],
    "content": "이차항의 계수가 $1$인 두 이차다항식 $A(x)$, $B(x)$의 곱이 $x^4-6x^3+9x^2+4x-12$이다. $A(x)$가 완전제곱식일 때, $A(3)-B(1)$의 값은? [4.5점]",
    "choices": [
      "$-3$",
      "$1$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$P(x)=x^4-6x^3+9x^2+4x-12$라 하면 $P(-1)=1+6+9-4-12=0$, $P(2)=16-48+36+8-12=0$이다.\n조립제법을 이용하면 $P(x)=(x+1)(x-2)(x^2-5x+6)=(x+1)(x-2)^2(x-3)$이다.\n$A(x)$가 이차항의 계수가 $1$인 완전제곱식이므로 $A(x)=(x-2)^2$이고,\n$B(x)=(x+1)(x-3)=x^2-2x-3$이다.\n따라서 $A(3)=(3-2)^2=1$, $B(1)=1-2-3=-4$이므로 $A(3)-B(1)=1-(-4)=5$이다.",
    "questionPlan": {
      "reason": "사차다항식을 인수정리와 조립제법으로 인수분해한 뒤 완전제곱식 조건으로 두 다항식을 구분하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리 인수분해와 함숫값 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차식을 완전 인수분해한 뒤 $A(x)$와 $B(x)$를 결정해 $A(3)-B(1)$을 계산하는 중난도 문항이다.",
    "primaryMethod": "$P(-1)=0, P(2)=0$으로 인수를 찾고 조립제법으로 $P(x)=(x+1)(x-2)^2(x-3)$을 얻는다.",
    "decisiveStep": "인수 $(x-2)^2$이 $A(x)$이고 나머지 $(x+1)(x-3)$이 $B(x)$임을 판별한다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [
      "COND_MONIC_QUADRATIC"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-015",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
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
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=x^2-ax+2$의 그래프와 직선 $y=3x-a$가 서로 다른 두 점에서 만나고, 두 교점의 $x$좌표를 $\\alpha$, $\\beta$라 할 때 $(\\alpha-\\beta)^2=25$이다. 양수 $a$의 값은? [4.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "교점의 $x$좌표 $\\alpha$, $\\beta$는 이차방정식 $x^2-ax+2=3x-a$, 즉 $x^2-(a+3)x+a+2=0$의 두 근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=a+3$, $\\alpha\\beta=a+2$이므로\n$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=(a+3)^2-4(a+2)=a^2+2a+1=(a+1)^2=25$이다.\n$a>0$이므로 $a+1=5$에서 $a=4$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 두 교점의 $x$좌표 차 제곱 조건으로부터 양수 $a$를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립 후 근과 계수의 관계 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(\\alpha-\\beta)^2=25$ 조건이 $(a+1)^2=25$로 인수분해되도록 설계된 중난도 문항이다.",
    "primaryMethod": "$x^2-(a+3)x+a+2=0$에서 $(\\alpha-\\beta)^2=(a+3)^2-4(a+2)=25$를 푼다.",
    "decisiveStep": "$(a+1)^2=25$에서 양수 조건 $a>0$으로 $a=4$만 선택한다.",
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-035",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식 > 곱셈 공식의 변형",
    "tags": [
      "곱셈공식의 변형",
      "역수식"
    ],
    "content": "$x^2-4x+1=0$일 때, $x^3+\\dfrac{1}{x^3}-3\\left(x^2+\\dfrac{1}{x^2}\\right)+2\\left(x+\\dfrac{1}{x}\\right)$의 값은? [5.1점]",
    "choices": [
      "$18$",
      "$22$",
      "$26$",
      "$30$",
      "$34$"
    ],
    "answer": "①",
    "solution": "$x=0$은 $x^2-4x+1=0$을 만족시키지 않으므로 $x\\ne 0$이다.\n양변을 $x$로 나누면 $x-4+\\dfrac{1}{x}=0$, 즉 $x+\\dfrac{1}{x}=4$이다.\n따라서\n$x^2+\\dfrac{1}{x^2}=\\left(x+\\dfrac{1}{x}\\right)^2-2=16-2=14$,\n$x^3+\\dfrac{1}{x^3}=\\left(x+\\dfrac{1}{x}\\right)^3-3\\left(x+\\dfrac{1}{x}\\right)=64-12=52$이다.\n그러므로 구하는 값은 $52-3(14)+2(4)=52-42+8=18$이다.",
    "questionPlan": {
      "reason": "이차방정식을 $x$로 나누어 $x+\\dfrac{1}{x}$을 구한 뒤 이차·삼차 대칭식의 일차결합을 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈공식 변형과 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x-\\dfrac{1}{x}$형에서 $x+\\dfrac{1}{x}$형으로 전환하고 1·2·3차 대칭식을 결합한 심화 문항이다.",
    "primaryMethod": "양변을 $x$로 나누어 $x+\\dfrac{1}{x}=4$를 얻고 $x^2+\\dfrac{1}{x^2}$, $x^3+\\dfrac{1}{x^3}$을 차례로 구해 대입한다.",
    "decisiveStep": "$x\\ne 0$임을 확인해 $x+\\dfrac{1}{x}=4$를 얻고 세 제곱 합 공식 $-3\\left(x+\\dfrac{1}{x}\\right)$의 부호를 정확히 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.1,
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
      "수치대입법",
      "계수의 합"
    ],
    "content": "$(2x^2-x+1)^4=a_0+a_1x+a_2x^2+\\cdots+a_8x^8$이 $x$에 대한 항등식일 때, $a_2+a_4+a_6+a_8$의 값은? (단, $a_0, a_1, \\ldots, a_8$은 상수이다.) [5.1점]",
    "choices": [
      "$120$",
      "$128$",
      "$132$",
      "$134$",
      "$135$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식에 $x=0$을 대입하면 $a_0=1^4=1$이다.\n$x=1$을 대입하면 $(2-1+1)^4=2^4=16=a_0+a_1+a_2+\\cdots+a_8$이고,\n$x=-1$을 대입하면 $(2+1+1)^4=4^4=256=a_0-a_1+a_2-\\cdots+a_8$이다.\n두 식을 변끼리 더하면 $2(a_0+a_2+a_4+a_6+a_8)=16+256=272$이므로\n$a_0+a_2+a_4+a_6+a_8=136$이다.\n따라서 $a_2+a_4+a_6+a_8=136-a_0=136-1=135$이다.",
    "questionPlan": {
      "reason": "항등식에 $x=0, 1, -1$을 대입해 상수항이 제외된 짝수 차수 계수의 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입법과 연립 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 차수 합에서 $a_0$을 제외해 $x=0$ 대입으로 $a_0=1$을 별도로 빼야 하는 중난도 문항이다.",
    "primaryMethod": "$x=1, -1$ 대입으로 $a_0+a_2+\\cdots+a_8=136$을 구한 뒤 $x=0$ 대입으로 얻은 $a_0=1$을 뺀다.",
    "decisiveStep": "구하는 합에 $a_0$이 포함되지 않음을 확인하고 $136-1=135$를 계산한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_NUMERICAL_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.2,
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
    "category": "다항식 > 나머지정리",
    "tags": [
      "나머지정리",
      "삼차식 나눗셈"
    ],
    "content": "다항식 $P(x)$를 $(x-2)^2$으로 나누었을 때의 나머지는 $2x+5$이고, $x+1$로 나누었을 때의 나머지는 $12$이다. $P(x)$를 $(x-2)^2(x+1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(0)$의 값은? [5.2점]",
    "choices": [
      "$5$",
      "$9$",
      "$11$",
      "$13$",
      "$17$"
    ],
    "answer": "②",
    "solution": "$P(x)$를 $(x-2)^2(x+1)$로 나눈 몫을 $Q(x)$, 이차 이하의 나머지를 $R(x)$라 하자.\n$P(x)$를 $(x-2)^2$으로 나눈 나머지가 $2x+5$이므로\n$R(x)=a(x-2)^2+2x+5$ ($a$는 상수)로 놓을 수 있다.\n$P(x)$를 $x+1$로 나눈 나머지가 $12$이므로\n$P(-1)=R(-1)=a(-1-2)^2+2(-1)+5=9a+3=12$이다.\n따라서 $9a=9$에서 $a=1$이므로 $R(x)=(x-2)^2+2x+5=x^2-2x+9$이고 $R(0)=9$이다.",
    "questionPlan": {
      "reason": "완전제곱식 인수를 포함한 삼차식으로 나눈 나머지를 미지수 하나로 설정해 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지 형태 설정과 수치대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 $(x-2)^2$으로 나눈 나머지를 이용해 $R(x)$를 설정하고 $R(0)$을 구하는 중난도 문항이다.",
    "primaryMethod": "$R(x)=a(x-2)^2+2x+5$로 두고 $P(-1)=12$를 대입해 $a=1$을 구한 뒤 $R(0)$을 계산한다.",
    "decisiveStep": "$R(x)$를 $(x-2)^2$으로 나눈 나머지가 $2x+5$가 되도록 $a(x-2)^2+2x+5$로 설정한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_NUMERICAL_SUBSTITUTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "x절편",
      "최댓값"
    ],
    "content": "이차함수 $y=-3x^2+ax+b$의 그래프가 $x$축과 서로 다른 두 점 $A$, $B$에서 만난다. $\\overline{AB}=4$일 때, 이 이차함수의 최댓값은? (단, $a$, $b$는 상수) [5.2점]",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$16$",
      "$24$"
    ],
    "answer": "③",
    "solution": "두 점 $A$, $B$의 $x$좌표를 $\\alpha$, $\\beta$ ($\\alpha<\\beta$)라 하면 $y=-3(x-\\alpha)(x-\\beta)$로 놓을 수 있다.\n$\\overline{AB}=\\beta-\\alpha=4$이고, 포물선의 축은 $x=\\dfrac{\\alpha+\\beta}{2}$이므로\n$x=\\dfrac{\\alpha+\\beta}{2}$일 때 최댓값을 가진다.\n$x=\\dfrac{\\alpha+\\beta}{2}$를 대입하면\n$-3\\left(\\dfrac{\\alpha+\\beta}{2}-\\alpha\\right)\\left(\\dfrac{\\alpha+\\beta}{2}-\\beta\\right)=-3\\left(\\dfrac{\\beta-\\alpha}{2}\\right)\\left(\\dfrac{\\alpha-\\beta}{2}\\right)=3\\left(\\dfrac{\\beta-\\alpha}{2}\\right)^2=3\\times 2^2=12$이다.",
    "questionPlan": {
      "reason": "위로 볼록 이차함수의 두 $x$절편 사이 거리로부터 꼭짓점의 최댓값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수형 식 대입과 대칭축 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 음수 $-3$인 포물선에서 두 $x$절편 사이 거리만으로 최댓값을 구하는 심화 문항이다.",
    "primaryMethod": "$y=-3(x-\\alpha)(x-\\beta)$의 대칭축 $x=\\dfrac{\\alpha+\\beta}{2}$를 대입해 최댓값을 $\\beta-\\alpha=4$만으로 표현한다.",
    "decisiveStep": "꼭짓점에서 두 $x$절편까지의 거리가 각각 $\\dfrac{\\beta-\\alpha}{2}=2$임을 이용해 $3\\times 2^2=12$를 바로 얻는다.",
    "crossConceptKeys": [
      "CC_SYMMETRY_AXIS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-033",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "다항식 > 나머지정리",
    "tags": [
      "다항식 결정",
      "인수분해",
      "나머지정리",
      "서술형"
    ],
    "content": "[서술형1] 최고차항의 계수가 양수인 다항식 $f(x)$가 모든 실수 $x$에 대하여 $\\{f(x)\\}^2=(x+2)f(x)+x+3$을 만족시킬 때, $\\{f(x)\\}^3$을 $x^2-x$로 나눈 나머지를 구하시오. (풀이 과정을 자세히 쓰시오.) [7점]",
    "choices": [],
    "answer": "$37x+27$",
    "solution": "주어진 등식을 정리하면 $\\{f(x)\\}^2-(x+2)f(x)-(x+3)=0$이다.\n좌변을 인수분해하면 $\\{f(x)-(x+3)\\}\\{f(x)+1\\}=0$이므로\n모든 실수 $x$에 대하여 $f(x)=x+3$ 또는 $f(x)=-1$이다.\n$f(x)$의 최고차항의 계수가 양수이므로 $f(x)=x+3$이다.\n$\\{f(x)\\}^3=(x+3)^3$을 $x^2-x=x(x-1)$로 나눈 몫을 $Q(x)$, 나머지를 $ax+b$ ($a, b$는 상수)라 하면\n$(x+3)^3=x(x-1)Q(x)+ax+b$이다.\n$x=0$을 대입하면 $3^3=b=27$이고,\n$x=1$을 대입하면 $4^3=a+b=64$이므로 $a=64-27=37$이다.\n따라서 구하는 나머지는 $37x+27$이다.",
    "questionPlan": {
      "reason": "이차식 형태의 다항식 항등식을 인수분해해 $f(x)$를 결정한 뒤 $\\{f(x)\\}^3$을 이차식으로 나눈 나머지를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해와 나머지정리 연립만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 항등식 인수분해로 $f(x)=x+3$을 결정하고 $x^2-x$로 나눈 나머지를 구하는 심화 서술형 문항이다.",
    "primaryMethod": "$\\{f(x)-(x+3)\\}\\{f(x)+1\\}=0$에서 최고차항 양수 조건으로 $f(x)=x+3$을 택한 뒤 $x=0, 1$을 대입한다.",
    "decisiveStep": "상수항 $x+3$을 일차식으로 보고 $f(x)$에 대한 이차식을 인수분해한다.",
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_IDENTITY_NUMERICAL_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_POSITIVE_LEADING_COEFF",
      "COND_FOR_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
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
      "음의 실수 조건",
      "서술형"
    ],
    "content": "[서술형2] 복소수 $z$에 대하여 $z^2=1+2i$일 때, $\\left(z^3-\\dfrac{k}{z}\\right)^2<0$이 성립하도록 하는 실수 $k$의 값을 구하시오. (단, $i=\\sqrt{-1}$이다.) [7점]",
    "choices": [],
    "answer": "$2\\sqrt{5}-5$",
    "solution": "$\\left(z^3-\\dfrac{k}{z}\\right)^2=\\dfrac{(z^4-k)^2}{z^2}$이다.\n$z^2=1+2i$에서 $z^4=(1+2i)^2=1+4i-4=-3+4i$이므로\n$z^4-k=(-3-k)+4i$이다.\n$a=-3-k$ ($a$는 실수)라 하면\n$(z^4-k)^2=(a+4i)^2=(a^2-16)+8ai$이다.\n$\\dfrac{(a^2-16)+8ai}{1+2i}$가 음의 실수이려면 $(a^2-16)+8ai=t(1+2i)=t+2ti$인 음수 $t$ ($t<0$)가 존재해야 한다.\n복소수가 서로 같을 조건에 의하여 $a^2-16=t$, $8a=2t$이므로 $t=4a$이다.\n따라서 $a^2-16=4a$, 즉 $a^2-4a-16=0$이고, $a=2\\pm 2\\sqrt{5}$이다.\n$t=4a<0$이어야 하므로 $a<0$이고 따라서 $a=2-2\\sqrt{5}$이다.\n그러므로 $-3-k=2-2\\sqrt{5}$에서 $k=2\\sqrt{5}-5$이다.",
    "questionPlan": {
      "reason": "$z^2=1+2i$인 복소수 식의 제곱이 음의 실수가 되도록 하는 실수 $k$를 복소수 상등 조건으로 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 제곱 전개와 비례 상수 $t<0$ 비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2=1+2i$에서 $\\dfrac{(z^4-k)^2}{1+2i}<0$ 조건을 실수배 $t(1+2i)$ ($t<0$)로 해석하는 최고난도 서술형 문항이다.",
    "primaryMethod": "$\\left(z^3-\\dfrac{k}{z}\\right)^2=\\dfrac{(z^4-k)^2}{z^2}$로 정리하고 $(z^4-k)^2=t(1+2i)$ ($t<0$)를 세워 연립한다.",
    "decisiveStep": "$t<0$ 조건에서 $4a<0$, 즉 $a<0$을 판정해 $a=2-2\\sqrt{5}$만 선택한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_EQUALITY"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-026",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "방정식과 부등식 > 이차방정식",
    "tags": [
      "근과 계수의 관계",
      "차수 낮추기",
      "이차식 결정",
      "서술형"
    ],
    "content": "[서술형3] 이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, 이차식 $f(x)$가 $f(\\alpha)=\\alpha^2$, $f(\\beta)=\\beta^2$, $f(1)=5$를 만족시킨다. 이차식 $f(x)$를 구하시오. (풀이 과정을 자세히 쓰시오.) [6점]",
    "choices": [],
    "answer": "$f(x)=-3x^2+16x-8$",
    "solution": "$\\alpha$, $\\beta$는 이차방정식 $x^2-4x+2=0$의 두 근이므로\n$\\alpha^2=4\\alpha-2$, $\\beta^2=4\\beta-2$이다.\n따라서 $f(\\alpha)=4\\alpha-2$, $f(\\beta)=4\\beta-2$이므로 이차방정식 $f(x)-(4x-2)=0$의 두 근이 $\\alpha$, $\\beta$이다.\n그러므로 $f(x)-(4x-2)=a(x^2-4x+2)$ ($a\\ne 0$)으로 놓을 수 있다.\n$f(1)=5$를 대입하면 $5-(4-2)=a(1-4+2)$, 즉 $3=-a$이므로 $a=-3$이다.\n따라서 $f(x)=-3(x^2-4x+2)+4x-2=-3x^2+16x-8$이다.",
    "questionPlan": {
      "reason": "근의 성질로 이차항 조건 $f(\\alpha)=\\alpha^2$을 일차식으로 낮춘 뒤 인수정리로 이차식을 결정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 낮추기와 인수정리 식 작성만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(\\alpha)=\\alpha^2$ 조건을 $\\alpha^2=4\\alpha-2$로 차수를 낮춰 $f(x)-(4x-2)=a(x^2-4x+2)$를 세우는 중난도 서술형 문항이다.",
    "primaryMethod": "$\\alpha^2=4\\alpha-2, \\beta^2=4\\beta-2$로 차수를 낮춘 뒤 $f(x)-(4x-2)=a(x^2-4x+2)$에 $f(1)=5$를 대입한다.",
    "decisiveStep": "이차식 조건 $f(\\alpha)=\\alpha^2$을 일차식 $4\\alpha-2$로 바꿔 차 함수의 인수를 구성한다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  }
];
