/* 2025 순천매산여고 고1 2학기 기말 공통수학2 — SOURCE_BALANCED 유사2.
 * 문제·해설·정답: 신규 작성. SVG 제작은 별도 Codex 엔진 담당.
 * 원본 대응 23문항 / 객관식20 + 서술형3 / 100점.
 * 검증: 생성 스크립트의 구조검증을 통과. 수학 검산 결과는 별도 보고서를 참조.
 */
window.examTitle = "25_매산여고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2025 순천매산여고 고1 2학기 기말 공통수학2 유사2";
window.questionBank = [
  {
    "id": 1,
    "number": 1,
    "score": 3.7,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$m=4$일 때, “$x\\le3k-1$인 모든 실수 $x$는 $x<2m+1$을 만족한다”라는 명제가 참이 되는 정수 $k$의 최댓값을 구하시오. [3.7점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "① 명제의 결론부터 간단히 정리한다.\n$m=4$이므로\n$2m+1=2\\times4+1=9$이다.\n따라서 결론은 $x<9$이다.\n\n② 조건 $x\\le3k-1$에는 끝값 $x=3k-1$도 들어 있다.\n이 끝값까지 모두 $9$보다 작아야 명제가 참이다.\n$3k-1<9$\n$3k<10$\n$k<\\dfrac{10}{3}$\n\n③ $\\dfrac{10}{3}=3+\\dfrac13$이므로 이를 만족하는 가장 큰 정수는 $k=3$이다.\n실제로 $k=3$이면 $x\\le8$인 모든 $x$가 $x<9$를 만족한다.\n반면 $k=4$이면 $x=11$이 조건을 만족하지만 결론은 만족하지 않는다.\n따라서 정답은 ① $3$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 1,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q1",
    "image": "",
    "solutionImage": "",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "EXEMPT",
        "reason": "계산·논리 서술만으로 해설 완결"
      }
    },
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "standardUnit": "명제",
    "standardUnitOrder": 6,
    "subUnit": "명제 핵심 개념",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-248",
    "problemTypeKey": "PT_PROPOSITION_PARAMETER_CONDITION",
    "templateKey": "TPL_IMPLICATION_INTERVAL_PARAMETER",
    "difficultyBucket": 2,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_TRUTH_SET_INCLUSION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "NONE",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked"
  },
  {
    "id": 2,
    "number": 2,
    "score": 3.6,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "전체집합 $U=\\{1,2,\\ldots,9\\}$의 부분집합 $A,B$가 $(A^C\\cup B)\\cap A=\\{1,4,6\\}$, $(A\\cup B^C)^C=\\{3,8\\}$을 만족한다. $|B^C|$의 값은? [3.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "① 첫 번째 집합의 조건을 정리한다.\n$(A^C\\cup B)\\cap A$\n$=(A^C\\cap A)\\cup(B\\cap A)$ (분배법칙)\n$=\\varnothing\\cup(A\\cap B)$\n$=A\\cap B$이다.\n따라서 $A\\cap B=\\{1,4,6\\}$이다.\n\n② 두 번째 조건에는 드모르간 법칙을 쓴다.\n$(A\\cup B^C)^C$\n$=A^C\\cap(B^C)^C$\n$=A^C\\cap B$이다.\n따라서 $A^C\\cap B=\\{3,8\\}$이다.\n\n③ 집합 $B$는 $A$에 속하는 원소와 속하지 않는 원소로 나뉜다.\n$B=(A\\cap B)\\cup(A^C\\cap B)$\n$=\\{1,4,6\\}\\cup\\{3,8\\}$\n$=\\{1,3,4,6,8\\}$이다.\n전체집합 $U$에는 원소가 $9$개이고 $B$에는 $5$개가 있다.\n$|B^C|=9-5=4$\n따라서 정답은 ③ $4$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 2,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q2",
    "image": "",
    "solutionImage": "",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "EXEMPT",
        "reason": "계산·논리 서술만으로 해설 완결"
      }
    },
    "standardUnitKey": "H22-C2-05",
    "subUnitKey": "H22-C2-05-CORE",
    "standardUnit": "집합",
    "standardUnitOrder": 5,
    "subUnit": "집합 핵심 개념",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-241",
    "problemTypeKey": "PT_SET_OPERATION_LAW",
    "templateKey": "TPL_OPERATION_LAW_COMPOSITE",
    "difficultyBucket": 2,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_SET_DIFFERENCE_COMPLEMENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked"
  },
  {
    "id": 3,
    "number": 3,
    "score": 3.7,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "집합 $X=\\{2,4,6\\}$에서 $f:2\\mapsto4,4\\mapsto6,6\\mapsto2$와 $g:2\\mapsto6,4\\mapsto2,6\\mapsto4$는 전단사 함수이다. $(f\\circ g^{-1}\\circ f)(2)+(g\\circ f)^{-1}(6)$을 구하면? [3.7점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "③",
    "solution": "① 합성함수는 괄호 안쪽부터 계산한다.\n$(f\\circ g^{-1}\\circ f)(2)$\n$=f(g^{-1}(f(2)))$이다.\n주어진 대응에서 $f(2)=4$이다.\n$g(6)=4$이므로 $g^{-1}(4)=6$이다.\n또 $f(6)=2$이다.\n따라서 첫 번째 값은 $2$이다.\n\n② 이제 $g\\circ f$의 대응을 구한다.\n$2\\xrightarrow{f}4\\xrightarrow{g}2$\n$4\\xrightarrow{f}6\\xrightarrow{g}4$\n$6\\xrightarrow{f}2\\xrightarrow{g}6$\n따라서 $(g\\circ f)(2)=2$, $(g\\circ f)(4)=4$, $(g\\circ f)(6)=6$이다.\n모든 원소를 자기 자신으로 보내므로 역함수도 같다.\n$(g\\circ f)^{-1}(6)=6$\n\n③ 구한 두 값을 더한다.\n$2+6=8$\n따라서 정답은 ③ $8$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 3,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q3",
    "image": "assets/images/25_매산여고_2학기_기말_고1_유사2/q3-problem-20261129-5ea72748.svg",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q3-solution-20261129-ed1e9ef2.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "BENEFICIAL",
        "reason": "대응표는 글로 완결되지만 화살표도가 합성·치역 구조 이해에 유익함"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "합성 및 역함수 대응 화살표 추적을 단계별 강조"
      }
    },
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "standardUnit": "함수",
    "standardUnitOrder": 7,
    "subUnit": "합성함수",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_INVERSE_COMPOSITION",
    "templateKey": "TPL_INVERSE_COMPOSITION_VALUE",
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_INVERSE_FUNCTION"
    ],
    "conditionKeys": [
      "COND_FUNCTION_BIJECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "sourceDiagramModel": {
      "X": [
        2,
        4,
        6
      ],
      "f": [
        [
          2,
          4
        ],
        [
          4,
          6
        ],
        [
          6,
          2
        ]
      ],
      "g": [
        [
          2,
          6
        ],
        [
          4,
          2
        ],
        [
          6,
          4
        ]
      ]
    },
    "imageAlt": "발문에 주어진 두 전단사 함수 f와 g의 원소별 대응을 표시한다.",
    "imageCaption": "발문에 주어진 두 전단사 함수 f와 g의 원소별 대응을 표시한다.",
    "imageSize": "full",
    "solutionImageAlt": "함수 f와 g의 화살표를 정방향·역방향으로 따라 합성함수와 역함수의 값을 결정한다.",
    "solutionImageCaption": "함수 f와 g의 화살표를 정방향·역방향으로 따라 합성함수와 역함수의 값을 결정한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 4,
    "number": 4,
    "score": 3.5,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$x\\ne0,2$에서 항등식 $\\frac{bx+c}{x^2+ax}-\\frac3x=\\frac4{x(x-2)}$가 성립한다. $a+b-c$를 구하면? [3.5점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$7$"
    ],
    "answer": "④",
    "solution": "① 분수식을 한쪽에 모아 분자를 비교할 수 있게 만든다.\n$\\dfrac{bx+c}{x^2+ax}=\\dfrac3x+\\dfrac4{x(x-2)}$\n$=\\dfrac{3(x-2)+4}{x(x-2)}$\n$=\\dfrac{3x-2}{x(x-2)}$이다.\n또 $x^2+ax=x(x+a)$이다.\n따라서\n$\\dfrac{bx+c}{x(x+a)}=\\dfrac{3x-2}{x(x-2)}$이다.\n\n② 양쪽에 $x(x+a)(x-2)$를 곱해 항등식으로 만든다.\n$(bx+c)(x-2)=(3x-2)(x+a)$\n$bx^2+(c-2b)x-2c=3x^2+(3a-2)x-2a$\n이 식은 모든 허용된 $x$에서 성립하므로 같은 차수의 계수가 같다.\n$x^2$의 계수: $b=3$\n상수항: $-2c=-2a$이므로 $c=a$\n$x$의 계수: $c-2b=3a-2$\n\n③ $b=3$, $c=a$를 대입한다.\n$a-6=3a-2$\n$-4=2a$\n$a=-2$\n$c=-2$, $b=3$이다.\n\n④ 구하는 값을 계산한다.\n$a+b-c=-2+3-(-2)=3$\n따라서 정답은 ④ $3$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 4,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q4",
    "image": "",
    "solutionImage": "",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "EXEMPT",
        "reason": "계산·논리 서술만으로 해설 완결"
      }
    },
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "standardUnit": "유리함수",
    "standardUnitOrder": 8,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-263",
    "problemTypeKey": "PT_RATIONAL_EXPRESSION",
    "templateKey": "TPL_RATIONAL_EXPRESSION_SIMPLIFY",
    "difficultyBucket": 2,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked"
  },
  {
    "id": 5,
    "number": 5,
    "score": 3.6,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$a>0$일 때 $y=\\sqrt{ax+8}+b$의 정의역은 $[-2,\\infty)$이고 치역은 $[3,\\infty)$이다. $a+b$는? [3.6점]",
    "choices": [
      "$-1$",
      "$1$",
      "$7$",
      "$8$",
      "$11$"
    ],
    "answer": "③",
    "solution": "① 제곱근 안의 식은 $0$ 이상이어야 한다.\n$ax+8\\ge0$\n$a>0$이므로 양변을 $a$로 나누면\n$x\\ge-\\dfrac8a$이다.\n따라서 정의역은 $[-\\dfrac8a,\\infty)$이다.\n\n② 주어진 정의역은 $[-2,\\infty)$이므로 시작점이 같다.\n$-\\dfrac8a=-2$\n$8=2a$\n$a=4$\n\n③ $a>0$이므로 $x$가 커질수록 $\\sqrt{ax+8}$도 커진다.\n가장 작은 값은 근호 안이 $0$일 때의 $0$이다.\n따라서 $y$의 최솟값은 $b$이고 치역은 $[b,\\infty)$이다.\n주어진 치역 $[3,\\infty)$와 비교하면 $b=3$이다.\n\n④ $a+b=4+3=7$\n따라서 정답은 ③ $7$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 5,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q5",
    "image": "",
    "solutionImage": "",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "EXEMPT",
        "reason": "계산·논리 서술만으로 해설 완결"
      }
    },
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "standardUnit": "무리함수",
    "standardUnitOrder": 9,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-268",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT",
    "difficultyBucket": 2,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_RADICAL_FUNCTION_DOMAIN_RANGE"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked"
  },
  {
    "id": 6,
    "number": 6,
    "score": 3.8,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "분수함수 $y=\\frac{ax+2}{x-4}$($a$는 실수)를 $x$축 방향으로 $p$, $y$축 방향으로 $q$만큼 평행이동했더니 $y=\\frac{2x-12}{x-5}$가 되었다. $a+2p+q$는? [3.8점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "① 먼저 분자를 분모 $x-4$의 배수와 나머지로 나눈다.\n$ax+2=a(x-4)+(4a+2)$\n따라서 원래 함수는\n$y=a+\\dfrac{4a+2}{x-4}$이다.\n\n② 그래프를 오른쪽으로 $p$, 위쪽으로 $q$만큼 옮기면\n$y=a+q+\\dfrac{4a+2}{x-(4+p)}$가 된다.\n평행이동할 때 분수의 분자에 있는 상수 $4a+2$는 변하지 않는다.\n\n③ 주어진 이동 결과도 같은 꼴로 바꾼다.\n$2x-12=2(x-5)-2$\n$\\dfrac{2x-12}{x-5}=2-\\dfrac2{x-5}$이다.\n\n④ 두 식의 수직점근선, 분수의 분자, 수평점근선을 차례로 비교한다.\n$4+p=5$이므로 $p=1$\n$4a+2=-2$\n$4a=-4$\n$a=-1$\n$a+q=2$이므로 $q=3$\n\n⑤ $a+2p+q=-1+2\\times1+3=4$\n따라서 정답은 ① $4$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 6,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q6",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q6-solution-20261129-3f5cb18f.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "이동 후 수평·수직 점근선과 미지 a의 나머지 계수 4a+2=−2를 역복원"
      }
    },
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "standardUnit": "유리함수",
    "standardUnitOrder": 8,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-260",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_RATIONAL_FUNCTION_ASYMPTOTE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "a=-1로 역복원한 원함수의 중심 (4,-1)이 평행이동 후 (5,2)가 된다.",
    "solutionImageCaption": "a=-1로 역복원한 원함수의 중심 (4,-1)이 평행이동 후 (5,2)가 된다.",
    "solutionImageSize": "full"
  },
  {
    "id": 7,
    "number": 7,
    "score": 3.8,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "실수 $a>2$에 대하여 $1\\le x\\le3$에서 정의된 무리함수 $y=\\sqrt{ax-2}+1$의 치역이 $[3,b]$이다. $b$의 값은? [3.8점]",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$8$",
      "$11$"
    ],
    "answer": "②",
    "solution": "① $a>2$이므로 $a$는 양수이다.\n따라서 $x$가 커지면 $ax-2$가 커지고, $\\sqrt{ax-2}+1$도 커진다.\n정의역 $1\\le x\\le3$에서 최솟값은 $x=1$, 최댓값은 $x=3$에서 나온다.\n\n② 치역의 왼쪽 끝이 $3$이므로\n$f(1)=3$이다.\n$\\sqrt{a\\times1-2}+1=3$\n$\\sqrt{a-2}=2$\n$a-2=4$\n$a=6$\n이 값은 조건 $a>2$를 만족한다.\n\n③ 치역의 오른쪽 끝 $b$는 $f(3)$이다.\n$b=\\sqrt{6\\times3-2}+1$\n$=\\sqrt{16}+1$\n$=4+1=5$\n따라서 정답은 ② $5$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 7,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q7",
    "image": "",
    "solutionImage": "",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "EXEMPT",
        "reason": "계산·논리 서술만으로 해설 완결"
      }
    },
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "standardUnit": "무리함수",
    "standardUnitOrder": 9,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_EXTREMUM",
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_FUNCTION_MONOTONICITY"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked"
  },
  {
    "id": 8,
    "number": 8,
    "score": 3.9,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$x>-3$에서 $y=x+3+\\frac{c}{x+3}$($c>0$)가 $x=1$에서 최솟값 $m$을 갖는다. $c+m$의 값은? [3.9점]",
    "choices": [
      "$8$",
      "$16$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "① 분모가 양수인 꼴로 치환한다.\n$t=x+3$이라 두면 $x>-3$이므로 $t>0$이다.\n주어진 함수는\n$y=t+\\dfrac ct$가 된다.\n또 $c>0$이므로 두 항 $t$, $\\dfrac ct$는 모두 양수이다.\n\n② 산술평균과 기하평균의 관계에 의하여\n$t+\\dfrac ct\\ge2\\sqrt{t\\cdot\\dfrac ct}$\n$=2\\sqrt c$이다.\n등호는 두 항이 같을 때, 즉\n$t=\\dfrac ct$\n$t^2=c$\n$t=\\sqrt c$일 때 성립한다. ($t>0$)\n\n③ 최솟값을 갖는 곳이 $x=1$이므로\n$t=1+3=4$이다.\n따라서 $\\sqrt c=4$\n$c=16$\n\n④ 최솟값은\n$m=2\\sqrt{16}=8$이다.\n$c+m=16+8=24$\n따라서 정답은 ⑤ $24$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 8,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q8",
    "image": "",
    "solutionImage": "",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "EXEMPT",
        "reason": "계산·논리 서술만으로 해설 완결"
      }
    },
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "standardUnit": "유리함수",
    "standardUnitOrder": 8,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INEQUALITY",
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_AM_GM"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_FUNCTION_VALUE_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked"
  },
  {
    "id": 9,
    "number": 9,
    "score": 3.9,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$f(x)=x^3-7x^2+15x-5$, $g(x)=x+3$이다. $2\\in X$인 공집합 아닌 실수의 부분집합 $X$에 대하여 모든 $x\\in X$에서 $f(x)=g(x)$가 성립한다. 가능한 집합 $X$의 개수는? [3.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "③",
    "solution": "① 집합 $X$의 모든 원소 $x$에서 $f(x)=g(x)$가 성립해야 한다.\n따라서 먼저 $f(x)=g(x)$를 푼다.\n$x^3-7x^2+15x-5=x+3$\n$x^3-7x^2+14x-8=0$\n$(x-1)(x-2)(x-4)=0$\n$x=1,\\ 2,\\ 4$이다.\n즉, $X$에는 $1,2,4$ 이외의 수가 들어갈 수 없다.\n\n② 문제에서 $2\\in X$이므로 $2$는 반드시 들어간다.\n나머지 원소 $1$은 넣거나 넣지 않는 $2$가지 선택이 있다.\n원소 $4$도 넣거나 넣지 않는 $2$가지 선택이 있다.\n\n③ 가능한 집합은\n$\\{2\\},\\ \\{1,2\\},\\ \\{2,4\\},\\ \\{1,2,4\\}$이다.\n따라서 개수는 $2\\times2=4$개이다.\n정답은 ③ $4$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 9,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q9",
    "image": "",
    "solutionImage": "",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "EXEMPT",
        "reason": "계산·논리 서술만으로 해설 완결"
      }
    },
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "standardUnit": "함수",
    "standardUnitOrder": 7,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-251",
    "problemTypeKey": "PT_FUNCTION_EQUALITY",
    "templateKey": "TPL_EQUAL_FUNCTION_DOMAIN_SELECTION",
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_SUBSET_COUNTING"
    ],
    "conditionKeys": [
      "COND_NONEMPTY_SELECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked"
  },
  {
    "id": 10,
    "number": 10,
    "score": 4.1,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "조건 $p:-8\\le x<12$, $q:(x-2a)(x-4a)>0$가 주어졌다. 명제 “$\\sim q$이면 $p$이다”가 참이 되도록 하는 정수 $a$는 몇 개인가? [4.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "① 명제 '$\\sim q$이면 $p$이다'가 참이려면 $\\sim q$를 만족하는 모든 $x$가 $p$도 만족해야 한다.\n$p$의 진리집합은 $[-8,12)$이다.\n\n② $q:(x-2a)(x-4a)>0$이므로 그 부정은\n$\\sim q:(x-2a)(x-4a)\\le0$이다.\n곱이 $0$ 이하가 되는 곳은 두 근 $2a,4a$ 사이이며 양 끝도 포함한다.\n따라서 그 구간 전체가 $[-8,12)$ 안에 있어야 한다.\n특히 왼쪽 끝은 $-8$ 이상, 오른쪽 끝은 $12$ 미만이어야 한다.\n\n③ $a\\ge0$이면 $2a\\le4a$이다.\n$2a\\ge-8$은 자동으로 성립한다.\n$4a<12$\n$a<3$\n따라서 정수 $a$는 $0,1,2$의 $3$개이다.\n\n④ $a<0$이면 순서가 바뀌어 $4a<2a$이다.\n$4a\\ge-8$\n$a\\ge-2$\n또 $2a<12$는 자동으로 성립한다.\n따라서 정수 $a$는 $-2,-1$의 $2$개이다.\n\n⑤ 모두 합하면 $3+2=5$개이다.\n$a=-2$일 때 왼쪽 끝 $-8$은 포함되어도 되지만, 오른쪽 끝 $12$는 포함되면 안 된다는 점에 주의한다.\n따라서 정답은 ① $5$개이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 10,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q10",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q10-solution-20261129-240b55e1.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "부정 진리집합과 반열린 구간의 경계 포함관계"
      }
    },
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "standardUnit": "명제",
    "standardUnitOrder": 6,
    "subUnit": "명제 핵심 개념",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-248",
    "problemTypeKey": "PT_PROPOSITION_PARAMETER_CONDITION",
    "templateKey": "TPL_IMPLICATION_INTERVAL_PARAMETER",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_TRUTH_SET_INCLUSION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "a=2를 예로 들면 ¬q의 닫힌구간이 p에 포함되어야 하며 p의 열린·닫힌 끝점을 구분한다.",
    "solutionImageCaption": "a=2를 예로 들면 ¬q의 닫힌구간이 p에 포함되어야 하며 p의 열린·닫힌 끝점을 구분한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 11,
    "number": 11,
    "score": 4,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "분수함수 $y=\\frac4x$를 $x$축 방향으로 $p$, $y$축 방향으로 $q$만큼 평행이동한 그래프를 $G$라 하자. $G$의 수직점근선은 $x=-2$이고 기울기가 $1$인 대칭축은 $y=x+1$이다. $G$에 대한 옳은 설명은? [4점]",
    "choices": [
      "$\\text{수평점근선은 }y=1\\text{이다.}$",
      "$\\text{직선 }y=-x+1\\text{에 대하여 대칭이다.}$",
      "$\\text{제3사분면을 지나지 않는다.}$",
      "$\\text{점 }(1,-\\frac13)\\text{을 지난다.}$",
      "$\\text{점 }(1,\\frac13)\\text{을 지난다.}$"
    ],
    "answer": "⑤",
    "solution": "① 원래 그래프 $y=\\dfrac4x$를 오른쪽으로 $p$, 위쪽으로 $q$만큼 옮기면\n$y=q+\\dfrac4{x-p}$이다.\n수직점근선이 $x=p$이므로 주어진 $x=-2$와 비교하면\n$p=-2$이다.\n\n② 이 그래프의 중심은 두 점근선의 교점 $(p,q)$이다.\n기울기가 $1$인 대칭축은 중심을 지나는 직선\n$y-q=x-p$이다.\n$y=x+(q-p)$로 정리된다.\n주어진 대칭축 $y=x+1$과 비교하면\n$q-p=1$\n$q-(-2)=1$\n$q=-1$이다.\n\n③ 따라서 그래프 $G$의 식은\n$y=-1+\\dfrac4{x+2}$이다.\n$x=1$을 대입하면\n$y=-1+\\dfrac43$\n$=\\dfrac13$이다.\n따라서 점 $(1,\\dfrac13)$을 지난다는 ⑤가 참이다.\n\n④ 다른 보기에도 대입하여 확인한다.\n① 수평점근선은 $y=-1$이므로 거짓이다.\n② 다른 대칭축은 $y+1=-(x+2)$, 즉 $y=-x-3$이므로 거짓이다.\n③ $x=-3$이면 $y=-5$이므로 제3사분면을 지난다. 따라서 거짓이다.\n④ $x=1$에서 값은 $-\\dfrac13$이 아니라 $\\dfrac13$이므로 거짓이다.\n따라서 정답은 ⑤이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 11,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q11",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q11-solution-20261129-77745e10.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "원쌍곡선 4/x의 점근선 x=−2, 대칭축 y=x+1에서 이동 중심 (−2,−1)을 결정"
      }
    },
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "standardUnit": "유리함수",
    "standardUnitOrder": 8,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-261",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_GEOMETRY",
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_QUADRANT_PASSAGE",
      "CC_RATIONAL_FUNCTION_SYMMETRY"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "수직점근선 x=-2와 대칭축 y=x+1의 교점에서 중심 (-2,-1)을 역복원한다.",
    "solutionImageCaption": "수직점근선 x=-2와 대칭축 y=x+1의 교점에서 중심 (-2,-1)을 역복원한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 12,
    "number": 12,
    "score": 4.1,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "함수 $f:\\mathbb R\\to\\mathbb R$의 그래프는 점 $(\\frac52,\\frac{37}2)$에서 이어지는 두 직선 조각이다. 실수 $t$에 대하여 $x<\\frac52$에서 기울기는 $9-4t$, $x\\ge\\frac52$에서 기울기는 $5+4t$이다. 이 함수를 $f(x)=a|2x-5|+bx+c$로 나타낼 때 $a$가 정수이고 $f$가 일대일대응이 되도록 하는 정수 $a$의 개수는? [4.1점]",
    "choices": [
      "$1$",
      "$3$",
      "$4$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "① 절댓값 안의 식 $2x-5$는 $x=\\dfrac52$에서 부호가 바뀐다.\n$x<\\dfrac52$이면 $|2x-5|=5-2x$이므로\n$f(x)=(b-2a)x+(5a+c)$이다.\n$x\\ge\\dfrac52$이면 $|2x-5|=2x-5$이므로\n$f(x)=(b+2a)x+(-5a+c)$이다.\n따라서 왼쪽 기울기는 $b-2a$, 오른쪽 기울기는 $b+2a$이다.\n\n② 문제의 기울기와 비교한다.\n$b-2a=9-4t$\n$b+2a=5+4t$\n두 식을 더하면\n$2b=14$\n$b=7$이다.\n두 식을 빼면\n$4a=(5+4t)-(9-4t)$\n$4a=8t-4$\n$a=2t-1$이다.\n이어지는 점 $(\\dfrac52,\\dfrac{37}2)$에서는 절댓값 부분이 $0$이므로\n$\\dfrac52b+c=\\dfrac{37}2$\n$\\dfrac{35}2+c=\\dfrac{37}2$\n$c=1$이다.\n\n③ $f:\\mathbb R\\to\\mathbb R$이 일대일대응이 되려면 두 직선 조각이 같은 방향으로 끊임없이 증가하거나 감소해야 한다.\n기울기가 $0$이면 서로 다른 입력의 함숫값이 같아지고, 서로 다른 부호이면 그래프가 꺾여 함숫값이 겹친다.\n두 기울기의 합은 $14>0$이므로 둘 다 양수여야 한다.\n$b-2a>0$, $b+2a>0$이다.\n\n④ $b=7$을 대입하면\n$7-2a>0$에서 $a<\\dfrac72$\n$7+2a>0$에서 $a>-\\dfrac72$이다.\n따라서 $-\\dfrac72<a<\\dfrac72$이다.\n이 범위의 정수는 $-3,-2,-1,0,1,2,3$으로 $7$개이다.\n각 정수 $a$에 대해 $t=\\dfrac{a+1}{2}$를 정할 수 있으므로 모두 가능하다.\n따라서 정답은 ⑤ $7$개이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 12,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q12",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q12-solution-20261129-a175d6c7.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "x=5/2의 두 직선 기울기 9−4t, 5+4t에서 a=2t−1 역복원 및 전단사 엄격 동부호 조건"
      }
    },
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "standardUnit": "함수",
    "standardUnitOrder": 7,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-257",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_ABSOLUTE_VALUE_INJECTIVITY",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_FUNCTION_MONOTONICITY"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_FUNCTION_BIJECTION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "t=1에서 좌우 기울기는 5와 9이며, 두 기울기의 차이를 4로 나누어 절댓값 계수 a=1을 역복원한다.",
    "solutionImageCaption": "t=1에서 좌우 기울기는 5와 9이며, 두 기울기의 차이를 4로 나누어 절댓값 계수 a=1을 역복원한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 13,
    "number": 13,
    "score": 3.9,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "처음 그래프가 $y=\\sqrt{ax+b}+c$였다. 이를 왼쪽으로 $1$, 아래쪽으로 $2$만큼 평행이동하고 마지막에 $y$축 대칭이동하니 $y=\\sqrt{-2x+6}-5$가 되었다. 원래 함수의 $a+b+c$는? [3.9점]",
    "choices": [
      "$-1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "① 그래프를 움직인 순서의 반대로 되돌리면 원래 식을 찾을 수 있다.\n마지막 동작은 $y$축 대칭이동이었다.\n그 대칭을 다시 적용하려면 최종 식의 $x$를 $-x$로 바꾼다.\n$y=\\sqrt{-2(-x)+6}-5$\n$=\\sqrt{2x+6}-5$이다.\n\n② 그 전에는 아래쪽으로 $2$만큼 이동했으므로, 위쪽으로 $2$만큼 되돌린다.\n$y=\\sqrt{2x+6}-5+2$\n$=\\sqrt{2x+6}-3$이다.\n\n③ 맨 처음 왼쪽으로 $1$만큼 이동했으므로 오른쪽으로 $1$만큼 되돌린다.\n함수식의 $x$를 $x-1$로 바꾸면 된다.\n$y=\\sqrt{2(x-1)+6}-3$\n$=\\sqrt{2x+4}-3$이다.\n\n④ 원래 식 $y=\\sqrt{ax+b}+c$와 비교하면\n$a=2$, $b=4$, $c=-3$이다.\n$a+b+c=2+4-3=3$\n따라서 정답은 ② $3$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 13,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q13",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q13-solution-20261129-c5d27f31.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "평행이동 뒤 y축 반사 순서의 그래프 좌표 추적"
      }
    },
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "standardUnit": "무리함수",
    "standardUnitOrder": 9,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-267",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_RECOVER_FUNCTION_BY_INPUT_CHANGE",
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_TRANSLATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "원함수와 이동·대칭 후 최종 무리함수의 방향 및 시작점이 서로 달라짐을 비교한다.",
    "solutionImageCaption": "원함수와 이동·대칭 후 최종 무리함수의 방향 및 시작점이 서로 달라짐을 비교한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 14,
    "number": 14,
    "score": 4.2,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$-16\\le x\\le-9$에서 두 그래프 $y=2-\\frac{15}{x+1}$과 $y=\\sqrt{-x}+k$가 한 점에서 만나도록 하는 $k$의 최솟값은? [4.2점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": "②",
    "solution": "① 두 그래프가 만나는 점에서는 $y$값이 같다.\n$2-\\dfrac{15}{x+1}=\\sqrt{-x}+k$\n따라서\n$k=2-\\dfrac{15}{x+1}-\\sqrt{-x}$이다.\n오른쪽 식을 $h(x)$라 하자.\n\n② 구간 $-16\\le x\\le-9$에서는 항상 $x+1<0$이다.\n$x$가 커질수록 $-\\dfrac{15}{x+1}$은 커진다.\n반면 $-x$는 작아지므로 $\\sqrt{-x}$는 작아진다.\n따라서 $-\\sqrt{-x}$는 커진다.\n그러므로 $h(x)$는 이 구간에서 계속 증가한다.\n같은 $k$를 만드는 $x$가 두 개 있을 수 없으므로, 그래프가 만나기만 하면 교점은 정확히 한 개이다.\n\n③ $h(x)$의 가장 작은 값은 왼쪽 끝 $x=-16$에서 나온다.\n$h(-16)=2-\\dfrac{15}{-15}-\\sqrt{16}$\n$=2+1-4$\n$=-1$이다.\n오른쪽 끝에서는\n$h(-9)=2-\\dfrac{15}{-8}-3$\n$=\\dfrac78$이다.\n따라서 한 점에서 만나게 하는 $k$의 범위는 $-1\\le k\\le\\dfrac78$이다.\n구하는 최솟값은 $-1$이므로 정답은 ②이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 14,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q14",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q14-solution-20261129-f8cf9739.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "제한구간에서 차 함수의 단조성과 교점 한 개"
      }
    },
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "standardUnit": "무리함수",
    "standardUnitOrder": 9,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_GRAPH_INTERSECTION_COUNT",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_GRAPH_INTERSECTION_COUNT"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL",
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "닫힌 구간 왼쪽 끝 x=-16에서 교점이 생기고 그때 k=-1이다.",
    "solutionImageCaption": "닫힌 구간 왼쪽 끝 x=-16에서 교점이 생기고 그때 k=-1이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 15,
    "number": 15,
    "score": 4.3,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$X=\\{1,2,3,4\\}$에서 $f(1)=1$, $f(2)=4$, $f(3)=2$, $f(4)=4$이다. 함수 $g:X\\to X$ 중 $g(1)\\ne g(2)$이면서 $g\\circ f$의 치역의 원소 수가 정확히 $2$개가 되게 하는 $g$는 몇 개인가? [4.3점]",
    "choices": [
      "$24$",
      "$48$",
      "$72$",
      "$96$",
      "$144$"
    ],
    "answer": "④",
    "solution": "① 먼저 $f$의 함숫값을 모아 본다.\n$f(1)=1$, $f(2)=4$, $f(3)=2$, $f(4)=4$이므로\n$f(X)=\\{1,2,4\\}$이다.\n따라서 $(g\\circ f)(X)=\\{g(1),g(2),g(4)\\}$이다.\n$g(3)$은 이 치역에 영향을 주지 않는다.\n\n② 조건에서 $g(1)\\ne g(2)$이다.\n$g(1)$의 값은 $X$의 원소 $4$개 중 하나를 고른다.\n$g(2)$의 값은 그와 다른 $3$개 중 하나를 고른다.\n따라서 두 값을 정하는 방법은\n$4\\times3=12$가지이다.\n\n③ 이미 $g(1)$과 $g(2)$가 서로 다르므로 치역에는 적어도 원소가 $2$개 있다.\n치역의 원소 수가 정확히 $2$개가 되려면\n$g(4)=g(1)$ 또는 $g(4)=g(2)$여야 한다.\n따라서 $g(4)$는 $2$가지이다.\n\n④ $g(3)$은 합성함수의 치역에 등장하지 않으므로 $X$의 어느 원소여도 된다.\n$g(3)$은 $4$가지이다.\n\n⑤ 곱의 법칙에 따라\n$12\\times2\\times4=96$가지이다.\n따라서 정답은 ④ $96$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 15,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q15",
    "image": "assets/images/25_매산여고_2학기_기말_고1_유사2/q15-problem-20261129-ef7aa2fa.svg",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q15-solution-20261129-f3e9e526.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "BENEFICIAL",
        "reason": "대응표는 글로 완결되지만 화살표도가 합성·치역 구조 이해에 유익함"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "g(1)≠g(2) 선행조건과 사용 입력 {1,2,4}, 미사용 입력3의 분리"
      }
    },
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "standardUnit": "함수",
    "standardUnitOrder": 7,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-251",
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_CONSTRAINED_FUNCTION_COUNT",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_FUNCTION_COUNTING"
    ],
    "conditionKeys": [
      "COND_FUNCTION_VALUE_CONSTRAINT",
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "sourceDiagramModel": {
      "X": [
        1,
        2,
        3,
        4
      ],
      "f": [
        [
          1,
          1
        ],
        [
          2,
          4
        ],
        [
          3,
          2
        ],
        [
          4,
          4
        ]
      ],
      "unusedGInput": 3
    },
    "imageAlt": "발문에 주어진 함수 f의 대응을 원소별 화살표로 표시한다.",
    "imageCaption": "발문에 주어진 함수 f의 대응을 원소별 화살표로 표시한다.",
    "imageSize": "full",
    "solutionImageAlt": "f의 치역에 해당하는 세 입력만 g∘f의 치역 결정에 사용되며 나머지 한 입력은 자유롭다.",
    "solutionImageCaption": "f의 치역에 해당하는 세 입력만 g∘f의 치역 결정에 사용되며 나머지 한 입력은 자유롭다.",
    "solutionImageSize": "full"
  },
  {
    "id": 16,
    "number": 16,
    "score": 4.3,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$f(x)=\\begin{cases}\\sqrt{a(x-4)}+2&(x\\le0)\\\\4-\\frac9{x+3}&(x>0)\\end{cases}$가 일대일함수이고 치역이 $(k,\\infty)$를 이룬다. $a-k$는? [4.3점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$0$"
    ],
    "answer": "④",
    "solution": "① 먼저 $x>0$에서의 함숫값 범위를 구한다.\n$f(x)=4-\\dfrac9{x+3}$이다.\n$x>0$이므로 $x+3>3$이다.\n따라서 $0<\\dfrac9{x+3}<3$이고\n$1<f(x)<4$이다.\n즉, 오른쪽 조각의 치역은 $(1,4)$이다.\n\n② $x\\le0$에서 $\\sqrt{a(x-4)}$가 실수여야 한다.\n$x-4<0$이므로 $a\\le0$이다.\n$a=0$이면 모든 $x\\le0$에서 $f(x)=2$여서 일대일이 아니다.\n따라서 $a<0$이다.\n이때 $x$가 $0$에서 왼쪽으로 멀어질수록 근호 안의 값이 커진다.\n왼쪽 조각의 최솟값은 $x=0$에서 나와\n$f(0)=2+\\sqrt{-4a}$이다.\n왼쪽 조각의 치역은 $[2+\\sqrt{-4a},\\infty)$이다.\n\n③ 전체 함수가 일대일이고 치역이 빈틈 없는 하나의 구간 $(k,\\infty)$가 되려면\n왼쪽 조각의 치역과 $(1,4)$가 겹치지도, 서로 떨어져 있지도 않아야 한다.\n따라서 왼쪽 조각의 시작값이 정확히 $4$여야 한다.\n$2+\\sqrt{-4a}=4$\n$\\sqrt{-4a}=2$\n$-4a=4$\n$a=-1$이다.\n\n④ 이때 두 조각의 치역은 각각 $[4,\\infty)$와 $(1,4)$로 겹치지 않는다.\n각 조각 안에서도 함수는 계속 한 방향으로 변하므로 일대일이고, 전체 치역은 $(1,\\infty)$이다.\n따라서 $k=1$이다.\n$a-k=-1-1=-2$\n따라서 정답은 ④ $-2$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 16,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q16",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q16-solution-20261129-b2d15ac2.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "두 조각함수의 치역 경계가 맞물리는 구간"
      }
    },
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_BASIC",
    "standardUnit": "함수",
    "standardUnitOrder": 7,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-257",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_PIECEWISE_RANGE_STITCH_BIJECTION",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_PIECEWISE_BIJECTION"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION",
      "COND_FUNCTION_INJECTIVE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "접합 높이 4에서 왼쪽 치역 [4,∞)와 오른쪽 치역 (1,4)가 만난다.",
    "solutionImageCaption": "접합 높이 4에서 왼쪽 치역 [4,∞)와 오른쪽 치역 (1,4)가 만난다.",
    "solutionImageSize": "full"
  },
  {
    "id": 17,
    "number": 17,
    "score": 4.4,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$f(x)=\\sqrt{4x+3-k}-2$가 역함수 $f^{-1}$와 정확히 한 점에서 교차하도록 하는 정수 $k\\ge-8$은 모두 몇 개인가? [4.4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "① $f(x)=\\sqrt{4x+3-k}-2$는 정의역에서 계속 증가한다.\n증가함수와 그 역함수의 그래프가 만나는 점은 직선 $y=x$ 위에 있다.\n따라서 교점의 $x$좌표는 $f(x)=x$를 만족한다.\n\n② 방정식을 정리한다.\n$\\sqrt{4x+3-k}-2=x$\n$\\sqrt{4x+3-k}=x+2$\n왼쪽은 $0$ 이상이므로 반드시 $x\\ge-2$이다.\n양변을 제곱하면\n$4x+3-k=(x+2)^2$\n$4x+3-k=x^2+4x+4$\n$k=-x^2-1$이다.\n따라서 $x\\ge-2$인 범위에서 이 식의 해 개수를 세어야 한다.\n\n③ $x^2=-k-1$이므로 실근이 있으려면 $k\\le-1$이다.\n$k=-1$이면 $x=0$ 하나만 나온다.\n$k<-1$이면 후보는\n$x=\\sqrt{-k-1}$과 $x=-\\sqrt{-k-1}$이다.\n양의 근은 항상 $x\\ge-2$를 만족한다.\n음의 근이 허용되려면\n$-\\sqrt{-k-1}\\ge-2$\n$\\sqrt{-k-1}\\le2$\n$-k-1\\le4$\n$k\\ge-5$이어야 한다.\n\n④ 따라서 정확히 한 근이 나오는 경우는\n$k<-5$ 또는 $k=-1$이다.\n주어진 $k\\ge-8$과 정수 조건을 함께 적용하면\n$k=-8,-7,-6,-1$이다.\n모두 $4$개이므로 정답은 ②이다.\n경계값 $k=-5$에서는 $x=-2,2$가 모두 가능하여 제외한다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 17,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q17",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q17-solution-20261129-3d5a6462.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "함수·역함수의 대칭과 y=x 위 교점 수 판정"
      }
    },
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_INVERSE",
    "standardUnit": "함수",
    "standardUnitOrder": 7,
    "subUnit": "역함수",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-256",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_INTERSECTION",
    "difficultyBucket": 5,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_INVERSE_GRAPH_INTERSECTION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "k=-1인 경우 f와 역함수가 y=x의 고정점 (0,0)에서 만나는 모습을 확인한다.",
    "solutionImageCaption": "k=-1인 경우 f와 역함수가 y=x의 고정점 (0,0)에서 만나는 모습을 확인한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 18,
    "number": 18,
    "score": 4.4,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "두 제곱근 곡선 $y=\\sqrt{x+4}-2$, $y=\\sqrt{x+6}$과 직선 $y=-x+k$, $y=-x+11$($k<11$)로 둘러싸인 부분의 넓이가 $10$이다. 아래쪽 직선의 절편 $k$는? [4.4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "① 두 곡선의 관계부터 찾는다.\n$y_1=\\sqrt{x+4}-2$의 그래프를 왼쪽으로 $2$, 위쪽으로 $2$ 이동하면\n$y=\\sqrt{(x+2)+4}-2+2$\n$=\\sqrt{x+6}$이다.\n즉, 두 곡선 위의 대응하는 점은 $(-2,2)$만큼 떨어져 있다.\n이 이동 방향의 기울기는 $\\dfrac2{-2}=-1$이다.\n\n② 두 직선도 기울기가 $-1$이므로\n$y=-x+k$는 $x+y=k$,\n$y=-x+11$은 $x+y=11$이다.\n이 두 직선은 서로 평행하고 $k<11$이므로 두 절편의 차이는 $11-k$이다.\n\n③ 그림의 곡선 사이 부분을 기울기 $-1$인 방향으로 잘라서 나란히 밀어 보면 넓이가 같은 평행사변형으로 정리된다.\n두 곡선의 대응점은 가로로 $2$, 세로로 $2$만큼 어긋나 있으므로 가로 밑변의 길이는 $2$이다.\n두 직선 $x+y=k$, $x+y=11$ 사이에서 같은 $x$값을 잡으면 세로 높이는 $11-k$이다.\n따라서 둘러싸인 부분의 넓이는\n$2\\times(11-k)$이다.\n\n④ 넓이가 $10$이므로\n$2(11-k)=10$\n$11-k=5$\n$k=6$이다.\n$6<11$이므로 주어진 조건도 만족한다.\n따라서 정답은 ① $6$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 18,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q18",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q18-solution-20261129-4a63e208.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "REQUIRED",
        "reason": "기울기 −1인 두 직선의 절편 차와 곡선의 (−d,+d) 이동이 만드는 폭×높이 넓이 (세트 2)"
      }
    },
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "standardUnit": "무리함수",
    "standardUnitOrder": 9,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-267",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_FUNCTION_GRAPH_GEOMETRY_STRIP",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_CURVE_TRANSLATION_CONGRUENCE",
      "CC_AREA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "위쪽 절편 11과 아래쪽 절편 k=6 사이 넓이는 2(11-6)=10이다.",
    "solutionImageCaption": "위쪽 절편 11과 아래쪽 절편 k=6 사이 넓이는 2(11-6)=10이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 19,
    "number": 19,
    "score": 4.3,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$0\\le x\\le4$에서 $f(x)=\\begin{cases}x^2-2x+3&(0\\le x\\le2)\\\\-2x+8&(2<x\\le4)\\end{cases}$이다. $f(x)+f(f(x))=5$의 서로 다른 실근은 몇 개인가? [4.3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "① 먼저 $f(x)$가 가질 수 있는 값을 살핀다.\n$0\\le x\\le2$에서는\n$f(x)=x^2-2x+3=(x-1)^2+2$이므로 치역이 $[2,3]$이다.\n$2<x\\le4$에서는 $f(x)=-2x+8$이므로 치역이 $[0,4)$이다.\n따라서 전체 치역은 $[0,4)$이다.\n\n② $t=f(x)$라고 놓으면 $0\\le t<4$이고\n$f(x)+f(f(x))=5$는\n$t+f(t)=5$가 된다.\n$t$가 어느 구간에 속하는지 나누어 푼다.\n\n③ $0\\le t\\le2$이면\n$t+f(t)=t+(t^2-2t+3)$\n$=t^2-t+3$이다.\n$t^2-t+3=5$\n$t^2-t-2=0$\n$(t-2)(t+1)=0$\n$t=2$ 또는 $t=-1$이다.\n이 구간에 속하는 것은 $t=2$뿐이다.\n\n④ $2<t<4$이면\n$t+f(t)=t+(-2t+8)$\n$=8-t$이다.\n$8-t=5$\n$t=3$이다.\n따라서 처음 식을 만족하려면 $f(x)=2$ 또는 $f(x)=3$이어야 한다.\n\n⑤ $f(x)=2$를 푼다.\n$0\\le x\\le2$에서는 $(x-1)^2+2=2$이므로 $x=1$이다.\n$2<x\\le4$에서는 $-2x+8=2$이므로 $x=3$이다.\n따라서 $2$개이다.\n\n⑥ $f(x)=3$을 푼다.\n$0\\le x\\le2$에서는 $(x-1)^2+2=3$이므로 $x=0,2$이다.\n$2<x\\le4$에서는 $-2x+8=3$이므로 $x=\\dfrac52$이다.\n따라서 $3$개이다.\n\n⑦ 다섯 해 $0,1,2,\\dfrac52,3$은 모두 서로 다르다.\n$2+3=5$개이므로 정답은 ⑤이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 19,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q19",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q19-solution-20261129-bd43ae28.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "조각함수의 중간값 t와 원상 분기 구조"
      }
    },
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "standardUnit": "함수",
    "standardUnitOrder": 7,
    "subUnit": "합성함수",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EQUATION",
    "templateKey": "TPL_COMPOSITION_EQUATION_SOLVE",
    "difficultyBucket": 5,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_PIECEWISE_FUNCTION_COMPOSITION"
    ],
    "conditionKeys": [
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "t=f(x)로 놓으면 가로선 y=5와 t+f(t)의 그래프가 만나는 후보는 t=2,3이다. 조각별 정의역·치역 제한을 적용한다.",
    "solutionImageCaption": "t=f(x)로 놓으면 가로선 y=5와 t+f(t)의 그래프가 만나는 후보는 t=2,3이다. 조각별 정의역·치역 제한을 적용한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 20,
    "number": 20,
    "score": 4.5,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$k>0$일 때 조건 $p:(x-3)^2<4k^2$, $q:|x-k|<2$이다. $q$를 만족하지만 $p$를 만족하지 않는 정수 $x$가 정확히 한 개가 되도록 하는 $k$의 범위를 $\\alpha<k\\le\\beta$라 한다. $10(\\alpha+\\beta)$는? [4.5점]",
    "choices": [
      "$10$",
      "$15$",
      "$20$",
      "$25$",
      "$30$"
    ],
    "answer": "④",
    "solution": "① 두 조건을 부등식으로 풀어 진리집합을 구한다.\n$p:(x-3)^2<4k^2$이고 $k>0$이므로\n$-2k<x-3<2k$\n$3-2k<x<3+2k$이다.\n또 $q:|x-k|<2$이므로\n$k-2<x<k+2$이다.\n우리는 $q$는 만족하지만 $p$는 만족하지 않는 정수만 세면 된다.\n\n② $0<k\\le1$인 경우를 먼저 제외한다.\n$x=0$에서는 $|0-k|=k<2$이므로 $q$가 참이다.\n또 $0\\le3-2k$이므로 $p$는 거짓이다.\n$x=1$에서는 $|1-k|<2$이므로 $q$가 참이다.\n또 $1\\le3-2k$이므로 $p$는 거짓이다.\n따라서 이 범위에서는 적어도 정수 $0,1$ 두 개가 있어 조건에 맞지 않는다.\n\n③ 이제 $k>1$인 경우를 살핀다.\n$q$를 만족하는 정수 중 $-1$ 이하인 수는 없다.\n왜냐하면 $k-2>-1$이기 때문이다.\n또 $q$를 만족하는 정수 $x\\ge1$은 모두 $p$도 만족한다.\n$3-2k<1\\le x$이고\n$x<k+2<3+2k$이기 때문이다.\n따라서 $q$만 만족하는 정수가 있다면 오직 $x=0$뿐이다.\n\n④ $x=0$이 $q$를 만족할 조건은\n$|0-k|<2$\n$k<2$이다. ($k>0$)\n$x=0$이 $p$를 만족하지 않을 조건은\n$(0-3)^2\\ge4k^2$\n$9\\ge4k^2$\n$k\\le\\dfrac32$이다.\n따라서 정수 $0$ 하나만 해당하는 범위는\n$1<k\\le\\dfrac32$이다.\n\n⑤ $k=1$에서는 $0$과 $1$이 모두 해당하여 제외하고, $k=\\dfrac32$에서는 $x=0$이 $p$의 열린 끝점이므로 포함된다.\n따라서 $\\alpha=1$, $\\beta=\\dfrac32$이다.\n$10(\\alpha+\\beta)=10(1+\\dfrac32)$\n$=10\\times\\dfrac52$\n$=25$이다.\n따라서 정답은 ④ $25$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 20,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q20",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q20-solution-20261129-f5c67f41.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "q 구간과 p 구간의 정수 반례·양 끝 포함관계"
      }
    },
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "standardUnit": "명제",
    "standardUnitOrder": 6,
    "subUnit": "명제 핵심 개념",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-248",
    "problemTypeKey": "PT_PROPOSITION_PARAMETER_CONDITION",
    "templateKey": "TPL_PROPOSITION_COUNTEREXAMPLE_COUNT_PARAMETER",
    "difficultyBucket": 5,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_COUNTEREXAMPLE"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "k=3/2를 예로 들면 q 구간의 정수 중 p에 들어가지 않는 반례는 x=0 하나이다.",
    "solutionImageCaption": "k=3/2를 예로 들면 q 구간의 정수 중 p에 들어가지 않는 반례는 x=0 하나이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 21,
    "number": 21,
    "score": 6,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "content": "정수 $k$에 대하여 전칭명제 $Q$: “모든 실수 $x$에 대해 $(x-k)^2>k^2-9$이다”를 생각하자. $Q$의 부정을 존재명제로 쓰고, $Q$가 참이 되게 하는 모든 정수 $k$를 구하여 이유를 설명하시오. [6점]",
    "choices": [],
    "answer": "부정: 어떤 실수 $x$에 대하여 $(x-k)^2\\le k^2-9$이다.\n$k=-2,-1,0,1,2$",
    "solution": "【모범답안】\n① 전칭명제 '모든 실수 $x$에 대하여 $P(x)$이다'의 부정은 '어떤 실수 $x$에 대하여 $P(x)$가 아니다'이다.\n또 부등식 $>$의 부정은 $\\le$이다.\n따라서 $Q$의 부정은\n'어떤 실수 $x$에 대하여 $(x-k)^2\\le k^2-9$이다.'라는 존재명제이다.\n\n② 원래 명제 $Q$가 참이 되는 정수 $k$를 구한다.\n모든 실수 $x$에 대하여 $(x-k)^2>k^2-9$가 성립해야 한다.\n제곱은 언제나 $0$ 이상이며 $x=k$일 때\n$(x-k)^2=0$으로 가장 작다.\n따라서 가장 작은 값 $0$조차 우변보다 커야 한다.\n$0>k^2-9$\n$k^2<9$\n$-3<k<3$이다.\n\n③ 이 범위에 있는 정수는\n$k=-2,-1,0,1,2$이다.\n이때는 모든 실수 $x$에서 $(x-k)^2\\ge0>k^2-9$이므로 실제로 $Q$가 참이다.\n반면 경계 $k=\\pm3$에서는 $x=k$를 택하면 $0>0$이 되어 거짓이다.\n따라서 구하는 정수는 $-2,-1,0,1,2$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 21,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q21",
    "image": "",
    "solutionImage": "",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "EXEMPT",
        "reason": "계산·논리 서술만으로 해설 완결"
      }
    },
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "standardUnit": "명제",
    "standardUnitOrder": 6,
    "subUnit": "명제 핵심 개념",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-243",
    "problemTypeKey": "PT_QUANTIFIER_NEGATION",
    "templateKey": "TPL_QUANTIFIER_NEGATION_NEGATE",
    "difficultyBucket": 3,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_QUANTIFIER_NEGATION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_UNIVERSAL_INPUTS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "essayAnswer": "-2,-1,0,1,2"
  },
  {
    "id": 22,
    "number": 22,
    "score": 7,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "content": "곡선 $y=\\sqrt{8x+16}-1$과 직선 $x-y=-k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 범위를 모두 구하여 설명하시오. [7점]",
    "choices": [],
    "answer": "$1\\le k<3$",
    "solution": "【모범답안】\n① 제곱근 안의 식이 $0$ 이상이므로 곡선의 정의역은 $x\\ge-2$이다.\n$t=\\sqrt{8x+16}$이라 두면 반드시 $t\\ge0$이다.\n$t^2=8x+16$\n$x=\\dfrac{t^2}{8}-2$이고\n$y=t-1$이다.\n\n② 직선 $x-y=-k$에 위 식을 대입한다.\n$\\dfrac{t^2}{8}-2-(t-1)=-k$\n$\\dfrac{t^2}{8}-t-1=-k$\n$t^2-8t+8(k-1)=0$이다.\n$t$ 하나에 곡선 위의 점 하나가 대응하므로, 교점이 서로 다른 두 개이려면 이 방정식이 서로 다른 $0$ 이상의 두 근을 가져야 한다.\n\n③ 이차방정식의 두 근의 합은 $8$이고 곱은 $8(k-1)$이다.\n두 근이 모두 $0$ 이상이려면 곱이 $0$ 이상이어야 한다.\n$8(k-1)\\ge0$\n$k\\ge1$이다.\n두 근의 합이 양수이므로 곱이 음수가 아니면 두 근이 함께 음수가 되는 경우는 없다.\n\n④ 두 근이 서로 다르려면 판별식이 양수여야 한다.\n$D=(-8)^2-4\\times1\\times8(k-1)$\n$=64-32(k-1)$\n$=96-32k$이다.\n$D>0$\n$96-32k>0$\n$k<3$이다.\n\n⑤ 두 조건을 합하면\n$1\\le k<3$이다.\n$k=1$에서는 두 근이 $0,8$로 서로 다르고 모두 허용된다.\n$k=3$에서는 두 근이 $4$로 같아 교점이 하나이므로 제외한다.\n따라서 구하는 범위는 $1\\le k<3$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 22,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q22",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q22-solution-20261129-f448c921.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "제곱근 곡선과 직선의 두 교점·정의역 끝점"
      }
    },
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "standardUnit": "무리함수",
    "standardUnitOrder": 9,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-272",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_GRAPH_INTERSECTION_COUNT",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_RADICAL_LINE_INTERSECTION"
    ],
    "conditionKeys": [
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "essayAnswer": "1\\le k<3",
    "solutionImageAlt": "k=1일 때 시작점 (-2,-1)과 다른 교점 (6,7)이 존재한다.",
    "solutionImageCaption": "k=1일 때 시작점 (-2,-1)과 다른 교점 (6,7)이 존재한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 23,
    "number": 23,
    "score": 7,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "content": "$f(x)=\\frac{ax+b}{x-2}$에서 $f(4)=13$이다. $|f(x)|=3$은 실근을 오직 한 개 가지며 그 실근은 음수이다. $|f(x)|=\\alpha$($\\alpha>0$)의 두 실근 $\\beta<\\gamma$가 모두 양수이고 작은 근 $\\beta$가 정수일 때, $\\alpha+\\beta+\\gamma$를 구하고 근의 부호를 검증하시오. [7점]",
    "choices": [],
    "answer": "\\frac{150}{7}",
    "solution": "【모범답안】\n① 먼저 주어진 함수값을 이용한다.\n$f(4)=\\dfrac{4a+b}{4-2}=13$\n$4a+b=26$이다.\n분자를 나누어 쓰면\n$f(x)=a+\\dfrac{2a+b}{x-2}$이다.\n$2a+b=26-2a$이므로\n$f(x)=a+\\dfrac{26-2a}{x-2}$이다.\n\n② $|f(x)|=3$은 $f(x)=3$ 또는 $f(x)=-3$이라는 뜻이다.\n$a=13$이면 $f(x)=13$인 상수함수가 되어 실근이 하나도 없으므로 제외한다.\n$a\\ne13$일 때 $y\\ne a$에 대하여 $f(x)=y$를 풀면\n$\\dfrac{26-2a}{x-2}=y-a$\n$x=2+\\dfrac{26-2a}{y-a}$이다.\n$a$가 $3$도 $-3$도 아니면 $f(x)=3$과 $f(x)=-3$에서 서로 다른 근이 하나씩 나온다.\n따라서 실근이 오직 한 개가 되려면 $a=3$ 또는 $a=-3$이어야 한다.\n\n③ $a=3$이면 $b=26-12=14$이므로\n$f(x)=3+\\dfrac{20}{x-2}$이다.\n$f(x)=3$은 불가능하고, $f(x)=-3$은\n$\\dfrac{20}{x-2}=-6$\n$x-2=-\\dfrac{10}3$\n$x=-\\dfrac43<0$이므로 조건을 만족한다.\n\n④ $a=-3$이면 $b=26+12=38$이므로\n$f(x)=-3+\\dfrac{32}{x-2}$이다.\n$f(x)=-3$은 불가능하지만, $f(x)=3$은\n$\\dfrac{32}{x-2}=6$\n$x=2+\\dfrac{16}3=\\dfrac{22}3>0$이다.\n실근이 음수여야 한다는 조건과 모순된다.\n따라서 $a=3$, $b=14$로 결정된다.\n\n⑤ 이제 $|f(x)|=\\alpha$의 두 근을 구한다.\n$f(x)=\\alpha$에서\n$3+\\dfrac{20}{x-2}=\\alpha$\n$x=2+\\dfrac{20}{\\alpha-3}$이다.\n$f(x)=-\\alpha$에서\n$3+\\dfrac{20}{x-2}=-\\alpha$\n$x=2-\\dfrac{20}{\\alpha+3}$이다.\n두 근이 모두 양수이려면 $\\alpha>3$이어야 하고, 특히 작은 근도 양수여야 한다.\n$2-\\dfrac{20}{\\alpha+3}>0$\n$2(\\alpha+3)>20$\n$\\alpha>7$이다.\n따라서 작은 근은\n$\\beta=2-\\dfrac{20}{\\alpha+3}$이고 $0<\\beta<2$이다.\n\n⑥ $\\beta$가 정수이므로 $\\beta=1$이다.\n$2-\\dfrac{20}{\\alpha+3}=1$\n$\\dfrac{20}{\\alpha+3}=1$\n$\\alpha+3=20$\n$\\alpha=17$이다.\n큰 근은\n$\\gamma=2+\\dfrac{20}{17-3}$\n$=2+\\dfrac{10}7$\n$=\\dfrac{24}7$이다.\n\n⑦ 근의 부호를 검증한다.\n$\\beta=1>0$이고 $\\gamma=\\dfrac{24}7>0$이며 $1<\\dfrac{24}7$이다.\n$f(1)=3+\\dfrac{20}{-1}=-17$,\n$f(\\dfrac{24}7)=3+\\dfrac{20}{10/7}=17$이므로 두 근은 실제로 $|f(x)|=17$을 만족한다.\n따라서\n$\\alpha+\\beta+\\gamma=17+1+\\dfrac{24}7$\n$=\\dfrac{150}7$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 23,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q23",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사2/q23-solution-20261129-04d1c715.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "유리함수에 대한 y=±c 교점과 극점 제외 확인"
      }
    },
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "standardUnit": "유리함수",
    "standardUnitOrder": 8,
    "subUnit": "함수의 뜻과 그래프",
    "subUnitClassificationDepth": "complete_documented",
    "rpmPrimaryRecordId": "H1-RPM-265",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "difficultyBucket": 5,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "crossConceptKeys": [
      "CC_ABSOLUTE_VALUE_EQUATION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_POSITIVE",
      "COND_NEGATIVE",
      "COND_NONZERO"
    ],
    "integrationPattern": "CASE_BRANCH",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "essayAnswer": "\\frac{150}{7}",
    "solutionImageAlt": "극점 x=2 양쪽의 양의 해 x=1, 24/7은 각각 y=-17, y=17을 만족한다.",
    "solutionImageCaption": "극점 x=2 양쪽의 양의 해 x=1, 24/7은 각각 y=-17, y=17을 만족한다.",
    "solutionImageSize": "full"
  }
];
