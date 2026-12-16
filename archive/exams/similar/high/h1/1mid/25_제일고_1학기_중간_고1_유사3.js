window.examTitle = "25_제일고_1학기_중간_고1_유사3";
window.examDisplayTitle = "2025 제일고 1학기 중간고사 고1 수학 유사3";
window.examMeta = {
  "stem": "25_제일고_1학기_중간_고1_유사3",
  "sourceArchiveFile": "original/high/h1/1mid/25_제일고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    5,
    4,
    2,
    3,
    2,
    4,
    3,
    5,
    2,
    5,
    1,
    5,
    1,
    4,
    1,
    1,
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 미정계수",
    "tags": [
      "항등식",
      "계수비교법"
    ],
    "content": "등식 $(2a+1)x^2+(b-4)x+(c+3)=5x^2+2x-1$이 $x$에 대한 항등식일 때, 상수 $a, b, c$에 대하여 $a^2+b+c$의 값은? [4.0점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 양변의 동류항의 계수와 상수항이 각각 같다.\n$2a+1=5 \\implies a=2$\n$b-4=2 \\implies b=6$\n$c+3=-1 \\implies c=-4$\n따라서 $a^2+b+c=2^2+6+(-4)=6$이다.",
    "questionPlan": {
      "reason": "이차식 항등식의 계수비교로 a, b, c를 구하고 a^2+b+c를 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "양변 계수비교로 a=2, b=6, c=-4를 구해 a^2+b+c=6을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 $a, b, c$를 구해 $a^2+b+c=6$을 계산하게 했다.",
    "primaryMethod": "양변의 $x^2$, $x$의 계수와 상수항을 각각 비교한다.",
    "decisiveStep": "$a=2, b=6, c=-4$를 대입해 $a^2+b+c=6$을 얻는다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "나머지정리",
    "tags": [
      "나머지정리",
      "미정계수"
    ],
    "content": "다항식 $P(x)=x^3+ax^2-4x+5$를 $x-2$로 나누었을 때의 나머지가 $13$일 때, $P(x)$를 $x+1$로 나누었을 때의 나머지는? (단, $a$는 상수) [4.1점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "나머지정리에 의하여 $P(2)=13$이므로\n$$2^3+a\\cdot 2^2-4\\cdot 2+5=4a+5=13 \\implies 4a=8 \\implies a=2$$\n따라서 $P(x)=x^3+2x^2-4x+5$를 $x+1$로 나누었을 때의 나머지는\n$$P(-1)=(-1)^3+2(-1)^2-4(-1)+5=-1+2+4+5=10$$",
    "questionPlan": {
      "reason": "P(2)=13 조건으로 a를 구하고 P(-1)을 계산하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(2)=4a+5=13에서 a=2를 구하고 P(-1)=10을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$P(2)=13$에서 $a=2$를 구한 뒤 $P(-1)=10$을 구하게 했다.",
    "primaryMethod": "$P(2)=13$으로 미정계수 $a=2$를 먼저 구한다.",
    "decisiveStep": "$P(-1)=-1+2+4+5=10$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "조립제법",
    "tags": [
      "조립제법",
      "다항식의 나눗셈"
    ],
    "content": "조립제법을 이용하여 다항식 $3x^3+ax^2+bx-4$를 $x-2$로 나누었을 때의 몫과 나머지를 구하는 과정이 다음과 같을 때, $a+b+c+d$의 값은? [4.2점]<br><div class=\"question-table-wrap\"><table class=\"question-table\"><tr><td>$2$</td><td>$3$</td><td>$a$</td><td>$b$</td><td>$-4$</td></tr><tr><td></td><td></td><td>$6$</td><td>$c$</td><td>$-2$</td></tr><tr><td></td><td>$3$</td><td>$2$</td><td>$-1$</td><td>$d$</td></tr></table></div>",
    "choices": [
      "$-17$",
      "$-15$",
      "$-13$",
      "$-11$",
      "$-9$"
    ],
    "answer": "④",
    "solution": "조립제법의 각 열의 계산으로부터\n$a+6=2 \\implies a=-4$\n$c=2\\times 2=4$\n$b+c=-1 \\implies b+4=-1 \\implies b=-5$\n$d=-4+(-2)=-6$\n따라서 $a+b+c+d=-4+(-5)+4+(-6)=-11$이다.",
    "questionPlan": {
      "reason": "조립제법 표의 빈칸 a, b, c, d를 역추적하여 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조립제법 덧셈과 곱셈 규칙으로 a=-4, c=4, b=-5, d=-6을 구해 합 -11을 얻는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조립제법 표에서 $a, b, c, d$ 네 미지수를 모두 채워 합 $-11$을 구하게 했다.",
    "primaryMethod": "조립제법의 덧셈과 곱셈 순서에 따라 $a, c, b, d$를 차례로 구한다.",
    "decisiveStep": "$a=-4, b=-5, c=4, d=-6$을 더해 $-11$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-138",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수정리와 고차식 인수분해",
    "tags": [
      "인수분해",
      "인수정리"
    ],
    "content": "다항식 $x^4-2x^3-9x^2+2x+8$의 인수가 아닌 것은? [4.3점]",
    "choices": [
      "$x-1$",
      "$x-2$",
      "$x+1$",
      "$x+2$",
      "$x-4$"
    ],
    "answer": "②",
    "solution": "$P(x)=x^4-2x^3-9x^2+2x+8$이라 하면\n$P(1)=1-2-9+2+8=0$, $P(-1)=1+2-9-2+8=0$이므로 $x-1$과 $x+1$을 인수로 가진다.\n조립제법을 두 번 이용하거나 전개하여 정리하면\n$$x^4-2x^3-9x^2+2x+8=(x^2-1)(x^2-2x-8)=(x-1)(x+1)(x+2)(x-4)$$\n따라서 인수가 아닌 것은 $x-2$이다.",
    "questionPlan": {
      "reason": "사차다항식을 인수정리로 인수분해하여 인수가 아닌 일차식을 찾는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(1)=P(-1)=0을 이용해 (x-1)(x+1)(x+2)(x-4)로 분해해 x-2를 고르는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱 $(x-1)(x+1)(x+2)(x-4)$를 구성해 인수가 아닌 $x-2$를 찾게 했다.",
    "primaryMethod": "$P(1)=0, P(-1)=0$으로 $x^2-1$을 인수로 분리한다.",
    "decisiveStep": "남은 이차식 $x^2-2x-8$을 $(x+2)(x-4)$로 인수분해해 $x-2$가 아님을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "나머지정리와 몫의 나눗셈",
    "tags": [
      "나머지정리",
      "항등식"
    ],
    "content": "다항식 $P(x)$를 $x+2$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $-3$이라 하자. $Q(x)$를 $x-1$로 나누었을 때의 나머지가 $4$일 때, $P(x)$를 $x-1$로 나누었을 때의 나머지는? [4.5점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "③",
    "solution": "주어진 조건을 항등식으로 나타내면\n$$P(x)=(x+2)Q(x)-3$$\n또한 $Q(x)$를 $x-1$로 나누었을 때의 나머지가 $4$이므로 나머지정리에 의하여 $Q(1)=4$이다.\n따라서 $P(x)$를 $x-1$로 나누었을 때의 나머지는\n$$P(1)=(1+2)Q(1)-3=3\\cdot 4-3=9$$",
    "questionPlan": {
      "reason": "P(x)=(x+2)Q(x)-3 관계식에서 Q(1)=4를 대입해 P(1)을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "항등식 P(x)=(x+2)Q(x)-3에 x=1과 Q(1)=4를 대입해 9를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 나머지 $-3$과 $x+2$, $x-1$ 조합으로 $P(1)=9$를 구하게 했다.",
    "primaryMethod": "$P(x)=(x+2)Q(x)-3$과 $Q(1)=4$를 세운다.",
    "decisiveStep": "$x=1$을 대입해 $P(1)=3\\cdot 4-3=9$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "곱셈 공식의 변형",
    "tags": [
      "곱셈 공식의 변형",
      "대칭식"
    ],
    "content": "$x+y=2$, $xy=-1$일 때, $x^5+y^5$의 값은? [4.6점]",
    "choices": [
      "$80$",
      "$82$",
      "$84$",
      "$86$",
      "$88$"
    ],
    "answer": "②",
    "solution": "$x+y=2, xy=-1$이므로\n$$x^2+y^2=(x+y)^2-2xy=2^2-2(-1)=6$$\n$$x^3+y^3=(x+y)^3-3xy(x+y)=2^3-3(-1)\\cdot 2=8+6=14$$\n따라서\n$$x^5+y^5=(x^2+y^2)(x^3+y^3)-x^2y^2(x+y)=6\\cdot 14-(-1)^2\\cdot 2=84-2=82$$",
    "questionPlan": {
      "reason": "x+y=2, xy=-1일 때 x^2+y^2과 x^3+y^3을 거쳐 x^5+y^5을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^2+y^2=6, x^3+y^3=14를 구한 뒤 (x^2+y^2)(x^3+y^3)-x^2y^2(x+y)=82를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합을 $2$, 곱을 $-1$로 변경해 $x^5+y^5=82$를 계산하게 했다.",
    "primaryMethod": "$x^2+y^2=6$과 $x^3+y^3=14$를 먼저 구한다.",
    "decisiveStep": "$(x^2+y^2)(x^3+y^3)-x^2y^2(x+y)=82$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "완전제곱식으로 나눈 나머지정리",
    "tags": [
      "나머지정리",
      "인수분해"
    ],
    "content": "다항식 $P(x)=x^{60}+ax^2+b$가 $(x-1)^2$으로 나누어떨어질 때, 상수 $a, b$에 대하여 $a-b$의 값은? [4.7점]",
    "choices": [
      "$-65$",
      "$-63$",
      "$-61$",
      "$-59$",
      "$-57$"
    ],
    "answer": "④",
    "solution": "$P(x)$가 $(x-1)^2$으로 나누어떨어지므로 $P(1)=0$이다.\n$$P(1)=1+a+b=0 \\implies b=-a-1$$\n이를 $P(x)$에 대입해 $x-1$로 묶어 내면\n$$P(x)=(x^{60}-1)+a(x^2-1)=(x-1)(x^{59}+x^{58}+\\cdots+x+1)+a(x-1)(x+1)$$\n$$=(x-1)\\{(x^{59}+x^{58}+\\cdots+x+1)+a(x+1)\\}$$\n$P(x)$가 $(x-1)^2$으로 나누어떨어지므로 중괄호 안의 식도 $x-1$로 나누어떨어진다.\n따라서 $x=1$을 대입하면 $60+2a=0 \\implies a=-30$이고, $b=-(-30)-1=29$이다.\n그러므로 $a-b=-30-29=-59$이다.",
    "questionPlan": {
      "reason": "x^60+ax^2+b가 (x-1)^2으로 나누어떨어질 조건을 두 단계 인수정리로 푸는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(1)=0으로 b=-a-1을 대입하고 (x-1) 약분 후 x=1 대입으로 a=-30, b=29를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 대신 $ax^2$ 항을 배치해 약분 후 $60+2a=0$에서 $a-b=-59$를 구하게 했다.",
    "primaryMethod": "$P(1)=0$에서 $b=-a-1$을 대입해 $(x-1)$을 인수로 묶어 낸다.",
    "decisiveStep": "약분된 몫에 $x=1$을 대입해 $60+2a=0$에서 $a=-30, b=29$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "나머지정리의 수에의 활용",
    "tags": [
      "나머지정리",
      "수의 나눗셈"
    ],
    "content": "$43^{20}+7$을 $44$로 나누었을 때의 나머지는? [4.8점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$x=44$라 두면 $43=x-1$이므로\n$$43^{20}+7=(x-1)^{20}+7$$\n다항식 $(x-1)^{20}+7$을 $x$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 하면\n$$(x-1)^{20}+7=xQ(x)+R$$\n양변에 $x=0$을 대입하면 $R=(-1)^{20}+7=1+7=8$이다.\n따라서 $43^{20}+7$을 $44$로 나누었을 때의 나머지는 $8$이다.",
    "questionPlan": {
      "reason": "43^20+7을 x=44로 치환하여 나머지정리로 나머지를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x=44 치환 후 (x-1)^20+7에 x=0을 대입해 나머지 8을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 거듭제곱 $43^{20}+7$을 $44$로 나눈 나머지 $8$을 치환으로 구하게 했다.",
    "primaryMethod": "$44=x$로 치환하여 식을 $(x-1)^{20}+7$로 나타낸다.",
    "decisiveStep": "$x=0$을 대입해 $(-1)^{20}+7=8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "허근의 거듭제곱과 복소수 상등",
    "tags": [
      "이차방정식",
      "허근",
      "복소수의 상등"
    ],
    "content": "이차방정식 $x^2-x+1=0$의 한 허근을 $\\alpha$라 할 때, $\\alpha^8+k\\alpha^4+m=0$을 만족시키는 두 실수 $k, m$에 대하여 $k+m$의 값은? [4.8점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$\\alpha$가 $x^2-x+1=0$의 근이므로 $\\alpha^2-\\alpha+1=0$이고 양변에 $\\alpha+1$을 곱하면 $\\alpha^3+1=0$, 즉 $\\alpha^3=-1$이다.\n따라서 $\\alpha^4=\\alpha^3\\cdot\\alpha=-\\alpha$, $\\alpha^8=(\\alpha^3)^2\\cdot\\alpha^2=\\alpha^2=\\alpha-1$이다.\n이를 $\\alpha^8+k\\alpha^4+m=0$에 대입하면\n$$(\\alpha-1)+k(-\\alpha)+m=(1-k)\\alpha+(m-1)=0$$\n$\\alpha$가 허수이고 $k, m$이 실수이므로 $1-k=0, m-1=0$이다.\n따라서 $k=1, m=1$이므로 $k+m=2$이다.",
    "questionPlan": {
      "reason": "x^2-x+1=0의 허근 알파에 대하여 차수를 낮춘 뒤 실수부 허수부 비교로 k, m을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "알파^3=-1을 이용해 (1-k)알파+(m-1)=0을 얻고 k=1, m=1의 합 2를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\alpha^8, \\alpha^4$을 일차식으로 낮추어 실수 조건으로 $k=1, m=1$을 유일 결정하게 했다.",
    "primaryMethod": "$\\alpha^3=-1$과 $\\alpha^2=\\alpha-1$을 이용해 $\\alpha^8, \\alpha^4$의 차수를 낮춘다.",
    "decisiveStep": "$(1-k)\\alpha+(m-1)=0$에서 $k=1, m=1$을 구해 합 $2$를 얻는다.",
    "crossConceptKeys": [
      "CC_COMPLEX_EQ"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-164",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_BASIC",
    "conceptClusterKey": "H22-C-04-COMPLEX_BASIC",
    "category": "복소수의 뜻과 성질",
    "tags": [
      "복소수",
      "허수단위"
    ],
    "content": "다음 중 복소수에 대한 설명으로 옳은 것은? (단, $i=\\sqrt{-1}$) [4.0점]",
    "choices": [
      "$-2i$의 실수부분은 $-2$이다.",
      "모든 실수는 복소수이다.",
      "$3+4i$는 $3+2i$보다 크다.",
      "$a+bi$ ($a, b$는 실수)가 순허수이면 $a\\neq 0$이고 $b=0$이다.",
      "$\\sqrt{-4}\\sqrt{-9}=6$이다."
    ],
    "answer": "②",
    "solution": "① $-2i=0+(-2)i$이므로 실수부분은 $0$이고 허수부분은 $-2$이다. (거짓)\n② 실수 $a$는 $a+0i$ 꼴로 나타낼 수 있으므로 모든 실수는 복소수이다. (참)\n③ 허수는 대소 관계를 정할 수 없다. (거짓)\n④ $a+bi$ ($a, b$는 실수)가 순허수이면 $a=0$이고 $b\\neq 0$이어야 한다. (거짓)\n⑤ $\\sqrt{-4}\\sqrt{-9}=2i\\cdot 3i=6i^2=-6$이다. (거짓)\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "reason": "복소수의 실수부분, 허수, 대소 비교, 순허수, 음수의 제곱근 성질을 판별하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선지 1~5의 참 거짓을 복소수 정의에 따라 판정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 곱셈 오개념과 순허수 조건 등 5개 선지를 새롭게 구성해 참인 명제 ②를 고르게 했다.",
    "primaryMethod": "복소수 $a+bi$의 정의와 음수의 제곱근 성질로 각 선지를 검토한다.",
    "decisiveStep": "모든 실수는 $a+0i$ 꼴이므로 복소수에 포함됨을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-154",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 사칙연산",
    "tags": [
      "복소수",
      "복소수의 상등"
    ],
    "content": "$(4+3i)-(2-i)(1+3i)=a+bi$일 때, 두 실수 $a, b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.1점]",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "⑤",
    "solution": "$(2-i)(1+3i)=2+6i-i-3i^2=2+5i+3=5+5i$이므로\n$$(4+3i)-(5+5i)=-1-2i$$\n따라서 $a=-1, b=-2$이므로 $a+b=-1+(-2)=-3$이다.",
    "questionPlan": {
      "reason": "복소수의 곱셈과 뺄셈을 계산해 실수부분 a와 허수부분 b의 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(2-i)(1+3i)=5+5i를 전개하고 (4+3i)에서 빼어 -1-2i를 얻는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈 $(2-i)(1+3i)$를 포함한 뺄셈 연산에서 $a+b=-3$을 구하게 했다.",
    "primaryMethod": "$(2-i)(1+3i)$를 전개해 $5+5i$로 정리한다.",
    "decisiveStep": "$(4+3i)-(5+5i)=-1-2i$에서 $a=-1, b=-2$의 합 $-3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-156",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_BASIC",
    "conceptClusterKey": "H22-C-04-COMPLEX_BASIC",
    "category": "음수의 제곱근의 성질",
    "tags": [
      "복소수",
      "음수의 제곱근"
    ],
    "content": "실수 $a$에 대하여 $\\sqrt{\\dfrac{a+5}{a-1}}=-\\dfrac{\\sqrt{a+5}}{\\sqrt{a-1}}$을 만족시키는 모든 정수 $a$의 값의 합은? [4.3점]",
    "choices": [
      "$-15$",
      "$-14$",
      "$-13$",
      "$-12$",
      "$-11$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{\\dfrac{a+5}{a-1}}=-\\dfrac{\\sqrt{a+5}}{\\sqrt{a-1}}$에서 $a=1$은 제외한다. $a>1$이면 좌변은 양수, 우변은 음수이다. $a<-5$일 때도 좌변은 양수이고 우변은 음수이다. $-5\\le a<1$에서는 양변이 모두 $i\\sqrt{\\dfrac{a+5}{1-a}}$로 같다.\n즉, $a+5\\ge 0$이고 $a-1<0$이므로 $-5\\le a<1$이다.\n따라서 정수 $a$는 $-5, -4, -3, -2, -1, 0$이므로 모든 정수 $a$의 값의 합은\n$$(-5)+(-4)+(-3)+(-2)+(-1)+0=-15$$",
    "questionPlan": {
      "reason": "나눗셈 제곱근 부호 반전 조건을 부등식으로 풀어 정수 a의 합을 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a+5>=0, a-1<0에서 -5<=a<1을 얻고 정수 -5..0의 합 -15를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계값 $a=-5$ 포함과 분모 $a=1$ 제외 조건을 통해 정수 합 $-15$를 구하게 했다.",
    "primaryMethod": "$a+5\\ge 0$과 $a-1<0$의 부호 조건을 세운다.",
    "decisiveStep": "$-5\\le a<1$인 정수 $-5, -4, -3, -2, -1, 0$의 합 $-15$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-154",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수의 그래프와 방정식",
    "tags": [
      "이차함수",
      "이차방정식의 근"
    ],
    "content": "이차함수 $y=f(x)$의 그래프에서 두 $x$절편을 읽어 이차방정식 $f(x+3)=0$의 두 실근의 곱을 구하면? [4.4점] ",
    "choices": [
      "$-16$",
      "$-14$",
      "$-12$",
      "$-10$",
      "$-8$"
    ],
    "answer": "⑤",
    "solution": "그래프에서 이차함수 $y=f(x)$의 그래프와 $x$축의 교점의 $x$좌표가 $-1$과 $5$이므로 방정식 $f(x)=0$의 두 실근은 $-1, 5$이다.\n따라서 방정식 $f(x+3)=0$을 만족시키려면 $x+3=-1$ 또는 $x+3=5$이어야 하므로\n$$x=-4 \\quad \\text{또는} \\quad x=2$$\n그러므로 구하는 두 실근의 곱은 $(-4)\\times 2=-8$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "polynomial-spike-v1",
      "planPath": "25_제일고_1학기_중간_고1_유사3_plans/q13-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "그래프에서 f(x)=0의 두 근 -1, 5를 읽고 x+3=-1, 5에서 -4, 2의 곱 -8을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 $x$절편 $(-1, 0), (5, 0)$을 SVG로 제시하고 $f(x+3)=0$의 두 근의 곱 $-8$을 구하게 했다.",
    "primaryMethod": "그래프에서 $f(x)=0$의 두 실근이 $-1, 5$임을 읽는다.",
    "decisiveStep": "$x+3=-1$ 또는 $x+3=5$에서 두 근 $-4, 2$의 곱 $-8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "image": "assets/images/25_제일고_1학기_중간_고1_유사3/q13-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-166",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "연립 판별식과 정수 개수",
    "tags": [
      "이차방정식",
      "판별식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-4x-k+2=0$은 실근을 갖고, $x^2+2kx+k^2-3k+12=0$은 허근을 갖도록 하는 정수 $k$의 개수는? [4.5점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-4x-k+2=0$이 실근을 가지므로 판별식을 $D_1$이라 하면\n$$\\dfrac{D_1}{4}=(-2)^2-(-k+2)=k+2\\ge 0 \\implies k\\ge -2$$\n이차방정식 $x^2+2kx+k^2-3k+12=0$이 허근을 가지므로 판별식을 $D_2$라 하면\n$$\\dfrac{D_2}{4}=k^2-(k^2-3k+12)=3k-12<0 \\implies k<4$$\n두 조건을 동시에 만족시키는 범위는 $-2\\le k<4$이므로 정수 $k$는 $-2, -1, 0, 1, 2, 3$의 $6$개이다.",
    "questionPlan": {
      "reason": "실근 조건과 허근 조건의 두 판별식을 연립하여 정수 k의 개수를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D1/4>=0에서 k>=-2, D2/4<0에서 k<4를 구해 정수 6개를 찾는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 판별식 부등식을 $-2\\le k<4$로 설계해 등호 포함 여부를 점검하며 $6$개를 찾게 했다.",
    "primaryMethod": "첫째 방정식에서 $D_1/4\\ge 0$, 둘째 방정식에서 $D_2/4<0$을 세운다.",
    "decisiveStep": "$-2\\le k<4$를 만족시키는 정수 $-2, -1, 0, 1, 2, 3$의 개수 $6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "허수단위 거듭제곱의 규칙성",
    "tags": [
      "복소수",
      "허수단위 i의 거듭제곱"
    ],
    "content": "$i+2i^2+3i^3+4i^4+\\cdots+52i^{52}=a+bi$를 만족시키는 두 실수 $a, b$에 대하여 $a-b$의 값은? (단, $i=\\sqrt{-1}$) [4.6점]",
    "choices": [
      "$0$",
      "$26$",
      "$39$",
      "$52$",
      "$78$"
    ],
    "answer": "④",
    "solution": "연속한 $4$개 항씩 묶어서 계산하면 $m\\ge 0$인 정수에 대하여\n$$(4m+1)i+(4m+2)i^2+(4m+3)i^3+(4m+4)i^4$$\n$$=(4m+1)i-(4m+2)-(4m+3)i+(4m+4)=2-2i$$\n$52=4\\times 13$이므로 $2-2i$가 $13$번 더해진다.\n따라서 $a+bi=13(2-2i)=26-26i$이므로 $a=26, b=-26$이고,\n$$a-b=26-(-26)=52$$",
    "questionPlan": {
      "reason": "k*i^k의 52항 합을 4개씩 묶어 계산하고 a-b를 구하는 순수 수식 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4항 합이 항상 2-2i임을 이용해 13(2-2i)=26-26i를 얻고 a-b=52를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항 수를 $52$항으로 확장해 $13$개 묶음의 합 $26-26i$에서 $a-b=52$를 구하게 했다.",
    "primaryMethod": "연속한 $4$개 항의 합이 항상 $2-2i$임을 보인다.",
    "decisiveStep": "$52=4\\times 13$이므로 $13(2-2i)=26-26i$에서 $a-b=52$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 직선의 항등 접선",
    "tags": [
      "이차함수와 직선",
      "판별식",
      "항등식"
    ],
    "content": "$x$에 대한 이차함수 $y=x^2-6kx+9k^2+4k$의 그래프와 직선 $y=ax+b$가 실수 $k$의 값에 관계없이 항상 접할 때, $a+b$의 값은? (단, $a, b$는 상수) [4.6점]",
    "choices": [
      "$\\dfrac{8}{9}$",
      "$\\dfrac{10}{9}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{14}{9}$",
      "$\\dfrac{16}{9}$"
    ],
    "answer": "①",
    "solution": "이차함수 $y=x^2-6kx+9k^2+4k$와 직선 $y=ax+b$가 항상 접하므로 이차방정식\n$$x^2-(6k+a)x+9k^2+4k-b=0$$\n의 판별식 $D$가 실수 $k$의 값에 관계없이 항상 $0$이어야 한다.\n$$D=(6k+a)^2-4(9k^2+4k-b)=(12a-16)k+(a^2+4b)=0$$\n이 등식이 $k$에 대한 항등식이므로\n$12a-16=0 \\implies a=\\dfrac{4}{3}$\n$a^2+4b=0 \\implies \\dfrac{16}{9}+4b=0 \\implies b=-\\dfrac{4}{9}$\n따라서 $a+b=\\dfrac{4}{3}-\\dfrac{4}{9}=\\dfrac{8}{9}$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선이 실수 k에 관계없이 접할 조건을 판별식 D=0의 k 항등식으로 푸는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "D=(12a-16)k+(a^2+4b)=0에서 a=4/3, b=-4/9를 구해 합 8/9를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점 자취를 $(3k, 4k)$로 설정해 판별식 항등식에서 $a+b=\\frac{8}{9}$를 구하게 했다.",
    "primaryMethod": "연립한 이차방정식의 판별식 $D=(12a-16)k+(a^2+4b)=0$을 구한다.",
    "decisiveStep": "$k$에 대한 항등식으로 $a=\\dfrac{4}{3}, b=-\\dfrac{4}{9}$를 얻어 합 $\\dfrac{8}{9}$를 구한다.",
    "crossConceptKeys": [
      "CC_IDENTITY"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-169",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "근과 계수의 관계와 인수정리",
    "tags": [
      "이차방정식",
      "인수정리",
      "근과 계수의 관계"
    ],
    "content": "이차방정식 $x^2-3x+4=0$의 두 근 $\\alpha, \\beta$에 대하여 $f(\\alpha)=f(\\beta)=\\alpha+\\beta$, $f(1)=5$를 만족시키는 이차식 $f(x)$에 대하여 $f(4)$의 값은? [4.7점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "이차방정식 $x^2-3x+4=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=3$이다.\n따라서 $f(\\alpha)=f(\\beta)=3$이므로 이차식 $f(x)-3$은 $x-\\alpha$와 $x-\\beta$를 인수로 가진다.\n즉, 상수 $k$ ($k\\neq 0$)에 대하여\n$$f(x)-3=k(x^2-3x+4)$$\n$f(1)=5$를 대입하면 $5-3=k(1-3+4) \\implies 2=2k \\implies k=1$이다.\n따라서 $f(x)=x^2-3x+7$이므로 $f(4)=4^2-3\\cdot 4+7=16-12+7=11$이다.",
    "questionPlan": {
      "reason": "f(알파)=f(베타)=알파+베타 조건을 인수정리로 식을 세워 f(4)를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "알파+베타=3에서 f(x)-3=k(x^2-3x+4)를 세우고 f(1)=5로 k=1을 구해 f(4)=11을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 조건을 $\\alpha\\beta$ 대신 $\\alpha+\\beta=3$으로 바꾸어 인수정리 식 작성을 점검했다.",
    "primaryMethod": "$\\alpha+\\beta=3$에서 $f(x)-3=k(x^2-3x+4)$로 식을 세운다.",
    "decisiveStep": "$f(1)=5$로 $k=1$을 구한 뒤 $f(4)=11$을 계산한다.",
    "crossConceptKeys": [
      "CC_FACTOR_THM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-163",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "도형과 이차함수의 최댓값",
    "tags": [
      "이차함수",
      "도형의 넓이",
      "최댓값"
    ],
    "content": "다음 그림과 같이 한 변의 길이가 $10$인 정사각형 $ABCD$에서 $\\overline{DE}=6$, $\\overline{DF}=4$가 되도록 두 점 $E, F$를 각각 변 $CD$, 변 $AD$ 위에 잡는다. 선분 $EF$ 위의 한 점 $P$에서 변 $AB$, 변 $BC$에 내린 수선의 발을 각각 $M, N$이라 할 때, 사각형 $PMBN$의 넓이의 최댓값은? [4.8점] ",
    "choices": [
      "$59$",
      "$\\dfrac{359}{6}$",
      "$\\dfrac{361}{6}$",
      "$\\dfrac{181}{3}$",
      "$61$"
    ],
    "answer": "③",
    "solution": "점 $B$를 원점으로 하고 변 $BC$를 $x$축, 변 $BA$를 $y$축으로 하는 좌표평면 위에 놓으면\n$B(0, 0), C(10, 0), D(10, 10), A(0, 10)$이고,\n$\\overline{DE}=6, \\overline{DF}=4$이므로 $E(10, 4), F(6, 10)$이다.\n두 점 $E, F$를 지나는 직선의 방정식은 기울기가 $\\dfrac{4-10}{10-6}=-\\dfrac{3}{2}$이므로\n$$y-10=-\\dfrac{3}{2}(x-6) \\implies y=-\\dfrac{3}{2}x+19 \\quad (6\\le x\\le 10)$$\n선분 $EF$ 위의 점 $P(x, y)$에 대하여 사각형 $PMBN$의 넓이 $S$는\n$$S=xy=x\\left(-\\dfrac{3}{2}x+19\\right)=-\\dfrac{3}{2}x^2+19x=-\\dfrac{3}{2}\\left(x-\\dfrac{19}{3}\\right)^2+\\dfrac{361}{6}$$\n꼭짓점의 $x$좌표 $\\dfrac{19}{3}$이 $6\\le x\\le 10$에 포함되므로 $x=\\dfrac{19}{3}$일 때 최댓값은 $\\dfrac{361}{6}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_제일고_1학기_중간_고1_유사3_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "좌표평면에서 직선 EF y=-3/2 x+19를 세우고 6<=x<=10에서 넓이 최댓값 361/6을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 변 $10$, $\\overline{DE}=6, \\overline{DF}=4$로 설정하고 꼭짓점 $x=\\frac{19}{3}$이 구간에 포함됨을 확인해 최댓값 $\\frac{361}{6}$을 구하게 했다.",
    "primaryMethod": "좌표축을 설정해 선분 $EF$의 방정식 $y=-\\dfrac{3}{2}x+19$ ($6\\le x\\le 10$)를 구한다.",
    "decisiveStep": "넓이 $S=-\\dfrac{3}{2}x^2+19x$의 꼭짓점 $x=\\dfrac{19}{3}$에서 최댓값 $\\dfrac{361}{6}$을 구한다.",
    "crossConceptKeys": [
      "CC_COORDINATE_MODEL"
    ],
    "conditionKeys": [
      "COND_GEOMETRIC_LENGTH"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "image": "assets/images/25_제일고_1학기_중간_고1_유사3/q18-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-171",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "공통인수를 이용한 인수분해",
    "tags": [
      "서술형",
      "인수분해"
    ],
    "content": "[서술형 1] 다항식 $P(x)=x^3-2x^2-16x+32$를 인수분해하시오. [4.0점]",
    "choices": [],
    "answer": "$(x-2)(x-4)(x+4)$",
    "solution": "두 항씩 공통인수로 묶어 인수분해하면\n$$P(x)=x^2(x-2)-16(x-2)=(x-2)(x^2-16)$$\n합차 공식을 적용하면\n$$P(x)=(x-2)(x-4)(x+4)$$",
    "questionPlan": {
      "reason": "삼차다항식을 두 항씩 묶어 공통인수와 합차공식으로 인수분해하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^2(x-2)-16(x-2)=(x-2)(x^2-16)=(x-2)(x-4)(x+4)를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 $32$를 갖는 삼차식을 공통인수 $(x-2)$와 합차공식으로 인수분해하게 했다.",
    "primaryMethod": "앞의 두 항과 뒤의 두 항에서 공통인수 $x-2$를 묶어 낸다.",
    "decisiveStep": "$x^2-16$을 합차공식으로 $(x-4)(x+4)$로 인수분해한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "나눗셈과 다항식 결정",
    "tags": [
      "서술형",
      "나머지정리",
      "다항식의 나눗셈"
    ],
    "content": "[서술형 2] 다항식 $P(x)$가 다음 두 조건을 만족시킨다. [6.0점]<br>(가) $P(x)$는 $x-3$으로 나누어떨어진다.<br>(나) $P(x)$를 $x^2$으로 나누었을 때의 몫과 나머지는 서로 같다.<br>$P(1)=12$일 때, $P(2)$의 값을 구하시오.",
    "choices": [],
    "answer": "$15$",
    "solution": "조건 (나)에서 $P(x)$를 $x^2$으로 나누었을 때의 나머지는 $1$차 이하의 다항식이므로 몫과 나머지를 모두 $ax+b$ ($a, b$는 상수)라 할 수 있다.\n따라서\n$$P(x)=x^2(ax+b)+(ax+b)=(x^2+1)(ax+b)$$\n조건 (가)에 의하여 $P(3)=0$이므로\n$$10(3a+b)=0 \\implies b=-3a$$\n또한 $P(1)=12$이므로\n$$2(a+b)=2(a-3a)=-4a=12 \\implies a=-3$$\n그러므로 $b=9$이고 $P(x)=(x^2+1)(-3x+9)$이다.\n따라서 $P(2)=(2^2+1)(-6+9)=5\\cdot 3=15$이다.",
    "questionPlan": {
      "reason": "x^2으로 나눈 몫과 나머지가 같다는 조건으로 P(x)=(x^2+1)(ax+b)를 세우고 P(2)를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P(3)=0에서 b=-3a, P(1)=12에서 a=-3을 구해 P(2)=15를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수를 $x-3$, 조건을 $P(1)=12$로 바꾸어 음의 최고차항 계수 $a=-3$과 $P(2)=15$를 구하게 했다.",
    "primaryMethod": "나머지의 차수가 $1$ 이하이므로 몫과 나머지를 $ax+b$로 두고 $P(x)=(x^2+1)(ax+b)$를 세운다.",
    "decisiveStep": "$P(3)=0$과 $P(1)=12$를 연립해 $a=-3, b=9$를 구하고 $P(2)=15$를 계산한다.",
    "crossConceptKeys": [
      "CC_REMAINDER_THM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_BASIC",
    "conceptClusterKey": "H22-C-04-COMPLEX_BASIC",
    "category": "복소수가 실수가 될 조건",
    "tags": [
      "서술형",
      "복소수",
      "실수 조건"
    ],
    "content": "[서술형 3] 복소수 $z=(2x^2-5x-3)+(x^2-9)i$가 $0$이 아닌 실수가 되도록 하는 실수 $x$의 값을 구하시오. (단, $i=\\sqrt{-1}$) [5.0점]",
    "choices": [],
    "answer": "$-3$",
    "solution": "복소수 $z=(2x^2-5x-3)+(x^2-9)i$가 $0$이 아닌 실수가 되려면 실수부분은 $0$이 아니고 허수부분은 $0$이어야 한다.\n(1) 허수부분이 $0$이므로 $x^2-9=(x-3)(x+3)=0 \\implies x=3$ 또는 $x=-3$\n(2) 실수부분이 $0$이 아니므로 $2x^2-5x-3=(2x+1)(x-3)\\neq 0 \\implies x\\neq -\\dfrac{1}{2}$이고 $x\\neq 3$\n(1), (2)에서 구하는 실수 $x$의 값은 $-3$이다.",
    "questionPlan": {
      "reason": "복소수 z가 0이 아닌 실수가 되도록 허수부분=0과 실수부분!=0을 동시에 적용하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "x^2-9=0의 두 해 3, -3 중 실수부분 2x^2-5x-3=0을 만드는 x=3을 제외해 x=-3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수부분 $2x^2-5x-3$이 $x=3$에서 $0$이 되도록 설계해 $0$ 제외 조건으로 $x=-3$만 남게 했다.",
    "primaryMethod": "허수부분 $x^2-9=0$에서 $x=\\pm 3$을 구한다.",
    "decisiveStep": "실수부분 $(2x+1)(x-3)\\neq 0$에서 $x=3$을 제외하고 $x=-3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-154",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "single",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "제한 범위 이차함수의 최대·최소",
    "tags": [
      "서술형",
      "이차함수",
      "최댓값과 최솟값"
    ],
    "content": "[서술형 4] $-2\\le x\\le 2$에서 이차함수 $f(x)=x^2-2x+a$의 최댓값과 최솟값의 곱이 $-18$일 때, 모든 상수 $a$의 값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$-2, -5$",
    "solution": "$f(x)=x^2-2x+a=(x-1)^2+a-1$의 그래프는 아래로 볼록하고 축이 $x=1$이다.\n주어진 구간 $-2\\le x\\le 2$에서\n$x=1$일 때 최솟값은 $a-1$,\n축에서 가장 먼 $x=-2$일 때 최댓값은 $(-2)^2-2(-2)+a=a+8$이다.\n최댓값과 최솟값의 곱이 $-18$이므로\n$$(a-1)(a+8)=-18 \\implies a^2+7a-8=-18 \\implies a^2+7a+10=0$$\n$$(a+2)(a+5)=0 \\implies a=-2 \\quad \\text{또는} \\quad a=-5$$\n따라서 구하는 모든 상수 $a$의 값은 $-2, -5$이다.",
    "questionPlan": {
      "reason": "구간 [-2, 2]에서 이차함수의 최댓값과 최솟값의 곱 조건을 이차방정식으로 푸는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "최솟값 a-1과 최댓값 a+8의 곱이 -18임을 풀어 a=-2, -5를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 $[-2, 2]$와 축 $x=1$로 최솟값 $a-1$, 최댓값 $a+8$의 곱 $-18$에서 $a=-2, -5$를 구하게 했다.",
    "primaryMethod": "표준형 $(x-1)^2+a-1$에서 $-2\\le x\\le 2$의 최솟값 $a-1$, 최댓값 $a+8$을 구한다.",
    "decisiveStep": "$(a-1)(a+8)=-18$을 인수분해해 $a=-2, -5$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  }
];
