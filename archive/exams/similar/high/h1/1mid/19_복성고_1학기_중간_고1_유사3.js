window.examTitle = "19_복성고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2019 복성고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "19_복성고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/19_복성고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    2,
    2,
    4,
    1,
    4,
    3,
    2,
    1,
    4,
    5,
    3,
    5,
    1,
    3,
    4,
    5,
    5,
    3,
    2
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.1,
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
      "수의 나눗셈"
    ],
    "content": "$17^{2021}$을 $18$로 나누었을 때의 나머지를 $a$, $17^{2022}$을 $18$로 나누었을 때의 나머지를 $b$라 할 때, $a-b$의 값은? [3.1점]",
    "choices": [
      "$16$",
      "$15$",
      "$14$",
      "$2$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$18=x$라 하면 $17=x-1$이다.\n$(x-1)^{2021}=xQ_1(x)+(-1)^{2021}=xQ_1(x)-1=x\\{Q_1(x)-1\\}+17$이므로 $17^{2021}$을 $18$로 나눈 나머지는 $a=17$이다.\n$(x-1)^{2022}=xQ_2(x)+(-1)^{2022}=xQ_2(x)+1$이므로 $17^{2022}$을 $18$로 나눈 나머지는 $b=1$이다.\n따라서 $a-b=17-1=16$이다.",
    "questionPlan": {
      "reason": "거듭제곱 수의 나눗셈을 다항식의 나머지정리로 치환해 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환과 음수 나머지 보정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수의 나눗셈과 나머지 유형의 하난도 문항으로, 홀수 제곱에서 $-1$을 $18-1=17$로 보정해 $a=17, b=1$을 얻는다.",
    "primaryMethod": "$18=x$로 치환하여 $(x-1)^n$을 $x$로 나눈 나머지를 구하고 음수 나머지를 양수로 보정한다.",
    "decisiveStep": "홀수 제곱에서 $-1$을 $18-1=17$로 보정해 $a=17, b=1$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-009",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.2,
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
      "치환",
      "식의 계산"
    ],
    "content": "$\\dfrac{2022^3-8}{2022\\times 2024+4}$을 계산하면? [3.2점]",
    "choices": [
      "$2018$",
      "$2020$",
      "$2022$",
      "$2024$",
      "$2026$"
    ],
    "answer": "②",
    "solution": "$x=2022$라 하면 주어진 식은 $\\dfrac{x^3-2^3}{x(x+2)+4}=\\dfrac{(x-2)(x^2+2x+4)}{x^2+2x+4}=x-2$이다.\n따라서 구하는 값은 $2022-2=2020$이다.",
    "questionPlan": {
      "reason": "세제곱 차 공식을 이용해 복잡한 수의 분수식을 약분하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환과 인수분해 약분만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수의 계산 유형의 중난도 문항으로, $x^3-8=(x-2)(x^2+2x+4)$로 분모 $x^2+2x+4$를 약분한다.",
    "primaryMethod": "$2022=x$로 치환해 $x^3-8$을 인수분해하고 분모와 약분하는 문항이다.",
    "decisiveStep": "$x^3-8=(x-2)(x^2+2x+4)$로 분모 $x^2+2x+4$를 약분한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-018",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.3,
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
    "content": "$\\left(\\dfrac{1+i}{1-i}\\right)^{2022}-\\left(\\dfrac{1-i}{1+i}\\right)^{2023}$을 간단히 하면? (단, $i=\\sqrt{-1}$) [3.3점]",
    "choices": [
      "$-1+i$",
      "$-1-i$",
      "$1-i$",
      "$1+i$",
      "$0$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{2}=i$, $\\dfrac{1-i}{1+i}=\\dfrac{(1-i)^2}{2}=-i$이다.\n$i^{2022}=i^{4\\times 505+2}=i^2=-1$, $(-i)^{2023}=-i^{2023}=-i^{4\\times 505+3}=-(-i)=i$이다.\n따라서 구하는 값은 $-1-i$이다.",
    "questionPlan": {
      "reason": "복소수 분수식의 거듭제곱 주기성을 계산하는 순수 연산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모 실수화와 주기 4 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 거듭제곱의 차 유형의 중난도 문항으로, $i^{2022}=-1$과 $(-i)^{2023}=i$를 정확히 계산해 뺀다.",
    "primaryMethod": "$\\frac{1+i}{1-i}=i$와 $\\frac{1-i}{1+i}=-i$로 바꾼 뒤 $4$로 나눈 나머지로 거듭제곱을 계산하는 문항이다.",
    "decisiveStep": "$i^{2022}=-1$과 $(-i)^{2023}=i$를 정확히 계산해 뺀다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.4,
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
    "category": "방정식과 부등식 > 삼차방정식의 허근",
    "tags": [
      "삼차방정식의 허근",
      "오메가"
    ],
    "content": "방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [3.4점]<br><br>&lt;보기&gt;<br>ㄱ. $\\omega^2=\\overline{\\omega}$<br>ㄴ. $(1+\\omega)^3=-1$<br>ㄷ. $\\dfrac{\\omega}{1+\\omega^2}+\\dfrac{\\overline{\\omega}}{1+\\overline{\\omega}^2}=2$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$\\omega$는 $x^2+x+1=0$의 허근이므로 $\\omega^3=1$, $\\omega^2+\\omega+1=0$, $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\omega^2=\\dfrac{1}{\\omega}=\\overline{\\omega}$이다. (참)\nㄴ. $1+\\omega=-\\omega^2$이므로 $(1+\\omega)^3=(-\\omega^2)^3=-(\\omega^3)^2=-1$이다. (참)\nㄷ. $1+\\omega^2=-\\omega$, $1+\\overline{\\omega}^2=-\\overline{\\omega}$이므로 $\\dfrac{\\omega}{-\\omega}+\\dfrac{\\overline{\\omega}}{-\\overline{\\omega}}=-1+(-1)=-2$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "x^3=1의 허근 오메가의 성질을 <보기> 명제로 판별하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "오메가 기본 관계식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^3=1의 허근 성질 유형의 중난도 문항으로, ㄷ에서 분모를 $-\\omega, -\\overline{\\omega}$로 바꾸어 합이 $-2$임을 확인한다.",
    "primaryMethod": "$\\omega^3=1$과 $\\omega^2+\\omega+1=0$을 이용해 세 명제의 참·거짓을 판별하는 문항이다.",
    "decisiveStep": "ㄷ에서 분모를 $-\\omega, -\\overline{\\omega}$로 바꾸어 합이 $-2$임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 3.5,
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
      "덧셈과 뺄셈"
    ],
    "content": "세 다항식 $A=2x^3-x^2+3x-1$, $B=-x^3+3x^2-2x+4$, $C=3x^3+x^2-4x+2$에 대하여 $A+2B-C$를 간단히 하면? [3.5점]",
    "choices": [
      "$-3x^3+4x^2+3x+5$",
      "$-3x^3+4x^2-3x+5$",
      "$-3x^3+2x^2+3x+5$",
      "$3x^3+4x^2+3x+5$",
      "$-3x^3+4x^2+3x-5$"
    ],
    "answer": "①",
    "solution": "$A+2B-C=(2x^3-x^2+3x-1)+2(-x^3+3x^2-2x+4)-(3x^3+x^2-4x+2)$\n$=(2-2-3)x^3+(-1+6-1)x^2+(3-4+4)x+(-1+8-2)$\n$=-3x^3+4x^2+3x+5$이다.",
    "questionPlan": {
      "reason": "세 삼차다항식의 일차결합을 동류항 정리로 계산하는 순수 연산 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항 계수 합산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 일차결합 유형의 하난도 문항으로, 부호 분배 후 각 차수의 계수를 빠짐없이 합산한다.",
    "primaryMethod": "세 다항식에 계수를 분배하고 내림차순으로 동류항을 모으는 기초 문항이다.",
    "decisiveStep": "부호 분배 후 각 차수의 계수를 빠짐없이 합산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-002",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.6,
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
    "category": "다항식 > 곱셈 공식의 변형",
    "tags": [
      "곱셈 공식",
      "대칭식"
    ],
    "content": "$x-y=3$, $x^3-y^3=54$일 때, $x^2+y^2$의 값은? [3.6점]",
    "choices": [
      "$9$",
      "$12$",
      "$13$",
      "$15$",
      "$18$"
    ],
    "answer": "④",
    "solution": "$x^3-y^3=(x-y)^3+3xy(x-y)$이므로 $54=3^3+3xy\\times 3$, 즉 $54=27+9xy$이다.\n따라서 $9xy=27$에서 $xy=3$이다.\n그러므로 $x^2+y^2=(x-y)^2+2xy=3^2+2\\times 3=9+6=15$이다.",
    "questionPlan": {
      "reason": "세제곱 차와 차로부터 곱을 역산해 제곱의 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈 공식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차와 세제곱 차 유형의 중난도 문항으로, $54=27+9xy$에서 $xy=3$을 구해 $x^2+y^2=15$를 얻는다.",
    "primaryMethod": "$x^3-y^3$ 변형 공식으로 $xy=3$을 먼저 구한 뒤 $x^2+y^2$을 계산하는 문항이다.",
    "decisiveStep": "$54=27+9xy$에서 $xy=3$을 구해 $x^2+y^2=15$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "방정식과 부등식 > 삼차방정식",
    "tags": [
      "삼차방정식",
      "켤레근",
      "근과 계수의 관계"
    ],
    "content": "실수 $a$, $b$에 대하여 삼차방정식 $x^3-x^2+ax+b=0$의 한 근이 $1+i$이고 나머지 두 근을 $\\alpha$, $\\beta$라 할 때, $a+b+\\alpha\\beta$의 값은? (단, $i=\\sqrt{-1}$) [3.7점]",
    "choices": [
      "$1-i$",
      "$-1+i$",
      "$1+i$",
      "$3+i$",
      "$3-i$"
    ],
    "answer": "③",
    "solution": "삼차방정식의 모든 계수가 실수이므로 한 근이 $1+i$이면 다른 한 근은 $1-i$이다.\n나머지 한 실근을 $\\gamma$라 하면 삼차방정식의 근과 계수의 관계에 의하여\n$(1+i)+(1-i)+\\gamma=1$이므로 $\\gamma=-1$이다.\n따라서 $\\{\\alpha, \\beta\\}=\\{1-i, -1\\}$이므로 $\\alpha\\beta=(1-i)(-1)=-1+i$이다.\n또한 $a=(1+i)(1-i)+(1+i)(-1)+(1-i)(-1)=2-2=0$, $b=-(1+i)(1-i)(-1)=2$이다.\n그러므로 $a+b+\\alpha\\beta=0+2+(-1+i)=1+i$이다.",
    "questionPlan": {
      "reason": "실계수 삼차방정식의 켤레근 성질과 근과 계수의 관계를 결합한 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "세 근 결정과 대입 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레근과 계수 유형의 상난도 문항으로, $(1+i)+(1-i)+\\gamma=1$에서 나머지 한 근 $\\gamma=-1$을 구한다.",
    "primaryMethod": "켤레근 $1-i$와 세 근의 합으로 실근 $-1$을 구한 뒤 $a, b$와 $\\alpha\\beta$를 계산하는 문항이다.",
    "decisiveStep": "$(1+i)+(1-i)+\\gamma=1$에서 나머지 한 근 $\\gamma=-1$을 구한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_ROOT_VIETA"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-039",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT"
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
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "방정식과 부등식 > 이차방정식의 판별식",
    "tags": [
      "이차방정식",
      "중근",
      "항등식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2+2(k-a)x+k^2-10k+b=0$이 실수 $k$의 값에 관계없이 항상 중근을 가질 때, 두 실수 $a$, $b$에 대하여 $b-a$의 값은? [3.8점]",
    "choices": [
      "$15$",
      "$20$",
      "$25$",
      "$30$",
      "$35$"
    ],
    "answer": "②",
    "solution": "항상 중근을 가지므로 $\\dfrac{D}{4}=(k-a)^2-(k^2-10k+b)=0$이다.\n정리하면 $(-2a+10)k+(a^2-b)=0$이다.\n실수 $k$의 값에 관계없이 성립하므로 $-2a+10=0$, $a^2-b=0$이다.\n따라서 $a=5$, $b=25$이므로 $b-a=25-5=20$이다.",
    "questionPlan": {
      "reason": "중근 조건 D=0과 항등식 계수 비교를 결합한 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 판별식과 k에 대한 항등식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식과 중근 유형의 상난도 문항으로, $(-2a+10)k+(a^2-b)=0$에서 $a=5, b=25$를 얻는다.",
    "primaryMethod": "판별식 $D=0$을 $k$에 관해 정리해 두 계수를 모두 $0$으로 놓는 문항이다.",
    "decisiveStep": "$(-2a+10)k+(a^2-b)=0$에서 $a=5, b=25$를 얻는다.",
    "crossConceptKeys": [
      "CC_IDENTITY_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_IDENTITY_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.9,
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
    "category": "다항식 > 인수정리",
    "tags": [
      "인수정리",
      "삼차다항식의 작성"
    ],
    "content": "$x^3$의 계수가 $1$인 삼차식 $f(x)$가 $f(0)=18$, $f(-2)=f(1)=f(3)=a$를 만족시킬 때, $f(2)$의 값은? (단, $a$는 상수) [3.9점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$f(-2)=f(1)=f(3)=a$이므로 $f(x)-a=(x+2)(x-1)(x-3)$이다.\n$f(0)=18$이므로 $x=0$을 대입하면 $18-a=2(-1)(-3)=6$, 즉 $a=12$이다.\n따라서 $f(x)=(x+2)(x-1)(x-3)+12$이므로 $f(2)=(2+2)(2-1)(2-3)+12=-4+12=8$이다.",
    "questionPlan": {
      "reason": "인수정리로 삼차다항식을 작성해 함숫값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수식 작성과 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식의 작성 유형의 상난도 문항으로, $f(x)-a=(x+2)(x-1)(x-3)$에 $f(0)=18$을 대입해 $a=12$를 구한다.",
    "primaryMethod": "$f(x)-a$가 세 일차식을 인수로 가짐을 이용해 $a$를 구한 뒤 $f(2)$를 구하는 문항이다.",
    "decisiveStep": "$f(x)-a=(x+2)(x-1)(x-3)$에 $f(0)=18$을 대입해 $a=12$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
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
    "category": "다항식 > 곱셈 공식의 변형",
    "tags": [
      "직육면체",
      "대각선",
      "겉넓이"
    ],
    "content": "다음 그림과 같은 직육면체 모양의 상자에서 대각선 $AG$의 길이가 $9\\,\\mathrm{cm}$이고 모든 모서리의 길이의 합이 $52\\,\\mathrm{cm}$일 때, 이 상자의 겉넓이는? [4점]",
    "choices": [
      "$64\\,\\mathrm{cm}^2$",
      "$72\\,\\mathrm{cm}^2$",
      "$80\\,\\mathrm{cm}^2$",
      "$88\\,\\mathrm{cm}^2$",
      "$96\\,\\mathrm{cm}^2$"
    ],
    "answer": "④",
    "solution": "직육면체의 가로, 세로, 높이를 각각 $a$, $b$, $c$라 하면\n대각선의 길이가 $9$이므로 $\\sqrt{a^2+b^2+c^2}=9$, 즉 $a^2+b^2+c^2=81$이다.\n모든 모서리의 길이의 합이 $52$이므로 $4(a+b+c)=52$, 즉 $a+b+c=13$이다.\n따라서 상자의 겉넓이는 $2(ab+bc+ca)=(a+b+c)^2-(a^2+b^2+c^2)=13^2-81=169-81=88\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "solid-figure-v1",
      "planPath": "19_복성고_1학기_중간_고1_유사3_plans/q10-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "세 변의 제곱합과 합에서 곱셈 공식 변형으로 겉넓이를 구하는 순수 수식 해설이다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체 활용 유형의 중난도 문항으로, $a^2+b^2+c^2=81$과 $a+b+c=13$에서 $2(ab+bc+ca)=169-81=88$을 계산한다.",
    "primaryMethod": "직육면체의 대각선과 모서리 합 조건을 곱셈 공식 변형에 대입해 겉넓이를 구하는 문항이다.",
    "decisiveStep": "$a^2+b^2+c^2=81$과 $a+b+c=13$에서 $2(ab+bc+ca)=169-81=88$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/19_복성고_1학기_중간_고1_유사3/q10-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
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
      "짝수차항 계수의 합"
    ],
    "content": "등식 $(x^2+3x-2)^4=a_0+a_1x+a_2x^2+\\cdots+a_8x^8$이 $x$에 대한 항등식일 때, $a_2+a_4+a_6+a_8$의 값은? (단, $a_0, a_1, \\cdots, a_8$은 상수) [4점]",
    "choices": [
      "$88$",
      "$104$",
      "$108$",
      "$112$",
      "$120$"
    ],
    "answer": "⑤",
    "solution": "주어진 항등식에 $x=1$을 대입하면 $a_0+a_1+a_2+\\cdots+a_8=(1+3-2)^4=2^4=16$이다.\n$x=-1$을 대입하면 $a_0-a_1+a_2-\\cdots+a_8=(1-3-2)^4=(-4)^4=256$이다.\n두 식을 더하면 $2(a_0+a_2+a_4+a_6+a_8)=272$이므로 $a_0+a_2+a_4+a_6+a_8=136$이다.\n한편 $x=0$을 대입하면 $a_0=(-2)^4=16$이다.\n따라서 $a_2+a_4+a_6+a_8=136-16=120$이다.",
    "questionPlan": {
      "reason": "항등식에 x=1, -1, 0을 대입해 상수항을 제외한 짝수차항 계수의 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입법만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수의 합 유형의 상난도 문항으로, $a_0+a_2+a_4+a_6+a_8=136$에서 $a_0=16$을 빼는 것을 놓치지 않는다.",
    "primaryMethod": "$x=1, -1$로 전체 짝수항 합을 구한 뒤 $x=0$으로 $a_0$을 구해 빼는 문항이다.",
    "decisiveStep": "$a_0+a_2+a_4+a_6+a_8=136$에서 $a_0=16$을 빼는 것을 놓치지 않는다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY_ALL_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-008",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
      "실수 판정"
    ],
    "content": "$0$이 아닌 복소수 $z$가 $\\dfrac{\\overline{z}}{z}+\\dfrac{z}{\\overline{z}}=-2$를 만족시킬 때, &lt;보기&gt;에서 항상 실수인 것만을 있는 대로 고른 것은? (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.1점]<br><br>&lt;보기&gt;<br>ㄱ. $z+\\overline{z}$<br>ㄴ. $z\\overline{z}+z-\\overline{z}$<br>ㄷ. $\\dfrac{1+z}{1+\\overline{z}}+\\dfrac{1+\\overline{z}}{1+z}$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$\\dfrac{\\overline{z}}{z}+\\dfrac{z}{\\overline{z}}=-2$의 양변에 $z\\overline{z}$를 곱하면 $z^2+\\overline{z}^2=-2z\\overline{z}$, 즉 $(z+\\overline{z})^2=0$이므로 $\\overline{z}=-z$이다.\n$z\\ne 0$이므로 $z=bi$ ($b$는 $0$이 아닌 실수)인 순허수이다.\nㄱ. $z+\\overline{z}=0$이므로 실수이다. (참)\nㄴ. $z\\overline{z}+z-\\overline{z}=b^2+2bi$ ($b\\ne 0$)이므로 허수이다. (거짓)\nㄷ. $w=\\dfrac{1+z}{1+\\overline{z}}$라 하면 $1+\\overline{z}=1-z\\ne 0$이고 구하는 식은 $w+\\overline{w}$이므로 항상 실수이다. (참)\n따라서 항상 실수인 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "복소수 조건식에서 순허수 성질을 도출하고 각 식이 실수인지 판정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "켤레복소수 상등 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순허수 조건과 실수 판정 유형의 상난도 문항으로, $(z+\\overline{z})^2=0$에서 $z=bi$ ($b\\ne 0$)임을 구하고 ㄷ은 $w+\\overline{w}$ 꼴로 실수임을 확인한다.",
    "primaryMethod": "$\\frac{\\overline{z}}{z}+\\frac{z}{\\overline{z}}=-2$에서 $z$가 순허수임을 밝혀 실수 여부를 판정하는 문항이다.",
    "decisiveStep": "$(z+\\overline{z})^2=0$에서 $z=bi$ ($b\\ne 0$)임을 구하고 ㄷ은 $w+\\overline{w}$ 꼴로 실수임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PURE_IMAGINARY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-024",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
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
    "category": "다항식 > 곱셈 공식의 변형",
    "tags": [
      "곱셈 공식",
      "대칭식"
    ],
    "content": "세 복소수 $x$, $y$, $z$에 대하여 $x+y+z=4$, $x^2+y^2+z^2=10$, $xyz=-3$일 때, $(x+y)(y+z)(z+x)$의 값은? [4.2점]",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$xy+yz+zx=\\dfrac{(x+y+z)^2-(x^2+y^2+z^2)}{2}=\\dfrac{16-10}{2}=3$이다.\n$x+y=4-z$, $y+z=4-x$, $z+x=4-y$이므로\n$(x+y)(y+z)(z+x)=(4-x)(4-y)(4-z)=64-16(x+y+z)+4(xy+yz+zx)-xyz$\n$=64-16(4)+4(3)-(-3)=64-64+12+3=15$이다.",
    "questionPlan": {
      "reason": "세 문자의 합, 제곱합, 곱을 이용해 순환곱의 값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈 공식 변형과 전개만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 문자의 대칭식 유형의 상난도 문항으로, $xy+yz+zx=3$을 구한 뒤 $(4-x)(4-y)(4-z)$를 전개해 대입한다.",
    "primaryMethod": "$xy+yz+zx$를 먼저 구하고 $x+y=4-z$로 바꾸어 전개하는 문항이다.",
    "decisiveStep": "$xy+yz+zx=3$을 구한 뒤 $(4-x)(4-y)(4-z)$를 전개해 대입한다.",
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
    "points": 4.3,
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
      "정의된 연산",
      "합답형"
    ],
    "content": "$0$이 아닌 두 복소수 $a$, $b$에 대하여 $N(a, b)=\\dfrac{a}{b}+\\dfrac{b}{a}$라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [4.3점]<br><br>&lt;보기&gt;<br>ㄱ. $N(1+i, 1-i)=0$<br>ㄴ. $N(a, b)=-2$이면 $a=b$이다.<br>ㄷ. $N(a, b)=1$이면 $a^3=b^3$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $N(1+i, 1-i)=\\dfrac{1+i}{1-i}+\\dfrac{1-i}{1+i}=i+(-i)=0$이다. (참)\nㄴ. $\\dfrac{a}{b}+\\dfrac{b}{a}=-2$에서 $a^2+2ab+b^2=(a+b)^2=0$이므로 $a=-b$이다. (거짓)\nㄷ. $\\dfrac{a}{b}+\\dfrac{b}{a}=1$에서 $a^2-ab+b^2=0$이므로 양변에 $a+b$를 곱하면 $a^3+b^3=0$, 즉 $a^3=-b^3$이다. (거짓)\n따라서 옳은 것은 ㄱ이다.",
    "questionPlan": {
      "reason": "새로 정의된 복소수 연산 N(a, b)의 성질을 <보기> 명제로 판정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분수 계산과 인수분해 공식만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "새로운 연산의 성질 유형의 상난도 문항으로, ㄴ에서 $a=-b$, ㄷ에서 $a^3=-b^3$이 됨을 확인해 부호 함정을 가려낸다.",
    "primaryMethod": "통분한 이차식 $(a+b)^2=0$과 $a^2-ab+b^2=0$의 부호를 정확히 판별하는 문항이다.",
    "decisiveStep": "ㄴ에서 $a=-b$, ㄷ에서 $a^3=-b^3$이 됨을 확인해 부호 함정을 가려낸다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-026",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "다항식 > 인수분해",
    "tags": [
      "인수분해",
      "삼각형의 넓이",
      "외접원"
    ],
    "content": "넓이가 $36\\pi$인 원 $O$에 내접하는 삼각형 $ABC$의 세 변의 길이를 $\\overline{BC}=a$, $\\overline{CA}=b$, $\\overline{AB}=c$라 할 때, 다음 조건을 만족시킨다.<br><br>(가) $a^2b+a^2c+ac^2-bc^2=ab^2+b^2c$<br>(나) $c^2=2a^2$<br><br>삼각형 $ABC$의 넓이는? [4.4점]",
    "choices": [
      "$18$",
      "$24$",
      "$36$",
      "$48$",
      "$72$"
    ],
    "answer": "③",
    "solution": "조건 (가)를 이항하여 $c$에 대하여 내림차순으로 정리하면\n$(a-b)c^2+(a^2-b^2)c+ab(a-b)=0$\n$(a-b)(c^2+(a+b)c+ab)=(a-b)(a+c)(b+c)=0$이다.\n$a, b, c$는 양수이므로 $a+c>0$, $b+c>0$이고 따라서 $a=b$이다.\n조건 (나)에서 $c^2=2a^2=a^2+b^2$이므로 삼각형 $ABC$는 $\\angle C=90^\\circ$이고 $a=b$인 직각이등변삼각형이다.\n외접원 $O$의 넓이가 $36\\pi$이므로 반지름의 길이는 $6$이고, 직각삼각형의 빗변 $AB$는 원 $O$의 지름이므로 $c=12$이다.\n따라서 $2a^2=12^2=144$에서 $a^2=72$이므로 삼각형 $ABC$의 넓이는 $\\dfrac{1}{2}ab=\\dfrac{1}{2}a^2=36$이다.",
    "questionPlan": {
      "reason": "삼각형의 세 변에 관한 대칭 인수분해와 외접원 지름 성질을 결합한 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해와 직각삼각형 외접원 성질만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 모양 판별 유형의 상난도 문항으로, $(a-b)(a+c)(b+c)=0$에서 $a=b$를 얻고 $\\angle C=90^\\circ$인 직각삼각형의 빗변이 지름 $12$임을 이용한다.",
    "primaryMethod": "복잡한 삼변수 식을 한 문자 $c$로 내림차순 인수분해해 $a=b$임을 밝히고 외접원의 지름으로 넓이를 구하는 문항이다.",
    "decisiveStep": "$(a-b)(a+c)(b+c)=0$에서 $a=b$를 얻고 $\\angle C=90^\\circ$인 직각삼각형의 빗변이 지름 $12$임을 이용한다.",
    "crossConceptKeys": [
      "CC_FACTOR_GEOMETRY"
    ],
    "conditionKeys": [
      "COND_POSITIVE_SIDE_LENGTHS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-020",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "category": "방정식과 부등식 > 이차방정식과 이차함수",
    "tags": [
      "이차함수",
      "판별식",
      "중근"
    ],
    "content": "최고차항의 계수가 $-1$이고 꼭짓점의 좌표가 $(1, 4)$인 이차함수 $y=f(x)$의 그래프가 그림과 같을 때, $x$에 대한 이차방정식 $x^2-\\{f(t)-2\\}x+1=0$이 중근을 갖게 하는 서로 다른 실수 $t$의 개수는? [4.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2-\\{f(t)-2\\}x+1=0$이 중근을 가지므로 판별식 $D=0$이어야 한다.\n$D=\\{f(t)-2\\}^2-4=f(t)\\{f(t)-4\\}=0$이므로 $f(t)=0$ 또는 $f(t)=4$이다.\n$f(t)=-(t-1)^2+4$의 그래프는 위로 볼록하고 꼭짓점이 $(1, 4)$이므로:\n- $f(t)=4$를 만족시키는 실수 $t$는 $t=1$의 $1$개이다.\n- $f(t)=0$을 만족시키는 실수 $t$는 $-(t-1)^2+4=0$에서 $t=-1, 3$의 $2$개이다.\n따라서 서로 다른 실수 $t$의 개수는 $1+2=3$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "polynomial-spike-v1",
      "planPath": "19_복성고_1학기_중간_고1_유사3_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "중근 판별식에서 나온 f(t) 값에 대응하는 실수 t의 개수를 그래프 개형으로 세는 순수 수식 해설이다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식과 교점의 개수 유형의 상난도 문항으로, $D=f(t)\\{f(t)-4\\}=0$에서 $f(t)=4$ ($1$개)와 $f(t)=0$ ($2$개)의 교점 개수를 합산한다.",
    "primaryMethod": "판별식 $D=0$을 풀어 얻은 $f(t)=0, 4$에 대해 꼭짓점 $(1, 4)$인 포물선과의 교점 개수를 세는 문항이다.",
    "decisiveStep": "$D=f(t)\\{f(t)-4\\}=0$에서 $f(t)=4$ ($1$개)와 $f(t)=0$ ($2$개)의 교점 개수를 합산한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_GRAPH_COUNT"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "image": "assets/images/19_복성고_1학기_중간_고1_유사3/q16-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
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
      "대칭성",
      "접선"
    ],
    "content": "이차함수 $y=f(x)$가 다음 조건을 모두 만족시킬 때, 함수 $y=f(x)$의 그래프와 $x$축의 두 교점의 좌표를 $(a, 0)$, $(b, 0)$이라 하자. $ab$의 값은? [4.6점]<br><br>(가) 모든 실수 $x$에 대하여 $f(2-x)=f(2+x)$이다.<br>(나) $1\\le x\\le 5$에서 함수 $f(x)$의 최댓값은 $14$, 최솟값은 $-4$이다.<br>(다) 이차함수 $y=f(x)$의 그래프와 직선 $y=4x-14$는 접한다.",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에 의하여 $f(x)=p(x-2)^2+q$ ($p\\ne 0$)로 놓을 수 있다.\n(i) $p>0$일 때: 구간 $1\\le x\\le 5$에서 최솟값은 $f(2)=q=-4$, 최댓값은 $f(5)=9p-4=14$이므로 $p=2$, 즉 $f(x)=2(x-2)^2-4=2x^2-8x+4$이다.\n조건 (다)에서 $2x^2-8x+4=4x-14$, 즉 $2x^2-12x+18=2(x-3)^2=0$이므로 접한다. (성립)\n(ii) $p<0$일 때: 최댓값은 $f(2)=q=14$, 최솟값은 $f(5)=9p+14=-4$이므로 $p=-2$, 즉 $f(x)=-2(x-2)^2+14=-2x^2+8x+6$이다.\n$-2x^2+8x+6=4x-14$, 즉 $2x^2-4x-20=0$은 $D/4=4+40>0$이므로 접하지 않는다. (모순)\n따라서 $f(x)=2x^2-8x+4$이고 $2x^2-8x+4=0$의 두 근 $a, b$에 대하여 $ab=\\dfrac{4}{2}=2$이다.",
    "questionPlan": {
      "reason": "대칭성, 구간 최대·최소, 접선 조건을 결합해 이차함수를 결정하고 x절편의 곱을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "경우 나누기와 근과 계수의 관계만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭성·최대최소·접선 유형의 상난도 문항으로, $f(x)=2x^2-8x+4$만 직선 $y=4x-14$에 접함을 확인하고 근과 계수의 관계로 $ab=2$를 구한다.",
    "primaryMethod": "$p>0$과 $p<0$ 두 경우로 식을 구한 뒤 접선 조건으로 $f(x)$를 특정하고 $x$절편의 곱을 구하는 문항이다.",
    "decisiveStep": "$f(x)=2x^2-8x+4$만 직선 $y=4x-14$에 접함을 확인하고 근과 계수의 관계로 $ab=2$를 구한다.",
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.7,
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
      "다항식 결정",
      "이차방정식"
    ],
    "content": "다항식 $P(x)$가 모든 실수 $x$에 대하여 $P(x+1)-P(x)=4x+1$을 만족시키고 $x+1$로 나누어떨어질 때, 방정식 $P(2x)=0$을 만족시키는 모든 근의 합은? [4.7점]",
    "choices": [
      "$-\\dfrac{3}{4}$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$",
      "$0$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "⑤",
    "solution": "$P(x+1)-P(x)=4x+1$이 일차식이므로 $P(x)=ax^2+bx+c$ ($a\\ne 0$)인 이차다항식이다.\n$P(x+1)-P(x)=a(2x+1)+b=2ax+(a+b)=4x+1$이므로 $2a=4$, $a+b=1$에서 $a=2$, $b=-1$이다.\n$P(x)$가 $x+1$로 나누어떨어지므로 $P(-1)=2(-1)^2-(-1)+c=3+c=0$에서 $c=-3$이다.\n따라서 $P(x)=2x^2-x-3$이고, $P(2x)=8x^2-2x-3=0$의 판별식 $D=4+96>0$이므로 두 실근의 합은 $\\dfrac{2}{8}=\\dfrac{1}{4}$이다.",
    "questionPlan": {
      "reason": "차분 방정식 P(x+1)-P(x)로 다항식의 차수와 계수를 정하고 P(2x)=0의 근의 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 계수 비교와 근과 계수의 관계만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 차수 결정과 방정식 유형의 상난도 문항으로, $2ax+(a+b)=4x+1$에서 $a=2, b=-1$을 구하고 $P(-1)=0$으로 $c=-3$을 결정한다.",
    "primaryMethod": "$P(x+1)-P(x)$의 차수로 $P(x)$가 이차식임을 파악하고 계수 비교 후 $P(2x)=0$의 근의 합을 구하는 문항이다.",
    "decisiveStep": "$2ax+(a+b)=4x+1$에서 $a=2, b=-1$을 구하고 $P(-1)=0$으로 $c=-3$을 결정한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_VIETA"
    ],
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
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "다항식 > 인수정리",
    "tags": [
      "인수정리",
      "자연수 조건"
    ],
    "content": "자연수 $n$에 대하여 다항식 $f(x)=x^{3n}+(2n-1)x^{2n}+(4n-8)x^n-n^2$이 $x^2-1$로 나누어떨어지도록 하는 모든 자연수 $n$의 값의 합은? [4.8점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$f(x)$가 $x^2-1=(x-1)(x+1)$로 나누어떨어지려면 $f(1)=0$이고 $f(-1)=0$이어야 한다.\n$f(1)=1+(2n-1)+(4n-8)-n^2=-n^2+6n-8=-(n-2)(n-4)=0$이므로 $n=2$ 또는 $n=4$이다.\n$n=2$와 $n=4$는 모두 짝수이므로 $(-1)^{3n}=(-1)^{2n}=(-1)^n=1$이 되어 $f(-1)=f(1)=0$을 만족시킨다.\n따라서 모든 자연수 $n$의 값의 합은 $2+4=6$이다.",
    "questionPlan": {
      "reason": "x^2-1로 나누어떨어질 조건 f(1)=0, f(-1)=0으로 자연수 n을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리와 홀짝 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^2-1 인수정리와 자연수 유형의 상난도 문항으로, $-n^2+6n-8=0$에서 $n=2, 4$를 구하고 짝수 지수이므로 $f(-1)=0$이 자동 성립함을 확인한다.",
    "primaryMethod": "$f(1)=0$에서 나온 자연수 후보에 대해 $n$의 홀짝성에 따라 $f(-1)=0$ 성립 여부를 확인하는 문항이다.",
    "decisiveStep": "$-n^2+6n-8=0$에서 $n=2, 4$를 구하고 짝수 지수이므로 $f(-1)=0$이 자동 성립함을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.9,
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
    "category": "방정식과 부등식 > 복소수의 상등",
    "tags": [
      "복소수의 상등",
      "대칭식",
      "실근 조건"
    ],
    "content": "두 실수 $x$, $y$가 등식 $x(x+i)+y(y-i)-xyi=18-5i$를 만족시킬 때, $x-y$의 최솟값은? (단, $i=\\sqrt{-1}$) [4.9점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "주어진 등식의 좌변을 정리하면 $(x^2+y^2)+(x-y-xy)i=18-5i$이다.\n$x, y$가 실수이므로 복소수가 서로 같을 조건에 의하여 $x^2+y^2=18$, $x-y-xy=-5$이다.\n$t=x-y$라 하면 $xy=t+5$이고, $x^2+y^2=(x-y)^2+2xy$이므로\n$18=t^2+2(t+5)=t^2+2t+10$, 즉 $t^2+2t-8=(t+4)(t-2)=0$에서 $t=-4$ 또는 $t=2$이다.\n$t=-4$일 때 $xy=1$이므로 $(x+y)^2=t^2+4xy=16+4=20>0$이 되어 실수 $x, y$가 존재한다.\n$t=2$일 때 $xy=7$이므로 $(x+y)^2=4+28=32>0$이 되어 실수 $x, y$가 존재한다.\n따라서 $x-y$의 최솟값은 $-4$이다.",
    "questionPlan": {
      "reason": "복소수 상등 조건에서 얻은 두 실수 관계식을 치환해 x-y의 최솟값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 상등과 실수 존재성 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 상등과 최솟값 유형의 상난도 문항으로, $t^2+2t-8=0$에서 $t=-4, 2$를 얻고 각각 $(x+y)^2>0$으로 실수 $x, y$ 존재를 검증한다.",
    "primaryMethod": "복소수 상등으로 $x^2+y^2$과 $x-y-xy$의 값을 얻고 $t=x-y$ 치환 후 실수 해 존재 여부를 확인하는 문항이다.",
    "decisiveStep": "$t^2+2t-8=0$에서 $t=-4, 2$를 얻고 각각 $(x+y)^2>0$으로 실수 $x, y$ 존재를 검증한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_SYMMETRIC"
    ],
    "conditionKeys": [
      "COND_REAL_VARIABLES"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-022",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "방정식과 부등식 > 복소수와 이차방정식",
    "tags": [
      "이차방정식",
      "복소수 계수",
      "복소수의 상등"
    ],
    "content": "[서술형 1] $x$에 대한 이차방정식 $x^2+(a^2+3i)x-b^2+4b=0$의 한 근이 $1-i$일 때, 실수 $a$, $b$에 대하여 $a^2-b^2$의 최댓값을 구하시오. (단, $i=\\sqrt{-1}$) [6점]",
    "choices": [],
    "answer": "$-11+8\\sqrt{2}$",
    "solution": "$x=1-i$를 주어진 방정식에 대입하면\n$(1-i)^2+(a^2+3i)(1-i)-b^2+4b=0$\n$-2i+(a^2+3)+(3-a^2)i-b^2+4b=0$\n$(a^2-b^2+4b+3)+(1-a^2)i=0$이다.\n$a, b$가 실수이므로 복소수가 서로 같을 조건에 의하여 $1-a^2=0$, $a^2-b^2+4b+3=0$이다.\n$a^2=1$을 대입하면 $1-b^2+4b+3=0$, 즉 $b^2-4b-4=0$이므로 $b=2\\pm 2\\sqrt{2}$이다.\n$a^2-b^2=1-b^2$이 최대가 되려면 $b^2$이 최소이어야 하므로 $b=2-2\\sqrt{2}$일 때 $b^2=(2-2\\sqrt{2})^2=12-8\\sqrt{2}$이다.\n따라서 $a^2-b^2$의 최댓값은 $1-(12-8\\sqrt{2})=-11+8\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "허수 계수를 포함한 이차방정식에 복소수 근을 대입해 복소수 상등으로 풀고 최댓값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 상등과 이차방정식 근의 대소비교만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 상등과 최댓값 유형의 상난도 문항으로, $(a^2-b^2+4b+3)+(1-a^2)i=0$에서 $a^2=1$과 $b=2\\pm 2\\sqrt{2}$를 구해 $b^2$이 작은 값을 택한다.",
    "primaryMethod": "계수에 허수가 있으므로 켤레근을 쓰지 않고 근을 직접 대입해 실수부·허수부를 $0$으로 두는 서술형 문항이다.",
    "decisiveStep": "$(a^2-b^2+4b+3)+(1-a^2)i=0$에서 $a^2=1$과 $b=2\\pm 2\\sqrt{2}$를 구해 $b^2$이 작은 값을 택한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_EQUALITY_QUAD"
    ],
    "conditionKeys": [
      "COND_REAL_PARAMETERS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-032",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "다항식 > 나머지정리",
    "tags": [
      "나머지정리",
      "삼차식으로 나눈 나머지"
    ],
    "content": "[서술형 2] 다항식 $P(x)$를 $(x-2)^2$으로 나누었을 때의 나머지는 $3x-1$이고, $x+1$로 나누었을 때의 나머지는 $14$이다. $P(x)$를 $(x-2)^2(x+1)$로 나누었을 때의 나머지를 구하시오. [7점]",
    "choices": [],
    "answer": "$2x^2-5x+7$",
    "solution": "다항식 $P(x)$를 $(x-2)^2(x+1)$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)$라 하면 $R(x)$는 이차 이하의 다항식이다.\n$P(x)=(x-2)^2(x+1)Q(x)+R(x)$를 $(x-2)^2$으로 나눈 나머지가 $3x-1$이므로\n$R(x)=a(x-2)^2+3x-1$ ($a$는 상수)로 놓을 수 있다.\n$P(x)$를 $x+1$로 나눈 나머지가 $14$이므로 $P(-1)=R(-1)=a(-1-2)^2+3(-1)-1=9a-4=14$이다.\n따라서 $9a=18$에서 $a=2$이므로 구하는 나머지는 $R(x)=2(x-2)^2+3x-1=2x^2-5x+7$이다.",
    "questionPlan": {
      "reason": "삼차식으로 나눈 나머지를 이차완전제곱식 기준으로 설정해 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지 구조화와 x=-1 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식으로 나눈 나머지 유형의 상난도 문항으로, $R(-1)=9a-4=14$에서 $a=2$를 구해 전개한다.",
    "primaryMethod": "$(x-2)^2$으로 나눈 나머지를 이용해 $R(x)=a(x-2)^2+3x-1$로 놓는 서술형 문항이다.",
    "decisiveStep": "$R(-1)=9a-4=14$에서 $a=2$를 구해 전개한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-010",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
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
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "방정식과 부등식 > 이차방정식의 판별식",
    "tags": [
      "인수분해",
      "배수 조건",
      "판별식"
    ],
    "content": "[서술형 3] 다음 조건을 만족시키는 $20$ 이하의 자연수 $m$의 값을 구하시오. [7점]<br><br>(가) 임의의 자연수 $n$에 대하여 다항식 $m^2+mn+7m+3n+12$의 값은 $10$의 배수이다.<br>(나) 이차방정식 $x^2-mx+30=0$은 서로 다른 두 실근을 갖는다.",
    "choices": [],
    "answer": "$17$",
    "solution": "조건 (가)의 다항식을 $n$에 대하여 정리해 인수분해하면\n$m^2+mn+7m+3n+12=(m+3)n+(m+3)(m+4)=(m+3)(m+n+4)$이다.\n$n=2$일 때의 값에서 $n=1$일 때의 값을 빼면 $m+3$이므로 $m+3$은 $10$의 배수이다. 반대로 $m+3$이 $10$의 배수이면 모든 자연수 $n$에 대해 주어진 곱은 $10$의 배수이다.\n$m$은 $20$ 이하의 자연수이므로 $m+3=10$ 또는 $m+3=20$, 즉 $m=7$ 또는 $m=17$이다.\n조건 (나)에서 이차방정식 $x^2-mx+30=0$이 서로 다른 두 실근을 가지므로 판별식 $D=m^2-120>0$이어야 한다.\n$m=7$이면 $7^2-120=-71<0$으로 성립하지 않고, $m=17$이면 $17^2-120=169>0$으로 성립한다.\n따라서 구하는 자연수 $m$의 값은 $17$이다.",
    "questionPlan": {
      "reason": "이변수 다항식의 인수분해와 임의의 자연수에 대한 배수 조건, 판별식을 결합한 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해와 판별식 검증만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "배수 조건과 판별식 유형의 상난도 문항으로, $m+3$이 $10$의 배수이므로 $m\\in\\{7, 17\\}$이고, $m^2>120$에서 $m=17$을 결정한다.",
    "primaryMethod": "$n$에 대해 정리해 $(m+3)(m+n+4)$로 인수분해한 뒤 항등적 배수 조건과 판별식 $D>0$을 결합하는 서술형 문항이다.",
    "decisiveStep": "$m+3$이 $10$의 배수이므로 $m\\in\\{7, 17\\}$이고, $m^2>120$에서 $m=17$을 결정한다.",
    "crossConceptKeys": [
      "CC_FACTOR_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-028",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  }
];
