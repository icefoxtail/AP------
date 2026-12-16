window.examTitle = "26_순천고_1학기_기말_고1_유사4";
window.examDisplayTitle = "2026 순천고 1학기 기말고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_순천고_1학기_기말_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1final/26_순천고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    5,
    4,
    5,
    1,
    2,
    2,
    3,
    2,
    1,
    1,
    3,
    4,
    5,
    3,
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
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "경우의 수",
    "tags": [
      "약수의 개수",
      "소인수분해",
      "배수 조건"
    ],
    "content": "$5400$의 양의 약수 중에서 $12$의 배수가 아닌 $6$의 배수의 개수는? [3.4점]",
    "choices": [
      "$6$",
      "$8$",
      "$9$",
      "$12$",
      "$18$"
    ],
    "answer": "③",
    "solution": "$5400=2^3\\times 3^3\\times 5^2$이다.\n$6$의 배수이면서 $12$의 배수가 아니려면 소인수 $2$의 지수는 반드시 $1$이어야 하고, $3$의 지수는 $1, 2, 3$ 중 하나, $5$의 지수는 $0, 1, 2$ 중 하나여야 한다.\n따라서 구하는 약수의 개수는 $1\\times 3\\times 3=9$이다.",
    "questionPlan": {
      "reason": "순수 수식·자연수 약수 개수 문항으로 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소인수분해 기반 지수 경우의 수 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소인수분해 후 특정 소인수의 지수를 고정하여 약수의 개수를 세는 기본 확인 문항이다.",
    "primaryMethod": "5400을 소인수분해한 뒤 6의 배수이면서 12의 배수가 아닌 조건을 만족하는 지수 조합의 수를 곱의 법칙으로 구한다.",
    "decisiveStep": "$2$의 지수가 $1$로 고정됨을 파악하여 $1\\times 3\\times 3=9$를 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISIBILITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-186",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬",
    "tags": [
      "이차정사각행렬",
      "행렬의 곱셈",
      "성분 비교"
    ],
    "content": "두 이차정사각행렬 $A$, $B$에 대하여 $B=\\begin{pmatrix}1&-1\\\\2&3\\end{pmatrix}$, $AB=\\begin{pmatrix}5&5\\\\1&-6\\end{pmatrix}$일 때, 행렬 $A$의 모든 성분의 합은? [3.4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$라 하면\n$AB=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\begin{pmatrix}1&-1\\\\2&3\\end{pmatrix}=\\begin{pmatrix}a+2b&-a+3b\\\\c+2d&-c+3d\\end{pmatrix}=\\begin{pmatrix}5&5\\\\1&-6\\end{pmatrix}$\n$a+2b=5,\\ -a+3b=5$에서 $5b=10$이므로 $b=2,\\ a=1$이다.\n$c+2d=1,\\ -c+3d=-6$에서 $5d=-5$이므로 $d=-1,\\ c=3$이다.\n따라서 행렬 $A$의 모든 성분의 합은 $1+2+3+(-1)=5$이다.",
    "questionPlan": {
      "reason": "순수 행렬 연산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "성분 비교 연립일차방정식 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬의 곱셈을 전개하여 미지 행렬 A의 성분을 연립방정식으로 구하는 확인 문항이다.",
    "primaryMethod": "행렬 A의 성분을 문자로 두고 AB의 성분 비교로 연립일차방정식을 풀어 모든 성분의 합을 구한다.",
    "decisiveStep": "성분 비교 연립방정식을 풀어 a, b, c, d를 확정하는 단계",
    "crossConceptKeys": [
      "CC_SYSTEM_OF_LINEAR_EQ"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-201",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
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
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "조합",
    "tags": [
      "조합",
      "적어도 조건",
      "경우의 수"
    ],
    "content": "남학생 $4$명과 여학생 $6$명 중에서 대표 $3$명을 뽑을 때, 여학생이 적어도 $2$명 포함되도록 뽑는 경우의 수는? [3.5점]",
    "choices": [
      "$50$",
      "$60$",
      "$70$",
      "$80$",
      "$90$"
    ],
    "answer": "④",
    "solution": "여학생이 적어도 $2$명 포함되는 경우는 다음과 같다.\n(i) 여학생 $2$명, 남학생 $1$명을 뽑는 경우: ${}_6\\mathrm{C}_2\\times {}_4\\mathrm{C}_1=15\\times 4=60$\n(ii) 여학생 $3$명을 뽑는 경우: ${}_6\\mathrm{C}_3=20$\n따라서 구하는 경우의 수는 $60+20=80$이다.",
    "questionPlan": {
      "reason": "순수 조합 경우의 수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "경우 나누기 조합 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여학생이 적어도 2명인 경우를 2가지로 나누어 조합으로 계산하는 기본 확인 문항이다.",
    "primaryMethod": "여학생 2명·남학생 1명인 경우와 여학생 3명인 경우로 나누어 조합의 수의 합을 구한다.",
    "decisiveStep": "${}_6\\mathrm{C}_2\\times {}_4\\mathrm{C}_1+{}_6\\mathrm{C}_3=60+20=80$을 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AT_LEAST"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "행렬",
    "tags": [
      "행렬의 성분",
      "조건부 정의"
    ],
    "content": "이차정사각행렬 $A$의 $(i, j)$ 성분 $a_{ij}$를 $a_{ij}=\\begin{cases}i^2+j&(i<j)\\\\2i-j&(i\\ge j)\\end{cases}$ ($i=1, 2,\\ j=1, 2$)라 할 때, $a_{12}a_{21}-a_{11}a_{22}$의 값은? [3.6점]",
    "choices": [
      "$-1$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$i=1, 2,\\ j=1, 2$에 대하여 각 성분을 구하면\n$a_{11}=2(1)-1=1$, $a_{12}=1^2+2=3$,\n$a_{21}=2(2)-1=3$, $a_{22}=2(2)-2=2$이다.\n따라서 $a_{12}a_{21}-a_{11}a_{22}=3\\times 3-1\\times 2=7$이다.",
    "questionPlan": {
      "reason": "순수 행렬 성분 계산 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "행과 열 인덱스 조건별 대입 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 인덱스 대소 조건에 따라 2x2 행렬의 네 성분을 구해 식의 값을 계산하는 기본 문항이다.",
    "primaryMethod": "i와 j의 대소 관계에 맞는 식에 1, 2를 대입하여 네 성분을 구한 뒤 식의 값을 계산한다.",
    "decisiveStep": "$a_{11}=1, a_{12}=3, a_{21}=3, a_{22}=2$를 구해 $3\\times 3-1\\times 2=7$을 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-198",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "순열",
    "tags": [
      "순열의 수",
      "방정식"
    ],
    "content": "$4$ 이상인 자연수 $n$에 대하여 ${}_n\\mathrm{P}_3-3\\times {}_{n-1}\\mathrm{P}_2=60$을 만족시키는 $n$의 값은? [3.7점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "${}_n\\mathrm{P}_3-3\\times {}_{n-1}\\mathrm{P}_2=n(n-1)(n-2)-3(n-1)(n-2)=(n-1)(n-2)(n-3)$이다.\n$(n-1)(n-2)(n-3)=60=5\\times 4\\times 3$이므로\n$n-1=5$에서 $n=6$이다.",
    "questionPlan": {
      "reason": "순수 순열 수식 방정식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통인수 묶기 및 연속 자연수 곱 분해",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열식을 공통인수로 묶어 연속한 세 자연수의 곱으로 정리해 n을 구하는 확인 문항이다.",
    "primaryMethod": "순열의 정의로 전개한 뒤 공통인수 (n-1)(n-2)로 묶어 연속한 세 자연수의 곱이 60이 되는 n을 구한다.",
    "decisiveStep": "$(n-1)(n-2)(n-3)=5\\times 4\\times 3$으로 인수 분해하여 $n=6$을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-188",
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬",
    "tags": [
      "행렬의 활용",
      "행렬의 곱셈"
    ],
    "content": "아래 표는 어느 카페의 두 지점 A, B에서 판매하는 아메리카노와 라떼 $1$잔의 가격(단위: 천 원)을 나타낸 것이다. A 지점과 B 지점에서 각각 아메리카노 $2$잔과 라떼 $3$잔을 주문할 때, A 지점과 B 지점의 총 주문 금액을 차례로 $(1, 1)$ 성분과 $(1, 2)$ 성분으로 하는 $1\\times 2$ 행렬을 행렬의 곱으로 바르게 나타낸 것은? [3.8점]<div class='question-table-wrap'><table class='question-table'><thead><tr><th></th><th>A 지점</th><th>B 지점</th></tr></thead><tbody><tr><th>아메리카노</th><td>3</td><td>4</td></tr><tr><th>라떼</th><td>4</td><td>5</td></tr></tbody></table></div>",
    "choices": [
      "$\\begin{pmatrix}3&2\\end{pmatrix}\\begin{pmatrix}3&4\\\\4&5\\end{pmatrix}$",
      "$\\begin{pmatrix}2&3\\end{pmatrix}\\begin{pmatrix}3&4\\\\4&5\\end{pmatrix}$",
      "$\\begin{pmatrix}2&3\\end{pmatrix}\\begin{pmatrix}3&4\\\\5&4\\end{pmatrix}$",
      "$\\begin{pmatrix}3&4\\\\4&5\\end{pmatrix}\\begin{pmatrix}2\\\\3\\end{pmatrix}$",
      "$\\begin{pmatrix}3&4\\\\5&4\\end{pmatrix}\\begin{pmatrix}2\\\\3\\end{pmatrix}$"
    ],
    "answer": "②",
    "solution": "A 지점의 총 주문 금액은 $2\\times 3+3\\times 4$, B 지점의 총 주문 금액은 $2\\times 4+3\\times 5$이다.\n이를 차례로 $(1, 1)$ 성분과 $(1, 2)$ 성분으로 하는 $1\\times 2$ 행렬은\n$\\begin{pmatrix}2\\times 3+3\\times 4 & 2\\times 4+3\\times 5\\end{pmatrix}=\\begin{pmatrix}2&3\\end{pmatrix}\\begin{pmatrix}3&4\\\\4&5\\end{pmatrix}$이다.",
    "questionPlan": {
      "reason": "표 기반 행렬의 곱셈 표현 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "주문 금액 내적식과 1x2 행렬곱 대응",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지점의 동일 수량 주문 금액을 1x2 행렬의 곱으로 정확히 대응시키는 확인 문항이다.",
    "primaryMethod": "각 지점의 아메리카노와 라떼 주문 금액 합을 행벡터와 가격 행렬의 곱으로 대응시킨다.",
    "decisiveStep": "결과가 $1\\times 2$ 행렬이 되도록 $\\begin{pmatrix}2&3\\end{pmatrix}$을 왼쪽에 배치하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-201",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-EQUATION_APPLICATION",
    "conceptClusterKey": "H22-C-06-EQUATION_APPLICATION",
    "category": "여러 가지 방정식",
    "tags": [
      "삼차방정식",
      "근과 계수의 관계"
    ],
    "content": "삼차방정식 $x^3-2x^2-3x+2=0$의 세 근을 $\\alpha, \\beta, \\gamma$라 할 때, $\\dfrac{1}{\\alpha+\\beta}+\\dfrac{1}{\\beta+\\gamma}+\\dfrac{1}{\\gamma+\\alpha}$의 값은? [4점]",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$",
      "$-\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta+\\gamma=2$, $\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=-3$, $\\alpha\\beta\\gamma=-2$이다.\n$\\alpha+\\beta=2-\\gamma$, $\\beta+\\gamma=2-\\alpha$, $\\gamma+\\alpha=2-\\beta$이므로\n$(2-\\alpha)(2-\\beta)(2-\\gamma)=2^3-2(2)^2-3(2)+2=-4$이다.\n또 $(2-\\alpha)(2-\\beta)+(2-\\beta)(2-\\gamma)+(2-\\gamma)(2-\\alpha)=12-4(\\alpha+\\beta+\\gamma)+(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)=12-8-3=1$이다.\n따라서 $\\dfrac{1}{\\alpha+\\beta}+\\dfrac{1}{\\beta+\\gamma}+\\dfrac{1}{\\gamma+\\alpha}=\\dfrac{1}{-4}=-\\dfrac{1}{4}$이다.",
    "questionPlan": {
      "reason": "순수 삼차방정식 근과 계수의 관계 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭식 변형 및 근과 계수의 관계 적용",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 근의 합을 이용해 두 근의 합을 단일 근의 차로 바꾸어 분수식의 합을 계산하는 확인 문항이다.",
    "primaryMethod": "α+β=2-γ로 치환한 뒤 통분하여 (2-α)(2-β)(2-γ)와 두 개씩 곱의 합을 근과 계수의 관계로 구한다.",
    "decisiveStep": "$(2-\\alpha)(2-\\beta)(2-\\gamma)=-4$와 분자 합 $1$을 구해 $-\\dfrac{1}{4}$을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-176",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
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
      "삼차방정식의 허근",
      "오메가 성질",
      "주기성"
    ],
    "content": "이차방정식 $x^2+x+1=0$의 한 허근을 $\\omega$라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{\\omega}$는 $\\omega$의 켤레복소수이다.) [4점]<div class='note-box'>ㄱ. $\\dfrac{\\omega}{1+\\omega^2}+\\dfrac{\\overline{\\omega}}{1+\\overline{\\omega}^2}=-1$<br>ㄴ. $(1+\\omega^2)^3+(1+\\overline{\\omega}^2)^3=-2$<br>ㄷ. $1+\\omega^2+\\omega^4+\\cdots+\\omega^{4048}=0$</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$\\omega$는 $x^2+x+1=0$의 허근이므로 $\\omega^2+\\omega+1=0$, $\\omega^3=1$이고, $\\overline{\\omega}$도 근이므로 $\\overline{\\omega}^2+\\overline{\\omega}+1=0$, $\\overline{\\omega}^3=1$이다.\nㄱ. $1+\\omega^2=-\\omega$, $1+\\overline{\\omega}^2=-\\overline{\\omega}$이므로 $\\dfrac{\\omega}{-\\omega}+\\dfrac{\\overline{\\omega}}{-\\overline{\\omega}}=-1-1=-2$이다. (거짓)\nㄴ. $(1+\\omega^2)^3+(1+\\overline{\\omega}^2)^3=(-\\omega)^3+(-\\overline{\\omega})^3=-\\omega^3-\\overline{\\omega}^3=-1-1=-2$이다. (참)\nㄷ. $\\omega^3=1$이므로 $1+\\omega^2+\\omega^4=1+\\omega^2+\\omega=0$이다. 항의 개수가 $2025$개이고 $2025=3\\times 675$이므로 전체 합은 $0$이다. (참)\n따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "순수 허근 오메가 성질 판별 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차식 변형 및 주기 3 합 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x^2+x+1=0의 허근과 켤레복소수의 성질 및 주기성을 종합 판별하는 확인 문항이다.",
    "primaryMethod": "ω²+ω+1=0과 ω³=1을 이용해 ㄱ, ㄴ의 식을 단순화하고 ㄷ의 짝수 지수 합을 3개씩 묶어 판정한다.",
    "decisiveStep": "ㄷ에서 지수가 짝수인 항 $2025$개가 $3$개씩 $1+\\omega^2+\\omega=0$으로 소거됨을 파악하는 단계",
    "crossConceptKeys": [
      "CC_PERIODICITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "연립일차부등식",
      "실생활 활용"
    ],
    "content": "두 합금 A, B 각각의 $100\\,\\mathrm{g}$에 포함된 구리와 아연의 양은 표와 같다. 두 합금 A, B를 합하여 $200\\,\\mathrm{g}$을 녹여 구리가 $96\\,\\mathrm{g}$ 이상, 아연이 $98\\,\\mathrm{g}$ 이상 포함된 새로운 합금을 만들려고 할 때, 필요한 합금 A의 양의 최댓값과 최솟값의 합은? [4.1점]<div class='question-table-wrap'><table class='question-table'><thead><tr><th></th><th>구리</th><th>아연</th></tr></thead><tbody><tr><th>합금 A ($100\\,\\mathrm{g}$)</th><td>$60\\,\\mathrm{g}$</td><td>$40\\,\\mathrm{g}$</td></tr><tr><th>합금 B ($100\\,\\mathrm{g}$)</th><td>$30\\,\\mathrm{g}$</td><td>$70\\,\\mathrm{g}$</td></tr></tbody></table></div>",
    "choices": [
      "$240\\,\\mathrm{g}$",
      "$260\\,\\mathrm{g}$",
      "$280\\,\\mathrm{g}$",
      "$300\\,\\mathrm{g}$",
      "$320\\,\\mathrm{g}$"
    ],
    "answer": "②",
    "solution": "합금 A의 양을 $x\\,\\mathrm{g}$이라 하면 합금 B의 양은 $(200-x)\\,\\mathrm{g}$이다.\n구리의 양이 $96\\,\\mathrm{g}$ 이상이므로 $\\dfrac{60}{100}x+\\dfrac{30}{100}(200-x)\\ge 96$, 즉 $0.3x+60\\ge 96$에서 $x\\ge 120$이다.\n아연의 양이 $98\\,\\mathrm{g}$ 이상이므로 $\\dfrac{40}{100}x+\\dfrac{70}{100}(200-x)\\ge 98$, 즉 $-0.3x+140\\ge 98$에서 $x\\le 140$이다.\n따라서 $120\\le x\\le 140$이므로 최댓값과 최솟값의 합은 $140+120=260\\,\\mathrm{g}$이다.",
    "questionPlan": {
      "reason": "표 기반 연립일차부등식 활용 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 성분 부등식 연립 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 혼합물 조건을 연립일차부등식으로 세워 미지수의 최대·최소 합을 구하는 확인 문항이다.",
    "primaryMethod": "합금 A의 양을 x g, B의 양을 (200-x) g으로 두고 구리와 아연의 최소 함량 조건을 연립일차부등식으로 푼다.",
    "decisiveStep": "$120\\le x\\le 140$ 범위를 구하여 최댓값과 최솟값의 합 $260\\,\\mathrm{g}$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-178",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "연립일차부등식",
      "정수해 조건"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}3x+7>5x-1\\\\2x-a\\le 4x+2\\end{cases}$를 만족시키는 정수 $x$가 오직 $3$개 존재할 때, 이를 만족시키는 모든 정수 $a$의 값의 합은? [4.2점]",
    "choices": [
      "$-7$",
      "$-5$",
      "$-3$",
      "$-1$",
      "$1$"
    ],
    "answer": "①",
    "solution": "첫째 부등식 $3x+7>5x-1$에서 $2x<8$이므로 $x<4$이다.\n둘째 부등식 $2x-a\\le 4x+2$에서 $2x\\ge -a-2$이므로 $x\\ge \\dfrac{-a-2}{2}$이다.\n연립부등식을 만족시키는 정수 $x$가 오직 $3$개 존재하려면 그 정수는 $1, 2, 3$이어야 한다.\n따라서 $0<\\dfrac{-a-2}{2}\\le 1$이어야 하므로\n$0<-a-2\\le 2 \\Rightarrow 2<-a\\le 4 \\Rightarrow -4\\le a<-2$이다.\n이를 만족시키는 정수 $a$는 $-4, -3$이므로 그 합은 $-4+(-3)=-7$이다.",
    "questionPlan": {
      "reason": "순수 연립일차부등식 정수해 개수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "경계 부등식 등호 판별 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수해가 3개가 되도록 하는 하한 경계의 등호 포함 여부를 정확히 판별하는 확인 문항이다.",
    "primaryMethod": "두 부등식을 각각 x에 대해 정리한 뒤 정수해가 1, 2, 3이 되도록 하한 경계 범위를 세워 정수 a를 구한다.",
    "decisiveStep": "$0<\\dfrac{-a-2}{2}\\le 1$에서 등호 포함 여부를 가려 $-4\\le a<-2$를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_COUNT",
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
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
    "category": "이차함수",
    "tags": [
      "이차함수와 직선",
      "이차함수의 최대최소"
    ],
    "content": "최고차항의 계수가 $a$ ($a>0$)인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, $f(3)$의 값은? [4.3점]<div class='note-box'>(가) 직선 $y=-ax+5$와 함수 $y=f(x)$의 그래프가 만나는 두 점의 $x$좌표는 $-1$과 $2$이다.<br>(나) $0\\le x\\le 4$에서 $f(x)$의 최댓값과 최솟값의 차는 $27$이다.</div>",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "①",
    "solution": "조건 (가)에 의하여 $f(x)-(-ax+5)=a(x+1)(x-2)$이므로\n$f(x)=a(x^2-x-2)-ax+5=ax^2-2ax-2a+5=a(x-1)^2-3a+5$이다.\n$a>0$이므로 $0\\le x\\le 4$에서 최솟값은 $x=1$일 때 $f(1)=-3a+5$이고,\n최댓값은 대칭축 $x=1$에서 더 먼 $x=4$일 때 $f(4)=6a+5$이다.\n조건 (나)에서 $(6a+5)-(-3a+5)=9a=27$이므로 $a=3$이다.\n따라서 $f(x)=3(x+1)(x-2)-3x+5$이므로 $f(3)=3\\times 4\\times 1-9+5=8$이다.",
    "questionPlan": {
      "reason": "순수 이차함수와 직선 교점 및 최대최소 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리 식 작성 및 대칭축 기준 최대최소 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과의 교점 조건으로 이차함수 식을 세우고 제한 범위에서의 최대·최소 차로 계수를 결정하는 확인 문항이다.",
    "primaryMethod": "f(x)-(-ax+5)=a(x+1)(x-2)로 식을 세운 뒤 완전제곱식으로 변형해 구간 [0,4]의 최대·최소 차에서 a를 구한다.",
    "decisiveStep": "$f(x)=a(x-1)^2-3a+5$의 대칭축 $x=1$을 구해 $f(4)-f(1)=9a=27$을 푸는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_MAX_MIN"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "조합",
    "tags": [
      "조합",
      "크기 순서 자연수",
      "짝수 조건"
    ],
    "content": "$1$부터 $8$까지의 자연수가 하나씩 적혀 있는 $8$장의 카드 중에서 서로 다른 $3$장의 카드를 뽑아 세 자리 자연수를 만들 때, 백의 자리의 수, 십의 자리의 수, 일의 자리의 수가 이 순서대로 커지는 짝수의 개수는? [4.4점]",
    "choices": [
      "$28$",
      "$30$",
      "$34$",
      "$36$",
      "$42$"
    ],
    "answer": "③",
    "solution": "세 자리 자연수가 짝수이고 (백의 자리) $<$ (십의 자리) $<$ (일의 자리)이므로 일의 자리의 수는 $2, 4, 6, 8$ 중 하나여야 한다.\n일의 자리의 수에 따라 백의 자리와 십의 자리의 수를 정하는 경우의 수는 다음과 같다.\n(i) 일의 자리가 $2$일 때: $1$개 중 $2$개를 뽑을 수 없으므로 $0$개\n(ii) 일의 자리가 $4$일 때: $1, 2, 3$ 중 $2$개를 뽑으면 크기 순으로 정해지므로 ${}_3\\mathrm{C}_2=3$개\n(iii) 일의 자리가 $6$일 때: $1, 2, 3, 4, 5$ 중 $2$개를 뽑으므로 ${}_5\\mathrm{C}_2=10$개\n(iv) 일의 자리가 $8$일 때: $1$부터 $7$까지 중 $2$개를 뽑으므로 ${}_7\\mathrm{C}_2=21$개\n따라서 구하는 짝수의 개수는 $3+10+21=34$이다.",
    "questionPlan": {
      "reason": "순수 조합 자연수 개수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "일의 자리 짝수 분류 후 조합 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일의 자리 짝수 조건을 기준으로 경우를 나누어 크기 순서가 정해진 조합의 수를 구하는 확인 문항이다.",
    "primaryMethod": "일의 자리 숫자가 2, 4, 6, 8인 경우로 나누어 각각 그보다 작은 수들 중에서 2개를 택하는 조합의 수를 더한다.",
    "decisiveStep": "크기 순서가 고정되어 있으므로 ${}_3\\mathrm{C}_2+{}_5\\mathrm{C}_2+{}_7\\mathrm{C}_2=34$로 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EVEN_NUMBER",
      "COND_ORDERING"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "연립이차부등식",
      "해의 조건"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}(x+a)(x-9)<0\\\\ (x-a)(x-4)\\ge 0\\end{cases}$의 해가 $4\\le x<9$가 되도록 하는 정수 $a$의 개수는? [4.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "해가 $4\\le x<9$가 되려면 첫째 부등식의 해가 $-a<x<9$이면서 $-a<4$, 즉 $a>-4$이어야 한다.\n또한 $a>4$이면 둘째 부등식의 해가 $x\\le 4$ 또는 $x\\ge a$가 되어 해가 $4\\le x<9$가 될 수 없고, $a=4$이면 $(x-4)^2\\ge 0$의 해가 모든 실수이므로 연립부등식의 해는 $-4<x<9$가 되어 성립하지 않는다.\n따라서 $a<4$이어야 하고 이때 둘째 부등식의 해는 $x\\le a$ 또는 $x\\ge 4$이다.\n공통부분이 $4\\le x<9$가 되려면 $-a<x<9$와 $x\\le a$의 공통부분이 없어야 하므로 $a\\le -a$, 즉 $a\\le 0$이어야 한다.\n그러므로 $-4<a\\le 0$이고 정수 $a$는 $-3, -2, -1, 0$의 $4$개이다.",
    "questionPlan": {
      "reason": "순수 연립이차부등식 해 조건 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직선 경계 비교 및 범위 도출",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립이차부등식의 해가 특정 구간이 되도록 두 경계의 대소와 등호 조건을 판별하는 확인 문항이다.",
    "primaryMethod": "각 이차부등식의 해를 구한 뒤 a의 범위를 나누어 수직선 위에서 공통부분이 4<=x<9가 되는 조건을 찾는다.",
    "decisiveStep": "$-a<4$와 $a\\le -a$ 조건을 결합해 $-4<a\\le 0$을 도출하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-178",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "순열",
    "tags": [
      "순열",
      "이웃 조건",
      "이웃하지 않는 순열"
    ],
    "content": "세 팀 A, B, C를 포함한 서로 다른 $7$개의 공연 팀 중에서 A, B, C를 포함하여 서로 다른 $5$개의 팀을 뽑아 공연 순서를 정할 때, A와 B는 연달아 공연하고 C는 A, B 어느 팀과도 연달아 공연하지 않도록 순서를 정하는 경우의 수는? [4.6점]",
    "choices": [
      "$48$",
      "$72$",
      "$96$",
      "$120$",
      "$144$"
    ],
    "answer": "⑤",
    "solution": "A, B, C를 제외한 나머지 $4$개의 팀 중에서 $2$개의 팀을 뽑는 경우의 수는 ${}_4\\mathrm{C}_2=6$이다.\nA와 B를 하나로 묶어 나머지 $2$개의 팀과 일렬로 나열하는 경우의 수는 $2!\\times 3!=12$이다.\n이웃하게 묶인 A, B 묶음과 나머지 $2$개의 팀 사이 및 양 끝의 $4$자리 중 A, B 묶음의 양옆 $2$자리를 제외한 나머지 $2$자리 중 하나에 C를 배치하면 되므로 그 경우의 수는 $2$이다.\n따라서 구하는 경우의 수는 $6\\times 12\\times 2=144$이다.",
    "questionPlan": {
      "reason": "순수 순열·조합 경우의 수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이웃 묶음 배열 후 비인접 자리 배치",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이웃하는 두 팀을 묶어 배열한 뒤 특정 팀이 묶음과 이웃하지 않도록 빈자리에 배치하는 확인 문항이다.",
    "primaryMethod": "나머지 2팀을 조합으로 뽑은 뒤 A, B를 한 묶음으로 나열하고 C를 A, B 묶음 양옆을 제외한 자리에 배치한다.",
    "decisiveStep": "C가 들어갈 수 있는 자리가 $4$자리 중 $2$자리임을 파악해 $6\\times 12\\times 2=144$를 계산하는 단계",
    "crossConceptKeys": [
      "CC_COMBINATION_FIRST"
    ],
    "conditionKeys": [
      "COND_ADJACENT",
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-196",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "이차부등식",
      "정수해 개수"
    ],
    "content": "$x$에 대한 이차부등식 $x^2-(n+2)x+2n\\le 0$을 만족시키는 정수 $x$가 $2$개 이상 $4$개 이하가 되도록 하는 모든 자연수 $n$의 값의 합은? [4.7점]",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "③",
    "solution": "$x^2-(n+2)x+2n=(x-2)(x-n)\\le 0$이다.\n(i) $n=1$일 때: $1\\le x\\le 2$이므로 정수 $x$는 $1, 2$로 $2$개이다. (성립)\n(ii) $n=2$일 때: $(x-2)^2\\le 0$이므로 정수 $x$는 $2$로 $1$개이다. (불성립)\n(iii) $n\\ge 3$일 때: $2\\le x\\le n$이므로 정수 $x$의 개수는 $n-1$개이다.\n$2\\le n-1\\le 4$에서 $3\\le n\\le 5$이므로 $n=3, 4, 5$이다.\n따라서 구하는 모든 자연수 $n$의 값의 합은 $1+3+4+5=13$이다.",
    "questionPlan": {
      "reason": "순수 이차부등식 정수해 개수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n=1, n=2, n>=3 케이스 분류 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 후 경계값 2와의 대소에 따라 n=1, n=2, n>=3으로 나누어 정수해 개수를 세는 확인 문항이다.",
    "primaryMethod": "부등식을 (x-2)(x-n)<=0으로 인수분해한 뒤 n<2, n=2, n>2인 경우로 나누어 정수해가 2~4개인 자연수 n을 찾는다.",
    "decisiveStep": "$n=1$일 때 $1\\le x\\le 2$로 정수해가 $2$개 성립함을 빠뜨리지 않고 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_COUNT",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "category": "이차함수",
    "tags": [
      "이차함수의 최대최소",
      "축의 위치 분류"
    ],
    "content": "$0\\le x\\le 4$에서 이차함수 $y=x^2-2ax+a^2+1$의 최댓값과 최솟값의 합이 $22$가 되도록 하는 모든 실수 $a$의 값의 곱은? [4.8점]",
    "choices": [
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$"
    ],
    "answer": "④",
    "solution": "$y=(x-a)^2+1$의 그래프는 아래로 볼록하고 대칭축은 $x=a$이다.\n(i) $a<0$일 때: 최솟값은 $x=0$에서 $a^2+1$, 최댓값은 $x=4$에서 $(4-a)^2+1$이다.\n$(a^2+1)+((a-4)^2+1)=22 \\Rightarrow 2a^2-8a+18=22 \\Rightarrow a^2-4a-2=0$\n$a<0$이므로 $a=2-\\sqrt{6}$이다.\n(ii) $0\\le a\\le 2$일 때: 최솟값은 $x=a$에서 $1$, 최댓값은 $x=4$에서 $(4-a)^2+1$이다.\n$1+(4-a)^2+1=22 \\Rightarrow (4-a)^2=20 \\Rightarrow a=4\\pm 2\\sqrt{5}$로 $0\\le a\\le 2$에 속하지 않는다.\n(iii) $2<a\\le 4$일 때: 최솟값은 $x=a$에서 $1$, 최댓값은 $x=0$에서 $a^2+1$이다.\n$1+a^2+1=22 \\Rightarrow a^2=20 \\Rightarrow a=\\pm 2\\sqrt{5}$로 $2<a\\le 4$에 속하지 않는다.\n(iv) $a>4$일 때: 최솟값은 $x=4$에서 $(a-4)^2+1$, 최댓값은 $x=0$에서 $a^2+1$이다.\n$a^2-4a-2=0$에서 $a>4$이므로 $a=2+\\sqrt{6}$이다.\n따라서 모든 실수 $a$의 값의 곱은 $(2-\\sqrt{6})(2+\\sqrt{6})=4-6=-2$이다.",
    "questionPlan": {
      "reason": "순수 이차함수 축 위치 분류 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4개 구간 케이스 분류 및 부등식 적합성 판별",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 x=a의 위치에 따라 4가지 구간으로 나누어 최대·최소 합 조건을 푸는 심화 문항이다.",
    "primaryMethod": "완전제곱식 y=(x-a)²+1의 대칭축 x=a가 구간 [0,4]에 대해 놓이는 4가지 경우로 나누어 해의 적합성을 판별한다.",
    "decisiveStep": "각 구간에서 구한 해 중 $a<0$과 $a>4$ 범위 조건을 만족하는 $2-\\sqrt{6},\\ 2+\\sqrt{6}$만 선택하는 단계",
    "crossConceptKeys": [
      "CC_CASE_ANALYSIS"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 3,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "여러 가지 부등식",
    "tags": [
      "절댓값 부등식",
      "정수해 합"
    ],
    "content": "서답형 1. 부등식 $|2x-1|+|x+2|\\le 8$을 만족시키는 모든 정수 $x$의 값의 합을 구하시오. [3점]",
    "choices": [],
    "answer": "$-3$",
    "solution": "(i) $x<-2$일 때: $-(2x-1)-(x+2)\\le 8 \\Rightarrow -3x-1\\le 8 \\Rightarrow x\\ge -3$이므로 $-3\\le x<-2$\n(ii) $-2\\le x<\\dfrac{1}{2}$일 때: $-(2x-1)+(x+2)\\le 8 \\Rightarrow -x+3\\le 8 \\Rightarrow x\\ge -5$이므로 $-2\\le x<\\dfrac{1}{2}$\n(iii) $x\\ge \\dfrac{1}{2}$일 때: $(2x-1)+(x+2)\\le 8 \\Rightarrow 3x+1\\le 8 \\Rightarrow x\\le \\dfrac{7}{3}$이므로 $\\dfrac{1}{2}\\le x\\le \\dfrac{7}{3}$\n(i)~(iii)에서 해는 $-3\\le x\\le \\dfrac{7}{3}$이다.\n만족시키는 정수 $x$는 $-3, -2, -1, 0, 1, 2$이므로 그 합은 $-3$이다.",
    "questionPlan": {
      "reason": "순수 절댓값 일차부등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "절댓값 안이 0이 되는 x=-2, 1/2 기준 3구간 분류",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 다른 두 절댓값 기호를 포함한 부등식을 3구간으로 나누어 정수해의 합을 구하는 확인 문항이다.",
    "primaryMethod": "x=-2와 x=1/2를 경계로 3구간으로 나누어 부등식을 푼 뒤 정수 x의 합을 구한다.",
    "decisiveStep": "해 $-3\\le x\\le \\dfrac{7}{3}$에서 정수 $-3, -2, -1, 0, 1, 2$의 합 $-3$을 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ABSOLUTE_VALUE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "여러 가지 방정식",
    "tags": [
      "연립이차방정식",
      "대칭식",
      "직사각형"
    ],
    "content": "서답형 2. 둘레의 길이가 $28$이고 대각선의 길이가 $10$인 직사각형에서 가로의 길이가 세로의 길이보다 길 때, 가로의 길이와 세로의 길이의 차를 구하시오. [3점]",
    "choices": [],
    "answer": "$2$",
    "solution": "직사각형의 가로의 길이를 $x$, 세로의 길이를 $y$ ($x>y>0$)라 하면\n둘레의 길이가 $28$이므로 $2(x+y)=28 \\Rightarrow x+y=14$이고,\n대각선의 길이가 $10$이므로 $x^2+y^2=10^2=100$이다.\n$(x+y)^2=x^2+y^2+2xy$에서 $196=100+2xy \\Rightarrow 2xy=96$이다.\n따라서 $(x-y)^2=x^2+y^2-2xy=100-96=4$이고 $x>y$이므로 $x-y=2$이다.",
    "questionPlan": {
      "reason": "순수 연립방정식·직사각형 활용 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈공식 변형으로 x-y 직접 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형의 둘레와 대각선 조건을 연립방정식으로 세워 두 변의 차를 구하는 확인 문항이다.",
    "primaryMethod": "x+y=14와 x²+y²=100으로부터 2xy=96을 구한 뒤 (x-y)²=x²+y²-2xy를 이용해 x-y를 구한다.",
    "decisiveStep": "$(x-y)^2=100-96=4$에서 $x>y$ 조건으로 $x-y=2$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-174",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "여러 가지 부등식",
    "tags": [
      "이차부등식",
      "그래프 해석"
    ],
    "content": "서답형 3. 두 이차함수 $y=f(x)$, $y=g(x)$에 대하여 아래로 볼록한 포물선 $y=f(x)$는 $x$축과 두 점 $(1, 0)$, $(5, 0)$에서 만나고, 위로 볼록한 포물선 $y=g(x)$는 $y=f(x)$와 두 점 $(-1, f(-1))$, $(5, 0)$에서 만나며 $-1<x<5$에서 $g(x)>f(x)$이다. 부등식 $0<f(x)<g(x)$를 만족시키는 정수 $x$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$0$",
    "solution": "주어진 두 근과 포물선의 방향에서 $f(x)>0$을 만족시키는 $x$의 값의 범위는 $x<1$ 또는 $x>5$이다.\n또 $f(x)<g(x)$를 만족시키는 $x$의 값의 범위는 $-1<x<5$이다.\n따라서 연립부등식 $0<f(x)<g(x)$의 해는 두 범위의 공통부분인 $-1<x<1$이다.\n이를 만족시키는 정수 $x$의 값은 $0$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 함수의 교점과 부등식이 성립하는 구간이 명시되어 있다."
    },
    "solutionPlan": {
      "reason": "그래프 구간 판독 기반 연립부등식 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 그래프에서 부등호 방향에 따른 x의 범위를 읽어 연립부등식의 정수해를 구하는 확인 문항이다.",
    "primaryMethod": "그래프에서 f(x)>0인 구간과 f(x)<g(x)인 구간을 각각 읽어 공통범위 -1<x<1의 정수를 구한다.",
    "decisiveStep": "($x<1$ 또는 $x>5$)와 $-1<x<5$의 공통부분이 $-1<x<1$임을 찾는 단계",
    "crossConceptKeys": [
      "CC_GRAPH_INTERPRETATION"
    ],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-180",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차함수",
    "tags": [
      "이차함수의 최대최소",
      "실생활 활용"
    ],
    "content": "서답형 4. 원가가 $600$원인 빵을 $800$원에 팔면 하루에 $300$개가 팔리고, 판매 가격을 $20$원 올릴 때마다 하루에 $15$개씩 덜 팔린다고 한다. 하루의 이익이 최대가 될 때의 하루 판매량을 구하시오. [5점]",
    "choices": [],
    "answer": "$225$개",
    "solution": "판매 가격을 $20x$원 올렸다고 하면, $1$개당 이익은 $(800+20x-600)=(200+20x)$원이고 하루 판매량은 $(300-15x)$개이다.\n하루의 이익을 $y$원이라 하면\n$y=(200+20x)(300-15x)=300(10+x)(20-x)=-300(x^2-10x-200)=-300(x-5)^2+67500$\n$0\\le x<20$에서 $x=5$일 때 하루의 이익이 최대이다.\n따라서 이때의 하루 판매량은 $300-15\\times 5=225$개이다.",
    "questionPlan": {
      "reason": "순수 이차함수 최대이익 활용 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차식 완전제곱식 변형 후 판매량 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이익을 이차함수로 세워 최댓값일 때의 인상 횟수를 구한 뒤 판매량을 구하는 확인 문항이다.",
    "primaryMethod": "가격 인상 횟수를 x로 두고 (개당 이익)×(판매량) 이차함수의 최댓값 조건에서 x=5를 구해 판매량을 계산한다.",
    "decisiveStep": "$x=5$일 때 최대 이익임을 구해 판매량 $300-15\\times 5=225$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "conceptClusterKey": "H22-C-06-SYSTEM_OF_EQUATIONS",
    "category": "여러 가지 방정식",
    "tags": [
      "연립이차방정식",
      "인수분해형",
      "최댓값"
    ],
    "content": "서답형 5. 연립방정식 $\\begin{cases}x^2-3xy+2y^2=0\\\\x^2+xy+y^2=21\\end{cases}$의 해 중 $x>0,\\ y>0$인 모든 순서쌍 $(x, y)$에 대하여 $x+y$의 최댓값을 구하는 과정과 정답을 서술하시오. [6점]",
    "choices": [],
    "answer": "$2\\sqrt{7}$",
    "solution": "첫째 방정식 $x^2-3xy+2y^2=0$을 인수분해하면 $(x-y)(x-2y)=0$이므로 $x=y$ 또는 $x=2y$이다.\n(i) $x=y$일 때: 둘째 방정식에 대입하면 $y^2+y^2+y^2=21 \\Rightarrow 3y^2=21 \\Rightarrow y^2=7$이다.\n$x>0,\\ y>0$이므로 $x=\\sqrt{7},\\ y=\\sqrt{7}$이고 이때 $x+y=2\\sqrt{7}$이다.\n(ii) $x=2y$일 때: 둘째 방정식에 대입하면 $4y^2+2y^2+y^2=21 \\Rightarrow 7y^2=21 \\Rightarrow y^2=3$이다.\n$x>0,\\ y>0$이므로 $x=2\\sqrt{3},\\ y=\\sqrt{3}$이고 이때 $x+y=3\\sqrt{3}$이다.\n$(2\\sqrt{7})^2=28$, $(3\\sqrt{3})^2=27$이므로 $2\\sqrt{7}>3\\sqrt{3}$이다.\n따라서 구하는 $x+y$의 최댓값은 $2\\sqrt{7}$이다.",
    "questionPlan": {
      "reason": "순수 연립이차방정식 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 후 2경우 대입 및 제곱 대소비교",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차동차식을 인수분해하여 두 경우의 양수해를 모두 구한 뒤 무리수 합의 대소를 비교하는 심화 서술형 문항이다.",
    "primaryMethod": "첫째 식을 (x-y)(x-2y)=0으로 인수분해해 둘째 식에 대입하여 두 양수해에서 x+y를 구하고 대소를 비교한다.",
    "decisiveStep": "$2\\sqrt{7}=\\sqrt{28}$과 $3\\sqrt{3}=\\sqrt{27}$의 대소를 비교해 최댓값 $2\\sqrt{7}$을 확정하는 단계",
    "crossConceptKeys": [
      "CC_RADICAL_COMPARISON"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-174",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_DIRECT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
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
    "category": "다항식",
    "tags": [
      "다항식의 나눗셈",
      "인수정리",
      "정수근"
    ],
    "content": "서답형 6. 최고차항의 계수가 $1$인 다항식 $f(x)$가 다음 두 조건을 만족시킨다. [7점]<div class='note-box'>(가) 다항식 $f(x)$를 다항식 $g(x)$로 나눈 몫과 나머지는 모두 $g(x)-x^2$이다.<br>(나) 방정식 $f(x)=0$은 서로 다른 세 정수근 $5, \\alpha, \\beta$를 가진다.</div>$\\alpha, \\beta$의 값을 구하는 과정과 정답을 서술하시오. (단, $\\alpha>\\beta$)",
    "choices": [],
    "answer": "$\\alpha=31,\\ \\beta=-6$",
    "solution": "조건 (가)에서 나머지 $g(x)-x^2$의 차수는 $g(x)$의 차수보다 작아야 하고, 조건 (나)에서 $f(x)=0$이 서로 다른 세 근을 가지므로 $f(x)$는 삼차식이다.\n$f(x)=g(x)\\{g(x)-x^2\\}+\\{g(x)-x^2\\}=\\{g(x)+1\\}\\{g(x)-x^2\\}$에서 $g(x)-x^2$의 차수가 $g(x)$의 차수보다 작으려면 $g(x)=x^2+ax+b$ 꼴의 이차식이어야 한다.\n이때 $f(x)=(x^2+ax+b+1)(ax+b)$이고 $f(x)$의 최고차항의 계수가 $1$이므로 $a=1$이다.\n따라서 $f(x)=(x+b)(x^2+x+b+1)$이다.\n조건 (나)에서 $f(5)=0$이므로 다음 두 경우로 나뉜다.\n(i) $5+b=0$, 즉 $b=-5$일 때: $x^2+x-4=0$의 판별식 $D=1+16=17$이 제곱수가 아니므로 정수근을 갖지 않는다.\n(ii) $5^2+5+b+1=0$, 즉 $b=-31$일 때: $f(x)=(x-31)(x^2+x-30)=(x-31)(x-5)(x+6)$이 되어 서로 다른 세 정수근 $5, 31, -6$을 가진다.\n따라서 $\\alpha>\\beta$이므로 $\\alpha=31,\\ \\beta=-6$이다.",
    "questionPlan": {
      "reason": "순수 다항식 나눗셈·정수근 추론 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "차수 추론 후 인수분해 및 정수근 판별",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지 차수 조건으로 g(x)의 차수와 최고차항을 추론하고 정수근 조건으로 b를 유일 결정하는 심화 서술형 문항이다.",
    "primaryMethod": "나머지의 차수 조건에서 g(x)=x²+ax+b임을 구하고 f(x)의 최고차항 계수 1에서 a=1을 확정한 뒤 f(5)=0의 두 경우 중 정수근 조건을 만족하는 경우를 찾는다.",
    "decisiveStep": "$b=-5$일 때 $x^2+x-4=0$이 정수근을 갖지 않음을 배제하고 $b=-31$을 유일 결정하는 단계",
    "crossConceptKeys": [
      "CC_INTEGER_ROOTS"
    ],
    "conditionKeys": [
      "COND_DEGREE_ORDER",
      "COND_INTEGER_ROOTS"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-143",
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
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "조합",
    "tags": [
      "조합",
      "분배 경우의 수",
      "중복 회피"
    ],
    "content": "서답형 7. 서로 다른 종류의 책 $4$권과 같은 종류의 공책 $2$권을 $5$명의 학생에게 나누어 주려고 한다. 아무것도 받지 못하는 학생이 없도록 책과 공책을 나누어 주는 경우의 수를 다음 물음의 조건에 따라 구하는 과정과 정답을 서술하시오. [총 7점]<div class='note-box'>(1) $1$명의 학생이 공책 $2$권을 받는 경우 [2점]<br>(2) $1$명의 학생이 책 $1$권과 공책 $1$권을 받는 경우 [2점]<br>(3) $1$명의 학생이 책 $2$권을 받는 경우 [3점]</div>",
    "choices": [],
    "answer": "(1) $120$, (2) $480$, (3) $360$",
    "solution": "총 물건이 $6$개이고 학생이 $5$명이므로 아무것도 받지 못하는 학생이 없으려면 $1$명의 학생만 $2$개를 받고 나머지 $4$명의 학생은 $1$개씩 받아야 한다.\n(1) 공책 $2$권을 받을 학생 $1$명을 고르는 경우의 수는 ${}_5\\mathrm{C}_1=5$이고, 나머지 $4$명의 학생에게 서로 다른 책 $4$권을 $1$권씩 나누어 주는 경우의 수는 $4!=24$이다. 따라서 $5\\times 24=120$이다.\n(2) 책 $1$권과 공책 $1$권을 받을 학생 $1$명을 고르고 그 학생이 받을 책 $1$권을 고르는 경우의 수는 ${}_5\\mathrm{C}_1\\times {}_4\\mathrm{C}_1=20$이다. 남은 $4$명의 학생 중 남은 공책 $1$권을 받을 학생을 정하는 경우의 수는 ${}_4\\mathrm{C}_1=4$이고, 남은 $3$명에게 남은 책 $3$권을 나누어 주는 경우의 수는 $3!=6$이다. 따라서 $20\\times 4\\times 6=480$이다.\n(3) 책 $2$권을 받을 학생 $1$명을 고르고 그 학생이 받을 책 $2$권을 고르는 경우의 수는 ${}_5\\mathrm{C}_1\\times {}_4\\mathrm{C}_2=5\\times 6=30$이다. 남은 $4$명 중 남은 책 $2$권을 $1$권씩 받을 $2$명을 정해 나누어 주는 경우의 수는 ${}_4\\mathrm{P}_2=12$이고, 나머지 $2$명에게 같은 공책 $1$권씩 나누어 주는 경우의 수는 $1$이다. 따라서 $30\\times 12\\times 1=360$이다.",
    "questionPlan": {
      "reason": "순수 분할·분배 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "유형별 단계 곱의 법칙 서술",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 물건과 같은 물건을 섞어 빈 학생 없이 분배하는 세 가지 유형을 순열·조합으로 정밀 계산하는 심화 서술형 문항이다.",
    "primaryMethod": "6개 물건을 5명에게 나누어 줄 때 2개를 받는 1명과 그 물건 조합을 먼저 결정한 뒤 남은 학생들에게 서로 다른 책과 같은 공책을 분배한다.",
    "decisiveStep": "같은 공책은 구별하지 않고 받는 학생만 정하면 되므로 (1) $120$, (2) $480$, (3) $360$으로 각각 계산하는 단계",
    "crossConceptKeys": [
      "CC_PERMUTATION_COMBINATION_MIX"
    ],
    "conditionKeys": [
      "COND_NON_EMPTY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-196",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  }
];
