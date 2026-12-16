window.examTitle = "19_순천여고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2019 순천여고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "19_순천여고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/19_순천여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    5,
    5,
    3,
    5,
    2,
    1,
    3,
    4,
    1,
    2,
    4,
    1,
    3,
    2,
    4,
    3,
    4,
    5,
    1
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식 > 다항식의 연산",
    "tags": [
      "다항식",
      "차수",
      "상수항"
    ],
    "content": "다음 중 다항식 $2x^3y-5x^2y^2+4xy^3-3y+7$에 대한 설명으로 옳지 않은 것은? [3.6점]",
    "choices": [
      "$x$에 대한 삼차식이다.",
      "$x$에 대한 상수항은 $7$이다.",
      "$y^2$의 계수는 $-5x^2$이다.",
      "$x$, $y$에 대한 사차식이다.",
      "$x$에 대한 일차항의 계수는 $4y^3$이다."
    ],
    "answer": "②",
    "solution": "① $x$의 가장 높은 차수가 $3$이므로 $x$에 대한 삼차식이다. (참)\n② $x$에 대한 상수항은 $x$를 포함하지 않는 모든 항이므로 $-3y+7$이다. (거짓)\n③ $y^2$을 포함한 항은 $-5x^2y^2$이므로 계수는 $-5x^2$이다. (참)\n④ 각 항의 차수가 각각 $4, 4, 4, 1, 0$이므로 $x, y$에 대한 사차식이다. (참)\n⑤ $x$에 대한 일차항은 $4xy^3=(4y^3)x$이므로 계수는 $4y^3$이다. (참)",
    "questionPlan": {
      "reason": "다변수 다항식의 기준 문자별 차수, 계수, 상수항 정의를 판별하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항별 차수와 상수항 정의 확인만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다변수 다항식에서 기준 문자 $x$에 대한 상수항에 $y$항이 포함됨을 판별하는 하난도 문항이다.",
    "primaryMethod": "기준 문자 $x$를 제외한 나머지 문자 $y$를 상수 취급하여 차수·계수·상수항을 하나씩 판별한다.",
    "decisiveStep": "$x$에 대한 상수항이 $7$이 아니라 $-3y+7$임을 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-001",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "다항식 > 나머지정리",
    "tags": [
      "나머지정리",
      "미정계수"
    ],
    "content": "다항식 $P(x)=4x^3-2x^2+ax+3$을 $2x-1$로 나누었을 때의 나머지가 $5$일 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? (단, $a$는 상수) [3.6점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의하여 $P\\left(\\dfrac{1}{2}\\right)=5$이므로\n$4\\left(\\dfrac{1}{2}\\right)^3-2\\left(\\dfrac{1}{2}\\right)^2+a\\left(\\dfrac{1}{2}\\right)+3=\\dfrac{1}{2}-\\dfrac{1}{2}+\\dfrac{a}{2}+3=\\dfrac{a}{2}+3=5$이다.\n따라서 $\\dfrac{a}{2}=2$에서 $a=4$이므로 $P(x)=4x^3-2x^2+4x+3$이다.\n구하는 나머지는 $P(1)=4-2+4+3=9$이다.",
    "questionPlan": {
      "reason": "일차식 $2x-1$에 대한 나머지정리로 미정계수를 구한 뒤 $P(1)$을 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지정리 두 번 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 2인 $2x-1$로 나눈 나머지 조건으로 $a$를 구하고 $P(1)$을 계산하는 하난도 문항이다.",
    "primaryMethod": "$P\\left(\\dfrac{1}{2}\\right)=5$를 대입해 $a=4$를 구한 뒤 $P(1)$을 계산한다.",
    "decisiveStep": "$2x-1=0$의 해 $x=\\dfrac{1}{2}$을 정확히 대입해 $a=4$를 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-009",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "다항식 > 인수분해",
    "tags": [
      "인수분해",
      "세제곱의 합"
    ],
    "content": "다항식 $27x^3+64$를 인수분해하면 $(3x+4)(ax^2+bx+c)$이다. 세 상수 $a$, $b$, $c$에 대하여 $a-b+c$의 값은? [3.6점]",
    "choices": [
      "$13$",
      "$19$",
      "$25$",
      "$31$",
      "$37$"
    ],
    "answer": "⑤",
    "solution": "$27x^3+64=(3x)^3+4^3=(3x+4)(9x^2-12x+16)$이다.\n따라서 $a=9$, $b=-12$, $c=16$이므로\n$a-b+c=9-(-12)+16=37$이다.",
    "questionPlan": {
      "reason": "세제곱의 합 인수분해 공식을 적용해 계수의 교대합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 공식과 계수 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 합 공식을 적용해 음수 계수 $b=-12$의 부호에 주의하여 $a-b+c$를 구하는 하난도 문항이다.",
    "primaryMethod": "$(3x)^3+4^3=(3x+4)(9x^2-12x+16)$에서 $a=9, b=-12, c=16$을 읽어 $a-b+c$를 계산한다.",
    "decisiveStep": "일차항 계수 $b=-12$의 음수 부호를 $a-b+c$에서 $+12$로 정확히 반영한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-014",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "방정식과 부등식 > 복소수",
    "tags": [
      "복소수",
      "실수부분",
      "허수부분"
    ],
    "content": "복소수 $z_1=(1+2i)^2$의 실수부분을 $a$, $z_2=\\dfrac{3-i}{1+i}$의 허수부분을 $b$라 할 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-1$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$z_1=(1+2i)^2=1+4i+4i^2=-3+4i$이므로 실수부분은 $a=-3$이다.\n$z_2=\\dfrac{(3-i)(1-i)}{(1+i)(1-i)}=\\dfrac{3-4i+i^2}{2}=\\dfrac{2-4i}{2}=1-2i$이므로 허수부분은 $b=-2$이다.\n따라서 $a+b=-3+(-2)=-5$이다.",
    "questionPlan": {
      "reason": "복소수의 제곱과 나눗셈을 정리해 실수부분과 허수부분을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 전개와 분모 실수화만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 거듭제곱과 분수식을 각각 표준형 $p+qi$로 정리해 $a+b$를 구하는 하난도 문항이다.",
    "primaryMethod": "$z_1=-3+4i$에서 $a=-3$, $z_2=1-2i$에서 $b=-2$를 읽어 더한다.",
    "decisiveStep": "허수부분 $b$에 $i$를 제외한 계수 $-2$만 취해 $a+b=-5$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "경우의 수 > 순열",
    "tags": [
      "순열",
      "이웃하는 경우"
    ],
    "content": "POWER에 있는 $5$개의 서로 다른 문자를 일렬로 나열할 때, 모음 O와 E가 서로 이웃하도록 나열하는 경우의 수는? [3.6점]",
    "choices": [
      "$12$",
      "$24$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "⑤",
    "solution": "모음 O와 E를 하나로 묶어 생각하면 전체 $4$개를 일렬로 나열하는 경우의 수는 $4!=24$이다.\n묶음 안에서 O와 E가 자리를 바꾸는 경우의 수는 $2!=2$이다.\n따라서 구하는 경우의 수는 $4!\\times 2!=24\\times 2=48$이다.",
    "questionPlan": {
      "reason": "이웃 조건이 붙은 순열의 경우의 수를 곱의 법칙으로 구하는 순수 경우의 수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "묶음 순열 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 고정 조건에서 모음 이웃 조건으로 구조를 전환한 하중난도 순열 문항이다.",
    "primaryMethod": "모음 `O`, `E`를 하나로 묶은 $4$개의 순열 $4!$에 묶음 내부 배열 $2!$을 곱한다.",
    "decisiveStep": "묶음 내부의 배열 $2!$을 빠뜨리지 않고 $24\\times 2=48$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식 > 다항식의 연산",
    "tags": [
      "다항식",
      "연립식"
    ],
    "content": "두 다항식 $A$, $B$에 대하여 $A+B=4x^2-3x+5$, $A-B=2x^2+5x-1$일 때, 다항식 $2A-B$는? [3.8점]",
    "choices": [
      "$5x^2-6x+1$",
      "$5x^2+6x+1$",
      "$4x^2+6x-1$",
      "$5x^2+2x+1$",
      "$7x^2+6x+1$"
    ],
    "answer": "②",
    "solution": "두 식을 변끼리 더하면 $2A=6x^2+2x+4$이므로 $A=3x^2+x+2$이다.\n$A+B=4x^2-3x+5$에서 $B=(4x^2-3x+5)-(3x^2+x+2)=x^2-4x+3$이다.\n따라서 $2A-B=(6x^2+2x+4)-(x^2-4x+3)=5x^2+6x+1$이다.",
    "questionPlan": {
      "reason": "두 다항식의 합과 차로부터 각각의 다항식을 구한 뒤 일차결합을 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "다항식의 가감법과 동류항 정리만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A, B$를 직접 주지 않고 $A+B, A-B$의 합·차 연립으로 $2A-B$를 구하도록 전환한 하중난도 문항이다.",
    "primaryMethod": "두 식의 합과 차로 $A=3x^2+x+2$, $B=x^2-4x+3$을 먼저 구한 뒤 $2A-B$를 정리한다.",
    "decisiveStep": "$2A-B$에서 $-B$의 각 항 부호를 정확히 반전시켜 동류항을 합산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-002",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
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
      "허수단위",
      "주기성",
      "거듭제곱 합"
    ],
    "content": "$i+2i^2+3i^3+4i^4+\\cdots+16i^{16}$을 간단히 하면? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$8-8i$",
      "$8+8i$",
      "$-8-8i$",
      "$4-4i$",
      "$0$"
    ],
    "answer": "①",
    "solution": "$i^1=i$, $i^2=-1$, $i^3=-i$, $i^4=1$이 $4$개 단위로 반복된다.\n연속한 $4$개의 항의 합은\n$(4k+1)i+(4k+2)(-1)+(4k+3)(-i)+(4k+4)(1)=2-2i$ ($k=0, 1, 2, 3$)로 항상 같다.\n전체 $16$개의 항은 $4$개의 묶음으로 나뉘므로\n구하는 합은 $4(2-2i)=8-8i$이다.",
    "questionPlan": {
      "reason": "허수단위 $i$의 $4$주기성을 이용해 계수가 등차수열인 복소수 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4항씩 묶은 주기 합 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $i^n$ 합에서 계수 $1, 2, \\dots, 16$이 곱해진 $4$개 묶음의 상수 합 $2-2i$를 발견하는 하중난도 문항이다.",
    "primaryMethod": "연속한 $4$개 항 $(4k+1)i+(4k+2)i^2+(4k+3)i^3+(4k+4)i^4$의 합이 $k$에 관계없이 $2-2i$임을 이용한다.",
    "decisiveStep": "$k$가 들어 있는 항이 $4ki-4ki-4k+4k=0$으로 소거되어 $4$묶음 모두 $2-2i$가 됨을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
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
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "방정식과 부등식 > 이차방정식",
    "tags": [
      "근과 계수의 관계",
      "대칭식"
    ],
    "content": "이차방정식 $x^2-6x+4=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\alpha}{\\beta+1}+\\dfrac{\\beta}{\\alpha+1}$의 값은? [3.8점]",
    "choices": [
      "$\\dfrac{28}{11}$",
      "$\\dfrac{31}{11}$",
      "$\\dfrac{34}{11}$",
      "$\\dfrac{38}{11}$",
      "$\\dfrac{42}{11}$"
    ],
    "answer": "③",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=6$, $\\alpha\\beta=4$이다.\n주어진 식을 통분하면\n$\\dfrac{\\alpha}{\\beta+1}+\\dfrac{\\beta}{\\alpha+1}=\\dfrac{\\alpha(\\alpha+1)+\\beta(\\beta+1)}{(\\alpha+1)(\\beta+1)}=\\dfrac{\\alpha^2+\\beta^2+(\\alpha+\\beta)}{\\alpha\\beta+(\\alpha+\\beta)+1}$이다.\n여기서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=36-8=28$이므로\n구하는 값은 $\\dfrac{28+6}{4+6+1}=\\dfrac{34}{11}$이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계를 이용해 분모에 상수가 더해진 유리 대칭식의 값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분과 곱셈공식 변형만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모에 $+1$이 추가된 대칭식을 통분해 $\\alpha+\\beta$와 $\\alpha\\beta$로 나타내는 하중난도 문항이다.",
    "primaryMethod": "식을 통분해 분자 $\\alpha^2+\\beta^2+\\alpha+\\beta$와 분모 $\\alpha\\beta+\\alpha+\\beta+1$에 합과 곱을 대입한다.",
    "decisiveStep": "$(\\alpha+1)(\\beta+1)=\\alpha\\beta+\\alpha+\\beta+1=11$과 $\\alpha^2+\\beta^2=28$을 정확히 대입한다.",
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
    "points": 4.0,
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
      "곱셈공식",
      "합차공식"
    ],
    "content": "$(x+1)(x-1)(x^2+1)(x^4+1)-(x^4-3)^2$을 간단히 하면? [4점]",
    "choices": [
      "$6x^4+8$",
      "$-6x^4-10$",
      "$3x^4-10$",
      "$6x^4-10$",
      "$6x^4-8$"
    ],
    "answer": "④",
    "solution": "합차공식을 차례로 적용하면\n$(x+1)(x-1)(x^2+1)(x^4+1)=(x^2-1)(x^2+1)(x^4+1)=(x^4-1)(x^4+1)=x^8-1$이다.\n따라서\n$(x^8-1)-(x^4-3)^2=(x^8-1)-(x^8-6x^4+9)=6x^4-10$이다.",
    "questionPlan": {
      "reason": "연쇄 합차공식과 완전제곱식 전개를 결합해 다항식을 간단히 하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈공식 전개와 소거만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연쇄 합차공식 $(x^4-1)(x^4+1)=x^8-1$과 $(x^4-3)^2$의 차를 계산해 최고차항이 소거되는 하중난도 문항이다.",
    "primaryMethod": "앞부분에 합차공식을 연속 적용해 $x^8-1$을 얻은 뒤 $(x^4-3)^2$을 빼서 $x^8$항을 소거한다.",
    "decisiveStep": "$-(x^8-6x^4+9)$의 부호를 반전해 $+6x^4-10$을 정확히 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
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
      "정점",
      "일차방정식"
    ],
    "content": "직선 $(k+2)x+(2k-1)y-7k+1=0$이 실수 $k$의 값에 관계없이 항상 점 $P(a, b)$를 지날 때, $2a-b$의 값은? (단, $a$, $b$는 실수) [4점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "주어진 식을 $k$에 대하여 정리하면\n$(x+2y-7)k+(2x-y+1)=0$이다.\n이 등식이 실수 $k$의 값에 관계없이 항상 성립하므로\n$x+2y-7=0$, $2x-y+1=0$이다.\n두 번째 식에서 $y=2x+1$을 첫 번째 식에 대입하면 $x+2(2x+1)-7=0$, 즉 $5x=5$이므로 $x=1$, $y=3$이다.\n따라서 정점 $P$의 좌표는 $(1, 3)$이므로 $a=1$, $b=3$이고 $2a-b=2(1)-3=-1$이다.",
    "questionPlan": {
      "reason": "매개변수 $k$에 대한 항등식 조건으로 직선이 항상 지나는 정점을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 정리와 연립일차방정식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k$에 대한 내림차순 정리로 두 일차식의 연립방정식을 풀어 정점 $(1,3)$을 찾고 $2a-b$를 구하는 하중난도 문항이다.",
    "primaryMethod": "식을 $(x+2y-7)k+(2x-y+1)=0$으로 정리한 뒤 두 식을 $0$으로 놓아 연립해 $(1, 3)$을 구한다.",
    "decisiveStep": "$k$가 있는 항과 없는 항을 정확히 분리해 $x+2y=7$과 $2x-y=-1$을 연립한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL"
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
    "points": 4.0,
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
    "category": "방정식과 부등식 > 음수의 제곱근",
    "tags": [
      "음수의 제곱근",
      "복소수 연산",
      "참거짓 판별"
    ],
    "content": "다음 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [4점]<br>&lt;보기&gt;<br>ㄱ. $\\sqrt{-3}\\sqrt{-12}=-6$<br>ㄴ. $\\dfrac{\\sqrt{-18}}{\\sqrt{2}}=3i$<br>ㄷ. $\\dfrac{\\sqrt{20}}{\\sqrt{-5}}=2i$<br>ㄹ. $\\sqrt{-4}+\\sqrt{-9}=5i$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. $\\sqrt{-3}\\sqrt{-12}=(\\sqrt{3}i)(2\\sqrt{3}i)=6i^2=-6$ (참)\nㄴ. $\\dfrac{\\sqrt{-18}}{\\sqrt{2}}=\\dfrac{3\\sqrt{2}i}{\\sqrt{2}}=3i$ (참)\nㄷ. $\\dfrac{\\sqrt{20}}{\\sqrt{-5}}=\\dfrac{2\\sqrt{5}}{\\sqrt{5}i}=\\dfrac{2}{i}=-2i$ (거짓)\nㄹ. $\\sqrt{-4}+\\sqrt{-9}=2i+3i=5i$ (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "reason": "음수의 제곱근을 허수단위 $i$로 변환하여 곱셈, 나눗셈, 덧셈의 참거짓을 판별하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기 식을 $i$로 변환해 계산하는 것만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모에만 음수가 있는 ㄷ($2/i=-2i$)과 분자·음수 제곱근 연산의 부호를 정확히 구분하는 중난도 문항이다.",
    "primaryMethod": "모든 $\\sqrt{-a}$ ($a>0$)를 $\\sqrt{a}i$로 바꾼 뒤 $i^2=-1$, $\\dfrac{1}{i}=-i$를 적용해 참·거짓을 판별한다.",
    "decisiveStep": "ㄷ에서 분모의 $i$를 실수화할 때 $\\dfrac{2}{i}=-2i$가 되어 부호가 음수임을 정확히 판별한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-023",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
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
      "자연수"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2(k-1)x+k^2-5=0$이 서로 다른 두 실근을 갖도록 하는 자연수 $k$의 개수는? [4점]",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "④",
    "solution": "주어진 이차방정식이 서로 다른 두 실근을 가지려면 판별식 $D>0$이어야 한다.\n$\\dfrac{D}{4}=\\{-(k-1)\\}^2-(k^2-5)=(k^2-2k+1)-(k^2-5)=-2k+6>0$\n따라서 $2k<6$이므로 $k<3$이다.\n이를 만족시키는 자연수 $k$는 $1$, $2$의 $2$개이다.",
    "questionPlan": {
      "reason": "이차방정식이 서로 다른 두 실근을 가질 조건을 판별식으로 풀어 자연수 개수를 세는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 판별식에서 $k^2$이 소거되는 일차부등식을 풀어 자연수 개수를 세는 하중난도 문항이다.",
    "primaryMethod": "짝수 판별식 $\\dfrac{D}{4}=(k-1)^2-(k^2-5)>0$을 풀어 $k<3$인 자연수를 센다.",
    "decisiveStep": "서로 다른 두 실근 조건이 $D\\ge 0$이 아니라 $D>0$임을 확인해 $k=3$을 제외한다.",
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "경우의 수 > 합의 법칙과 곱의 법칙",
    "tags": [
      "주사위",
      "판별식",
      "경우의 수"
    ],
    "content": "한 개의 주사위를 두 번 던져서 첫 번째 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라 할 때, 이차방정식 $x^2-(a+b)x+ab+1=0$이 서로 다른 두 실근을 갖도록 하는 경우의 수는? [4점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-(a+b)x+ab+1=0$이 서로 다른 두 실근을 가지려면 판별식 $D>0$이어야 한다.\n$D=(a+b)^2-4(ab+1)=(a-b)^2-4>0$이므로 $(a-b)^2>4$, 즉 $|a-b|>2$이다.\n$a, b$는 $1$부터 $6$까지의 자연수이므로 $|a-b|$는 $3, 4, 5$ 중 하나이다.\n- $|a-b|=3$인 경우: $(1,4), (2,5), (3,6), (4,1), (5,2), (6,3)$의 $6$가지\n- $|a-b|=4$인 경우: $(1,5), (2,6), (5,1), (6,2)$의 $4$가지\n- $|a-b|=5$인 경우: $(1,6), (6,1)$의 $2$가지\n따라서 구하는 경우의 수는 $6+4+2=12$이다.",
    "questionPlan": {
      "reason": "주사위 두 눈으로 만든 이차방정식의 판별식 부등식을 만족시키는 순서쌍의 개수를 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식의 완전제곱식 변형과 순서쌍 열거만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식을 $(a-b)^2-4>0$으로 변형해 $|a-b|\\ge 3$인 주사위 순서쌍을 누락 없이 세는 중난도 문항이다.",
    "primaryMethod": "판별식 $D=(a-b)^2-4>0$에서 $|a-b|=3, 4, 5$인 순서쌍 $(a, b)$를 각각 세어 더한다.",
    "decisiveStep": "$(a+b)^2-4ab=(a-b)^2$으로 변형해 두 눈의 차 $|a-b|$로 분류한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_REAL_ROOT"
    ],
    "conditionKeys": [
      "COND_DICE_1_TO_6"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "category": "다항식 > 다항식의 연산",
    "tags": [
      "곱셈공식",
      "세제곱의 차"
    ],
    "content": "두 실수 $a$, $b$에 대하여 $(2a-b-1)\\{(2a-b)^2+(2a-b)+1\\}=26$일 때, $2a-b$의 값은? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$t=2a-b$라 하면 $t$는 실수이고 주어진 등식은 $(t-1)(t^2+t+1)=26$이다.\n좌변을 전개하면 $t^3-1=26$, 즉 $t^3=27$이다.\n$t^3-27=(t-3)(t^2+3t+9)=0$이고, $t^2+3t+9=\\left(t+\\dfrac{3}{2}\\right)^2+\\dfrac{27}{4}>0$이므로\n실수 $t$의 값은 $t=3$, 즉 $2a-b=3$이다.",
    "questionPlan": {
      "reason": "곱셈공식 $(t-1)(t^2+t+1)=t^3-1$을 이용해 실수 $t$의 값을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환과 삼차방정식의 실근 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈공식으로 $(2a-b)^3$이 아니라 실수 조건을 써서 $2a-b$ 자체의 값을 구하도록 발전시킨 중난도 문항이다.",
    "primaryMethod": "$t=2a-b$로 치환해 $t^3=27$을 얻은 뒤 실수 조건으로 $t=3$만 유일한 해임을 보인다.",
    "decisiveStep": "$t^2+3t+9>0$이므로 실근이 $t=3$뿐임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-003",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.2,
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
      "수의 계산",
      "치환"
    ],
    "content": "$\\dfrac{2025^3+1}{2025\\times 2024+1}-\\dfrac{2023^3-1}{2023\\times 2024+1}$을 계산하면? [4.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$2024$"
    ],
    "answer": "②",
    "solution": "$x=2025$라 하면 $\\dfrac{2025^3+1}{2025\\times 2024+1}=\\dfrac{x^3+1}{x(x-1)+1}=\\dfrac{(x+1)(x^2-x+1)}{x^2-x+1}=x+1=2026$이다.\n$y=2023$이라 하면 $\\dfrac{2023^3-1}{2023\\times 2024+1}=\\dfrac{y^3-1}{y(y+1)+1}=\\dfrac{(y-1)(y^2+y+1)}{y^2+y+1}=y-1=2022$이다.\n따라서 구하는 값은 $2026-2022=4$이다.",
    "questionPlan": {
      "reason": "수의 세제곱 합·차 분수식을 문자 치환과 인수분해로 약분해 계산하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환과 세제곱 인수분해 약분만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱 합과 차 두 분수식의 차를 각각 치환 약분해 간단한 정수 차를 구하는 하중난도 문항이다.",
    "primaryMethod": "첫째 항은 $x=2025$, 둘째 항은 $y=2023$으로 치환해 각각 $x+1$과 $y-1$로 약분한다.",
    "decisiveStep": "두 분수식이 각각 $2026$과 $2022$로 약분되어 차가 $4$가 됨을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-018",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION"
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
    "content": "복소수 $z=(k^2-3k-4)+(k^2-16)i$에 대하여 $z^2$이 음의 실수가 되도록 하는 실수 $k$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$"
    ],
    "answer": "④",
    "solution": "$z^2$이 음의 실수이려면 $z$는 순허수여야 하므로 실수부분은 $0$이고 허수부분은 $0$이 아니어야 한다.\n$k^2-3k-4=(k-4)(k+1)=0$에서 $k=4$ 또는 $k=-1$이다.\n한편 허수부분 $k^2-16\\ne 0$이어야 하므로 $k\\ne 4$이고 $k\\ne -4$이다.\n따라서 구하는 실수 $k$의 값은 $-1$이다.",
    "questionPlan": {
      "reason": "$z^2$이 음의 실수일 조건을 순허수 조건으로 바꾸어 실수 $k$를 결정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "실수부분 $0$, 허수부분 $\\ne 0$ 판정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{z}=\\pm z$ 대신 $z^2<0$ 조건으로 표현을 전환하고 허수부분 $\\ne 0$ 경계를 거르는 중난도 문항이다.",
    "primaryMethod": "$z^2<0$의 동치 조건인 실수부분 $=0$, 허수부분 $\\ne 0$을 연립해 $k=4$를 제외한다.",
    "decisiveStep": "$k=4$일 때 $z=0$이 되어 $z^2=0$이므로 음의 실수가 되지 않음을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_IMAGINARY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-021",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.5,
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
    "category": "다항식 > 나머지정리",
    "tags": [
      "이차식",
      "접선",
      "중근",
      "나머지정리"
    ],
    "content": "이차식 $f(x)$와 일차식 $g(x)$가 다음 조건을 만족시킨다. [4.5점]<br>(가) 직선 $y=g(x)$가 포물선 $y=f(x)$에 $x=3$에서 접한다.<br>(나) $f(1)-g(1)=8$이다.<br>다항식 $f(x)-g(x)$를 $x+1$로 나누었을 때의 나머지는?",
    "choices": [
      "$16$",
      "$24$",
      "$32$",
      "$40$",
      "$48$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 직선 $y=g(x)$가 포물선 $y=f(x)$에 $x=3$에서 접하므로 방정식 $f(x)-g(x)=0$은 중근 $x=3$을 갖는다.\n$f(x)-g(x)$는 최고차항의 계수가 $0$이 아닌 이차식이므로\n$f(x)-g(x)=a(x-3)^2$ ($a\\ne 0$)으로 놓을 수 있다.\n조건 (나)에서 $f(1)-g(1)=a(1-3)^2=4a=8$이므로 $a=2$이다.\n따라서 $f(x)-g(x)=2(x-3)^2$이고, $x+1$로 나누었을 때의 나머지는\n$f(-1)-g(-1)=2(-1-3)^2=32$이다.",
    "questionPlan": {
      "reason": "포물선과 직선의 접점 조건을 다항식의 중근 인수로 해석해 나머지를 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차 함수의 중근 식 작성과 수치 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식의 중근 조건을 포물선과 직선의 접선 조건으로 표현을 전환한 심화 문항이다.",
    "primaryMethod": "접선 조건에서 $f(x)-g(x)=a(x-3)^2$을 세우고 $f(1)-g(1)=8$로 $a=2$를 정해 $x=-1$ 값을 구한다.",
    "decisiveStep": "기하적 접선 조건을 대수식 $f(x)-g(x)=a(x-3)^2$으로 즉시 전환한다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM",
      "CC_DISCRIMINANT_TANGENCY"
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
    "points": 4.5,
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
      "다항식",
      "항등식",
      "인수정리"
    ],
    "content": "최고차항의 계수가 $1$인 두 이차식 $f(x)$, $g(x)$에 대하여 $(x-2)f(x)=(x+1)g(x)$가 $x$에 대한 항등식이고, $f(3)=8$일 때, $f(0)+g(0)$의 값은? [4.5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": "④",
    "solution": "$(x-2)f(x)=(x+1)g(x)$가 $x$에 대한 항등식이므로 $x=-1$을 대입하면 $-3f(-1)=0$, 즉 $f(-1)=0$이다.\n같은 방법으로 $x=2$를 대입하면 $0=3g(2)$, 즉 $g(2)=0$이다.\n최고차항의 계수가 $1$인 두 이차식이므로 $f(x)=(x+1)(x+k)$, $g(x)=(x-2)(x+k)$ ($k$는 상수)로 놓을 수 있다.\n$f(3)=4(3+k)=8$에서 $3+k=2$, 즉 $k=-1$이다.\n따라서 $f(x)=(x+1)(x-1)$, $g(x)=(x-2)(x-1)$이므로\n$f(0)+g(0)=(-1)+2=1$이다.",
    "questionPlan": {
      "reason": "다항식 항등식에서 인수정리로 두 이차식의 공통 인수를 찾아 함숫값의 합을 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수치대입과 인수 결정만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식의 나머지 인수가 같음을 판별해 $f(0)+g(0)$을 구하는 중난도 문항이다.",
    "primaryMethod": "$x=-1, x=2$ 대입으로 $f(x)=(x+1)(x+k), g(x)=(x-2)(x+k)$를 세우고 $f(3)=8$로 $k=-1$을 구한다.",
    "decisiveStep": "양변의 나머지 일차인수가 동일한 $(x+k)$임을 확인해 $g(x)$까지 동시에 확정한다.",
    "crossConceptKeys": [
      "CC_IDENTITY_NUMERICAL_SUBSTITUTION"
    ],
    "conditionKeys": [
      "COND_MONIC_QUADRATIC"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-011",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "방정식과 부등식 > 이차방정식",
    "tags": [
      "근과 계수의 관계",
      "인수정리",
      "이차식 결정"
    ],
    "content": "이차방정식 $x^2-5x+3=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $f(\\alpha)=\\beta$, $f(\\beta)=\\alpha$, $f(0)=11$을 만족시키는 이차식 $f(x)$에 대하여 $f(4)$의 값은? [4.5점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $x^2-5x+3=0$의 근과 계수의 관계에 의하여 $\\alpha+\\beta=5$이므로 $\\beta=5-\\alpha$, $\\alpha=5-\\beta$이다.\n따라서 $f(\\alpha)=5-\\alpha$, $f(\\beta)=5-\\beta$이므로 이차방정식 $f(x)-(5-x)=0$의 두 근이 $\\alpha$, $\\beta$이다.\n그러므로 $f(x)-(5-x)=a(x^2-5x+3)$ ($a\\ne 0$)으로 놓을 수 있다.\n$f(0)=11$을 대입하면 $11-5=3a$에서 $3a=6$, 즉 $a=2$이다.\n따라서 $f(x)=2(x^2-5x+3)+5-x=2x^2-11x+11$이므로\n$f(4)=2(16)-11(4)+11=32-44+11=-1$이다.",
    "questionPlan": {
      "reason": "근과 계수의 관계를 이용해 $f(\\alpha)=\\beta$ 조건을 단일 문자 방정식으로 바꾸어 이차식을 결정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차식 변형과 이차방정식 대입만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(\\alpha)=f(\\beta)=\\text{상수}$ 유형을 $f(\\alpha)=\\beta, f(\\beta)=\\alpha$의 교차 대입 구조로 발전시킨 심화 문항이다.",
    "primaryMethod": "$\\alpha+\\beta=5$를 이용해 $f(\\alpha)=5-\\alpha$, $f(\\beta)=5-\\beta$로 바꾼 뒤 $f(x)-(5-x)=a(x^2-5x+3)$을 세운다.",
    "decisiveStep": "서로 다른 두 문자 $\\alpha, \\beta$를 $\\beta=5-\\alpha$로 한 문자에 대한 식 $5-x$로 통일한다.",
    "crossConceptKeys": [
      "CC_FACTOR_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "경우의 수 > 순열",
    "tags": [
      "순열",
      "이웃하지 않는 경우",
      "경계 제한"
    ],
    "content": "일렬로 놓인 같은 모양의 $10$개의 의자에 $4$명의 학생이 앉을 때, 양 끝의 의자에는 아무도 앉지 않고 어느 두 명도 서로 이웃하지 않도록 앉는 방법의 수는? [4.5점]",
    "choices": [
      "$120$",
      "$96$",
      "$72$",
      "$60$",
      "$24$"
    ],
    "answer": "①",
    "solution": "학생 $4$명이 앉고 남는 빈 의자는 $10-4=6$개이며, 이 중 양 끝의 $2$개 의자는 반드시 빈 의자이다.\n$6$개의 빈 의자를 일렬로 놓으면 양 끝의 의자를 포함하여 빈 의자들 사이에 생기는 자리는 $5$곳이다.\n양 끝 의자가 이미 비어 있으므로 학생 $4$명은 이 $5$곳의 자리 중 서로 다른 $4$곳을 택해 앉아야 어느 두 명도 이웃하지 않고 양 끝도 비게 된다.\n따라서 구하는 방법의 수는 ${}_5\\mathrm{P}_4=5\\times 4\\times 3\\times 2=120$이다.",
    "questionPlan": {
      "reason": "양 끝 고정 빈 의자와 비이웃 조건이 결합된 순열의 경우의 수를 구하는 순수 경우의 수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "빈 의자 사이 자리 개수 파악과 순열 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 비이웃 조건에 양 끝 공석 조건을 추가해 빈 의자 $6$개의 내부 $5$개 틈만 허용되도록 제한한 심화 문항이다.",
    "primaryMethod": "빈 의자 $6$개를 먼저 배치한 뒤 양 끝이 비어야 하므로 양 끝 바깥을 제외한 내부 $5$개 자리에 $4$명을 배열한다.",
    "decisiveStep": "빈 의자 $6$개의 양 끝 바깥 자리는 제외되고 내부 $5$개 자리만 가능함을 파악해 ${}_5\\mathrm{P}_4$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT",
      "COND_EMPTY_ENDS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "다항식 > 나머지정리",
    "tags": [
      "나머지정리",
      "몫과 나머지",
      "서술형"
    ],
    "content": "[서술형 1번] 다항식 $P(x)$가 다음 조건을 만족시킬 때, $P(2)$의 값을 구하시오. [6점]<br>(가) $P(x)$를 $x-1$로 나누었을 때의 나머지가 $7$이다.<br>(나) $P(x)$를 $x+3$으로 나누었을 때의 나머지가 $-5$이다.<br>(다) $P(x)$를 $(x-1)(x+3)$으로 나누었을 때의 몫은 나머지의 $2$배이다.",
    "choices": [],
    "answer": "$110$",
    "solution": "조건 (다)에서 $P(x)$를 이차식 $(x-1)(x+3)$으로 나누었을 때의 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하면 몫은 $2(ax+b)$이다.\n따라서 $P(x)=(x-1)(x+3)\\cdot 2(ax+b)+ax+b$이다.\n조건 (가), (나)에서 $P(1)=7$, $P(-3)=-5$이므로\n$a+b=7$, $-3a+b=-5$이다.\n두 식을 변끼리 빼면 $4a=12$에서 $a=3$이고, $b=4$이다.\n그러므로 $P(x)=2(x-1)(x+3)(3x+4)+(3x+4)$이고\n$P(2)=2(1)(5)(10)+(6+4)=100+10=110$이다.",
    "questionPlan": {
      "reason": "나머지정리와 몫·나머지 비례 조건을 결합해 다항식 $P(x)$를 결정하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일차 나머지 설정과 연립방정식 풀이만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫과 나머지가 같다는 조건을 몫이 나머지의 $2$배인 조건으로 변형해 나눗셈 항등식을 세우는 중난도 서술형 문항이다.",
    "primaryMethod": "나머지를 $ax+b$, 몫을 $2(ax+b)$로 두고 $P(1)=7, P(-3)=-5$를 연립해 $a, b$를 구한 뒤 $P(2)$를 계산한다.",
    "decisiveStep": "이차식으로 나눈 나머지가 일차 이하의 다항식 $ax+b$임을 설정하고 몫 $2(ax+b)$와 함께 항등식을 세운다.",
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": true,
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
      "허수단위",
      "주기성",
      "서술형"
    ],
    "content": "[서술형 2번] 함수 $f(k)=\\left(\\dfrac{1+i}{1-i}\\right)^k$에 대하여 $H(n)=f(1)+f(2)+\\cdots+f(n)$이라 할 때, 다음 물음에 답하시오. (단, $i=\\sqrt{-1}$) [8점]<br>(1) $f(k)$를 간단히 나타내시오. [2점]<br>(2) $H(18)$을 구하시오. [3점]<br>(3) $H(25)+H(26)+H(27)$을 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $f(k)=i^k$  (2) $-1+i$  (3) $-2+2i$",
    "solution": "(1) $\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{(1-i)(1+i)}=\\dfrac{2i}{2}=i$이므로 $f(k)=i^k$이다.\n(2) $f(1)+f(2)+f(3)+f(4)=i+(-1)+(-i)+1=0$이고 주기 $4$가 반복되므로\n$H(18)=4\\times 0+f(1)+f(2)=i-1=-1+i$이다.\n(3) $25=4\\times 6+1$, $26=4\\times 6+2$, $27=4\\times 6+3$이므로\n$H(25)=f(1)=i$,\n$H(26)=f(1)+f(2)=-1+i$,\n$H(27)=f(1)+f(2)+f(3)=i-1-i=-1$이다.\n따라서 $H(25)+H(26)+H(27)=i+(-1+i)+(-1)=-2+2i$이다.",
    "questionPlan": {
      "reason": "복소수 분수식을 간단히 한 뒤 주기 $4$의 부분합을 단계적으로 구하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모 실수화와 $4$주기 소거만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자·분모를 뒤집어 $f(k)=i^k$으로 전환하고 $H(18)$과 $H(25)+H(26)+H(27)$을 구하는 중난도 서술형 문항이다.",
    "primaryMethod": "$\\dfrac{1+i}{1-i}=i$를 구한 뒤 연속한 $4$개 항의 합이 $0$임을 이용해 $4$로 나눈 나머지 항만 더한다.",
    "decisiveStep": "$H(25), H(26), H(27)$을 $4$로 나눈 나머지 $1, 2, 3$개의 합으로 각각 줄여 더한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-025",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
      "근의 공식",
      "서술형"
    ],
    "content": "[서술형 3번] 서윤이와 도현이는 계수가 실수인 이차방정식 $ax^2+bx+c=0$을 푸는데, 서윤이는 $b$를 잘못 보고 풀어서 두 근 $1+\\sqrt{3}$, $1-\\sqrt{3}$을 얻었고, 도현이는 $c$를 잘못 보고 풀어서 두 근 $3+2i$, $3-2i$를 얻었다. 이 이차방정식의 올바른 근을 구하려고 한다. 다음 물음에 답하시오. (단, $a, b, c$는 실수이고 $i=\\sqrt{-1}$) [6점]<br>(1) $b$를 $a$에 관한 식으로 나타내시오. [2점]<br>(2) $c$를 $a$에 관한 식으로 나타내시오. [2점]<br>(3) 이 이차방정식의 올바른 근을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $b=-6a$  (2) $c=-2a$  (3) $x=3\\pm\\sqrt{11}$",
    "solution": "(1) 도현이는 $a$, $b$를 바르게 보았으므로 두 근의 합에서\n$-\\dfrac{b}{a}=(3+2i)+(3-2i)=6$이므로 $b=-6a$이다.\n(2) 서윤이는 $a$, $c$를 바르게 보았으므로 두 근의 곱에서\n$\\dfrac{c}{a}=(1+\\sqrt{3})(1-\\sqrt{3})=1-3=-2$이므로 $c=-2a$이다.\n(3) (1), (2)를 원래의 이차방정식에 대입하면 $ax^2-6ax-2a=0$이고, $a\\ne 0$이므로\n$x^2-6x-2=0$이다.\n근의 공식을 이용하면 $x=3\\pm\\sqrt{3^2-(-2)}=3\\pm\\sqrt{11}$이다.",
    "questionPlan": {
      "reason": "잘못 본 계수를 제외하고 바르게 본 계수의 합과 곱으로 원래 이차방정식을 복원하는 순수 대수 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계와 근의 공식 계산만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "잘못 본 근 조건에 무리수 켤레근과 복소수 켤레근을 교차 배치해 올바른 근을 구하는 중난도 서술형 문항이다.",
    "primaryMethod": "바르게 본 계수의 합과 곱으로 $b=-6a, c=-2a$를 구한 뒤 $a$를 소거해 $x^2-6x-2=0$을 푼다.",
    "decisiveStep": "도현이의 두 근 합에서 $b$를, 서윤이의 두 근 곱에서 $c$를 각각 정확히 연결한다.",
    "crossConceptKeys": [
      "CC_QUADRATIC_FORMULA"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-029",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  }
];
