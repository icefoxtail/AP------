window.examTitle = "25_효천고_2학기_기말_고1_유사4";
window.examDisplayTitle = "2025 효천고 2학기 기말고사 고1 수학 유사4";
window.examMeta = {
  "stem": "25_효천고_2학기_기말_고1_유사4",
  "sourceArchiveFile": "original/high/h1/2final/25_효천고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    4,
    1,
    3,
    5,
    2,
    4,
    1,
    5,
    2,
    3,
    5,
    1,
    4,
    2,
    3,
    5,
    1,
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "명제와 거짓 판정",
    "tags": [
      "공통수학2",
      "명제",
      "조건",
      "거짓인 명제"
    ],
    "content": "다음 &lt;보기&gt;의 문장 중 거짓인 명제만을 있는 대로 고른 것은? [3.1점]<br>&lt;보기&gt;<br>ㄱ. $x^2-4=0$<br>ㄴ. 모든 소수는 홀수이다.<br>ㄷ. $18$은 $6$의 배수이다.<br>ㄹ. 어떤 실수 $x$에 대하여 $x^2+2<0$이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "ㄱ. $x$의 값에 따라 참·거짓이 달라지는 조건이므로 명제가 아니다.\nㄴ. 소수 $2$는 짝수이므로 거짓인 명제이다.\nㄷ. $18=6\\times 3$이므로 참인 명제이다.\nㄹ. 모든 실수 $x$에 대하여 $x^2+2\\ge 2>0$이므로 거짓인 명제이다.\n따라서 거짓인 명제는 ㄴ, ㄹ이다.",
    "questionPlan": {
      "reason": "조건과 명제를 구분한 뒤 거짓인 명제만 고르는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기 문장의 명제 여부 및 참·거짓 판정으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "명제인지 아닌지와 참·거짓을 구분해 거짓인 명제만 골라내는 문항이다.",
    "primaryMethod": "ㄱ이 자유변수 조건임을 제외하고 ㄴ의 반례($2$)와 ㄹ의 불능($x^2+2\\ge 2$)으로 거짓인 명제를 고른다.",
    "decisiveStep": "조건인 ㄱ을 명제에서 제외하고 거짓인 명제 ㄴ, ㄹ을 구별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PROPOSITION_DEF"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-244",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION_BASIC",
    "category": "서로 같은 함수",
    "tags": [
      "공통수학2",
      "함수",
      "서로 같은 함수"
    ],
    "content": "정의역이 $\\{-1, 2\\}$인 두 함수 $f(x)=x^2+x+a$, $g(x)=bx+1$에 대하여 $f=g$일 때, 두 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [3.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$f=g$이므로 정의역의 모든 원소에서 함숫값이 같아야 한다.\n$f(-1)=g(-1)$에서 $1-1+a=-b+1 \\implies a+b=1$\n$f(2)=g(2)$에서 $4+2+a=2b+1 \\implies a-2b=-5$\n두 식을 연립하여 빼면 $3b=6$에서 $b=2$, $a=-1$이다.\n따라서 $a^2+b^2=(-1)^2+2^2=5$이다.",
    "questionPlan": {
      "reason": "두 함수에 각각 미지수가 있을 때 정의역 원소 대입으로 연립방정식을 푸는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(-1)=g(-1)$과 $f(2)=g(2)$ 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 함수 $f, g$에 각각 미정계수 $a, b$가 포함되어 연립일차방정식을 풀어야 하는 문항이다.",
    "primaryMethod": "정의역의 두 원소 $-1, 2$를 양 함수에 대입해 $a+b=1, a-2b=-5$를 연립한다.",
    "decisiveStep": "식 모양이 달라도 정의역 위에서 함숫값이 같음을 이용해 $a, b$의 연립방정식을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EQUAL_FUNCTIONS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-251",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "합성함수의 미정계수",
    "tags": [
      "공통수학2",
      "함수",
      "합성함수"
    ],
    "content": "두 함수 $f(x)=3x-2$, $g(x)=x^2+a$에 대하여 $(f\\circ g)(2)=(g\\circ f)(2)$일 때, 상수 $a$의 값은? [3.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$(f\\circ g)(2)=f(g(2))=f(4+a)=3(4+a)-2=3a+10$이고,\n$(g\\circ f)(2)=g(f(2))=g(4)=16+a$이다.\n두 값이 같으므로 $3a+10=16+a \\implies 2a=6$에서 $a=3$이다.",
    "questionPlan": {
      "reason": "합성순서에 따른 두 함숫값이 같을 조건으로 상수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(g(2))$와 $g(f(2))$ 계산 및 일차방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 합 계산에서 벗어나 $(f\\circ g)(2)=(g\\circ f)(2)$ 방정식으로 미정계수 $a$를 구하는 문항이다.",
    "primaryMethod": "$g(2)=4+a$와 $f(2)=4$를 각각 대입해 $3a+10=16+a$를 푼다.",
    "decisiveStep": "합성 순서에 따라 $3a+10$과 $16+a$를 정확히 계산해 등식을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COMPOSITION_EQ"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-07-FUNCTION_INVERSE",
    "category": "일차함수와 역함숫값",
    "tags": [
      "공통수학2",
      "일차함수",
      "역함수"
    ],
    "content": "일차함수 $f(x)=ax+b$의 그래프가 점 $(1, -2)$를 지나고 $f^{-1}(7)=4$일 때, $f(2)$의 값은? (단, $a, b$는 상수) [3.4점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "점 $(1, -2)$를 지나므로 $f(1)=a+b=-2$이다.\n또한 $f^{-1}(7)=4$에서 $f(4)=4a+b=7$이다.\n두 식을 연립하여 빼면 $3a=9$이므로 $a=3$이고 $b=-5$이다.\n따라서 $f(x)=3x-5$이므로 $f(2)=3(2)-5=1$이다.",
    "questionPlan": {
      "reason": "정점과 역함숫값 조건을 연립해 일차함수를 구하고 함숫값을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연립방정식 풀이 및 $f(2)$ 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 조건 $f^{-1}(7)=4$를 $f(4)=7$로 바꾸어 연립일차방정식을 푸는 문항이다.",
    "primaryMethod": "$f(1)=-2$와 $f(4)=7$을 연립해 $f(x)=3x-5$를 구한 뒤 $f(2)$를 계산한다.",
    "decisiveStep": "$f^{-1}(7)=4$를 $f(4)=7$로 전환하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INVERSE_SWAP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리식의 곱셈과 나눗셈",
    "tags": [
      "공통수학2",
      "유리식",
      "인수분해",
      "약분"
    ],
    "content": "식이 정의되는 모든 실수 $x$에 대하여 $\\dfrac{x^2-4}{x^2+x-6}\\div\\dfrac{x+2}{x+3}\\times\\dfrac{x-1}{x-2}$를 간단히 한 것은? [3.4점]",
    "choices": [
      "$\\dfrac{x+1}{x-2}$",
      "$\\dfrac{x-1}{x-2}$",
      "$\\dfrac{x-1}{x+2}$",
      "$\\dfrac{x+2}{x-1}$",
      "$\\dfrac{x-2}{x-1}$"
    ],
    "answer": "②",
    "solution": "분자와 분모를 인수분해하고 나눗셈을 곱셈으로 바꾸면\n$\\dfrac{(x-2)(x+2)}{(x+3)(x-2)}\\times\\dfrac{x+3}{x+2}\\times\\dfrac{x-1}{x-2}$\n이다. 공통인수 $(x-2)$, $(x+2)$, $(x+3)$을 차례로 약분하면 $\\dfrac{x-1}{x-2}$이다.",
    "questionPlan": {
      "reason": "다항식 인수분해와 나눗셈 역수 변환을 거쳐 유리식을 약분하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 및 공통인수 약분으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리식의 나눗셈과 곱셈이 섞여 있을 때 분모·분자를 인수분해해 정확히 약분하는 문항이다.",
    "primaryMethod": "$x^2-4$와 $x^2+x-6$을 인수분해하고 나눗셈을 역수의 곱셈으로 바꾸어 약분한다.",
    "decisiveStep": "분모와 분자에서 $(x-2)$가 한 번씩만 소거되어 분모에 $(x-2)$가 남음을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_DENOM"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-259",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "진리집합 연산과 참인 명제",
    "tags": [
      "공통수학2",
      "명제",
      "진리집합",
      "포함관계"
    ],
    "content": "전체집합 $U$에 대하여 세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 하자.<br>$(P-Q)\\cup (R-P)=\\emptyset$<br>일 때, 다음 중 항상 참인 명제는? [3.5점]",
    "choices": [
      "$p\\to r$",
      "$q\\to p$",
      "$\\sim r\\to\\sim p$",
      "$r\\to q$",
      "$q\\to\\sim r$"
    ],
    "answer": "④",
    "solution": "두 집합의 합집합이 공집합이므로 $P-Q=\\emptyset$이고 $R-P=\\emptyset$이다.\n따라서 $P\\subset Q$이고 $R\\subset P$이므로 $R\\subset P\\subset Q$가 성립한다.\n그러므로 $R\\subset Q$에서 명제 $r\\to q$는 항상 참이다.",
    "questionPlan": {
      "reason": "합집합이 공집합인 차집합 조건에서 세 진리집합의 연쇄 포함관계를 추론하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$R\\subset P\\subset Q$ 도출로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(P-Q)\\cup(R-P)=\\emptyset$으로부터 $R\\subset P\\subset Q$를 이끌어 참인 명제를 찾는 문항이다.",
    "primaryMethod": "$A\\cup B=\\emptyset \\iff A=\\emptyset, B=\\emptyset$을 적용해 $R\\subset P\\subset Q$를 얻는다.",
    "decisiveStep": "두 차집합이 모두 공집합이라는 사실에서 $R\\subset P\\subset Q$ 포함관계를 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_SET_OPERATION_INCLUSION"
    ],
    "conditionKeys": [
      "COND_EMPTY_UNION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-247",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "충분조건이지만 필요조건이 아닌 것",
    "tags": [
      "공통수학2",
      "명제",
      "충분조건",
      "필요조건"
    ],
    "content": "실수 $x, y$에 대한 두 조건 $p, q$에 대하여 &lt;보기&gt;에서 $p$가 $q$이기 위한 충분조건이지만 필요조건이 아닌 것만을 있는 대로 고른 것은? [3.7점]<br>&lt;보기&gt;<br>ㄱ. $p: x>4$, $q: x>1$<br>ㄴ. $p: |x|+|y|=0$, $q: x^2+y^2=0$<br>ㄷ. $p: xy=0$, $q: x=0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $x>4$이면 $x>1$이지만, $x=2$일 때 $q$는 참이고 $p$는 거짓이므로 $p$는 $q$이기 위한 충분조건이지만 필요조건이 아니다.\nㄴ. $|x|+|y|=0 \\iff x=y=0 \\iff x^2+y^2=0$이므로 $p$는 $q$이기 위한 필요충분조건이다.\nㄷ. $x=0$이면 $xy=0$이지만, $x=1, y=0$일 때 $p$는 참이고 $q$는 거짓이므로 $p$는 $q$이기 위한 필요조건이지만 충분조건이 아니다.\n따라서 옳은 것은 ㄱ뿐이다.",
    "questionPlan": {
      "reason": "세 조건쌍에서 충분조건이지만 필요조건이 아닌 관계만 골라내는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기별 $p\\to q$와 $q\\to p$의 참·거짓 판정으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "필요충분조건(ㄴ)과 필요조건(ㄷ)을 배제하고 순수 충분조건(ㄱ)만 가려내는 문항이다.",
    "primaryMethod": "각 보기에서 $p\\implies q$와 $q\\implies p$의 성립 여부를 반례로 판별한다.",
    "decisiveStep": "ㄷ이 필요조건이지 충분조건이 아님을 반례 $x=1, y=0$으로 구분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IMPLICATION_DIRECTION"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-247",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-FUNCTION_BASIC",
    "category": "무리함수 그래프의 성질",
    "tags": [
      "공통수학2",
      "무리함수",
      "정의역",
      "치역",
      "사분면"
    ],
    "content": "무리함수 $y=\\sqrt{3-x}-2$에 대한 설명으로 옳은 것만을 &lt;보기&gt;에서 있는 대로 고른 것은? [3.8점]<br>&lt;보기&gt;<br>ㄱ. 정의역은 $\\{x\\mid x\\le 3\\}$, 치역은 $\\{y\\mid y\\ge -2\\}$이다.<br>ㄴ. 그래프는 $y=\\sqrt{-x}$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다.<br>ㄷ. 그래프는 제$1, 2, 4$사분면만을 지난다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $3-x\\ge 0$에서 정의역은 $\\{x\\mid x\\le 3\\}$이고, $\\sqrt{3-x}\\ge 0$이므로 치역은 $\\{y\\mid y\\ge -2\\}$이다. (참)\nㄴ. $y=\\sqrt{3-x}-2=\\sqrt{-(x-3)}-2$이므로 $y=\\sqrt{-x}$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 것이다. (참)\nㄷ. $x=0$일 때 $y=\\sqrt{3}-2<0$이므로 $-1<x<0$에서 $y<0$이 되어 제$3$사분면을 지나며, 제$1$사분면은 지나지 않는다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "reason": "무리함수의 정의역·치역, 평행이동, $y$절편 부호를 이용한 사분면 판별 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근호 안 $\\ge 0$, 식 변형, $y$절편 $\\sqrt{3}-2<0$ 확인으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$절편 $\\sqrt{3}-2$가 음수임을 무리수 근삿값으로 판별해 사분면 진위를 가리는 문항이다.",
    "primaryMethod": "$y=\\sqrt{-(x-3)}-2$로 변형해 ㄱ, ㄴ을 확인하고, $x=0$에서의 함숫값 $\\sqrt{3}-2<0$으로 ㄷ이 거짓임을 밝힌다.",
    "decisiveStep": "$y$절편 $\\sqrt{3}-2<0$으로부터 제$1$사분면을 지나지 않고 제$3$사분면을 지남을 판정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_Y_INTERCEPT_SIGN"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION_BASIC",
    "category": "이차항이 포함된 함수방정식",
    "tags": [
      "공통수학2",
      "함수",
      "함수방정식"
    ],
    "content": "임의의 두 정수 $a, b$에 대하여 함수 $f$가<br>$f(a+b)=f(a)+f(b)-2ab$<br>를 만족시키고 $f(1)=3$일 때, $f(3)-f(-2)$의 값은? [3.8점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$a=b=0$을 대입하면 $f(0)=f(0)+f(0)-0$이므로 $f(0)=0$이다.\n$a=1, b=1$을 대입하면 $f(2)=f(1)+f(1)-2(1)(1)=3+3-2=4$이다.\n$a=2, b=1$을 대입하면 $f(3)=f(2)+f(1)-2(2)(1)=4+3-4=3$이다.\n또 $a=2, b=-2$를 대입하면 $f(0)=f(2)+f(-2)+8$이므로 $0=4+f(-2)+8$에서 $f(-2)=-12$이다.\n따라서 $f(3)-f(-2)=3-(-12)=15$이다.",
    "questionPlan": {
      "reason": "곱항 $-2ab$가 있는 함수방정식에서 $f(0), f(2), f(3), f(-2)$를 순차 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정수 대입에 의한 순차 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값 $f(0)=0$을 먼저 구한 뒤 $f(3)$과 음수 입력 $f(-2)$를 연쇄로 계산하는 문항이다.",
    "primaryMethod": "$f(0)=0$을 구한 뒤 $f(2)=4$, $f(3)=3$, $f(-2)=-12$를 순서대로 대입해 구한다.",
    "decisiveStep": "$a=2, b=-2$를 대입해 $f(0)=f(2)+f(-2)+8$에서 $f(-2)$를 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FUNCTIONAL_EQ"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-251",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "주기성을 갖는 합성함수",
    "tags": [
      "공통수학2",
      "함수",
      "합성함수",
      "주기"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5, 6\\}$에 대하여 함수 $f:X\\to X$를<br>$f(x)=(\\text{$3x$를 $7$로 나누었을 때의 나머지})$<br>로 정의하자. $f^1=f$, $f^{n+1}=f\\circ f^n$ ($n$은 자연수)이라 할 때, $f^{2024}(2)$의 값은? [3.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$x=2$에서 시작하여 함숫값을 차례로 구하면\n$f^1(2)=6$, $f^2(2)=4$, $f^3(2)=5$, $f^4(2)=1$, $f^5(2)=3$, $f^6(2)=2$\n이므로 주기가 $6$이다.\n$2024=6\\times 337+2$이므로 $f^{2024}(2)=f^2(2)=4$이다.",
    "questionPlan": {
      "reason": "나머지 함수의 거듭 합성에서 주기 $6$을 발견해 $2024$번째 값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "주기 $6$ 나열 및 $2024\\equiv 2\\pmod 6$ 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3x$를 $7$로 나눈 나머지의 순환 주기 $6$을 찾아 큰 지수 $2024$를 줄이는 문항이다.",
    "primaryMethod": "$f^1(2)$부터 $f^6(2)=2$까지 나열해 주기 $6$을 찾고, $2024$를 $6$으로 나눈 나머지 $2$를 이용한다.",
    "decisiveStep": "$f^6(2)=2$로 되돌아와 주기가 $6$임을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_NUMBER_THEORY_MOD"
    ],
    "conditionKeys": [
      "COND_PERIODIC_ORBIT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-FUNCTION_BASIC",
    "category": "무리함수와 역함수의 교점",
    "tags": [
      "공통수학2",
      "무리함수",
      "역함수",
      "치역"
    ],
    "content": "무리함수 $f(x)=\\sqrt{3x+a}+b$의 치역이 $\\{y\\mid y\\ge 1\\}$이고, 함수 $y=f(x)$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 점 $(4, 4)$에서 만날 때, $f(13)$의 값은? (단, $a, b$는 상수) [4.0점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "무리함수 $f(x)=\\sqrt{3x+a}+b$의 치역이 $\\{y\\mid y\\ge 1\\}$이므로 $b=1$이다.\n또한 $y=f(x)$의 그래프가 점 $(4, 4)$를 지나므로\n$f(4)=\\sqrt{12+a}+1=4 \\implies \\sqrt{12+a}=3 \\implies 12+a=9 \\implies a=-3$\n이다. 따라서 $f(x)=\\sqrt{3x-3}+1$이므로 $f(13)=\\sqrt{39-3}+1=6+1=7$이다.",
    "questionPlan": {
      "reason": "무리함수의 치역과 역함수와의 교점 좌표로부터 식을 결정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$b=1$ 결정 및 $f(4)=4$ 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치역 조건으로 $b$를 정하고 역함수와의 교점 $(4, 4)$를 대입해 $a$를 구하는 문항이다.",
    "primaryMethod": "치역 $y\\ge 1$에서 $b=1$을 얻고, $f(4)=4$를 대입해 $a=-3$을 구한다.",
    "decisiveStep": "역함수와의 교점 $(4, 4)$가 $y=f(x)$ 위의 점임을 이용해 $f(4)=4$를 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE_FLOOR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-270",
    "problemTypeKey": null,
    "templateKey": null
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리함수의 대칭직선",
    "tags": [
      "공통수학2",
      "유리함수",
      "점근선",
      "대칭성"
    ],
    "content": "유리함수 $y=\\dfrac{ax+7}{x-2}$의 그래프가 두 직선 $y=x-1$, $y=-x+b$에 대하여 모두 대칭일 때, $a+b$의 값은? (단, $a, b$는 상수) [4.1점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "유리함수 $y=\\dfrac{ax+7}{x-2}$의 그래프의 두 점근선은 $x=2$, $y=a$이므로 대칭의 중심은 $(2, a)$이다.\n그래프가 두 직선 $y=x-1$, $y=-x+b$에 대하여 모두 대칭이므로 점 $(2, a)$는 두 직선 위에 있어야 한다.\n$y=x-1$에 대입하면 $a=2-1=1$이다.\n$y=-x+b$에 대입하면 $1=-2+b$이므로 $b=3$이다.\n따라서 $a+b=1+3=4$이다.",
    "questionPlan": {
      "reason": "유리함수의 두 대칭직선 교점이 곧 점근선의 교점임을 이용해 상수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭 중심 $(2, a)$를 두 대칭직선에 대입해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 대칭 중심 $(2, a)$가 기울기가 $\\pm 1$인 두 대칭직선의 교점임을 이용하는 문항이다.",
    "primaryMethod": "점근선 교점 $(2, a)$를 $y=x-1$과 $y=-x+b$에 차례로 대입해 $a, b$를 구한다.",
    "decisiveStep": "유리함수의 두 대칭직선이 모두 점근선의 교점 $(2, a)$를 지남을 이용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE_SYMMETRY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-259",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-FUNCTION_BASIC",
    "category": "유리함수 그래프와 무리함수의 사분면",
    "tags": [
      "공통수학2",
      "유리함수",
      "무리함수",
      "사분면"
    ],
    "content": "유리함수 $y=\\dfrac{a}{x+b}+c$의 그래프가 오른쪽 그림과 같다. 무리함수 $y=-\\sqrt{a(x+b)}+c$의 그래프가 제$3$사분면을 지나지 않도록 하는 실수 $a, b, c$에 대하여 $a+b+c$의 최댓값은? [4.3점]<br><svg viewBox=\"0 0 220 200\" width=\"210\" height=\"190\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"125\" x2=\"205\" y2=\"125\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"115\" y1=\"15\" x2=\"115\" y2=\"185\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"198\" y=\"119\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"120\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"103\" y=\"137\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"85\" y1=\"18\" x2=\"85\" y2=\"182\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"20\" y1=\"75\" x2=\"200\" y2=\"75\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"72\" y=\"137\" font-size=\"10\" fill=\"#0f172a\">-1</text><text x=\"120\" y=\"71\" font-size=\"10\" fill=\"#0f172a\">2</text><path d=\"M 92 22 Q 98 68 195 70\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 25 80 Q 78 84 80 180\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/></svg>",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "그림에서 유리함수의 두 점근선은 $x=-1$, $y=2$이고 곡선이 점근선 기준 제$1, 3$사분면 쪽에 있으므로 $b=1, c=2, a>0$이다.\n따라서 무리함수는 $y=-\\sqrt{a(x+1)}+2$ ($x\\ge -1$)이다.\n이 그래프가 제$3$사분면을 지나지 않으려면 $x=0$에서의 함숫값이 $0$ 이상이어야 하므로\n$-\\sqrt{a}+2\\ge 0 \\implies \\sqrt{a}\\le 2 \\implies 0<a\\le 4$\n이다. 따라서 $a+b+c=a+1+2=a+3$의 최댓값은 $a=4$일 때 $7$이다.",
    "questionPlan": {
      "reason": "유리함수 그래프의 점근선에서 $b, c$와 $a$의 부호를 읽고 무리함수가 제$3$사분면을 피할 $a$의 최댓값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점근선 판독 및 $y(0)\\ge 0$ 부등식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수 점근선에서 읽은 $b, c$를 무리함수에 대입해 제$3$사분면을 지나지 않을 $y$절편 조건을 푸는 문항이다.",
    "primaryMethod": "그림에서 $b=1, c=2, a>0$을 읽고, 무리함수의 $y$절편 $-\\sqrt{a}+2\\ge 0$을 풀어 $a\\le 4$를 구한다.",
    "decisiveStep": "시작점이 $(-1, 2)$인 감소하는 무리함수가 제$3$사분면을 피할 조건이 $y(0)\\ge 0$임을 세우는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_RADICAL_LINK"
    ],
    "conditionKeys": [
      "COND_Y_INTERCEPT_SIGN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "삼변수 부등식과 필요·충분조건",
    "tags": [
      "공통수학2",
      "명제",
      "필요조건",
      "충분조건"
    ],
    "content": "세 실수 $a, b, c$에 대하여 조건 $q$가 $q: (a-2)(b-2)(c-2)>0$일 때, $N(p)$를 다음과 같이 정의하자.<br>- $p$가 $q$이기 위한 충분조건이지만 필요조건이 아니면 $N(p)=1$<br>- $p$가 $q$이기 위한 필요조건이지만 충분조건이 아니면 $N(p)=2$<br>- $p$가 $q$이기 위한 필요충분조건이면 $N(p)=3$<br>- $p$가 $q$이기 위한 필요조건도 충분조건도 아니면 $N(p)=4$<br>세 조건 $p_1, p_2, p_3$가<br>$p_1: a>2,\\ b>2,\\ c>2$<br>$p_2: a, b, c$ 중 적어도 하나는 $2$보다 크다.<br>$p_3: a, b, c$ 중 적어도 하나는 $2$보다 작다.<br>일 때, $N(p_1)+N(p_2)+N(p_3)$의 값은? [4.4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "조건 $q: (a-2)(b-2)(c-2)>0$은 세 수 $a-2, b-2, c-2$가 모두 양수이거나, 하나만 양수이고 나머지 둘이 음수인 경우이다.\n(i) $p_1$: 세 수가 모두 $2$보다 크면 $q$가 성립하지만, $(a, b, c)=(3, 1, 1)$이면 $q$는 참이고 $p_1$은 거짓이다. 따라서 $p_1$은 충분조건이지만 필요조건이 아니므로 $N(p_1)=1$이다.\n(ii) $p_2$: $q$가 성립하면 세 수 중 적어도 하나는 $2$보다 크지만, $(a, b, c)=(3, 3, 1)$이면 $p_2$는 참이고 $q$는 거짓이다. 따라서 $p_2$는 필요조건이지만 충분조건이 아니므로 $N(p_2)=2$이다.\n(iii) $p_3$: $(a, b, c)=(1, 1, 1)$이면 $p_3$은 참이고 $q$는 거짓이며, $(3, 3, 3)$이면 $q$는 참이고 $p_3$은 거짓이다. 따라서 필요조건도 충분조건도 아니므로 $N(p_3)=4$이다.\n그러므로 $N(p_1)+N(p_2)+N(p_3)=1+2+4=7$이다.",
    "questionPlan": {
      "reason": "세 수의 곱의 양수 조건과 ‘적어도 하나’ 조건들 사이의 필요·충분관계를 각각 판정하는 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$q$의 부호 경우 분류 및 각 조건 반례 제시로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(a-2)(b-2)(c-2)>0$의 부호 조합을 정확히 나누고 $p_1, p_2, p_3$ 각각의 반례를 들어 판정하는 문항이다.",
    "primaryMethod": "$q$가 $(+,+,+)$ 또는 $(+,-,-)$ 경우임을 파악한 뒤 $p_1, p_2, p_3$의 포함관계를 반례로 판정한다.",
    "decisiveStep": "$p_3$에 대해 $(1,1,1)$과 $(3,3,3)$ 두 반례를 들어 필요조건도 충분조건도 아님을 보이는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SIGN_COMBINATIONS"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-247",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION_BASIC",
    "category": "구간별 일차함수의 일대일대응",
    "tags": [
      "공통수학2",
      "일차함수",
      "일대일대응",
      "정수"
    ],
    "content": "실수 전체의 집합에서 정의된 함수<br>$f(x)=\\begin{cases} (4-a)x+b & (x<2) \\\\ (a+1)x & (x\\ge 2) \\end{cases}$<br>가 일대일대응이 되도록 하는 두 정수 $a, b$에 대하여 $a+b$의 최솟값은? [4.4점]",
    "choices": [
      "$-11$",
      "$-8$",
      "$-6$",
      "$-1$",
      "$4$"
    ],
    "answer": "③",
    "solution": "함수 $f$가 실수 전체의 집합에서 일대일대응이 되려면 두 직선의 기울기의 부호가 같고 경계 $x=2$에서 만나야 한다.\n(i) 기울기의 곱이 양수: $(4-a)(a+1)>0 \\implies -1<a<4$이므로 정수 $a$는 $0, 1, 2, 3$이다.\n(ii) $x=2$에서 함숫값이 같아야 하므로 $2(4-a)+b=2(a+1) \\implies b=4a-6$이다.\n따라서 $a+b=5a-6$이고, $a=0$일 때 최솟값은 $-6$이다.",
    "questionPlan": {
      "reason": "두 직선으로 이루어진 함수의 일대일대응 조건에서 정수 $a, b$의 합 최솟값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "기울기 동부호 부등식 및 경계 연속식 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일대일대응의 두 조건(기울기 동부호, $x=2$ 연속)을 모두 세워 정수 $a$ 범위에서 최솟값을 구하는 문항이다.",
    "primaryMethod": "$(4-a)(a+1)>0$에서 정수 $a\\in\\{0,1,2,3\\}$을 구하고, $x=2$ 연속 조건 $b=4a-6$을 대입한다.",
    "decisiveStep": "경계 $x=2$에서 좌·우 식이 만나지 않으면 치역에 빈틈이 생겨 일대일대응이 아님을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONTINUITY_BIJECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-257",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION_BASIC",
    "category": "절댓값 이차함수와 상수함수",
    "tags": [
      "공통수학2",
      "함수",
      "상수함수",
      "절댓값"
    ],
    "content": "서로 다른 세 실수 $a, b, c$에 대하여 집합 $X=\\{a, b, c\\}$를 정의역으로 하는 함수 $f(x)=|x^2-6x|$가 상수함수일 때, 함수 $f$의 치역을 $\\{k\\}$라 하자. 양수 $k$의 최댓값은? [4.5점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "집합 $X=\\{a, b, c\\}$에서 $f$가 상수함수이고 치역이 $\\{k\\}$이므로 방정식 $|x^2-6x|=k$가 서로 다른 세 실근 이상을 가져야 한다.\n$y=|x^2-6x|=|(x-3)^2-9|$의 그래프는 $(3, 9)$를 꼭짓점으로 하고 $x=0, 6$에서 $x$축과 만난다.\n직선 $y=k$ ($k>0$)와 $y=|x^2-6x|$의 교점의 개수는 $0<k<9$일 때 $4$개, $k=9$일 때 $3$개, $k>9$일 때 $2$개이다.\n따라서 $0<k\\le 9$이므로 양수 $k$의 최댓값은 $9$이다.",
    "questionPlan": {
      "reason": "접어 올린 이차함수와 상수함수 $y=k$의 교점이 $3$개 이상이 될 $k$의 최댓값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "꼭짓점 접어 올림 $(3, 9)$ 및 수평선 교점 개수 판별로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 세 원소에서 함숫값이 같다는 조건을 방정식 $|x^2-6x|=k$의 실근 $3$개 이상 조건으로 바꾸는 문항이다.",
    "primaryMethod": "$y=|x^2-6x|$의 꼭짓점 높이 $9$를 구해 $y=k$와 교점이 $3$개 이상일 조건 $k\\le 9$를 찾는다.",
    "decisiveStep": "상수함수 조건을 직선 $y=k$와의 교점이 $3$개 이상일 조건으로 해석해 $k=9$를 찾는 단계이다.",
    "crossConceptKeys": [
      "CC_ABS_GRAPH_FOLD"
    ],
    "conditionKeys": [
      "COND_THREE_PREIMAGES"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-258",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "삼중 합성함수 방정식의 실근 개수",
    "tags": [
      "공통수학2",
      "함수",
      "합성함수",
      "실근의 개수"
    ],
    "content": "집합 $X=\\{x\\mid 0\\le x\\le 4\\}$에 대하여 $X$에서 $X$로의 함수<br>$f(x)=\\begin{cases} 2x & (0\\le x\\le 2) \\\\ -2x+8 & (2<x\\le 4) \\end{cases}$<br>의 그래프가 오른쪽 그림과 같을 때, 방정식 $(f\\circ f\\circ f)(a)=2$를 만족시키는 서로 다른 실수 $a$의 개수는? [4.6점]<br><svg viewBox=\"0 0 210 190\" width=\"200\" height=\"182\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"160\" x2=\"195\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"175\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"188\" y=\"154\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"40\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"23\" y=\"172\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"100\" y1=\"40\" x2=\"100\" y2=\"160\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"35\" y1=\"40\" x2=\"100\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><polyline points=\"35,160 100,40 165,160\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"97\" y=\"173\" font-size=\"10\" fill=\"#0f172a\">2</text><text x=\"162\" y=\"173\" font-size=\"10\" fill=\"#0f172a\">4</text><text x=\"23\" y=\"44\" font-size=\"10\" fill=\"#0f172a\">4</text><text x=\"135\" y=\"75\" font-size=\"11\" fill=\"#2563eb\">y=f(x)</text></svg>",
    "choices": [
      "$8$",
      "$7$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$f(x)=y$에서 $0<y<4$인 임의의 $y$에 대하여 방정식 $f(x)=y$는 구간 $(0, 4)$에서 서로 다른 두 실근을 갖는다.\n(i) $f(f(f(a)))=2$이므로 $f(f(a))=t_2$라 하면 $f(t_2)=2$의 해는 $t_2=1, 3$의 $2$개이다.\n(ii) $f(a)=t_1$이라 하면 $f(t_1)=1$과 $f(t_1)=3$은 각각 $(0, 4)$에서 서로 다른 두 실근을 가지므로 $t_1$은 모두 $4$개이다.\n(iii) $4$개의 $t_1\\in(0, 4)$ 각각에 대하여 $f(a)=t_1$은 서로 다른 두 실근을 가지므로 구하는 실수 $a$의 개수는 $4\\times 2=8$이다.",
    "questionPlan": {
      "reason": "삼각파 함수의 삼중 합성 방정식에서 각 단계별 역상 개수가 $2$배씩 불어남을 추론하는 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$2\\to 4\\to 8$ 역상 개수 추적으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "열린구간 $(0, 4)$의 모든 값에 대해 $f(x)=y$가 $2$개의 실근을 가짐을 이용해 3단계 역상 개수를 구하는 문항이다.",
    "primaryMethod": "바깥 함수부터 $f(t_2)=2$의 해 $2$개, $f(t_1)=t_2$의 해 $4$개, $f(a)=t_1$의 해 $8$개를 역추적한다.",
    "decisiveStep": "중간 해들이 모두 $(0, 4)$ 안에 놓여 매 단계마다 해가 정확히 $2$배씩 늘어남을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TWO_TO_ONE_PREIMAGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리함수와 원의 교점",
    "tags": [
      "공통수학2",
      "유리함수",
      "원의 방정식",
      "산술기하평균"
    ],
    "content": "유리함수 $y=\\dfrac{2x+6}{x+1}$의 그래프와 중심이 $(-1, 2)$이고 반지름의 길이가 $r$인 원이 서로 다른 두 점에서 만나도록 하는 양수 $r$의 값은? [4.8점]",
    "choices": [
      "$2$",
      "$2\\sqrt{2}$",
      "$4$",
      "$4\\sqrt{2}$",
      "$8$"
    ],
    "answer": "②",
    "solution": "유리함수를 변형하면 $y=\\dfrac{2(x+1)+4}{x+1}=2+\\dfrac{4}{x+1}$이므로 두 점근선의 교점은 $(-1, 2)$이다.\n원의 중심 $(-1, 2)$와 유리함수 위의 점 $(x, y)$ 사이의 거리의 제곱은\n$r^2=(x+1)^2+(y-2)^2=(x+1)^2+\\dfrac{16}{(x+1)^2}$\n이다. 산술평균과 기하평균의 관계에 의하여\n$r^2\\ge 2\\sqrt{(x+1)^2\\cdot\\dfrac{16}{(x+1)^2}}=8$\n이고, 등호는 $(x+1)^2=4$, 즉 $x=1$ 또는 $x=-3$일 때 성립한다.\n$r>2\\sqrt{2}$이면 네 점에서 만나고, $r<2\\sqrt{2}$이면 만나지 않으므로 서로 다른 두 점에서 만날 때는 $r=2\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "유리함수의 대칭 중심과 중심이 같은 원이 접하여 $2$점에서 만날 반지름을 산술·기하평균으로 구하는 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형 후 거리 제곱에 산술·기하평균 적용으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수와 동심 대칭인 원이 서로 다른 두 점에서 만나는 조건이 원과 쌍곡선의 접선(최소 거리)임을 산술·기하평균으로 푸는 최고난도 문항이다.",
    "primaryMethod": "표준형 $y-2=\\frac{4}{x+1}$을 이용해 거리 제곱 $(x+1)^2+\\frac{16}{(x+1)^2}$의 최솟값 $8$을 산술·기하평균으로 구한다.",
    "decisiveStep": "서로 다른 두 점에서 만나는 경우가 중심으로부터의 거리가 최소(접할 때)인 $r^2=8$뿐임을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_CIRCLE_AMGM_DISTANCE"
    ],
    "conditionKeys": [
      "COND_AMGM_EQUALITY"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-265",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "역함수와 합성함숫값",
    "tags": [
      "공통수학2",
      "서술형",
      "합성함수",
      "역함수"
    ],
    "content": "[서술형1] 두 함수 $f(x)=2x-3$, $g(x)=x^2-3x+5$에 대하여 $(g\\circ f^{-1})(7)$의 값을 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$15$",
    "solution": "$f^{-1}(7)=k$라 하면 $f(k)=7$이므로 $2k-3=7 \\implies k=5$이다.\n따라서 $(g\\circ f^{-1})(7)=g(f^{-1}(7))=g(5)=5^2-3\\times 5+5=15$이다.",
    "questionPlan": {
      "reason": "$f^{-1}(7)$을 먼저 구한 뒤 $g$에 대입해 합성함숫값을 계산하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(k)=7$ 풀이 및 $g(5)$ 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 식을 구하지 않고 $f^{-1}(7)=k \\iff f(k)=7$로 값을 구해 $g$에 대입하는 서술형 문항이다.",
    "primaryMethod": "$f(k)=7$에서 $k=5$를 구한 뒤 $g(5)=15$를 계산한다.",
    "decisiveStep": "$f^{-1}(7)=k$를 $f(k)=7$로 바꾸어 푸는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_COMPOSITION_INVERSE"
    ],
    "conditionKeys": [
      "COND_INVERSE_SWAP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "항등식과 합성함수의 교환차",
    "tags": [
      "공통수학2",
      "서술형",
      "합성함수",
      "항등식"
    ],
    "content": "[서술형2] 두 일차함수 $f(x)=ax+m$, $g(x)=bx+n$에 대하여 $0$이 아닌 두 실수 $m, n$의 값에 관계없이 $(f\\circ g)(x)-(g\\circ f)(x)=2m-3n$이 항상 성립할 때, 두 상수 $a, b$의 곱 $ab$를 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$2$",
    "solution": "$(f\\circ g)(x)=a(bx+n)+m=abx+an+m$이고,\n$(g\\circ f)(x)=b(ax+m)+n=abx+bm+n$이다.\n따라서\n$(f\\circ g)(x)-(g\\circ f)(x)=(1-b)m+(a-1)n=2m-3n$\n이다. 이 등식이 $m, n$의 값에 관계없이 항상 성립하므로\n$1-b=2$, $a-1=-3$\n에서 $b=-1, a=-2$이다. 그러므로 $ab=(-2)\\times(-1)=2$이다.",
    "questionPlan": {
      "reason": "두 합성함수의 차를 $m, n$에 대한 항등식으로 정리해 $a, b$를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합성식 전개 및 $m, n$ 계수비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 $abx$가 소거된 뒤 남은 식을 $m, n$에 대한 항등식으로 보고 계수를 비교하는 서술형 문항이다.",
    "primaryMethod": "$(f\\circ g)(x)-(g\\circ f)(x)$를 전개해 $(1-b)m+(a-1)n=2m-3n$의 $m, n$ 계수를 비교한다.",
    "decisiveStep": "주어진 등식을 $m, n$에 대하여 내림차순 정리하여 항등식 성질을 적용하는 단계이다.",
    "crossConceptKeys": [
      "CC_IDENTITY_COEFF_COMPARE"
    ],
    "conditionKeys": [
      "COND_IDENTITY_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "특칭명제의 부정과 절대부등식",
    "tags": [
      "공통수학2",
      "서술형",
      "명제",
      "부정",
      "판별식"
    ],
    "content": "[서술형3] 명제 ‘어떤 실수 $x$에 대하여 $x^2-2ax+a+6\\le 0$이다.’의 부정이 참이 되도록 하는 정수 $a$의 개수를 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$4$",
    "solution": "주어진 명제의 부정은 ‘모든 실수 $x$에 대하여 $x^2-2ax+a+6>0$이다.’이다.\n이 부정이 참이 되려면 이차방정식 $x^2-2ax+a+6=0$의 판별식 $D$가 $D<0$이어야 한다.\n$\\dfrac{D}{4}=(-a)^2-(a+6)=a^2-a-6<0$\n$(a-3)(a+2)<0 \\implies -2<a<3$\n따라서 정수 $a$는 $-1, 0, 1, 2$의 $4$개이다.",
    "questionPlan": {
      "reason": "특칭명제의 부정이 참일 조건을 판별식 $D<0$으로 풀어 정수 $a$ 개수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "명제 부정 및 $D/4<0$ 이차부등식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "‘어떤’과 ‘$\\le$’를 ‘모든’과 ‘$>$’로 정확히 부정해 판별식 $D<0$ 부등식을 푸는 서술형 문항이다.",
    "primaryMethod": "명제의 부정 ‘모든 실수 $x$에 대하여 $>0$’에서 $D/4=a^2-a-6<0$을 풀어 정수 $a$를 센다.",
    "decisiveStep": "부등호 $\\le$의 부정이 $>$이므로 판별식 조건이 등호 없는 $D<0$임을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISCRIMINANT_NEG"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-248",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리함수 위의 점과 거리의 최솟값",
    "tags": [
      "공통수학2",
      "서술형",
      "유리함수",
      "산술기하평균"
    ],
    "content": "[서술형4] 유리함수 $y=\\dfrac{9}{x-2}+1$ ($x>2$)의 그래프 위의 점 $P$에서 직선 $x=2$와 직선 $y=1$에 내린 수선의 발을 각각 $Q, R$이라 할 때, $\\overline{PQ}+\\overline{PR}$의 최솟값을 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$6$",
    "solution": "점 $P$의 좌표를 $\\left(a, \\dfrac{9}{a-2}+1\\right)$ ($a>2$)라 하자.\n$a>2$이므로 점 $P$에서 직선 $x=2$까지의 거리는 $\\overline{PQ}=a-2$이고,\n직선 $y=1$까지의 거리는 $\\overline{PR}=\\left(\\dfrac{9}{a-2}+1\\right)-1=\\dfrac{9}{a-2}$이다.\n$a-2>0$, $\\dfrac{9}{a-2}>0$이므로 산술평균과 기하평균의 관계에 의하여\n$\\overline{PQ}+\\overline{PR}=(a-2)+\\dfrac{9}{a-2}\\ge 2\\sqrt{(a-2)\\cdot\\dfrac{9}{a-2}}=6$\n이다. 등호는 $a-2=\\dfrac{9}{a-2}$, 즉 $a=5$일 때 성립하므로 구하는 최솟값은 $6$이다.",
    "questionPlan": {
      "reason": "유리함수 위의 점에서 두 점근선까지의 거리 합 최솟값을 산술·기하평균으로 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "거리 식 표현 및 산술·기하평균 부등식으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표축이 아닌 두 점근선까지의 거리를 $(a-2)$와 $\\frac{9}{a-2}$로 나타내어 산술·기하평균을 쓰는 서술형 문항이다.",
    "primaryMethod": "$P(a, \\frac{9}{a-2}+1)$로 두고 $\\overline{PQ}=a-2, \\overline{PR}=\\frac{9}{a-2}$에 산술·기하평균을 적용한다.",
    "decisiveStep": "점 $P$에서 두 점근선 $x=2, y=1$까지의 거리가 각각 $a-2$와 $\\frac{9}{a-2}$임을 세우는 단계이다.",
    "crossConceptKeys": [
      "CC_AMGM_EQUALITY"
    ],
    "conditionKeys": [
      "COND_AMGM_EQUALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-07-FUNCTION_INVERSE",
    "category": "구간별 함수와 역함수의 방정식",
    "tags": [
      "공통수학2",
      "서술형",
      "함수",
      "역함수",
      "방정식"
    ],
    "content": "[서술형5] 실수 전체의 집합에서 정의된 함수<br>$f(x)=\\begin{cases} 2x-4 & (x\\ge 0) \\\\ \\dfrac{1}{3}x-4 & (x<0) \\end{cases}$<br>과 그 역함수 $f^{-1}(x)$에 대하여 방정식 $\\{f(x)\\}^2=f(x)f^{-1}(x)$를 만족시키는 모든 실수 $x$의 값의 합을 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$0$",
    "solution": "주어진 방정식을 이항하여 인수분해하면\n$f(x)\\{f(x)-f^{-1}(x)\\}=0$\n이므로 $f(x)=0$ 또는 $f(x)=f^{-1}(x)$이다.\n(i) $f(x)=0$일 때:\n- $x\\ge 0$에서 $2x-4=0 \\implies x=2$ (성립)\n- $x<0$에서 $\\dfrac{1}{3}x-4=0 \\implies x=12$ ($x<0$에 모순)\n(ii) $f(x)=f^{-1}(x)$일 때:\n함수 $f(x)$는 실수 전체의 집합에서 증가하므로 $y=f(x)$와 $y=f^{-1}(x)$의 교점은 모두 직선 $y=x$ 위에 있다. 즉, $f(x)=x$를 풀면 된다.\n- $x\\ge 0$에서 $2x-4=x \\implies x=4$ (성립)\n- $x<0$에서 $\\dfrac{1}{3}x-4=x \\implies -\\dfrac{2}{3}x=4 \\implies x=-6$ (성립)\n따라서 모든 실수 $x$는 $2, 4, -6$이고, 그 합은 $2+4+(-6)=0$이다.",
    "questionPlan": {
      "reason": "방정식 $\\{f(x)\\}^2=f(x)f^{-1}(x)$를 인수분해해 $f(x)=0$과 $f(x)=x$의 구간별 근을 모두 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해, $f(x)=0$ 풀이, 증가함수의 $f(x)=x$ 풀이 및 정의역 검증으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(x)=0$ 해를 빠뜨리지 않고 구하고, 증가하는 구간별 함수에서 $f(x)=f^{-1}(x)$를 $f(x)=x$로 풀어 정의역 범위까지 거르는 최고난도 서술형 문항이다.",
    "primaryMethod": "$f(x)\\{f(x)-f^{-1}(x)\\}=0$으로 인수분해한 뒤 $f(x)=0$과 $f(x)=x$를 $x\\ge 0, x<0$ 구간별로 푼다.",
    "decisiveStep": "양변을 $f(x)$로 나누지 않고 인수분해해 $f(x)=0$의 근 $x=2$를 함께 찾는 단계이다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_ROOT_FILTER"
    ],
    "conditionKeys": [
      "COND_DOMAIN_RESTRICTION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  }
];
