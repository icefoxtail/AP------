/* 2025 순천매산여고 고1 2학기 기말 공통수학2 — SOURCE_BALANCED 유사1.
 * 문제·해설·정답: 신규 작성. SVG 제작은 별도 Codex 엔진 담당.
 * 원본 대응 23문항 / 객관식20 + 서술형3 / 100점.
 * 검증: 생성 스크립트의 구조검증을 통과. 수학 검산 결과는 별도 보고서를 참조.
 */
window.examTitle = "25_매산여고_2학기_기말_고1_유사";
window.examDisplayTitle = "2025 순천매산여고 고1 2학기 기말 공통수학2 유사1";
window.questionBank = [
  {
    "id": 1,
    "number": 1,
    "score": 3.7,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "실수 $x$에 대한 명제 “$x\\le 2k+1$이면 $4x-3<21$이다”가 참이 되도록 하는 정수 $k$의 최댓값을 구하시오. [3.7점]",
    "choices": [
      "$0$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "① 뒤의 조건부터 정리한다.\n$4x-3<21$\n$4x<24$\n$x<6$이다.\n\n② \"$x\\le2k+1$이면 $x<6$\"이 항상 참이어야 한다.\n앞 조건에서 가장 큰 수는 $x=2k+1$이다.\n이 수까지 $6$보다 작아야 하므로\n$2k+1<6$이다.\n$2k+1=6$이면 $x=6$이 반례가 되므로 등호는 안 된다.\n\n③ $k$의 범위를 구한다.\n$2k<5$\n$k<\\dfrac52$이다.\n이 범위에 있는 가장 큰 정수는 $k=2$이다.\n따라서 정답은 ②이다.",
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
    "content": "전체집합 $U=\\{1,2,\\ldots,8\\}$의 부분집합 $A,B$가 $A-(A-B)=\\{2,6\\}$, $(A\\cup B^C)^C=\\{1,3,8\\}$를 만족한다. $B$의 원소의 개수는? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "① 첫 번째 집합식을 읽는다.\n$A-B$는 $A$에만 있고 $B$에는 없는 원소들이다.\n$A$에서 이 원소들을 빼면 $A$와 $B$에 모두 있는 원소만 남는다.\n따라서\n$A-(A-B)=A\\cap B$이다.\n$A\\cap B=\\{2,6\\}$이다.\n\n② 두 번째 집합식을 정리한다.\n드모르간의 법칙에 의하여\n$(A\\cup B^C)^C=A^C\\cap B$이다.\n그러므로\n$A^C\\cap B=\\{1,3,8\\}$이다.\n이는 $B$에 있지만 $A$에는 없는 원소들이다.\n\n③ $B$의 원소를 모두 모은다.\n$B=(A\\cap B)\\cup(A^C\\cap B)$이므로\n$B=\\{2,6\\}\\cup\\{1,3,8\\}$\n$=\\{1,2,3,6,8\\}$이다.\n원소가 $5$개이므로 정답은 ③이다.",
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
    "content": "집합 $X=\\{1,2,4\\}$의 두 전단사 함수가 $f(1)=2,f(2)=4,f(4)=1$, $g(1)=4,g(2)=1,g(4)=2$로 주어진다. $(g\\circ f^{-1})(4)+(g\\circ f)^{-1}(2)$의 값은? [3.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "① 역함수 $f^{-1}(4)$부터 구한다.\n$f(2)=4$이다.\n따라서 $f^{-1}(4)=2$이다.\n따라서\n$(g\\circ f^{-1})(4)=g(2)$\n$=1$이다.\n\n② 이제 $(g\\circ f)^{-1}(2)$를 구한다.\n이는 먼저 $f$를 적용하고 다음에 $g$를 적용했을 때\n결과가 $2$가 되는 입력을 찾는 뜻이다.\n$f(1)=2$이므로\n$g(f(1))=g(2)$\n$=1$이다.\n$f(2)=4$이므로\n$g(f(2))=g(4)$\n$=2$이다.\n$f(4)=1$이므로\n$g(f(4))=g(1)$\n$=4$이다.\n결과 $2$가 나온 입력은 $x=2$뿐이므로\n$(g\\circ f)^{-1}(2)=2$이다.\n\n③ 두 값을 더한다.\n$1+2=3$이므로 정답은 ②이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 3,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q3",
    "image": "assets/images/25_매산여고_2학기_기말_고1_유사/q3-problem-20261129-ee8a477c.svg",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q3-solution-20261129-3f329ddf.svg",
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
        2,
        4
      ],
      "f": [
        [
          1,
          2
        ],
        [
          2,
          4
        ],
        [
          4,
          1
        ]
      ],
      "g": [
        [
          1,
          4
        ],
        [
          2,
          1
        ],
        [
          4,
          2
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
    "content": "모든 허용된 실수 $x$에 대하여 $\\frac2x-\\frac5{x(x+3)}=\\frac{bx+c}{x^2+ax}$가 성립한다. $a+b+c$의 값은? [3.5점]",
    "choices": [
      "$0$",
      "$3$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "① 좌변을 한 분수로 통분한다.\n$\\dfrac2x-\\dfrac5{x(x+3)}$\n$=\\dfrac{2(x+3)-5}{x(x+3)}$\n$=\\dfrac{2x+6-5}{x(x+3)}$\n$=\\dfrac{2x+1}{x(x+3)}$이다.\n\n② 우변의 분모도 인수분해한다.\n$\\dfrac{bx+c}{x^2+ax}$\n$=\\dfrac{bx+c}{x(x+a)}$이다.\n두 식이 모든 허용된 $x$에서 같으므로\n양변에 분모를 곱해\n$(2x+1)(x+a)=(bx+c)(x+3)$을 얻는다.\n\n③ 양변을 전개하여 계수를 비교한다.\n왼쪽은 $2x^2+(2a+1)x+a$이고\n오른쪽은 $bx^2+(3b+c)x+3c$이다.\n$x^2$의 계수에서 $b=2$,\n상수항에서 $a=3c$,\n$x$의 계수에서 $2a+1=3b+c$이다.\n$b=2,\\ a=3c$를 대입하면\n$6c+1=6+c$\n$5c=5$\n$c=1$이다.\n따라서 $a=3,\\ b=2$이다.\n\n④ 구하는 값을 계산한다.\n$a+b+c=3+2+1$\n$=6$이므로 정답은 ③이다.",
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
    "content": "함수 $y=\\sqrt{3x-6}+2$의 정의역이 $[a,\\infty)$, 치역이 $[b,\\infty)$일 때 $a+b$를 구하면? [3.6점]",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "① 정의역은 근호 안이 $0$ 이상인 $x$의 범위이다.\n$3x-6\\ge0$\n$3x\\ge6$\n$x\\ge2$이다.\n따라서 정의역 $[a,\\infty)$에서 $a=2$이다.\n\n② 치역은 함수값 $y$의 범위이다.\n제곱근은 항상 $0$ 이상이므로\n$y=\\sqrt{3x-6}+2\\ge2$이다.\n$x=2$일 때 실제로 $y=2$가 된다.\n따라서 치역 $[b,\\infty)$에서 $b=2$이다.\n\n③ $a+b=2+2$\n$=4$이므로 정답은 ⑤이다.",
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
    "content": "$y=\\frac{3x+10}{x+3}$을 $x$축 방향으로 $p$, $y$축 방향으로 $q$만큼 평행이동했더니 $y=\\frac{5x-9}{x-2}$가 되었다. $p+q$는? [3.8점]",
    "choices": [
      "$-2$",
      "$3$",
      "$5$",
      "$7$",
      "$10$"
    ],
    "answer": "④",
    "solution": "① 처음 분수함수를 정리한다.\n$3x+10=3(x+3)+1$이므로\n$y=\\dfrac{3x+10}{x+3}$\n$=3+\\dfrac1{x+3}$이다.\n점근선은 $x=-3$과 $y=3$이다.\n\n② 이동한 분수함수도 정리한다.\n$5x-9=5(x-2)+1$이므로\n$y=\\dfrac{5x-9}{x-2}$\n$=5+\\dfrac1{x-2}$이다.\n점근선은 $x=2$와 $y=5$이다.\n\n③ 평행이동한 거리를 구한다.\n세로 점근선이 $-3$에서 $2$로 갔으므로\n오른쪽 이동량은\n$p=2-(-3)$\n$=5$이다.\n가로 점근선이 $3$에서 $5$로 갔으므로\n위쪽 이동량은\n$q=5-3$\n$=2$이다.\n따라서 $p+q=5+2$\n$=7$이고 정답은 ④이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 6,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q6",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q6-solution-20261129-f960baed.svg",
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
    "solutionImageAlt": "원래 점근선 (-3,3)에서 이동 후 (2,5)로 옮겨진다.",
    "solutionImageCaption": "원래 점근선 (-3,3)에서 이동 후 (2,5)로 옮겨진다.",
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
    "content": "$0\\le x\\le1$에서 무리함수 $y=\\sqrt{-5x+a}+1$의 최댓값이 $4$이다. 이 함수의 최솟값은? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "① 어느 끝에서 최댓값이 나오는지 확인한다.\n$0\\le x\\le1$에서 $x$가 커질수록\n근호 안의 $-5x+a$는 작아진다.\n제곱근도 작아지므로 함수는 감소한다.\n따라서 최댓값은 왼쪽 끝 $x=0$에서 나온다.\n\n② 최댓값이 $4$인 조건을 쓴다.\n$\\sqrt{-5(0)+a}+1=4$\n$\\sqrt a=3$\n$a=9$이다.\n\n③ 최솟값은 오른쪽 끝 $x=1$에서 나온다.\n$y_{\\min}=\\sqrt{-5(1)+9}+1$\n$=\\sqrt4+1$\n$=2+1$\n$=3$이다.\n근호 안은 구간 전체에서 $4$ 이상이므로 정의에도 문제가 없다.\n따라서 정답은 ②이다.",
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
    "content": "$x>2$에서 함수 $y=x+\\frac4{x-2}$가 최솟값 $m$을 갖는 지점을 $x=t$라 할 때 $m+t$를 구하면? [3.9점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "① 분모에 있는 $x-2$를 새 문자로 둔다.\n$u=x-2$라 하면 $x>2$이므로 $u>0$이다.\n또 $x=u+2$이다.\n따라서\n$y=u+2+\\dfrac4u$이다.\n\n② 항상 $0$ 이상인 제곱을 만든다.\n$u+\\dfrac4u-4$\n$=\\dfrac{u^2-4u+4}{u}$\n$=\\dfrac{(u-2)^2}{u}\\ge0$이다.\n$u>0$이고 제곱도 $0$ 이상이기 때문이다.\n그러므로 $u+\\dfrac4u\\ge4$이다.\n\n③ 최솟값과 그때의 $x$를 구한다.\n$u=2$일 때 제곱이 $0$이므로\n가장 작은 함수값은\n$m=4+2$\n$=6$이다.\n이때 $x=u+2$\n$=2+2$\n$=4$이므로 $t=4$이다.\n따라서 $m+t=6+4$\n$=10$이고 정답은 ⑤이다.",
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
    "content": "두 함수 $f(x)=x^3-6x^2+13x-7$, $g(x)=2x-1$에 대하여, 공집합이 아닌 실수의 부분집합 $X$의 모든 원소에서 $f(x)=g(x)$가 성립하도록 하는 집합 $X$의 개수는? [3.9점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$15$",
      "$16$"
    ],
    "answer": "①",
    "solution": "① 두 함수값이 같아지는 $x$를 찾는다.\n$f(x)=g(x)$에서\n$x^3-6x^2+13x-7=2x-1$\n$x^3-6x^2+11x-6=0$이다.\n\n② 삼차식을 인수분해한다.\n$x=1$을 대입하면 $1-6+11-6=0$이므로\n$x-1$이 인수이다.\n따라서\n$x^3-6x^2+11x-6$\n$=(x-1)(x^2-5x+6)$\n$=(x-1)(x-2)(x-3)$이다.\n즉, 두 함수값이 같은 수는 $1,2,3$이다.\n\n③ 정의역 $X$를 고른다.\n$X$에는 이 세 수만 넣을 수 있다.\n각 수를 넣거나 넣지 않는 방법은\n$2\\times2\\times2=8$가지이다.\n그러나 공집합은 제외해야 하므로\n$8-1=7$가지이다.\n따라서 정답은 ①이다.",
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
    "content": "두 조건 $p:-6<x\\le15$, $q:(x-a)(x-3a)>0$에 대해 $\\sim q$가 $p$이기 위한 충분조건이 되게 하는 정수 $a$의 개수는? [4.1점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "① \"$\\sim q$가 $p$이기 위한 충분조건\"을 해석한다.\n이는 $\\sim q$를 만족하는 모든 $x$가\n$p$도 만족해야 한다는 뜻이다.\n$q:(x-a)(x-3a)>0$이므로\n$\\sim q:(x-a)(x-3a)\\le0$이다.\n따라서 $\\sim q$의 진리집합은\n$a$와 $3a$ 사이의 양 끝을 포함한 구간이다.\n이 구간 전체가 $(-6,15]$ 안에 들어가야 한다.\n\n② $a\\ge0$인 경우를 구한다.\n이때 $a\\le3a$이므로 구간은 $[a,3a]$이다.\n왼쪽 끝은 자동으로 $-6$보다 크다.\n오른쪽 끝은 $15$ 이하여야 하므로\n$3a\\le15$, 즉 $a\\le5$이다.\n가능한 정수는 $0,1,2,3,4,5$의 $6$개이다.\n\n③ $a<0$인 경우를 구한다.\n이때 $3a<a$이므로 구간은 $[3a,a]$이다.\n왼쪽 끝 $3a$가 $-6$과 같아도 안 되므로\n$3a>-6$, 즉 $a>-2$이다.\n가능한 음의 정수는 $-1$ 하나이다.\n\n④ 모두 $6+1=7$개이므로 정답은 ④이다.\n그림의 $[5,15]$는 $a=5$를 넣은 예시이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 10,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q10",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q10-solution-20261129-e0fb9e45.svg",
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
    "solutionImageAlt": "a=5를 예로 들면 ¬q의 닫힌구간이 p에 포함되어야 하며 p의 열린·닫힌 끝점을 구분한다.",
    "solutionImageCaption": "a=5를 예로 들면 ¬q의 닫힌구간이 p에 포함되어야 하며 p의 열린·닫힌 끝점을 구분한다.",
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
    "content": "분수함수 $y=2+\\frac3{x-1}$의 그래프에 대하여 <보기>의 진술 중 옳은 것만을 있는 대로 고른 것은?\n<br><보기><br>ㄱ. 점근선은 $x=1$, $y=2$이다.<br>ㄴ. 그래프는 제3사분면을 지나지 않는다.<br>ㄷ. 직선 $y=x+1$에 대하여 대칭이다. [4점]",
    "choices": [
      "$\\text{ㄱ}$",
      "$\\text{ㄴ}$",
      "$\\text{ㄱ, ㄴ}$",
      "$\\text{ㄱ, ㄷ}$",
      "$\\text{ㄱ, ㄴ, ㄷ}$"
    ],
    "answer": "④",
    "solution": "① 분수함수의 점근선을 찾는다.\n$y=2+\\dfrac3{x-1}$에서\n분모가 $0$이 되는 $x=1$이 세로 점근선이다.\n분수 부분이 $0$에 가까워질 때의 높이는 $2$이므로\n가로 점근선은 $y=2$이다.\n따라서 ㄱ은 참이다.\n\n② 제3사분면을 지나는지 확인한다.\n제3사분면에서는 $x<0,\\ y<0$이다.\n$x=-\\dfrac14$를 넣으면\n$y=2+\\dfrac3{-\\frac54}$\n$=2-\\dfrac{12}{5}$\n$=-\\dfrac25<0$이다.\n실제로 제3사분면의 점이 있으므로 ㄴ은 거짓이다.\n\n③ 대칭축을 확인한다.\n$y-2=\\dfrac3{x-1}$이므로\n$(x-1)(y-2)=3$이다.\n$X=x-1,\\ Y=y-2$라고 놓으면 $XY=3$이다.\n$X,Y$의 자리를 바꾸어도 $YX=3$으로 같은 식이므로\n그래프는 $Y=X$에 대하여 대칭이다.\n원래 문자로 돌리면\n$y-2=x-1$, 즉 $y=x+1$이다.\n따라서 ㄷ은 참이다.\n\n옳은 것은 ㄱ, ㄷ이므로 정답은 ④이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 11,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q11",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q11-solution-20261129-7969ae1b.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "세 그래프 진술 ㄱ·ㄴ·ㄷ 중 제3사분면 반례와 대칭축을 한 그림에서 비교"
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
    "solutionImageAlt": "점근선 x=1, y=2와 대칭축 y=x+1, 제3사분면을 지나는 가지를 확인한다.",
    "solutionImageCaption": "점근선 x=1, y=2와 대칭축 y=x+1, 제3사분면을 지나는 가지를 확인한다.",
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
    "content": "실수 전체에서 정의된 함수 $f(x)=a|2x-1|+6x-3$이 실수 전체로의 일대일대응이 되도록 하는 실수 $a$의 범위는? [4.1점]",
    "choices": [
      "$-3<a<3$",
      "$-3\\le a\\le3$",
      "$a<-3\\text{ 또는 }a>3$",
      "$-6<a<6$",
      "$a<3$"
    ],
    "answer": "①",
    "solution": "① 절댓값 안의 부호에 따라 나눈다.\n$2x-1<0$, 즉 $x<\\dfrac12$이면\n$|2x-1|=1-2x$이다.\n따라서\n$f(x)=a(1-2x)+6x-3$\n$=(6-2a)x+a-3$이고 기울기는 $6-2a$이다.\n\n② $x\\ge\\dfrac12$이면\n$|2x-1|=2x-1$이다.\n따라서\n$f(x)=a(2x-1)+6x-3$\n$=(6+2a)x-a-3$이고 기울기는 $6+2a$이다.\n두 조각은 $x=\\dfrac12$에서 이어져 있다.\n\n③ 일대일대응이 될 조건을 생각한다.\n한쪽에서 증가하고 다른 쪽에서 감소하면\n같은 함수값이 두 번 나오는 부분이 생긴다.\n기울기가 $0$이면 같은 구간의 서로 다른 $x$가\n같은 값으로 가므로 일대일함수가 아니다.\n따라서 두 기울기가 모두 양수이거나 모두 음수여야 한다.\n그런데 두 기울기의 합은 $12>0$이므로\n둘 다 음수가 될 수는 없다.\n\n④ 두 기울기를 모두 양수로 둔다.\n$6-2a>0$에서 $a<3$,\n$6+2a>0$에서 $a>-3$이다.\n따라서 $-3<a<3$이면 전체에서 계속 증가하며\n양쪽 끝으로 함수값이 $-\\infty,\\infty$까지 가므로\n일대일대응이 된다.\n정답은 ①이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 12,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q12",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q12-solution-20261129-a666b056.svg",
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
      "COND_FUNCTION_BIJECTION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "reviewStatus": "review_required",
    "solutionStatus": "self_checked",
    "solutionImageAlt": "a=2인 대표 그래프는 두 기울기가 양수여서 끊어짐 없이 증가한다. 절댓값 꺾임점은 (1/2,0)이다.",
    "solutionImageCaption": "a=2인 대표 그래프는 두 기울기가 양수여서 끊어짐 없이 증가한다. 절댓값 꺾임점은 (1/2,0)이다.",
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
    "content": "함수 $y=-\\sqrt{-3x+6}-1$을 먼저 $y$축에 대하여 대칭이동한 다음 왼쪽으로 $1$, 위쪽으로 $3$만큼 평행이동하였다. 결과의 식이 $y=-\\sqrt{ax+b}+c$일 때 $a+b-c$의 값은? [3.9점]",
    "choices": [
      "$-14$",
      "$-10$",
      "$-4$",
      "$8$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "그래프의 이동은 반드시 주어진 순서대로 한다.\n\n① 먼저 $y$축에 대하여 대칭이동한다.\n$y$축 대칭은 식에서 $x$ 대신 $-x$를 넣는다.\n$y=-\\sqrt{-3(-x)+6}-1$\n$=-\\sqrt{3x+6}-1$이다.\n\n② 왼쪽으로 $1$만큼 평행이동한다.\n$x$ 대신 $x+1$을 넣으면\n$y=-\\sqrt{3(x+1)+6}-1$\n$=-\\sqrt{3x+9}-1$이다.\n\n③ 위쪽으로 $3$만큼 평행이동한다.\n함수값에 $3$을 더하면\n$y=-\\sqrt{3x+9}-1+3$\n$=-\\sqrt{3x+9}+2$이다.\n\n④ 주어진 꼴 $y=-\\sqrt{ax+b}+c$와 비교한다.\n$a=3,\\ b=9,\\ c=2$이므로\n$a+b-c=3+9-2$\n$=10$이다.\n그림에서도 시작점 $(2,-1)$이 $(-3,2)$로 옮겨진다.\n따라서 정답은 ⑤이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 13,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q13",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q13-solution-20261129-27e01bfc.svg",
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
    "content": "$-9\\le x\\le-4$에서 $y=2-\\frac6{x-2}$와 $y=\\sqrt{-x}+k$의 그래프가 오직 한 점에서 만나게 하는 실수 $k$의 최댓값은? [4.2점]",
    "choices": [
      "$-2$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "두 그래프가 만나는 곳에서는 두 함수값이 같다.\n\n① 교점의 식을 $k$에 대하여 정리한다.\n$2-\\dfrac6{x-2}=\\sqrt{-x}+k$에서\n$k=2-\\dfrac6{x-2}-\\sqrt{-x}$이다.\n오른쪽을 $h(x)$라 놓는다.\n그러면 $h(x)=k$의 해 하나가 교점 하나에 해당한다.\n\n② $h(x)$가 증가하는지 살핀다.\n$-9\\le x\\le-4$에서 $x-2$는 $-11$에서 $-6$까지 커진다.\n따라서 $-\\dfrac6{x-2}$는\n$\\dfrac6{11}$에서 $1$까지 커진다.\n또 $-x$는 $9$에서 $4$까지 작아지므로\n$\\sqrt{-x}$는 $3$에서 $2$까지 작아진다.\n따라서 $-\\sqrt{-x}$는 커진다.\n두 부분이 모두 커지므로 $h(x)$는 계속 증가한다.\n\n③ 교점이 한 개 생기는 $k$의 범위를 구한다.\n$h(x)$는 끊기지 않고 계속 증가하므로\n$h(-9)\\le k\\le h(-4)$이면\n높이 $k$와 딱 한 번 만난다.\n$h(-9)=2+\\dfrac6{11}-3$\n$=-\\dfrac5{11}$이다.\n$h(-4)=2-\\dfrac6{-6}-2$\n$=1$이다.\n따라서 가능한 $k$의 최댓값은 $1$이다.\n$x=-4$도 구간에 포함되므로 $k=1$은 가능하다.\n정답은 ②이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 14,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q14",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q14-solution-20261129-992d03e3.svg",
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
    "solutionImageAlt": "닫힌 구간 오른쪽 끝 x=-4에서 교점이 생기고 그때 k=1이다.",
    "solutionImageCaption": "닫힌 구간 오른쪽 끝 x=-4에서 교점이 생기고 그때 k=1이다.",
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
    "content": "$X=\\{1,2,3,4\\}$에서 $f(1)=3,f(2)=4,f(3)=3,f(4)=1$이다. 함수 $g:X\\to X$에 대하여 합성함수 $g\\circ f$의 치역에 속하는 원소가 정확히 $2$개가 되게 하는 $g$의 개수는? [4.3점]",
    "choices": [
      "$36$",
      "$72$",
      "$96$",
      "$144$",
      "$192$"
    ],
    "answer": "④",
    "solution": "① 합성함수에서 실제로 쓰는 $g$의 입력을 찾는다.\n$f(1)=3,\\ f(2)=4,\\ f(3)=3,\\ f(4)=1$이다.\n따라서 $f$의 치역은 $\\{1,3,4\\}$이다.\n$g(f(x))$에는 $g(1),g(3),g(4)$만 나온다.\n\n② 세 값이 정확히 두 종류가 되게 정한다.\n$g$의 함수값은 $X=\\{1,2,3,4\\}$에서 고른다.\n사용할 서로 다른 두 수를 고르는 방법은\n$(1,2),(1,3),(1,4),(2,3),(2,4),(3,4)$의 $6$가지이다.\n고른 수를 $A,B$라고 부르자.\n$g(1),g(3),g(4)$의 세 자리에\n각각 $A$ 또는 $B$를 넣는 방법은\n$2\\times2\\times2=8$가지이다.\n하지만 $(A,A,A)$와 $(B,B,B)$는 한 종류뿐이므로 뺀다.\n따라서 $8-2=6$가지이다.\n\n③ 남은 $g(2)$를 정한다.\n$2$는 $f$의 치역에 없으므로\n$g(2)$는 합성함수의 치역에 영향을 주지 않는다.\n$g(2)$는 $1,2,3,4$ 중 아무 값이나 가능하여 $4$가지이다.\n\n전체 함수 $g$의 개수는\n$6\\times6\\times4=144$개이다.\n따라서 정답은 ④이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 15,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q15",
    "image": "assets/images/25_매산여고_2학기_기말_고1_유사/q15-problem-20261129-15ac3395.svg",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q15-solution-20261129-1bdfcb4a.svg",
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
          3
        ],
        [
          2,
          4
        ],
        [
          3,
          3
        ],
        [
          4,
          1
        ]
      ],
      "unusedGInput": 2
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
    "content": "$f(x)=\\begin{cases}\\sqrt{a(x-2)}+1&(x\\le-1)\\\\3-\\frac8{x+3}&(x>-1)\\end{cases}$가 일대일함수이고 치역이 $(k,\\infty)$이다. $ak$의 값은? [4.3점]",
    "choices": [
      "$-\\frac{4}{3}$",
      "$-1$",
      "$\\frac{4}{3}$",
      "$2$",
      "$4$"
    ],
    "answer": "③",
    "solution": "(가) 일대일함수는 서로 다른 입력의 함수값이 달라야 한다.\n(나) 전체 치역은 빈틈 없는 열린구간 $(k,\\infty)$여야 한다.\n\n① $x>-1$인 오른쪽 조각의 치역을 구한다.\n$f(x)=3-\\dfrac8{x+3}$이다.\n$x>-1$이면 $x+3>2$이므로\n$0<\\dfrac8{x+3}<4$이다.\n따라서 $-1<f(x)<3$이고\n오른쪽 조각의 치역은 $(-1,3)$이다.\n$x$가 커질수록 분수 부분을 뺀 값은 커져 일대일이다.\n\n② $x\\le-1$인 왼쪽 조각을 살핀다.\n$f(x)=\\sqrt{a(x-2)}+1$이다.\n이 구간에서는 $x-2<0$이므로\n근호 안이 $0$ 이상이려면 $a\\le0$이다.\n$a=0$이면 왼쪽의 모든 함수값이 $1$이라 일대일이 아니다.\n따라서 $a<0$이어야 한다.\n이때 $x$가 작아질수록 근호 안이 커진다.\n최솟값은 끝점 $x=-1$에서 나오며\n$f(-1)=\\sqrt{-3a}+1$이다.\n왼쪽 조각의 치역은 $[\\sqrt{-3a}+1,\\infty)$이다.\n\n③ 두 치역이 정확히 맞닿아야 한다.\n왼쪽 치역이 $3$보다 아래에서 시작하면\n$(-1,3)$과 겹쳐 서로 다른 입력에서 같은 값이 나온다.\n$3$보다 위에서 시작하면 전체 치역에 빈틈이 생긴다.\n따라서 $\\sqrt{-3a}+1=3$이다.\n$\\sqrt{-3a}=2$\n$-3a=4$\n$a=-\\dfrac43$이다.\n\n④ 전체 치역은\n$(-1,3)\\cup[3,\\infty)=(-1,\\infty)$이다.\n따라서 $k=-1$이고\n$ak=\\left(-\\dfrac43\\right)(-1)$\n$=\\dfrac43$이다.\n정답은 ③이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 16,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q16",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q16-solution-20261129-99b81439.svg",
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
    "solutionImageAlt": "접합 높이 3에서 왼쪽 치역 [3,∞)와 오른쪽 치역 (-1,3)이 빈틈없이 만난다.",
    "solutionImageCaption": "접합 높이 3에서 왼쪽 치역 [3,∞)와 오른쪽 치역 (-1,3)이 빈틈없이 만난다.",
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
    "content": "함수 $f(x)=\\sqrt{2x+1-k}-1$의 그래프와 역함수 $y=f^{-1}(x)$의 그래프가 정확히 한 점에서 만나게 하는 정수 $k$ 중 $k\\ge-5$인 것을 모두 더한 값은? [4.4점]",
    "choices": [
      "$-20$",
      "$-15$",
      "$-14$",
      "$-10$",
      "$-6$"
    ],
    "answer": "③",
    "solution": "① 함수와 역함수의 교점을 생각한다.\n$f(x)=\\sqrt{2x+1-k}-1$은 $x$가 커질수록 함수값도 커지는 증가함수이다.\n$f$와 역함수의 그래프는 $y=x$에 대하여 대칭이다.\n두 그래프가 $(u,v)$에서 만난다면\n$f(u)=v$이고 $f(v)=u$이다.\n$u<v$라고 하면 증가함수이므로\n$f(u)<f(v)$, 즉 $v<u$가 되어 모순이다.\n$u>v$라고 해도 모순이므로 반드시 $u=v$이다.\n따라서 교점은 $f(x)=x$인 곳에서 찾으면 된다.\n\n② $f(x)=x$를 푼다.\n$\\sqrt{2x+1-k}-1=x$\n$\\sqrt{2x+1-k}=x+1$이다.\n제곱근은 $0$ 이상이므로 $x\\ge-1$이어야 한다.\n이 조건을 기억하고 제곱하면\n$2x+1-k=(x+1)^2$\n$2x+1-k=x^2+2x+1$\n$x^2=-k$이다.\n즉, $k=-x^2$이고 $x\\ge-1$이다.\n\n③ 교점이 한 개인 정수 $k$를 찾는다.\n$k>0$이면 $x^2=-k$에 해가 없다.\n$k=0$이면 $x=0$ 하나이다.\n$k<0$이면 형식적인 두 해는\n$x=\\pm\\sqrt{-k}$이다.\n양의 해는 항상 $x\\ge-1$을 만족한다.\n음의 해도 허용되려면\n$-\\sqrt{-k}\\ge-1$\n$\\sqrt{-k}\\le1$\n$k\\ge-1$이어야 한다.\n따라서 $k=-1$에서는 두 해 $-1,1$이 모두 가능하고,\n$k<-1$에서는 양의 해 하나만 가능하다.\n\n④ 조건 $k\\ge-5$까지 적용한다.\n가능한 정수는 $-5,-4,-3,-2,0$이다.\n합은 $-5-4-3-2+0=-14$이므로 정답은 ③이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 17,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q17",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q17-solution-20261129-7de59815.svg",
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
    "solutionImageAlt": "k=0인 경우 f와 역함수가 y=x의 고정점 (0,0)에서 만나는 모습을 확인한다.",
    "solutionImageCaption": "k=0인 경우 f와 역함수가 y=x의 고정점 (0,0)에서 만나는 모습을 확인한다.",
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
    "content": "두 곡선 $y=\\sqrt{x-2}-2$, $y=\\sqrt{x+1}+1$과 두 직선 $y=-x$, $y=-x+k$($k>0$)로 둘러싸인 영역의 넓이가 $18$일 때 $k$의 값은? [4.4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "곡선 사이의 넓이를 그대로 계산하지 않고 평행이동으로 옮겨 생각한다.\n\n① 두 곡선의 관계를 찾는다.\n첫째 곡선은 $y=\\sqrt{x-2}-2$이다.\n이 곡선을 왼쪽으로 $3$, 위로 $3$만큼 옮기면\n$y=\\sqrt{(x+3)-2}-2+3$\n$=\\sqrt{x+1}+1$이 된다.\n따라서 둘째 곡선은 첫째 곡선을 $(-3,3)$만큼 평행이동한 것이다.\n\n② 이동 방향과 두 직선을 비교한다.\n$y=-x$와 $y=-x+k$는\n$x+y=0$, $x+y=k$이다.\n점을 $(-3,3)$만큼 옮겨도 $x+y$는 변하지 않는다.\n따라서 두 곡선의 대응점을 잇는 선분은\n주어진 두 직선과 나란하다.\n그 길이는 언제나\n$\\sqrt{(-3)^2+3^2}=3\\sqrt2$이다.\n예를 들어 $A(2,-2)$는 $B(-1,1)$로 이동한다.\n\n③ 넓이를 구한다.\n곡선 사이에 같은 길이 $3\\sqrt2$인\n평행한 가느다란 띠들을 그린다.\n이 띠들을 옆으로 옮겨 가지런히 모아도 넓이는 같으므로\n전체 넓이는 밑변 $3\\sqrt2$인 평행사변형의 넓이와 같다.\n두 직선 $x+y=0$, $x+y=k$ 사이의 수직거리는\n$\\dfrac{k}{\\sqrt{1^2+1^2}}=\\dfrac{k}{\\sqrt2}$이다.\n따라서 넓이는\n$3\\sqrt2\\times\\dfrac{k}{\\sqrt2}=3k$이다.\n\n④ 넓이가 $18$이므로\n$3k=18$\n$k=6$이다.\n주어진 $k>0$도 만족하므로 정답은 ⑤이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 18,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q18",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q18-solution-20261129-69dabda0.svg",
    "tags": [],
    "visualDisposition": {
      "problemVisual": {
        "requirement": "EXEMPT",
        "reason": "수식·문장으로 완결되며 문제 그림은 필요하지 않음"
      },
      "solutionVisual": {
        "requirement": "REQUIRED",
        "reason": "기울기 −1인 두 직선의 절편 차와 곡선의 (−d,+d) 이동이 만드는 폭×높이 넓이 (세트 1)"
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
    "solutionImageAlt": "두 곡선의 대응점은 (-3,3) 방향으로 옮겨지고 넓이 3·6=18이다.",
    "solutionImageCaption": "두 곡선의 대응점은 (-3,3) 방향으로 옮겨지고 넓이 3·6=18이다.",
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
    "content": "$0\\le x\\le4$에서 $f(x)=\\begin{cases}-x^2+2x+2&(0\\le x\\le2)\\\\-2x+8&(2<x\\le4)\\end{cases}$이다. 방정식 $f(x)+f(f(x))=4$의 서로 다른 실근의 합은? [4.3점]",
    "choices": [
      "$\\frac{17}{2}$",
      "$9$",
      "$\\frac{19}{2}$",
      "$10$",
      "$\\frac{21}{2}$"
    ],
    "answer": "①",
    "solution": "① 안쪽 함수값을 새 문자로 놓는다.\n$t=f(x)$라고 하자.\n$0\\le x\\le2$에서는\n$f(x)=-(x-1)^2+3$이므로 치역은 $[2,3]$이다.\n$2<x\\le4$에서는 $f(x)=-2x+8$이므로\n치역은 $[0,4)$이다.\n따라서 전체 치역은 $0\\le t<4$이다.\n원래 방정식은 $t+f(t)=4$가 된다.\n\n② $0\\le t\\le2$인 경우를 푼다.\n$f(t)=-t^2+2t+2$이므로\n$t+(-t^2+2t+2)=4$\n$-t^2+3t-2=0$\n$t^2-3t+2=0$\n$(t-1)(t-2)=0$이다.\n따라서 $t=1$ 또는 $t=2$이다.\n\n③ $2<t<4$인 경우를 푼다.\n$f(t)=-2t+8$이므로\n$t+(-2t+8)=4$\n$8-t=4$\n$t=4$이다.\n하지만 $t<4$이므로 이 값은 제외한다.\n가능한 $t$는 $1,2$뿐이다.\n\n④ 각각 $f(x)=t$를 풀어 원래의 $x$를 찾는다.\n$f(x)=1$은 첫째 조각에서는 불가능하다.\n둘째 조각에서 $-2x+8=1$이므로\n$x=\\dfrac72$이다.\n\n$f(x)=2$는 첫째 조각에서\n$-x^2+2x+2=2$\n$x(x-2)=0$이므로 $x=0,2$이다.\n둘째 조각에서는 $-2x+8=2$이므로 $x=3$이다.\n\n⑤ 서로 다른 실근은 $0,2,3,\\dfrac72$이다.\n그 합은 $0+2+3+\\dfrac72=\\dfrac{17}{2}$이다.\n해설 그림의 두 조각은 $t+f(t)$이고 가로 점선은 $y=4$이다.\n따라서 정답은 ①이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 19,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q19",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q19-solution-20261129-de4dcba5.svg",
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
    "solutionImageAlt": "t=f(x)로 놓으면 가로선 y=4와 t+f(t)의 그래프가 만나는 후보는 t=1,2이며 t=4는 f의 치역에서 제외이다. 조각별 정의역·치역 제한을 적용한다.",
    "solutionImageCaption": "t=f(x)로 놓으면 가로선 y=4와 t+f(t)의 그래프가 만나는 후보는 t=1,2이며 t=4는 f의 치역에서 제외이다. 조각별 정의역·치역 제한을 적용한다.",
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
    "content": "$k>0$에 대하여 $p:(x-1)^2<9k^2$, $q:|x-k-2|<2$이다. 명제 $q\\Rightarrow p$가 거짓이 되는 정수 $x$가 정확히 한 개일 때 $k$의 범위가 $\\alpha<k\\le\\beta$이다. $10(\\alpha+\\beta)$의 값은? [4.5점]",
    "choices": [
      "$20$",
      "$25$",
      "$30$",
      "$35$",
      "$40$"
    ],
    "answer": "①",
    "solution": "명제 $q\\Rightarrow p$가 거짓인 정수는\n$q$는 참이고 $p$는 거짓인 정수이다.\n\n① 두 조건을 열린구간으로 고친다.\n$p:(x-1)^2<9k^2$이고 $k>0$이므로\n$-3k<x-1<3k$\n$1-3k<x<1+3k$이다.\n또 $q:|x-k-2|<2$이므로\n$-2<x-k-2<2$\n$k<x<k+4$이다.\n\n② $0<k<1$인 경우를 센다.\n$q$를 만족하는 정수는 $1,2,3,4$이다.\n이때 $x=1$은 항상 $p$를 만족한다.\n$x=2$가 $p$를 만족할 조건은\n$2<1+3k$, 즉 $k>\\dfrac13$이다.\n$x=3$이 $p$를 만족할 조건은\n$3<1+3k$, 즉 $k>\\dfrac23$이다.\n$x=4$는 $k<1$이므로 항상 $p$를 만족하지 않는다.\n반례가 $4$ 하나뿐이려면\n$\\dfrac23<k<1$이어야 한다.\n\n③ $k=1$을 확인한다.\n$q:1<x<5$이므로 정수는 $2,3,4$이다.\n$p:-2<x<4$이므로 $4$만 반례다.\n따라서 $k=1$도 가능하다.\n해설 수직선은 이 경우를 그린 예시다.\n\n④ $1<k<2$인 경우를 센다.\n$q$의 정수는 $2,3,4,5$이다.\n$p$의 양 끝은 $1-3k<-2$, $1+3k>4$이므로\n$2,3,4$는 모두 $p$를 만족한다.\n따라서 $5$만 반례가 되려면\n$5\\ge1+3k$\n$k\\le\\dfrac43$이어야 한다.\n즉, $1<k\\le\\dfrac43$이다.\n$k=\\dfrac43$에서는 $x=5$가 $p$의 열린 끝점이어서 반례다.\n\n⑤ $k\\ge2$이면 $q$의 구간 전체가 $p$ 안에 있다.\n실제로 $k>1-3k$이고\n$k+4<1+3k$이므로 반례가 없다.\n\n따라서 구하는 범위는\n$\\dfrac23<k\\le\\dfrac43$이다.\n$\\alpha=\\dfrac23$, $\\beta=\\dfrac43$이므로\n$10(\\alpha+\\beta)=10\\left(\\dfrac23+\\dfrac43\\right)$\n$=10\\times2$\n$=20$이다.\n정답은 ①이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 20,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q20",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q20-solution-20261129-93c1aa31.svg",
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
    "solutionImageAlt": "k=1를 예로 들면 q 구간의 정수 중 p에 들어가지 않는 반례는 x=4 하나이다.",
    "solutionImageCaption": "k=1를 예로 들면 q 구간의 정수 중 p에 들어가지 않는 반례는 x=4 하나이다.",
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
    "content": "정수 $k$에 대한 명제 $P$: “어떤 실수 $x$에 대하여 $x^2-2(k-1)x+4k+8\\le0$이다”를 생각하자. $P$의 부정을 쓰고, 부정이 참이 되도록 하는 모든 정수 $k$를 구하시오. [6점]",
    "choices": [],
    "answer": "부정: 모든 실수 $x$에 대하여 $x^2-2(k-1)x+4k+8>0$이다.\n$k=0,1,2,3,4,5,6$",
    "solution": "① 명제 $P$를 부정한다.\n$P$는 \"어떤 실수 $x$에 대하여 주어진 식이 $0$ 이하이다\"이다.\n\"어떤\"을 부정하면 \"모든\"이 되고\n\"$0$ 이하\"를 부정하면 \"$0$보다 크다\"가 된다.\n따라서 부정은\n\"모든 실수 $x$에 대하여\n$x^2-2(k-1)x+4k+8>0$이다\"이다.\n\n② 주어진 이차식을 완전제곱한다.\n$x^2-2(k-1)x+4k+8$\n$=(x-k+1)^2-(k-1)^2+4k+8$\n$=(x-k+1)^2-(k-7)(k+1)$이다.\n\n③ 모든 $x$에서 양수가 될 조건을 구한다.\n제곱항은 항상 $0$ 이상이고\n$x=k-1$일 때 실제로 $0$이 된다.\n따라서 식의 최솟값은 $-(k-7)(k+1)$이다.\n모든 실수 $x$에 대하여 식이 $0$보다 크려면\n$-(k-7)(k+1)>0$\n$(k-7)(k+1)<0$이어야 한다.\n두 근이 $-1,7$이므로 그 사이인\n$-1<k<7$이다.\n\n④ $k$는 정수이므로\n$k=0,1,2,3,4,5,6$이다.\n$k=-1$ 또는 $7$이면 최솟값이 $0$이므로\n엄격한 부등식 $>0$을 만족하지 못한다.\n\n따라서 부정은 위의 전칭명제이고,\n부정이 참인 모든 정수 $k$는\n$0,1,2,3,4,5,6$이다.",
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
    "essayAnswer": "0,1,2,3,4,5,6"
  },
  {
    "id": 22,
    "number": 22,
    "score": 7,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "content": "곡선 $y=\\sqrt{4x-4}+1$과 직선 $y=x+k$가 서로 다른 두 점에서 만나게 하는 모든 실수 $k$의 범위를 구하고 풀이를 서술하시오. [7점]",
    "choices": [],
    "answer": "$0\\le k<1$",
    "solution": "① 근호를 새로운 문자로 놓는다.\n$t=\\sqrt{4x-4}$라 하면 $t\\ge0$이다.\n$t^2=4x-4$이므로\n$x=\\dfrac{t^2}{4}+1$이다.\n곡선의 함수값은 $y=t+1$이다.\n\n② 직선 $y=x+k$에 대입한다.\n$t+1=\\dfrac{t^2}{4}+1+k$\n$t=\\dfrac{t^2}{4}+k$\n$4t=t^2+4k$\n$t^2-4t+4k=0$이다.\n완전제곱하면\n$(t-2)^2=4(1-k)$이고\n$t=2\\pm2\\sqrt{1-k}$이다.\n\n③ 서로 다른 두 교점의 조건을 찾는다.\n두 $t$값이 서로 다르려면\n$\\sqrt{1-k}>0$이어야 하므로 $k<1$이다.\n또 $t$는 제곱근의 값이어서 $0$ 이상이어야 한다.\n큰 해는 양수이므로 작은 해만 확인한다.\n$2-2\\sqrt{1-k}\\ge0$\n$\\sqrt{1-k}\\le1$\n$1-k\\le1$\n$k\\ge0$이다.\n\n④ 경계값을 확인한다.\n$k=0$이면 $t=0,4$로 서로 다른 두 교점이 있다.\n이때 $x=1,5$이므로 실제로 다른 점이다.\n$k=1$이면 $t=2$ 하나만 남으므로 제외한다.\n\n따라서 구하는 범위는\n$0\\le k<1$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 22,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q22",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q22-solution-20261129-26113c03.svg",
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
    "essayAnswer": "0\\le k<1",
    "solutionImageAlt": "k=0일 때 제곱근 시작점 x=1을 포함하여 직선과 두 점에서 만난다.",
    "solutionImageCaption": "k=0일 때 제곱근 시작점 x=1을 포함하여 직선과 두 점에서 만난다.",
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
    "content": "$f(x)=\\frac{ax+b}{x-2}$에서 $f(0)=-6$이다. 방정식 $|f(x)|=2$는 실근을 오직 한 개 가지며 그 실근은 음수이다. 또한 $|f(x)|=\\alpha$($\\alpha>0$)의 서로 다른 두 실근 $\\beta<\\gamma$가 모두 양수이고 $\\beta$는 정수이다. $\\alpha+\\beta+\\gamma$의 값을 구하고 모든 조건을 검증하시오. [7점]",
    "choices": [],
    "answer": "\\frac{55}{3}",
    "solution": "① 조건 $f(0)=-6$으로 $b$를 구한다.\n$f(0)=\\dfrac b{-2}$이고 $f(0)=-6$이므로\n$\\dfrac b{-2}=-6$\n$b=12$이다.\n따라서 $f(x)=\\dfrac{ax+12}{x-2}$이고\n$x=2$에서는 함수가 정의되지 않는다.\n\n② $|f(x)|=2$를 두 방정식으로 나눈다.\n$f(x)=2$이면\n$ax+12=2(x-2)$\n$(a-2)x=-16$이다.\n$f(x)=-2$이면\n$ax+12=-2(x-2)$\n$(a+2)x=-8$이다.\n\n$a=2$이면 첫 방정식은 $0=-16$으로 해가 없고,\n둘째 방정식에서 $4x=-8$이므로 $x=-2$ 하나가 나온다.\n$a=-2$이면 둘째 방정식은 $0=-8$로 해가 없고,\n첫째 방정식에서 $-4x=-16$이므로 $x=4$ 하나가 나온다.\n\n$a\\ne2,-2$일 때는\n두 방정식에서 각각\n$x=\\dfrac{-16}{a-2}$,\n$x=\\dfrac{-8}{a+2}$가 나온다.\n두 값이 같다고 놓으면\n$-16(a+2)=-8(a-2)$\n$-16a-32=-8a+16$\n$a=-6$이다.\n하지만 $a=-6$일 때 두 값 모두 $x=2$여서\n원래 함수에 넣을 수 없으므로 실제 해는 없다.\n따라서 실근이 딱 하나이려면 $a=2$ 또는 $a=-2$이고,\n그 실근이 음수라는 조건까지 쓰면 $a=2$이다.\n\n③ $a=2$를 대입하여 함수의 모양을 본다.\n$f(x)=\\dfrac{2x+12}{x-2}$\n$=2+\\dfrac{16}{x-2}$이다.\n$0<x<2$에서는 분수 부분이 음수이므로\n$f(x)<-6$이다.\n$x>2$에서는 분수 부분이 양수이므로\n$f(x)>2$이다.\n각 구간에서 함수값은 계속 감소하므로\n$|f(x)|=\\alpha$의 양의 근은 각 구간에 많아야 하나씩 있다.\n따라서 두 양의 근이 있다면\n작은 근 $\\beta$는 $(0,2)$에,\n큰 근 $\\gamma$는 $(2,\\infty)$에 있다.\n\n④ 정수인 작은 근 $\\beta$를 이용한다.\n$0<\\beta<2$이고 정수이므로 $\\beta=1$이다.\n$f(1)=2+\\dfrac{16}{1-2}$\n$=2-16$\n$=-14$이다.\n따라서 $\\alpha=|f(1)|$\n$=14$이다.\n\n⑤ 큰 근 $\\gamma$를 구한다.\n$\\gamma>2$에서는 $f(\\gamma)>2$이므로\n$f(\\gamma)=14$이다.\n$2+\\dfrac{16}{\\gamma-2}=14$\n$\\dfrac{16}{\\gamma-2}=12$\n$\\gamma-2=\\dfrac{16}{12}$\n$=\\dfrac43$\n$\\gamma=\\dfrac{10}{3}$이다.\n\n⑥ 모든 조건을 확인한다.\n$f(0)=-6$이고,\n$|f(x)|=2$의 실제 해는 $x=-2$ 하나뿐이다.\n$|f(x)|=14$의 양의 해는\n$\\beta=1,\\gamma=\\dfrac{10}{3}$으로 서로 다르며\n두 수 모두 $x=2$가 아니다.\n따라서\n$\\alpha+\\beta+\\gamma$\n$=14+1+\\dfrac{10}{3}$\n$=\\dfrac{55}{3}$이다.",
    "curriculum": "2022",
    "standardCourse": "공통수학2",
    "sourceQid": 23,
    "variationType": "EXAM_FOLLOWUP",
    "followupKind": "CONFIRMATION",
    "provenance": "SIMILAR_OF:archive/exams/original/high/h1/2final/25_매산여고_2학기_기말_고1_기출.js#q23",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_유사/q23-solution-20261129-d434b5cf.svg",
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
    "essayAnswer": "\\frac{55}{3}",
    "solutionImageAlt": "극점 x=2 양쪽의 양의 해 x=1, 10/3은 각각 y=-14, y=14를 만족한다.",
    "solutionImageCaption": "극점 x=2 양쪽의 양의 해 x=1, 10/3은 각각 y=-14, y=14를 만족한다.",
    "solutionImageSize": "full"
  }
];
