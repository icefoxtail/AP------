/* 백발백중_공통수학2_실전모의고사1회_P146-149_유사 */
window.examTitle = "백발백중_공통수학2_실전모의고사1회_P146-149_유사";
window.examDisplayTitle = "백발백중_공통수학2_실전모의고사1회_P146-149_유사";
window.examMeta = {
  "stem": "백발백중_공통수학2_실전모의고사1회_P146-149_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "백발백중_공통수학2(하) (2022개정).pdf",
  "sourcePdfFileId": "1A52XLv33QvN62fNrdegQHfZ_kZxEmGdr",
  "pageRange": "P146-149",
  "grade": "고1",
  "subject": "공통수학2",
  "curriculum": "2022",
  "questionCount": 20,
  "generatedAt": "2026-11-28",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P146-Q01",
    "sourceLocation": "P146 #01",
    "displayNo": 1,
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION",
    "category": "함수",
    "tags": [
      "H22-C2-07",
      "H22-C2-07-FUNCTION_BASIC",
      "H22-C2-07-FUNCTION"
    ],
    "content": "실수 전체의 집합에서 정의된 다음 대응 중 함수의 그래프가 아닌 것은?",
    "choices": [
      "$y=x^3-x$의 그래프",
      "$y=|2x-1|$의 그래프",
      "$x^2+y^2=9$의 그래프",
      "$y=4$의 그래프",
      "$y=\\begin{cases} -x+1 & (x<0) \\\\ 2 & (x\\ge 0) \\end{cases}$의 그래프"
    ],
    "answer": "③",
    "solution": "함수의 그래프는 정의역의 각 원소 $x$에 대하여 $y$축에 평행한 직선 $x=a$와 오직 한 점에서 만나야 한다. ③ 원 $x^2+y^2=9$는 $-3<a<3$인 실수 $a$에 대하여 직선 $x=a$와 두 점 $\\left(a,\\sqrt{9-a^2}\\right)$, $\\left(a,-\\sqrt{9-a^2}\\right)$에서 만나므로 함수의 그래프가 아니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선지에 수식과 도형 방정식으로 주어진 대응 중 함수의 그래프가 아닌 것을 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직선 판정법(x=a와의 교점 개수)으로 함수의 그래프 여부를 판별하는 1단계 기본 문항이다.",
    "primaryMethod": "정의역의 각 원소 x에 오직 하나의 y가 대응해야 한다는 함수의 정의(수직선 판정법)를 적용해 x=a(-3<a<3)와 두 점에서 만나는 ③ x^2+y^2=9를 고른다.",
    "decisiveStep": "원 x^2+y^2=9가 y축에 평행한 직선 x=a(-3<a<3)와 서로 다른 두 점에서 만나므로 함수가 아님을 판정하는 단계",
    "crossConceptKeys": [
      "H22-C2-03-CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-251",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 2,
    "sourceQid": "P146-Q02",
    "sourceLocation": "P146 #02",
    "displayNo": 2,
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-07-FUNCTION",
    "category": "함수",
    "tags": [
      "H22-C2-07",
      "H22-C2-07-FUNCTION_BASIC",
      "H22-C2-07-FUNCTION"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $$f(x)=\\begin{cases} 3x+2 & (x\\le 1) \\\\ -x^2+5 & (x>1) \\end{cases}$$ 에 대하여 $f(-2)+f(3)$의 값은?",
    "choices": [
      "$-8$",
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$"
    ],
    "answer": "①",
    "solution": "$-2\\le 1$이므로 $$f(-2)=3\\times(-2)+2=-4$$ $3>1$이므로 $$f(3)=-3^2+5=-4$$ $$\\therefore; f(-2)+f(3)=-4+(-4)=-8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별로 정의된 함수의 함숫값의 합을 계산하는 기본 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=-2와 x=3이 속하는 정의역 구간 식에 각각 대입하는 1단계 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별로 정의된 함수에서 각 원소가 속하는 구간에 대입해 함숫값을 구하는 1단계 기본 문항이다.",
    "primaryMethod": "x=-2(<=1)를 일차식 3x+2에 대입해 f(-2)=-4를 구하고 x=3(>1)을 이차식 -x^2+5에 대입해 f(3)=-4를 구하여 합 -8을 계산한다.",
    "decisiveStep": "대입할 x값과 경계 1의 대소를 비교해 각각의 구간 식을 선택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-252",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION"
  },
  {
    "id": 3,
    "sourceQid": "P146-Q03",
    "sourceLocation": "P146 #03",
    "displayNo": 3,
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-07-FUNCTION",
    "category": "함수",
    "tags": [
      "H22-C2-07",
      "H22-C2-07-FUNCTION_INVERSE",
      "H22-C2-07-FUNCTION"
    ],
    "content": "함수 $f(x)=3x+k$에 대하여 $f^{-1}(8)=1$일 때, 상수 $k$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$f^{-1}(8)=1$이므로 역함수의 성질에 의하여 $f(1)=8$이다. $$f(1)=3\\times 1+k=8 \\implies k=5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차함수의 역함숫값 조건으로 상수 k를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f^{-1}(8)=1을 f(1)=8로 바꾸어 3+k=8을 푸는 1단계 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수의 기본 성질 f^{-1}(b)=a <=> f(a)=b를 이용해 미정계수를 구하는 1단계 기본 문항이다.",
    "primaryMethod": "역함수의 성질로 f^{-1}(8)=1을 f(1)=8로 바꾸어 3(1)+k=8에서 k=5를 구한다.",
    "decisiveStep": "역함수를 직접 구하지 않고 f^{-1}(8)=1을 f(1)=8로 변환하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 4,
    "sourceQid": "P146-Q04",
    "sourceLocation": "P146 #04",
    "displayNo": 4,
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION",
    "category": "함수",
    "tags": [
      "H22-C2-07",
      "H22-C2-07-FUNCTION_COMPOSITION",
      "H22-C2-07-FUNCTION"
    ],
    "content": "집합 $X=\\{1,3,5,7,9\\}$에 대하여 함수 $f: X \\to X$의 대응 관계가 $f(1)=5$, $f(3)=7$, $f(5)=9$, $f(7)=1$, $f(9)=3$일 때, $f(3)+(f\\circ f)(7)$의 값은?",
    "choices": [
      "$16$",
      "$12$",
      "$10$",
      "$8$",
      "$6$"
    ],
    "answer": "②",
    "solution": "주어진 대응 관계에서 $f(3)=7$, $f(7)=1$이므로 $$(f\\circ f)(7)=f(f(7))=f(1)=5$$ $$\\therefore; f(3)+(f\\circ f)(7)=7+5=12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유한집합 위에서 정의된 대응 관계로부터 함숫값과 합성함숫값의 합을 구하는 문항으로 발문에 대응이 명시되어 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(3)=7과 f(f(7))=f(1)=5를 순차 대입해 더하는 1단계 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합의 대응 관계에서 함숫값과 2회 합성함숫값을 찾아 더하는 1단계 기본 문항이다.",
    "primaryMethod": "주어진 유한집합 대응에서 f(3)=7과 (f∘f)(7)=f(f(7))=f(1)=5를 차례로 찾아 합 12를 구한다.",
    "decisiveStep": "(f∘f)(7)=f(f(7))에서 안쪽 함숫값 f(7)=1을 먼저 구한 뒤 다시 f(1)=5를 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 5,
    "sourceQid": "P146-Q05",
    "sourceLocation": "P146 #05",
    "displayNo": 5,
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "$\\dfrac{4}{x+4}-\\dfrac{3x^2-15x}{x^2+x-12}\\div\\dfrac{x^2-4x-5}{x-3}$을 계산하면?",
    "choices": [
      "$-\\dfrac{x}{x+1}$",
      "$-\\dfrac{1}{x+1}$",
      "$\\dfrac{x}{x+4}$",
      "$\\dfrac{1}{x+1}$",
      "$\\dfrac{x}{x+1}$"
    ],
    "answer": "④",
    "solution": "주어진 식의 나눗셈을 곱셈으로 바꾸고 분모와 분자를 인수분해하여 약분하면 $$\\frac{4}{x+4}-\\frac{3x^2-15x}{x^2+x-12}\\times\\frac{x-3}{x^2-4x-5}$$ $$=\\frac{4}{x+4}-\\frac{3x(x-5)}{(x+4)(x-3)}\\times\\frac{x-3}{(x+1)(x-5)}$$ $$=\\frac{4}{x+4}-\\frac{3x}{(x+4)(x+1)}=\\frac{4(x+1)-3x}{(x+4)(x+1)}$$ $$=\\frac{x+4}{(x+4)(x+1)}=\\frac{1}{x+1}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리식의 나눗셈과 뺄셈을 인수분해·통분으로 간단히 하는 대수 연산 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모와 분자를 인수분해해 약분한 뒤 통분하는 대수식 정리 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리식의 인수분해·약분과 이차 분모의 통분을 차례로 수행하는 2단계 계산 문항이다.",
    "primaryMethod": "유리식의 나눗셈을 역수의 곱셈으로 바꾸고 인수분해하여 (x-3)(x-5)를 약분한 뒤 (4(x+1)-3x)/((x+4)(x+1))로 통분해 1/(x+1)을 구한다.",
    "decisiveStep": "나눗셈 뒷항을 역수로 뒤집어 (x-3)과 (x-5)를 먼저 약분함으로써 통분할 분모를 (x+4)(x+1)로 단순화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-259",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "P146-Q06",
    "sourceLocation": "P146 #06",
    "displayNo": 6,
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-PROPOSITION",
    "category": "명제",
    "tags": [
      "H22-C2-06",
      "H22-C2-06-CORE",
      "H22-C2-06-PROPOSITION"
    ],
    "content": "전체집합 $U=\\{1,2,3,4,5,6,7,8,9\\}$에 대하여 조건 $p$가 $$p:; x\\text{는 짝수 또는 } 6\\text{의 약수이다.}$$ 일 때, 조건 $\\sim p$의 진리집합의 모든 원소의 합은?",
    "choices": [
      "$12$",
      "$21$",
      "$23$",
      "$25$",
      "$27$"
    ],
    "answer": "②",
    "solution": "조건 $p$의 진리집합을 $P$라 하면 전체집합 $U$의 원소 중에서 짝수는 $2,4,6,8$이고, $6$의 약수는 $1,2,3,6$이므로 $$P=\\{1,2,3,4,6,8\\}$$ 조건 $\\sim p$의 진리집합은 $P^C$이므로 $$P^C=U-P=\\{5,7,9\\}$$ 따라서 구하는 모든 원소의 합은 $$5+7+9=21$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건 ~p의 진리집합의 원소의 합을 구하는 유한집합 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진리집합 P={1,2,3,4,6,8}의 여집합 P^C={5,7,9}를 구해 원소를 더하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부정 조건 ~p의 진리집합을 여집합 P^C로 구하여 원소의 합을 계산하는 1단계 기본 문항이다.",
    "primaryMethod": "전체집합 U={1,...,9}에서 짝수 또는 6의 약수인 진리집합 P={1,2,3,4,6,8}을 구하고 ~p의 진리집합 P^C={5,7,9}의 원소의 합 21을 계산한다.",
    "decisiveStep": "'또는'으로 연결된 조건 p의 진리집합 P를 합집합으로 구한 뒤 여집합 P^C=\\{5,7,9\\}를 취하는 단계",
    "crossConceptKeys": [
      "H22-C2-05-CORE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-243",
    "problemTypeKey": "PT_TRUTH_SET_RELATION",
    "templateKey": "TPL_FINITE_TRUTHSET_ENUMERATION"
  },
  {
    "id": 7,
    "sourceQid": "P147-Q07",
    "sourceLocation": "P147 #07",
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
    "content": "$x=24$일 때, $\\dfrac{3}{\\sqrt{x+1}+\\sqrt{x-1}}+\\dfrac{3}{\\sqrt{x+1}-\\sqrt{x-1}}$의 값은?",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 통분하여 정리하면 $$\\frac{3}{\\sqrt{x+1}+\\sqrt{x-1}}+\\frac{3}{\\sqrt{x+1}-\\sqrt{x-1}}=\\frac{3(\\sqrt{x+1}-\\sqrt{x-1})+3(\\sqrt{x+1}+\\sqrt{x-1})}{(\\sqrt{x+1}+\\sqrt{x-1})(\\sqrt{x+1}-\\sqrt{x-1})}$$ $$=\\frac{6\\sqrt{x+1}}{(x+1)-(x-1)}=\\frac{6\\sqrt{x+1}}{2}=3\\sqrt{x+1}$$ 여기에 $x=24$를 대입하면 $$3\\sqrt{24+1}=3\\sqrt{25}=3\\times 5=15$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레 분모를 가진 무리식을 통분·유리화한 뒤 x=24를 대입하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분을 통해 3√(x+1)로 간단히 한 후 x=24를 대입하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리식의 분모 유리화 및 통분으로 식을 간단히 한 뒤 수치를 대입하는 1~2단계 기본 문항이다.",
    "primaryMethod": "켤레 분모를 통분하여 분모 (x+1)-(x-1)=2와 분자 6√(x+1)을 약분해 3√(x+1)로 정리한 뒤 x=24를 대입하여 15를 구한다.",
    "decisiveStep": "x=24를 바로 대입하지 않고 합차 공식 통분으로 √(x-1) 항을 소거해 3√(x+1)로 단순화하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "P147-Q08",
    "sourceLocation": "P147 #08",
    "displayNo": 8,
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "정의역이 $\\{x\\mid 2\\le x\\le a\\}$인 함수 $y=\\dfrac{4}{x-1}-3$의 치역이 $\\{y\\mid -2\\le y\\le b\\}$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값은? (단, $a>2$, $b>-2$)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "함수 $y=\\dfrac{4}{x-1}-3$의 그래프는 $x>1$에서 $x$의 값이 증가할 때 $y$의 값이 감소한다. 따라서 정의역 $\\{x\\mid 2\\le x\\le a\\}$에서 치역이 $\\{y\\mid -2\\le y\\le b\\}$이므로 $x=2$일 때 $y=b$에서 $$b=\\frac{4}{2-1}-3=1$$ $x=a$일 때 $y=-2$에서 $$-2=\\frac{4}{a-1}-3 \\implies \\frac{4}{a-1}=1 \\implies a-1=4 \\implies a=5$$ $$\\therefore; a+b=5+1=6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 정의역에서 유리함수의 치역 조건으로 상수 a, b를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 단조감소하는 유리함수의 양 끝점 함숫값과 치역 경계를 대응시키는 2단계 문항이다.",
    "primaryMethod": "x>1에서 감소하는 유리함수 y=4/(x-1)-3이 구간 [2,a]의 양 끝점에서 x=2일 때 최댓값 b=1, x=a일 때 최솟값 -2를 가짐을 이용해 a=5, b=1 및 합 6을 구한다.",
    "decisiveStep": "분자의 상수가 4>0이므로 x>1에서 감소함수여서 x=2에서 최댓값 b, x=a에서 최솟값 -2를 가짐을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "P147-Q09",
    "sourceLocation": "P147 #09",
    "displayNo": 9,
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "함수 $y=\\dfrac{a}{x+3}-1$의 그래프가 제$1$사분면을 지나도록 하는 자연수 $a$의 최솟값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "유리함수 $f(x)=\\dfrac{a}{x+3}-1$의 그래프의 점근선의 방정식은 $x=-3$, $y=-1$이다. $a>0$일 때 이 함수의 그래프가 제$1$사분면을 지나려면 $x=0$일 때의 함숫값($y$절편)이 $0$보다 커야 하므로 $$f(0)=\\frac{a}{3}-1>0 \\implies a>3$$ 따라서 자연수 $a$의 최솟값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수 그래프가 제1사분면을 지나도록 하는 자연수 a의 최솟값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 점근선 위치를 바탕으로 특정 사분면을 지나기 위한 y절편 부호 조건을 세우는 2단계 문항이다.",
    "primaryMethod": "점근선이 x=-3, y=-1인 유리함수 y=a/(x+3)-1이 제1사분면을 지나도록 y절편 a/3-1>0에서 a>3을 얻고 자연수 최솟값 4를 구한다.",
    "decisiveStep": "점근선 교점 (-3,-1)이 제3사분면에 있으므로 제1사분면을 지날 필요충분조건이 a>0이고 y절편 f(0)>0임을 판정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-262",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
  },
  {
    "id": 10,
    "sourceQid": "P147-Q10",
    "sourceLocation": "P147 #10",
    "displayNo": 10,
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-PROPOSITION",
    "category": "명제",
    "tags": [
      "H22-C2-06",
      "H22-C2-06-CORE",
      "H22-C2-06-PROPOSITION"
    ],
    "content": "두 양수 $a$, $b$에 대하여 $2a+3b=8$일 때, $\\dfrac{3}{a}+\\dfrac{2}{b}$의 최솟값은?",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$"
    ],
    "answer": "④",
    "solution": "$2a>0$, $3b>0$이므로 산술평균과 기하평균의 관계에 의하여 $$8=2a+3b\\ge 2\\sqrt{2a\\times 3b}=2\\sqrt{6ab}$$ $$\\sqrt{6ab}\\le 4 \\implies 6ab\\le 16 \\implies ab\\le\\frac{8}{3} \\quad (\\text{단, 등호는 } 2a=3b=4\\text{일 때 성립})$$ 따라서 $$\\frac{3}{a}+\\frac{2}{b}=\\frac{2a+3b}{ab}=\\frac{8}{ab}\\ge\\frac{8}{\\dfrac{8}{3}}=3$$ 이므로 구하는 최솟값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "산술평균과 기하평균의 관계를 이용해 두 양수의 역수 합의 최솟값을 구하는 대수 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3/a+2/b=(2a+3b)/(ab)=8/(ab)로 통분하고 산술·기하평균 부등식으로 ab<=8/3을 대입하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역수 합을 통분해 조건식을 대입하고 산술평균과 기하평균의 관계로 곱의 최댓값을 이용해 최솟값을 구하는 2단계 문항이다.",
    "primaryMethod": "2a+3b=8에 산술·기하평균 관계를 적용해 ab<=8/3을 구하고 3/a+2/b=(2a+3b)/(ab)=8/(ab)>=3으로 최솟값 3을 구한다.",
    "decisiveStep": "구하는 식 3/a+2/b를 통분하여 분자에 주어진 조건식 2a+3b=8이 나타나도록 (2a+3b)/(ab)로 변형하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-250",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "P147-Q11",
    "sourceLocation": "P147 #11",
    "displayNo": 11,
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-PROPOSITION",
    "category": "명제",
    "tags": [
      "H22-C2-06",
      "H22-C2-06-CORE",
      "H22-C2-06-PROPOSITION"
    ],
    "content": "다음은 실수 $x$, $y$에 대하여 $(x-y)^2\\ge -3xy$가 성립함을 증명하는 과정이다. $\\boxed{\\phantom{0}}$ 안에 들어갈 것으로 옳지 않은 것은?\n\n\n[증명] $$(x-y)^2-(-3xy)=x^2+\\boxed{①}+y^2=\\left(x+\\boxed{②}\\right)^2+\\boxed{③}y^2$$ 그런데 $\\left(x+\\boxed{②}\\right)^2\\ge 0$, $\\boxed{③}y^2;\\boxed{④};0$이므로 $(x-y)^2-(-3xy)\\ge 0$이 되어 $(x-y)^2\\ge -3xy$이다. 여기서 등호는 $x+\\boxed{②}=0$이고 $\\boxed{③}y^2=0$일 때, 즉 $\\boxed{⑤}$일 때 성립한다.",
    "choices": [
      "$xy$",
      "$\\dfrac{y}{2}$",
      "$\\dfrac{3}{2}$",
      "$\\ge$",
      "$x=y=0$"
    ],
    "answer": "③",
    "solution": "$$(x-y)^2-(-3xy)=(x^2-2xy+y^2)+3xy=x^2+\\boxed{xy}+y^2$$ $$=\\left(x^2+xy+\\frac{y^2}{4}-\\frac{y^2}{4}\\right)+y^2=\\left(x+\\boxed{\\frac{y}{2}}\\right)^2+\\boxed{\\frac{3}{4}}y^2$$ 그런데 $\\left(x+\\dfrac{y}{2}\\right)^2\\ge 0$, $\\dfrac{3}{4}y^2;\\boxed{\\ge};0$이므로 $(x-y)^2\\ge -3xy$이다. 여기서 등호는 $x+\\dfrac{y}{2}=0$이고 $\\dfrac{3}{4}y^2=0$일 때, 즉 $\\boxed{x=y=0}$일 때 성립한다. 따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절대부등식 증명 과정의 빈칸을 채우는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형 (x+y/2)^2+(3/4)y^2>=0을 통한 대수 증명 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수의 제곱이 0 이상임을 이용해 완전제곱식으로 절대부등식을 증명하는 과정을 완성하는 1~2단계 문항이다.",
    "primaryMethod": "(x-y)^2-(-3xy)=x^2+xy+y^2을 완전제곱식 (x+y/2)^2+(3/4)y^2>=0으로 변형하여 빈칸 ③에 3/2이 아닌 3/4이 들어감을 찾는다.",
    "decisiveStep": "x^2+xy+y^2=(x+y/2)^2+y^2-y^2/4=(x+y/2)^2+(3/4)y^2으로 완전제곱식을 완성하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-250",
    "problemTypeKey": "PT_ABSOLUTE_INEQUALITY_PROOF",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "P148-Q12",
    "sourceLocation": "P148 #12",
    "displayNo": 12,
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-PROPOSITION",
    "category": "명제",
    "tags": [
      "H22-C2-06",
      "H22-C2-06-CORE",
      "H22-C2-06-PROPOSITION"
    ],
    "content": "전체집합 $U$에 대하여 두 조건 $p$, $q$의 진리집합을 각각 $P$, $Q$라 하자. $p$가 $\\sim q$이기 위한 필요조건일 때, 다음 중 항상 옳은 것은?",
    "choices": [
      "$P-Q^C=\\varnothing$",
      "$P\\cap Q^C=P$",
      "$P\\cup Q^C=Q^C$",
      "$P\\cup Q=U$",
      "$Q^C-P=P^C$"
    ],
    "answer": "④",
    "solution": "$p$가 $\\sim q$이기 위한 필요조건이므로 $\\sim q \\Longrightarrow p$가 참이다. 따라서 두 진리집합 사이의 포함 관계는 $$Q^C \\subset P$$ 이다. $Q^C\\subset P$이면 $P\\cup Q^C=P$이므로 $$P\\cup Q=(P\\cup Q^C)\\cup Q=P\\cup(Q^C\\cup Q)=P\\cup U=U$$ 따라서 항상 옳은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "필요조건과 진리집합의 포함 관계로부터 항상 성립하는 집합 연산 등식을 찾는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "Q^C ⊂ P 포함 관계와 집합의 연산법칙으로 P∪Q=U를 유도하는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "필요조건의 정의를 진리집합의 포함 관계로 바꾸고 여집합·합집합 연산 성질을 적용하는 2단계 문항이다.",
    "primaryMethod": "p가 ~q이기 위한 필요조건(~q => p)으로부터 진리집합 포함 관계 Q^C ⊂ P를 도출하고 양변에 Q를 합집합하여 P∪Q=U가 항상 성립함을 판정한다.",
    "decisiveStep": "p가 ~q이기 위한 필요조건이라는 명제 관계를 진리집합의 포함 관계 Q^C ⊂ P로 바꾸는 단계",
    "crossConceptKeys": [
      "H22-C2-05-CORE"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-247",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
  },
  {
    "id": 13,
    "sourceQid": "P148-Q13",
    "sourceLocation": "P148 #13",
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
    "content": "함수 $y=6-2\\sqrt{-x+1}$의 그래프와 직선 $y=-x+k$가 제$1$사분면에서 만나도록 하는 모든 정수 $k$의 값의 합은?",
    "choices": [
      "$15$",
      "$18$",
      "$20$",
      "$21$",
      "$24$"
    ],
    "answer": "②",
    "solution": "함수 $y=6-2\\sqrt{-x+1}=-2\\sqrt{-(x-1)}+6$의 그래프는 점 $(1,6)$에서 시작하여 왼쪽 아래로 뻗어 나가며, $x=0$일 때 $y=6-2=4$이므로 점 $(0,4)$를 지난다. (i) 직선 $y=-x+k$가 시작점 $(1,6)$을 지날 때 $$6=-1+k \\implies k=7$$ (ii) 직선 $y=-x+k$가 $y$절편 $(0,4)$를 지날 때 $$4=0+k \\implies k=4$$ 제$1$사분면은 $y$축($x=0$)을 포함하지 않고 점 $(1,6)$은 제$1$사분면 위의 점이므로, 두 그래프가 제$1$사분면에서 만나도록 하는 $k$의 값의 범위는 $$4 < k \\le 7$$ 따라서 정수 $k$는 $5,6,7$이고, 그 합은 $5+6+7=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수와 직선이 제1사분면에서 만날 정수 k의 합을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1사분면 위 무리함수 호의 양 끝점 중 시작점은 사분면에 포함되고 y절편은 제외됨을 구분하여 경계 부등식을 세우는 3단계 문항이다.",
    "primaryMethod": "무리함수 y=-2√(-(x-1))+6의 제1사분면 위 양 끝점인 y절편 (0,4)(등호 제외, k=4)와 시작점 (1,6)(등호 포함, k=7)으로부터 4<k<=7의 정수 5, 6, 7의 합 18을 구한다.",
    "decisiveStep": "시작점 (1,6)은 제1사분면 내부 점이므로 k=7에 등호를 포함하고, y절편 (0,4)는 y축 위의 점이므로 k=4에 등호를 제외해 4<k<=7로 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 14,
    "sourceQid": "P148-Q14",
    "sourceLocation": "P148 #14",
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
    "content": "함수 $y=\\sqrt{x+16}$의 그래프와 $x$축, $y$축으로 둘러싸인 부분의 넓이를 $S$라 할 때, 함수 $y=-\\sqrt{16-x}-2$의 그래프와 직선 $x=16$ 및 $x$축, $y$축으로 둘러싸인 부분의 넓이는?",
    "choices": [
      "$S+32$",
      "$S+36$",
      "$S+48$",
      "$S+64$",
      "$2S+32$"
    ],
    "answer": "①",
    "solution": "함수 $y=-\\sqrt{16-x}-2$의 그래프는 함수 $y=\\sqrt{x+16}$의 그래프를 원점에 대하여 대칭이동한 그래프 $y=-\\sqrt{16-x}$를 $y$축의 방향으로 $-2$만큼 평행이동한 것이다. 이때 $0\\le x\\le 16$에서 곡선 $y=-\\sqrt{16-x}$와 $x$축, $y$축으로 둘러싸인 부분의 넓이는 원점 대칭에 의하여 $-16\\le x\\le 0$에서 곡선 $y=\\sqrt{x+16}$과 $x$축, $y$축으로 둘러싸인 부분의 넓이 $S$와 같다. 따라서 함수 $y=-\\sqrt{16-x}-2$의 그래프와 직선 $x=16$ 및 $x$축, $y$축으로 둘러싸인 부분의 넓이는 넓이 $S$에 가로의 길이가 $16$, 세로의 길이가 $2$인 직사각형의 넓이를 더한 것과 같으므로 $$S+16\\times 2=S+32$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수와 좌표축으로 둘러싸인 넓이 S를 이용해 대칭·평행이동된 곡선 영역의 넓이를 S로 나타내는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원점 대칭과 y축 평행이동 관계를 이용해 곡선으로 둘러싸인 도형의 넓이를 기존 넓이 S와 직사각형 넓이의 합으로 분해하는 3단계 문항이다.",
    "primaryMethod": "y=-√(16-x)-2가 y=√(x+16)을 원점 대칭이동한 후 y축 방향으로 -2만큼 평행이동한 것임을 이용해 구하는 넓이를 S와 가로 16, 세로 2인 직사각형의 넓이의 합 S+32로 구한다.",
    "decisiveStep": "곡선 y=-√(16-x)-2 아래 영역을 직선 y=-2를 기준으로 가로 16×세로 2 직사각형과 넓이 S인 원점 대칭 곡선 영역으로 분할하는 단계",
    "crossConceptKeys": [
      "H22-C2-04-SYMMETRY",
      "H22-C2-04-TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-267",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 15,
    "sourceQid": "P148-Q15",
    "sourceLocation": "P148 #15",
    "displayNo": 15,
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
    "content": "함수 $y=a\\sqrt{bx}$에 대하여 보기에서 옳은 것만을 있는 대로 고른 것은? (단, $a$, $b$는 $0$이 아닌 상수이다.)\n\n\n<보기> ㄱ. $y=-a\\sqrt{-bx}$의 그래프와 원점에 대하여 대칭이다. ㄴ. $a<0$, $b>0$이면 그래프는 제$4$사분면을 지난다. ㄷ. 그래프를 $x$축의 방향으로 $c$만큼, $y$축의 방향으로 $-d$만큼 평행이동하면 $y=a\\sqrt{bx-bc}-d$의 그래프가 된다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $y=-a\\sqrt{-bx}$의 그래프를 원점에 대하여 대칭이동한 그래프의 식은 $$-y=-a\\sqrt{-b(-x)} \\implies y=a\\sqrt{bx}$$ 이므로 원점에 대하여 대칭이다. (참) ㄴ. $a<0$, $b>0$이면 정의역은 $\\{x\\mid x\\ge 0\\}$, 치역은 $\\{y\\mid y\\le 0\\}$이므로 그래프는 원점에서 오른쪽 아래로 뻗어 제$4$사분면을 지난다. (참) ㄷ. $y=a\\sqrt{bx}$의 그래프를 $x$축의 방향으로 $c$만큼, $y$축의 방향으로 $-d$만큼 평행이동한 그래프의 식은 $$y+d=a\\sqrt{b(x-c)} \\implies y=a\\sqrt{bx-bc}-d$$ 이다. (참) 따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기본형 무리함수 y=a√(bx)의 대칭이동, 사분면, 평행이동 성질을 판별하는 합답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원점 대칭이동 식 변형, 부호에 따른 정의역·치역 부호 판정, 평행이동 식 전개를 확인하는 개념 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수 기본형의 원점 대칭, 계수 부호별 사분면 위치, 평행이동 식 전개 규칙을 종합 점검하는 2단계 문항이다.",
    "primaryMethod": "기본형 무리함수 y=a√(bx)에 대해 원점 대칭이동 식 일치(ㄱ 참), a<0·b>0일 때 정의역 x>=0·치역 y<=0으로 제4사분면 통과(ㄴ 참), (c,-d) 평행이동 식 y=a√(bx-bc)-d(ㄷ 참)를 판정한다.",
    "decisiveStep": "평행이동 시 b(x-c)=bx-bc로 전개됨과 a<0, b>0일 때 제4사분면을 지남을 각각 확인하는 단계",
    "crossConceptKeys": [
      "H22-C2-04-SYMMETRY",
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
    "id": 16,
    "sourceQid": "P148-Q16",
    "sourceLocation": "P148 #16",
    "displayNo": 16,
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION",
    "category": "함수",
    "tags": [
      "H22-C2-07",
      "H22-C2-07-FUNCTION_COMPOSITION",
      "H22-C2-07-FUNCTION"
    ],
    "content": "$x\\ne 0$, $x\\ne\\dfrac{1}{2}$, $x\\ne 1$일 때, 함수 $f(x)=1-\\dfrac{1}{2x}$에 대하여 $$f^1(x)=f(x),\\quad f^{n+1}(x)=(f\\circ f^n)(x); (n\\text{은 자연수})$$ 로 정의하자. $f^{203}(x)=\\dfrac{bx+c}{2x+a}$일 때, $a+b+c$의 값은? (단, $a$, $b$, $c$는 상수이다.)",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "①",
    "solution": "$$f^1(x)=f(x)=1-\\frac{1}{2x}=\\frac{2x-1}{2x}$$ $$f^2(x)=f(f^1(x))=\\frac{2\\cdot\\dfrac{2x-1}{2x}-1}{2\\cdot\\dfrac{2x-1}{2x}}=\\frac{x-1}{2x-1}$$ $$f^3(x)=f(f^2(x))=\\frac{2\\cdot\\dfrac{x-1}{2x-1}-1}{2\\cdot\\dfrac{x-1}{2x-1}}=\\frac{-1}{2x-2}$$ $$f^4(x)=f(f^3(x))=\\frac{2\\cdot\\dfrac{-1}{2x-2}-1}{2\\cdot\\dfrac{-1}{2x-2}}=x$$ 따라서 $f^n(x)$는 주기가 $4$이고 $203=4\\times 50+3$이므로 $$f^{203}(x)=f^3(x)=\\frac{-1}{2x-2}$$ 따라서 $a=-2$, $b=0$, $c=-1$이므로 $$a+b+c=-2+0+(-1)=-3$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 반복 합성 규칙성을 찾아 203회 합성식을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f^1, f^2, f^3, f^4(x)=x의 4주기 순환을 계산해 203=4×50+3으로 나머지를 구하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 거듭 합성을 직접 4회 전개하여 항등함수가 나오는 주기를 찾고 나머지 정리로 고차 합성식을 구하는 3단계 문항이다.",
    "primaryMethod": "유리함수 f(x)=(2x-1)/(2x)를 반복 합성해 f^4(x)=x인 4주기 규칙을 찾고 203=4×50+3으로부터 f^203(x)=f^3(x)=-1/(2x-2)를 얻어 a=-2, b=0, c=-1 및 합 -3을 구한다.",
    "decisiveStep": "f^1, f^2, f^3, f^4(x)=x를 차례로 계산해 주기가 4인 항등함수 순환임을 발견하는 단계",
    "crossConceptKeys": [
      "H22-C2-08-FUNCTION_BASIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 17,
    "sourceQid": "P149-Q17",
    "sourceLocation": "P149 #17",
    "displayNo": 17,
    "sourceOrdinal": 17,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-PROPOSITION",
    "category": "명제",
    "tags": [
      "H22-C2-06",
      "H22-C2-06-CORE",
      "H22-C2-06-PROPOSITION"
    ],
    "content": "전체집합 $U=\\{1,2,3,4,6\\}$의 공집합이 아닌 부분집합 $P$에 대하여 명제 $$\\text{‘집합 } P\\text{의 어떤 원소 } x\\text{에 대하여 } x\\text{는 } 3\\text{의 배수이다.’}$$ 가 참이 되도록 하는 집합 $P$의 개수를 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$24$",
    "solution": "명제 ‘집합 $P$의 어떤 원소 $x$에 대하여 $x$는 $3$의 배수이다.’가 참이 되려면 집합 $P$의 원소 중에는 $3$의 배수인 $3$ 또는 $6$이 적어도 하나 속해야 한다. 전체집합 $U=\\{1,2,3,4,6\\}$의 부분집합 중\n\n\n* $3\\in P$인 부분집합 $P$의 개수는 $2^{5-1}=2^4=16$\n* $6\\in P$인 부분집합 $P$의 개수는 $2^{5-1}=2^4=16$\n* $3\\in P$이고 $6\\in P$인 부분집합 $P$의 개수는 $2^{5-2}=2^3=8$ 따라서 구하는 집합 $P$의 개수는 $$16+16-8=24$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "'어떤'이 포함된 명제가 참이 되도록 하는 부분집합의 개수를 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3 또는 6을 적어도 하나 포함하는 부분집합의 개수를 2^4+2^4-2^3=24로 세는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'어떤'을 포함한 명제의 참·거짓 조건을 특정 원소를 적어도 하나 포함하는 부분집합의 개수 문제로 연결하는 2단계 서술형 문항이다.",
    "primaryMethod": "'어떤 원소 x에 대하여 x는 3의 배수이다'가 참이 되려면 부분집합 P가 3 또는 6을 적어도 하나 포함해야 하므로 2^4+2^4-2^3=24개를 구한다.",
    "decisiveStep": "'어떤'이 들어간 존재명제의 참 조건을 부분집합 P가 \\{3,6\\}의 원소를 적어도 하나 포함할 조건으로 해석하는 단계",
    "crossConceptKeys": [
      "H22-C2-05-CORE"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-244",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 18,
    "sourceQid": "P149-Q18",
    "sourceLocation": "P149 #18",
    "displayNo": 18,
    "sourceOrdinal": 18,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-07-FUNCTION",
    "category": "함수",
    "tags": [
      "H22-C2-07",
      "H22-C2-07-FUNCTION_INVERSE",
      "H22-C2-07-FUNCTION"
    ],
    "content": "집합 $X=\\{1,2,3,4,5,6,7\\}$에 대하여 역함수가 존재하는 함수 $f: X \\to X$가 다음 조건을 만족시킨다.\n\n\n(가) $x=1,2,6$일 때 $(f\\circ f)(x)+f^{-1}(x)=2x$이다. (나) $f(3)+f(5)=10$ (다) $f(6)\\ne 6$\n\n\n$f(3)\\times{f(6)+f(7)}$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$30$",
    "solution": "함수 $f$는 역함수가 존재하므로 일대일대응이다. 조건 (가)에 $x=1$을 대입하면 $(f\\circ f)(1)+f^{-1}(1)=2$이고 $(f\\circ f)(1)\\in X$, $f^{-1}(1)\\in X$이므로 $$(f\\circ f)(1)=f^{-1}(1)=1 \\implies f(1)=1$$ 조건 (가)에 $x=2$를 대입하면 $(f\\circ f)(2)+f^{-1}(2)=4$이고 $f(1)=1$인 일대일대응이므로 $(f\\circ f)(2)=1$ 또는 $f^{-1}(2)=1$이면 모순이다. 따라서 $$(f\\circ f)(2)=f^{-1}(2)=2 \\implies f(2)=2$$ 조건 (가)에 $x=6$을 대입하면 $(f\\circ f)(6)+f^{-1}(6)=12$이고 조건 (다)에서 $f(6)\\ne 6$이므로 ${(f\\circ f)(6),f^{-1}(6)}=\\{5,7\\}$이다. (i) $(f\\circ f)(6)=7$, $f^{-1}(6)=5$일 때 $f(5)=6$이므로 조건 (나)에서 $f(3)=4$이다. 이때 남은 원소 $4,6,7$에 대하여 $f(6)\\in{3,5,7}$ 중 어느 경우에도 $(f\\circ f)(6)=7$을 만족시키지 못해 모순이다. (ii) $(f\\circ f)(6)=5$, $f^{-1}(6)=7$일 때 $f(7)=6$이고, 조건 (나)에서 $f(3)+f(5)=10$이므로 ${f(3),f(5)}=\\{3,7\\}$이다. 따라서 남은 함숫값에 의하여 $f(6)=4$, $(f\\circ f)(6)=f(4)=5$이다. 이때 $f(5)=5$는 $f(4)=5$와 모순이고 $f(5)=3$이어도 ${f(3),f(5)}=\\{3,7\\}$에서 $f(3)=3$, $f(5)=7$이다. 따라서 $f(3)=3$, $f(4)=5$, $f(5)=7$, $f(6)=4$, $f(7)=6$이므로 $$f(3)\\times{f(6)+f(7)}=3\\times(4+6)=30$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유한집합에서 정의된 일대일대응의 합성·역함수 조건으로 각 원소의 함숫값을 추론하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=1, 2, 6에서의 합 조건과 일대일대응 성질로 케이스를 분류해 모순을 소거하는 논리 추론 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한집합의 일대일대응에서 합성함수와 역함수의 합 등식을 만족시키는 순서쌍을 경우별로 나누고 모순을 제거해 대응 전체를 복원하는 5단계 최고난도 문항이다.",
    "primaryMethod": "일대일대응 조건과 (f∘f)(x)+f^{-1}(x)=2x에 x=1, 2, 6을 대입해 f(1)=1, f(2)=2를 확정하고, (f∘f)(6)=5, f^{-1}(6)=7에서 f(7)=6, f(6)=4, f(4)=5, f(3)=3, f(5)=7을 결정해 f(3){f(6)+f(7)}=30을 구한다.",
    "decisiveStep": "(f∘f)(6)+f^{-1}(6)=12와 f(6)≠6으로부터 {(f∘f)(6), f^{-1}(6)}=\\{5,7\\}의 두 경우를 나누어 일대일대응 모순을 검증하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_COMPOSITION",
      "H22-C2-07-FUNCTION_BASIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 19,
    "sourceQid": "P149-Q19",
    "sourceLocation": "P149 #19",
    "displayNo": 19,
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "함수 $y=\\dfrac{x}{3x-4}$의 그래프 위의 점 중에서 제$1$사분면에 있는 점을 $\\mathrm{P}$, 제$4$사분면에 있는 점을 $\\mathrm{Q}$라 할 때, 점 $\\mathrm{P}$에서 $x$축, $y$축에 내린 수선의 발을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 점 $\\mathrm{Q}$에서 $x$축, $y$축에 내린 수선의 발을 각각 $\\mathrm{C}$, $\\mathrm{D}$라 하자. 두 사각형 $\\mathrm{OAPB}$, $\\mathrm{ODQC}$가 정사각형일 때, $\\overline{\\mathrm{OP}}:\\overline{\\mathrm{OQ}}=m:n$이다. $m+n$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $\\mathrm{O}$는 원점이고, $m$, $n$은 서로소인 자연수이다.)",
    "choices": [],
    "answer": "$8$",
    "solution": "함수 $y=\\dfrac{x}{3x-4}=\\dfrac{4}{3(3x-4)}+\\dfrac{1}{3}$의 점근선은 $x=\\dfrac{4}{3}$, $y=\\dfrac{1}{3}$이다. 점 $\\mathrm{P}$는 제$1$사분면 위의 점이므로 $x$좌표를 $a$ ($a>\\dfrac{4}{3}$)라 하면 $\\mathrm{P}\\left(a,\\dfrac{a}{3a-4}\\right)$이고, 사각형 $\\mathrm{OAPB}$가 정사각형이므로 $\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OB}}$에서 $$a=\\frac{a}{3a-4} \\implies 3a-4=1 \\implies a=\\frac{5}{3}$$ 따라서 $\\mathrm{P}\\left(\\dfrac{5}{3},\\dfrac{5}{3}\\right)$이다. 또, 점 $\\mathrm{Q}$는 제$4$사분면 위의 점이므로 $x$좌표를 $b$ ($0<b<\\dfrac{4}{3}$)라 하면 $\\mathrm{Q}\\left(b,\\dfrac{b}{3b-4}\\right)$이고, 사각형 $\\mathrm{ODQC}$가 정사각형이므로 $\\overline{\\mathrm{OC}}=\\overline{\\mathrm{OD}}$에서 $$b=-\\frac{b}{3b-4} \\implies 3b-4=-1 \\implies b=1$$ 따라서 $\\mathrm{Q}(1,-1)$이다. 이때 $\\overline{\\mathrm{OP}}=\\dfrac{5\\sqrt{2}}{3}$, $\\overline{\\mathrm{OQ}}=\\sqrt{2}$이므로 $$\\overline{\\mathrm{OP}}:\\overline{\\mathrm{OQ}}=\\frac{5\\sqrt{2}}{3}:\\sqrt{2}=5:3$$ 따라서 $m=5$, $n=3$이므로 $m+n=5+3=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 두 정사각형 OAPB, ODQC가 포함된 그래프가 제시되어 있고 해설은 y=x, y=-x와의 교점 방정식 풀이이므로 별도의 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수 위의 점이 좌표축과 정사각형을 이룰 조건을 사분면별 부호에 맞추어 y=x, y=-x와의 교점으로 해석하는 3단계 서술형 문항이다.",
    "primaryMethod": "제1사분면의 정사각형 조건 a=a/(3a-4)에서 P(5/3,5/3)을 구하고 제4사분면의 정사각형 조건 b=-b/(3b-4)에서 Q(1,-1)을 구해 OP:OQ=5:3으로부터 m+n=8을 계산한다.",
    "decisiveStep": "정사각형 조건으로부터 제1사분면 점 P는 y=x 위에, 제4사분면 점 Q는 y=-x 위에 놓임을 이용해 각각의 방정식을 세우는 단계",
    "crossConceptKeys": [
      "H22-C2-01-COORDINATE_METRIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-265",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 20,
    "sourceQid": "P149-Q20",
    "sourceLocation": "P149 #20",
    "displayNo": 20,
    "sourceOrdinal": 20,
    "questionType": "서답형",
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
    "content": "함수 $y=\\sqrt{ax+b}$의 역함수의 그래프가 두 점 $(3,0)$, $(5,8)$을 지날 때, $a+b$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $a$, $b$는 상수이다.)",
    "choices": [],
    "answer": "$11$",
    "solution": "함수 $y=\\sqrt{ax+b}$의 역함수의 그래프가 점 $(3,0)$을 지나므로 원래 함수 $y=\\sqrt{ax+b}$의 그래프는 점 $(0,3)$을 지난다. $$3=\\sqrt{b} \\implies b=9$$ 또, 함수 $y=\\sqrt{ax+9}$의 역함수의 그래프가 점 $(5,8)$을 지나므로 원래 함수 $y=\\sqrt{ax+9}$의 그래프는 점 $(8,5)$를 지난다. $$5=\\sqrt{8a+9} \\implies 8a+9=25 \\implies 8a=16 \\implies a=2$$ $$\\therefore; a+b=2+9=11$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수가 지나는 두 점의 좌표로부터 무리함수의 미정계수를 구하는 서술형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y=x 대칭 성질로 원래 무리함수가 점 (0, 3), (8, 5)를 지남을 이용해 대입하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 그래프 위의 점을 원래 함수 위의 대칭점으로 바꾸어 미정계수를 구하는 1~2단계 기본 서술형 문항이다.",
    "primaryMethod": "역함수가 두 점 (3,0), (5,8)을 지남을 이용해 원래 무리함수 y=√(ax+b)에 대칭점 (0,3), (8,5)를 대입하여 b=9, a=2 및 합 11을 구한다.",
    "decisiveStep": "역함수 그래프 위의 두 점 (3,0), (5,8)을 y=x 대칭 성질로 원래 함수 위의 점 (0,3), (8,5)로 바꾸는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  }
];
