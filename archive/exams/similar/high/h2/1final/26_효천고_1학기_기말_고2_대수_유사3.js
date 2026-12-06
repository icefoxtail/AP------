window.examTitle = "26_효천고_1학기_기말_고2_대수_유사3";
window.examDisplayTitle = "26_효천고_1학기_기말_고2_대수_유사3";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": 1,
    "displayNo": 1,
    "sourceOrdinal": 1,
    "points": 3.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "넓이가 $35\\pi$이고 호의 길이가 $5\\pi$인 부채꼴의 반지름의 길이는? [3.3점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "④",
    "solution": "부채꼴의 반지름의 길이를 $r$, 호의 길이를 $l = 5\\pi$라 하면 넓이 $S = \\frac{1}{2}rl$이므로\n$$35\\pi = \\frac{1}{2} \\cdot r \\cdot 5\\pi \\implies r = 14$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 넓이와 호의 길이로 반지름을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴 넓이 공식 대입만으로 완결되는 순수 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 넓이 공식 $S=\\frac{1}{2}rl$에 값을 대입하면 즉시 풀린다.",
    "level": "하",
    "primaryMethod": "부채꼴 넓이 공식 $S=\\frac{1}{2}rl$에 $S=35\\pi, l=5\\pi$를 대입해 반지름 $r$을 역산한다.",
    "decisiveStep": "$35\\pi = \\frac{5\\pi}{2}r$에서 $r=14$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "부채꼴의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "넓이",
        "호"
      ],
      "goal": [
        "반지름"
      ],
      "method": [
        "호도법"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": 2,
    "displayNo": 2,
    "sourceOrdinal": 2,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "다음 함수 중 주기가 $\\dfrac{\\pi}{4}$인 함수는? [3.4점]",
    "choices": [
      "$f(x) = \\sin 4x$",
      "$f(x) = |\\sin 2x|$",
      "$f(x) = \\cos 6x$",
      "$f(x) = \\tan 2x$",
      "$f(x) = |\\cos 4x|$"
    ],
    "answer": "⑤",
    "solution": "각 함수의 최소 양의 주기를 구하면\n- ① $\\sin 4x$: $\\frac{2\\pi}{4} = \\frac{\\pi}{2}$\n- ② $|\\sin 2x|$: $\\frac{\\pi}{2}$\n- ③ $\\cos 6x$: $\\frac{2\\pi}{6} = \\frac{\\pi}{3}$\n- ④ $\\tan 2x$: $\\frac{\\pi}{2}$\n- ⑤ $|\\cos 4x|$: $\\frac{\\pi}{4}$\n\n따라서 주기가 $\\frac{\\pi}{4}$인 함수는 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다섯 삼각함수의 주기를 공식으로 비교 판별하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 공식 적용만으로 각 선지의 주기를 계산하는 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 기본 주기 공식과 절댓값 변환에 따른 주기 축소를 확인하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "사인·코사인·탄젠트 및 절댓값 삼각함수의 주기 공식을 적용해 $\\frac{\\pi}{4}$인 함수를 찾는다.",
    "decisiveStep": "절댓값 $|\\cos 4x|$의 주기가 절반으로 줄어 $\\frac{\\pi}{4}$임을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "주기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "절댓값"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "주기"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "넓이가 $15$인 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}} = 10$이고 $\\sin B = \\dfrac{3}{5}$일 때, $\\overline{\\mathrm{BC}}$의 길이는? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "삼각형 $\\mathrm{ABC}$의 넓이 $S$는 $S = \\frac{1}{2} \\cdot \\overline{\\mathrm{AB}} \\cdot \\overline{\\mathrm{BC}} \\cdot \\sin B$이므로\n$$15 = \\frac{1}{2} \\times 10 \\times \\overline{\\mathrm{BC}} \\times \\frac{3}{5} = 3\\overline{\\mathrm{BC}} \\implies \\overline{\\mathrm{BC}} = 5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 넓이와 한 변, 끼인각 사인값으로 다른 변 길이를 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이 공식 대입만으로 완결되는 순수 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 공식에 대입해 미지 변의 길이를 1회 연산으로 구한다.",
    "level": "하",
    "primaryMethod": "삼각형 넓이 공식 $S=\\frac{1}{2}ac\\sin B$에 넓이 $15$와 주어진 값을 대입해 $\\overline{\\mathrm{BC}}$를 역산한다.",
    "decisiveStep": "$15 = 3\\overline{\\mathrm{BC}}$에서 $\\overline{\\mathrm{BC}} = 5$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "두 변과 끼인각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "넓이",
        "길이",
        "사인"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "삼각형넓이공식"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "제$3$항이 $-7$이고 제$8$항이 $18$인 등차수열의 제$14$항을 구한 것은? [3.6점]",
    "choices": [
      "$48$",
      "$53$",
      "$58$",
      "$63$",
      "$68$"
    ],
    "answer": "①",
    "solution": "등차수열의 공차를 $d$라 하면\n$$\\begin{aligned} a_8 - a_3 &= 5d = 18 - (-7) = 25 \\implies d = 5 \\\\ a_{14} &= a_8 + 6d = 18 + 6 \\times 5 = 48 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 두 항으로 다른 항을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 항의 차로 공차를 구해 일반항에 대입하는 순수 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 항의 차로 공차를 구해 제14항을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$a_8-a_3=5d=25$에서 공차 $d=5$를 구한 뒤 $a_{14}=a_8+6d$를 계산한다.",
    "decisiveStep": "$5d=25$에서 공차 $d=5$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차수열의 일반항"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "일반항"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_SUM",
    "conceptClusterKey": "H22-A-07-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$\\displaystyle\\sum_{k=1}^{6} (k^3 + k - 1)$의 값은? [3.7점]",
    "choices": [
      "$444$",
      "$448$",
      "$452$",
      "$456$",
      "$460$"
    ],
    "answer": "④",
    "solution": "자연수 거듭제곱의 합 공식에 의하여\n$$\\begin{aligned} \\sum_{k=1}^{6} (k^3 + k - 1) &= \\sum_{k=1}^{6} k^3 + \\sum_{k=1}^{6} k - \\sum_{k=1}^{6} 1 \\\\ &= \\left(\\frac{6 \\times 7}{2}\\right)^2 + \\frac{6 \\times 7}{2} - 6 \\\\ &= 441 + 21 - 6 = 456 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 거듭제곱의 합 공식을 적용해 계산하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 분배와 거듭제곱 합 공식 대입만으로 끝나는 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱 합 공식과 상수항 합 $6$을 정확히 적용해야 하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "시그마를 세제곱, 일차, 상수항으로 분배해 자연수 거듭제곱의 합 공식을 적용한다.",
    "decisiveStep": "$21^2 + 21 - 6 = 456$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "자연수 거듭제곱의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열",
        "시그마"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "시그마",
        "분배"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$0 \\le x \\le 2\\pi$일 때, 부등식 $\\sqrt{3}\\tan\\left(x - \\dfrac{\\pi}{2}\\right) \\le -1$의 해를 구한 것은? [3.7점]",
    "choices": [
      "$0 < x \\le \\dfrac{\\pi}{3}$ 또는 $\\pi < x \\le \\dfrac{4\\pi}{3}$",
      "$0 < x \\le \\dfrac{\\pi}{6}$ 또는 $\\pi < x \\le \\dfrac{7\\pi}{6}$",
      "$\\dfrac{\\pi}{3} \\le x < \\pi$ 또는 $\\dfrac{4\\pi}{3} \\le x < 2\\pi$",
      "$\\dfrac{\\pi}{6} \\le x < \\pi$ 또는 $\\dfrac{7\\pi}{6} \\le x < 2\\pi$",
      "$\\dfrac{2\\pi}{3} \\le x < \\pi$ 또는 $\\dfrac{5\\pi}{3} \\le x < 2\\pi$"
    ],
    "answer": "①",
    "solution": "주어진 부등식은 $\\tan\\left(x - \\frac{\\pi}{2}\\right) \\le -\\frac{1}{\\sqrt{3}}$이다.\n$t = x - \\frac{\\pi}{2}$로 놓으면 $0 \\le x \\le 2\\pi$에서 $-\\frac{\\pi}{2} \\le t \\le \\frac{3\\pi}{2}$이다.\n점근선 $t = -\\frac{\\pi}{2}, \\frac{\\pi}{2}, \\frac{3\\pi}{2}$를 제외하고 $\\tan t \\le -\\frac{1}{\\sqrt{3}}$인 범위는\n$$-\\frac{\\pi}{2} < t \\le -\\frac{\\pi}{6} \\quad \\text{또는} \\quad \\frac{\\pi}{2} < t \\le \\frac{5\\pi}{6}$$\n$t = x - \\frac{\\pi}{2}$를 다시 대입하면\n$$0 < x \\le \\frac{\\pi}{3} \\quad \\text{또는} \\quad \\pi < x \\le \\frac{4\\pi}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 탄젠트 부등식의 해를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_INEQUALITY_GRAPH",
      "domain": "[-pi/2, 3pi/2]",
      "elements": [
        "y = tan t 그래프",
        "직선 y = -1/sqrt(3)",
        "점근선 t=-pi/2, pi/2, 3pi/2 및 해 구간"
      ],
      "reason": "치환 변수 t의 구간에서 탄젠트 점근선과 해 구간을 시각적으로 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 후 탄젠트 점근선에서의 열린구간 경계를 빠뜨리지 않아야 한다.",
    "level": "중",
    "primaryMethod": "$t=x-\\frac{\\pi}{2}$로 치환해 점근선을 제외한 $\\tan t\\le -\\frac{1}{\\sqrt{3}}$ 구간을 구한 뒤 $x$로 환원한다.",
    "decisiveStep": "점근선 $x=0, \\pi, 2\\pi$에서 열린 경계와 $\\tan t=-\\frac{1}{\\sqrt{3}}$의 닫힌 경계를 정확히 구분하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각방정식과 삼각부등식",
      "l3": "삼각부등식",
      "l4": "탄젠트 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각부등식",
        "탄젠트"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "치환",
        "점근선",
        "구간"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사3/q06-solution.svg",
    "solutionImageAlt": "u=x/π에서 0<u≤1/3 또는 1<u≤4/3이다. 왼쪽 점은 열리고 오른쪽 점은 닫힌다.",
    "solutionImageCaption": "u=x/π로 바꾼 해의 범위."
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-07-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = n^2 + 6n$일 때, $a_n < 49$를 만족시키는 자연수 $n$의 개수를 구한 것은? [3.8점]",
    "choices": [
      "$19$",
      "$20$",
      "$21$",
      "$22$",
      "$23$"
    ],
    "answer": "③",
    "solution": "$S_n = n^2 + 6n$에서 $n = 1$일 때 $a_1 = S_1 = 7$이고, $n \\ge 2$일 때\n$$a_n = S_n - S_{n-1} = (n^2 + 6n) - \\{(n - 1)^2 + 6(n - 1)\\} = 2n + 5$$\n($n = 1$일 때도 $2(1) + 5 = 7 = a_1$이므로 모든 자연수 $n$에 대하여 성립한다.)\n$a_n < 49$에서\n$$2n + 5 < 49 \\implies 2n < 44 \\implies n < 22$$\n따라서 자연수 $n$은 $1, 2, \\cdots, 21$로 $21$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 $S_n$에서 일반항을 구해 부등식을 만족하는 자연수 개수를 세는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n-S_{n-1}$ 계산과 일차부등식 풀이만으로 완결되는 계산 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$S_n$으로부터 일반항 $a_n$을 구해 일차부등식의 자연수 해 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$a_n=S_n-S_{n-1}=2n+5$를 구한 뒤 부등식 $2n+5<49$를 만족하는 자연수 개수를 센다.",
    "decisiveStep": "$2n+5<49$에서 $n<22$를 얻어 $21$개임을 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "S_n에서 일반항 추출"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열",
        "수열의합"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "일반항",
        "부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "등비수열 $\\{a_n\\}$에 대하여 수열 $\\{5a_n - a_{n+1}\\}$은 첫째항이 $6$, 공비가 $3$인 등비수열일 때, $a_4$의 값은? [3.9점]",
    "choices": [
      "$81$",
      "$108$",
      "$162$",
      "$243$",
      "$324$"
    ],
    "answer": "①",
    "solution": "등비수열 $\\{a_n\\}$의 공비를 $r$이라 하면 $a_{n+1} = r a_n$이므로\n$$5a_n - a_{n+1} = (5 - r)a_n$$\n수열 $\\{(5 - r)a_n\\}$이 첫째항 $6$, 공비 $3$인 등비수열이므로 $r = 3$이다.\n또한 첫째항이 $6$이므로\n$$(5 - 3)a_1 = 2a_1 = 6 \\implies a_1 = 3$$\n따라서 $a_4 = a_1 r^3 = 3 \\times 3^3 = 81$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 선형결합 수열 조건으로 원래 수열의 특정 항을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_{n+1}=ra_n$ 대입과 공비·첫째항 비교만으로 완결되는 계산 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인접 두 항의 결합 수열이 갖는 공비와 첫째항 관계를 식으로 세워 풀어야 한다.",
    "level": "중",
    "primaryMethod": "$5a_n-a_{n+1}=(5-r)a_n$으로 묶어 공비 $r=3$과 첫째항 $a_1=3$을 구한 뒤 $a_4$를 계산한다.",
    "decisiveStep": "$(5-r)a_n$의 공비가 $a_n$의 공비 $r$과 같음을 이용해 $r=3, a_1=3$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열",
        "첫째항",
        "공비"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "일반항"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "직선 $y = \\dfrac{1}{5}x$와 수직이고 원점 $\\mathrm{O}$를 지나는 직선이 원 $x^2 + y^2 = 26$과 만나는 점 중 제$4$사분면 위의 점을 $\\mathrm{P}$라 하자. 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 할 때, $\\sin\\theta\\cos\\theta$의 값은? [4점]",
    "choices": [
      "$-\\dfrac{5}{13}$",
      "$-\\dfrac{9}{26}$",
      "$-\\dfrac{7}{26}$",
      "$-\\dfrac{3}{13}$",
      "$-\\dfrac{5}{26}$"
    ],
    "answer": "⑤",
    "solution": "직선 $y = \\frac{1}{5}x$에 수직이고 원점을 지나는 직선의 방정식은 $y = -5x$이다.\n이를 원 $x^2 + y^2 = 26$에 대입하면\n$$x^2 + (-5x)^2 = 26 \\implies 26x^2 = 26 \\implies x = \\pm 1$$\n점 $\\mathrm{P}$는 제$4$사분면 위의 점이므로 $x > 0, y < 0$, 즉 $\\mathrm{P}(1, -5)$이다.\n반지름 $r = \\sqrt{26}$이므로 삼각함수의 정의에 의하여\n$$\\sin\\theta = \\frac{-5}{\\sqrt{26}}, \\quad \\cos\\theta = \\frac{1}{\\sqrt{26}}$$\n따라서 구하는 값은\n$$\\sin\\theta\\cos\\theta = \\left(-\\frac{5}{\\sqrt{26}}\\right)\\left(\\frac{1}{\\sqrt{26}}\\right) = -\\frac{5}{26}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직 직선과 원의 교점 좌표로 삼각함수 값의 곱을 구하는 순수 문장제 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE_TERMINAL_POINT",
      "domain": "[-6, 6]",
      "elements": [
        "원 x^2+y^2=26",
        "직선 y=-5x",
        "제4사분면 교점 P(1, -5) 및 동경 OP"
      ],
      "reason": "제4사분면 교점 P(1, -5)의 위치와 동경 θ의 삼각함수 정의 부호를 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 직선 방정식, 원과의 연립, 사분면 부호 판정, 삼각함수 정의가 결합된 문항이다.",
    "level": "중",
    "primaryMethod": "수직 조건으로 직선 $y=-5x$를 구해 원과의 제$4$사분면 교점 $\\mathrm{P}(1,-5)$를 찾고 삼각함수 정의에 대입한다.",
    "decisiveStep": "제$4$사분면 점 $\\mathrm{P}(1,-5)$를 선택해 $\\sin\\theta\\cos\\theta=-\\frac{5}{26}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "동경과 삼각함수 정의"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "직선",
        "교점",
        "사분면"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "정의"
      ],
      "condition": [
        "직각"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사3/q09-solution.svg",
    "solutionImageAlt": "원점을 지나는 두 수직선과 원을 그렸다. 제4사분면의 교점 P의 가로좌표는 1, 세로좌표는 -5이다.",
    "solutionImageCaption": "두 직선의 교차 방향과 제4사분면에 놓인 P를 확인한다."
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "함수 $f(x) = a\\tan b(x + c)$의 그래프에서 서로 이웃한 두 점근선은 $x=\\dfrac{3\\pi}{2}$와 $x=3\\pi$이고, 그래프는 점 $\\left(\\dfrac{3\\pi}{4},0\\right)$을 지난다. 또한 $f\\left(\\dfrac{3}{8}\\pi\\right) = -4$일 때, 실수 $a, b, c$에 대하여 $a + b + c$의 값은? (단, $a > 0$, $b > 0$, $-\\dfrac{3}{2}\\pi < c < -\\dfrac{\\pi}{2}$) [4.1점]",
    "choices": [
      "$\\dfrac{10}{3} - \\dfrac{3}{4}\\pi$",
      "$4 - \\dfrac{3}{4}\\pi$",
      "$\\dfrac{14}{3} - \\dfrac{3}{4}\\pi$",
      "$\\dfrac{14}{3} - \\dfrac{1}{2}\\pi$",
      "$\\dfrac{16}{3} - \\dfrac{3}{4}\\pi$"
    ],
    "answer": "③",
    "solution": "그래프에서 서로 이웃한 두 점근선이 $x = \\frac{3}{2}\\pi$, $x = 3\\pi$이므로 주기는 $3\\pi - \\frac{3}{2}\\pi = \\frac{3}{2}\\pi$이다.\n$b > 0$이므로\n$$\\frac{\\pi}{b} = \\frac{3}{2}\\pi \\implies b = \\frac{2}{3}$$\n또한 그래프가 점 $\\left(\\frac{3}{4}\\pi, 0\\right)$을 지나므로 $\\tan\\left\\{\\frac{2}{3}\\left(\\frac{3}{4}\\pi + c\\right)\\right\\} = 0$, 즉\n$$\\frac{2}{3}\\left(\\frac{3}{4}\\pi + c\\right) = k\\pi \\implies c = \\frac{3}{2}k\\pi - \\frac{3}{4}\\pi \\quad (k\\text{는 정수})$$\n$-\\frac{3}{2}\\pi < c < -\\frac{\\pi}{2}$이므로 $k = 0$, 따라서 $c = -\\frac{3}{4}\\pi$이다.\n이제 $f\\left(\\frac{3}{8}\\pi\\right) = -4$에 대입하면\n$$a\\tan\\left\\{\\frac{2}{3}\\left(\\frac{3}{8}\\pi - \\frac{3}{4}\\pi\\right)\\right\\} = a\\tan\\left(-\\frac{\\pi}{4}\\right) = -a = -4 \\implies a = 4$$\n그러므로 $a + b + c = 4 + \\frac{2}{3} - \\frac{3}{4}\\pi = \\frac{14}{3} - \\frac{3}{4}\\pi$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "TAN_GRAPH_ASYMPTOTES_READ",
      "domain": "[0, 3pi]",
      "elements": [
        "y = a tan b(x+c) 그래프",
        "이웃한 두 점근선 x = 3pi/2, x = 3pi",
        "x절편 점 (3pi/4, 0) 라벨"
      ],
      "reason": "원본에 그래프가 포함된 문항으로 점근선 x=3pi/2, 3pi와 x절편 (3pi/4, 0)이 표시된 탄젠트 그래프를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "그래프에서 읽은 주기·x절편과 함숫값 대입만으로 미정계수를 확정하는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 점근선과 절편을 읽어 주기·평행이동·진폭 계수를 순차 결정해야 한다.",
    "level": "중",
    "primaryMethod": "그래프의 두 점근선 간격으로 $b=\\frac{2}{3}$, $x$절편과 범위 조건으로 $c=-\\frac{3}{4}\\pi$, 함숫값으로 $a=4$를 구한다.",
    "decisiveStep": "점근선 간격 $\\frac{3}{2}\\pi$와 $c$ 범위로 $k=0, c=-\\frac{3}{4}\\pi$를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "탄젠트 미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "탄젠트",
        "그래프",
        "점근선"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "주기",
        "대입"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사3/q10-solution.svg",
    "solutionImageAlt": "t=x/π라 두면 3/8에서 함숫값 −4, 3/4에서 영점, 3/2와 3에서 수직 점근선이다. 두 번째 줄의 빈 점들은 함수가 정의되지 않는 점근선 위치이고 간격은 3/2이다. 함수 정의역 자체는 이 도식으로 자르지 않는다.",
    "solutionImageCaption": "t=x/π에서 함수의 위치 비교"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "첫째항이 $4$, 공차가 $\\dfrac{1}{8}$인 등차수열이 있다. 첫 번째 시행에서 이 수열의 짝수 번째 항을 지우고, 두 번째 시행에서 첫 번째 시행 후 남은 수열의 짝수 번째 항을 지운다. 이와 같은 시행을 반복할 때, 여섯 번째 시행 후 남은 수열의 제$5$항은? [4.3점]",
    "choices": [
      "$36$",
      "$40$",
      "$44$",
      "$48$",
      "$52$"
    ],
    "answer": "①",
    "solution": "시행을 $1$번 할 때마다 첫째항 $4$는 그대로 남고 공차는 $2$배씩 커진다.\n따라서 $k$번째 시행 후 남은 수열은 첫째항이 $4$이고 공차가 $\\frac{1}{8} \\times 2^k$인 등차수열이다.\n여섯 번째 시행 후 남은 수열의 공차는\n$$d_6 = \\frac{1}{8} \\times 2^6 = \\frac{64}{8} = 8$$\n따라서 남은 수열의 제$5$항은\n$$4 + (5 - 1) \\times 8 = 4 + 32 = 36$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "반복 시행에 따른 등차수열의 공차 변화를 구하는 순수 문장제 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "매 시행 공차가 2배가 됨을 파악해 일반항에 대입하는 계산 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 번째 항 제거 시행이 공차를 $2$배씩 증가시키는 등비적 변화를 파악해야 한다.",
    "level": "중",
    "primaryMethod": "매 시행마다 첫째항은 유지되고 공차가 $2$배가 되므로 $6$회 후 공차 $2^6\\cdot\\frac{1}{8}=8$을 구해 제$5$항을 계산한다.",
    "decisiveStep": "$k$번째 시행 후 공차가 $d_k = 2^k d_0$임을 도출해 $d_6=8$을 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "항 제거 규칙과 공차"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열",
        "첫째항",
        "공차"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "규칙",
        "일반항"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$0 \\le x \\le 9$일 때, 방정식 $\\left|4\\sin\\dfrac{\\pi}{3}x\\right| = 3$을 만족시키는 실수 $x$의 개수는? [4.5점]",
    "choices": [
      "$6$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "①",
    "solution": "함수 $y = \\left|4\\sin\\frac{\\pi}{3}x\\right|$에서 $y = 4\\sin\\frac{\\pi}{3}x$의 주기는 $\\frac{2\\pi}{\\pi/3} = 6$이므로 절댓값을 씌운 함수의 주기는 $3$이다.\n구간 $[0,3]$에서 $\\sin\\dfrac{\\pi}{3}x$는 음이 아니므로 주어진 방정식은 $\\sin\\dfrac{\\pi}{3}x=\\dfrac34$와 같다. 이 사인함수는 $0<x<\\dfrac32$에서 $0$에서 $1$로 증가하고, $\\dfrac32<x<3$에서 $1$에서 $0$으로 감소하므로 각 구간에서 실근이 $1$개씩, 총 $2$개이다.\n구간 $[0, 9]$에는 주기 $3$인 구간이 정확히 $3$번 반복되고 경계점 $x = 0, 3, 6, 9$에서는 함숫값이 $0$이므로 구하는 실수 $x$의 개수는\n$$3 \\times 2 = 6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 사인방정식의 주어진 구간 내 실근 개수를 세는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_ABS_LINE_INTERSECTIONS",
      "domain": "[0, 9]",
      "elements": [
        "y = |4 sin(pi/3 * x)| 그래프 (0 <= x <= 9)",
        "직선 y = 3",
        "한 주기 [0, 3]당 4개 교점 및 총 12개 교점 표시"
      ],
      "reason": "주기 3마다 4개의 교점이 발생함을 [0, 9] 구간 그래프로 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값으로 반감된 주기와 한 주기당 교점 개수, 끝점 포함 여부를 정확히 세어야 한다.",
    "level": "중",
    "primaryMethod": "절댓값 사인함수의 주기 $3$과 한 주기당 실근 $4$개를 구한 뒤 구간 $[0, 9]$의 주기 수를 곱한다.",
    "decisiveStep": "$|4\\sin\\frac{\\pi}{3}x|$의 주기가 $3$이고 경계점 $0,3,6,9$가 근이 아님을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각방정식과 삼각부등식",
      "l3": "삼각방정식",
      "l4": "절댓값 삼각방정식 실근 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각방정식",
        "절댓값",
        "구간"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "주기",
        "그래프"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사3/q12-solution.svg",
    "solutionImageAlt": "가로좌표 0부터 9까지 같은 봉우리가 세 번 반복된다. 높이 3의 가로선을 올리고 내릴 때 각각 한 번씩 통과한다.",
    "solutionImageCaption": "높이 3의 수평선은 길이 3인 각 구간에서 접힌 사인 곡선과 두 점에서 만난다."
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_SUM",
    "conceptClusterKey": "H22-A-07-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$f(n) = 1 \\times n + 2 \\times (n - 1) + 3 \\times (n - 2) + \\cdots + n \\times 1$<br>$g(n) = 1 \\times 4 + 2 \\times 5 + 3 \\times 6 + \\cdots + n(n + 3)$<br>이라 할 때, 모든 자연수 $n$에 대하여 $g(n) - f(n) = a n(n + 1)(n + b)$이다. $\\dfrac{b}{a}$의 값은? (단, $a, b$는 상수이다.) [4.7점]",
    "choices": [
      "$36$",
      "$42$",
      "$48$",
      "$54$",
      "$60$"
    ],
    "answer": "③",
    "solution": "$f(n)$과 $g(n)$을 합의 기호 $\\sum$로 나타내면\n$$\\begin{aligned} f(n) &= \\sum_{k=1}^{n} k(n + 1 - k) = (n + 1)\\sum_{k=1}^{n} k - \\sum_{k=1}^{n} k^2 \\\\ &= \\frac{n(n + 1)^2}{2} - \\frac{n(n + 1)(2n + 1)}{6} = \\frac{n(n + 1)(n + 2)}{6} \\\\ g(n) &= \\sum_{k=1}^{n} k(k + 3) = \\sum_{k=1}^{n} k^2 + 3\\sum_{k=1}^{n} k \\\\ &= \\frac{n(n + 1)(2n + 1)}{6} + \\frac{3n(n + 1)}{2} = \\frac{n(n + 1)(2n + 10)}{6} \\end{aligned}$$\n따라서\n$$g(n) - f(n) = \\frac{n(n + 1)\\{(2n + 10) - (n + 2)\\}}{6} = \\frac{1}{6}n(n + 1)(n + 8)$$\n이므로 $a = \\frac{1}{6}$, $b = 8$이고, $\\frac{b}{a} = \\frac{8}{1/6} = 48$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 수열 합의 차를 시그마 공식으로 인수분해해 미정계수를 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 일반항 표현과 거듭제곱 합 공식 정리만으로 완결되는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수열 합을 시그마로 전환하고 $n(n+1)$로 공통인수 묶기를 정확히 해야 한다.",
    "level": "중",
    "primaryMethod": "$f(n), g(n)$을 $\\sum_{k=1}^n$으로 나타낸 뒤 자연수 거듭제곱 합 공식으로 정리해 계수를 비교한다.",
    "decisiveStep": "$g(n)-f(n)=\\frac{1}{6}n(n+1)(n+8)$로 인수분해해 $a=\\frac{1}{6}, b=8$을 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "두 수열 합의 차와 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열",
        "수열의합",
        "다항식"
      ],
      "goal": [
        "비",
        "값"
      ],
      "method": [
        "시그마",
        "인수분해"
      ],
      "condition": [
        "항등식"
      ]
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "그림과 같이 사각형 $\\mathrm{ABCD}$가 한 원에 내접하고 $\\overline{\\mathrm{AB}} = 3$, $\\overline{\\mathrm{AC}} = 10$, $\\overline{\\mathrm{AD}} = 9$, $\\angle\\mathrm{BAC} = \\angle\\mathrm{CAD}$일 때, 이 원의 반지름의 길이는? [4.8점]",
    "choices": [
      "$\\dfrac{3\\sqrt{73}}{8}$",
      "$\\dfrac{5\\sqrt{73}}{8}$",
      "$\\dfrac{3\\sqrt{73}}{4}$",
      "$\\dfrac{7\\sqrt{73}}{8}$",
      "$\\dfrac{5\\sqrt{73}}{4}$"
    ],
    "answer": "②",
    "solution": "$\\angle\\mathrm{BAC} = \\angle\\mathrm{CAD} = \\theta$라 하자. 같은 원에서 크기가 같은 원주각에 대한 현의 길이는 같으므로 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{CD}}$이다.\n두 삼각형 $\\mathrm{ABC}$와 $\\mathrm{ACD}$에 각각 코사인법칙을 적용하면\n$$\\begin{aligned} \\overline{\\mathrm{BC}}^2 &= 3^2 + 10^2 - 2 \\cdot 3 \\cdot 10 \\cos\\theta = 109 - 60\\cos\\theta \\\\ \\overline{\\mathrm{CD}}^2 &= 9^2 + 10^2 - 2 \\cdot 9 \\cdot 10 \\cos\\theta = 181 - 180\\cos\\theta \\end{aligned}$$\n$\\overline{\\mathrm{BC}}^2 = \\overline{\\mathrm{CD}}^2$이므로\n$$109 - 60\\cos\\theta = 181 - 180\\cos\\theta \\implies 120\\cos\\theta = 72 \\implies \\cos\\theta = \\frac{3}{5}$$\n따라서 $\\overline{\\mathrm{BC}} = \\sqrt{109 - 60 \\cdot \\frac{3}{5}} = \\sqrt{73}$이고, $\\sin\\theta = \\sqrt{1 - \\left(\\frac{3}{5}\\right)^2} = \\frac{4}{5}$이다.\n원 $O$는 삼각형 $\\mathrm{ABC}$의 외접원이므로 사인법칙에 의하여 반지름의 길이 $R$은\n$$2R = \\frac{\\overline{\\mathrm{BC}}}{\\sin\\theta} = \\frac{\\sqrt{73}}{4/5} = \\frac{5\\sqrt{73}}{4} \\implies R = \\frac{5\\sqrt{73}}{8}$$",
    "questionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_INSCRIBED_QUAD_ANGLE_BISECTOR",
      "domain": "[-10, 10]",
      "elements": [
        "원",
        "내접 사각형 ABCD",
        "대각선 AC=10",
        "AB=3, AD=9",
        "각 이등분 표식 ∠BAC = ∠CAD"
      ],
      "reason": "원본에 그림이 포함된 문항으로 원에 내접하는 사각형 ABCD와 대각선 AC, 같은 각 표식을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_INSCRIBED_QUAD_ANGLE_BISECTOR",
      "domain": "[-10, 10]",
      "elements": [
        "같은 현 표식 BC = CD",
        "△ABC 외접원 반지름 R 사인법칙 적용"
      ],
      "reason": "원주각 성질로 현 BC=CD임을 표시하고 △ABC에서 코사인·사인법칙을 적용함을 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 원주각에 대한 현의 길이가 같다는 성질과 코사인·사인법칙을 연결해야 한다.",
    "level": "상",
    "primaryMethod": "원주각이 같으므로 $\\overline{\\mathrm{BC}}=\\overline{\\mathrm{CD}}$임을 이용해 두 삼각형 코사인법칙으로 $\\cos\\theta=\\frac{3}{5}$을 구하고 사인법칙으로 $R$을 구한다.",
    "decisiveStep": "$\\angle\\mathrm{BAC}=\\angle\\mathrm{CAD}$에서 $\\overline{\\mathrm{BC}}=\\overline{\\mathrm{CD}}$를 이끌어내 연립하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "원 내접사각형과 각 이등분"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "원에내접하는사각형",
        "길이",
        "각"
      ],
      "goal": [
        "반지름"
      ],
      "method": [
        "원주각",
        "코사인법칙",
        "사인법칙"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": "",
    "image": "assets/images/26_효천고_1학기_기말_고2_대수_유사3/q14-problem.svg",
    "imageAlt": "원 위에 A, B, C, D를 순서대로 배치했다. AB, AC, AD는 각각 3, 10, 9이고 각 BAC와 각 CAD가 같다.",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사3/q14-solution.svg",
    "solutionImageAlt": "두 원주각에서 바라보는 현 BC와 CD에 같은 길이 표시를 해, 두 삼각형의 코사인법칙 식이 같은 값에 대응함을 보여 준다.",
    "solutionImageCaption": "같은 크기의 원주각이 바라보는 두 현 BC와 CD의 길이가 같다."
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$5\\sin A = 8\\sin B$, $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$인 삼각형 $\\mathrm{ABC}$의 외접원의 넓이는 $625\\pi$이다. 선분 $\\mathrm{BC}$를 $1 : 1$로 내분하는 점을 $\\mathrm{D}$라 할 때, $\\overline{\\mathrm{AD}}$의 길이는? [4.8점]",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$22$",
      "$24$"
    ],
    "answer": "②",
    "solution": "사인법칙에 의하여 $5a = 8b$이고, $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AC}}$이므로 $b = c$이다.\n즉 $b = c = 5k$, $a = 8k$ ($k > 0$)라 하자.\n점 $\\mathrm{D}$는 이등변삼각형 $\\mathrm{ABC}$의 밑변 $\\mathrm{BC}$의 중점이므로 $\\overline{\\mathrm{AD}} \\perp \\overline{\\mathrm{BC}}$이고 $\\overline{\\mathrm{BD}} = 4k$이다.\n직각삼각형 $\\mathrm{ABD}$에서 $\\overline{\\mathrm{AD}} = \\sqrt{(5k)^2 - (4k)^2} = 3k$이므로 $\\sin B = \\frac{3}{5}$이다.\n외접원의 넓이가 $625\\pi$이므로 외접원의 반지름의 길이는 $R = 25$이다.\n삼각형 $\\mathrm{ABC}$에서 사인법칙에 의하여\n$$\\frac{\\overline{\\mathrm{AC}}}{\\sin B} = 2R \\implies 5k = 50 \\cdot \\frac{3}{5} = 30 \\implies k = 6$$\n따라서 $\\overline{\\mathrm{AD}} = 3k = 18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이등변삼각형의 외접원 넓이와 사인 비율 조건으로 중선 길이를 구하는 순수 문장제 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "ISOSCELES_ALTITUDE_CIRCUMCIRCLE",
      "domain": "[-30, 30]",
      "elements": [
        "이등변삼각형 ABC (AB=AC=30, BC=48)",
        "밑변 BC의 중점 D와 수직 표식 AD⊥BC",
        "피타고라스 비 3:4:5"
      ],
      "reason": "이등변삼각형 꼭짓점에서 내린 중선 AD가 수직이등분선임을 도형으로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인 비율을 변의 비로 바꾸고 이등변삼각형 수선 성질과 사인법칙을 결합해야 한다.",
    "level": "상",
    "primaryMethod": "사인법칙으로 $a:b:c=8:5:5$를 구해 직각삼각형 $\\mathrm{ABD}$에서 $\\sin B=\\frac{3}{5}$을 얻고 외접원 반지름으로 $k=6$을 확정한다.",
    "decisiveStep": "이등변삼각형의 중선 $\\overline{\\mathrm{AD}}\\perp\\overline{\\mathrm{BC}}$에서 $\\sin B=\\frac{3}{5}$을 구해 사인법칙에 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "이등변삼각형 수선과 외접원"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "이등변삼각형",
        "넓이",
        "사인"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "사인법칙",
        "피타고라스정리"
      ],
      "condition": [
        "내분",
        "외접"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사3/q15-solution.svg",
    "solutionImageAlt": "D가 밑변의 중점이라 AD가 수직임을 표시한다. 왼쪽 직각삼각형의 세 변은 3k, 4k, 5k이다.",
    "solutionImageCaption": "이등변삼각형의 중선 AD가 높이이므로 빗변 5k와 밑변 4k로 높이 3k를 얻는다."
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "일반항이 $a_n = 2n + 3$인 등차수열 $\\{a_n\\}$에 대하여 집합 $A_k$ ($k = 1, 2, 3, \\cdots$)는 $A_1 = \\{5, 7, 9, 11, 13\\}$이고 다음 &lt;조건&gt;을 만족시킨다.<br><br>&lt;조건&gt;<br>ㄱ. 집합 $A_k$는 수열 $\\{a_n\\}$의 항들 중 $(2k + 3)$개의 연속한 항들을 원소로 하는 집합이다.<br>ㄴ. 집합 $A_{k+1}$의 가장 작은 원소는 집합 $A_k$의 가장 작은 원소보다 크다.<br>ㄷ. $n(A_k - A_{k+1}) = 3$<br><br>예를 들어 $A_2 = \\{11, 13, 15, 17, 19, 21, 23\\}$이다. $A_4 \\cap A_p \\ne \\varnothing$을 만족시키는 자연수 $p$의 값들의 합을 구한 것은? [4.9점]",
    "choices": [
      "$21$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "④",
    "solution": "집합 $A_k$의 가장 작은 원소의 항 번호를 $i_k$라 하면 $A_1$은 $a_1$부터 시작하므로 $i_1 = 1$이다.\n조건 ㄴ, ㄷ에 의하여 $A_{k+1}$의 가장 작은 원소는 $A_k$의 가장 작은 원소보다 $3$칸 뒤의 항이므로\n$$i_{k+1} = i_k + 3 \\implies i_k = 3k - 2$$\n조건 ㄱ에 의하여 $A_k$의 원소 개수는 $2k + 3$개이므로 마지막 원소의 항 번호는\n$$(3k - 2) + (2k + 3) - 1 = 5k$$\n즉 $A_k = \\{a_m \\mid 3k - 2 \\le m \\le 5k\\}$이다.\n$k = 4$일 때 $A_4$의 항 번호 범위는 $10 \\le m \\le 20$이다.\n$A_4 \\cap A_p \\ne \\varnothing$이려면 두 구간 $[10, 20]$과 $[3p - 2, 5p]$가 겹쳐야 하므로\n$$3p - 2 \\le 20 \\quad \\text{그리고} \\quad 5p \\ge 10 \\implies 2 \\le p \\le \\frac{22}{3}$$\n자연수 $p$는 $2, 3, 4, 5, 6, 7$이므로 그 합은\n$$2 + 3 + 4 + 5 + 6 + 7 = 27$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 연속한 항들로 이루어진 집합의 인덱스 구간 겹침을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "시작·끝 인덱스 일반항 도출과 부등식 연립만으로 완결되는 추론 문항이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차집합 원소 수 조건으로부터 집합 $A_k$의 시작·끝 항 번호를 일반화해 구간 교집합을 풀어야 한다.",
    "level": "상",
    "primaryMethod": "$n(A_k-A_{k+1})=3$에서 시작 인덱스 $3k-2$와 끝 인덱스 $5k$를 구한 뒤 구간 교집합 부등식을 푼다.",
    "decisiveStep": "$A_k$의 항 번호 구간이 $[3k-2, 5k]$임을 일반화해 교집합 부등식 $3p-2\\le 20, 5p\\ge 10$을 세우는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "수열 집합의 인덱스 일반화"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열",
        "일반항",
        "집합",
        "원소의개수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "일반항",
        "연립부등식"
      ],
      "condition": [
        "자연수",
        "교집합"
      ]
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$\\overline{\\mathrm{AB}} = 16$인 평행사변형 $\\mathrm{ABCD}$가 있다. 이 도형을 대각선 $\\mathrm{BD}$를 따라 접었을 때, 선분 $\\mathrm{AB}$가 옮겨진 선분과 선분 $\\mathrm{CD}$의 교점을 $\\mathrm{E}$라 하자. 삼각형 $\\mathrm{EBC}$의 넓이가 평행사변형 $\\mathrm{ABCD}$의 넓이의 $\\dfrac{1}{4}$이고, $\\overline{\\mathrm{CE}}$, $\\overline{\\mathrm{EB}}$, $\\overline{\\mathrm{BD}}$의 길이가 이 순서대로 등비수열을 이룰 때, 선분 $\\mathrm{AD}$의 길이를 구한 것은? [5점]",
    "choices": [
      "$6\\sqrt{3}$",
      "$7\\sqrt{3}$",
      "$13$",
      "$8\\sqrt{3}$",
      "$9\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "평행사변형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{CD}} = \\overline{\\mathrm{AB}} = 16$이다.\n두 평행선 $\\mathrm{AB}$, $\\mathrm{CD}$ 사이의 거리를 $h$라 하면 넓이 비 조건에 의하여\n$$\\frac{\\frac{1}{2}\\overline{\\mathrm{CE}} \\cdot h}{16h} = \\frac{1}{4} \\implies \\overline{\\mathrm{CE}} = 8$$\n따라서 $\\overline{\\mathrm{DE}} = 16 - 8 = 8$이다.\n대각선 $\\mathrm{BD}$를 따라 접었으므로 $\\angle\\mathrm{DBE} = \\angle\\mathrm{ABD}$이고, $\\mathrm{AB} \\parallel \\mathrm{DC}$의 엇각으로 $\\angle\\mathrm{BDE} = \\angle\\mathrm{ABD}$이므로 $\\angle\\mathrm{DBE} = \\angle\\mathrm{BDE}$이다.\n즉 $\\triangle\\mathrm{DBE}$는 $\\overline{\\mathrm{EB}} = \\overline{\\mathrm{DE}} = 8$인 이등변삼각형이다.\n$\\overline{\\mathrm{CE}}, \\overline{\\mathrm{EB}}, \\overline{\\mathrm{BD}}$가 순서대로 등비수열을 이루므로\n$$\\overline{\\mathrm{EB}}^2 = \\overline{\\mathrm{CE}} \\cdot \\overline{\\mathrm{BD}} \\implies 8^2 = 8 \\cdot \\overline{\\mathrm{BD}} \\implies \\overline{\\mathrm{BD}} = 8$$\n따라서 $\\triangle\\mathrm{DBE}$는 한 변이 $8$인 정삼각형이므로 $\\angle\\mathrm{ABD} = \\angle\\mathrm{BDE} = 60^\\circ$이다.\n삼각형 $\\mathrm{ABD}$에서 코사인법칙에 의하여\n$$\\overline{\\mathrm{AD}}^2 = 16^2 + 8^2 - 2 \\cdot 16 \\cdot 8 \\cos 60^\\circ = 256 + 64 - 128 = 192$$\n그러므로 $\\overline{\\mathrm{AD}} = \\sqrt{192} = 8\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "PARALLELOGRAM_FOLD_DIAGONAL_GEOM_SEQ",
      "domain": "[-10, 22]",
      "elements": [
        "평행사변형 ABCD (AB=16)",
        "대각선 BD를 접는 선으로 한 접기 도형",
        "변 CD 위 교점 E, 삼각형 EBC"
      ],
      "reason": "원본에 그림이 포함된 문항으로 평행사변형 ABCD를 대각선 BD로 접어 생긴 점 E와 삼각형 EBC를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "PARALLELOGRAM_FOLD_DIAGONAL_GEOM_SEQ",
      "domain": "[-10, 22]",
      "elements": [
        "이등변삼각형 △DBE (EB=DE=8) 및 BD=8 정삼각형 표식",
        "엇각 ∠ABD=∠BDE=60° 표식"
      ],
      "reason": "접기 대칭과 엇각으로 △DBE가 정삼각형임을 보이고 △ABD에 코사인법칙을 적용함을 시각화한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비, 접기 대칭과 엇각, 등비중항, 코사인법칙을 모두 연결하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "넓이 비로 $\\overline{\\mathrm{CE}}=\\overline{\\mathrm{DE}}=8$, 접기·엇각으로 $\\overline{\\mathrm{EB}}=8$, 등비중항으로 $\\overline{\\mathrm{BD}}=8$을 구한 뒤 $\\triangle\\mathrm{ABD}$에 코사인법칙을 쓴다.",
    "decisiveStep": "접기 대칭과 엇각으로 $\\overline{\\mathrm{EB}}=\\overline{\\mathrm{DE}}$를 찾고 등비중항으로 $\\overline{\\mathrm{BD}}$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "평행사변형 접기·등비중항·코사인법칙"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "평행사변형",
        "대각선",
        "접기",
        "등비수열"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "엇각",
        "등비중항",
        "코사인법칙"
      ],
      "condition": []
    },
    "hold": "",
    "image": "assets/images/26_효천고_1학기_기말_고2_대수_유사3/q17-problem.svg",
    "imageAlt": "점 A를 BD를 따라 접어 이동한 점이 A′이다. 접힌 변 BA′가 CD를 E에서 만나고, 넓이 비를 묻는 삼각형 EBC를 음영으로 표시한다. AB는 16이다.",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사3/q17-solution.svg",
    "solutionImageAlt": "E 양옆의 CE와 ED, 그리고 BE와 BD는 모두 같은 길이이다. 이 중 세 선분이 접는 선 옆의 정삼각형 BDE를 이룬다.",
    "solutionImageCaption": "넓이비로 CD의 절반을 얻고 접기의 각 대응과 등비조건으로 △BDE가 정삼각형이 됨을 표시한다."
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 3,
    "questionType": "단답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-06",
    "subUnitKey": "H22-A-06-SEQUENCE_BASIC",
    "conceptClusterKey": "H22-A-06-SEQUENCE_BASIC",
    "category": "수열",
    "tags": [
      "단답형",
      "수열"
    ],
    "content": "[단답형1]<br>제$2$항이 $12$이고 제$5$항이 $324$인 등비수열의 일반항을 구하시오. [3점]",
    "choices": [],
    "answer": "$a_n = 4 \\cdot 3^{n-1}$",
    "solution": "등비수열의 첫째항을 $a$, 공비를 $r$이라 하면 $a_2 = ar = 12$, $a_5 = ar^4 = 324$이다.\n$$r^3 = \\frac{a_5}{a_2} = \\frac{324}{12} = 27 \\implies r = 3$$\n$a \\cdot 3 = 12$이므로 $a = 4$이다.\n따라서 구하는 일반항은 $a_n = 4 \\cdot 3^{n-1}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 항이 주어진 등비수열의 일반항을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 항의 비로 공비를 구해 첫째항을 역산하는 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 항의 비로 공비를 구해 일반항을 세우는 기초 단답형 문항이다.",
    "level": "하",
    "primaryMethod": "$a_5/a_2 = r^3 = 27$로 공비 $r=3$과 첫째항 $a_1=4$를 구해 일반항을 작성한다.",
    "decisiveStep": "$r^3 = 27$에서 $r=3, a_1=4$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비수열의 일반항"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열"
      ],
      "goal": [
        "일반항"
      ],
      "method": [
        "일반항",
        "공비"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "points": 3,
    "questionType": "단답형",
    "layoutTag": "short",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-08",
    "subUnitKey": "H22-A-08-CORE",
    "conceptClusterKey": "H22-A-08-CORE",
    "category": "수열",
    "tags": [
      "단답형",
      "수열"
    ],
    "content": "[단답형2]<br>수열 $\\{a_n\\}$의 귀납적 정의가 $a_1 = 5$, $a_{n+1} = a_n + 4n$ ($n = 1, 2, 3, \\cdots$)일 때, 제$5$항을 구하시오. [3점]",
    "choices": [],
    "answer": "$45$",
    "solution": "점화식에 $n = 1, 2, 3, 4$를 차례로 대입하면\n$$\\begin{aligned} a_2 &= a_1 + 4(1) = 5 + 4 = 9 \\\\ a_3 &= a_2 + 4(2) = 9 + 8 = 17 \\\\ a_4 &= a_3 + 4(3) = 17 + 12 = 29 \\\\ a_5 &= a_4 + 4(4) = 29 + 16 = 45 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계차형 점화식에서 제5항의 값을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순차 대입 덧셈만으로 완결되는 순수 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "초기 조건과 점화식에 $n=1$부터 $4$까지 차례로 대입하면 바로 구해진다.",
    "level": "하",
    "primaryMethod": "점화식 $a_{n+1}=a_n+4n$에 $n=1,2,3,4$를 차례로 대입해 $a_5$를 구한다.",
    "decisiveStep": "$5+4+8+12+16=45$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "축차대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열",
        "귀납적정의",
        "첫째항"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "대입"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "[서술형1]<br>각 $\\theta$가 제$2$사분면의 각이고 $\\sin\\theta + \\cos\\theta = \\dfrac{1}{5}$일 때, $\\sin\\theta - \\cos\\theta$의 값을 풀이과정과 함께 서술하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{7}{5}$",
    "solution": "$\\sin\\theta + \\cos\\theta = \\frac{1}{5}$의 양변을 제곱하면\n$$\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\frac{1}{25}$$\n$\\sin^2\\theta + \\cos^2\\theta = 1$이므로\n$$1 + 2\\sin\\theta\\cos\\theta = \\frac{1}{25} \\implies 2\\sin\\theta\\cos\\theta = -\\frac{24}{25}$$\n따라서\n$$(\\sin\\theta - \\cos\\theta)^2 = 1 - 2\\sin\\theta\\cos\\theta = 1 - \\left(-\\frac{24}{25}\\right) = \\frac{49}{25}$$\n각 $\\theta$가 제$2$사분면의 각이므로 $\\sin\\theta > 0$, $\\cos\\theta < 0$이고, 따라서 $\\sin\\theta - \\cos\\theta > 0$이다.\n그러므로 $\\sin\\theta - \\cos\\theta = \\frac{7}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 합 조건과 사분면 부호로 차의 값을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 제2사분면 부호 판정만으로 완결되는 서술형 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈공식 변형 후 사분면 부호 근거를 명확히 서술해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변 제곱으로 $2\\sin\\theta\\cos\\theta=-\\frac{24}{25}$를 구해 $(\\sin\\theta-\\cos\\theta)^2$을 계산하고 제$2$사분면 부호로 양수 제곱근을 택한다.",
    "decisiveStep": "제$2$사분면에서 $\\sin\\theta>0, \\cos\\theta<0$이므로 $\\sin\\theta-\\cos\\theta>0$임을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수 곱셈공식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "사인",
        "코사인",
        "사분면"
      ],
      "goal": [
        "차",
        "값"
      ],
      "method": [
        "곱셈공식",
        "삼각함수의상호관계"
      ],
      "condition": [
        "부호"
      ]
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "[서술형2]<br>반지름의 길이가 $6$인 부채꼴의 둘레의 길이를 $k$, 넓이를 $S$라 할 때, $k + S = 36$이다. 이 부채꼴의 중심각의 크기를 $\\theta$라 할 때, $\\theta$의 값을 풀이과정과 함께 서술하시오. [6점]",
    "choices": [],
    "answer": "$1$",
    "solution": "부채꼴의 반지름의 길이가 $r = 6$, 중심각의 크기가 $\\theta$ ($0 < \\theta < 2\\pi$)이므로 호의 길이는 $l = 6\\theta$이다.\n따라서 둘레의 길이 $k$와 넓이 $S$는\n$$\\begin{aligned} k &= 2r + l = 12 + 6\\theta \\\\ S &= \\frac{1}{2}r^2\\theta = \\frac{1}{2} \\cdot 6^2 \\cdot \\theta = 18\\theta \\end{aligned}$$\n$k + S = 36$이므로\n$$(12 + 6\\theta) + 18\\theta = 36 \\implies 24\\theta = 24 \\implies \\theta = 1$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 둘레와 넓이의 합 조건으로 중심각을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "호도법 둘레·넓이 공식을 $\\theta$에 관한 일차방정식으로 푸는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법 둘레 공식($2r+r\\theta$)과 넓이 공식($\\frac{1}{2}r^2\\theta$)을 연립해 중심각을 구하는 서술형이다.",
    "level": "중",
    "primaryMethod": "둘레 $k=12+6\\theta$와 넓이 $S=18\\theta$를 합 조건 $k+S=36$에 대입해 일차방정식을 푼다.",
    "decisiveStep": "$k=2r+r\\theta$에서 양쪽 반지름 $2r=12$를 빠뜨리지 않고 세우는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "부채꼴의 둘레와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "반지름",
        "둘레",
        "넓이"
      ],
      "goal": [
        "중심각"
      ],
      "method": [
        "호도법",
        "일차방정식"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "[서술형3]<br>그림과 같은 평행사변형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{BC}} = 8$, $\\overline{\\mathrm{CD}} = 5$, $\\overline{\\mathrm{BD}} = 7$일 때, 두 대각선 $\\mathrm{AC}$와 $\\mathrm{BD}$의 교점을 $\\mathrm{O}$라 하자. 삼각형 $\\mathrm{OCD}$의 외접원의 반지름의 길이를 풀이과정과 함께 서술하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{7\\sqrt{43}}{16}$",
    "solution": "삼각형 $\\mathrm{BCD}$에서 코사인법칙에 의하여 $\\theta = \\angle\\mathrm{BDC}$라 하면\n$$\\cos\\theta = \\frac{\\overline{\\mathrm{BD}}^2 + \\overline{\\mathrm{CD}}^2 - \\overline{\\mathrm{BC}}^2}{2\\overline{\\mathrm{BD}} \\cdot \\overline{\\mathrm{CD}}} = \\frac{7^2 + 5^2 - 8^2}{2 \\cdot 7 \\cdot 5} = \\frac{10}{70} = \\frac{1}{7}$$\n$0 < \\theta < \\pi$이므로 $\\sin\\theta = \\sqrt{1 - \\left(\\frac{1}{7}\\right)^2} = \\frac{4\\sqrt{3}}{7}$이다.\n평행사변형의 두 대각선은 서로 다른 것을 이등분하므로 $\\overline{\\mathrm{OD}} = \\frac{1}{2}\\overline{\\mathrm{BD}} = \\frac{7}{2}$이다.\n삼각형 $\\mathrm{OCD}$에서 코사인법칙에 의하여\n$$\\begin{aligned} \\overline{\\mathrm{OC}}^2 &= \\overline{\\mathrm{OD}}^2 + \\overline{\\mathrm{CD}}^2 - 2\\overline{\\mathrm{OD}} \\cdot \\overline{\\mathrm{CD}}\\cos\\theta \\\\ &= \\left(\\frac{7}{2}\\right)^2 + 5^2 - 2 \\cdot \\frac{7}{2} \\cdot 5 \\cdot \\frac{1}{7} \\\\ &= \\frac{49}{4} + 25 - 5 = \\frac{129}{4} \\end{aligned}$$\n따라서 $\\overline{\\mathrm{OC}} = \\frac{\\sqrt{129}}{2}$이다.\n삼각형 $\\mathrm{OCD}$의 외접원의 반지름의 길이를 $R$이라 하면 사인법칙에 의하여\n$$2R = \\frac{\\overline{\\mathrm{OC}}}{\\sin\\theta} = \\frac{\\sqrt{129}/2}{4\\sqrt{3}/7} = \\frac{7\\sqrt{43}}{8} \\implies R = \\frac{7\\sqrt{43}}{16}$$",
    "questionPlan": {
      "status": "ADD",
      "kind": "PARALLELOGRAM_DIAGONAL_CIRCUMRADIUS",
      "domain": "[-8, 12]",
      "elements": [
        "평행사변형 ABCD",
        "BC=8, CD=5, 대각선 BD=7",
        "두 대각선 AC, BD의 교점 O"
      ],
      "reason": "원본에 그림이 포함된 문항으로 세 변 길이가 주어진 평행사변형과 대각선 교점 O를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "PARALLELOGRAM_DIAGONAL_CIRCUMRADIUS",
      "domain": "[-8, 12]",
      "elements": [
        "OD = 7/2 표식",
        "삼각형 OCD와 각 θ=∠BDC 표시"
      ],
      "reason": "대각선 이등분 성질로 OD=7/2임을 표시하고 △OCD에서 코사인·사인법칙을 적용함을 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인법칙 2회와 사인법칙 1회를 정확히 연결해야 하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\triangle\\mathrm{BCD}$에서 코사인법칙으로 $\\cos(\\angle\\mathrm{BDC})=\\frac{1}{7}$과 $\\sin(\\angle\\mathrm{BDC})$를 구하고, $\\overline{\\mathrm{OD}}=\\frac{7}{2}$인 $\\triangle\\mathrm{OCD}$에 코사인·사인법칙을 적용한다.",
    "decisiveStep": "평행사변형 대각선 이등분으로 $\\overline{\\mathrm{OD}}=\\frac{7}{2}$을 구해 $\\overline{\\mathrm{OC}}$와 외접원 반지름 $R$을 연쇄 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "평행사변형 대각선과 외접원"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "평행사변형",
        "대각선",
        "길이",
        "교점"
      ],
      "goal": [
        "반지름"
      ],
      "method": [
        "코사인법칙",
        "사인법칙"
      ],
      "condition": [
        "외접"
      ]
    },
    "hold": "",
    "image": "assets/images/26_효천고_1학기_기말_고2_대수_유사3/q22-problem.svg",
    "imageAlt": "평행사변형에서 대각선 AC와 BD는 O에서 만난다. BC, CD, BD는 각각 8, 5, 7이며, 삼각형 OCD를 음영으로 표시한다.",
    "solutionImage": "assets/images/26_효천고_1학기_기말_고2_대수_유사3/q22-solution.svg",
    "solutionImageAlt": "O를 기준으로 BO와 OD를 같은 눈금으로 표시했다. OD 길이는 7/2이다. 원은 O, C, D를 지난다.",
    "solutionImageCaption": "대각선 BD의 절반인 OD와, 삼각형 OCD의 외접원을 표시한다."
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-08",
    "subUnitKey": "H22-A-08-CORE",
    "conceptClusterKey": "H22-A-08-CORE",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "[서술형4]<br>첫째항이 자연수인 수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여<br>$a_{n+1} = \\begin{cases} \\dfrac{1}{3}a_n & (a_n\\text{이 } 3\\text{의 배수인 경우}) \\\\ a_n + 2 & (a_n\\text{이 } 3\\text{의 배수가 아닌 경우}) \\end{cases}$<br>를 만족시킬 때, $a_2 + a_3 = 28$이 되도록 하는 모든 $a_1$의 값의 합을 풀이과정과 함께 서술하시오. [7점]",
    "choices": [],
    "answer": "$132$",
    "solution": "$a_2$가 $3$의 배수인지 여부에 따라 $a_3$을 나누어 구한다.\n\n1. $a_2$가 $3$의 배수인 경우: $a_3 = \\frac{1}{3}a_2$\n$$a_2 + \\frac{1}{3}a_2 = \\frac{4}{3}a_2 = 28 \\implies a_2 = 21$$\n($a_2 = 21$은 $3$의 배수이므로 성립한다.)\n이제 $a_2 = 21$을 만드는 자연수 $a_1$을 구하면:\n- $a_1$이 $3$의 배수일 때: $\\frac{1}{3}a_1 = 21 \\implies a_1 = 63$ ($3$의 배수, 가능)\n- $a_1$이 $3$의 배수가 아닐 때: $a_1 + 2 = 21 \\implies a_1 = 19$ ($3$의 배수 아님, 가능)\n\n2. $a_2$가 $3$의 배수가 아닌 경우: $a_3 = a_2 + 2$\n$$a_2 + (a_2 + 2) = 2a_2 + 2 = 28 \\implies a_2 = 13$$\n($a_2 = 13$은 $3$의 배수가 아니므로 성립한다.)\n이제 $a_2 = 13$을 만드는 자연수 $a_1$을 구하면:\n- $a_1$이 $3$의 배수일 때: $\\frac{1}{3}a_1 = 13 \\implies a_1 = 39$ ($3$의 배수, 가능)\n- $a_1$이 $3$의 배수가 아닐 때: $a_1 + 2 = 13 \\implies a_1 = 11$ ($3$의 배수 아님, 가능)\n\n따라서 조건을 만족시키는 모든 $a_1$은 $11, 19, 39, 63$이므로 그 합은\n$$11 + 19 + 39 + 63 = 132$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부 점화식에서 두 번째·세 번째 항의 합 조건으로 첫째항을 역추적하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3의 배수 여부에 따른 4가지 경우 분류 역산만으로 완결되는 서술형 문항이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_2$와 $a_1$ 두 단계에 걸쳐 $3$의 배수 조건 위배 여부를 모두 점검해야 하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "$a_2$의 $3$의 배수 여부로 $a_2=21, 13$을 각각 구하고, 다시 $a_1$의 $3$의 배수 여부로 $4$개 해를 모두 찾는다.",
    "decisiveStep": "$a_2=21$과 $a_2=13$에서 각각 $a_1$의 $3$의 배수 조건을 검증해 $11, 19, 39, 63$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "조건부 점화식 경우 분류 역추적"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열",
        "귀납적정의",
        "자연수",
        "배수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "경우분류",
        "수형도"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  }
];
