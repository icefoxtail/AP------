/* 2025 순천매산여고 고1 2학기 기말 공통수학2 — SOURCE_BALANCED 유사3.
 * 문제·해설·정답: 신규 작성. SVG 제작은 별도 Codex 엔진 담당.
 * 원본 대응 23문항 / 객관식20 + 서술형3 / 100점.
 * 검증: 생성 스크립트의 구조검증을 통과. 수학 검산 결과는 별도 보고서를 참조.
 */
window.examTitle = "25_매산여고_2학기_기말_고1_유사3";
window.examDisplayTitle = "2025 순천매산여고 고1 2학기 기말 공통수학2 유사3";
window.questionBank = [
  {
    "id": 1,
    "number": 1,
    "score": 3.7,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "명제 “$x\\le3k+1$이면 $3x<30$이다”가 모든 실수 $x$에 대하여 참이 되도록 하는 정수 $k$의 최댓값은? [3.7점]",
    "choices": [
      "$0$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "① 먼저 결론 $3x<30$을 정리한다.\n$3x<30$\n$x<10$이다.\n\n② '모든 실수 $x$'에서 명제가 참이려면 $x\\le3k+1$을 만족하는 수가 모두 $10$보다 작아야 한다.\n조건 $x\\le3k+1$에는 끝값 $x=3k+1$도 포함된다.\n따라서 그 끝값부터 $10$보다 작아야 한다.\n$3k+1<10$\n$3k<9$\n$k<3$이다.\n\n③ $k$가 정수이므로 가장 큰 값은 $k=2$이다.\n$k=2$이면 $x\\le7$이어서 모두 $x<10$을 만족한다.\n반면 $k=3$이면 $x=10$이 조건을 만족하지만 결론 $x<10$은 거짓이다.\n따라서 정답은 ② $2$이다.",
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
    "content": "전체집합 $U=\\{1,2,\\ldots,8\\}$의 두 부분집합 $A,B$에 대하여 $A\\cap(A^C\\cup B)$의 원소의 개수는 $3$이고, $(A\\cup B^C)^C=\\{1,4\\}$이다. 집합 $B$의 원소의 개수는? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "① 첫 조건을 분배법칙으로 정리한다.\n$A\\cap(A^C\\cup B)$\n$=(A\\cap A^C)\\cup(A\\cap B)$\n$=\\varnothing\\cup(A\\cap B)$\n$=A\\cap B$이다.\n이 집합의 원소가 $3$개이므로\n$|A\\cap B|=3$이다.\n\n② 두 번째 조건에는 드모르간 법칙을 쓴다.\n$(A\\cup B^C)^C$\n$=A^C\\cap(B^C)^C$\n$=A^C\\cap B$이다.\n따라서 $A^C\\cap B=\\{1,4\\}$이고\n$|A^C\\cap B|=2$이다.\n\n③ 집합 $B$의 원소는 $A$에도 속하는 원소와 $A$에는 속하지 않는 원소로 나뉜다.\n$B=(A\\cap B)\\cup(A^C\\cap B)$이다.\n이 두 집합은 겹치는 원소가 없다.\n따라서 $|B|=|A\\cap B|+|A^C\\cap B|$\n$=3+2$\n$=5$이다.\n정답은 ③ $5$이다.",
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
    "content": "집합 $X=\\{1,3,5\\}$에서 $f:1\\mapsto5,3\\mapsto1,5\\mapsto3$, $g:1\\mapsto3,3\\mapsto5,5\\mapsto1$이다. $(g^{-1}\\circ f)(3)+(f\\circ g^{-1})(5)$의 값은? [3.7점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "① 합성함수는 오른쪽 함수부터 차례로 적용한다.\n$(g^{-1}\\circ f)(3)=g^{-1}(f(3))$이다.\n주어진 대응에서 $f(3)=1$이다.\n$g(5)=1$이므로 거꾸로 찾으면 $g^{-1}(1)=5$이다.\n따라서 첫 번째 값은 $5$이다.\n\n② 두 번째 합성함수도 오른쪽부터 계산한다.\n$(f\\circ g^{-1})(5)=f(g^{-1}(5))$이다.\n$g(3)=5$이므로 $g^{-1}(5)=3$이다.\n$f(3)=1$이므로 두 번째 값은 $1$이다.\n\n③ 구한 두 값을 더한다.\n$5+1=6$\n따라서 정답은 ③ $6$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 3,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q3",
    "image": "assets/images/25_매산여고_2학기_기말_고1_유사3/q3-problem-20261129-5fd992bc.svg",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q3-solution-20261129-ccddd098.svg",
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
        1,
        3,
        5
      ],
      "f": [
        [
          1,
          5
        ],
        [
          3,
          1
        ],
        [
          5,
          3
        ]
      ],
      "g": [
        [
          1,
          3
        ],
        [
          3,
          5
        ],
        [
          5,
          1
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
    "content": "$x\\ne0,-4$일 때 $A(x)=\\frac{bx+c}{x^2+ax}$이며 $A(x)+\\frac2x=\\frac7{x(x+4)}$이다. $a-b-c$의 값은? [3.5점]",
    "choices": [
      "$-7$",
      "$-1$",
      "$3$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "① 주어진 등식에서 $A(x)$만 왼쪽에 남긴다.\n$A(x)=\\dfrac7{x(x+4)}-\\dfrac2x$\n$=\\dfrac{7-2(x+4)}{x(x+4)}$\n$=\\dfrac{-2x-1}{x(x+4)}$이다.\n또 문제에서\n$A(x)=\\dfrac{bx+c}{x(x+a)}$이다.\n\n② 두 식이 허용된 모든 $x$에서 같으므로 분모를 없애 항등식으로 비교한다.\n$(bx+c)(x+4)=(-2x-1)(x+a)$\n$bx^2+(4b+c)x+4c=-2x^2+(-2a-1)x-a$이다.\n같은 차수의 계수를 비교한다.\n$x^2$의 계수에서 $b=-2$\n상수항에서 $4c=-a$\n$x$의 계수에서 $4b+c=-2a-1$이다.\n\n③ $b=-2$를 대입한다.\n$-8+c=-2a-1$\n$c=7-2a$이다.\n한편 $4c=-a$이므로\n$4(7-2a)=-a$\n$28-8a=-a$\n$7a=28$\n$a=4$이다.\n$c=7-2\\times4=-1$이다.\n\n④ 구하는 값은\n$a-b-c=4-(-2)-(-1)$\n$=4+2+1$\n$=7$이다.\n따라서 정답은 ④이다.",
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
    "content": "증가하는 무리함수 $y=\\sqrt{2x+6}+4$의 정의역이 $[a,\\infty)$, 치역이 $[b,\\infty)$이다. 그래프에서 두 끝점에 해당하는 점 $(a,b)$를 포함할 때 $2a+b$는? [3.6점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "① 제곱근 안의 식은 $0$ 이상이어야 한다.\n$2x+6\\ge0$\n$2x\\ge-6$\n$x\\ge-3$이다.\n따라서 정의역은 $[-3,\\infty)$이고 $a=-3$이다.\n\n② $x$가 커질수록 $2x+6$이 커지므로 함수는 증가한다.\n가장 작은 함숫값은 정의역의 왼쪽 끝 $x=-3$에서 나온다.\n$y=\\sqrt{2(-3)+6}+4$\n$=\\sqrt0+4$\n$=4$이다.\n따라서 치역은 $[4,\\infty)$이고 $b=4$이다.\n\n③ 두 끝점은 모두 포함되어 있으므로 $(a,b)=(-3,4)$이다.\n$2a+b=2(-3)+4$\n$=-6+4$\n$=-2$이다.\n따라서 정답은 ⑤ $-2$이다.",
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
    "content": "$y=\\frac{4x+1}{x+1}$의 그래프를 $x$축의 양의 방향을 기준으로 부호 있는 이동량 $p$, $y$축의 양의 방향을 기준으로 부호 있는 이동량 $q$만큼 평행이동하니 $y=\\frac{x-5}{x-2}$가 되었다. $p-q$는? [3.8점]",
    "choices": [
      "$3$",
      "$6$",
      "$7$",
      "$9$",
      "$12$"
    ],
    "answer": "②",
    "solution": "① 분자식을 분모의 배수와 나머지로 나누어 쓴다.\n$4x+1=4(x+1)-3$이므로\n$\\dfrac{4x+1}{x+1}=4-\\dfrac3{x+1}$이다.\n또 $x-5=(x-2)-3$이므로\n$\\dfrac{x-5}{x-2}=1-\\dfrac3{x-2}$이다.\n\n② 원래 그래프를 오른쪽으로 $p$, 위쪽으로 $q$만큼 옮기면\n$y=4+q-\\dfrac3{x+1-p}$가 된다.\n이 식을 목표 함수\n$y=1-\\dfrac3{x-2}$와 비교한다.\n\n③ 분모가 $0$이 되는 수직점근선을 비교하면\n$x+1-p=x-2$\n$1-p=-2$\n$p=3$이다.\n분수 밖의 수평점근선을 비교하면\n$4+q=1$\n$q=-3$이다.\n이는 오른쪽으로 $3$, 아래쪽으로 $3$만큼 이동했다는 뜻이다.\n\n④ $p-q=3-(-3)$\n$=6$이다.\n따라서 정답은 ② $6$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 6,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q6",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q6-solution-20261129-bc9572e9.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "점근선의 수평·수직 이동을 시각적으로 대조"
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
    "solutionImageAlt": "원래 중심 (-1,4)에서 최종 중심 (2,1)로 이동하므로 p=3, q=-3이다.",
    "solutionImageCaption": "원래 중심 (-1,4)에서 최종 중심 (2,1)로 이동하므로 p=3, q=-3이다.",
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
    "content": "$1\\le x\\le3$에서 함수 $y=\\sqrt{-12x+a}+2$의 최솟값이 $3$이다. 이 함수의 최댓값은? [3.8점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "① 근호 안의 식은 $-12x+a$이다.\n$x$가 커지면 $-12x+a$가 작아지므로 $\\sqrt{-12x+a}+2$도 작아진다.\n따라서 $1\\le x\\le3$에서 최솟값은 $x=3$, 최댓값은 $x=1$에서 나온다.\n\n② 최솟값이 $3$이므로\n$\\sqrt{-12\\times3+a}+2=3$\n$\\sqrt{a-36}=1$\n$a-36=1$\n$a=37$이다.\n이때 $x=3$에서 근호 안이 $1\\ge0$이므로 정의역 조건도 만족한다.\n\n③ 최댓값은 $x=1$에서 구한다.\n$y=\\sqrt{-12\\times1+37}+2$\n$=\\sqrt{25}+2$\n$=5+2$\n$=7$이다.\n따라서 정답은 ① $7$이다.",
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
    "content": "$x>1$에서 $y=x+1+\\frac{25}{x-1}$가 최소가 되는 $x$를 $t$, 최솟값을 $m$이라 할 때 $m+t$는? [3.9점]",
    "choices": [
      "$18$",
      "$20$",
      "$21$",
      "$22$",
      "$24$"
    ],
    "answer": "①",
    "solution": "① 분모를 간단히 하려고 $u=x-1$로 치환한다.\n$x>1$이므로 $u>0$이다.\n$x+1=(x-1)+2=u+2$이므로\n$y=u+\\dfrac{25}{u}+2$이다.\n\n② $u>0$이므로 $u$, $\\dfrac{25}{u}$는 모두 양수이다.\n산술평균과 기하평균의 관계에 의하여\n$u+\\dfrac{25}{u}\\ge2\\sqrt{u\\cdot\\dfrac{25}{u}}$\n$=2\\sqrt{25}$\n$=10$이다.\n따라서 $y\\ge10+2=12$이다.\n\n③ 등호는 두 항이 같을 때 성립한다.\n$u=\\dfrac{25}{u}$\n$u^2=25$\n$u=5$이다. ($u>0$)\n따라서 최솟값을 갖는 $x$는 $t=u+1=6$이다.\n최솟값은 $m=12$이다.\n\n④ $m+t=12+6=18$\n따라서 정답은 ① $18$이다.",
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
      "COND_POSITIVE"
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
    "content": "두 함수 $f(x)=x+1+(x-1)^2(x+2)(x-3)$, $g(x)=x+1$에 대하여, 원소가 두 개 이상인 실수의 부분집합 $X$의 모든 원소에서 $f(x)=g(x)$가 성립한다. 가능한 집합 $X$는 몇 개인가? [3.9점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "① 집합 $X$의 모든 원소에서 $f(x)=g(x)$가 성립해야 한다.\n따라서 먼저 $f(x)-g(x)=0$을 푼다.\n$(x-1)^2(x+2)(x-3)=0$\n$x=1$ 또는 $x=-2$ 또는 $x=3$이다.\n$x=1$이 중근이어도 집합의 원소로는 한 번만 센다.\n따라서 $X\\subset\\{-2,1,3\\}$이다.\n\n② $X$에는 원소가 두 개 이상 있어야 한다.\n두 개를 넣는 집합은\n$\\{-2,1\\}$,\n$\\{-2,3\\}$,\n$\\{1,3\\}$의 $3$개이다.\n세 개를 모두 넣는 집합은\n$\\{-2,1,3\\}$의 $1$개이다.\n\n③ 가능한 집합의 수는\n$3+1=4$개이다.\n따라서 정답은 ⑤ $4$이다.",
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
      "COND_NONEMPTY_SELECTION",
      "COND_EXACTLY_N_INPUTS_SATISFY_FUNCTION_RELATION"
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
    "content": "조건 $p:-4<x\\le12$, $q:(x-a)(x-2a)>0$이다. 모든 실수에 대하여 $\\sim q\\Rightarrow p$가 참인 정수 $a$의 개수는? [4.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "① 명제 '$\\sim q$이면 $p$이다'가 참이려면 $\\sim q$를 만족하는 모든 $x$가 $p$도 만족해야 한다.\n$p$의 진리집합은 $(-4,12]$이다.\n\n② 부정 $\\sim q$를 구한다.\n$q:(x-a)(x-2a)>0$이므로\n$\\sim q:(x-a)(x-2a)\\le0$이다.\n두 근 $a,2a$ 사이에서 곱이 $0$ 이하가 되며 양 끝도 포함된다.\n이 구간 전체가 $(-4,12]$ 안에 있어야 한다.\n따라서 왼쪽 끝은 $-4$보다 커야 하고 오른쪽 끝은 $12$ 이하여야 한다.\n\n③ $a\\ge0$이면 $a\\le2a$이다.\n왼쪽 조건 $a>-4$는 자동으로 성립한다.\n오른쪽 조건은\n$2a\\le12$\n$a\\le6$이다.\n정수 $a$는 $0,1,2,3,4,5,6$으로 $7$개이다.\n\n④ $a<0$이면 두 끝의 순서가 바뀌어 $2a<a$이다.\n왼쪽 끝에 대한 조건은\n$2a>-4$\n$a>-2$이다.\n오른쪽 끝 $a\\le12$는 자동으로 성립한다.\n따라서 가능한 음의 정수는 $a=-1$ 하나이다.\n\n⑤ 모두 합하면 $7+1=8$개이다.\n$a=-2$이면 왼쪽 끝 $-4$가 포함되어 명제가 거짓이다.\n$a=6$이면 오른쪽 끝 $12$가 포함되어도 되므로 허용된다.\n따라서 정답은 ④ $8$개이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 10,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q10",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q10-solution-20261129-8f34ed6f.svg",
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
    "solutionImageAlt": "a=6를 예로 들면 ¬q의 닫힌구간이 p에 포함되어야 하며 p의 열린·닫힌 끝점을 구분한다.",
    "solutionImageCaption": "a=6를 예로 들면 ¬q의 닫힌구간이 p에 포함되어야 하며 p의 열린·닫힌 끝점을 구분한다.",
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
    "content": "분수함수 $y=\\frac{3x-14}{x-4}$의 그래프에 관하여 옳은 설명은? [4점]",
    "choices": [
      "$\\text{수직점근선은 }x=3\\text{이다.}$",
      "$\\text{수평점근선은 }y=4\\text{이다.}$",
      "$\\text{직선 }y=x+1\\text{에 대하여 대칭이다.}$",
      "$\\text{그래프는 제1사분면을 지나지 않는다.}$",
      "$\\text{직선 }y=-x+7\\text{에 대하여 대칭이다.}$"
    ],
    "answer": "⑤",
    "solution": "① 먼저 분자를 분모의 배수와 나머지로 나눈다.\n$3x-14=3(x-4)-2$이므로\n$y=\\dfrac{3x-14}{x-4}$\n$=3-\\dfrac2{x-4}$이다.\n이 분수함수의 수직점근선은 $x=4$이고 수평점근선은 $y=3$이다.\n두 점근선의 교점인 중심은 $(4,3)$이다.\n\n② 분수함수 $y=\\dfrac{c}{x-p}+q$의 그래프는 중심 $(p,q)$을 지나는 기울기 $1$과 $-1$인 두 직선에 대하여 각각 대칭이다.\n기울기 $1$인 대칭축은\n$y-3=x-4$\n$y=x-1$이다.\n기울기 $-1$인 대칭축은\n$y-3=-(x-4)$\n$y=-x+7$이다.\n\n③ 보기를 하나씩 확인한다.\n① 수직점근선은 $x=3$이 아니라 $x=4$이므로 거짓이다.\n② 수평점근선은 $y=4$가 아니라 $y=3$이므로 거짓이다.\n③ 기울기 $1$의 대칭축은 $y=x+1$이 아니라 $y=x-1$이므로 거짓이다.\n④ $x=5$이면 $y=3-2=1$이므로 점 $(5,1)$은 제1사분면에 있다. 따라서 거짓이다.\n⑤ $y=-x+7$은 실제 대칭축이므로 참이다.\n따라서 정답은 ⑤이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 11,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q11",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q11-solution-20261129-cf77d27b.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "점근선·대칭축·사분면 진술의 그래프 위치 관계"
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
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT",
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
    "solutionImageAlt": "점근선 x=4, y=3과 기울기 -1 대칭축 y=-x+7을 확인한다.",
    "solutionImageCaption": "점근선 x=4, y=3과 기울기 -1 대칭축 y=-x+7을 확인한다.",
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
    "content": "$f(x)=a|4x-8|+8x-2$가 실수 전체에서 실수 전체로의 일대일대응이 **아니게** 하는 정수 $a$ 중 $|a|$의 최솟값은? [4.1점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "① 절댓값 안의 $4x-8$은 $x=2$에서 부호가 바뀐다.\n$x<2$이면 $|4x-8|=8-4x$이므로\n$f(x)=a(8-4x)+8x-2$\n$=(8-4a)x+8a-2$이다.\n$x\\ge2$이면 $|4x-8|=4x-8$이므로\n$f(x)=a(4x-8)+8x-2$\n$=(8+4a)x-8a-2$이다.\n\n② 두 직선 조각은 $x=2$에서 이어진다.\n실수 전체에서 실수 전체로 일대일대응이 되려면 그래프가 한 방향으로 계속 증가하거나 계속 감소해야 한다.\n한쪽 기울기가 $0$이면 같은 함숫값이 반복되고, 부호가 다르면 꺾인 곳에서 함숫값이 겹친다.\n두 기울기의 합은 $16>0$이므로 모두 음수가 될 수는 없다.\n따라서 둘 다 양수여야 한다.\n\n③ 기울기 조건을 푼다.\n$8-4a>0$\n$a<2$이다.\n$8+4a>0$\n$a>-2$이다.\n따라서 일대일대응이 되는 범위는\n$-2<a<2$이다.\n\n④ 문제는 일대일대응이 '아닌' 정수를 구하라고 했다.\n$a=2$ 또는 $a=-2$에서는 한쪽 기울기가 $0$이므로 일대일대응이 아니다.\n$|a|>2$에서도 두 기울기의 부호가 달라 일대일대응이 아니다.\n따라서 일대일대응이 아닌 정수 중 $|a|$의 최솟값은 $2$이다.\n정답은 ②이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 12,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q12",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q12-solution-20261129-8a5c5906.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "절댓값 그래프 꺾임점의 양쪽 기울기 및 경계"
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
    "solutionImageAlt": "a=2에서 꺾임점 왼쪽 조각이 수평이 되어 일대일대응이 실패하는 경계 사례이다.",
    "solutionImageCaption": "a=2에서 꺾임점 왼쪽 조각이 수평이 되어 일대일대응이 실패하는 경계 사례이다.",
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
    "content": "함수 $y=-\\sqrt{-4x+8}+1$을 먼저 $y$축 대칭이동하고, 그다음 오른쪽으로 $3$, 아래쪽으로 $2$만큼 평행이동했다. 결과가 $y=-\\sqrt{ax+b}+c$일 때 $a+b+c$는? [3.9점]",
    "choices": [
      "$-9$",
      "$-7$",
      "$-1$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "① 처음 함수는\n$y=-\\sqrt{-4x+8}+1$이다.\n$y$축에 대하여 대칭이동할 때는 식의 $x$를 $-x$로 바꾼다.\n$y=-\\sqrt{-4(-x)+8}+1$\n$=-\\sqrt{4x+8}+1$이다.\n\n② 다음으로 그래프를 오른쪽으로 $3$만큼 옮긴다.\n오른쪽 이동은 식의 $x$를 $x-3$으로 바꾸는 것이다.\n$y=-\\sqrt{4(x-3)+8}+1$\n$=-\\sqrt{4x-4}+1$이다.\n\n③ 마지막으로 아래쪽으로 $2$만큼 옮긴다.\n$y=-\\sqrt{4x-4}+1-2$\n$=-\\sqrt{4x-4}-1$이다.\n\n④ 결과를 $y=-\\sqrt{ax+b}+c$와 비교하면\n$a=4$, $b=-4$, $c=-1$이다.\n$a+b+c=4-4-1$\n$=-1$이다.\n따라서 정답은 ③이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 13,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q13",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q13-solution-20261129-9a8d453d.svg",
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
    "content": "$-9\\le x\\le-1$에서 두 그래프 $y=F(x)$, $y=\\sqrt{-x}+k$를 생각하자. $F(x)=\\begin{cases}2-\\frac6{x-2}&(-9\\le x\\le-4)\\\\-\\frac6{x-2}&(-4<x\\le-1)\\end{cases}$이다. 두 그래프가 서로 다른 두 점에서 만나게 하는 $k$의 최댓값은? [4.2점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "① 두 그래프의 교점에서는 $y$값이 같으므로\n$F(x)=\\sqrt{-x}+k$이다.\n이를 $k$에 대하여 정리하면\n$k=F(x)-\\sqrt{-x}$이다.\n오른쪽 식을 $H(x)$라고 하자.\n$F(x)$가 두 조각으로 주어졌으므로 $H(x)$도 두 구간으로 나누어 살펴야 한다.\n\n② $x<2$에서 $-\\dfrac6{x-2}$는 $x$가 커질수록 증가한다.\n또 $x$가 커지면 $\\sqrt{-x}$가 작아지므로 $-\\sqrt{-x}$는 증가한다.\n따라서 $H(x)$는 두 구간 각각에서 엄격히 증가한다.\n같은 조각에서는 주어진 $k$와 만나는 점이 많아야 하나이다.\n\n③ 첫 번째 구간 $-9\\le x\\le-4$에서는\n$H(x)=2-\\dfrac6{x-2}-\\sqrt{-x}$이다.\n왼쪽 끝의 값은\n$H(-9)=2-\\dfrac6{-11}-3$\n$=-\\dfrac5{11}$이다.\n오른쪽 끝의 값은\n$H(-4)=2-\\dfrac6{-6}-2$\n$=1$이다.\n두 끝점이 모두 포함되므로 이 조각의 치역은\n$[-\\dfrac5{11},1]$이다.\n\n④ 두 번째 구간 $-4<x\\le-1$에서는\n$H(x)=-\\dfrac6{x-2}-\\sqrt{-x}$이다.\n$x$가 $-4$의 오른쪽에서 가까워지면 값은\n$-\\dfrac6{-6}-2=-1$에 가까워지지만 $x=-4$는 이 조각에 속하지 않는다.\n오른쪽 끝에서는\n$H(-1)=-\\dfrac6{-3}-1$\n$=1$이다.\n따라서 이 조각의 치역은 $(-1,1]$이다.\n\n⑤ 두 조각에서 각각 한 번씩 만나야 서로 다른 교점이 정확히 두 개 생긴다.\n따라서 $k$는 두 치역의 공통 부분\n$[-\\dfrac5{11},1]\\cap(-1,1]$\n$=[-\\dfrac5{11},1]$에 속해야 한다.\n구하는 최댓값은 $k=1$이다.\n실제로 첫 조각에서는 $x=-4$, 둘째 조각에서는 $x=-1$이 교점이므로 $1$도 포함된다.\n따라서 정답은 ⑤ $1$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 14,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q14",
    "image": "assets/images/25_매산여고_2학기_기말_고1_유사3/q14-problem-20261129-6314b805.svg",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q14-solution-20261129-301de6fe.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "BENEFICIAL",
        "reason": "F(x)의 좌측 닫힌 조각·우측 열린 조각과 제곱근 곡선의 교점 0/1/2개 비교; 문제는 식만으로 완결"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "좌측 [-9,-4]·우측 (-4,-1]의 k 치역 중첩과 두 교점의 끝점 판정"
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
    "imageAlt": "발문에서 주어진 조각함수 F만 그린다. x=-4는 왼쪽 조각에 포함되고 오른쪽 조각에서는 제외된다. 미정인 k의 값과 교점은 표시하지 않는다.",
    "imageCaption": "발문에서 주어진 조각함수 F만 그린다. x=-4는 왼쪽 조각에 포함되고 오른쪽 조각에서는 제외된다. 미정인 k의 값과 교점은 표시하지 않는다.",
    "imageSize": "full",
    "solutionImageAlt": "왼쪽 조각은 x=-4를 포함하고 오른쪽 조각은 제외하며, k=1일 때 두 끝점 x=-4,-1에서 각각 만난다.",
    "solutionImageCaption": "왼쪽 조각은 x=-4를 포함하고 오른쪽 조각은 제외하며, k=1일 때 두 끝점 x=-4,-1에서 각각 만난다.",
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
    "content": "$X=\\{1,2,3,4\\}$에서 $f(1)=f(3)=2$, $f(2)=3$, $f(4)=4$이다. 함수 $g:X\\to X$ 중 $g\\circ f$의 치역에 원소 $1$이 포함되고 그 치역의 원소 수가 정확히 $2$인 것의 개수는? [4.3점]",
    "choices": [
      "$72$",
      "$96$",
      "$108$",
      "$144$",
      "$192$"
    ],
    "answer": "①",
    "solution": "① 먼저 $f$가 만드는 함숫값을 모은다.\n$f(1)=f(3)=2$, $f(2)=3$, $f(4)=4$이므로\n$f(X)=\\{2,3,4\\}$이다.\n따라서 합성함수 $g\\circ f$의 치역은\n$\\{g(2),g(3),g(4)\\}$이다.\n$g(1)$은 합성함수의 치역에 영향을 주지 않는다.\n\n② 치역에는 $1$이 포함되고 원소가 정확히 $2$개 있어야 한다.\n따라서 치역은 $\\{1,c\\}$의 꼴이다.\n다른 값 $c$는 $2,3,4$ 중에서 고르므로 $3$가지이다.\n\n③ 이제 $g(2),g(3),g(4)$의 세 자리에 $1$과 $c$를 배정한다.\n각 자리에는 두 가지 선택이 있으므로 전체는 $2^3=8$가지이다.\n하지만 세 값이 모두 $1$인 경우와 모두 $c$인 경우는 치역의 원소가 하나뿐이므로 제외한다.\n따라서 $8-2=6$가지이다.\n\n④ $g(1)$은 $X$의 어느 원소여도 되므로 $4$가지이다.\n곱의 법칙에 따라\n$3\\times6\\times4=72$가지이다.\n따라서 정답은 ① $72$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 15,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q15",
    "image": "assets/images/25_매산여고_2학기_기말_고1_유사3/q15-problem-20261129-54e9cafc.svg",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q15-solution-20261129-a27686eb.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "BENEFICIAL",
        "reason": "대응표는 글로 완결되지만 화살표도가 합성·치역 구조 이해에 유익함"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "실제로 사용되는 f의 치역과 g의 자유 입력 강조"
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
      "COND_FUNCTION_VALUE_CONSTRAINT"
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
          2
        ],
        [
          2,
          3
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
      "unusedGInput": 1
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
    "content": "$f(x)=\\begin{cases}\\sqrt{a(x-5)}+1&(x<1)\\\\1+\\frac{12}{x+2}&(x\\ge1)\\end{cases}$가 실수 전체에서 정의된 일대일함수이며 치역이 $(k,\\infty)$이다. $a+k$는? [4.3점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "①",
    "solution": "① $x\\ge1$인 오른쪽 조각부터 본다.\n$f(x)=1+\\dfrac{12}{x+2}$이다.\n$x\\ge1$이므로 $x+2\\ge3$이다.\n따라서 $0<\\dfrac{12}{x+2}\\le4$이고\n$1<f(x)\\le5$이다.\n즉, 오른쪽 조각의 치역은 $(1,5]$이다.\n$x=1$이 포함되므로 함숫값 $5$도 포함된다.\n\n② $x<1$인 왼쪽 조각은\n$f(x)=\\sqrt{a(x-5)}+1$이다.\n이 구간에서는 항상 $x-5<0$이다.\n모든 실수 $x<1$에서 근호가 정의되려면 $a\\le0$이다.\n$a=0$이면 함수값이 항상 $1$로 같아 일대일이 아니므로 $a<0$이다.\n이때 $x$가 $1$에 가까워질수록 함숫값이 작아진다.\n$x=1$은 이 조각에 포함되지 않으므로 아래쪽 한계는\n$1+\\sqrt{a(1-5)}=1+\\sqrt{-4a}$이지만 이 값 자체는 포함되지 않는다.\n따라서 왼쪽 조각의 치역은 $(1+\\sqrt{-4a},\\infty)$이다.\n\n③ 전체 함수의 치역은 빈틈 없는 $(k,\\infty)$가 되어야 하며 일대일이어야 한다.\n왼쪽 조각의 시작값이 $5$보다 작으면 두 조각의 함숫값이 겹치고, $5$보다 크면 그 사이에 빈틈이 생긴다.\n따라서 왼쪽 조각의 시작값은 정확히 $5$이어야 한다.\n$1+\\sqrt{-4a}=5$\n$\\sqrt{-4a}=4$\n$-4a=16$\n$a=-4$이다.\n\n④ 이때 왼쪽 치역은 $(5,\\infty)$, 오른쪽 치역은 $(1,5]$이다.\n서로 겹치지 않고 전체 치역이 $(1,\\infty)$이므로 $k=1$이다.\n각 조각도 서로 다른 입력에 서로 다른 함숫값을 주므로 일대일 조건을 만족한다.\n$a+k=-4+1=-3$\n따라서 정답은 ① $-3$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 16,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q16",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q16-solution-20261129-69010bf3.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "x=1이 오른쪽에만 속하고 y=5가 오른쪽에서 닫힌 점이라는 접합 판단"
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
    "solutionImageAlt": "접합 높이 5를 오른쪽 조각에서 포함하고 왼쪽에서는 제외하여 두 치역이 겹치지 않고 이어진다.",
    "solutionImageCaption": "접합 높이 5를 오른쪽 조각에서 포함하고 왼쪽에서는 제외하여 두 치역이 겹치지 않고 이어진다.",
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
    "content": "증가함수 $f(x)=\\sqrt{6x-k}-1$과 역함수 $f^{-1}$의 그래프가 한 점에서만 만날 때, $k\\ge-9$인 모든 정수 $k$의 합은? [4.4점]",
    "choices": [
      "$-30$",
      "$-24$",
      "$-21$",
      "$-18$",
      "$-15$"
    ],
    "answer": "③",
    "solution": "① $f(x)=\\sqrt{6x-k}-1$은 정의역에서 계속 증가한다.\n증가함수의 그래프와 그 역함수의 그래프가 만나는 점은 직선 $y=x$ 위에 있다.\n따라서 교점의 $x$좌표는 $f(x)=x$를 만족한다.\n\n② 방정식을 푼다.\n$\\sqrt{6x-k}-1=x$\n$\\sqrt{6x-k}=x+1$이다.\n왼쪽은 $0$ 이상이므로 반드시 $x\\ge-1$이어야 한다.\n양변을 제곱하면\n$6x-k=(x+1)^2$\n$6x-k=x^2+2x+1$\n$k=-x^2+4x-1$\n$=3-(x-2)^2$이다.\n\n③ $x\\ge-1$에서\n$(x-2)^2=3-k$를 생각한다.\n$k>3$이면 제곱이 음수가 되어 해가 없다.\n$k=3$이면 $x=2$ 한 개이다.\n$k<3$이면 후보는\n$x=2+\\sqrt{3-k}$,\n$x=2-\\sqrt{3-k}$의 두 개이다.\n\n④ 첫 번째 후보는 언제나 $x\\ge-1$을 만족한다.\n두 번째 후보가 허용되려면\n$2-\\sqrt{3-k}\\ge-1$\n$\\sqrt{3-k}\\le3$\n$3-k\\le9$\n$k\\ge-6$이어야 한다.\n따라서 정확히 한 교점이 생기는 것은 $k<-6$ 또는 $k=3$일 때이다.\n$k=-6$에서는 $x=-1,5$ 두 해가 있어 제외한다.\n\n⑤ $k\\ge-9$인 정수 중 가능한 값은\n$-9,-8,-7,3$이다.\n그 합은\n$-9-8-7+3=-21$이다.\n따라서 정답은 ③ $-21$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 17,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q17",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q17-solution-20261129-a67489e1.svg",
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
    "solutionImageAlt": "k=3인 경우 f와 역함수가 y=x의 고정점 (2,2)에서 만나는 모습을 확인한다.",
    "solutionImageCaption": "k=3인 경우 f와 역함수가 y=x의 고정점 (2,2)에서 만나는 모습을 확인한다.",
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
    "content": "곡선 $C:y=\\sqrt{x-1}-1$을 왼쪽으로 $d$, 위쪽으로 $d$만큼($d>0$) 옮긴 곡선과 $C$, 두 직선 $y=-x$, $y=-x+3$으로 둘러싸인 부분의 넓이는 $18$이다. $d$의 값은? [4.4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$9$"
    ],
    "answer": "④",
    "solution": "① 처음 곡선은\n$C:y=\\sqrt{x-1}-1$이다.\n이 그래프를 왼쪽으로 $d$, 위쪽으로 $d$만큼 옮기면\n$y=\\sqrt{(x+d)-1}-1+d$\n$=\\sqrt{x-1+d}-1+d$이다.\n따라서 두 곡선의 대응하는 점은 왼쪽으로 $d$, 위쪽으로 $d$만큼 떨어져 있다.\n\n② 이동 방향은 $(-d,d)$이고 기울기는\n$\\dfrac{d}{-d}=-1$이다.\n두 직선 $y=-x$, $y=-x+3$도 기울기가 $-1$이다.\n따라서 곡선의 대응점을 이은 선분은 두 직선과 평행하다.\n\n③ 두 직선을\n$x+y=0$, $x+y=3$으로 고쳐 쓰면 절편의 차가 $3$임을 알 수 있다.\n이 직선과 나란한 방향으로 곡선 사이의 띠를 잘라서 밀면 넓이가 같은 평행사변형으로 정리할 수 있다.\n이 평행사변형의 가로 밑변은 대응점의 가로 차이 $d$이고, 세로 높이는 두 직선의 절편 차이 $3$이다.\n따라서 둘러싸인 부분의 넓이는\n$d\\times3=3d$이다.\n\n④ 넓이가 $18$이므로\n$3d=18$\n$d=6$이다.\n$6>0$으로 주어진 조건도 만족한다.\n따라서 정답은 ④ $6$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 18,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q18",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q18-solution-20261129-35bdfcb1.svg",
    "solutionImageAlt": "두 곡선이 (-6,6)만큼 평행이동되며 넓이 6·3=18이다.",
    "solutionImageCaption": "두 곡선이 (-6,6)만큼 평행이동되며 넓이 6·3=18이다.",
    "solutionImageSize": "full",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "REQUIRED",
        "reason": "기울기 −1인 두 직선의 절편 차와 곡선의 (−d,+d) 이동이 만드는 폭×높이 넓이 (세트 3)"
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
    "solutionStatus": "self_checked"
  },
  {
    "id": 19,
    "number": 19,
    "score": 4.3,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$0\\le x\\le3$에서 $f(x)=\\begin{cases}2(x-1)^2+1&(0\\le x\\le2)\\\\-3x+9&(2<x\\le3)\\end{cases}$이다. 방정식 $f(x)+f(f(x))=3$의 서로 다른 실근의 합은? [4.3점]",
    "choices": [
      "$7$",
      "$\\frac{17}{2}$",
      "$9$",
      "$\\frac{19}{2}$",
      "$10$"
    ],
    "answer": "④",
    "solution": "① 먼저 $f(x)$의 치역을 확인한다.\n$0\\le x\\le2$에서는\n$f(x)=2(x-1)^2+1$이므로 치역이 $[1,3]$이다.\n$2<x\\le3$에서는\n$f(x)=-3x+9$이므로 치역이 $[0,3)$이다.\n따라서 전체 치역은 $[0,3]$이다.\n\n② $t=f(x)$로 치환하면 $0\\le t\\le3$이다.\n주어진 방정식은\n$t+f(t)=3$이 된다.\n$t$의 범위에 따라 나누어 푼다.\n\n③ $0\\le t\\le2$이면\n$t+f(t)=t+2(t-1)^2+1$\n$=t+2(t^2-2t+1)+1$\n$=2t^2-3t+3$이다.\n$2t^2-3t+3=3$\n$2t^2-3t=0$\n$t(2t-3)=0$\n$t=0$ 또는 $t=\\dfrac32$이다.\n두 값 모두 이 구간에 속한다.\n\n④ $2<t\\le3$이면\n$t+f(t)=t+(-3t+9)$\n$=9-2t$이다.\n$9-2t=3$\n$2t=6$\n$t=3$이다.\n따라서 $f(x)=0$, $f(x)=\\dfrac32$, $f(x)=3$을 각각 풀면 된다.\n\n⑤ $f(x)=0$일 때\n첫 조각은 $2(x-1)^2+1\\ge1$이므로 해가 없다.\n둘째 조각에서\n$-3x+9=0$\n$x=3$이다.\n\n⑥ $f(x)=\\dfrac32$일 때\n첫 조각에서\n$2(x-1)^2+1=\\dfrac32$\n$(x-1)^2=\\dfrac14$\n$x=\\dfrac12,\\ \\dfrac32$이다.\n둘째 조각에서는\n$-3x+9=\\dfrac32$\n$x=\\dfrac52$이다.\n\n⑦ $f(x)=3$일 때\n첫 조각에서\n$2(x-1)^2+1=3$\n$(x-1)^2=1$\n$x=0,2$이다.\n둘째 조각에서는 $-3x+9=3$에서 $x=2$가 나오지만, 이 조각은 $x>2$이므로 추가할 수 없다.\n\n⑧ 서로 다른 해는 $0,\\dfrac12,\\dfrac32,2,\\dfrac52,3$의 $6$개이다.\n그 합은\n$0+\\dfrac12+\\dfrac32+2+\\dfrac52+3$\n$=\\dfrac{19}2$이다.\n따라서 정답은 ④이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 19,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q19",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q19-solution-20261129-c8322676.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "f(x)=3에서 x=2가 두 식의 형식적 후보이지만 오른쪽 조각에서 제외됨을 표시"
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
    "solutionImageAlt": "t=f(x)로 놓으면 가로선 y=3와 t+f(t)의 그래프가 만나는 후보는 t=0,3/2,3; 조각 경계 x=2의 원상은 중복 제거이다. 조각별 정의역·치역 제한을 적용한다.",
    "solutionImageCaption": "t=f(x)로 놓으면 가로선 y=3와 t+f(t)의 그래프가 만나는 후보는 t=0,3/2,3; 조각 경계 x=2의 원상은 중복 제거이다. 조각별 정의역·치역 제한을 적용한다.",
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
    "content": "$k>0$에서 $p:(x-2)^2<9k^2$, $q:|x-k-2|<2$이다. $q\\land\\sim p$를 만족하는 정수 $x$가 정확히 한 개인 $k$의 범위가 $\\alpha<k\\le\\beta$일 때 $10(\\alpha+\\beta)$를 구하면? [4.5점]",
    "choices": [
      "$5$",
      "$10$",
      "$15$",
      "$20$",
      "$25$"
    ],
    "answer": "②",
    "solution": "① 두 조건을 각각 부등식으로 푼다.\n$p:(x-2)^2<9k^2$이고 $k>0$이므로\n$-3k<x-2<3k$\n$2-3k<x<2+3k$이다.\n$q:|x-k-2|<2$에서\n$-2<x-k-2<2$\n$k<x<k+4$이다.\n구하는 정수는 $q$ 구간 안에 있지만 $p$ 구간 밖에 있는 수이다.\n\n② $0<k<1$일 때 먼저 살펴본다.\n$q$의 구간은 $(k,k+4)$이므로 이 구간 안의 정수는 항상 $1,2,3,4$이다.\n$p$는 열린 구간 $(2-3k,2+3k)$이다.\n\n③ $0<k\\le\\dfrac13$이면\n$2-3k\\ge1$, $2+3k\\le3$이다.\n따라서 $1,3,4$는 $p$에 속하지 않는다.\n$q$에는 세 수가 모두 속하므로 조건에 맞는 정수가 적어도 $3$개이다.\n\n④ $\\dfrac13<k\\le\\dfrac23$이면\n$2-3k<1$이고\n$3<2+3k\\le4$이다.\n따라서 정수 $1,2,3$은 $p$에 속하고, $4$는 $p$에 속하지 않는다.\n특히 $k=\\dfrac23$에서는 오른쪽 끝이 $4$이지만 $p$가 엄격부등식이므로 $4$는 제외된다.\n이 범위에서는 정수 $4$ 하나만 $q\\land\\sim p$를 만족한다.\n\n⑤ $\\dfrac23<k<1$이면\n$2-3k<1$이고 $2+3k>4$이다.\n따라서 정수 $1,2,3,4$가 모두 $p$에도 속하므로 해당 정수는 없다.\n\n⑥ $k\\ge1$이면\n$p$의 왼쪽 끝과 $q$의 왼쪽 끝을 비교하면\n$2-3k\\le k$이고,\n오른쪽 끝을 비교하면\n$2+3k\\ge k+4$이다.\n따라서 $q$ 구간 전체가 $p$ 구간 안에 들어가 해당 정수가 없다.\n\n⑦ 정확히 한 개가 되는 범위는\n$\\dfrac13<k\\le\\dfrac23$이다.\n$\\alpha=\\dfrac13$, $\\beta=\\dfrac23$이므로\n$10(\\alpha+\\beta)=10(\\dfrac13+\\dfrac23)$\n$=10\\times1$\n$=10$이다.\n따라서 정답은 ②이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 20,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q20",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q20-solution-20261129-84d0523c.svg",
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
    "solutionImageAlt": "k=1/2를 예로 들면 q 구간의 정수 중 p에 들어가지 않는 반례는 x=4 하나이다.",
    "solutionImageCaption": "k=1/2를 예로 들면 q 구간의 정수 중 p에 들어가지 않는 반례는 x=4 하나이다.",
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
    "content": "정수 $k$에 대한 명제 “어떤 실수 $x$에 대하여 $x^2-4kx+36\\le0$이다”의 부정이 참이다. 이 조건을 만족하는 정수 $k$를 모두 구하고 경곗값의 포함 여부를 설명하시오. [6점]",
    "choices": [],
    "answer": "-2,-1,0,1,2",
    "solution": "【모범답안】\n① 주어진 명제는 '어떤 실수 $x$에 대하여 $x^2-4kx+36\\le0$이다'라는 존재명제이다.\n존재명제의 부정은 '모든 실수 $x$에 대하여 그 조건이 성립하지 않는다'이다.\n또 $\\le0$의 부정은 $>0$이다.\n따라서 부정 명제는\n'모든 실수 $x$에 대하여 $x^2-4kx+36>0$이다.'이다.\n\n② 이 부정 명제가 참이 되는 정수 $k$를 구한다.\n주어진 식을 완전제곱식으로 바꾼다.\n$x^2-4kx+36$\n$=(x-2k)^2-4k^2+36$\n$=(x-2k)^2+36-4k^2$이다.\n\n③ 모든 실수 $x$에서 $(x-2k)^2\\ge0$이다.\n가장 작은 값은 $x=2k$일 때의 $0$이다.\n따라서 전체 식이 항상 $0$보다 크려면\n$36-4k^2>0$\n$4k^2<36$\n$k^2<9$\n$-3<k<3$이어야 한다.\n\n④ $k$가 정수이므로\n$k=-2,-1,0,1,2$이다.\n이때는 $36-4k^2>0$이어서 모든 $x$에서 부정 명제가 참이다.\n경계 $k=3$ 또는 $k=-3$에서는 $x=2k$를 택하면 전체 식이 $0$이 되므로 $>0$을 만족하지 못한다.\n따라서 경곗값 $\\pm3$은 제외하고, 답은 $-2,-1,0,1,2$이다.",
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
    "templateKey": "TPL_EXISTENTIAL_NEGATION_PARAMETER",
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
    "content": "곡선 $y=\\sqrt{12x-36}+2$와 직선 $y=x+k$가 서로 다른 두 점에서 교차하도록 하는 실수 $k$의 범위를 구하시오. 교점이 정의역 끝점에 있는 경우도 고려하여 설명하시오. [7점]",
    "choices": [],
    "answer": "-1\\le k<2",
    "solution": "【모범답안】\n① 곡선의 제곱근 안이 $0$ 이상이어야 하므로\n$12x-36\\ge0$\n$x\\ge3$이다.\n$t=\\sqrt{12x-36}$이라 두면 $t\\ge0$이다.\n$t^2=12x-36$\n$x=\\dfrac{t^2}{12}+3$이고\n$y=t+2$이다.\n\n② 교점에서는 직선의 식 $y=x+k$도 만족한다.\n$t+2=\\dfrac{t^2}{12}+3+k$\n$12t+24=t^2+36+12k$\n$t^2-12t+12(k+1)=0$이다.\n$t$가 정해지면 곡선 위의 점도 하나로 정해지므로, 서로 다른 교점 두 개는 서로 다른 $0$ 이상의 근 두 개에 대응한다.\n\n③ 두 근의 합은 $12$, 곱은 $12(k+1)$이다.\n두 근이 모두 $0$ 이상이려면 곱이 $0$ 이상이어야 한다.\n$12(k+1)\\ge0$\n$k\\ge-1$이다.\n근의 합이 양수이므로 두 근이 함께 음수일 가능성은 없다.\n\n④ 두 근이 서로 다르려면 판별식이 양수여야 한다.\n$D=(-12)^2-4\\times1\\times12(k+1)$\n$=144-48(k+1)$\n$=96-48k$이다.\n$D>0$\n$96-48k>0$\n$k<2$이다.\n\n⑤ 두 조건을 합하면\n$-1\\le k<2$이다.\n$k=-1$에서는 두 근이 $0,12$로 서로 다르고, $t=0$은 정의역 끝점 $x=3$에 대응하므로 포함한다.\n$k=2$에서는 중근 $t=6$ 하나만 나와 교점도 하나이므로 제외한다.\n따라서 구하는 범위는 $-1\\le k<2$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 22,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q22",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q22-solution-20261129-1670bde9.svg",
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
    "essayAnswer": "-1\\le k<2",
    "solutionImageAlt": "k=-1일 때 정의역 시작점 x=3과 나머지 교점 x=15를 모두 포함한다.",
    "solutionImageCaption": "k=-1일 때 정의역 시작점 x=3과 나머지 교점 x=15를 모두 포함한다.",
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
    "content": "$f(x)=\\frac{(x-5)(ax+b)}{(x-5)(x-2)}$($x\\ne2,5$), $a<4$, $f(0)=-6$이다. 방정식 $|f(x)|=4$는 실근을 오직 하나 가지며 그 근은 음수이다. $|f(x)|=\\alpha$($\\alpha>0$)의 서로 다른 두 실근 $\\beta<\\gamma$가 모두 양수이고 $\\beta$가 정수일 때 $\\alpha+2\\beta+\\gamma$를 구하시오. 분모가 $0$인 후보는 반드시 제외하고 이유를 설명하시오. [7점]",
    "choices": [],
    "answer": "17",
    "solution": "【모범답안】\n① 먼저 $f(0)=-6$을 이용하여 $b$를 구한다.\n$f(0)=\\dfrac{(0-5)b}{(0-5)(0-2)}$\n$=\\dfrac b{-2}=-6$이다.\n따라서 $b=12$이다.\n분모가 $0$이 되는 $x=2,5$는 처음부터 정의역에 포함되지 않는다.\n$(x-5)$를 약분하더라도 이 두 값을 다시 넣을 수는 없다.\n따라서 허용된 $x$에서만\n$f(x)=\\dfrac{ax+12}{x-2}$이다.\n\n② $|f(x)|=4$는 $f(x)=4$ 또는 $f(x)=-4$라는 뜻이다.\n먼저 $f(x)=4$를 풀면\n$ax+12=4(x-2)$\n$(4-a)x=20$\n$x=\\dfrac{20}{4-a}$이다.\n$a<4$이므로 이 후보는 양수이다.\n단, $x=2,5$이면 실제 근이 아니므로 제외해야 한다.\n\n③ 다음으로 $f(x)=-4$를 풀면\n$ax+12=-4(x-2)$\n$(a+4)x=-4$이다.\n$a=-4$이면 $0=-4$가 되어 근이 없다.\n$a<-4$이면 후보 $x=-\\dfrac4{a+4}$가 양수이므로 음의 근을 만들 수 없다.\n특히 $a=-6$이면 두 방정식의 형식적 후보가 모두 제외값 $x=2$가 되어 실제 근이 없다.\n따라서 음의 실근이 있으려면 $-4<a<4$이어야 한다.\n이 범위에서는\n$x=-\\dfrac4{a+4}<0$이 실제 음의 근 하나를 준다.\n\n④ $-4<a<4$에서는 $f(x)=4$의 후보 $\\dfrac{20}{4-a}>0$이 또 하나 존재한다.\n문제에서 실근은 오직 음수 하나만 있어야 하므로 이 양의 후보는 정의역에서 제외되어야 한다.\n이 범위에서는 후보가 $x=2$가 될 수 없으므로 $x=5$이어야 한다.\n$\\dfrac{20}{4-a}=5$\n$20=5(4-a)$\n$20=20-5a$\n$a=0$이다.\n따라서 허용된 $x$에서\n$f(x)=\\dfrac{12}{x-2}$이다.\n실제로 $f(x)=4$의 후보 $x=5$는 제외되고, $f(x)=-4$에서는\n$\\dfrac{12}{x-2}=-4$\n$x-2=-3$\n$x=-1<0$만 남으므로 주어진 조건에 맞는다.\n\n⑤ 이제 $|f(x)|=\\alpha$의 두 실근을 구한다.\n$\\dfrac{12}{x-2}=\\alpha$에서\n$x=2+\\dfrac{12}{\\alpha}$이다.\n$\\dfrac{12}{x-2}=-\\alpha$에서\n$x=2-\\dfrac{12}{\\alpha}$이다.\n$\\alpha>0$이므로 작은 근은\n$\\beta=2-\\dfrac{12}{\\alpha}$이고 큰 근은\n$\\gamma=2+\\dfrac{12}{\\alpha}$이다.\n\n⑥ 두 근이 모두 양수이려면 특히 작은 근이 양수여야 한다.\n$2-\\dfrac{12}{\\alpha}>0$\n$2\\alpha>12$\n$\\alpha>6$이다.\n따라서 $0<\\beta<2$이고, $\\beta$가 정수이므로 $\\beta=1$뿐이다.\n$2-\\dfrac{12}{\\alpha}=1$\n$\\dfrac{12}{\\alpha}=1$\n$\\alpha=12$이다.\n큰 근은\n$\\gamma=2+\\dfrac{12}{12}$\n$=3$이다.\n\n⑦ 정의역과 근의 부호를 확인한다.\n$\\beta=1$, $\\gamma=3$은 모두 양수이고 $x=2,5$가 아니므로 실제 근이다.\n$f(1)=\\dfrac{12}{-1}=-12$,\n$f(3)=\\dfrac{12}{1}=12$이므로 $|f(x)|=12$도 만족한다.\n따라서\n$\\alpha+2\\beta+\\gamma=12+2\\times1+3$\n$=17$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 23,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q23",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사3/q23-solution-20261129-8d3a1d0c.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "x=2 극점과 x=5 제거 가능한 구멍, y=±4의 실제/형식적 교점 구분"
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
    "essayAnswer": "17",
    "solutionImageAlt": "x=2는 극점, x=5는 원래 함수의 제거 가능한 구멍이며 두 양의 근은 x=1,3이다.",
    "solutionImageCaption": "x=2는 극점, x=5는 원래 함수의 제거 가능한 구멍이며 두 양의 근은 x=1,3이다.",
    "solutionImageSize": "full"
  }
];
