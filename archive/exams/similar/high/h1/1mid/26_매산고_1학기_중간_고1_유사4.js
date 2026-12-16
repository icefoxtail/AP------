window.examTitle = "26_매산고_1학기_중간_고1_유사4";
window.examDisplayTitle = "2026 매산고 1학기 중간고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_매산고_1학기_중간_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1mid/26_매산고_1학기_중간_고1_기출c.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 20,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    3,
    5,
    4,
    2,
    5,
    1,
    4,
    1,
    3,
    5,
    2,
    4,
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
    "points": 3.5,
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
    "category": "다항식의 연산",
    "tags": [
      "다항식의 덧셈과 뺄셈",
      "계수 비교"
    ],
    "content": "두 다항식 $A=2x^3-3x^2+3x-1$, $B=x^3+2x^2-ax+4$에 대하여 $2A-3B$에서 $x^2$의 계수와 $x$의 계수가 서로 같을 때, 상수 $a$의 값은? [3.5점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$2A-3B$를 계산하면\n$$2A-3B=2(2x^3-3x^2+3x-1)-3(x^3+2x^2-ax+4)$$\n$$=x^3+(-6-6)x^2+(6+3a)x-14$$\n여기서 $x^2$의 계수는 $-12$, $x$의 계수는 $6+3a$이다.\n두 계수가 서로 같으므로\n$$6+3a=-12 \\implies 3a=-18 \\implies a=-6$$",
    "questionPlan": {
      "reason": "두 다항식의 일차결합에서 이차항과 일차항의 계수가 같다는 조건으로 미정계수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$2A-3B$를 정리하여 $x^2$ 계수와 $x$ 계수를 등치시키는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 계수 찾기 대신 $2A-3B$에서 $x^2$ 계수와 $x$ 계수가 같다는 조건으로 $a=-6$을 구하게 했다.",
    "primaryMethod": "$2A-3B$에서 $x^2$의 계수 $-12$와 $x$의 계수 $6+3a$를 구한다.",
    "decisiveStep": "$6+3a=-12$에서 $a=-6$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-135",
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식",
    "tags": [
      "항등식",
      "계수비교법"
    ],
    "content": "등식 $ax^2+bx+c=(2x-3)(x+1)+4$가 $x$에 대한 항등식일 때, 세 상수 $a, b, c$에 대하여 $a+2b-c$의 값은? [3.5점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "③",
    "solution": "우변을 전개하여 정리하면\n$$(2x-3)(x+1)+4=2x^2-x-3+4=2x^2-x+1$$\n$ax^2+bx+c=2x^2-x+1$이 $x$에 대한 항등식이므로\n$$a=2, \\quad b=-1, \\quad c=1$$\n따라서 $a+2b-c=2+2(-1)-1=-1$이다.",
    "questionPlan": {
      "reason": "이차식 항등식을 전개해 계수비교로 세 계수의 선형결합을 구하는 순수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "우변 전개 후 $a, b, c$를 비교하여 $a+2b-c$를 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수의 선형결합을 $a+2b-c$로 바꾸어 항등식 계수비교를 확인하게 했다.",
    "primaryMethod": "우변을 전개해 $2x^2-x+1$을 얻고 계수를 비교한다.",
    "decisiveStep": "$a=2, b=-1, c=1$에서 $a+2b-c=-1$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-140",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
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
    "category": "인수분해",
    "tags": [
      "세제곱의 차 인수분해",
      "계수 비교"
    ],
    "content": "다항식 $27x^3-8y^3$을 인수분해하면 $(3x-2y)(ax^2+bxy+cy^2)$일 때, 세 상수 $a, b, c$에 대하여 $a-b+c$의 값은? [3.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "인수분해 공식 $A^3-B^3=(A-B)(A^2+AB+B^2)$을 이용하면\n$$27x^3-8y^3=(3x)^3-(2y)^3=(3x-2y)(9x^2+6xy+4y^2)$$\n따라서 $a=9$, $b=6$, $c=4$이므로\n$$a-b+c=9-6+4=7$$",
    "questionPlan": {
      "reason": "세제곱의 차 인수분해 공식으로 이차 인수의 계수를 구해 합차를 계산하는 순수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공식 적용 후 $a, b, c$를 추출하여 $a-b+c=7$을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$27x^3-8y^3$의 인수분해에서 $a-b+c=7$을 구하도록 구성했다.",
    "primaryMethod": "$(3x)^3-(2y)^3=(3x-2y)(9x^2+6xy+4y^2)$로 인수분해한다.",
    "decisiveStep": "$a=9, b=6, c=4$에서 $a-b+c=7$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-149",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수의 최대·최소",
    "tags": [
      "제한된 범위의 최대·최소",
      "위로 볼록"
    ],
    "content": "$-1\\le x\\le 2$에서 이차함수 $y=-2x^2+4x+3$의 최댓값과 최솟값의 곱은? [3.5점]",
    "choices": [
      "$-25$",
      "$-20$",
      "$-18$",
      "$-15$",
      "$-10$"
    ],
    "answer": "④",
    "solution": "$y=-2x^2+4x+3=-2(x-1)^2+5$이므로 그래프는 위로 볼록하고 꼭짓점의 $x$좌표는 $1$이다.\n구간 $-1\\le x\\le 2$에 $x=1$이 포함되므로\n$x=1$일 때 최댓값은 $5$이고,\n$x=-1$일 때 최솟값은 $-2(-1-1)^2+5=-3$이다.\n따라서 최댓값과 최솟값의 곱은 $5\\cdot(-3)=-15$이다.",
    "questionPlan": {
      "reason": "제한된 구간에서 위로 볼록한 이차함수의 최댓값과 최솟값의 곱을 구하는 순수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변형으로 꼭짓점 최댓값 5와 경계 최솟값 -3을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 함수 $y=-2x^2+4x+3$의 구간 $[-1, 2]$ 최대·최소의 곱 $-15$를 묻는다.",
    "primaryMethod": "$y=-2(x-1)^2+5$로 변형하여 꼭짓점 $x=1$이 구간에 포함됨을 확인한다.",
    "decisiveStep": "최댓값 $5$와 끝점 $x=-1$의 최솟값 $-3$을 곱해 $-15$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 나눗셈",
    "tags": [
      "다항식의 나눗셈",
      "일차식으로 나눈 몫과 나머지"
    ],
    "content": "다항식 $p(x)=2x^3-4x^2+2x+5$를 $2x-2$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(2)+R$의 값은? [4.2점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$p(x)=2x^3-4x^2+2x+5=2x(x^2-2x+1)+5=2x(x-1)^2+5=(2x-2)(x^2-x)+5$\n따라서 몫은 $Q(x)=x^2-x$, 나머지는 $R=5$이다.\n그러므로 $Q(2)=2^2-2=2$이고 $Q(2)+R=2+5=7$이다.",
    "questionPlan": {
      "reason": "삼차다항식을 일차식 2x-2로 나누어 몫 Q(x)와 나머지 R을 구하는 순수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 묶기로 $Q(x)=x^2-x$와 $R=5$를 구해 $Q(2)+R$을 계산하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫 $Q(x)=x^2-x$가 깔끔하게 떨어지도록 $p(x)=2x^3-4x^2+2x+5$를 구성했다.",
    "primaryMethod": "$p(x)=(2x-2)(x^2-x)+5$로 정리하여 $Q(x)=x^2-x$, $R=5$를 구한다.",
    "decisiveStep": "$Q(2)=2$, $R=5$에서 $Q(2)+R=7$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-139",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "나머지정리",
    "tags": [
      "나머지정리의 활용",
      "수의 나눗셈"
    ],
    "content": "$(2026-2)(2026^2+5)$를 $2025$로 나누었을 때의 나머지는? [4.2점]",
    "choices": [
      "$2015$",
      "$2016$",
      "$2017$",
      "$2018$",
      "$2019$"
    ],
    "answer": "⑤",
    "solution": "$x=2025$라 놓으면 $2026=x+1$이므로 주어진 수는\n$$(x+1-2)\\{(x+1)^2+5\\}=(x-1)(x^2+2x+6)$$\n다항식 $f(x)=(x-1)(x^2+2x+6)$을 $x$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 하면\n$$f(x)=xQ(x)+R$$\n$x=0$을 대입하면 $R=f(0)=(-1)\\cdot 6=-6$이다.\n여기에 $x=2025$를 대입하면\n$$(2026-2)(2026^2+5)=2025Q(2025)-6=2025\\{Q(2025)-1\\}+2019$$\n따라서 구하는 나머지는 $2019$이다.",
    "questionPlan": {
      "reason": "큰 수의 곱셈식을 문자 x=2025로 치환해 나머지정리로 나눗셈의 나머지를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치환식에서 $R=-6$을 구한 뒤 양의 나머지 $2025-6=2019$로 보정하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지가 음수 $-6$이 나와 $2025-6=2019$로 양의 나머지를 보정하도록 설계했다.",
    "primaryMethod": "$x=2025$로 치환하여 $(x-1)(x^2+2x+6)$을 $x$로 나눈 나머지 $-6$을 구한다.",
    "decisiveStep": "자연수 나눗셈의 나머지는 $0\\le r<2025$이므로 $2025-6=2019$로 보정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-142",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "category": "인수정리와 인수분해",
    "tags": [
      "인수정리",
      "조립제법"
    ],
    "content": "다항식 $p(x)=x^3+ax^2-3x-10$이 최고차항의 계수가 $1$이고 차수가 $1$ 이상인 두 실계수 다항식 $f(x), g(x)$의 곱으로 인수분해되고 $f(5)=0$일 때, $f(2)+g(2)$의 값은? (단, $a$는 상수이다.) [4.3점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$p(x)=f(x)g(x)$이고 $f(5)=0$이므로 $p(5)=0$이다.\n$$p(5)=5^3+a\\cdot 5^2-3\\cdot 5-10=125+25a-15-10=25a+100=0$$\n따라서 $a=-4$이다.\n$p(x)=x^3-4x^2-3x-10$을 $x-5$로 인수분해하면\n$$p(x)=(x-5)(x^2+x+2)$$\n여기서 이차식 $x^2+x+2$는 판별식이 $1^2-4\\cdot 2=-7<0$이므로 실수 범위에서 더 이상 인수분해되지 않는다.\n그러므로 $f(x)=x-5$, $g(x)=x^2+x+2$이고\n$$f(2)+g(2)=(2-5)+(2^2+2+2)=-3+8=5$$",
    "questionPlan": {
      "reason": "삼차식의 인수정리로 미정계수 a를 결정한 뒤 실수 범위 기약인수로 분해하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$p(5)=0$으로 $a=-4$를 구하고 $x^2+x+2$의 기약성을 확인해 $f(2)+g(2)$를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 이차식 $x^2+x+2$의 판별식 $D<0$으로 유일성을 확보하고 $f(2)+g(2)=5$를 묻는다.",
    "primaryMethod": "$p(5)=0$에서 $a=-4$를 구하고 $p(x)=(x-5)(x^2+x+2)$로 인수분해한다.",
    "decisiveStep": "$x^2+x+2$의 판별식 $D<0$을 확인해 $f(2)+g(2)=-3+8=5$를 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-147",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "category": "복소수",
    "tags": [
      "켤레복소수의 성질",
      "합답형"
    ],
    "content": "서로 다른 두 복소수 $z_1, z_2$에 대하여 다음 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{z_1}, \\overline{z_2}$는 각각 $z_1, z_2$의 켤레복소수이고, $i=\\sqrt{-1}$이다.) [4.6점]<br>&lt;보기&gt;<br>ㄱ. $z_1\\overline{z_1}=0$이면 $z_1=0$이다.<br>ㄴ. $z_1^2+z_2^2=0$이면 $z_1=0$이고 $z_2=0$이다.<br>ㄷ. $(z_1-\\overline{z_1})i$는 항상 실수이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$z_1=a+bi$ ($a, b$는 실수)라 하면 $\\overline{z_1}=a-bi$이다.\nㄱ. $z_1\\overline{z_1}=a^2+b^2=0$이고 $a, b$는 실수이므로 $a=0, b=0$, 즉 $z_1=0$이다. (참)\nㄴ. 반례로 $z_1=1$, $z_2=i$이면 $z_1^2+z_2^2=1^2+i^2=1-1=0$이지만 $z_1\\neq 0$, $z_2\\neq 0$이다. (거짓)\nㄷ. $(z_1-\\overline{z_1})i=(2bi)i=-2b$이고 $b$가 실수이므로 $-2b$는 항상 실수이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "켤레복소수의 곱, 복소수 제곱의 합, 차와 i의 곱의 실수 여부를 판별하는 합답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수를 $a+bi$로 두고 각 명제의 참·거짓 및 반례를 검증하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 회차와 겹치지 않는 3가지 켤레복소수 명제(ㄱ, ㄴ, ㄷ)로 참·거짓 판별을 구성했다.",
    "primaryMethod": "$z_1=a+bi$로 놓고 ㄱ($a^2+b^2=0$)과 ㄷ($-2b$)이 참임을 보인다.",
    "decisiveStep": "ㄴ에 대해 반례 $z_1=1, z_2=i$를 들어 거짓임을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "PARALLEL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-157",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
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
    "category": "음수의 제곱근과 판별식",
    "tags": [
      "음수의 제곱근 성질",
      "판별식"
    ],
    "content": "$0$이 아닌 두 실수 $a, b$에 대하여 $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$가 성립할 때, 다음 &lt;보기&gt;의 $x$에 대한 이차방정식 중 항상 서로 다른 두 실근을 갖는 것만을 있는 대로 고른 것은? [4.2점]<br>&lt;보기&gt;<br>ㄱ. $x^2+ax+b=0$<br>ㄴ. $x^2+ax-b=0$<br>ㄷ. $ax^2+bx+a=0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$0$이 아닌 두 실수 $a, b$에 대하여 $\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$가 성립하므로 $a<0$, $b<0$이다.\n각 이차방정식의 판별식을 $D$라 하면\nㄱ. $D=a^2-4b$에서 $a^2>0$, $-4b>0$이므로 $D>0$이다. (항상 서로 다른 두 실근)\nㄴ. $D=a^2+4b$는 $a=-1, b=-2$일 때 $D=1-8=-7<0$이므로 항상 서로 다른 두 실근을 갖지는 않는다.\nㄷ. $D=b^2-4a^2$은 $a=-2, b=-1$일 때 $D=1-16=-15<0$이므로 항상 서로 다른 두 실근을 갖지는 않는다.\n따라서 옳은 것은 ㄱ뿐이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 곱의 성질로 부호를 판정한 뒤 세 이차방정식의 판별식 부호를 조사하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a<0, b<0$에서 각 판별식 부호와 반례를 확인하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a<0, b<0$ 조건 하에서 ㄱ만 항상 $D>0$이 되고 ㄴ, ㄷ은 반례가 존재하도록 설계했다.",
    "primaryMethod": "$\\sqrt{a}\\sqrt{b}=-\\sqrt{ab}$ ($a,b\\neq 0$)에서 $a<0, b<0$임을 파악한다.",
    "decisiveStep": "ㄱ의 판별식 $a^2-4b>0$만 항상 성립하고 ㄴ, ㄷ은 반례가 있음을 보인다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
    "integrationPattern": "PARALLEL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.5,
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
    "category": "이차함수와 x축",
    "tags": [
      "이차함수와 x축의 위치 관계",
      "판별식"
    ],
    "content": "$x$에 대한 이차함수 $y=x^2-2(m+2)x+m^2+7m-5$의 그래프가 $x$축과 서로 다른 두 점에서 만나도록 하는 정수 $m$의 최댓값은? [3.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "이차함수 $y=x^2-2(m+2)x+m^2+7m-5$의 그래프가 $x$축과 서로 다른 두 점에서 만나려면 이차방정식 $x^2-2(m+2)x+m^2+7m-5=0$의 판별식 $D>0$이어야 한다.\n$$\\dfrac{D}{4}=(m+2)^2-(m^2+7m-5)>0$$\n$$m^2+4m+4-m^2-7m+5>0 \\implies -3m+9>0 \\implies m<3$$\n따라서 정수 $m$의 최댓값은 $2$이다.",
    "questionPlan": {
      "reason": "이차함수가 x축과 서로 다른 두 점에서 만날 조건을 판별식으로 구하는 순수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D/4>0$에서 $m^2$이 소거된 일차부등식을 푸는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 점 조건 $D/4>0$에서 $m<3$을 얻어 정수 최댓값 $2$를 구하게 했다.",
    "primaryMethod": "판별식 $D/4=(m+2)^2-(m^2+7m-5)>0$을 세운다.",
    "decisiveStep": "$-3m+9>0 \\implies m<3$에서 정수 최댓값 $2$를 구한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-166",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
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
    "category": "이차함수와 직선",
    "tags": [
      "이차함수와 직선의 접선",
      "판별식"
    ],
    "content": "이차함수 $y=x^2+(k+1)x+8$의 그래프와 직선 $y=3x-1$이 접하도록 하는 모든 실수 $k$의 값의 합은? [4.2점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "이차함수 $y=x^2+(k+1)x+8$과 직선 $y=3x-1$이 접하므로 이차방정식\n$$x^2+(k+1)x+8=3x-1 \\implies x^2+(k-2)x+9=0$$\n의 판별식 $D=0$이어야 한다.\n$$D=(k-2)^2-4\\cdot 1\\cdot 9=0 \\implies (k-2)^2=36$$\n따라서 $k-2=\\pm 6$이므로 $k=8$ 또는 $k=-4$이다.\n그러므로 모든 실수 $k$의 값의 합은 $8+(-4)=4$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선이 접할 조건 D=0으로 매개변수 k의 합을 구하는 순수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립이차방정식의 판별식 $(k-2)^2=36$을 풀어 두 실수 $k$의 합을 구하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수를 $k+1$로 두고 직선 $y=3x-1$과 접하는 모든 실수 $k$의 합 $4$를 묻는다.",
    "primaryMethod": "$x^2+(k-2)x+9=0$의 판별식 $D=(k-2)^2-36=0$을 세운다.",
    "decisiveStep": "$k=8$ 또는 $k=-4$를 구해 합 $4$를 계산한다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-169",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.8,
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
    "category": "복소수",
    "tags": [
      "z^2이 순허수가 되는 조건",
      "이차방정식"
    ],
    "content": "복소수 $z=x^2(1+i)-x(2-3i)-(3+4i)$에 대하여 $z^2$이 순허수가 되도록 하는 모든 실수 $x$의 값의 곱은? (단, $i=\\sqrt{-1}$) [4.8점]",
    "choices": [
      "$-\\dfrac{9}{10}$",
      "$-\\dfrac{7}{10}$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{7}{10}$",
      "$\\dfrac{9}{10}$"
    ],
    "answer": "②",
    "solution": "$z$를 실수부분과 허수부분으로 정리하면\n$$z=(x^2-2x-3)+(x^2+3x-4)i$$\n$z=a+bi$ ($a, b$는 실수)에 대하여 $z^2=(a^2-b^2)+2abi$가 순허수가 되려면 $a^2-b^2=0$이고 $ab\\neq 0$, 즉 $|a|=|b|\\neq 0$이어야 한다.\n(i) $x^2-2x-3=x^2+3x-4$일 때: $5x=1 \\implies x=\\dfrac{1}{5}$ (이때 $a=b\\neq 0$)\n(ii) $x^2-2x-3=-(x^2+3x-4)$일 때: $2x^2+x-7=0$\n이 방정식의 판별식은 $D=1^2-4\\cdot 2\\cdot(-7)=57>0$이고 두 근 모두 $x^2-2x-3=(x-3)(x+1)=0$의 해($3, -1$)가 아니므로 서로 다른 두 실근의 곱은 $-\\dfrac{7}{2}$이다.\n따라서 구하는 모든 실수 $x$의 값의 곱은 $\\dfrac{1}{5}\\cdot\\left(-\\dfrac{7}{2}\\right)=-\\dfrac{7}{10}$이다.",
    "questionPlan": {
      "reason": "이차식 계수의 복소수 z에 대하여 z^2이 순허수가 될 조건 |a|=|b|!=0을 푸는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a=b$와 $a=-b$ 두 경우로 나누어 각각의 실수 해의 곱을 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2$이 순허수인 조건을 $a=b$와 $a=-b$ 두 경우로 나누어 모든 실수 $x$의 곱 $-\\frac{7}{10}$을 구하게 했다.",
    "primaryMethod": "$z=(x^2-2x-3)+(x^2+3x-4)i$에서 $|\\text{Re}(z)|=|\\text{Im}(z)|\\neq 0$ 조건을 세운다.",
    "decisiveStep": "$x=\\frac{1}{5}$과 $2x^2+x-7=0$의 두 근의 곱 $-\\frac{7}{2}$을 곱해 $-\\frac{7}{10}$을 구한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [
      "COND_PURE_IMAGINARY"
    ],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-159",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "category": "복소수와 이차방정식",
    "tags": [
      "복소수가 서로 같을 조건",
      "근과 계수의 관계"
    ],
    "content": "등식 $(p+qi)^2=24i$를 만족시키는 두 실수 $p, q$에 대하여 $p, q$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식을 $x^2+ax+b=0$이라 할 때, $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$) [4.8점]",
    "choices": [
      "$144$",
      "$160$",
      "$176$",
      "$192$",
      "$208$"
    ],
    "answer": "④",
    "solution": "$(p+qi)^2=(p^2-q^2)+2pqi=24i$이므로 복소수가 서로 같을 조건에 의하여\n$$p^2-q^2=0, \\quad 2pq=24 \\implies pq=12$$\n$pq=12>0$이고 $p^2=q^2$이므로 $p=q$이다. 따라서 $p^2=12$, 즉 $p=q=2\\sqrt{3}$ 또는 $p=q=-2\\sqrt{3}$이다.\n$p, q$가 이차방정식 $x^2+ax+b=0$의 두 실근이므로 근과 계수의 관계에 의하여\n$$-a=p+q=\\pm 4\\sqrt{3}, \\quad b=pq=12$$\n따라서 $a^2+b^2=(\\pm 4\\sqrt{3})^2+12^2=48+144=192$이다.",
    "questionPlan": {
      "reason": "복소수 제곱 등식에서 두 실수 p, q의 관계를 찾고 근과 계수의 관계로 a^2+b^2을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "복소수 상등으로 $p=q=\\pm 2\\sqrt{3}$을 구한 뒤 $a^2+b^2$을 계산하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(p+qi)^2=24i$에서 $p=q=\\pm 2\\sqrt{3}$을 얻어 $a^2+b^2=192$를 구하도록 구성했다.",
    "primaryMethod": "$(p^2-q^2)+2pqi=24i$에서 $p^2=q^2$, $pq=12$를 구한다.",
    "decisiveStep": "$p+q=\\pm 4\\sqrt{3}$, $pq=12$로부터 $a^2+b^2=48+144=192$를 계산한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-163",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수와 근과 계수의 관계",
    "tags": [
      "근과 계수의 관계",
      "이차식의 최솟값"
    ],
    "content": "이차함수 $y=x^2-2(a-3)x-2a^2-1$의 그래프가 $x$축과 서로 다른 두 점 $(\\alpha, 0), (\\beta, 0)$에서 만날 때, $\\alpha^2+\\beta^2$의 최솟값은? (단, $a$는 실수이다.) [4.2점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2-2(a-3)x-2a^2-1=0$의 판별식을 $D$라 하면\n$$\\dfrac{D}{4}=(a-3)^2-(-2a^2-1)=3a^2-6a+10=3(a-1)^2+7>0$$\n이므로 모든 실수 $a$에 대하여 그래프는 $x$축과 서로 다른 두 점에서 만난다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=2(a-3)$, $\\alpha\\beta=-2a^2-1$이므로\n$$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=4(a-3)^2+2(2a^2+1)$$\n$$=8a^2-24a+38=8\\left(a-\\dfrac{3}{2}\\right)^2+20$$\n따라서 $a=\\dfrac{3}{2}$일 때 $\\alpha^2+\\beta^2$의 최솟값은 $20$이다.",
    "questionPlan": {
      "reason": "모든 실수 a에 대해 x축과 두 점에서 만나는 이차함수의 두 x절편 제곱합 최솟값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 $D/4>0$ 항등 성립 확인 후 $\\alpha^2+\\beta^2$을 완전제곱식으로 정리하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식이 모든 실수 $a$에 대해 양수가 되도록 설계해 $\\alpha^2+\\beta^2$의 최솟값 $20$을 엄밀히 구하게 했다.",
    "primaryMethod": "$D/4=3(a-1)^2+7>0$이 항상 성립함을 확인하고 근과 계수의 관계를 적용한다.",
    "decisiveStep": "$\\alpha^2+\\beta^2=8(a-\\frac{3}{2})^2+20$에서 최솟값 $20$을 구한다.",
    "crossConceptKeys": [
      "CC_ROOT_COEFFICIENT",
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수와 직선",
    "tags": [
      "이차함수와 직선의 교점",
      "차함수의 최댓값"
    ],
    "content": "실수 $a, b, m, n$에 대하여 이차함수 $f(x)=-2x^2+ax+b$의 그래프와 직선 $g(x)=mx+n$이 그림과 같이 $x$좌표가 $-1, 3$인 두 점에서 만난다. 이차함수 $h(x)=f(x)-g(x)$가 $x=\\alpha$에서 최댓값 $\\beta$를 가질 때, $\\alpha+\\beta$의 값은? [4.2점]<div class=\"q-figure\" style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 280 220\" width=\"280\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arr15\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#334155\"/></marker></defs><line x1=\"20\" y1=\"145\" x2=\"265\" y2=\"145\" stroke=\"#334155\" stroke-width=\"1.4\" marker-end=\"url(#arr15)\"/><line x1=\"110\" y1=\"210\" x2=\"110\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.4\" marker-end=\"url(#arr15)\"/><text x=\"260\" y=\"161\" font-size=\"12\" font-style=\"italic\" fill=\"#334155\">x</text><text x=\"97\" y=\"24\" font-size=\"12\" font-style=\"italic\" fill=\"#334155\">y</text><text x=\"97\" y=\"160\" font-size=\"11\" fill=\"#334155\">O</text><path d=\"M 45 195 Q 140 -55 235 195\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><line x1=\"40\" y1=\"150\" x2=\"245\" y2=\"82\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><circle cx=\"77\" cy=\"138\" r=\"3.4\" fill=\"#0f172a\"/><circle cx=\"197\" cy=\"98\" r=\"3.4\" fill=\"#0f172a\"/><line x1=\"77\" y1=\"138\" x2=\"77\" y2=\"145\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"3,2\"/><line x1=\"197\" y1=\"98\" x2=\"197\" y2=\"145\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"3,2\"/><text x=\"69\" y=\"160\" font-size=\"11\" fill=\"#0f172a\">-1</text><text x=\"193\" y=\"160\" font-size=\"11\" fill=\"#0f172a\">3</text><text x=\"200\" y=\"42\" font-size=\"11\" fill=\"#2563eb\">y=f(x)</text><text x=\"225\" y=\"75\" font-size=\"11\" fill=\"#dc2626\">y=g(x)</text></svg></div>",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "이차함수 $y=f(x)$와 직선 $y=g(x)$의 교점의 $x$좌표가 $-1$과 $3$이고 $f(x)$의 최고차항의 계수가 $-2$이므로\n$$h(x)=f(x)-g(x)=-2(x+1)(x-3)$$\n이를 완전제곱식으로 변형하면\n$$h(x)=-2(x^2-2x-3)=-2(x-1)^2+8$$\n따라서 $h(x)$는 $x=1$에서 최댓값 $8$을 가지므로 $\\alpha=1$, $\\beta=8$이다.\n그러므로 $\\alpha+\\beta=1+8=9$이다.",
    "questionPlan": {
      "reason": "이차함수와 직선의 교점이 x=-1, 3인 그래프를 SVG로 제시하고 차함수 최댓값을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교점으로부터 $h(x)=-2(x+1)(x-3)$을 세워 꼭짓점 좌표를 구하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수 $-2$와 교점 $x=-1, 3$ 그래프 SVG를 제시해 $\\alpha+\\beta=9$를 구하게 했다.",
    "primaryMethod": "두 교점 $-1, 3$과 계수 $-2$로 $h(x)=-2(x+1)(x-3)$을 세운다.",
    "decisiveStep": "$h(x)=-2(x-1)^2+8$에서 $\\alpha=1, \\beta=8$을 구해 $\\alpha+\\beta=9$를 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.0,
    "questionType": "단답형",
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
      "분수식의 세제곱 합"
    ],
    "content": "$x>0$이고 $x^2+\\dfrac{1}{x^2}=34$일 때, $x^3+\\dfrac{1}{x^3}$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$198$",
    "solution": "$\\left(x+\\dfrac{1}{x}\\right)^2=x^2+\\dfrac{1}{x^2}+2=34+2=36$\n$x>0$이므로 $x+\\dfrac{1}{x}>0$이고, 따라서 $x+\\dfrac{1}{x}=6$이다.\n그러므로\n$$x^3+\\dfrac{1}{x^3}=\\left(x+\\dfrac{1}{x}\\right)^3-3\\left(x+\\dfrac{1}{x}\\right)=6^3-3\\cdot 6=216-18=198$$",
    "questionPlan": {
      "reason": "양수 x의 제곱 역수합 34로부터 x+1/x를 거쳐 세제곱 역수합을 구하는 단답형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x+1/x=6$을 먼저 구한 뒤 세제곱 합 변형 공식을 적용하는 순수 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱 역수합 $34$에서 양수 조건으로 $x+\\frac{1}{x}=6$을 구해 $x^3+\\frac{1}{x^3}=198$을 계산하게 했다.",
    "primaryMethod": "$(x+\\frac{1}{x})^2=36$과 $x>0$에서 $x+\\frac{1}{x}=6$을 구한다.",
    "decisiveStep": "$6^3-3\\cdot 6=198$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-136",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.0,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱",
    "tags": [
      "복소수의 거듭제곱",
      "주기성"
    ],
    "content": "자연수 $n$에 대하여 $p(n)=\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{n+2}+\\left(\\dfrac{1-i}{\\sqrt{2}}\\right)^n$이라 하자. $p(n)=0$을 만족시키는 $40$ 이하의 자연수 $n$의 개수를 구하시오. (단, $i=\\sqrt{-1}$) [5점]",
    "choices": [],
    "answer": "$10$",
    "solution": "$\\alpha=\\dfrac{1+i}{\\sqrt{2}}$, $\\beta=\\dfrac{1-i}{\\sqrt{2}}$라 하면\n$$\\alpha^2=\\dfrac{2i}{2}=i, \\quad \\alpha\\beta=\\dfrac{1-i^2}{2}=1 \\implies \\beta=\\dfrac{1}{\\alpha}$$\n따라서\n$$p(n)=\\alpha^{n+2}+\\dfrac{1}{\\alpha^n}=\\dfrac{\\alpha^{2n+2}+1}{\\alpha^n}=\\dfrac{(\\alpha^2)^{n+1}+1}{\\alpha^n}=\\dfrac{i^{n+1}+1}{\\alpha^n}$$\n그러므로 $p(n)=0$이 되려면 $i^{n+1}=-1$이어야 한다.\n$i^{n+1}=-1$이 성립하는 것은 $n+1=4k-2$, 즉 $n=4k-3$ ($k$는 자연수)일 때이다.\n$4k-3\\le 40 \\implies 4k\\le 43 \\implies k\\le 10$이므로 구하는 자연수 $n$의 개수는 $10$이다.",
    "questionPlan": {
      "reason": "서로 켤레이자 역수 관계인 복소수의 거듭제곱 합 p(n)=0 조건을 만족하는 자연수 개수를 구하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\beta=1/\\alpha$, $\\alpha^2=i$를 이용해 $p(n)=0 \\iff i^{n+1}=-1$로 환원하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 켤레인 복소수 $\\frac{1\\pm i}{\\sqrt{2}}$의 역수 관계를 이용해 $i^{n+1}=-1$ 조건을 도출하게 했다.",
    "primaryMethod": "$\\beta=1/\\alpha$와 $\\alpha^2=i$를 이용해 $p(n)=\\frac{i^{n+1}+1}{\\alpha^n}$으로 정리한다.",
    "decisiveStep": "$i^{n+1}=-1 \\iff n=4k-3\\le 40$에서 $10$개를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.8,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수의 그래프",
    "tags": [
      "직선 y=t와의 교점 개수",
      "교점 제외 범위"
    ],
    "content": "좌표평면에서 직선 $y=t$가 두 이차함수 $y=x^2+2$, $y=-x^2+4x+3$의 그래프와 만날 때, 서로 다른 교점의 개수가 $4$가 되도록 하는 모든 실수 $t$의 값의 범위를 구하시오. [5.8점]",
    "choices": [],
    "answer": "$2<t<\\dfrac{9}{2}-\\sqrt{6}$ 또는 $\\dfrac{9}{2}-\\sqrt{6}<t<\\dfrac{9}{2}+\\sqrt{6}$ 또는 $\\dfrac{9}{2}+\\sqrt{6}<t<7$",
    "solution": "직선 $y=t$가 아래로 볼록한 이차함수 $y=x^2+2$와 서로 다른 두 점에서 만나려면 $t>2$이어야 하고,\n위로 볼록한 이차함수 $y=-x^2+4x+3=-(x-2)^2+7$과 서로 다른 두 점에서 만나려면 $t<7$이어야 한다.\n따라서 $2<t<7$일 때 각 포물선과 $2$개씩 만날 수 있으나, 두 포물선이 만나는 교점의 $y$좌표에서는 전체 교점의 개수가 $3$개가 된다.\n두 이차함수의 교점의 $x$좌표는 $x^2+2=-x^2+4x+3 \\implies 2x^2-4x-1=0$에서\n$$x=\\dfrac{2\\pm\\sqrt{6}}{2}=1\\pm\\dfrac{\\sqrt{6}}{2}$$\n이때의 $y$좌표는\n$$y=x^2+2=\\left(1\\pm\\dfrac{\\sqrt{6}}{2}\\right)^2+2=\\dfrac{5}{2}\\pm\\sqrt{6}+2=\\dfrac{9}{2}\\pm\\sqrt{6}$$\n두 값 $\\dfrac{9}{2}-\\sqrt{6}\\approx 2.05$, $\\dfrac{9}{2}+\\sqrt{6}\\approx 6.95$는 모두 $2<t<7$에 포함된다.\n따라서 구하는 $t$의 값의 범위는\n$2<t<\\dfrac{9}{2}-\\sqrt{6}$ 또는 $\\dfrac{9}{2}-\\sqrt{6}<t<\\dfrac{9}{2}+\\sqrt{6}$ 또는 $\\dfrac{9}{2}+\\sqrt{6}<t<7$이다.",
    "questionPlan": {
      "reason": "수평선 y=t가 두 이차함수 그래프와 만나는 서로 다른 교점이 4개가 되는 t의 범위를 구하는 고난도 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 꼭짓점 사이 범위 $2<t<7$에서 두 포물선 교점의 $y$좌표 $9/2\\pm\\sqrt{6}$을 제외하는 수식 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선 교점의 $y$좌표가 모두 $(2,7)$ 안에 들어가는 $y=x^2+2, y=-x^2+4x+3$으로 재설계했다.",
    "primaryMethod": "두 포물선과 각각 $2$점씩 만나는 범위 $2<t<7$을 구한다.",
    "decisiveStep": "두 포물선의 교점 $y=\\frac{9}{2}\\pm\\sqrt{6}$을 제외하여 세 구간으로 답을 쓴다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 12.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "나머지정리와 복소수",
    "tags": [
      "서술형",
      "실계수 삼차다항식",
      "허근 대입"
    ],
    "content": "모든 항의 계수가 실수인 삼차다항식 $f(x)$가 다음 조건을 만족시킨다.<br>(가) $f\\left(\\dfrac{-1+\\sqrt{3}i}{2}\\right)=2+6\\sqrt{3}i$<br>(나) 다항식 $f(x)-2x-5$를 $x$, $x-1$, $x-2$로 각각 나누었을 때의 나머지는 모두 같다.<br>$f(x)$를 $x+2$로 나누었을 때의 나머지를 구하는 과정을 서술하시오. (단, $i=\\sqrt{-1}$이다.) [12점]",
    "choices": [],
    "answer": "$-52$",
    "solution": "조건 (나)에서 다항식 $f(x)-2x-5$를 $x$, $x-1$, $x-2$로 나눈 나머지를 모두 $k$ ($k$는 실수)라 하면 $f(x)$가 삼차다항식이므로 최고차항의 계수 $a$ ($a\\neq 0$)에 대하여\n$$f(x)-2x-5=ax(x-1)(x-2)+k$$\n$$f(x)=a(x^3-3x^2+2x)+2x+5+k$$\n$\\omega=\\dfrac{-1+\\sqrt{3}i}{2}$라 하면 $\\omega^2+\\omega+1=0$, $\\omega^3=1$이므로\n$$\\omega^3-3\\omega^2+2\\omega=1-3(-\\omega-1)+2\\omega=4+5\\omega$$\n또 조건 (가)의 우변은 $\\sqrt{3}i=2\\omega+1$이므로\n$$2+6\\sqrt{3}i=2+6(2\\omega+1)=8+12\\omega$$\n따라서 $f(\\omega)=a(4+5\\omega)+2\\omega+5+k=(4a+5+k)+(5a+2)\\omega=8+12\\omega$이다.\n$a, k$는 실수이고 $\\omega$는 허수이므로 복소수가 서로 같을 조건에 의하여\n$$5a+2=12 \\implies a=2$$\n$$4a+5+k=8 \\implies 8+5+k=8 \\implies k=-5$$\n그러므로 $f(x)=2x(x-1)(x-2)+2x$이고, $x+2$로 나누었을 때의 나머지는\n$$f(-2)=2(-2)(-3)(-4)+2(-2)=-48-4=-52$$",
    "questionPlan": {
      "reason": "나머지정리로 삼차식 형태를 세운 뒤 허근 w 대입과 복소수 상등으로 계수를 결정하는 최고난도 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\omega^2+\\omega+1=0$을 이용해 $f(\\omega)$를 $1$차식으로 줄인 뒤 실계수 상등을 적용하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지가 같은 일차인수들을 $x, x-1, x-2$로 바꾸고 $f(\\omega)=2+6\\sqrt{3}i$로 계수를 결정하게 했다.",
    "primaryMethod": "$f(x)=ax(x-1)(x-2)+2x+5+k$로 두고 $\\omega^2+\\omega+1=0$으로 $f(\\omega)$를 정리한다.",
    "decisiveStep": "복소수 상등으로 $a=2, k=-5$를 구해 $f(-2)=-52$를 계산한다.",
    "crossConceptKeys": [
      "CC_COMPLEX_EQUALITY"
    ],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 12.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수",
    "tags": [
      "서술형",
      "방정식의 실근 개수",
      "이차함수의 꼭짓점"
    ],
    "content": "최고차항의 계수가 $1$인 이차함수 $f(x)$가 있다. $x$에 대한 방정식<br>$$f(x)\\left(f(x)+\\dfrac{1}{4}f(t)\\right)=0$$<br>의 서로 다른 실근의 개수가 $3$이 되도록 하는 모든 실수 $t$의 값이 $-1, 9$일 때, $f(8)$의 값을 구하는 과정을 서술하시오. [12점]",
    "choices": [],
    "answer": "$11$",
    "solution": "주어진 방정식은 $f(x)=0$ 또는 $f(x)=-\\dfrac{1}{4}f(t)$이다.\n서로 다른 실근의 개수가 $3$이 되려면 $f(x)=0$이 서로 다른 두 실근을 가져야 하므로 $f(x)=(x-p)^2-m$ ($m>0$, 최솟값 $-m$)으로 놓을 수 있다.\n만약 $f(t)=0$이면 두 방정식이 모두 $f(x)=0$이 되어 서로 다른 실근이 $2$개뿐이므로 $f(t)\\neq 0$이어야 한다.\n따라서 $f(x)=-\\dfrac{1}{4}f(t)$가 $f(x)=0$과 다른 실근 $1$개(중근)를 가져야 전체 실근이 $3$개가 된다.\n즉, $-\\dfrac{1}{4}f(t)$가 $f(x)$의 최솟값 $-m$과 같아야 하므로\n$$-\\dfrac{1}{4}f(t)=-m \\implies f(t)=4m$$\n이 방정식 $(t-p)^2-m=4m$, 즉 $(t-p)^2=5m$의 두 실근이 $t=-1, 9$이므로\n$$p=\\dfrac{-1+9}{2}=4, \\quad (9-4)^2=5m \\implies 5m=25 \\implies m=5$$\n따라서 $f(x)=(x-4)^2-5$이므로\n$$f(8)=(8-4)^2-5=16-5=11$$",
    "questionPlan": {
      "reason": "이차함수 합성형 곱 방정식의 서로 다른 실근 개수가 3이 되는 t 값으로 f(x)를 결정하는 최고난도 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$-\\frac{1}{4}f(t)$가 꼭짓점의 최솟값 $-m$과 일치해야 중근 $1$개가 추가됨을 밝히는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비율 계수 $\\frac{1}{4}$과 $t=-1, 9$를 설정해 꼭짓점 대칭성으로 $f(x)=(x-4)^2-5$를 구하게 했다.",
    "primaryMethod": "$f(t)=0$이면 실근이 $2$개뿐이므로 $-\\frac{1}{4}f(t)=-m$일 때만 실근이 $3$개가 됨을 밝힌다.",
    "decisiveStep": "대칭축 $p=4$와 $(9-4)^2=5m$에서 $m=5$를 구해 $f(8)=11$을 계산한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASEWORK",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-168",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  }
];
