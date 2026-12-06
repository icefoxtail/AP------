window.examTitle = "기하_024_타원의정의의활용-삼각형의둘레의길이와장_고2_유형은행1";

window.questionBank = [
  {
    "id": 1,
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "오른쪽 그림과 같이 타원 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ ($b>a>0$)의 두 초점을 각각 $\\mathrm{F}$, $\\mathrm{F}'$이라 하자. $y$축 위의 두 꼭짓점 $\\mathrm{A}$, $\\mathrm{B}$와 타원 위의 점 $\\mathrm{P}$에 대하여 삼각형 $\\mathrm{PAB}$의 넓이는 삼각형 $\\mathrm{PFF}'$의 넓이의 $\\frac{3}{2}$배이고 삼각형 $\\mathrm{PFF}'$의 둘레의 길이는 $10$일 때, $a^2+b^2$의 값은? [그림: 초점이 $y$축 위에 있는 타원 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$과 $y$축 위의 두 꼭짓점 $\\mathrm{A}(0, b)$, $\\mathrm{B}(0, -b)$, 두 초점 $\\mathrm{F}(0, c)$, $\\mathrm{F}'(0, -c)$ ($c>0$), 제$1$사분면 위의 타원 위의 점 $\\mathrm{P}$에 대하여 $\\triangle \\mathrm{PAB}$와 $\\triangle \\mathrm{PFF}'$이 그려져 있다.]",
    "choices": [
      "14",
      "16",
      "18",
      "20",
      "22"
    ],
    "answer": "①",
    "solution": "타원의 두 초점 $\\mathrm{F}(0, c)$, $\\mathrm{F}'(0, -c)$ ($c=\\sqrt{b^2-a^2}>0$)에 대하여 $\\overline{\\mathrm{FF}'}=2c$이고, 두 꼭짓점 $\\mathrm{A}(0, b)$, $\\mathrm{B}(0, -b)$에 대하여 $\\overline{\\mathrm{AB}}=2b$이다.\n두 삼각형 $\\mathrm{PAB}$와 $\\mathrm{PFF}'$은 밑변이 모두 $y$축 위에 있으므로 높이가 $|x_\\mathrm{P}|$로 서로 같다.\n넓이의 비가 $\\frac{3}{2}$이므로 밑변의 길이의 비도 $\\frac{3}{2}$이다.\n즉, $\\overline{\\mathrm{AB}}=\\frac{3}{2}\\overline{\\mathrm{FF}'}$에서 $2b=\\frac{3}{2}(2c)$, 즉 $b=\\frac{3}{2}c$이다.\n한편, 타원의 정의에 의하여 $\\overline{\\mathrm{PF}}+\\overline{\\mathrm{PF}'}=2b$이므로 삼각형 $\\mathrm{PFF}'$의 둘레의 길이는\n$\\overline{\\mathrm{PF}}+\\overline{\\mathrm{PF}'}+\\overline{\\mathrm{FF}'}=2b+2c=3c+2c=5c=10$\n따라서 $c=2$이고, $b=\\frac{3}{2}\\times 2=3$이다.\n$c^2=b^2-a^2$에서 $4=9-a^2$이므로 $a^2=5$이다.\n그러므로 $a^2+b^2=5+9=14$이다.\n따라서 정답은 ①이다.",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "B34",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-042",
    "problemTypeKey": "PT_GEO_ELLIPSE",
    "templateKey": "TPL_GEO_ELLIPSE_FOCAL",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA",
      "CC_PERIMETER"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/기하_024_타원의정의의활용-삼각형의둘레의길이와장_고2_유형은행1/q1-problem.svg",
    "imageAlt": "y축 장축 타원의 두 꼭짓점 A·B와 두 초점 F·F′를 같은 밑변 축에 두고 제1사분면 점 P로 잇는 넓이 비교 그림",
    "imageCaption": "y축 장축 타원의 두 꼭짓점 A·B와 두 초점 F·F′를 같은 밑변 축에 두고 제1사분면 점 P로 잇는 넓이 비교 그림",
    "imageSize": "full"
  },
  {
    "id": 2,
    "image": "assets/images/기하_024_타원의정의의활용-삼각형의둘레의길이와장_고2_유형은행1/q02-problem.svg",
    "imageAlt": "가로로 긴 타원 위의 점 P, 두 초점 F,F′, PF′ 위의 수선의 발 H와 직각 표식이 표시된다. FP에는 발문에서 주어진 길이가 적혀 있다.",
    "imageCaption": "타원 위 P, 두 초점 F,F′와 PF′ 위 수선의 발 H",
    "imageSize": "full",
    "imagePlanRef": "archive/tools/geometry-equation/production/plans/기하_024_타원의정의의활용-삼각형의둘레의길이와장_고2_유형은행1/q02-problem.plan.json",
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "그림과 같이 두 초점 $\\mathrm{F}$, $\\mathrm{F}'$이 $x$축 위에 있는 타원 $\\frac{x^2}{64}+\\frac{y^2}{a}=1$ 위의 점 $\\mathrm{P}$가 $\\overline{\\mathrm{FP}}=10$을 만족시킨다. 점 $\\mathrm{F}$에서 선분 $\\mathrm{PF}'$에 내린 수선의 발 $\\mathrm{H}$에 대하여 $\\overline{\\mathrm{FH}}=4\\sqrt{6}$일 때, 상수 $a$의 값은? (단, $0<a<64$)",
    "choices": [
      "36",
      "38",
      "40",
      "42",
      "44"
    ],
    "answer": "①",
    "solution": "타원 $\\frac{x^2}{64}+\\frac{y^2}{a}=1$ ($0<a<64$)의 장축의 길이는 $2\\times 8=16$이므로 타원의 정의에 의하여\n$\\overline{\\mathrm{PF}}+\\overline{\\mathrm{PF}'}=16$\n$\\overline{\\mathrm{FP}}=10$이므로 $\\overline{\\mathrm{PF}'}=16-10=6$이다.\n직각삼각형 $\\mathrm{PFH}$에서 피타고라스 정리에 의하여\n$\\overline{\\mathrm{PH}}=\\sqrt{\\overline{\\mathrm{PF}}^2-\\overline{\\mathrm{FH}}^2}=\\sqrt{10^2-(4\\sqrt{6})^2}=\\sqrt{100-96}=2$\n점 $\\mathrm{H}$가 선분 $\\mathrm{PF}'$ 위에 있으므로 $\\overline{\\mathrm{F}'\\mathrm{H}}=\\overline{\\mathrm{PF}'}-\\overline{\\mathrm{PH}}=6-2=4$이다.\n직각삼각형 $\\mathrm{F}'\\mathrm{HF}$에서 피타고라스 정리에 의하여\n$\\overline{\\mathrm{FF}'}^2=\\overline{\\mathrm{F}'\\mathrm{H}}^2+\\overline{\\mathrm{FH}}^2=4^2+(4\\sqrt{6})^2=16+96=112$\n두 초점 사이의 거리 $\\overline{\\mathrm{FF}'}=2c$라 하면 $(2c)^2=4c^2=112$이므로 $c^2=28$이다.\n따라서 $a=64-c^2=64-28=36$이다.\n따라서 정답은 ①이다.",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "B34",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-042",
    "problemTypeKey": "PT_GEO_ELLIPSE",
    "templateKey": "TPL_GEO_ELLIPSE_FOCAL",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL"
  },
  {
    "id": 3,
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "타원 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$의 한 초점을 $\\mathrm{F}(c, 0)$ ($c>0$), 이 타원이 $x$축과 만나는 점 중에서 $x$좌표가 음수인 점을 $\\mathrm{A}$, $y$축과 만나는 점 중에서 $y$좌표가 양수인 점을 $\\mathrm{B}$라 하자. $\\angle \\mathrm{AFB}=\\frac{\\pi}{3}$이고 삼각형 $\\mathrm{AFB}$의 넓이가 $24\\sqrt{3}$일 때, $a^2+b^2$의 값은? (단, $a$, $b$는 상수이다.) [그림: 타원 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ 위의 점 $\\mathrm{A}(-a, 0)$, $\\mathrm{B}(0, b)$와 초점 $\\mathrm{F}(c, 0)$을 꼭짓점으로 하는 $\\triangle \\mathrm{AFB}$에서 $\\angle \\mathrm{AFB}=\\frac{\\pi}{3}$이다.]",
    "choices": [
      "104",
      "108",
      "112",
      "116",
      "120"
    ],
    "answer": "③",
    "solution": "원점 $\\mathrm{O}$에 대하여 직각삼각형 $\\mathrm{BOF}$에서 $\\overline{\\mathrm{OF}}=c$, $\\overline{\\mathrm{OB}}=b$, $\\angle \\mathrm{BFO}=\\frac{\\pi}{3}$이므로\n$b=\\overline{\\mathrm{OB}}=c\\tan\\frac{\\pi}{3}=\\sqrt{3}c$, $\\overline{\\mathrm{BF}}=2c$이다.\n점 $\\mathrm{B}$는 타원의 단축의 끝점이므로 타원의 정의에 의하여 $\\overline{\\mathrm{BF}}=a$, 즉 $a=2c$이다.\n삼각형 $\\mathrm{AFB}$의 밑변의 길이는 $\\overline{\\mathrm{AF}}=a+c=2c+c=3c$이고 높이는 $\\overline{\\mathrm{OB}}=\\sqrt{3}c$이므로 넓이는\n$\\frac{1}{2}\\times 3c\\times \\sqrt{3}c=\\frac{3\\sqrt{3}}{2}c^2=24\\sqrt{3}$\n양변을 정리하면 $c^2=16$이므로 $c=4$이다.\n따라서 $a=2\\times 4=8$, $b=4\\sqrt{3}$이므로\n$a^2+b^2=8^2+(4\\sqrt{3})^2=64+48=112$이다.\n따라서 정답은 ③이다.",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "B34",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-042",
    "problemTypeKey": "PT_GEO_ELLIPSE",
    "templateKey": "TPL_GEO_ELLIPSE_FOCAL",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA_TRIG"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/기하_024_타원의정의의활용-삼각형의둘레의길이와장_고2_유형은행1/q3-problem.svg",
    "imageAlt": "장축이 x축인 타원에서 음의 꼭짓점 A, 양의 y축 교점 B, 양의 초점 F를 이은 삼각형 AFB",
    "imageCaption": "장축이 x축인 타원에서 음의 꼭짓점 A, 양의 y축 교점 B, 양의 초점 F를 이은 삼각형 AFB",
    "imageSize": "full"
  }
];
