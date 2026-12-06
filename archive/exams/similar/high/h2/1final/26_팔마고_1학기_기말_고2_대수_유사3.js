window.examTitle = "26_팔마고_1학기_기말_고2_대수_유사3";
window.examDisplayTitle = "26_팔마고_1학기_기말_고2_대수_유사3";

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
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_SUM",
    "conceptClusterKey": "H22-A-07-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "다음은 합의 기호 $\\sum$의 사용 사례를 나타낸 것이다.<br><br>$\\displaystyle\\sum_{k=1}^{4} k^2 = 1^2 + 2^2 + 3^2 + 4^2 = 30$<br><br>$\\displaystyle\\sum_{k=1}^{4} k(k + 2)$를 계산한 값으로 알맞은 것은? [3.3점]",
    "choices": [
      "$50$",
      "$54$",
      "$58$",
      "$62$",
      "$66$"
    ],
    "answer": "①",
    "solution": "합의 기호 $\\sum$의 정의에 따라 $k = 1, 2, 3, 4$를 차례로 대입하면\n$$\\begin{aligned} \\sum_{k=1}^{4} k(k + 2) &= 1 \\cdot 3 + 2 \\cdot 4 + 3 \\cdot 5 + 4 \\cdot 6 \\\\ &= 3 + 8 + 15 + 24 \\\\ &= 50 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합의 기호의 정의에 따라 항을 나열해 더하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사칙연산 전개만으로 완결되는 순수 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항의 개수가 4개뿐이어서 직접 대입 계산으로 즉시 답이 나온다.",
    "level": "하",
    "primaryMethod": "합의 기호 $\\sum_{k=1}^4$의 정의에 따라 $k=1,2,3,4$를 직접 대입해 합산한다.",
    "decisiveStep": "$3+8+15+24=50$을 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "합의 기호 Σ",
      "l4": "Σ 계산"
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
        "시그마"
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
    "points": 3.3,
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
    "content": "그림과 같이 외접원의 반지름의 길이가 $10$인 삼각형 $\\mathrm{ABC}$에서 $A = 45^\\circ$일 때, 변 $\\mathrm{BC}$의 길이는? [3.3점]",
    "choices": [
      "$10\\sqrt{2}$",
      "$15$",
      "$10\\sqrt{3}$",
      "$15\\sqrt{2}$",
      "$20$"
    ],
    "answer": "①",
    "solution": "외접원의 반지름의 길이가 $R = 10$이므로 사인법칙에 의하여\n$$\\begin{aligned} \\frac{\\overline{\\mathrm{BC}}}{\\sin A} &= 2R \\\\ \\overline{\\mathrm{BC}} &= 2 \\cdot 10 \\cdot \\sin 45^\\circ \\\\ &= 20 \\cdot \\frac{\\sqrt{2}}{2} = 10\\sqrt{2} \\end{aligned}$$",
    "questionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_INSCRIBED_TRIANGLE_LAW_OF_SINES",
      "domain": "[-12, 12]",
      "elements": [
        "중심 O, 반지름 10인 원",
        "내접 삼각형 ABC",
        "∠BAC = 45° 표식"
      ],
      "reason": "원본에 그림이 포함된 문항으로 외접원과 각 A=45°가 표시된 내접삼각형을 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 외접원 반지름과 대각을 사인법칙에 1회 대입하는 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외접원 반지름과 한 내각이 주어져 사인법칙 1회 적용으로 바로 구해진다.",
    "level": "하",
    "primaryMethod": "외접원 반지름 $R=10$과 $A=45^\\circ$를 사인법칙 $\\overline{\\mathrm{BC}}=2R\\sin A$에 대입한다.",
    "decisiveStep": "$20\\sin 45^\\circ = 10\\sqrt{2}$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "사인법칙"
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
        "원",
        "반지름",
        "각"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "사인법칙"
      ],
      "condition": [
        "내접"
      ]
    },
    "hold": "",
    "image": "assets/images/26_팔마고_1학기_기말_고2_대수_유사3/q02-problem.svg",
    "imageAlt": "원 위 세 점 A, B, C가 삼각형을 이룬다. 각 BAC는 45도이고 중심에서 B까지 반지름은 10이다."
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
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
    "content": "등차수열 $\\{a_n\\}$에 대하여 $a_2 + a_6 = 22$, $a_9 = 36$일 때, $a_{14}$의 값은? [3.6점]",
    "choices": [
      "$46$",
      "$51$",
      "$56$",
      "$61$",
      "$66$"
    ],
    "answer": "④",
    "solution": "등차중항의 성질에 의하여 $a_2 + a_6 = 2a_4 = 22$이므로 $a_4 = 11$이다.\n공차를 $d$라 하면\n$$\\begin{aligned} a_9 - a_4 &= 5d = 36 - 11 = 25 \\implies d = 5 \\\\ a_{14} &= a_9 + 5d = 36 + 5 \\times 5 = 61 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항과 두 항 조건으로 다른 항을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항 대입과 공차 계산만으로 완결되는 순수 계산 문항이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차중항으로 $a_4$를 구한 뒤 두 항의 차로 공차를 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "등차중항 $a_2+a_6=2a_4=22$로 $a_4=11$을 구한 뒤 $a_9-a_4=5d$로 공차를 구해 $a_{14}$를 계산한다.",
    "decisiveStep": "$2a_4 = 22$에서 $a_4=11$을 먼저 얻어 $5d=25$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차중항과 일반항"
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
        "등차중항",
        "일반항"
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
    "content": "두 수 $2$와 $512$ 사이에 $7$개의 양수 $x_1, x_2, x_3, x_4, x_5, x_6, x_7$을 넣어 만든 수열<br>$2, x_1, x_2, x_3, x_4, x_5, x_6, x_7, 512$<br>가 이 순서대로 등비수열이 되도록 하는 $x_4$의 값은? [3.6점]",
    "choices": [
      "$8$",
      "$16$",
      "$32$",
      "$64$",
      "$128$"
    ],
    "answer": "③",
    "solution": "수열 $2, x_1, \\cdots, x_7, 512$는 항의 개수가 $9$개인 등비수열이므로 공비를 $r$ ($r > 0$)이라 하면 제$9$항은\n$$2r^8 = 512 \\implies r^8 = 256 \\implies r^4 = 16$$\n$x_4$는 이 수열의 제$5$항이므로\n$$x_4 = 2r^4 = 2 \\times 16 = 32$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 수 사이에 항을 삽입한 등비수열의 가운데 항을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항 또는 일반항 공식 대입만으로 끝나는 순수 계산 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항 번호를 정확히 세어 제$9$항과 제$5$항의 관계를 이용하면 바로 풀린다.",
    "level": "하",
    "primaryMethod": "전체 $9$개 항 중 제$9$항 $2r^8=512$에서 $r^4=16$을 구해 제$5$항 $x_4=2r^4$를 계산한다.",
    "decisiveStep": "$r^8 = 256$에서 $r^4 = 16$을 바로 얻어 $x_4 = 32$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비중항과 일반항"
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
        "양수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "일반항",
        "등비중항"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "객관식",
      "수열"
    ],
    "content": "세 기둥 중에서 한 기둥에 크기가 서로 다른 $n$개의 원판이 큰 것부터 차례로 쌓여 있다. 이 원판은 한 번에 한 개씩만 다른 기둥으로 옮길 수 있고, 큰 원판을 작은 원판 위에 놓을 수 없다. 이때 $n$개의 원판을 다른 한 기둥으로 모두 옮기는 데 필요한 최소 이동 횟수를 $a_n$이라 하면 $a_2$는 다음 그림과 같이 $3$이다.<br>$a_4 + a_5$의 값으로 알맞은 것은? [3.9점]",
    "choices": [
      "$30$",
      "$38$",
      "$46$",
      "$54$",
      "$62$"
    ],
    "answer": "③",
    "solution": "$n + 1$개의 원판을 옮기려면 먼저 위의 $n$개 원판을 다른 기둥으로 옮기고($a_n$회), 가장 큰 원판을 빈 기둥으로 옮긴 뒤($1$회), 다시 $n$개 원판을 그 위에 옮겨야($a_n$회) 하므로\n$$a_1 = 1, \\quad a_{n+1} = 2a_n + 1$$\n차례로 계산하면\n$$\\begin{aligned} a_2 &= 2(1) + 1 = 3 \\\\ a_3 &= 2(3) + 1 = 7 \\\\ a_4 &= 2(7) + 1 = 15 \\\\ a_5 &= 2(15) + 1 = 31 \\end{aligned}$$\n따라서 $a_4 + a_5 = 15 + 31 = 46$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "HANOI_TOWER_3_STEP_DIAGRAM",
      "domain": "[0, 10]",
      "elements": [
        "3개의 기둥과 크기 다른 원판 2개",
        "a_2 = 3 이동 과정 도식"
      ],
      "reason": "원본에 그림이 포함된 문항으로 원판 2개의 최소 이동 횟수 a_2=3 예시 도식을 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점화식 $a_{n+1}=2a_n+1$을 도출해 순차 대입하는 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상황에서 점화식 $a_{n+1}=2a_n+1$을 세우고 5항까지 계산해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "하노이 탑의 점화식 $a_{n+1} = 2a_n + 1$과 $a_1 = 1$을 이용해 $a_4, a_5$를 구해 더한다.",
    "decisiveStep": "점화식 $a_{n+1}=2a_n+1$을 세워 $a_4=15, a_5=31$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "하노이 탑 점화식"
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
        "귀납적정의"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "귀납적정의"
      ],
      "condition": [
        "최솟값"
      ]
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 3.9,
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
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 2n^2 + 3n - 4$일 때, $a_1 + a_8$의 값은? [3.9점]",
    "choices": [
      "$30$",
      "$34$",
      "$38$",
      "$42$",
      "$46$"
    ],
    "answer": "②",
    "solution": "$n = 1$일 때: $a_1 = S_1 = 2(1)^2 + 3(1) - 4 = 1$\n$n \\ge 2$일 때:\n$$\\begin{aligned} a_n &= S_n - S_{n-1} \\\\ &= (2n^2 + 3n - 4) - \\{2(n - 1)^2 + 3(n - 1) - 4\\} \\\\ &= 4n + 1 \\end{aligned}$$\n따라서 $a_8 = 4(8) + 1 = 33$이므로\n$$a_1 + a_8 = 1 + 33 = 34$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상수항이 0이 아닌 $S_n$에서 두 항의 합을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_1=S_1$과 $a_8=S_8-S_7$ 계산만으로 완결되는 순수 계산 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a_1=S_1$과 $a_n=S_n-S_{n-1}$($n\\ge 2$)을 정확히 구분해 계산해야 한다.",
    "level": "하",
    "primaryMethod": "$a_1=S_1=1$과 $n\\ge 2$에서 $a_n=S_n-S_{n-1}=4n+1$을 각각 구해 $a_1+a_8$을 계산한다.",
    "decisiveStep": "상수항 $-4$ 때문에 $a_1=1$만 따로 구해 $a_8=33$과 더하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "상수항이 0이 아닌 S_n"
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
        "합"
      ],
      "method": [
        "일반항"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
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
    "content": "공차가 $d$인 등차수열 $\\{a_n\\}$에 대하여 다음 문장들이 모두 참이 되게 하는 값을 $A$, $B$, $C$라 할 때, $A + B + C$의 값으로 옳은 것은? [4.3점]<br><div class=\"note-box\">• $a_1,\\ a_6,\\ a_{11},\\ \\cdots$는 공차가 $A$인 등차수열이다.<br>• $4a_1,\\ 4a_2,\\ 4a_3,\\ \\cdots$는 공차가 $B$인 등차수열이다.<br>• $a_1 + a_2 + a_3,\\ a_4 + a_5 + a_6,\\ a_7 + a_8 + a_9,\\ \\cdots$는 공차가 $C$인 등차수열이다.</div>",
    "choices": [
      "$16d$",
      "$18d$",
      "$20d$",
      "$22d$",
      "$24d$"
    ],
    "answer": "②",
    "solution": "- $a_6 - a_1 = 5d$이므로 $A = 5d$\n- $4a_2 - 4a_1 = 4(a_2 - a_1) = 4d$이므로 $B = 4d$\n- $(a_4 + a_5 + a_6) - (a_1 + a_2 + a_3) = (a_4 - a_1) + (a_5 - a_2) + (a_6 - a_3) = 3d + 3d + 3d = 9d$이므로 $C = 9d$\n\n따라서 $A + B + C = 5d + 4d + 9d = 18d$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열에서 유도된 세 수열의 공차를 구해 합하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항의 차를 공차 $d$로 나타내는 계산만으로 완결되는 문항이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차수열의 부분수열, 상수배, 묶음 합 수열의 공차를 각각 판별해야 한다.",
    "level": "중",
    "primaryMethod": "부분수열의 간격($5d$), 상수배($4d$), $3$항 묶음의 차($9d$)를 각각 구해 더한다.",
    "decisiveStep": "세 항씩 묶은 수열의 공차 $C = 3 \\times 3d = 9d$를 정확히 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차수열의 성질"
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
        "공차"
      ],
      "goal": [
        "합"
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
    "points": 4.3,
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
    "content": "$\\displaystyle\\sum_{m=1}^{24} \\dfrac{1}{1 + 2 + \\cdots + m}$의 값으로 알맞은 것은? [4.3점]",
    "choices": [
      "$\\dfrac{44}{25}$",
      "$\\dfrac{46}{25}$",
      "$\\dfrac{48}{25}$",
      "$2$",
      "$\\dfrac{52}{25}$"
    ],
    "answer": "③",
    "solution": "분모는 $1 + 2 + \\cdots + m = \\frac{m(m + 1)}{2}$이므로 제$m$항은\n$$\\frac{1}{1 + 2 + \\cdots + m} = \\frac{2}{m(m + 1)} = 2\\left(\\frac{1}{m} - \\frac{1}{m + 1}\\right)$$\n따라서 구하는 합은\n$$\\begin{aligned} \\sum_{m=1}^{24} 2\\left(\\frac{1}{m} - \\frac{1}{m + 1}\\right) &= 2\\left\\{\\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\cdots + \\left(\\frac{1}{24} - \\frac{1}{25}\\right)\\right\\} \\\\ &= 2\\left(1 - \\frac{1}{25}\\right) = \\frac{48}{25} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 합의 역수로 이루어진 급수를 부분분수로 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열 합 공식과 부분분수 망원합 계산만으로 완결되는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 합을 식으로 세운 뒤 부분분수 분해와 망원합을 연쇄 적용해야 한다.",
    "level": "중",
    "primaryMethod": "분모를 $\\frac{m(m+1)}{2}$로 정리한 뒤 역수를 부분분수 분해해 망원합을 계산한다.",
    "decisiveStep": "$\\frac{2}{m(m+1)}=2\\left(\\frac{1}{m}-\\frac{1}{m+1}\\right)$로 분해해 소거하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수 망원합"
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
        "부분분수",
        "망원합"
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
    "points": 4.6,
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
    "content": "연이율이 $3\\%$이고, $1$년마다 복리로 매년 초에 $300$만 원씩 $10$년 동안 적립할 때, $10$년째 말의 적립금의 원리합계는?<br>(단, $1.03^{10} = 1.34$로 계산한다.) [4.6점]",
    "choices": [
      "$3302$만원",
      "$3352$만원",
      "$3402$만원",
      "$3452$만원",
      "$3502$만원"
    ],
    "answer": "⑤",
    "solution": "매년 초에 $300$만 원씩 연이율 $3\\%$ 복리로 적립하므로 $10$년째 말의 원리합계 $S$는\n$$\\begin{aligned} S &= 300(1.03) + 300(1.03)^2 + \\cdots + 300(1.03)^{10} \\\\ &= \\frac{300 \\times 1.03 \\times (1.03^{10} - 1)}{1.03 - 1} \\\\ &= \\frac{309 \\times (1.34 - 1)}{0.03} \\\\ &= 10300 \\times 0.34 = 3502\\text{ (만원)} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연복리 적립금의 원리합계를 등비수열의 합으로 계산하는 문장제 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 합 공식 대입 및 소수 곱셈만으로 완결되는 계산 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기수불 복리 적립의 첫째항에 $(1+r)$이 곱해짐을 정확히 반영해 합을 구해야 한다.",
    "level": "중",
    "primaryMethod": "매년 초 적립이므로 첫째항 $300(1.03)$, 공비 $1.03$, 항수 $10$인 등비수열의 합을 구한다.",
    "decisiveStep": "기수불 첫째항 $300\\times 1.03$을 대입해 $10300\\times 0.34=3502$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "원리합계"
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
        "수열의합"
      ],
      "goal": [
        "수열의합"
      ],
      "method": [
        "등비수열"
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
    "points": 4.6,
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
    "content": "삼각형 $\\mathrm{ABC}$에서 $b = 6$, $c = 8$, $\\cos(B + C) = -\\dfrac{3}{5}$일 때, 삼각형 $\\mathrm{ABC}$의 넓이는? [4.6점]",
    "choices": [
      "$\\dfrac{72}{5}$",
      "$\\dfrac{96}{5}$",
      "$20$",
      "$\\dfrac{108}{5}$",
      "$24$"
    ],
    "answer": "②",
    "solution": "삼각형 $\\mathrm{ABC}$에서 $A + B + C = \\pi$이므로 $B + C = \\pi - A$이다.\n$$\\cos(B + C) = \\cos(\\pi - A) = -\\cos A = -\\frac{3}{5} \\implies \\cos A = \\frac{3}{5}$$\n$0 < A < \\pi$이므로 $\\sin A > 0$이고\n$$\\sin A = \\sqrt{1 - \\cos^2 A} = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}$$\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는\n$$S = \\frac{1}{2}bc\\sin A = \\frac{1}{2} \\times 6 \\times 8 \\times \\frac{4}{5} = \\frac{96}{5}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 변과 나머지 두 각의 합의 코사인값으로 삼각형 넓이를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "보각 변환, 삼각함수 상호관계, 넓이 공식 대입만으로 끝나는 계산 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내각의 합 변환, 사인값 유도, 넓이 공식 적용의 3단계를 거치는 표준 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$B+C=\\pi-A$로 $\\cos A=\\frac{3}{5}$과 $\\sin A=\\frac{4}{5}$를 구한 뒤 넓이 공식에 대입한다.",
    "decisiveStep": "$\\cos(\\pi-A)=-\\cos A$에서 $\\sin A=\\frac{4}{5}$를 이끌어내는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "내각 변환과 넓이"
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
        "길이",
        "코사인"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "삼각함수의성질",
        "삼각함수의상호관계",
        "삼각형넓이공식"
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
    "points": 5,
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
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합 $S_n$이 $S_n = 2n^2 - 19n + 4$일 때, 다음 보기 중 옳은 것만을 있는 대로 고른 것은? [5점]<br><div class=\"note-box\">ㄱ. 수열 $\\{a_n\\}$은 첫째항부터 등차수열을 이룬다.<br>ㄴ. $S_n$이 최소가 되는 자연수 $n$의 값은 $5$이다.<br>ㄷ. $a_1 + a_4 = -18$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "- ㄱ. $a_1 = S_1 = 2 - 19 + 4 = -13$이고, $n \\ge 2$일 때\n$$a_n = S_n - S_{n-1} = (2n^2 - 19n + 4) - \\{2(n - 1)^2 - 19(n - 1) + 4\\} = 4n - 21$$\n$n = 1$일 때 $4(1) - 21 = -17 \\ne a_1$이므로 제$2$항부터 등차수열을 이룬다. (거짓)\n- ㄴ. $S_n = 2\\left(n - \\frac{19}{4}\\right)^2 + 4 - \\frac{361}{8}$에서 $\\frac{19}{4} = 4.75$에 가장 가까운 자연수는 $n = 5$이다. ($S_4 = -40$, $S_5 = -41$, $S_6 = -38$) (참)\n- ㄷ. $a_1 = -13$, $a_4 = 4(4) - 21 = -5$이므로 $a_1 + a_4 = -18$이다. (참)\n\n따라서 옳은 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상수항이 있는 이차식 $S_n$의 성질 세 가지를 판별하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n-S_{n-1}$ 계산과 이차함수 꼭짓점 비교만으로 완결되는 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 보기의 참·거짓을 일반항 분리, 이차식 대칭축, 함숫값 계산으로 각각 검증해야 한다.",
    "level": "중",
    "primaryMethod": "상수항 유무로 첫째항 등차 여부를 판별하고, 이차식 대칭축으로 최소 자연수 $n$과 $a_1+a_4$를 확인한다.",
    "decisiveStep": "$S_n$의 상수항 $+4 \\ne 0$으로 ㄱ이 거짓임을 판정하고 $n=4.75$에서 $n=5$를 고르는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "S_n의 성질 진위 판별"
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
        "판정"
      ],
      "method": [
        "일반항",
        "최솟값"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "객관식",
      "수열"
    ],
    "content": "다음은 $2$ 이상인 모든 자연수 $n$에 대하여 부등식<br>$\\displaystyle\\sum_{k=1}^{n-1} \\dfrac{n}{n - k} \\cdot \\dfrac{1}{5^{k-1}} < 3 \\quad \\cdots (*)$<br>이 성립함을 증명하는 과정의 일부이다. [5점]<br><div class=\"note-box\"><b>[증명]</b><br>$2$ 이상인 모든 자연수 $n$에 대하여<br>$a_n = \\displaystyle\\sum_{k=1}^{n-1} \\dfrac{n}{n - k} \\cdot \\dfrac{1}{5^{k-1}}$라 하자.<br>$a_{n+1} = \\displaystyle\\sum_{k=1}^{n} \\dfrac{n + 1}{n + 1 - k} \\cdot \\dfrac{1}{5^{k-1}}$<br>$=$ <span style=\"display:inline-block;min-width:34px;padding:0 6px;border:1px solid #444;text-align:center;\">(가)</span> $+ \\dfrac{n + 1}{n - 1} \\cdot \\dfrac{1}{5} + \\dfrac{n + 1}{n - 2} \\cdot \\dfrac{1}{5^2} + \\cdots + \\dfrac{n + 1}{5^{n-1}}$<br>이 식을 정리하면<br>$a_{n+1} =$ <span style=\"display:inline-block;min-width:34px;padding:0 6px;border:1px solid #444;text-align:center;\">(나)</span> $a_n + \\dfrac{n + 1}{n} \\quad (n \\ge 2)$를 얻는다.<br>$a_2 = 2 < 3$, $a_3 = \\dfrac{21}{10} < 3$이므로 귀납적으로 $(*)$이 성립한다.</div><br>(가)의 값과 (나)의 값의 비를 구한 것으로 알맞은 것은?",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$1$",
      "$\\dfrac{5}{2}$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$a_{n+1}$의 합에서 $k = 1$인 항은 $\\frac{n + 1}{n}$이므로 $\\text{(가)} = \\frac{n + 1}{n}$이다.\n나머지 항에서 $j = k - 1$로 놓으면\n$$\\begin{aligned} \\sum_{k=2}^{n} \\frac{n + 1}{n + 1 - k} \\cdot \\frac{1}{5^{k-1}} &= \\sum_{j=1}^{n-1} \\frac{n + 1}{n - j} \\cdot \\frac{1}{5^j} \\\\ &= \\frac{n + 1}{5n} \\sum_{j=1}^{n-1} \\frac{n}{n - j} \\cdot \\frac{1}{5^{j-1}} = \\frac{n + 1}{5n} a_n \\end{aligned}$$\n따라서 $\\text{(나)} = \\frac{n + 1}{5n}$이다.\n그러므로 (가)의 값과 (나)의 값의 비는\n$$\\frac{(n + 1)/n}{(n + 1)/(5n)} = 5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수열의 점화식 유도 과정의 빈칸을 추론하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 첫 항 분리와 인덱스 치환 정리만으로 빈칸을 채우는 문항이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "시그마 인덱스 이동과 공통인수 묶기로 두 빈칸 식을 도출해 비를 구해야 한다.",
    "level": "상",
    "primaryMethod": "시그마에서 $k=1$인 항 (가)를 분리하고 나머지 항을 $j=k-1$로 치환해 (나)$a_n$ 꼴로 묶는다.",
    "decisiveStep": "(가)$=\\frac{n+1}{n}$과 (나)$=\\frac{n+1}{5n}$을 구해 두 식의 비 $5$를 얻는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "부등식 증명 빈칸 추론"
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
        "시그마",
        "부등식"
      ],
      "goal": [
        "비",
        "값"
      ],
      "method": [
        "수학적귀납법",
        "치환"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 5.3,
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
    "content": "$\\angle A = \\dfrac{\\pi}{3}$이고 $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{AC}} = 8 : 5$인 삼각형 $\\mathrm{ABC}$가 있다. 삼각형 $\\mathrm{ABC}$의 외접원의 반지름의 길이가 $7$일 때, 선분 $\\mathrm{AC}$의 길이는? [5.3점]",
    "choices": [
      "$3\\sqrt{3}$",
      "$4\\sqrt{3}$",
      "$7$",
      "$5\\sqrt{3}$",
      "$6\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "외접원의 반지름의 길이가 $R = 7$이므로 사인법칙에 의하여\n$$\\overline{\\mathrm{BC}} = 2R\\sin\\frac{\\pi}{3} = 14 \\cdot \\frac{\\sqrt{3}}{2} = 7\\sqrt{3}$$\n$\\overline{\\mathrm{AB}} = 8k$, $\\overline{\\mathrm{AC}} = 5k$ ($k > 0$)라 놓고 삼각형 $\\mathrm{ABC}$에 코사인법칙을 적용하면\n$$\\begin{aligned} (7\\sqrt{3})^2 &= (8k)^2 + (5k)^2 - 2(8k)(5k)\\cos\\frac{\\pi}{3} \\\\ 147 &= (64 + 25 - 40)k^2 = 49k^2 \\\\ k^2 &= 3 \\end{aligned}$$\n$k > 0$이므로 $k = \\sqrt{3}$이고, 따라서 $\\overline{\\mathrm{AC}} = 5k = 5\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 한 각, 변의 비, 외접원 반지름으로 변의 길이를 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙으로 대변을 구한 뒤 코사인법칙을 적용하는 계산 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인법칙으로 대변 길이를 먼저 구하고 코사인법칙으로 비례상수를 결정해야 한다.",
    "level": "중",
    "primaryMethod": "사인법칙으로 $\\overline{\\mathrm{BC}}=7\\sqrt{3}$을 구한 뒤 비례상수 $k$를 코사인법칙 $147=49k^2$으로 구한다.",
    "decisiveStep": "$8:5$ 비례식과 코사인법칙으로 $49k^2=147$을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "외접원과 변의 비"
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
        "각",
        "비",
        "반지름"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "사인법칙",
        "코사인법칙"
      ],
      "condition": [
        "외접"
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
    "points": 5.3,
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
    "content": "두 수열 $\\{a_n\\}$, $\\{b_n\\}$은 $a_1 = 1$, $b_1 = 2$이고 모든 자연수 $n$에 대하여<br>$a_{n+1} = a_n + b_n, \\quad b_{n+1} = 2\\sin\\dfrac{a_n}{2}\\pi$<br>를 만족시킨다. $a_{2026} + b_{2026}$의 값은? [5.3점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "주어진 점화식에 $n = 1, 2, 3, 4, \\cdots$를 차례로 대입하면\n- $n = 1$: $a_1 = 1$, $b_1 = 2$\n- $n = 2$: $a_2 = 1 + 2 = 3$, $b_2 = 2\\sin\\frac{\\pi}{2} = 2$\n- $n = 3$: $a_3 = 3 + 2 = 5$, $b_3 = 2\\sin\\frac{3\\pi}{2} = -2$\n- $n = 4$: $a_4 = 5 + (-2) = 3$, $b_4 = 2\\sin\\frac{5\\pi}{2} = 2$\n- $n = 5$: $a_5 = 3 + 2 = 5$, $b_5 = 2\\sin\\frac{3\\pi}{2} = -2$\n\n즉 $n \\ge 2$부터 $(a_n, b_n)$은 $(3, 2), (5, -2)$가 주기 $2$로 반복된다.\n$2026$은 $2$ 이상의 짝수이므로 $a_{2026} = 3$, $b_{2026} = 2$이다.\n따라서 $a_{2026} + b_{2026} = 3 + 2 = 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수가 포함된 연립 점화식의 주기성을 찾아 큰 항을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "초기 몇 개 항의 순차 대입으로 주기 2를 판별하는 계산 문항이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n=1$은 주기에 포함되지 않고 $n\\ge 2$부터 주기 $2$가 시작됨을 정확히 판별해야 한다.",
    "level": "상",
    "primaryMethod": "초기 항을 차례로 나열해 $n\\ge 2$에서 $(a_n, b_n)$이 주기 $2$로 순환함을 확인한다.",
    "decisiveStep": "$n=2$부터 $(3,2), (5,-2)$가 반복되는 주기 $2$를 찾아 짝수 항을 판정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "주기성을 갖는 연립 점화식"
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
        "사인"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "주기",
        "귀납적정의"
      ],
      "condition": [
        "자연수"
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
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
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
      "단답형",
      "수열"
    ],
    "content": "$400$의 모든 양의 약수를 작은 수부터 크기순으로 나열할 때, $k$번째 수를 $a_k$라 하자. $400$의 모든 양의 약수의 개수는 $p$이고 $\\displaystyle\\sum_{k=1}^{p} a_k = q$일 때, $p + q$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$976$",
    "solution": "$400$을 소인수분해하면 $400 = 2^4 \\times 5^2$이다.\n따라서 양의 약수의 개수 $p$는\n$$p = (4 + 1)(2 + 1) = 5 \\times 3 = 15$$\n모든 양의 약수의 합 $q$는\n$$\\begin{aligned} q &= (1 + 2 + 2^2 + 2^3 + 2^4)(1 + 5 + 5^2) \\\\ &= (1 + 2 + 4 + 8 + 16)(1 + 5 + 25) \\\\ &= 31 \\times 31 = 961 \\end{aligned}$$\n그러므로 $p + q = 15 + 961 = 976$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수의 양의 약수의 개수와 총합을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해 후 약수 개수 및 등비수열 합 전개만으로 끝나는 계산 문항이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소인수분해를 통해 약수 개수 공식과 등비합 곱 공식을 모두 정확히 적용해야 한다.",
    "level": "중",
    "primaryMethod": "$400=2^4\\cdot 5^2$로 소인수분해한 뒤 약수의 개수 $p$와 약수의 총합 $q$를 각각 구해 더한다.",
    "decisiveStep": "약수의 합을 두 등비수열의 합의 곱 $31\\times 31=961$로 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "등비수열의 합",
      "l4": "약수의 개수와 총합"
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
        "자연수",
        "약수"
      ],
      "goal": [
        "합",
        "개수"
      ],
      "method": [
        "소인수분해",
        "등비수열"
      ],
      "condition": [
        "자연수"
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
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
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
      "단답형",
      "수열"
    ],
    "content": "첫째항이 $2$인 수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 할 때, 수열 $\\{a_n\\}$이 모든 자연수 $n$에 대하여 다음 조건을 만족시킨다.<br><br>(가) $S_{2n} = 0$<br>(나) 수열 $\\{a_n a_{n+1}\\}$은 공비가 $0$이 아닌 등비수열이다.<br><br>$S_7 = 54$일 때, $S_{11}$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$486$",
    "solution": "조건 (가)에 의하여 $S_{2n} = 0$이므로\n$$S_2 = a_1 + a_2 = 0 \\implies a_2 = -2$$\n또한 $S_{2n+1} = S_{2n} + a_{2n+1} = a_{2n+1}$이고, $a_{2n+1} + a_{2n+2} = S_{2n+2} - S_{2n} = 0$이므로 $a_{2n+2} = -a_{2n+1}$이다.\n조건 (나)에서 수열 $\\{a_n a_{n+1}\\}$의 공비를 $r$ ($r \\ne 0$)이라 하면\n$$a_1 a_2 = -4, \\quad a_2 a_3 = -2a_3 = -4r \\implies a_3 = 2r$$\n$$a_3 a_4 = -a_3^2 = -4r^2, \\quad a_4 a_5 = -a_3 a_5 = -4r^3 \\implies a_5 = 2r^2$$\n같은 방법으로 $a_{2m+1} = 2r^m$이 성립한다.\n$S_7 = a_7 = 2r^3 = 54$이므로 $r^3 = 27 \\implies r = 3$이다.\n따라서\n$$S_{11} = a_{11} = 2r^5 = 2 \\times 3^5 = 2 \\times 243 = 486$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분합 조건과 인접항 곱의 등비수열 조건으로 홀수 번째 부분합을 구하는 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "짝수항 소거와 홀수항 등비 규칙 도출만으로 완결되는 수식 문항이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 조건을 결합해 짝수항 소거와 홀수항의 등비 규칙을 스스로 이끌어내야 한다.",
    "level": "상",
    "primaryMethod": "조건 (가)로 $a_{2m}=-a_{2m-1}$과 $S_{2m+1}=a_{2m+1}$을 도출하고, 조건 (나)로 홀수항 공비를 구한다.",
    "decisiveStep": "$a_{2m+1}=2r^m$ 규칙을 찾아 $S_7=2r^3=54$에서 $r=3$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "부분합 조건과 등비수열 추론"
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
        "등비수열",
        "첫째항"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "일반항",
        "공비"
      ],
      "condition": [
        "자연수"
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
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-05",
    "subUnitKey": "H22-A-05-CORE",
    "conceptClusterKey": "H22-A-05-CORE",
    "category": "삼각함수",
    "tags": [
      "단답형",
      "삼각함수"
    ],
    "content": "그림과 같이 길이가 $12$인 선분 $\\mathrm{AB}$를 지름으로 하는 반원이 있다. 선분 $\\mathrm{AB}$의 중점을 $\\mathrm{O}$라 하고, 호 $\\mathrm{AB}$ 위의 점 $\\mathrm{C}$에 대하여 점 $\\mathrm{A}$를 지나고 선분 $\\mathrm{OC}$와 평행한 직선과 호 $\\mathrm{AB}$의 교점을 $\\mathrm{P}$, 선분 $\\mathrm{OC}$와 선분 $\\mathrm{BP}$의 교점을 $\\mathrm{Q}$라 하자.<br>점 $\\mathrm{Q}$를 지나고 선분 $\\mathrm{PO}$와 평행한 직선과 선분 $\\mathrm{OB}$의 교점을 $\\mathrm{D}$라 하자. $\\angle\\mathrm{CAB} = \\dfrac{\\pi}{6}$라 할 때, 삼각형 $\\mathrm{QDB}$의 넓이를 $S$, 삼각형 $\\mathrm{PQC}$의 넓이를 $T$라 하자. $S + T$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{27\\sqrt{3}}{4}$",
    "solution": "반원의 반지름의 길이는 $6$이다. $\\overline{\\mathrm{OA}} = \\overline{\\mathrm{OC}} = 6$이고 $\\angle\\mathrm{CAB} = \\frac{\\pi}{6}$이므로 $\\angle\\mathrm{OCA} = \\frac{\\pi}{6}$, $\\angle\\mathrm{COB} = \\frac{\\pi}{3}$이다.\n$\\overline{\\mathrm{AP}} \\parallel \\overline{\\mathrm{OC}}$이므로 $\\angle\\mathrm{PAB} = \\angle\\mathrm{COB} = \\frac{\\pi}{3}$이고, 반원에 대한 원주각이므로 $\\angle\\mathrm{APB} = \\frac{\\pi}{2}$이다.\n따라서 직각삼각형 $\\mathrm{APB}$에서 $\\overline{\\mathrm{AP}} = 6$, $\\overline{\\mathrm{BP}} = 6\\sqrt{3}$이며 $\\triangle\\mathrm{AOP}$는 한 변이 $6$인 정삼각형이다.\n$\\angle\\mathrm{POB} = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$이고 $\\angle\\mathrm{COB} = \\frac{\\pi}{3}$이므로 $\\angle\\mathrm{POC} = \\frac{\\pi}{3}$이다.\n또한 $\\overline{\\mathrm{AP}} \\parallel \\overline{\\mathrm{OC}}$이고 $\\overline{\\mathrm{OP}} = \\overline{\\mathrm{OC}} = 6$이며 $\\angle\\mathrm{APB} = \\frac{\\pi}{2}$이므로 $\\angle\\mathrm{OQB} = \\frac{\\pi}{2}$이다.\n직각삼각형 $\\mathrm{OQB}$에서 $\\angle\\mathrm{QOB} = \\frac{\\pi}{3}$, $\\overline{\\mathrm{OB}} = 6$이므로\n$$\\overline{\\mathrm{OQ}} = 3, \\quad \\overline{\\mathrm{QB}} = 3\\sqrt{3}, \\quad \\overline{\\mathrm{QC}} = 6 - 3 = 3, \\quad \\overline{\\mathrm{PQ}} = 6\\sqrt{3} - 3\\sqrt{3} = 3\\sqrt{3}$$\n- $\\triangle\\mathrm{PQC}$는 $\\angle\\mathrm{PQC} = \\frac{\\pi}{2}$인 직각삼각형이므로\n$$T = \\frac{1}{2} \\cdot \\overline{\\mathrm{PQ}} \\cdot \\overline{\\mathrm{QC}} = \\frac{1}{2} \\cdot 3\\sqrt{3} \\cdot 3 = \\frac{9\\sqrt{3}}{2}$$\n- $\\overline{\\mathrm{QD}} \\parallel \\overline{\\mathrm{PO}}$이므로 $\\triangle\\mathrm{QDB} \\sim \\triangle\\mathrm{POB}$이고 $\\overline{\\mathrm{QB}} : \\overline{\\mathrm{PB}} = 1 : 2$이므로 넓이 비는 $1 : 4$이다.\n$$\\triangle\\mathrm{POB} = \\frac{1}{2} \\cdot 6 \\cdot 6 \\sin\\frac{2\\pi}{3} = 9\\sqrt{3} \\implies S = \\frac{1}{4} \\triangle\\mathrm{POB} = \\frac{9\\sqrt{3}}{4}$$\n\n따라서 $S + T = \\frac{9\\sqrt{3}}{4} + \\frac{9\\sqrt{3}}{2} = \\frac{27\\sqrt{3}}{4}$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "SEMICIRCLE_PARALLEL_CHORDS_AREAS",
      "domain": "[-8, 8]",
      "elements": [
        "AB=12 지름 반원, 중점 O",
        "호 AB 위 점 C, P (AP // OC)",
        "OC와 BP의 교점 Q",
        "Q에서 PO에 평행한 직선과 OB의 교점 D",
        "∠CAB=pi/6, 삼각형 QDB와 PQC"
      ],
      "reason": "원본에 그림이 포함된 문항으로 반원 위의 평행선, 교점 Q, D와 두 삼각형을 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SEMICIRCLE_PARALLEL_CHORDS_AREAS",
      "domain": "[-8, 8]",
      "elements": [
        "보조선 AP, OP, AC",
        "직각 표식 ∠APB=90°, ∠OQB=90°",
        "길이 OQ=3, QC=3, QB=3sqrt(3), PQ=3sqrt(3)"
      ],
      "reason": "평행선 동위각과 지름 원주각 직각을 보조선으로 표시해 닮음비 1:2와 직각삼각형 넓이를 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원의 원주각, 평행선 동위각, 직각삼각형 삼각비, 닮음 넓이 비를 모두 결합해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "반지름 $6$과 평행선 동위각·원주각 직각을 이용해 $\\overline{\\mathrm{OQ}}=3, \\overline{\\mathrm{QB}}=3\\sqrt{3}$ 및 $\\triangle\\mathrm{QDB}\\sim\\triangle\\mathrm{POB}$ 넓이 비 $1:4$를 구한다.",
    "decisiveStep": "$\\angle\\mathrm{APB}=\\angle\\mathrm{OQB}=\\frac{\\pi}{2}$와 $1:2$ 중점 연결 닮음을 찾아 $S, T$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "반원·평행선·닮음 넓이"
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
        "반원",
        "지름",
        "평행",
        "각"
      ],
      "goal": [
        "넓이",
        "합"
      ],
      "method": [
        "원주각",
        "닮음비",
        "삼각형넓이공식"
      ],
      "condition": []
    },
    "hold": "",
    "image": "assets/images/26_팔마고_1학기_기말_고2_대수_유사3/q17-problem.svg",
    "imageAlt": "지름 12인 반원의 호 위에 C와 P가 있다. AP와 OC, QD와 PO는 각각 평행이다. Q는 OC와 BP의 교점이고 D는 OB 위에 있다. 색칠한 두 삼각형은 QDB와 PQC이며 각 CAB는 30도이다."
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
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
    "content": "공차가 자연수인 등차수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. 어떤 자연수 $k$에 대하여<br>$a_k + a_{k+1} + a_{k+2} = 39, \\quad S_{k+4} = 13$<br>이 성립할 때, $a_{k+5}$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$29$",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$ ($d$는 자연수)라 하면 등차중항에 의해\n$$a_k + a_{k+1} + a_{k+2} = 3a_{k+1} = 39 \\implies a_{k+1} = 13$$\n따라서 $a_1 = 13 - kd$, $a_{k+4} = 13 + 3d$이므로\n$$S_{k+4} = \\frac{(k + 4)(a_1 + a_{k+4})}{2} = \\frac{(k + 4)\\{26 - (k - 3)d\\}}{2} = 13$$\n$$(k + 4)\\{26 - (k - 3)d\\} = 26$$\n$k \\ge 1$이므로 $k + 4 \\ge 5$인 $26$의 약수는 $13, 26$뿐이다.\n- $k + 4 = 13$ ($k = 9$)일 때: $26 - 6d = 2 \\implies d = 4$ (자연수, 성립)\n- $k + 4 = 26$ ($k = 22$)일 때: $26 - 19d = 1 \\implies 19d = 25$ (자연수 $d$ 없음)\n\n따라서 $k = 9$, $d = 4$이므로\n$$a_{k+5} = a_{k+1} + 4d = 13 + 4 \\times 4 = 29$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 공차 등차수열의 부정방정식을 풀어 특정 항을 구하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항 대입 후 약수 분류로 $k, d$를 확정하는 순수 계산 문항이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차중항과 합 공식으로 부정방정식을 세우고 약수 조건으로 유일해를 찾아야 한다.",
    "level": "상",
    "primaryMethod": "등차중항으로 $a_{k+1}=13$을 구하고 $S_{k+4}=13$을 정수 부정방정식 $(k+4)\\{26-(k-3)d\\}=26$으로 푼다.",
    "decisiveStep": "$26$의 약수 $k+4\\ge 5$를 $13, 26$으로 분류해 $k=9, d=4$를 유일하게 찾는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열의 합",
      "l4": "자연수 공차 부정방정식"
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
        "수열의합",
        "자연수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등차중항",
        "부정방정식",
        "경우분류"
      ],
      "condition": [
        "자연수"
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
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "서술형",
      "수열"
    ],
    "content": "$n \\ge 2$인 모든 자연수 $n$에 대하여 다음 부등식이 성립함을 수학적 귀납법으로 증명하시오.<br>$1 + \\dfrac{1}{\\sqrt{2}} + \\dfrac{1}{\\sqrt{3}} + \\cdots + \\dfrac{1}{\\sqrt{n}} > \\sqrt{n}$<br>[6점, 부분점수 있음]",
    "choices": [],
    "answer": "주어진 부등식은 $2$ 이상인 모든 자연수 $n$에 대하여 성립한다. (풀이 참조)",
    "solution": "(ⅰ) $n = 2$일 때\n$(\\text{좌변}) = 1 + \\frac{1}{\\sqrt{2}} > 1 + \\frac{1}{2} = \\frac{3}{2} > \\sqrt{2} = (\\text{우변})$\n(또는 $\\left(1 + \\frac{1}{\\sqrt{2}}\\right)^2 = \\frac{3}{2} + \\sqrt{2} > 2 = (\\sqrt{2})^2$이고 양변이 양수이므로 성립한다.)\n\n(ⅱ) $n = k$ ($k \\ge 2$)일 때 주어진 부등식이 성립한다고 가정하자.\n$$1 + \\frac{1}{\\sqrt{2}} + \\cdots + \\frac{1}{\\sqrt{k}} > \\sqrt{k}$$\n양변에 $\\frac{1}{\\sqrt{k + 1}}$을 더하면\n$$1 + \\frac{1}{\\sqrt{2}} + \\cdots + \\frac{1}{\\sqrt{k}} + \\frac{1}{\\sqrt{k + 1}} > \\sqrt{k} + \\frac{1}{\\sqrt{k + 1}}$$\n한편\n$$\\begin{aligned} \\left(\\sqrt{k} + \\frac{1}{\\sqrt{k + 1}}\\right) - \\sqrt{k + 1} &= \\frac{1}{\\sqrt{k + 1}} - (\\sqrt{k + 1} - \\sqrt{k}) \\\\ &= \\frac{1}{\\sqrt{k + 1}} - \\frac{1}{\\sqrt{k + 1} + \\sqrt{k}} > 0 \\end{aligned}$$\n이므로 $\\sqrt{k} + \\frac{1}{\\sqrt{k + 1}} > \\sqrt{k + 1}$이다.\n따라서 $n = k + 1$일 때도 주어진 부등식이 성립한다.\n\n(ⅰ), (ⅱ)에 의하여 $n \\ge 2$인 모든 자연수 $n$에 대하여 주어진 부등식이 성립한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리수 역수의 합 부등식을 수학적 귀납법으로 증명하는 순수 수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리화 대소 비교로 귀납 단계를 완결하는 증명 문항이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "귀납 가정에서 얻은 식과 목표 우변의 차를 유리화로 양수임을 엄밀히 보여야 한다.",
    "level": "상",
    "primaryMethod": "$n=2$ 확인 후 귀납 가정 양변에 $\\frac{1}{\\sqrt{k+1}}$을 더하고 $\\sqrt{k}+\\frac{1}{\\sqrt{k+1}}-\\sqrt{k+1}>0$임을 보인다.",
    "decisiveStep": "$\\sqrt{k+1}-\\sqrt{k}=\\frac{1}{\\sqrt{k+1}+\\sqrt{k}} < \\frac{1}{\\sqrt{k+1}}$로 대소 비교를 완성하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "부등식의 증명"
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
        "부등식",
        "수열"
      ],
      "goal": [
        "증명"
      ],
      "method": [
        "수학적귀납법",
        "유리화",
        "대소비교"
      ],
      "condition": [
        "자연수"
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
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-07",
    "subUnitKey": "H22-A-07-SEQUENCE_SUM",
    "conceptClusterKey": "H22-A-07-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "그림과 같이 직각을 낀 두 변의 길이가 $4$인 직각이등변삼각형이 있다. 이 직각이등변삼각형의 빗변에 $2$개의 꼭짓점이 있고, 직각을 낀 두 변에 나머지 $2$개의 꼭짓점이 있는 정사각형에 색칠하여 얻은 그림을 $R_1$이라 하자.<br>그림 $R_1$에서 합동인 $2$개의 직각이등변삼각형의 각각 빗변에 $2$개의 꼭짓점이 있고, 직각을 낀 두 변에 나머지 $2$개의 꼭짓점이 있는 $2$개의 정사각형에 색칠하여 얻은 그림을 $R_2$라 하자.<br>이와 같은 과정을 계속하여 $k$번째 얻은 그림 $R_k$에 색칠되어 있는 모든 정사각형의 넓이의 합을 $S_k$라 할 때, 모든 자연수 $k$에 대하여 $S_k = \\dfrac{q}{p}\\left(1 - \\left(\\dfrac{m}{n}\\right)^{2k}\\right)$이라 한다. $p + q + m + n$의 값을 구하는 풀이과정과 답을 서술하시오. (단, $p, q, m, n$은 자연수이고, $p, q$와 $m, n$은 각각 서로소이다.) [7점, 부분점수 있음]",
    "choices": [],
    "answer": "$42$",
    "solution": "처음 직각이등변삼각형의 직각을 낀 두 변의 길이가 $4$이므로 빗변의 길이는 $4\\sqrt{2}$이다.\n$R_1$에서 색칠된 정사각형의 한 변의 길이를 $s$라 하면 빗변 양끝에 남는 두 삼각형은 직각이등변삼각형이므로 빗변의 길이는 $s + s + s = 3s$이다.\n$$3s = 4\\sqrt{2} \\implies s = \\frac{4\\sqrt{2}}{3}$$\n첫 번째 정사각형의 넓이는\n$$A_1 = s^2 = \\left(\\frac{4\\sqrt{2}}{3}\\right)^2 = \\frac{32}{9}$$\n다음 단계에서 생기는 작은 직각이등변삼각형 $2$개는 직각변의 길이가 $s = \\frac{4\\sqrt{2}}{3}$이므로 원래 삼각형과의 닮음비는 $\\frac{s}{4} = \\frac{\\sqrt{2}}{3}$이고, 넓이 비는 $\\left(\\frac{\\sqrt{2}}{3}\\right)^2 = \\frac{2}{9}$이다.\n삼각형 개수가 매 단계 $2$배가 되므로 새로 추가되는 정사각형 넓이 합은 공비가 $r = 2 \\times \\frac{2}{9} = \\frac{4}{9}$인 등비수열을 이룬다.\n따라서 모든 자연수 $k$에 대하여\n$$\\begin{aligned} S_k &= \\frac{\\frac{32}{9}\\left(1 - \\left(\\frac{4}{9}\\right)^k\\right)}{1 - \\frac{4}{9}} \\\\ &= \\frac{32}{9} \\cdot \\frac{9}{5}\\left(1 - \\left(\\left(\\frac{2}{3}\\right)^2\\right)^k\\right) \\\\ &= \\frac{32}{5}\\left(1 - \\left(\\frac{2}{3}\\right)^{2k}\\right) \\end{aligned}$$\n주어진 식에서 $\\dfrac{S_2-S_1}{S_1}=\\left(\\dfrac{m}{n}\\right)^2$이고, 이 비는 $\\dfrac49$이므로 $\\dfrac{m}{n}=\\dfrac23$이다. 이를 $S_1$의 식에 대입하면 $\\dfrac{q}{p}=\\dfrac{32}{5}$이다. 그러므로 $p = 5$, $q = 32$, $m = 2$, $n = 3$이고\n$$p + q + m + n = 5 + 32 + 2 + 3 = 42$$",
    "questionPlan": {
      "status": "ADD",
      "kind": "RIGHT_ISOSCELES_FRACTAL_SQUARES",
      "domain": "[0, 5]",
      "elements": [
        "직각변 길이 4인 직각이등변삼각형",
        "R_1 내접 정사각형(빗변에 2꼭짓점, 두 변에 2꼭짓점)",
        "R_2 양쪽 작은 직각이등변삼각형 내 정사각형 2개"
      ],
      "reason": "원본에 그림이 포함된 프랙탈 도형 문항으로 R_1과 R_2의 내접 정사각형 배치를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "RIGHT_ISOSCELES_FRACTAL_SQUARES",
      "domain": "[0, 5]",
      "elements": [
        "빗변 3등분 s+s+s=4sqrt(2) 표시",
        "45° 각 표식 및 닮음 직각이등변삼각형 강조"
      ],
      "reason": "빗변 위 세 선분이 모두 s로 같아 s=4sqrt(2)/3이 됨과 닮음비 sqrt(2)/3을 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형 닮음비와 개수 증가율을 결합해 첫째항과 공비를 구하고 6항 합을 기약분수로 정리해야 한다.",
    "level": "상",
    "primaryMethod": "빗변 3등분으로 첫 정사각형 변 $s=\\frac{4\\sqrt{2}}{3}$과 첫 넓이 $\\frac{32}{9}$, 닮음비와 개수 곱으로 공비 $\\frac{4}{9}$를 구해 $S_6$을 계산한다.",
    "decisiveStep": "정사각형의 한 변이 $3s=4\\sqrt{2}$임을 찾고 공비 $2\\times(\\frac{\\sqrt{2}}{3})^2=\\frac{4}{9}$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "도형 닮음 등비수열 합"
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
        "직각이등변삼각형",
        "정사각형",
        "길이"
      ],
      "goal": [
        "수열의합",
        "합"
      ],
      "method": [
        "닮음비",
        "등비수열"
      ],
      "condition": [
        "서로소",
        "자연수"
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
    "points": 7,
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
    "content": "그림과 같이 $\\overline{\\mathrm{AB}} = 3$, $\\cos(\\angle\\mathrm{BAC}) = \\dfrac{\\sqrt{2}}{4}$인 삼각형 $\\mathrm{ABC}$가 있다. 선분 $\\mathrm{AC}$ 위의 한 점 $\\mathrm{D}$에 대하여 직선 $\\mathrm{BD}$가 삼각형 $\\mathrm{ABC}$의 외접원과 만나는 점 중 $\\mathrm{B}$가 아닌 점을 $\\mathrm{E}$라 하자. $\\overline{\\mathrm{DE}} = 4$, $\\overline{\\mathrm{CD}} + \\overline{\\mathrm{CE}} = 4\\sqrt{2}$일 때, 삼각형 $\\mathrm{ABC}$의 외접원의 넓이를 구하는 풀이과정과 답을 서술하시오. [7점, 부분점수 있음]",
    "choices": [],
    "answer": "$\\dfrac{232\\pi}{9}$",
    "solution": "$\\overline{\\mathrm{CD}} = x$, $\\overline{\\mathrm{CE}} = y$라 하면 $x + y = 4\\sqrt{2}$이다.\n네 점 $\\mathrm{A, B, C, E}$가 한 원 위에 있으므로 호 $\\mathrm{BC}$에 대한 원주각이 같아\n$$\\angle\\mathrm{CED} = \\angle\\mathrm{CEB} = \\angle\\mathrm{CAB} = A$$\n삼각형 $\\mathrm{CDE}$에서 코사인법칙에 의하여\n$$x^2 = y^2 + 4^2 - 2 \\cdot 4 \\cdot y \\cos A = y^2 + 16 - 2\\sqrt{2}y$$\n$x = 4\\sqrt{2} - y$를 대입하면\n$$\\begin{aligned} (4\\sqrt{2} - y)^2 &= y^2 + 16 - 2\\sqrt{2}y \\\\ 32 - 8\\sqrt{2}y + y^2 &= y^2 + 16 - 2\\sqrt{2}y \\\\ 6\\sqrt{2}y &= 16 \\implies y = \\frac{4\\sqrt{2}}{3}, \\quad x = \\frac{8\\sqrt{2}}{3} \\end{aligned}$$\n맞꼭지각 $\\angle\\mathrm{CDE} = \\angle\\mathrm{BDA}$이고 $\\angle\\mathrm{CED} = \\angle\\mathrm{BAD}$이므로 $\\triangle\\mathrm{CDE} \\sim \\triangle\\mathrm{BDA}$ (AA 닮음)이다.\n$$\\frac{\\overline{\\mathrm{CE}}}{\\overline{\\mathrm{BA}}} = \\frac{\\overline{\\mathrm{DE}}}{\\overline{\\mathrm{DA}}} \\implies \\frac{4\\sqrt{2}/3}{3} = \\frac{4}{\\overline{\\mathrm{DA}}} \\implies \\overline{\\mathrm{DA}} = \\frac{9}{\\sqrt{2}}$$\n따라서 $\\overline{\\mathrm{AC}} = \\overline{\\mathrm{CD}} + \\overline{\\mathrm{DA}} = \\frac{8\\sqrt{2}}{3} + \\frac{9}{\\sqrt{2}} = \\frac{43}{3\\sqrt{2}}$이다.\n삼각형 $\\mathrm{ABC}$에서 코사인법칙을 적용하면\n$$\\begin{aligned} \\overline{\\mathrm{BC}}^2 &= 3^2 + \\left(\\frac{43}{3\\sqrt{2}}\\right)^2 - 2 \\cdot 3 \\cdot \\frac{43}{3\\sqrt{2}} \\cdot \\frac{\\sqrt{2}}{4} \\\\ &= 9 + \\frac{1849}{18} - \\frac{43}{2} = \\frac{162 + 1849 - 387}{18} = \\frac{812}{9} \\end{aligned}$$\n한편 $\\sin^2 A = 1 - \\cos^2 A = 1 - \\frac{2}{16} = \\frac{7}{8}$이고, 외접원의 반지름을 $R$이라 하면 사인법칙 $2R = \\frac{\\overline{\\mathrm{BC}}}{\\sin A}$에서\n$$4R^2 = \\frac{\\overline{\\mathrm{BC}}^2}{\\sin^2 A} = \\frac{812/9}{7/8} = \\frac{928}{9} \\implies R^2 = \\frac{232}{9}$$\n따라서 삼각형 $\\mathrm{ABC}$의 외접원의 넓이는 $\\pi R^2 = \\dfrac{232\\pi}{9}$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_INSCRIBED_TRIANGLE_CHORD_INTERSECTION",
      "domain": "[-10, 10]",
      "elements": [
        "삼각형 ABC와 외접원",
        "AC 위 점 D, BD 연장선과 원의 교점 E",
        "AB=3, DE=4, CE, CD 연결선"
      ],
      "reason": "원본에 그림이 포함된 문항으로 외접원에 내접하는 삼각형 ABC와 현 AC, BE의 교점 D, 점 E를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_INSCRIBED_TRIANGLE_CHORD_INTERSECTION",
      "domain": "[-10, 10]",
      "elements": [
        "원주각 ∠CED=∠CAB 표식",
        "△CDE ~ △BDA 닮음",
        "CD, CE, DA, AC 길이 표식"
      ],
      "reason": "원주각으로 ∠CED=A를 찾고 닮음으로 DA를 구해 △ABC에 코사인·사인법칙을 적용함을 시각화한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각, 코사인법칙 연립, 삼각형 닮음, 외접원 사인법칙을 모두 연결하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "원주각과 코사인법칙으로 $\\overline{\\mathrm{CD}}, \\overline{\\mathrm{CE}}$를 구하고, $\\triangle\\mathrm{CDE}\\sim\\triangle\\mathrm{BDA}$ 닮음으로 $\\overline{\\mathrm{AC}}$를 구한 뒤 코사인·사인법칙으로 외접원 넓이를 계산한다.",
    "decisiveStep": "$\\angle\\mathrm{CED}=A$와 $\\triangle\\mathrm{CDE}\\sim\\triangle\\mathrm{BDA}$ 닮음을 연결해 $\\overline{\\mathrm{AC}}$를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "원주각 닮음과 외접원 넓이"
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
        "원",
        "코사인",
        "길이"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "원주각",
        "닮음비",
        "코사인법칙",
        "사인법칙"
      ],
      "condition": [
        "외접"
      ]
    },
    "hold": "",
    "image": "assets/images/26_팔마고_1학기_기말_고2_대수_유사3/q21-problem.svg",
    "imageAlt": "원 위의 A, B, C, E를 표시한다. 현 AC와 현 BE가 D에서 교차한다. AB는 3이고 DE는 4이다.",
    "solutionImage": "assets/images/26_팔마고_1학기_기말_고2_대수_유사3/q21-solution.svg",
    "solutionImageAlt": "각 BAD와 각 CED에 같은 각 표시가 있다. D의 맞꼭지각까지 대응하므로, 굵게 표시한 BDA와 강조 표시한 CDE 삼각형은 닮음이다.",
    "solutionImageCaption": "같은 현을 보는 두 원주각을 같은 호로 표시하여 △BDA와 △CDE의 닮음을 읽는다."
  }
];
