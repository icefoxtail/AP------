/*
 * CODEX HANDOFF — WIP ONLY, DO NOT MERGE OR PUBLISH AS-IS.
 * 대상: 2025 순천매산여고 고1 2학기 기말 공통수학2 원본 기출 23문항.
 * PDF 원본 SHA-256: 15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd
 * 현재: CREATE 1차 발문·보기·정답·학생용 해설 입력, 자체 검산. JS 문법 및 23문항·100점 구조 검사 PASS.
 * 미완료: 독립 R1 blind·R2 학생 관점·R3 구조/화면, 공식 메타/4칸, 문제·해설 46축 SVG 판정,
 *         공식 plan JSON·엔진 렌더·모바일/A4 검수, 최종 등록 검증 및 main 반영.
 * 원문 주의: q07의 +1, q14의 +k, q16의 +1은 근호 밖. q17의 -k는 근호 안·-2는 밖.
 * 2026-11-28 재대조: q16 원문 근호 밖 +1 복원, 답 ⑤→②, 해설 수정. 독립 R1은 아직 NOT_RUN.
 * q03 대응 f:{1→3,3→5,5→1}, g:{1→5,3→3,5→1}.
 * q15 대응 f:{1→2,2→1,3→2,4→4}; sourceDiagramModel에 데이터가 있음.
 * q23 원문: '오직 한 개의 음의 실근만 갖는다.'(양의 실근 존재를 명시적으로 배제하지 않음).
 *      실제 원문 조건만으로는 a=0, alpha=8, beta=1, gamma=3인 다른 답 12도 가능함.
 *      학생용 문항은 '실근을 오직 한 개 가지며, 그 실근은 음수'로 최소 명확화(원문 의미 교정).
 *      의도된 해 63/4는 유지. 독립 R1에서 수정된 발문 기준으로 재검할 것.
 * SVG 정책: PDF 그림 PNG 잘라넣기 금지. 신규 그림은 공식 엔진 plan JSON만 사용.
 * 다음 작업자는 AGENTS.md, archive/AGENTS.md, question-js-flow.md, exam-pipeline.md,
 * visual-svg.md 및 AUTHOR_GUIDE.md를 읽고 현재 단계부터 이어간다.
 */
