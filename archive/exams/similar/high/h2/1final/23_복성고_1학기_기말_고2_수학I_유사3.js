window.examTitle = "23_복성고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "23_복성고_1학기_기말_고2_수학I_유사3";
window.examMeta = {
  "stem": "23_복성고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/23_복성고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "generatedAt": "2026-12-02"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": 1,
    "displayNo": 1,
    "sourceOrdinal": 1,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "수학I-삼각함수",
    "tags": [
      "사인함수",
      "최댓값과 최솟값"
    ],
    "content": "함수 $y = 4\\sin(3x - 2) - 5$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $2M - m$의 값은?",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "④",
    "solution": "$-1 \\le \\sin(3x - 2) \\le 1$이므로 $-9 \\le 4\\sin(3x - 2) - 5 \\le -1$이다.\n따라서 $M = -1$, $m = -9$이므로 $2M - m = 2(-1) - (-9) = 7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수의 최댓값과 최솟값을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치역 범위 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 사인함수의 최댓값·최솟값으로부터 일차결합을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "$-1 \\le \\sin(3x-2) \\le 1$을 이용해 최댓값 $M$과 최솟값 $m$을 구한다.",
    "decisiveStep": "$M=-1, m=-9$를 구해 $2M-m=7$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "사인함수의 그래프",
      "l4": "최댓값과 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "최댓값",
        "최솟값"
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": "H15-M1-08-SEQUENCE_TERM",
    "category": "수학I-수열",
    "tags": [
      "점화식"
    ],
    "content": "수열 $\\{a_n\\}$이 $a_1 = 3$, $a_{n+1} = a_n + 3n - 1$ ($n = 1, 2, 3, \\cdots$)으로 정의될 때, $a_5$의 값은?",
    "choices": [
      "$23$",
      "$25$",
      "$27$",
      "$29$",
      "$31$"
    ],
    "answer": "④",
    "solution": "점화식에 $n = 1, 2, 3, 4$를 차례로 대입하면\n$a_2 = 3 + 2 = 5$, $a_3 = 5 + 5 = 10$, $a_4 = 10 + 8 = 18$, $a_5 = 18 + 11 = 29$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "계차형 점화식의 순차 대입 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4회 덧셈만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점화식에 자연수를 차례로 대입해 제5항을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "점화식에 $n=1, 2, 3, 4$를 차례로 대입해 $a_5$를 구한다.",
    "decisiveStep": "$a_2=5, a_3=10, a_4=18, a_5=29$를 순차 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "항의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "귀납적정의",
        "수열"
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
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "등차수열",
      "부등식"
    ],
    "content": "첫째항이 $-38$, 공차가 $4$인 등차수열에서 처음으로 양수가 되는 항은?",
    "choices": [
      "제$11$항",
      "제$12$항",
      "제$13$항",
      "제$14$항",
      "제$15$항"
    ],
    "answer": "①",
    "solution": "일반항은 $a_n = -38 + 4(n - 1) = 4n - 42$이다.\n$4n - 42 > 0$에서 $n > 10.5$이므로 처음으로 양수가 되는 항은 제$11$항이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 일반항의 일차부등식을 푸는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 첫째항에서 시작해 최초로 양수가 되는 항을 찾는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "일반항 $a_n = 4n - 42$를 세워 $a_n > 0$인 최소 자연수 $n$을 구한다.",
    "decisiveStep": "$n > 10.5$에서 최소 자연수 $n=11$을 선택하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "부등식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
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
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수학I-수열",
    "tags": [
      "시그마",
      "선형성"
    ],
    "content": "두 수열 $\\{a_n\\}, \\{b_n\\}$에 대하여\n$$\\sum_{k=1}^{10} (a_k + 2b_k) = 27, \\quad \\sum_{k=1}^{10} \\left(b_k + \\frac{1}{2}\\right) = 14$$\n일 때, $\\displaystyle\\sum_{k=1}^{10} a_k$의 값은?",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "두 번째 식에서 $\\displaystyle\\sum_{k=1}^{10} b_k + 5 = 14 \\implies \\sum_{k=1}^{10} b_k = 9$이다.\n이를 첫 번째 식에 대입하면 $\\displaystyle\\sum_{k=1}^{10} a_k + 2(9) = 27$이므로 $\\displaystyle\\sum_{k=1}^{10} a_k = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 선형성을 이용한 연립 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상수항 분리와 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시그마의 상수항 분리와 선형성을 확인하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "두 번째 식에서 $\\sum b_k = 9$를 먼저 구한 뒤 첫 번째 식에 대입한다.",
    "decisiveStep": "$\\sum_{k=1}^{10} \\frac{1}{2} = 5$를 분리해 $\\sum b_k = 9$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호 Σ",
      "l4": "성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "시그마",
        "등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "시그마"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "삼각형의 넓이"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $b = 10$, $A = 120^\\circ$이고 삼각형 $\\mathrm{ABC}$의 넓이가 $15\\sqrt{3}$일 때, $c$의 값은? (단, $b = \\overline{\\mathrm{CA}}$, $c = \\overline{\\mathrm{AB}}$이다.)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "삼각형의 넓이 공식에 의하여\n$$\\frac{1}{2} \\cdot 10 \\cdot c \\cdot \\sin 120^\\circ = 15\\sqrt{3} \\implies 5c \\cdot \\frac{\\sqrt{3}}{2} = 15\\sqrt{3} \\implies c = 6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 넓이 공식에서 미지의 한 변을 역산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차방정식 1회 풀이로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이에서 나머지 한 변의 길이를 역산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "넓이 공식 $\\frac{1}{2}bc\\sin A = 15\\sqrt{3}$에 값을 대입해 $c$를 구한다.",
    "decisiveStep": "$\\frac{5\\sqrt{3}}{2}c = 15\\sqrt{3}$에서 $c=6$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "변의 길이 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "넓이",
        "각"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "image": "assets/images/23_복성고_1학기_기말_고2_수학I_유사3/q06-problem.svg",
    "imageAlt": "최댓값 7, 최솟값 -1인 코사인 곡선의 한 주기 개형을 보인다.",
    "imageCaption": "최댓값 7, 최솟값 -1인 코사인 곡선의 한 주기 개형을 보인다.",
    "imageSize": "full",
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "수학I-삼각함수",
    "tags": [
      "코사인함수",
      "주기"
    ],
    "content": "세 상수 $a, b, c$ ($a > 0, b > 0$)에 대하여 함수 $y = a\\cos bx + c$의 그래프가 그림과 같이 최댓값이 $7$, 최솟값이 $-1$, 주기가 $\\dfrac{\\pi}{2}$일 때, $abc$의 값은?",
    "choices": [
      "$44$",
      "$48$",
      "$52$",
      "$56$",
      "$60$"
    ],
    "answer": "②",
    "solution": "최댓값이 $7$, 최솟값이 $-1$이고 $a > 0$이므로\n$$a = \\frac{7 - (-1)}{2} = 4, \\quad c = \\frac{7 + (-1)}{2} = 3$$\n주기가 $\\dfrac{2\\pi}{b} = \\dfrac{\\pi}{2}$ ($b > 0$)이므로 $b = 4$이다.\n따라서 $abc = 4 \\times 4 \\times 3 = 48$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "최댓값 7, 최솟값 -1, 주기 π/2를 갖는 코사인함수 그래프 도해가 필요하다.",
      "geometry": {
        "type": "trig_graph",
        "fn": "4*cos(4*x)+3",
        "max": 7,
        "min": -1,
        "period": "pi/2"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "최대·최소·주기 공식 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인 그래프의 최대·최소·주기에서 미정계수를 구하는 문항이다.",
    "level": "중하",
    "primaryMethod": "최댓값·최솟값으로 $a=4, c=3$을 구하고 주기 $\\frac{2\\pi}{b}=\\frac{\\pi}{2}$로 $b=4$를 구한다.",
    "decisiveStep": "$a=4, b=4, c=3$을 곱해 $48$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "코사인함수의 그래프",
      "l4": "최대·최소·주기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "그래프"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "주기",
        "최댓값",
        "최솟값"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수학I-수열",
    "tags": [
      "수열의 합과 일반항"
    ],
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. 모든 자연수 $n$에 대하여 $S_n = 3n^2 + kn$이고 $a_4 = 29$일 때, $a_1$의 값은? (단, $k$는 상수이다.)",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "$a_4 = S_4 - S_3 = (48 + 4k) - (27 + 3k) = 21 + k$이다.\n$21 + k = 29$에서 $k = 8$이므로 $a_1 = S_1 = 3(1)^2 + 8(1) = 11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n$에서 미정계수 $k$를 구해 첫째항을 찾는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_4 - S_3$ 계산과 대입으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4항 조건으로 $S_n$의 계수를 구해 첫째항을 찾는 문항이다.",
    "level": "중하",
    "primaryMethod": "$a_4 = S_4 - S_3$으로 상수 $k=8$을 구한 뒤 $a_1 = S_1$을 계산한다.",
    "decisiveStep": "$21 + k = 29$에서 $k=8$을 구해 $a_1=11$을 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "수학I-삼각함수",
    "tags": [
      "삼각함수의 값",
      "각 변환"
    ],
    "content": "다음 중 $\\sin\\dfrac{\\pi}{6}$의 값과 같은 것은?",
    "choices": [
      "$\\sin\\dfrac{7\\pi}{6}$",
      "$\\cos\\dfrac{2\\pi}{3}$",
      "$\\cos\\dfrac{5\\pi}{3}$",
      "$\\sin\\dfrac{2\\pi}{3}$",
      "$\\cos\\dfrac{5\\pi}{6}$"
    ],
    "answer": "③",
    "solution": "$\\sin\\dfrac{\\pi}{6} = \\dfrac{1}{2}$이다.\n각 선지를 계산하면 $\\cos\\dfrac{5\\pi}{3} = \\cos\\left(2\\pi - \\dfrac{\\pi}{3}\\right) = \\cos\\dfrac{\\pi}{3} = \\dfrac{1}{2}$이므로 값이 같다.\n(나머지는 $-\\dfrac{1}{2}, -\\dfrac{1}{2}, \\dfrac{\\sqrt{3}}{2}, -\\dfrac{\\sqrt{3}}{2}$이다.)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "특수각의 삼각함수 값을 비교하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환 1회로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특수각의 삼각함수 값과 부호를 비교하는 문항이다.",
    "level": "중하",
    "primaryMethod": "$\\sin\\frac{\\pi}{6} = \\frac{1}{2}$과 같은 값을 갖는 사분면 각을 찾는다.",
    "decisiveStep": "$\\cos\\frac{5\\pi}{3} = \\cos\\frac{\\pi}{3} = \\frac{1}{2}$임을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "각"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각함수의성질"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "등차중항",
      "등비중항"
    ],
    "content": "$0$이 아닌 두 실수 $a, b$가 다음 조건을 만족시킬 때, $a + b$의 값은?\n\n(가) 세 수 $a, a + 3b, ab$는 이 순서대로 등차수열을 이룬다.\n(나) 세 수 $a^2, ab, 2b$는 이 순서대로 등비수열을 이룬다.",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "조건 (나)에서 등비중항에 의하여 $(ab)^2 = a^2 \\cdot 2b$이다. $a \\ne 0$, $b \\ne 0$이므로 양변을 $a^2 b$로 나누면 $b = 2$이다.\n조건 (가)에서 등차중항에 의하여 $2(a + 3b) = a + ab$이므로 $b = 2$를 대입하면\n$$2(a + 6) = a + 2a \\implies 2a + 12 = 3a \\implies a = 12$$\n따라서 $a + b = 12 + 2 = 14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항과 등비중항 조건을 연립하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차항 소거와 일차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차중항과 등비중항을 연립해 두 실수의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "등비중항 조건에서 $b=2$를 먼저 구한 뒤 등차중항 식에 대입해 $a=12$를 찾는다.",
    "decisiveStep": "$a^2 b^2 = 2a^2 b$에서 $a \\ne 0, b \\ne 0$으로 약분해 $b=2$를 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차중항과 등비중항",
      "l4": "연립방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열",
        "등비수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "등차중항",
        "등비중항"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "사인법칙",
      "코사인법칙",
      "삼각형의 모양"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $2\\cos A\\sin B = \\sin C$가 성립할 때, 삼각형 $\\mathrm{ABC}$는 어떤 삼각형인가?",
    "choices": [
      "$a = b$인 이등변삼각형",
      "정삼각형",
      "$b = c$인 이등변삼각형",
      "$A = 90^\\circ$인 직각삼각형",
      "$C = 90^\\circ$인 직각삼각형"
    ],
    "answer": "①",
    "solution": "사인법칙에 의하여 $\\sin B = \\dfrac{b}{2R}$, $\\sin C = \\dfrac{c}{2R}$이고, 코사인법칙에 의하여 $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$이므로 대입하면\n$$2 \\cdot \\frac{b^2 + c^2 - a^2}{2bc} \\cdot \\frac{b}{2R} = \\frac{c}{2R} \\implies b^2 + c^2 - a^2 = c^2 \\implies a^2 = b^2$$\n$a > 0, b > 0$이므로 $a = b$인 이등변삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 등식을 사인·코사인법칙으로 변의 관계로 바꾸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "법칙 대입과 식 정리만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인법칙과 코사인법칙을 결합해 이등변삼각형을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "사인법칙과 코사인법칙으로 모든 각을 세 변 $a, b, c$의 식으로 치환해 정리한다.",
    "decisiveStep": "$b^2 + c^2 - a^2 = c^2$에서 $a=b$를 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "삼각형의 모양 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "등식"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "사인법칙",
        "코사인법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "코사인법칙",
      "사인법칙",
      "외접원"
    ],
    "content": "삼각형 $\\mathrm{ABC}$에서 $a = 7$, $b = 8$, $c = 9$일 때, 외접원의 반지름의 길이는?",
    "choices": [
      "$\\dfrac{15\\sqrt{5}}{10}$",
      "$\\dfrac{17\\sqrt{5}}{10}$",
      "$\\dfrac{19\\sqrt{5}}{10}$",
      "$\\dfrac{21\\sqrt{5}}{10}$",
      "$\\dfrac{23\\sqrt{5}}{10}$"
    ],
    "answer": "④",
    "solution": "코사인법칙에 의하여\n$$\\cos A = \\frac{8^2 + 9^2 - 7^2}{2 \\cdot 8 \\cdot 9} = \\frac{96}{144} = \\frac{2}{3}$$\n$0 < A < \\pi$이므로 $\\sin A = \\sqrt{1 - \\left(\\dfrac{2}{3}\\right)^2} = \\dfrac{\\sqrt{5}}{3}$이다.\n따라서 사인법칙에 의해 외접원의 반지름 $R$은\n$$R = \\frac{a}{2\\sin A} = \\frac{7}{2 \\cdot \\frac{\\sqrt{5}}{3}} = \\frac{21}{2\\sqrt{5}} = \\frac{21\\sqrt{5}}{10}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 변이 주어진 삼각형에서 외접원 반지름을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙 후 사인법칙 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변의 길이로부터 코사인·사인법칙을 연쇄 적용해 외접원 반지름을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "코사인법칙으로 $\\cos A = \\frac{2}{3}$와 $\\sin A = \\frac{\\sqrt{5}}{3}$을 구한 뒤 사인법칙으로 $R$을 구한다.",
    "decisiveStep": "$\\sin A = \\frac{\\sqrt{5}}{3}$을 사인법칙에 대입해 $\\frac{21\\sqrt{5}}{10}$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙과 사인법칙",
      "l4": "외접원의 반지름"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "길이"
      ],
      "goal": [
        "반지름"
      ],
      "method": [
        "코사인법칙",
        "사인법칙"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "등비수열의 합",
      "부분합"
    ],
    "content": "첫째항부터 제$3$항까지의 합이 $5$이고, 첫째항부터 제$6$항까지의 합이 $140$인 등비수열의 첫째항부터 제$9$항까지의 합은?",
    "choices": [
      "$3775$",
      "$3785$",
      "$3795$",
      "$3805$",
      "$3815$"
    ],
    "answer": "②",
    "solution": "공비를 $r$이라 하면 $r = 1$일 때 $S_6 = 2S_3 = 10 \\ne 140$이므로 $r \\ne 1$이다.\n$S_6 = S_3(1 + r^3)$이므로 $140 = 5(1 + r^3) \\implies 1 + r^3 = 28 \\implies r^3 = 27$이다.\n따라서\n$$S_9 = S_3(1 + r^3 + r^6) = 5(1 + 27 + 729) = 5 \\times 757 = 3785$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열의 3항 단위 부분합 $S_3, S_6, S_9$ 관계를 이용하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간합 인수분해와 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등비수열의 $S_3, S_6$으로부터 $S_9$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$S_6 = S_3(1+r^3)$에서 $r^3 = 27$을 구하고 $S_9 = S_3(1+r^3+r^6)$에 대입한다.",
    "decisiveStep": "$r^3 = 27$을 이용해 $5(1+27+729) = 3785$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "부분합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열",
        "수열의합"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "수열의합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수학I-수열",
    "tags": [
      "시그마",
      "자연수의 거듭제곱의 합"
    ],
    "content": "$1 \\cdot 4 + 2 \\cdot 7 + 3 \\cdot 10 + \\cdots + 10 \\cdot 31$의 값은?",
    "choices": [
      "$1195$",
      "$1210$",
      "$1225$",
      "$1240$",
      "$1255$"
    ],
    "answer": "②",
    "solution": "제$k$항은 $k(3k + 1) = 3k^2 + k$이므로 구하는 합은\n$$\\sum_{k=1}^{10} (3k^2 + k) = 3 \\sum_{k=1}^{10} k^2 + \\sum_{k=1}^{10} k = 3 \\times 385 + 55 = 1155 + 55 = 1210$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수열의 나열에서 일반항 $k(3k+1)$을 찾아 시그마 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱 합 공식 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱의 꼴로 나열된 수열의 일반항을 세워 시그마로 합산하는 문항이다.",
    "level": "중",
    "primaryMethod": "제$k$항을 $k(3k+1)$로 세워 $\\sum k^2$과 $\\sum k$ 공식을 적용한다.",
    "decisiveStep": "$3 \\times 385 + 55 = 1210$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "자연수 거듭제곱의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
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
        "합"
      ],
      "method": [
        "시그마",
        "거듭제곱합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "image": "assets/images/23_복성고_1학기_기말_고2_수학I_유사3/q14-problem.svg",
    "imageAlt": "원에 내접하는 사각형 ABCD이며 AB=2, BC=4, CD=6, DA=4이다.",
    "imageCaption": "원에 내접하는 사각형 ABCD이며 AB=2, BC=4, CD=6, DA=4이다.",
    "imageSize": "full",
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "원에 내접하는 사각형",
      "코사인법칙"
    ],
    "content": "그림과 같이 원에 내접하는 사각형 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = 2$, $\\overline{\\mathrm{BC}} = 4$, $\\overline{\\mathrm{CD}} = 6$, $\\overline{\\mathrm{DA}} = 4$일 때, 사각형 $\\mathrm{ABCD}$의 넓이는?",
    "choices": [
      "$4\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$8\\sqrt{3}$",
      "$10\\sqrt{3}$",
      "$12\\sqrt{3}$"
    ],
    "answer": "③",
    "solution": "대각선 $\\overline{\\mathrm{AC}}$를 긋고 $\\angle \\mathrm{ABC} = \\theta$라 하면 원에 내접하므로 $\\angle \\mathrm{ADC} = \\pi - \\theta$이다.\n코사인법칙에 의하여\n$$\\overline{\\mathrm{AC}}^2 = 2^2 + 4^2 - 2 \\cdot 2 \\cdot 4 \\cos\\theta = 20 - 16\\cos\\theta$$\n$$\\overline{\\mathrm{AC}}^2 = 6^2 + 4^2 - 2 \\cdot 6 \\cdot 4 \\cos(\\pi - \\theta) = 52 + 48\\cos\\theta$$\n연립하면 $64\\cos\\theta = -32 \\implies \\cos\\theta = -\\dfrac{1}{2}$이고 $\\sin\\theta = \\dfrac{\\sqrt{3}}{2}$이다.\n따라서 사각형 $\\mathrm{ABCD}$의 넓이는\n$$S = \\left(\\frac{1}{2} \\cdot 2 \\cdot 4 + \\frac{1}{2} \\cdot 6 \\cdot 4\\right)\\sin\\theta = 16 \\times \\frac{\\sqrt{3}}{2} = 8\\sqrt{3}$$",
    "questionPlan": {
      "status": "ADD",
      "reason": "원에 내접하는 사각형 ABCD와 네 변의 길이(2, 4, 6, 4)를 나타내는 도형이 필요하다.",
      "geometry": {
        "type": "inscribed_quadrilateral",
        "sides": {
          "AB": 2,
          "BC": 4,
          "CD": 6,
          "DA": 4
        }
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 코사인법칙 연립과 사각형 넓이 공식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원에 내접하는 사각형의 마주 보는 각 성질로 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "대각선 $\\mathrm{AC}$에 대해 코사인법칙을 연립해 $\\cos\\theta = -\\frac{1}{2}$을 구한 뒤 넓이를 합산한다.",
    "decisiveStep": "$64\\cos\\theta = -32$에서 특수각 $\\sin\\theta = \\frac{\\sqrt{3}}{2}$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "원에 내접하는 사각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "사각형",
        "길이"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "코사인법칙",
        "삼각형넓이공식"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "image": "assets/images/23_복성고_1학기_기말_고2_수학I_유사3/q15-problem.svg",
    "imageAlt": "원 O에 내접하는 삼각형 ABC, 직선 BOP, C에서의 접선 CP를 나타낸다.",
    "imageCaption": "원 O에 내접하는 삼각형 ABC, 직선 BOP, C에서의 접선 CP를 나타낸다.",
    "imageSize": "full",
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "접선",
      "코사인법칙",
      "사인법칙"
    ],
    "content": "그림과 같이 중심이 $\\mathrm{O}$인 원에 내접하는 삼각형 $\\mathrm{ABC}$가 있다. 점 $\\mathrm{B}$와 중심 $\\mathrm{O}$를 지나는 직선과 점 $\\mathrm{C}$에서의 원의 접선이 만나는 교점을 $\\mathrm{P}$, $\\angle \\mathrm{BPC} = \\theta$라 하자. $\\sin\\theta = \\dfrac{1}{4}$일 때, $\\sin A$의 값은? (단, $\\dfrac{\\pi}{2} < \\angle \\mathrm{BOC} < \\pi$이다.)",
    "choices": [
      "$\\dfrac{\\sqrt{6}}{4}$",
      "$\\dfrac{\\sqrt{8}}{4}$",
      "$\\dfrac{\\sqrt{10}}{4}$",
      "$\\dfrac{\\sqrt{12}}{4}$",
      "$\\dfrac{\\sqrt{14}}{4}$"
    ],
    "answer": "③",
    "solution": "직선 $\\mathrm{PC}$는 점 $\\mathrm{C}$에서의 접선이므로 $\\angle \\mathrm{OCP} = \\dfrac{\\pi}{2}$이다.\n직각삼각형 $\\mathrm{OPC}$에서 $\\sin\\theta = \\dfrac{1}{4}$이므로 $\\cos(\\angle \\mathrm{POC}) = \\sin\\theta = \\dfrac{1}{4}$이다.\n세 점 $\\mathrm{B}, \\mathrm{O}, \\mathrm{P}$가 한 직선 위에 있고 $\\dfrac{\\pi}{2} < \\angle \\mathrm{BOC} < \\pi$이므로 $\\angle \\mathrm{BOC} = \\pi - \\angle \\mathrm{POC}$이고 $\\cos(\\angle \\mathrm{BOC}) = -\\dfrac{1}{4}$이다.\n원의 반지름을 $R$이라 하면 $\\triangle \\mathrm{OBC}$에서 코사인법칙에 의하여\n$$\\overline{\\mathrm{BC}}^2 = R^2 + R^2 - 2R^2\\left(-\\frac{1}{4}\\right) = \\frac{5}{2}R^2 \\implies \\overline{\\mathrm{BC}} = \\sqrt{\\frac{5}{2}}\\,R$$\n사인법칙에 의하여 $\\overline{\\mathrm{BC}} = 2R\\sin A$이므로 $\\sin A = \\dfrac{\\sqrt{5/2}}{2} = \\dfrac{\\sqrt{10}}{4}$이다.",
    "questionPlan": {
      "status": "ADD",
      "reason": "원 O에 내접하는 △ABC, 직선 BO와 접선 CP의 교점 P(∠BPC=θ)의 기하 배치가 필요하다.",
      "geometry": {
        "type": "circle_tangent_secant",
        "inscribed": "ABC",
        "tangent_at": "C",
        "secant_through": [
          "B",
          "O",
          "P"
        ]
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직각삼각형 OPC, 코사인법칙, 사인법칙의 순차 적용으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "접선과 중심각, 코사인·사인법칙을 결합해 $\\sin A$를 구하는 문항이다.",
    "level": "중상",
    "primaryMethod": "직각삼각형 $\\mathrm{OPC}$에서 $\\cos(\\angle \\mathrm{BOC}) = -\\frac{1}{4}$을 구한 뒤 코사인·사인법칙으로 $\\sin A$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{BC}} = \\sqrt{\\frac{5}{2}}R$을 사인법칙 $2R\\sin A$와 연결하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "접선과 원주각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "삼각형",
        "접선",
        "각"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "코사인법칙",
        "사인법칙"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "수학I-삼각함수",
    "tags": [
      "삼각함수의 최대최소",
      "치환"
    ],
    "content": "$0 \\le x \\le \\pi$에서 정의된 함수 $y = 4\\sin^2 x - 4\\cos x + 3$이 $x = a$에서 최댓값 $b$를 가질 때, $ab$의 값은?",
    "choices": [
      "$\\dfrac{16\\pi}{3}$",
      "$6\\pi$",
      "$\\dfrac{20\\pi}{3}$",
      "$\\dfrac{22\\pi}{3}$",
      "$8\\pi$"
    ],
    "answer": "①",
    "solution": "$\\sin^2 x = 1 - \\cos^2 x$를 대입하고 $t = \\cos x$로 치환하면 $0 \\le x \\le \\pi$에서 $-1 \\le t \\le 1$이고\n$$y = 4(1 - t^2) - 4t + 3 = -4t^2 - 4t + 7 = -4\\left(t + \\frac{1}{2}\\right)^2 + 8$$\n따라서 $t = \\cos x = -\\dfrac{1}{2}$, 즉 $x = a = \\dfrac{2\\pi}{3}$일 때 최댓값 $b = 8$을 가진다.\n그러므로 $ab = \\dfrac{2\\pi}{3} \\times 8 = \\dfrac{16\\pi}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 이차식을 $\\cos x$로 치환해 최댓값을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 변형과 코사인 방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 이차식의 최댓값과 그때의 $x$좌표를 구해 곱하는 문항이다.",
    "level": "중상",
    "primaryMethod": "$\\sin^2 x = 1 - \\cos^2 x$로 통일하고 $t = \\cos x \\in [-1, 1]$에서 이차함수의 최댓값을 구한다.",
    "decisiveStep": "$t = -\\frac{1}{2}$에서 $x = \\frac{2\\pi}{3}$과 최댓값 $8$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "이차식 최대최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "범위"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "치환",
        "최댓값"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수학I-수열",
    "tags": [
      "등비수열",
      "약수의 집합"
    ],
    "content": "집합 $A_n$을 자연수 $n$의 양의 약수 전체의 집합이라 하자. $A_{1296}$의 부분집합 중 원소의 개수가 $4$개인 부분집합을 $B_1, B_2, \\cdots, B_m$이라 하자. 집합 $B_k$ ($k = 1, 2, \\cdots, m$)의 원소들을 작은 순서대로 나열할 때, 공비가 자연수인 등비수열이 될 수 있는 집합 $B_k$의 개수는?",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "①",
    "solution": "$1296 = 2^4 \\cdot 3^4$이므로 $A_{1296} = \\{2^i 3^j \\mid 0 \\le i \\le 4,\\ 0 \\le j \\le 4\\}$이다.\n원소가 $4$개이고 공비 $r$이 $1$보다 큰 자연수인 등비수열의 공비를 $r = 2^u 3^v$ ($u, v$는 음이 아닌 정수, $(u, v) \\ne (0, 0)$)라 두자.\n첫째항을 $2^{i_0} 3^{j_0}$이라 하면 제$4$항은 $2^{i_0 + 3u} 3^{j_0 + 3v}$이므로\n$$0 \\le i_0 + 3u \\le 4, \\quad 0 \\le j_0 + 3v \\le 4$$\n따라서 $u, v \\in \\{0, 1\\}$이고 가능한 $(u, v)$는 $(1, 0)$, $(0, 1)$, $(1, 1)$의 $3$가지이다.\n(1) $(u, v) = (1, 0)$ ($r = 2$): $i_0 \\in \\{0, 1\\}$ ($2$가지), $j_0 \\in \\{0, 1, 2, 3, 4\\}$ ($5$가지) $\\implies 10$개\n(2) $(u, v) = (0, 1)$ ($r = 3$): $i_0 \\in \\{0, 1, 2, 3, 4\\}$ ($5$가지), $j_0 \\in \\{0, 1\\}$ ($2$가지) $\\implies 10$개\n(3) $(u, v) = (1, 1)$ ($r = 6$): $i_0 \\in \\{0, 1\\}$ ($2$가지), $j_0 \\in \\{0, 1\\}$ ($2$가지) $\\implies 4$개\n따라서 구하는 집합의 개수는 $10 + 10 + 4 = 24$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 격자 위에서 공비가 자연수인 4항 등비수열을 세는 조합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수 범위 부등식 분류와 경우의 수 곱셈으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1296의 약수 집합에서 공비가 자연수인 4항 등비수열 부분집합을 계수하는 발전형 문항이다.",
    "level": "상",
    "primaryMethod": "공비를 $2^u 3^v$로 두고 $i_0+3u \\le 4, j_0+3v \\le 4$를 만족하는 경우를 분류해 센다.",
    "decisiveStep": "공비가 $2, 3, 6$의 $3$가지뿐임을 확정하고 각 첫째항 경우의 수를 합산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "약수와 경우의 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "집합",
        "등비수열"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "경우분류"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "수학I-삼각함수",
    "tags": [
      "코사인함수",
      "주기",
      "교점의 합"
    ],
    "content": "양수 $a$에 대하여 함수 $f(x) = \\cos ax$가 다음 조건을 만족시킬 때, $a$의 값은?\n\n(가) 모든 실수 $x$에 대하여 $f(x + \\pi) = f(x)$이다.\n(나) $0 \\le x < \\pi$에서 함수 $y = f(x)$의 그래프와 직선 $y = \\dfrac{1}{4}$이 만나는 점의 $x$좌표를 모두 더한 값은 $6\\pi$이다.",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에 의해 $\\pi$는 $f(x) = \\cos ax$의 주기의 정수배이므로 $\\pi = k \\cdot \\dfrac{2\\pi}{a}$, 즉 $a = 2k$ ($k$는 자연수)이다.\n구간 $[0, \\pi)$ 안에 $k$개의 주기가 포함되며, $m$번째 주기 $\\left[\\dfrac{m\\pi}{k},\\ \\dfrac{(m + 1)\\pi}{k}\\right)$ ($m = 0, 1, \\cdots, k - 1$)에서 $\\cos(2kx) = \\dfrac{1}{4}$의 두 교점은 주기의 중점 $x = \\dfrac{(2m + 1)\\pi}{2k}$에 대하여 대칭이므로 두 근의 합은 $\\dfrac{(2m + 1)\\pi}{k}$이다.\n따라서 모든 교점의 $x$좌표의 합은\n$$\\sum_{m=0}^{k-1} \\frac{(2m + 1)\\pi}{k} = \\frac{\\pi}{k} \\cdot k^2 = k\\pi$$\n조건 (나)에서 $k\\pi = 6\\pi$이므로 $k = 6$이고 $a = 2k = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주기 조건과 코사인 그래프 대칭성을 이용해 상수 $a$를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기 분할과 홀수 합 공식만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인함수의 주기 조건과 구간 내 모든 교점의 합으로부터 진동수를 구하는 발전형 문항이다.",
    "level": "상",
    "primaryMethod": "주기 조건에서 $a = 2k$를 구하고 $k$개 주기 각각의 대칭축 합 $k\\pi = 6\\pi$를 푼다.",
    "decisiveStep": "$k$개 주기의 대칭 근 합이 $k\\pi$가 됨을 도출해 $k=6, a=12$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "코사인함수의 그래프",
      "l4": "주기와 교점의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "직선",
        "범위"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "주기",
        "대칭성"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "image": "assets/images/23_복성고_1학기_기말_고2_수학I_유사3/q19-problem.svg",
    "imageAlt": "코사인 곡선과 y=-a, y=-a/2의 교점 A, B, C를 나타낸 도식이다.",
    "imageCaption": "코사인 곡선과 y=-a, y=-a/2의 교점 A, B, C를 나타낸 도식이다.",
    "imageSize": "full",
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "수학I-삼각함수",
    "tags": [
      "코사인함수",
      "직선의 기울기"
    ],
    "content": "그림과 같이 두 양수 $a, b$에 대하여 $0 \\le x \\le 2b$에서 정의된 함수 $f(x) = a\\cos\\dfrac{\\pi}{b}x$가 있다. 곡선 $y = f(x)$와 직선 $y = -a$가 만나는 점을 $\\mathrm{A}$, 곡선 $y = f(x)$와 직선 $y = -\\dfrac{a}{2}$가 만나는 두 점을 각각 $\\mathrm{B}, \\mathrm{C}$라 하자. $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$일 때, 직선 $\\mathrm{OA}$의 기울기와 직선 $\\mathrm{OB}$의 기울기의 합은? (단, $\\mathrm{O}$는 원점이고 $\\overline{\\mathrm{OB}} < \\overline{\\mathrm{OC}}$이다.)",
    "choices": [
      "$-\\dfrac{3\\sqrt{3}}{3}$",
      "$-\\dfrac{7\\sqrt{3}}{6}$",
      "$-\\dfrac{4\\sqrt{3}}{3}$",
      "$-\\dfrac{3\\sqrt{3}}{2}$",
      "$-\\dfrac{5\\sqrt{3}}{3}$"
    ],
    "answer": "②",
    "solution": "$0 \\le x \\le 2b$에서 $a\\cos\\dfrac{\\pi}{b}x = -a$의 해는 $x = b$이므로 $\\mathrm{A}(b, -a)$이다.\n또 $a\\cos\\dfrac{\\pi}{b}x = -\\dfrac{a}{2}$에서 $\\cos\\dfrac{\\pi}{b}x = -\\dfrac{1}{2}$이므로 $x = \\dfrac{2}{3}b,\\ \\dfrac{4}{3}b$이고, $\\overline{\\mathrm{OB}} < \\overline{\\mathrm{OC}}$이므로 $\\mathrm{B}\\left(\\dfrac{2}{3}b,\\ -\\dfrac{a}{2}\\right)$, $\\mathrm{C}\\left(\\dfrac{4}{3}b,\\ -\\dfrac{a}{2}\\right)$이다.\n$\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$이므로 양변을 제곱하면\n$$\\left(b - \\frac{2}{3}b\\right)^2 + \\left(-a + \\frac{a}{2}\\right)^2 = \\left(\\frac{4}{3}b - \\frac{2}{3}b\\right)^2 \\implies \\frac{b^2}{9} + \\frac{a^2}{4} = \\frac{4b^2}{9} \\implies \\frac{a^2}{4} = \\frac{b^2}{3}$$\n$a > 0, b > 0$이므로 $\\dfrac{a}{b} = \\dfrac{2\\sqrt{3}}{3}$이다.\n따라서 직선 $\\mathrm{OA}$의 기울기는 $-\\dfrac{a}{b} = -\\dfrac{2\\sqrt{3}}{3}$, 직선 $\\mathrm{OB}$의 기울기는 $\\dfrac{-a/2}{2b/3} = -\\dfrac{3}{4} \\cdot \\dfrac{a}{b} = -\\dfrac{\\sqrt{3}}{2}$이므로 두 기울기의 합은\n$$-\\frac{2\\sqrt{3}}{3} - \\frac{\\sqrt{3}}{2} = -\\frac{7\\sqrt{3}}{6}$$",
    "questionPlan": {
      "status": "ADD",
      "reason": "코사인 곡선 y=a cos(πx/b)와 직선 y=-a, y=-a/2의 교점 A, B, C 배치가 필요하다.",
      "geometry": {
        "type": "cosine_graph_chord_triangle",
        "fn": "a*cos(pi*x/b)",
        "lines": [
          "y=-a",
          "y=-a/2"
        ],
        "points": [
          "A",
          "B",
          "C"
        ]
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식 교점 좌표 도출과 거리 등식 풀이로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인 그래프와 수평선의 교점이 이루는 이등변삼각형 조건으로 기울기 합을 구하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "교점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$의 좌표를 $a, b$로 구하고 $\\overline{\\mathrm{AB}}=\\overline{\\mathrm{BC}}$로 비율 $\\frac{a}{b}$를 구한다.",
    "decisiveStep": "$\\mathrm{B}(\\frac{2}{3}b, -\\frac{a}{2}), \\mathrm{C}(\\frac{4}{3}b, -\\frac{a}{2})$를 구해 $\\frac{a}{b} = \\frac{2\\sqrt{3}}{3}$을 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "코사인함수의 그래프",
      "l4": "교점과 기울기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "직선",
        "삼각형"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "삼각방정식",
        "좌표"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "코사인법칙",
      "사인법칙"
    ],
    "content": "[서술형 1] 삼각형 $\\mathrm{ABC}$에서 $b = 4\\sqrt{3} + 4$, $c = 8$, $A = 30^\\circ$일 때, 변 $\\overline{\\mathrm{BC}}$의 길이 $a$와 각 $C$의 크기를 각각 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$a = 4\\sqrt{2},\\ C = 45^\\circ$",
    "solution": "코사인법칙에 의하여\n$$a^2 = (4\\sqrt{3} + 4)^2 + 8^2 - 2(4\\sqrt{3} + 4) \\cdot 8 \\cdot \\frac{\\sqrt{3}}{2} = (64 + 32\\sqrt{3}) + 64 - (96 + 32\\sqrt{3}) = 32$$\n$a > 0$이므로 $a = 4\\sqrt{2}$이다.\n사인법칙에 의하여 $\\dfrac{4\\sqrt{2}}{\\sin 30^\\circ} = \\dfrac{8}{\\sin C}$이므로 $\\sin C = \\dfrac{8 \\cdot \\frac{1}{2}}{4\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$이다.\n한편 $b = 4\\sqrt{3} + 4 > 8 = c$이므로 $B > C$이고, 따라서 $C$는 예각이므로 $C = 45^\\circ$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙과 사인법칙으로 변과 각을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙 후 사인법칙 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "코사인법칙으로 변의 길이를 구하고 사인법칙과 변의 대소로 각을 확정하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "코사인법칙으로 $a = 4\\sqrt{2}$를 구한 뒤 사인법칙과 대변 대소 비교로 $C = 45^\\circ$를 확정한다.",
    "decisiveStep": "$b > c$이므로 $C$가 예각임을 확인해 $C = 45^\\circ$로 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "삼각형의 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "길이",
        "각"
      ],
      "goal": [
        "길이",
        "각"
      ],
      "method": [
        "코사인법칙",
        "사인법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "수학I-삼각함수",
    "tags": [
      "삼각부등식",
      "이차부등식"
    ],
    "content": "[서술형 2] $0 \\le x < 2\\pi$일 때, 부등식\n$$2\\sin^2 x + 3\\cos\\left(\\frac{\\pi}{2} + x\\right) - 2 \\ge 0$$\n의 해를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{7\\pi}{6} \\le x \\le \\dfrac{11\\pi}{6}$",
    "solution": "$\\cos\\left(\\dfrac{\\pi}{2} + x\\right) = -\\sin x$이므로 주어진 부등식은\n$$2\\sin^2 x - 3\\sin x - 2 \\ge 0 \\implies (2\\sin x + 1)(\\sin x - 2) \\ge 0$$\n모든 실수 $x$에 대하여 $\\sin x - 2 < 0$이므로 $\\sin x \\le -\\dfrac{1}{2}$이어야 한다.\n$0 \\le x < 2\\pi$에서 $\\sin x \\le -\\dfrac{1}{2}$의 해는 $\\dfrac{7\\pi}{6} \\le x \\le \\dfrac{11\\pi}{6}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환 후 사인에 대한 이차부등식을 푸는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 단위원 삼각부등식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환과 이차부등식을 결합한 삼각부등식 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\cos(\\frac{\\pi}{2}+x) = -\\sin x$로 변환한 뒤 이차부등식을 풀어 $\\sin x \\le -\\frac{1}{2}$의 해를 구한다.",
    "decisiveStep": "$\\sin x - 2 < 0$을 이용해 $\\sin x \\le -\\frac{1}{2}$로 단순화하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "이차부등식 연계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "부등식",
        "범위"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "삼각함수의성질",
        "삼각부등식",
        "인수분해"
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
    "image": "assets/images/23_복성고_1학기_기말_고2_수학I_유사3/q22-problem.svg",
    "imageAlt": "직각삼각형 ABC에서 꼭짓점 C에서 빗변 AB에 내린 수선 CD를 보인다.",
    "imageCaption": "직각삼각형 ABC에서 꼭짓점 C에서 빗변 AB에 내린 수선 CD를 보인다.",
    "imageSize": "full",
    "solutionImage": "assets/images/23_복성고_1학기_기말_고2_수학I_유사3/q22-solution.svg",
    "solutionImageAlt": "수선 CD가 만든 세 직각삼각형의 밑변 AD=p, DB=q, AB=p+q를 나타낸다.",
    "solutionImageCaption": "수선 CD가 만든 세 직각삼각형의 밑변 AD=p, DB=q, AB=p+q를 나타낸다.",
    "solutionImageSize": "full",
    "solutionImageScale": 90,
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "default",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "수학I-삼각함수",
    "tags": [
      "직각삼각형",
      "등비수열",
      "삼각비"
    ],
    "content": "[서술형 3] 그림과 같이 직각삼각형 $\\mathrm{ABC}$ ($\\angle \\mathrm{C} = 90^\\circ$)의 꼭짓점 $\\mathrm{C}$에서 빗변 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{D}$라 하자. 세 직각삼각형 $\\mathrm{ADC}$, $\\mathrm{CDB}$, $\\mathrm{CAB}$의 넓이가 이 순서대로 등비수열을 이룰 때, $\\cos A$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$\\dfrac{\\sqrt{5} - 1}{2}$",
    "solution": "$\\overline{\\mathrm{AD}} = p$, $\\overline{\\mathrm{DB}} = q$, $\\overline{\\mathrm{CD}} = h$ ($p, q, h > 0$)라 하자. 세 삼각형 $\\mathrm{ADC}, \\mathrm{CDB}, \\mathrm{CAB}$는 모두 높이 $h$를 공유하므로 넓이는 각각 $\\dfrac{1}{2}ph$, $\\dfrac{1}{2}qh$, $\\dfrac{1}{2}(p + q)h$이다.\n이 세 넓이가 이 순서대로 등비수열을 이루므로 등비중항에 의하여\n$$q^2 = p(p + q) \\implies \\left(\\frac{q}{p}\\right)^2 - \\frac{q}{p} - 1 = 0$$\n$\\dfrac{q}{p} > 0$이므로 $\\dfrac{q}{p} = \\dfrac{1 + \\sqrt{5}}{2}$이다.\n한편 직각삼각형의 닮음($\\triangle \\mathrm{ADC} \\sim \\triangle \\mathrm{ACB}$)에 의해 $\\overline{\\mathrm{AC}}^2 = p(p + q)$이므로\n$$\\cos^2 A = \\left(\\frac{\\overline{\\mathrm{AC}}}{\\overline{\\mathrm{AB}}}\\right)^2 = \\frac{p(p + q)}{(p + q)^2} = \\frac{p}{p + q} = \\frac{1}{1 + \\frac{q}{p}} = \\frac{2}{3 + \\sqrt{5}} = \\frac{3 - \\sqrt{5}}{2}$$\n$0^\\circ < A < 90^\\circ$에서 $\\cos A > 0$이고 $\\left(\\dfrac{\\sqrt{5} - 1}{2}\\right)^2 = \\dfrac{3 - \\sqrt{5}}{2}$이므로 구하는 값은\n$$\\cos A = \\frac{\\sqrt{5} - 1}{2}$$",
    "questionPlan": {
      "status": "ADD",
      "reason": "직각삼각형 ABC(∠C=90°)의 빗변 AB에 내린 수선 CD 도해가 필요하다.",
      "geometry": {
        "type": "right_triangle_altitude",
        "right_angle": "C",
        "altitude": "CD"
      }
    },
    "solutionPlan": {
      "status": "ADD",
      "reason": "닮음 직각삼각형 ADC ~ ACB와 밑변 비 p : q : (p+q)를 표시하는 도해가 풀이에 유익하다.",
      "geometry": {
        "type": "right_triangle_similarity",
        "segments": [
          "AD=p",
          "DB=q",
          "CD=h"
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 넓이 등비수열 조건과 닮음 비를 결합해 황금비 역수 코사인 값을 도출하는 발전형 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "높이를 공유하는 세 삼각형의 넓이 비 $p : q : p+q$에서 등비중항으로 $\\frac{q}{p}$를 구하고 닮음으로 $\\cos A$를 구한다.",
    "decisiveStep": "$\\cos^2 A = \\frac{p}{p+q} = \\frac{3-\\sqrt{5}}{2}$에서 $\\cos A = \\frac{\\sqrt{5}-1}{2}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각비와 도형",
      "l4": "직각삼각형 닮음과 등비수열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "",
      "templateKey": "",
      "why": ""
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "직각삼각형",
        "수선",
        "넓이",
        "등비수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "닮음",
        "등비중항",
        "삼각비"
      ],
      "condition": []
    },
    "hold": ""
  }
];