window.examTitle = "25_매산여고_2학기_기말_고1_기출";
window.questionBank = [
  {
    "id": 1,
    "number": 1,
    "score": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "다음 명제가 참이 되도록 하는 정수 $k$의 최댓값을 구하면? [3.7점]<br>$x\\le 3k$이면 $2x+7>5x-20$이다.",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "먼저 명제의 결론을 정리한다.\n$2x+7>5x-20$\n$27>3x$\n$x<9$이다.\n\n따라서 주어진 명제는\n“$x\\le3k$이면 $x<9$이다.”와 같다.\n전제의 범위에 있는 모든 $x$가 결론을 만족하려면\n전제에 포함된 가장 큰 값 $x=3k$도 $9$보다 작아야 한다.\n즉, $3k<9$이므로\n$k<3$이다.\n\n$k$가 정수이므로 가능한 최댓값은 $2$이다.\n반대로 $k=3$이면 $x=9$가 반례가 되므로 $3$은 포함되지 않는다.\n따라서 정답은 ③이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "1",
    "sourcePageNo": 1,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": []
  },
  {
    "id": 2,
    "number": 2,
    "score": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "전체집합 $U=\\{1,2,3,4,5,6,7\\}$의 두 부분집합 $A$, $B$에 대하여 $(A^{C}\\cup B)\\cap A=\\{3,7\\}$, $(B^{C}\\cup A)^{C}=\\{4,5\\}$일 때, 집합 $B$의 원소의 개수를 구하면? [3.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "집합 $B$를 구하려면 $B$에 속하면서 $A$에도 속하는 부분과,\n$A$에는 속하지 않는 부분을 각각 알아내면 된다.\n\n① 첫 번째 조건을 분배법칙으로 정리한다.\n$(A^C\\cup B)\\cap A$\n$=(A^C\\cap A)\\cup(B\\cap A)$\n$=\\varnothing\\cup(A\\cap B)$\n$=A\\cap B$이다.\n따라서 $A\\cap B=\\{3,7\\}$이다.\n\n② 두 번째 조건에는 드모르간 법칙을 적용한다.\n$(B^C\\cup A)^C$\n$=(B^C)^C\\cap A^C$\n$=B\\cap A^C$이다.\n따라서 $B\\cap A^C=\\{4,5\\}$이다.\n\n집합 $B$는 이 두 부분의 합집합이므로\n$B=(B\\cap A)\\cup(B\\cap A^C)$\n$=\\{3,7\\}\\cup\\{4,5\\}$\n$=\\{3,4,5,7\\}$이다.\n\n원소가 $4$개이므로 정답은 ④이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "2",
    "sourcePageNo": 1,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": []
  },
  {
    "id": 3,
    "number": 3,
    "score": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "다음 그림과 같은 두 함수 $f$, $g$에 대하여 $(f\\circ g^{-1}\\circ f^{-1})(1)+(g\\circ f)^{-1}(3)$의 값을 구하면? [3.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "그림의 화살표를 따라 함수의 대응을 먼저 읽는다.\n$f(1)=3,\\;f(3)=5,\\;f(5)=1$\n$g(1)=5,\\;g(3)=3,\\;g(5)=1$이다.\n\n① $(f\\circ g^{-1}\\circ f^{-1})(1)$을 계산한다.\n합성함수는 가장 오른쪽 함수부터 적용하고,\n역함수는 대응 화살표를 거꾸로 따라간다.\n$f(5)=1$이므로 $f^{-1}(1)=5$이다.\n$g(1)=5$이므로 $g^{-1}(5)=1$이다.\n마지막으로 $f(1)=3$이므로\n$(f\\circ g^{-1}\\circ f^{-1})(1)$\n$=f\\bigl(g^{-1}(f^{-1}(1))\\bigr)$\n$=f(g^{-1}(5))=f(1)=3$이다.\n\n② $(g\\circ f)^{-1}(3)$을 계산한다.\n$(g\\circ f)(1)=g(f(1))=g(3)=3$이다.\n따라서 합성함수의 값이 $3$이 되는 입력은 $1$이고,\n$(g\\circ f)^{-1}(3)=1$이다.\n\n구하는 합은 $3+1=4$이다.\n따라서 정답은 ①이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "3",
    "sourcePageNo": 1,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "assets/images/25_매산여고_2학기_기말_고1_기출/q3-problem-20261129-324e42dc.svg",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q3-solution-20261129-196da182.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "REQUIRED",
        "reason": "PDF 원문에 대응도가 있어 공식 SVG 플랜 필요"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "sourceDiagramModel": {
      "sets": [
        [
          1,
          3,
          5
        ],
        [
          1,
          3,
          5
        ],
        [
          1,
          3,
          5
        ]
      ],
      "f": [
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
      ],
      "g": [
        [
          1,
          5
        ],
        [
          3,
          3
        ],
        [
          5,
          1
        ]
      ],
      "readFrom": "원본 1쪽 대응도 300dpi 확대 확인"
    },
    "tags": [],
    "imageAlt": "세 집합 X 사이의 함수 f와 g의 대응도",
    "imageCaption": "세 집합 X 사이의 함수 f와 g의 대응도",
    "imageSize": "full",
    "solutionImageAlt": "함수 f와 g의 화살표를 정방향·역방향으로 따라 합성함수와 역함수의 값을 결정한다.",
    "solutionImageCaption": "함수 f와 g의 화살표를 정방향·역방향으로 따라 합성함수와 역함수의 값을 결정한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 4,
    "number": 4,
    "score": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$\\dfrac1x-\\dfrac3{x(x+2)}=\\dfrac{bx+c}{x^2+ax}$일 때, 상수 $a,b,c$에 대하여 $a+b+c$의 값을 구하면? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "왼쪽의 두 분수를 통분하여 오른쪽과 같은 꼴로 만든다.\n공통분모는 $x(x+2)$이므로\n$\\dfrac1x-\\dfrac3{x(x+2)}$\n$=\\dfrac{x+2}{x(x+2)}-\\dfrac3{x(x+2)}$\n$=\\dfrac{x+2-3}{x(x+2)}$\n$=\\dfrac{x-1}{x^2+2x}$이다.\n\n이 식을\n$\\dfrac{bx+c}{x^2+ax}$와 비교한다.\n분모의 $x$의 계수에서 $a=2$이고,\n분자의 계수에서 $b=1,\\;c=-1$이다.\n\n따라서 $a+b+c=2+1-1=2$이다.\n정답은 ②이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "4",
    "sourcePageNo": 1,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": []
  },
  {
    "id": 5,
    "number": 5,
    "score": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "무리함수 $y=\\sqrt{4x+8}-3$의 그래프의 정의역은 $\\{x\\mid x\\ge a\\}$이고 치역은 $\\{y\\mid y\\ge b\\}$일 때, 상수 $a,b$에 대하여 $a+b$의 값을 구하면? [3.6점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "①",
    "solution": "① 정의역을 구한다.\n무리함수의 제곱근 안은 $0$ 이상이어야 하므로\n$4x+8\\ge0$이다.\n$4x\\ge-8$에서 $x\\ge-2$이다.\n따라서 $a=-2$이다.\n\n② 치역을 구한다.\n$\\sqrt{4x+8}\\ge0$이므로\n$y=\\sqrt{4x+8}-3\\ge-3$이다.\n특히 $x=-2$이면 $y=-3$이 실제로 나오므로\n치역은 $y\\ge-3$이고 $b=-3$이다.\n\n따라서 $a+b=-2+(-3)=-5$이다.\n정답은 ①이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "5",
    "sourcePageNo": 1,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": []
  },
  {
    "id": 6,
    "number": 6,
    "score": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "유리함수 $y=\\dfrac{3x+8}{x+2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동 하면 유리함수 $y=\\dfrac{-x+7}{x-5}$의 그래프와 일치할 때, 실수 $p,q$에 대하여 $p+q$의 값을 구하면? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "유리함수를 “상수 + 분수” 꼴로 바꾸면 점근선과 이동량이 바로 보인다.\n\n① 이동 전 함수를 정리한다.\n$y=\\dfrac{3x+8}{x+2}$\n$=\\dfrac{3(x+2)+2}{x+2}$\n$=3+\\dfrac2{x+2}$이다.\n점근선은 $x=-2,\\;y=3$이다.\n\n② 이동 후 함수를 정리한다.\n$y=\\dfrac{-x+7}{x-5}$\n$=\\dfrac{-(x-5)+2}{x-5}$\n$=-1+\\dfrac2{x-5}$이다.\n점근선은 $x=5,\\;y=-1$이다.\n\n③ 두 점근선의 위치를 비교한다.\n세로 점근선은 $-2$에서 $5$로 이동했으므로\n$x$축 방향의 이동량은 $p=5-(-2)=7$이다.\n가로 점근선은 $3$에서 $-1$로 이동했으므로\n$y$축 방향의 이동량은 $q=-1-3=-4$이다.\n\n따라서 $p+q=7-4=3$이다.\n정답은 ③이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "6",
    "sourcePageNo": 1,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q6-solution-20261129-294a6faf.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": [],
    "solutionImageAlt": "원래 점근선 (-2,3)에서 이동 후 (5,-1)로 옮겨져 이동량 (7,-4)이 된다.",
    "solutionImageCaption": "원래 점근선 (-2,3)에서 이동 후 (5,-1)로 옮겨져 이동량 (7,-4)이 된다.",
    "solutionImageSize": "full"
  },
  {
    "id": 7,
    "number": 7,
    "score": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "정의역이 $\\{x\\mid -3\\le x\\le0\\}$인 무리함수 $y=\\sqrt{-4x+a}+1$의 최솟값이 $3$일 때, 최댓값을 구하면? (단, $a$는 실수) [3.8점]",
    "choices": [
      "$8$",
      "$7$",
      "$6$",
      "$5$",
      "$4$"
    ],
    "answer": "④",
    "solution": "주어진 함수는\n$y=\\sqrt{-4x+a}+1,\\quad -3\\le x\\le0$이다.\n\n① 최솟값이 생기는 위치를 찾는다.\n$x$가 증가하면 근호 안의 $-4x+a$는 감소한다.\n제곱근함수는 근호 안의 값이 커질수록 커지므로\n주어진 함수는 $[-3,0]$에서 감소한다.\n따라서 최솟값은 오른쪽 끝점 $x=0$에서 나온다.\n\n② 최솟값 $3$을 대입하여 $a$를 구한다.\n$\\sqrt a+1=3$\n$\\sqrt a=2$\n$a=4$이다.\n\n③ 최댓값은 왼쪽 끝점 $x=-3$에서 나온다.\n$y_{\\max}=\\sqrt{-4(-3)+4}+1$\n$=\\sqrt{16}+1$\n$=5$이다.\n\n따라서 정답은 ④이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "7",
    "sourcePageNo": 2,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": []
  },
  {
    "id": 8,
    "number": 8,
    "score": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$x>-1$일 때, $x+\\dfrac9{x+1}$은 $x=a$일 때, 최솟값 $b$를 갖는다. $a+b$의 값을 구하면? [3.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "분모가 $x+1$이므로\n$t=x+1$로 치환한다.\n주어진 조건 $x>-1$에서 $t>0$이고,\n$x=t-1$이다.\n\n주어진 식은\n$x+\\dfrac9{x+1}$\n$=t-1+\\dfrac9t$\n$=\\left(t+\\dfrac9t\\right)-1$이다.\n\n양수 $t$에 대하여 산술평균과 기하평균의 관계를 적용하면\n$t+\\dfrac9t\\ge2\\sqrt{t\\cdot\\dfrac9t}=6$이다.\n등호가 성립할 조건은\n$t=\\dfrac9t$\n$t^2=9$이다.\n$t>0$이므로 $t=3$이다.\n\n따라서 최솟값은 $b=6-1=5$이고,\n그때 $x=t-1=2$이므로 $a=2$이다.\n구하는 값은 $a+b=2+5=7$이다.\n따라서 정답은 ⑤이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "8",
    "sourcePageNo": 2,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": []
  },
  {
    "id": 9,
    "number": 9,
    "score": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "공집합이 아닌 집합 $X$를 정의역으로 하는 두 함수 $f(x)=x^3-5x+4$, $g(x)=2x-2$에 대하여 $f=g$를 만족시키는 집합 $X$의 개수를 구하면? [3.9점]",
    "choices": [
      "$1$",
      "$3$",
      "$4$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "두 함수가 같다는 것은 정의역 $X$의 모든 $x$에서 $f(x)=g(x)$라는 뜻이다.\n\n① 먼저 두 함수값이 같은 수를 찾는다.\n$x^3-5x+4=2x-2$\n$x^3-7x+6=0$이다.\n$x=1$을 대입하면 $1-7+6=0$이므로 $x-1$이 인수이다.\n따라서\n$x^3-7x+6=(x-1)(x^2+x-6)$\n$=(x-1)(x+3)(x-2)$이다.\n그러므로 두 함수값이 같은 수는 $-3,1,2$이다.\n\n② 정의역 $X$를 고른다.\n$X$에는 $f(x)=g(x)$가 되는 수만 넣을 수 있다.\n즉, $X$는 $\\{-3,1,2\\}$의 부분집합이다.\n세 수를 각각 넣거나 넣지 않는 방법은 $2\\times2\\times2=8$가지이다.\n하지만 $X$는 공집합이 아니므로 아무것도 고르지 않는 $1$가지를 뺀다.\n\n따라서 집합 $X$의 개수는 $8-1=7$개이다.\n정답은 ④이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "9",
    "sourcePageNo": 2,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": []
  },
  {
    "id": 10,
    "number": 10,
    "score": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "전체집합 $U=\\{x\\mid x\\text{는 실수}\\}$에 대하여 두 조건 $p,q$가 $p:-9<x\\le18$, $q:x^2-4ax+3a^2>0$이다. $\\sim q$가 $p$이기 위한 충분조건이 되도록 하는 정수 $a$의 개수를 구하면? [4.1점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$15$"
    ],
    "answer": "②",
    "solution": "“$\\sim q$가 $p$이기 위한 충분조건”이라는 말은\n$\\sim q$의 진리집합이 $p$의 진리집합에 포함된다는 뜻이다.\n\n① $\\sim q$의 진리집합을 구한다.\n$q:(x-a)(x-3a)>0$이므로\n$\\sim q:(x-a)(x-3a)\\le0$이다.\n따라서 $\\sim q$의 진리집합은\n두 수 $a,\\;3a$를 양 끝점으로 하는 닫힌구간이다.\n한편 $p$의 진리집합은 $(-9,18]$이다.\n\n② $a<0$인 경우를 살핀다.\n이때 $3a<a$이므로 $\\sim q$의 구간은 $[3a,a]$이다.\n왼쪽 끝은 열린 경계 $-9$보다 반드시 커야 하므로\n$3a>-9$\n$a>-3$이다.\n가능한 음의 정수는 $-2,\\;-1$의 $2$개이다.\n\n③ $a\\ge0$인 경우를 살핀다.\n이때 $a\\le3a$이므로 구간은 $[a,3a]$이다.\n오른쪽 끝은 $18$까지 포함할 수 있으므로\n$3a\\le18$\n$a\\le6$이다.\n가능한 정수는 $0,1,2,3,4,5,6$의 $7$개이다.\n\n따라서 구하는 개수는 $2+7=9$개이다.\n$a=-3$은 $x=-9$를 포함해 제외되고, $a=6$은 $x=18$까지 허용된다.\n해설 수직선 그림의 $[6,18]$은 $a=6$을 넣은 예시이다. 다른 $a$에서 항상 같은 구간이라는 뜻은 아니다.\n정답은 ②이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "10",
    "sourcePageNo": 2,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q10-solution-20261129-66768eb4.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": [],
    "solutionImageAlt": "a=6를 예로 들면 ¬q의 닫힌구간이 p에 포함되어야 하며 p의 열린·닫힌 끝점을 구분한다.",
    "solutionImageCaption": "a=6를 예로 들면 ¬q의 닫힌구간이 p에 포함되어야 하며 p의 열린·닫힌 끝점을 구분한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 11,
    "number": 11,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "유리함수 $y=\\dfrac{2x-3}{x-1}$의 그래프에 대한 &lt;보기&gt;의 설명 중 옳은 것만을 있는 대로 고른 것은? [4.0점]<br><br>&lt;보 기&gt;<br>ㄱ. 점근선의 방정식은 $x=1$, $y=2$이다.<br>ㄴ. 제3사분면을 지나지 않는다.<br>ㄷ. 직선 $y=x+1$에 대하여 대칭이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "① 먼저 분수를 정리한다.\n$y=\\dfrac{2x-3}{x-1}$\n$=\\dfrac{2(x-1)-1}{x-1}$\n$=2-\\dfrac1{x-1}$이다.\n\n② 보기 ㄱ을 확인한다.\n분모가 $0$이 되는 직선 $x=1$은 세로 점근선이다.\n$-\\dfrac1{x-1}$을 제외한 상수 $2$에서 가로 점근선은 $y=2$이다.\n따라서 ㄱ은 참이다.\n\n③ 보기 ㄴ을 확인한다.\n제3사분면의 점은 $x<0$이고 $y<0$이어야 한다.\n그런데 $x<0$이면 $x-1<0$이므로\n$-\\dfrac1{x-1}>0$이다.\n따라서 $y=2-\\dfrac1{x-1}>2>0$이다.\n제3사분면의 점은 없으므로 ㄴ도 참이다.\n\n④ 보기 ㄷ의 대칭축을 확인한다.\n$(x-1)(y-2)=-1$로 바꿔 쓴다.\n$X=x-1,\\;Y=y-2$로 놓으면 $XY=-1$이다.\n예를 들어 $(X,Y)=(1,-1)$과 $(-1,1)$은 둘 다 이 식을 만족한다.\n이처럼 $X$와 $Y$를 서로 바꿔도 식이 같으므로\n그래프는 $Y=X$에 대하여 대칭이다.\n$Y=X$에 원래 값을 넣으면\n$y-2=x-1$, 즉 $y=x+1$이다.\n따라서 ㄷ도 참이다.\n\nㄱ, ㄴ, ㄷ이 모두 옳으므로 정답은 ⑤이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "11",
    "sourcePageNo": 3,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q11-solution-20261129-39ea68d5.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": [],
    "solutionImageAlt": "점근선 x=1, y=2와 대칭축 y=x+1을 확인한다.",
    "solutionImageCaption": "점근선 x=1, y=2와 대칭축 y=x+1을 확인한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 12,
    "number": 12,
    "score": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "실수 전체의 집합에서 정의된 함수 $f(x)=a|-3x+1|+x+5$가 일대일대응이 되도록 하는 모든 실수 $a$의 값의 범위를 구하면? [4.1점]",
    "choices": [
      "$a<-1$ 또는 $a>1$",
      "$-1<a<1$",
      "$-\\dfrac23<a<\\dfrac23$",
      "$a<-\\dfrac13$ 또는 $a>\\dfrac13$",
      "$-\\dfrac13<a<\\dfrac13$"
    ],
    "answer": "⑤",
    "solution": "절댓값 안의 식이 $0$이 되는 점은\n$-3x+1=0$, 즉 $x=\\dfrac13$이다.\n이 점을 기준으로 함수를 나누어 쓴다.\n\n① $x<\\dfrac13$일 때\n$|-3x+1|=-3x+1$이므로\n$f(x)=a(-3x+1)+x+5$\n$=(1-3a)x+a+5$이다.\n이 구간의 기울기는 $1-3a$이다.\n\n② $x\\ge\\dfrac13$일 때\n$|-3x+1|=3x-1$이므로\n$f(x)=a(3x-1)+x+5$\n$=(1+3a)x+5-a$이다.\n이 구간의 기울기는 $1+3a$이다.\n\n두 식은 $x=\\dfrac13$에서 같은 값을 가지므로 그래프는 이어져 있다.\n실수 전체에서 일대일대응이 되려면\n서로 다른 입력의 함수값이 겹치지 않아야 하고 치역도 실수 전체여야 한다.\n따라서 양쪽에서 한 방향으로 엄격히 증가하거나 엄격히 감소해야 한다.\n두 기울기의 합이 $2$이므로 둘 다 음수일 수는 없다.\n그러므로 두 기울기가 모두 양수여야 한다.\n\n$1-3a>0$에서 $a<\\dfrac13$이고,\n$1+3a>0$에서 $a>-\\dfrac13$이다.\n이를 합하면\n$-\\dfrac13<a<\\dfrac13$이다.\n끝점에서는 한쪽 기울기가 $0$이 되어 일대일이 아니다.\n따라서 정답은 ⑤이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "12",
    "sourcePageNo": 3,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": []
  },
  {
    "id": 13,
    "number": 13,
    "score": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "무리함수 $y=-\\sqrt{-4x+3}$의 그래프를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-2$만큼 평행이동 한 후, $y$축에 대하여 대칭이동 하면 무리함수 $y=-\\sqrt{ax+b}+c$의 그래프와 일치한다고 할 때, 실수 $a,b,c$에 대하여 $a+b+c$의 값을 구하면? [3.9점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "그래프의 이동은 문제에 적힌 순서대로 적용해야 한다.\n처음 함수는 $y=-\\sqrt{-4x+3}$이다.\n\n① $x$축 방향으로 $1$만큼 평행이동한다.\n오른쪽으로 $1$만큼 이동하므로 $x$ 대신 $x-1$을 넣는다.\n$y=-\\sqrt{-4(x-1)+3}$\n$=-\\sqrt{-4x+7}$이다.\n\n② $y$축 방향으로 $-2$만큼 평행이동한다.\n함수값에서 $2$를 빼므로\n$y=-\\sqrt{-4x+7}-2$이다.\n\n③ 마지막으로 $y$축에 대하여 대칭이동한다.\n이때 $x$ 대신 $-x$를 넣는다.\n$y=-\\sqrt{-4(-x)+7}-2$\n$=-\\sqrt{4x+7}-2$이다.\n\n주어진 꼴 $y=-\\sqrt{ax+b}+c$와 비교하면\n$a=4,\\;b=7,\\;c=-2$이다.\n따라서 $a+b+c=4+7-2=9$이다.\n해설 그림의 두 곡선은 이동 전과 세 번 이동한 뒤의 그래프를 각각 나타낸다.\n정답은 ③이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "13",
    "sourcePageNo": 3,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q13-solution-20261129-0867c836.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": [],
    "solutionImageAlt": "원함수와 이동·대칭 후 최종 무리함수의 방향 및 시작점이 서로 달라짐을 비교한다.",
    "solutionImageCaption": "원함수와 이동·대칭 후 최종 무리함수의 방향 및 시작점이 서로 달라짐을 비교한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 14,
    "number": 14,
    "score": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$-5\\le x\\le-3$에서 정의된 두 함수 $y=\\dfrac{-2x-4}{x+1}$와 $y=\\sqrt{-3x}+k$의 그래프가 한 점에서 만나도록 하는 실수 $k$의 최댓값을 구하면? [4.2점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$"
    ],
    "answer": "④",
    "solution": "두 그래프가 만나는 곳에서는 두 함수값이 같다.\n$\\dfrac{-2x-4}{x+1}=\\sqrt{-3x}+k$이다.\n$k$를 한쪽에 남기면\n$k=h(x)=\\dfrac{-2x-4}{x+1}-\\sqrt{-3x}$이다.\n즉, 교점 한 개는 $h(x)=k$인 $x$ 한 개와 같다.\n\n① $h(x)$가 커지는지 확인한다.\n먼저 분수는\n$\\dfrac{-2x-4}{x+1}=-2-\\dfrac2{x+1}$이다.\n$-5\\le x\\le-3$에서 $x+1$은 $-4$에서 $-2$까지 커진다.\n따라서 $-\\dfrac2{x+1}$은 $\\dfrac12$에서 $1$까지 커진다.\n또 $-3x$는 $15$에서 $9$까지 작아지므로\n$\\sqrt{-3x}$는 작아지고 $-\\sqrt{-3x}$는 커진다.\n두 부분이 모두 커지므로 $h(x)$는 계속 증가한다.\n\n② 교점이 한 개일 조건을 생각한다.\n$h(x)$가 계속 증가하므로 한 높이 $k$와 만나는 $x$는 많아야 한 개이다.\n끝점 $-5,-3$을 포함하고 그래프가 끊기지 않으므로\n$h(-5)\\le k\\le h(-3)$이면 정확히 한 개가 된다.\n따라서 가능한 $k$의 최댓값은 $h(-3)$이다.\n\n③ 오른쪽 끝점을 대입한다.\n$h(-3)=\\dfrac{-2(-3)-4}{-3+1}-\\sqrt{-3(-3)}$\n$=\\dfrac2{-2}-\\sqrt9$\n$=-1-3=-4$이다.\n$x=-3$은 주어진 구간에 포함되어 실제로 교점이 생긴다.\n\n따라서 $k$의 최댓값은 $-4$이고 해설 그림에는 분수함수와 무리함수의 교점을 나타냈다.\n정답은 ④이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "14",
    "sourcePageNo": 3,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q14-solution-20261129-5ba8a307.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": [],
    "solutionImageAlt": "닫힌 구간 오른쪽 끝 x=-3에서 두 그래프가 만날 때 k의 최댓값을 얻는다.",
    "solutionImageCaption": "닫힌 구간 오른쪽 끝 x=-3에서 두 그래프가 만날 때 k의 최댓값을 얻는다.",
    "solutionImageSize": "full"
  },
  {
    "id": 15,
    "number": 15,
    "score": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "집합 $X=\\{1,2,3,4\\}$에 대하여 $X$에서 $X$로의 함수 $f$가 다음 그림과 같다. 함수 $g:X\\to X$에 대하여 함수 $g\\circ f:X\\to X$의 치역의 원소의 개수가 $2$가 되도록 하는 함수 $g$의 개수를 구하면? [4.3점]",
    "choices": [
      "$144$",
      "$108$",
      "$96$",
      "$48$",
      "$36$"
    ],
    "answer": "①",
    "solution": "① 먼저 그림의 화살표를 읽는다.\n$f(1)=2,\\;f(2)=1,\\;f(3)=2,\\;f(4)=4$이다.\n따라서 $f$가 실제로 내보내는 수는 $\\{1,2,4\\}$이다.\n합성함수 $g(f(x))$에서는 $g(1),g(2),g(4)$만 사용한다.\n\n② 이 세 값이 서로 다른 수 두 종류가 되도록 정한다.\n$g$의 출력은 $X=\\{1,2,3,4\\}$ 중 하나이다.\n먼저 사용할 두 수를 고르는 방법은\n$(1,2),(1,3),(1,4),(2,3),(2,4),(3,4)$의 $6$가지이다.\n두 수를 $A,B$라고 부르자.\n$g(1),g(2),g(4)$의 각 자리에는 $A$ 또는 $B$가 들어가므로\n$2\\times2\\times2=8$가지이다.\n하지만 $(A,A,A)$와 $(B,B,B)$는 한 종류만 쓰므로 제외한다.\n예를 들어 $(A,A,B)$는 두 종류가 모두 있어 가능하다.\n따라서 두 종류를 모두 쓰는 방법은 $8-2=6$가지이다.\n\n③ $g(3)$을 정한다.\n$3$은 $f$의 치역에 없으므로 $g(f(x))$에는 $g(3)$이 나오지 않는다.\n따라서 $g(3)$은 $1,2,3,4$ 중 아무 값이나 가능하여 $4$가지이다.\n\n전체 함수 $g$의 개수는 $6\\times6\\times4=144$개이다.\n정답은 ①이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "15",
    "sourcePageNo": 4,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "assets/images/25_매산여고_2학기_기말_고1_기출/q15-problem-20261129-48ba26bd.svg",
    "solutionImage": "",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "REQUIRED",
        "reason": "PDF 원문에 대응도가 있어 공식 SVG 플랜 필요"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "sourceDiagramModel": {
      "sets": [
        [
          1,
          2,
          3,
          4
        ],
        [
          1,
          2,
          3,
          4
        ]
      ],
      "f": [
        [
          1,
          2
        ],
        [
          2,
          1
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
      "readFrom": "원본 4쪽 대응도 300dpi 확대 확인"
    },
    "tags": [],
    "imageAlt": "집합 X에서 X로 가는 함수 f의 대응도",
    "imageCaption": "집합 X에서 X로 가는 함수 f의 대응도",
    "imageSize": "full"
  },
  {
    "id": 16,
    "number": 16,
    "score": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "상수 $a$에 대하여 실수 전체 집합에서 정의된 함수 $f(x)=\\begin{cases}\\sqrt{ax-2a}+1&(x\\le-1)\\\\\\dfrac{2x}{x+2}&(x>-1)\\end{cases}$이 다음 조건을 만족시킬 때, $a\\times k$의 값을 구하면? [4.3점]<br>(가) 임의의 두 실수 $x_1,x_2$에 대하여 $f(x_1)=f(x_2)$이면 $x_1=x_2$이다.<br>(나) 함수 $f(x)$의 치역은 $\\{y\\mid y>k\\}$이다.",
    "choices": [
      "$-\\dfrac23$",
      "$\\dfrac23$",
      "$1$",
      "$\\dfrac43$",
      "$2$"
    ],
    "answer": "②",
    "solution": "(가)는 서로 다른 입력에서 함수값이 같지 않은 일대일함수라는 뜻이다.\n(나)는 모든 함수값을 합치면 빈틈 없는 열린구간 $(k,\\infty)$가 된다는 뜻이다.\n\n① $x>-1$인 오른쪽 식의 치역을 구한다.\n$\\dfrac{2x}{x+2}=2-\\dfrac4{x+2}$이다.\n$x>-1$이면 $x+2>1$이므로\n$0<\\dfrac4{x+2}<4$이다.\n따라서 $-2<f(x)<2$이고, 치역은 $(-2,2)$이다.\n이 식은 $x$가 커질수록 함수값이 커져 일대일이다.\n\n② $x\\le-1$인 왼쪽 식의 치역을 구한다.\n$f(x)=\\sqrt{a(x-2)}+1$이다.\n여기서는 항상 $x-2<0$이므로 근호 안이 $0$ 이상이려면 $a\\le0$이다.\n$a=0$이면 모든 $x\\le-1$에서 $f(x)=1$이므로 일대일이 아니다.\n따라서 $a<0$이다.\n이때 $x$가 작아질수록 $a(x-2)$가 커져 함수값도 커진다.\n가장 작은 값은 포함된 끝점 $x=-1$에서 나오므로\n$f(-1)=\\sqrt{-3a}+1$이다.\n왼쪽 식의 치역은 $[\\sqrt{-3a}+1,\\infty)$이다.\n\n③ 두 치역을 맞닿게 한다.\n오른쪽 식의 치역은 $(-2,2)$이다.\n왼쪽 치역이 $2$보다 아래에서 시작하면 두 치역이 겹쳐 일대일이 아니다.\n반대로 $2$보다 위에서 시작하면 함수값 사이에 빈틈이 생겨 (나)를 만족하지 못한다.\n따라서 왼쪽 치역은 정확히 $2$부터 시작해야 한다.\n$\\sqrt{-3a}+1=2$\n$\\sqrt{-3a}=1$\n$-3a=1$\n$a=-\\dfrac13$이다.\n\n전체 치역은 $(-2,2)\\cup[2,\\infty)=(-2,\\infty)$이므로 $k=-2$이다.\n따라서 $ak=\\left(-\\dfrac13\\right)(-2)=\\dfrac23$이다.\n해설 그림은 왼쪽 근호 조각과 오른쪽 분수 조각을 나타낸다.\n정답은 ②이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "16",
    "sourcePageNo": 4,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q16-solution-20261129-0aa75325.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": [],
    "solutionImageAlt": "왼쪽 무리함수 치역은 [2,∞), 오른쪽 유리함수 치역은 (-2,2)이다.",
    "solutionImageCaption": "왼쪽 무리함수 치역은 [2,∞), 오른쪽 유리함수 치역은 (-2,2)이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 17,
    "number": 17,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "무리함수 $f(x)=\\sqrt{2x-4-k}-2$의 그래프와 그 역함수의 그래프가 한 점에서 만날 때, 정수 $k$의 값의 합을 구하면? (단, $k\\ge-10$) [4.4점]",
    "choices": [
      "$-40$",
      "$-34$",
      "$-26$",
      "$-19$",
      "$-7$"
    ],
    "answer": "③",
    "solution": "① 먼저 교점을 찾는 방법을 생각한다.\n$f(x)=\\sqrt{2x-4-k}-2$는 정의역에서 $x$가 커질수록 함수값도 커지는 증가함수이다.\n이 그래프와 역함수 그래프는 직선 $y=x$에 대하여 대칭이다.\n두 그래프가 $(u,v)$에서 만난다고 하자.\n그러면 $f(u)=v$이고 $f(v)=u$이다.\n만약 $u<v$라면 증가함수이므로 $f(u)<f(v)$, 즉 $v<u$가 되어 모순이다.\n$u>v$여도 같은 모순이 생긴다.\n따라서 $u=v$여야 한다.\n즉, 교점의 개수는 $f(x)=x$의 해의 개수이다.\n\n② $f(x)=x$를 푼다.\n$\\sqrt{2x-4-k}-2=x$\n$\\sqrt{2x-4-k}=x+2$이다.\n제곱근은 $0$ 이상이므로 $x\\ge-2$가 꼭 필요하다.\n이 조건을 기억하고 양변을 제곱하면\n$2x-4-k=(x+2)^2$\n$2x-4-k=x^2+4x+4$\n$x^2+2x+8+k=0$\n$(x+1)^2=-7-k$이다.\n\n③ 가능한 정수 $k$를 찾는다.\n왼쪽 제곱은 $0$ 이상이므로 $-7-k\\ge0$, 즉 $k\\le-7$이다.\n문제의 조건 $k\\ge-10$까지 합하면\n$k=-10,-9,-8,-7$ 네 가지이다.\n\n④ 교점이 딱 하나인 경우만 고른다.\n$k=-10$이면 $x=-1\\pm\\sqrt3$이다.\n작은 해는 $-2$보다 작아 제외되므로 교점은 하나이다.\n$k=-9$이면 $x=-1\\pm\\sqrt2$이고, 역시 작은 해를 제외하면 하나이다.\n$k=-8$이면 $x=-2,0$이 둘 다 조건을 만족하므로 교점은 두 개이다.\n$k=-7$이면 $x=-1$ 하나만 나온다.\n\n따라서 교점이 한 개인 경우는 $k=-10,-9,-7$이다.\n그 합은 $-10-9-7=-26$이므로 정답은 ③이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "17",
    "sourcePageNo": 4,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q17-solution-20261129-d18ea213.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": [],
    "solutionImageAlt": "k=-7인 경우 f와 역함수가 y=x의 고정점 (-1,-1)에서 만나는 모습을 확인한다.",
    "solutionImageCaption": "k=-7인 경우 f와 역함수가 y=x의 고정점 (-1,-1)에서 만나는 모습을 확인한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 18,
    "number": 18,
    "score": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "두 곡선 $y=\\sqrt{x-1}-1$, $y=\\sqrt{x+1}+1$과 두 직선 $y=-x$, $y=-x+k$로 둘러싸인 도형의 넓이가 $10$일 때, 양수 $k$의 값을 구하면? [4.4점]",
    "choices": [
      "$5$",
      "$5\\sqrt2$",
      "$10$",
      "$10\\sqrt2$",
      "$20$"
    ],
    "answer": "①",
    "solution": "곡선 사이의 굽은 영역을 그대로 계산하기 어려우므로, 평행이동으로 넓이를 옮겨 생각한다.\n\n① 두 곡선이 얼마나 이동했는지 찾는다.\n첫 곡선 $C_1$은 $y=\\sqrt{x-1}-1$이다.\n왼쪽으로 $2$, 위로 $2$만큼 옮기면\n$y=\\sqrt{(x+2)-1}-1+2$\n$=\\sqrt{x+1}+1$이 되어 둘째 곡선 $C_2$와 겹친다.\n즉, $C_1$ 위의 점 $(x,y)$는 $C_2$ 위의 점 $(x-2,y+2)$로 옮겨진다.\n두 점을 잇는 선분의 길이는\n$\\sqrt{(-2)^2+2^2}=2\\sqrt2$이다.\n\n② 두 직선과 이동 방향을 비교한다.\n$y=-x$는 $x+y=0$이고, $y=-x+k$는 $x+y=k$이다.\n점을 $(-2,2)$만큼 옮겨도 $x+y$는 변하지 않는다.\n따라서 두 곡선의 대응점을 잇는 선분은 두 직선과 나란하다.\n아래쪽 직선에서 첫 곡선의 시작점은 $A(1,-1)$이고,\n대응하는 둘째 곡선의 시작점은 $B(-1,1)$이다.\n선분 $AB$의 길이도 $2\\sqrt2$이다.\n\n③ 굽은 영역의 넓이를 생각한다.\n두 직선 사이에서, 두 곡선의 대응점을 잇는 선분을 여러 개 그려 보자.\n어느 높이에서 그어도 모두 두 직선과 평행하고 길이가 $2\\sqrt2$로 같다.\n이 가느다란 띠들을 같은 방향으로 옮겨 가지런히 모아도 넓이는 바뀌지 않는다.\n따라서 전체 넓이는 밑변 $2\\sqrt2$인 평행사변형의 넓이와 같다.\n평행한 두 직선 $x+y=0$, $x+y=k$ 사이의 거리는\n$\\dfrac{k}{\\sqrt{1^2+1^2}}=\\dfrac{k}{\\sqrt2}$이다.\n그러므로 넓이는\n$2\\sqrt2\\times\\dfrac{k}{\\sqrt2}=2k$이다.\n\n④ 넓이 조건을 대입한다.\n$2k=10$이므로 $k=5$이다.\n정답은 ①이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "18",
    "sourcePageNo": 4,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q18-solution-20261129-4dcd344d.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": [],
    "solutionImageAlt": "첫째 곡선을 (-2,2)만큼 평행이동하면 둘째 곡선이고 두 직선 절편 차 5에 대한 넓이는 2·5=10이다.",
    "solutionImageCaption": "첫째 곡선을 (-2,2)만큼 평행이동하면 둘째 곡선이고 두 직선 절편 차 5에 대한 넓이는 2·5=10이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 19,
    "number": 19,
    "score": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "$0\\le x\\le4$에서 정의된 함수 $f(x)=\\begin{cases}2x^2-4x+4&(0\\le x\\le2)\\\\-2x+8&(2<x\\le4)\\end{cases}$에 대하여 방정식 $f(x)+(f\\circ f)(x)=4$의 서로 다른 모든 실근의 합을 구하면? [4.3점]",
    "choices": [
      "$2$",
      "$\\dfrac{13}4$",
      "$6$",
      "$\\dfrac{33}4$",
      "$\\dfrac{37}4$"
    ],
    "answer": "⑤",
    "solution": "합성함수 $f(f(x))$가 있으므로\n먼저 $t=f(x)$로 치환하여 바깥쪽 함수의 해를 찾는다.\n\n① $f$의 치역을 확인한다.\n$0\\le x\\le2$에서는\n$f(x)=2(x-1)^2+2$이므로 치역은 $[2,4]$이다.\n$2<x\\le4$에서는\n$f(x)=8-2x$이므로 치역은 $[0,4)$이다.\n따라서 $t=f(x)$의 범위는 $0\\le t\\le4$이다.\n\n② 원래 방정식을 $t$에 대한 식으로 바꾼다.\n$f(x)+f(f(x))=4$에서\n$t+f(t)=4$이다.\n$t$가 어느 구간에 있는지에 따라 나누어 푼다.\n\n$0\\le t\\le2$인 경우,\n$t+(2t^2-4t+4)=4$\n$2t^2-3t=0$\n$t(2t-3)=0$이므로\n$t=0$ 또는 $t=\\dfrac32$이다.\n\n$2<t\\le4$인 경우,\n$t+(-2t+8)=4$\n$8-t=4$이므로 $t=4$이다.\n따라서 가능한 $t$는 $0,\\dfrac32,4$이다.\n\n③ 각각 $f(x)=t$를 풀어 원래의 $x$를 구한다.\n$f(x)=0$: 첫 조각은 $2$ 이상이므로 불가능하다.\n둘째 조각의 $8-2x=0$에서 $x=4$이다.\n\n$f(x)=\\dfrac32$: 첫 조각은 $2$ 이상이므로 불가능하다.\n둘째 조각의 $8-2x=\\dfrac32$에서 $x=\\dfrac{13}{4}$이다.\n\n$f(x)=4$: 첫 조각의\n$2(x-1)^2+2=4$에서\n$(x-1)^2=1$이므로 $x=0,2$이다.\n둘째 조각에서 계산한 $x=2$는 $x>2$에 속하지 않아 제외한다.\n\n서로 다른 실근은 $0,2,\\dfrac{13}{4},4$이다.\n그 합은\n$0+2+\\dfrac{13}{4}+4=\\dfrac{37}{4}$이다.\n따라서 해설 그림에서 $h(t)=t+f(t)$의 두 조각과 직선 $y=4$의 교점은 먼저 구한 $t=0,\\dfrac32,4$에 해당한다.\n정답은 ⑤이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "19",
    "sourcePageNo": 5,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q19-solution-20261129-31a3261c.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": [],
    "solutionImageAlt": "t=f(x)로 놓으면 가로선 y=4와 t+f(t)의 그래프가 만나는 후보는 t=0,3/2,4이다. 조각별 정의역·치역 제한을 적용한다.",
    "solutionImageCaption": "t=f(x)로 놓으면 가로선 y=4와 t+f(t)의 그래프가 만나는 후보는 t=0,3/2,4이다. 조각별 정의역·치역 제한을 적용한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 20,
    "number": 20,
    "score": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "content": "실수 $x$에 대한 두 조건 $p:x^2-4x+(2-2k)(2+2k)<0$, $q:|x-k-1|<2$에 대하여 명제 $q\\to p$가 거짓임을 보일 수 있는 정수인 원소의 개수가 $1$이 되도록 하는 양수 $k$의 값의 범위는 $\\alpha<k<\\beta$이다. $10(\\alpha+\\beta)$의 값을 구하면? [4.5점]",
    "choices": [
      "$5$",
      "$6$",
      "$10$",
      "$15$",
      "$30$"
    ],
    "answer": "④",
    "solution": "명제 $q\\to p$가 거짓이 되는 정수 $x$는\n$q$는 만족하지만 $p$는 만족하지 않는 정수이다.\n\n① 두 조건의 진리집합을 구한다.\n$p$의 식에서\n$(2-2k)(2+2k)=4-4k^2$이므로\n$x^2-4x+4-4k^2<0$\n$(x-2)^2<4k^2$이다.\n$k>0$이므로\n$p:\\;2-2k<x<2+2k$이다.\n또 $|x-k-1|<2$에서\n$-2<x-k-1<2$이므로\n$q:\\;k-1<x<k+3$이다.\n\n② $k\\ge1$인 경우를 제외한다.\n이때 $2-2k\\le k-1$이고\n$k+3\\le2+2k$이다.\n따라서 $q$의 진리집합이 $p$에 포함되어\n$q\\to p$가 거짓이 되는 정수는 없다.\n그러므로 $0<k<1$인 경우만 살피면 된다.\n\n③ $0<k<1$에서 $q$를 만족하는 정수를 찾는다.\n$-1<k-1<0$, $3<k+3<4$이므로\n가능한 정수 $x$는 $0,1,2,3$이다.\n\n이 중 $x=0$은 항상 $p$를 만족하지 않는다.\n반면 $x=2$는 항상 $p$를 만족한다.\n따라서 반례가 정확히 하나이려면\n$x=1$과 $x=3$은 둘 다 $p$를 만족해야 한다.\n\n$x=1$을 $p$에 대입하면\n$2-2k<1$에서 $k>\\dfrac12$이다.\n$x=3$을 대입하면\n$3<2+2k$에서 $k>\\dfrac12$이다.\n두 조건이 같으므로\n$\\dfrac12<k<1$이다.\n$k=\\dfrac12$에서는 $1,3$도 반례이고,\n$k=1$에서는 반례가 없으므로 양 끝은 제외한다.\n\n$\\alpha=\\dfrac12,\\;\\beta=1$이므로\n$10(\\alpha+\\beta)=10\\left(\\dfrac12+1\\right)=15$이다.\n따라서 해설 수직선 그림은 $k=\\dfrac34$인 경우의 예시이므로, 일반적인 경계값은 위에서 구한 $\\dfrac12<k<1$을 따른다.\n정답은 ④이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "20",
    "sourcePageNo": 5,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q20-solution-20261129-2e9634bd.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": [],
    "solutionImageAlt": "k=3/4를 예로 들면 q 구간의 정수 중 p에 들어가지 않는 반례는 x=0 하나이다.",
    "solutionImageCaption": "k=3/4를 예로 들면 q 구간의 정수 중 p에 들어가지 않는 반례는 x=0 하나이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 21,
    "number": 21,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "content": "실수 전체의 집합에서 명제 '어떤 실수 $x$에 대하여 $x^2+2kx+8\\le0$이다.'의 부정을 쓰고, 부정이 참이 되도록 하는 정수 $k$를 모두 구하시오. (풀이과정과 함께 서술하시오.) [6점]",
    "choices": [],
    "answer": "$\\forall x\\in\\mathbb R,\\;x^2+2kx+8>0$; $k=-2,-1,0,1,2$",
    "solution": "① 주어진 명제의 부정을 쓴다.\n주어진 명제는\n“어떤 실수 $x$에 대하여 $x^2+2kx+8\\le0$이다.”이다.\n“어떤”의 부정은 “모든”이고,\n“$\\le0$”의 부정은 “$>0$”이다.\n따라서 부정은\n“모든 실수 $x$에 대하여 $x^2+2kx+8>0$이다.”이다.\n\n② 부정이 참이 될 조건을 구한다.\n모든 실수 $x$에 대하여 이차식이 양수여야 하므로\n이차식을 완전제곱한다.\n$x^2+2kx+8$\n$=(x+k)^2+8-k^2$이다.\n$(x+k)^2$의 최솟값은 $x=-k$일 때 $0$이므로\n이차식의 최솟값은 $8-k^2$이다.\n따라서 모든 $x$에서 엄격히 양수가 되려면\n$8-k^2>0$\n$k^2<8$이어야 한다.\n\n③ 정수 $k$를 결정한다.\n$-2\\sqrt2<k<2\\sqrt2$이므로\n가능한 정수는\n$k=-2,-1,0,1,2$이다.\n이 값에서는 이차식의 최솟값이 실제로 양수이다.\n\n따라서 부정은 “모든 실수 $x$에서 $x^2+2kx+8>0$”이고,\n구하는 정수는 $-2,-1,0,1,2$이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "서술형 1",
    "sourcePageNo": 5,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": []
  },
  {
    "id": 22,
    "number": 22,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "content": "곡선 $y=\\sqrt{2x+4}$와 직선 $y=x+k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$값의 범위를 구하시오. (풀이과정과 함께 서술하시오.) [7점]",
    "choices": [],
    "answer": "$2\\le k<\\dfrac52$",
    "solution": "두 그래프의 교점에서는\n$y=\\sqrt{2x+4}=x+k$가 성립한다.\n제곱근의 값은 $0$ 이상이므로 $y\\ge0$인 조건을 함께 사용한다.\n\n① $t=y=\\sqrt{2x+4}$로 놓는다.\n$t\\ge0$이고\n$t^2=2x+4$이므로\n$x=\\dfrac{t^2-4}{2}$이다.\n직선 $t=x+k$에 대입하면\n$t=\\dfrac{t^2-4}{2}+k$\n$2t=t^2-4+2k$\n$t^2-2t+2k-4=0$\n$(t-1)^2=5-2k$이다.\n\n② 서로 다른 두 교점의 조건을 세운다.\n위 방정식의 두 해는\n$t=1\\pm\\sqrt{5-2k}$이다.\n서로 다른 두 실근이 되려면\n$5-2k>0$이므로 $k<\\dfrac52$이다.\n\n또 각 $t$가 실제 제곱근의 값이 되려면\n두 해가 모두 $0$ 이상이어야 한다.\n큰 해는 항상 양수이므로 작은 해만 확인한다.\n$1-\\sqrt{5-2k}\\ge0$\n$\\sqrt{5-2k}\\le1$\n$5-2k\\le1$\n$k\\ge2$이다.\n\n③ 경계값을 확인한다.\n$k=2$이면 $t=0,2$로 서로 다른 두 교점이 존재한다.\n$k=\\dfrac52$이면 $t=1$ 하나만 남으므로 제외한다.\n\n해설 그림은 무리함수와 $k=2$일 때의 직선을 함께 나타낸다.\n\n따라서 구하는 범위는\n$2\\le k<\\dfrac52$이다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "서술형 2",
    "sourcePageNo": 5,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q22-solution-20261129-2ab9c2e6.svg",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 해설용 그림 판정"
      }
    },
    "tags": [],
    "solutionImageAlt": "k=2일 때 정의역 시작점 t=0과 다른 교점 t=2가 모두 포함된다.",
    "solutionImageCaption": "k=2일 때 정의역 시작점 t=0과 다른 교점 t=2가 모두 포함된다.",
    "solutionImageSize": "full"
  },
  {
    "id": 23,
    "number": 23,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "content": "$f(x)=\\dfrac{ax+b}{x-2}$가 다음 조건을 만족시킨다.<br>(가) $f(0)=-4$<br>(나) 방정식 $|f(x)|=3$은 실근을 오직 한 개 가지며, 그 실근은 음수이다.<br>방정식 $|f(x)|=\\alpha$가 서로 다른 두 양의 실근 $\\beta,\\gamma$를 가질 때, $\\alpha+\\beta+\\gamma$의 값을 구하시오. (단, $\\beta<\\gamma$, $\\beta$는 정수) (풀이과정과 함께 서술하시오.) [7점]",
    "choices": [],
    "answer": "$\\dfrac{63}{4}$",
    "solution": "① 조건 (가)로 $b$부터 구한다.\n$f(0)=\\dfrac b{-2}=-4$이므로 $b=8$이다.\n따라서 $f(x)=\\dfrac{ax+8}{x-2}$이고 $x=2$는 넣을 수 없다.\n\n② 조건 (나)의 절댓값 방정식을 둘로 나눈다.\n$|f(x)|=3$은 $f(x)=3$ 또는 $f(x)=-3$이라는 뜻이다.\n\n$f(x)=3$이면\n$ax+8=3(x-2)$\n$(a-3)x=-14$이다.\n$a=3$이면 $0=-14$가 되어 해가 없다.\n$a\\ne3$이면 $x=\\dfrac{-14}{a-3}$이지만, 이 값이 $2$이면 원래 함수에 넣을 수 없다.\n$\\dfrac{-14}{a-3}=2$를 풀면 $a=-4$이다.\n\n$f(x)=-3$이면\n$ax+8=-3(x-2)$\n$(a+3)x=-2$이다.\n$a=-3$이면 $0=-2$가 되어 해가 없다.\n$a\\ne-3$이면 $x=\\dfrac{-2}{a+3}$이다.\n이 값이 제외되는 수 $2$가 되는 경우도 $a=-4$이다.\n\n즉, $a=-4$이면 두 식 모두 실제 해가 없고,\n$a\\ne3,-3,-4$이면 두 식에서 실제 해가 각각 하나씩 나온다.\n두 해가 같은지 확인하면\n$\\dfrac{-14}{a-3}=\\dfrac{-2}{a+3}$\n$-14(a+3)=-2(a-3)$\n$-12a=48$이므로 $a=-4$일 때만 같다.\n그런데 이때는 $x=2$로 제외된다.\n따라서 $a\\ne3,-3,-4$에서는 서로 다른 실근이 두 개이다.\n따라서 실근이 정확히 한 개가 되려면 $a=3$ 또는 $a=-3$이다.\n$a=3$이면 $f(x)=-3$에서 $6x=-2$, 즉 $x=-\\dfrac13$이다.\n$a=-3$이면 $f(x)=3$에서 $-6x=-14$, 즉 $x=\\dfrac73$이다.\n유일한 실근이 음수여야 하므로 $a=3$이다.\n\n③ 두 양의 실근이 생기는 구간을 찾는다.\n$f(x)=\\dfrac{3x+8}{x-2}=3+\\dfrac{14}{x-2}$이다.\n$0<x<2$에서는 $\\dfrac{14}{x-2}<-7$이므로 $f(x)<-4$이다.\n$x>2$에서는 $\\dfrac{14}{x-2}>0$이므로 $f(x)>3$이다.\n각 구간에서 $f(x)$는 계속 감소하므로 $|f(x)|=\\alpha$의 양의 근은 각 구간에 많아야 하나씩 있다.\n서로 다른 두 양의 근이 있으므로 한 근은 $(0,2)$에, 다른 근은 $(2,\\infty)$에 있다.\n\n④ 작은 근 $\\beta$를 이용한다.\n$0<\\beta<2$이고 $\\beta$는 정수이므로 $\\beta=1$이다.\n$f(1)=3+\\dfrac{14}{1-2}=3-14=-11$이므로\n$\\alpha=|f(1)|=11$이다.\n\n⑤ 큰 근 $\\gamma$를 구한다.\n$\\gamma>2$에서는 $f(\\gamma)>3$이므로 $f(\\gamma)=11$이다.\n$3+\\dfrac{14}{\\gamma-2}=11$\n$\\dfrac{14}{\\gamma-2}=8$\n$\\gamma-2=\\dfrac74$\n$\\gamma=\\dfrac{15}{4}$이다.\n\n따라서\n$\\alpha+\\beta+\\gamma=11+1+\\dfrac{15}{4}=\\dfrac{63}{4}$이다.\n두 근 $1,\\dfrac{15}{4}$는 모두 양수이고 $2$가 아니므로 조건에 맞는다.",
    "sourceDocumentSha256": "sha256:15aa86fe6188223ddcffdb18c10b6e4b553924e784b5aed1f62428a518d2e9cd",
    "sourceQuestionNo": "서술형 3",
    "sourcePageNo": 6,
    "sourceType": "past_exam",
    "standardCourse": "공통수학2",
    "curriculum": "2022 개정 교육과정",
    "metadataStatus": "PENDING_STAGE3",
    "reviewStatus": "STAGE2_SELF_CHECKED_R1_PENDING",
    "image": "",
    "visualDisposition": {
      "problemVisual": {
        "requirement": "NOT_ASSESSED",
        "reason": "4단계에서 문제용 그림 판정"
      },
      "solutionVisual": {
        "requirement": "BENEFICIAL",
        "reason": "원래 유리함수와 절댓값 그래프를 비교하면 두 양의 근의 위치와 |f(x)|=11의 교점을 재현하기 쉽다."
      }
    },
    "tags": [],
    "solutionImage": "assets/images/25_매산여고_2학기_기말_고1_기출/q23-solution.svg",
    "solutionImageAlt": "유리함수 f의 두 가지와 수직 점근선 x=2, 수평 점근선 y=3, 그리고 y=-11과 y=11의 교점 (1,-11), (15/4,11)을 나타낸다.",
    "solutionImageCaption": "먼저 원래 유리함수에서 두 양의 근이 서로 다른 가지에 있음을 확인한다.",
    "solutionImageSize": "full",
    "solutionImageScale": 94,
    "solutionImages": [
      "assets/images/25_매산여고_2학기_기말_고1_기출/q23-absolute-solution.svg"
    ],
    "solutionImagesAlt": [
      "유리함수 f의 음수 부분을 x축에 대하여 접은 절댓값 그래프와 수평선 y=11의 두 양의 교점 (1,11), (15/4,11)을 나타낸다."
    ],
    "solutionImagesCaption": [
      "절댓값을 취하면 음수 가지가 접혀 |f(x)|=11의 두 양의 해를 한 높이에서 비교할 수 있다."
    ],
    "solutionImagesSize": [
      "full"
    ],
    "solutionImagesScale": [
      94
    ]
  }
];
