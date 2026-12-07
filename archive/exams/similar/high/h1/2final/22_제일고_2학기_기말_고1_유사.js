window.examTitle = "22_제일고_2학기_기말_고1_유사";

window.examDisplayTitle = "22_제일고_2학기_기말_고1_유사";

window.examMeta = {
  "stem": "22_제일고_2학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/2final/22_제일고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "subject": "고1",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-17"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "역함수 구하기"
    ],
    "content": "그림은 두 함수 $f: X \\to Y$, $g: Y \\to X$를 나타낸 것이다. (단, $X =\\{1, 3, 5\\}$, $Y =\\{2, 4, 6\\}$이고 $f(1)=4, f(3)=6, f(5)=2$, $g(2)=3, g(4)=5, g(6)=1$이다.) $(f \\circ g)(6) + (f \\circ g)^{-1}(6)$의 값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "그림에서 $f(1) = 4$, $f(3) = 6$, $f(5) = 2$이고 $g(2) = 3$, $g(4) = 5$, $g(6) = 1$입니다.\n\n$$(f \\circ g)(6) = f(g(6)) = f(1) = 4$$\n\n\n\n$$(f \\circ g)(2) = f(g(2)) = f(3) = 6 \\implies (f \\circ g)^{-1}(6) = 2$$\n\n따라서 구하는 값은 $4 + 2 = 6$입니다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "set-diagram-figure-v1",
      "reason": "발문에서 주어진 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "풀이에서 동일한 원래 조건을 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "화살표 대응 그림에서 정의대로 두 번 따라가면 즉시 구해지는 1단계 문항",
    "primaryMethod": "대응표에서 g(6)=1, f(1)=4와 (f∘g)(2)=6을 읽어 함숫값과 역함숫값을 합산",
    "decisiveStep": "(f∘g)(2)=f(g(2))=f(3)=6으로부터 (f∘g)^{-1}(6)=2를 역추적",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "역함수",
      "l4": "역함수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INVERSE_COMPOSITION",
      "templateKey": "TPL_INVERSE_COMPOSITION_VALUE",
      "why": "(f∘g)(2)=f(g(2))=f(3)=6으로부터 (f∘g)^{-1}(6)=2를 역추적"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "대응",
            "src": "stem"
          },
          {
            "term": "합성함수",
            "src": "stem"
          },
          {
            "term": "역함수",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "집합",
            "src": "stem"
          },
          {
            "term": "일대일대응",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_INVERSE_COMPOSITION",
    "templateKey": "TPL_INVERSE_COMPOSITION_VALUE",
    "image": "assets/images/22_제일고_2학기_기말_고1_유사/q1-problem.svg",
    "imageAlt": "집합 X와 Y 사이에 정의된 두 함수의 각 대응. 실선은 f, 점선은 g이다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_제일고_2학기_기말_고1_유사/q1-problem.plan.json",
    "solutionImage": "assets/images/22_제일고_2학기_기말_고1_유사/q1-problem.svg",
    "solutionImageAlt": "집합 X와 Y 사이에 정의된 두 함수의 각 대응. 실선은 f, 점선은 g이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "평행이동"
    ],
    "content": "함수 $y = \\frac{2x + 3}{x - 1}$의 그래프에 대한 다음 설명 중 옳은 것은?",
    "choices": [
      "$y = -\\frac{5}{x}$의 그래프를 평행이동한 것이다.",
      "정의역은 $\\{x \\mid x \\ne -1\\}$인 실수이다.",
      "점 $(1, 2)$에 대하여 대칭이다.",
      "$x$축과 점 $\\left(\\frac{3}{2}, 0\\right)$에서 만난다.",
      "제$4$사분면을 지나지 않는다."
    ],
    "answer": "③",
    "solution": "$$y = \\frac{2x + 3}{x - 1} = \\frac{2(x - 1) + 5}{x - 1} = \\frac{5}{x - 1} + 2$$\n\n* ① $y = \\frac{5}{x}$의 그래프를 평행이동한 것이므로 거짓입니다.\n* ② 점근선이 $x = 1$이므로 정의역은 $\\{x \\mid x \\ne 1\\}$인 실수입니다. (거짓)\n* ③ 두 점근선 $x = 1$, $y = 2$의 교점 $(1, 2)$에 대하여 대칭입니다. (참)\n* ④ $y = 0$일 때 $x = -\\frac{3}{2}$이므로 $x$축과 점 $\\left(-\\frac{3}{2}, 0\\right)$에서 만납니다. (거짓)\n* ⑤ $x = \\frac{1}{2}$일 때 $y = -8$이므로 제$4$사분면을 지납니다. (거짓) 따라서 옳은 것은 ③입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 변환 후 5개 선지의 성질을 차례로 검증해야 하는 기본 문항",
    "primaryMethod": "y=(2x+3)/(x-1)을 표준형 5/(x-1)+2로 변형해 점근선, 대칭점, 절편, 사분면 판정",
    "decisiveStep": "표준형 변환으로 대칭의 중심 (1, 2)와 비례상수 +5 확인",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
      "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT",
      "why": "표준형 변환으로 대칭의 중심 (1, 2)와 비례상수 +5 확인"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "표준형",
            "src": "stem"
          },
          {
            "term": "점근선",
            "src": "stem"
          },
          {
            "term": "대칭성",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "정의역",
            "src": "stem"
          },
          {
            "term": "절편",
            "src": "stem"
          },
          {
            "term": "사분면",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-108"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "그래프 대칭"
    ],
    "content": "직선 $y = x$와 $x \\ge 0$에서 정의된 두 함수 $y = f(x)$, $y = g(x)$의 그래프가 있다. 두 함수 $f, g$의 역함수가 존재할 때, $f(g^{-1}(d))$의 값으로 알맞은 것은? (단, 모든 점선은 $x$축 또는 $y$축에 평행하고, 그래프의 점선에서 $g(c) = d$, $f(c) = e$이다.)",
    "choices": [
      "$a$",
      "$b$",
      "$c$",
      "$d$",
      "$e$"
    ],
    "answer": "⑤",
    "solution": "그림의 점선에서 $g(c) = d$이므로 역함수의 정의에 의하여\n\n$$g^{-1}(d) = c$$\n\n이어서 $x = c$일 때 $f(c) = e$이므로\n\n$$f(g^{-1}(d)) = f(c) = e$$",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "multi-curve-figure-v1",
      "reason": "발문에서 주어진 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "풀이에서 동일한 원래 조건을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점선을 따라 역함수와 원함수의 값을 2단계로 읽는 그래프 해석 문항",
    "primaryMethod": "y=x 대칭 격자에서 g(c)=d를 읽어 g^{-1}(d)=c를 구한 뒤 f(c)=e 판독",
    "decisiveStep": "y축 눈금 d에서 y=g(x)를 거슬러 x좌표 c를 찾는 역함수 판독",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "역함수",
      "l4": "그래프 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITION_EVALUATION",
      "templateKey": "TPL_COMPOSITION_GRAPH_TRACE_VALUE",
      "why": "y축 눈금 d에서 y=g(x)를 거슬러 x좌표 c를 찾는 역함수 판독"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "역함수",
            "src": "stem"
          },
          {
            "term": "합성함수",
            "src": "stem"
          },
          {
            "term": "그래프",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "일대일대응",
            "src": "stem"
          },
          {
            "term": "대칭성",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_GRAPH_TRACE_VALUE",
    "image": "assets/images/22_제일고_2학기_기말_고1_유사/q3-problem.svg",
    "imageAlt": "두 함수의 그래프에서 세로 점선의 가로좌표가 c이고, 그곳에서 두 가로 점선의 높이가 각각 g(c)=d, f(c)=e이다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_제일고_2학기_기말_고1_유사/q3-problem.plan.json",
    "solutionImage": "assets/images/22_제일고_2학기_기말_고1_유사/q3-problem.svg",
    "solutionImageAlt": "두 함수의 그래프에서 세로 점선의 가로좌표가 c이고, 그곳에서 두 가로 점선의 높이가 각각 g(c)=d, f(c)=e이다.",
    "solutionImageSize": "full"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "단계별 선택"
    ],
    "content": "$1$부터 $9$까지의 자연수 중에서 서로 다른 $3$개의 수를 선택할 때, 선택한 $3$개의 수의 곱이 짝수가 되는 경우의 수는?",
    "choices": [
      "$72$",
      "$74$",
      "$76$",
      "$78$",
      "$80$"
    ],
    "answer": "②",
    "solution": "$1$부터 $9$까지의 자연수 중 홀수는 $1, 3, 5, 7, 9$의 $5$개입니다. 전체에서 서로 다른 $3$개의 수를 선택하는 경우의 수는\n\n$${}_9\\mathrm{C}_3 = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$$\n\n곱이 홀수가 되는 경우는 $5$개의 홀수 중에서 $3$개를 선택하는 경우이므로\n\n$${}_5\\mathrm{C}_3 = \\frac{5 \\times 4}{2 \\times 1} = 10$$\n\n따라서 곱이 짝수가 되는 경우의 수는 여사건에 의하여\n\n$$84 - 10 = 74$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합·곱의 법칙 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "여사건 아이디어를 적용하면 조합 계산 2회로 끝나는 기본 문항",
    "primaryMethod": "전체 조합 {}_9C_3에서 모두 홀수만 뽑는 여사건 {}_5C_3을 차감",
    "decisiveStep": "세 수의 곱이 짝수인 사건의 여사건을 모두 홀수인 사건으로 전환",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "단계별 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_PRINCIPLE_GENERAL_COMPLEMENT",
      "why": "세 수의 곱이 짝수인 사건의 여사건을 모두 홀수인 사건으로 전환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "홀짝",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "구별가능",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_PRINCIPLE_GENERAL_COMPLEMENT"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": null,
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "다음은 자연수 $r$에 대하여 조합의 성질 ${}_8\\mathrm{C}_r = {}_7\\mathrm{C}_r + {}_7\\mathrm{C}_{r-1}$이 성립함을 팩토리얼로 확인하는 과정이다. 그 과정에 적힌 설명 중 옳지 않은 것은?\n\n\n${}_8\\mathrm{C}_r = \\frac{{}_8\\mathrm{P}_r}{r!} = \\frac{8!}{(8-r)!r!}$ … ㉠ ${}_7\\mathrm{C}_r + {}_7\\mathrm{C}_{r-1} = \\frac{7!}{(7-r)!r!} + \\frac{7!}{(8-r)!(r-1)!}$ … ㉡ $= \\frac{(8-r)\\times 7! + r \\times 7!}{(8-r)!r!}$ … ㉢ (단, $0 < r \\le 8$인 자연수) … ㉣ $= \\frac{8!}{(8-r)!r!}$ … ㉤ 이므로 ${}_8\\mathrm{C}_r = {}_7\\mathrm{C}_r + {}_7\\mathrm{C}_{r-1}$이 성립한다.",
    "choices": [
      "㉠",
      "㉡",
      "㉢",
      "㉣",
      "㉤"
    ],
    "answer": "④",
    "solution": "조합 ${}_n\\mathrm{C}_r$은 $n \\ge r$일 때 정의되므로 ㉡의 ${}_7\\mathrm{C}_r$이 정의되려면 $r \\le 7$이어야 합니다. ㉣에서 $r = 8$까지 허용하면 ${}_7\\mathrm{C}_8$이 정의되지 않으므로 $0 < r \\le 8$은 옳지 않습니다. ($1 \\le r \\le 7$이어야 합니다.) 따라서 옳지 않은 것은 ④입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합의 뜻과 계산 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식 전개 자체는 맞으나 경계값 r=8에서 조합의 정의역 오류를 찾아내야 함",
    "primaryMethod": "파스칼 항등식 증명에서 {}_7C_r의 정의 조건 r <= 7과 ㉣의 범위 0 < r <= 8 대조",
    "decisiveStep": "r=8일 때 {}_7C_8이 정의되지 않음을 포착",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_H1_BINOMIAL_IDENTITY_CHECK",
      "why": "r=8일 때 {}_7C_8이 정의되지 않음을 포착"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "팩토리얼",
            "src": "stem"
          },
          {
            "term": "통분",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "범위",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_H1_BINOMIAL_IDENTITY_CHECK"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "경우를 나누어 세기"
    ],
    "content": "$A, B, C, D, E$의 $5$개 영역에 서로 다른 $4$가지 색을 칠하려고 한다. 같은 색을 중복하여 사용해도 좋으나 인접한 영역은 서로 다른 색으로 칠할 때, 칠하는 방법의 수는? (단, $A$와 $E$는 서로 인접하지 않고, $B$와 $C$, $C$와 $D$만 서로 인접하며($B$와 $D$는 인접하지 않으며), $B, C, D$는 모두 $A, E$와 인접한다.)",
    "choices": [
      "$72$",
      "$84$",
      "$96$",
      "$108$",
      "$120$"
    ],
    "answer": "①",
    "solution": "$A$와 $E$가 같은 색인지 다른 색인지에 따라 경우를 나눕니다.\n\n\n1. $A$와 $E$가 같은 색인 경우: $A, E$의 색을 정하는 방법은 $4$가지, $B, C, D$는 그 색을 제외한 $3$가지 색으로 차례로 칠하므로 $3 \\times 2 \\times 2 = 12$가지입니다. 따라서 $4 \\times 12 = 48$가지입니다.\n2. $A$와 $E$가 다른 색인 경우: $A, E$의 색을 정하는 방법은 $4 \\times 3 = 12$가지, $B, C, D$는 두 색을 제외한 $2$가지 색으로 차례로 칠하므로 $2 \\times 1 \\times 1 = 2$가지입니다. 따라서 $12 \\times 2 = 24$가지입니다.\n\n\n합의 법칙에 의하여 구하는 방법의 수는 $48 + 24 = 72$입니다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "발문에서 주어진 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "풀이에서 동일한 원래 조건을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인접 관계에 따라 두 대칭 영역의 색 일치 여부로 경우를 나누어야 하는 표준 문항",
    "primaryMethod": "비인접 영역 A, E의 색이 같은 경우와 다른 경우로 분류해 B-C-D 색칠 수 곱셈",
    "decisiveStep": "A와 E의 동색/이색 여부에 따른 B, C, D 선택지 분기",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_GRAPH_PATH_COLOR",
      "why": "A와 E의 동색/이색 여부에 따른 B, C, D 선택지 분기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          },
          {
            "term": "합의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "인접",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_GRAPH_PATH_COLOR",
    "image": "assets/images/22_제일고_2학기_기말_고1_유사/q6-problem.svg",
    "imageAlt": "A와 E 사이에 B, C, D가 놓여 있다. B와 D는 만나지 않으며 세 가운데 영역은 각각 A와 E에 맞닿는다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_제일고_2학기_기말_고1_유사/q6-problem.plan.json",
    "solutionImage": "assets/images/22_제일고_2학기_기말_고1_유사/q6-problem.svg",
    "solutionImageAlt": "A와 E 사이에 B, C, D가 놓여 있다. B와 D는 만나지 않으며 세 가운데 영역은 각각 A와 E에 맞닿는다.",
    "solutionImageSize": "full"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "무리함수 > 정의역과 치역",
    "tags": [
      "함수",
      "무리함수",
      "정의역과 치역",
      "정의역 조건"
    ],
    "content": "실수 전체의 집합에서 정의된 함수 $$f(x) = \\begin{cases}\\dfrac{x-8}{x-2}&(x>3)\\\\-\\sqrt{3-x}+a&(x\\le3)\\end{cases}$$ 가 다음 조건을 모두 만족시킨다. (가) 치역은 $\\{y \\mid y < 1\\}$이다. (나) 임의의 두 실수 $x_1, x_2$에 대하여 $f(x_1) = f(x_2)$이면 $x_1 = x_2$이다. $f(2)f(k) = 6$일 때, 상수 $k$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$x > 3$일 때 $f(x) = \\frac{x - 8}{x - 2} = 1 - \\frac{6}{x - 2}$이므로 증가하며 치역은 $\\{y \\mid -5 < y < 1\\}$입니다. $x \\le 3$일 때 $f(x) = -\\sqrt{3 - x} + a$는 증가하며 치역은 $\\{y \\mid y \\le a\\}$입니다. 조건 (가), (나)에 의하여 두 치역이 겹치지 않고 $\\{y \\mid y < 1\\}$을 모두 덮어야 하므로\n\n$$a = -5$$\n\n따라서 $f(2) = -\\sqrt{3 - 2} - 5 = -6$이고, $f(2)f(k) = 6$에서 $f(k) = -1$입니다. $x \\le 3$일 때 $f(x) \\le -5$이므로 $k > 3$이어야 합니다.\n\n$$\\frac{k - 8}{k - 2} = -1 \\implies k - 8 = -k + 2 \\implies 2k = 10 \\implies k = 5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정의역과 치역 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각함수의 치역 접합과 일대일 조건 해석, 방정식 분기 판별까지 3단계 이상 추론 필요",
    "primaryMethod": "x>3 유리함수의 치역 (-5, 1)과 x<=3 무리함수의 치역 (-∞, a]를 접합해 a=-5 결정 후 f(k)=-1 풀이",
    "decisiveStep": "일대일함수와 치역 조건으로부터 경계값 a=-5를 구하고 f(k)=-1이 속한 조각 판별",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "정의역과 치역",
      "l4": "정의역 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
      "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_PARAMETER",
      "why": "일대일함수와 치역 조건으로부터 경계값 a=-5를 구하고 f(k)=-1이 속한 조각 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "치역",
            "src": "stem"
          },
          {
            "term": "표준형",
            "src": "stem"
          },
          {
            "term": "방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "조각함수",
            "src": "stem"
          },
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "무리함수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_PARAMETER"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "평행이동"
    ],
    "content": "정의역이 $\\{x \\mid 0 \\le x \\le 4\\}$인 유리함수 $y = \\frac{2x + k}{x + 1}$의 최솟값이 $3$일 때, 상수 $k$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$$y = \\frac{2x + k}{x + 1} = \\frac{2(x + 1) + k - 2}{x + 1} = 2 + \\frac{k - 2}{x + 1}$$\n\n1. $k < 2$이면 $0 \\le x \\le 4$에서 증가하므로 최솟값은 $x = 0$일 때 $k$인데, $k < 2$이므로 $3$이 될 수 없습니다.\n2. $k = 2$이면 항상 $y = 2$이므로 모순입니다.\n3. $k > 2$이면 $0 \\le x \\le 4$에서 감소하므로 최솟값은 $x = 4$일 때입니다.\n\n$$\\frac{8 + k}{4 + 1} = 3 \\implies 8 + k = 15 \\implies k = 7$$\n\n따라서 $k = 7$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미정계수 k-2의 부호에 따른 단조성 경우 분류가 필수인 중난도 문항",
    "primaryMethod": "표준형 2+(k-2)/(x+1)에서 k-2의 부호에 따라 증가·감소를 나누어 최솟값 3 조건 적용",
    "decisiveStep": "k<2인 경우 최솟값 k가 3이 될 수 없음을 배제하고 k>2일 때 x=4에서 최솟값 적용",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "k<2인 경우 최솟값 k가 3이 될 수 없음을 배제하고 k>2일 때 x=4에서 최솟값 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "표준형",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "증가감소",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "구간",
            "src": "stem"
          },
          {
            "term": "최솟값",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 활용",
      "무리함수의 교점"
    ],
    "content": "함수 $y = \\sqrt{-x + 3}$의 그래프와 직선 $y = -x + k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값이 될 수 있는 것은?",
    "choices": [
      "$\\frac{11}{4}$",
      "$\\frac{25}{8}$",
      "$\\frac{13}{4}$",
      "$\\frac{27}{8}$",
      "$\\frac{7}{2}$"
    ],
    "answer": "②",
    "solution": "$y = \\sqrt{3 - x} \\ge 0$이므로 $x = 3 - y^2$입니다. 이를 직선 $y = -x + k$에 대입하면\n\n$$y = -(3 - y^2) + k \\implies y^2 - y + k - 3 = 0$$\n\n이 이차방정식이 $y \\ge 0$에서 서로 다른 두 실근을 가져야 합니다.\n\n\n1. 판별식 $D = (-1)^2 - 4(k - 3) = 13 - 4k > 0 \\implies k < \\frac{13}{4}$\n2. 두 근의 합 $1 > 0$, 두 근의 곱 $k - 3 \\ge 0 \\implies k \\ge 3$\n\n\n따라서 $3 \\le k < \\frac{13}{4}$이므로 선지 중 해당하는 값은 $\\frac{25}{8}$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 활용 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수와 직선의 두 교점 조건에서 시작점 경계와 접선 경계를 동시에 구해야 함",
    "primaryMethod": "y >= 0 조건하에 x = 3 - y^2을 직선에 대입하여 y에 대한 이차방정식의 두 음이 아닌 실근 판별",
    "decisiveStep": "판별식 D > 0과 두 근의 곱 k-3 >= 0을 연립해 3 <= k < 13/4 범위 도출",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 활용",
      "l4": "무리함수의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_GRAPH_INTERSECTION_COUNT",
      "why": "판별식 D > 0과 두 근의 곱 k-3 >= 0을 연립해 3 <= k < 13/4 범위 도출"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "치환",
            "src": "stem"
          },
          {
            "term": "판별식",
            "src": "stem"
          },
          {
            "term": "근과계수의관계",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "무리함수",
            "src": "stem"
          },
          {
            "term": "직선",
            "src": "stem"
          },
          {
            "term": "교점",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "standardUnit": "무리함수",
    "subUnit": "무리함수의 그래프",
    "standardUnitOrder": 5,
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_GRAPH_INTERSECTION_COUNT"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "category": "무리함수 > 무리함수와 역함수",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "기본 그래프"
    ],
    "content": "함수 $f(x) = -\\sqrt{x + 2}$와 함수 $g(x), h(x)$에 대하여 다음 보기에서 옳은 것만을 있는 대로 고른 것은? ㄱ. 함수 $y = f(x)$의 그래프와 그 역함수 $y = f^{-1}(x)$의 그래프의 교점은 직선 $y = x$ 위에만 존재한다. ㄴ. $f \\circ f^{-1} = f^{-1} \\circ f$ ㄷ. $x \\ge -2$에서 함수 $h(x)$의 역함수가 존재하고 $(h \\circ g \\circ f)(x) = h(x)$를 만족시킬 때, $g(-2) = 2$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "ㄱ. 두 그래프의 공통점 $(u,v)$에서 $u,v\\le0$이고 $v^2=u+2$, $u^2=v+2$이다. 두 식을 빼면 $(u-v)(u+v+1)=0$이다. 만약 $u+v=-1$이면 두 식을 더해 $u^2+v^2=3$이지만, $uv\\ge0$이므로 $u^2+v^2=(u+v)^2-2uv\\le1$이 되어 모순이다. 따라서 $u=v$이고 공통점은 $(-1,-1)$ 하나이다. (참)\nㄴ. $f\\circ f^{-1}$은 $x\\le0$에서 정의되고 $f^{-1}\\circ f$는 $x\\ge-2$에서 정의된다. 두 함수의 정의역이 다르다. (거짓)\nㄷ. $h$가 일대일이므로 $h(g(f(x)))=h(x)$에서 $g(f(x))=x$이다. $f(2)=-2$이므로 $g(-2)=2$이다. (참)\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소함수의 역함수 교점 오개념 함정, 합성함수 정의역 비교, 합성 소거를 모두 판단해야 함",
    "primaryMethod": "감소 무리함수 f(x)=-sqrt(2x+4)의 역함수 교점 (-2, 0), (0, -2) 확인 및 합성 소거 적용",
    "decisiveStep": "공통점에서 (u-v)(u+v+1)=0이고 u,v≤0이므로 u+v=-1은 모순임을 보인다. ㄷ은 h의 일대일성에서 g(f(2))=2로 판정한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INVERSE_GRAPH",
      "templateKey": "TPL_INVERSE_GRAPH_INTERSECTION",
      "why": "공통점에서 (u-v)(u+v+1)=0이고 u,v≤0이므로 u+v=-1은 모순임을 보인다. ㄷ은 h의 일대일성에서 g(f(2))=2로 판정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "역함수",
            "src": "stem"
          },
          {
            "term": "합성함수",
            "src": "stem"
          },
          {
            "term": "대칭성",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "무리함수",
            "src": "stem"
          },
          {
            "term": "정의역",
            "src": "stem"
          },
          {
            "term": "교점",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "standardUnit": "무리함수",
    "subUnit": "무리함수와 역함수",
    "standardUnitOrder": 5,
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_INTERSECTION"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": null,
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "방정식과 부등식",
      "복소수",
      "i의 거듭제곱",
      "복소수 조건"
    ],
    "content": "$5$ 이하의 두 자연수 $m, n$에 대하여 복소수 $z$를 $$z = (m - n - 1) + (m + n - 6)i$$ 라 하자. $z^2$이 실수가 되도록 하는 모든 순서쌍 $(m, n)$의 개수는?",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "①",
    "solution": "$A = m - n - 1$, $B = m + n - 6$이라 하면 $z = A + Bi$이고\n\n$$z^2 = (A^2 - B^2) + 2ABi$$\n\n$z^2$이 실수가 되려면 $AB = 0$, 즉 $A = 0$ 또는 $B = 0$이어야 합니다.\n\n\n1. $A = 0$인 경우 ($m = n + 1$): $(2, 1), (3, 2), (4, 3), (5, 4)$의 $4$개\n2. $B = 0$인 경우 ($m + n = 6$): $(1, 5), (2, 4), (3, 3), (4, 2), (5, 1)$의 $5$개\n3. $A = 0$이고 $B = 0$인 경우: $2m = 7$을 만족시키는 자연수 $m$이 없으므로 $0$개\n\n\n따라서 구하는 순서쌍 $(m, n)$의 개수는 $4 + 5 - 0 = 9$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "i의 거듭제곱 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 제곱의 실수 조건과 자연수 순서쌍 경우의 수(합의 법칙) 결합",
    "primaryMethod": "z^2=(A^2-B^2)+2ABi가 실수인 조건 AB=0으로부터 두 직선 위의 자연수 격자점 계수",
    "decisiveStep": "실수부=0 또는 허수부=0 조건을 분리하여 중복 해 유무 확인",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "실수부=0 또는 허수부=0 조건을 분리하여 중복 해 유무 확인"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "합의법칙",
            "src": "stem"
          },
          {
            "term": "열거",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "실수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-026"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "경우를 나누어 세기"
    ],
    "content": "네 지점 $A, B, C, D$를 연결하는 양방향 도로가 있다. 지점 $A$에서 출발하여 지점 $C$로 가는 모든 경우의 수는? (단, $C$지점에 도달하면 이동을 멈추고, 한 번 지나간 지점은 다시 지날 수 없다. 두 지점 사이의 도로 수는 $AB: 2$, $AC: 3$, $AD: 2$, $BC: 2$, $BD: 1$, $CD: 2$이다.)",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "③",
    "solution": "한 번 지난 지점을 다시 지날 수 없으므로 $A$에서 $C$로 가는 경로를 방문 지점 순서로 나눕니다.\n\n\n1. $A \\to C$: $3$가지\n2. $A \\to B \\to C$: $2 \\times 2 = 4$가지\n3. $A \\to D \\to C$: $2 \\times 2 = 4$가지\n4. $A \\to B \\to D \\to C$: $2 \\times 1 \\times 2 = 4$가지\n5. $A \\to D \\to B \\to C$: $2 \\times 1 \\times 2 = 4$가지\n\n\n따라서 구하는 모든 경우의 수는 $3 + 4 + 4 + 4 + 4 = 19$입니다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "발문에서 주어진 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "풀이에서 동일한 원래 조건을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경로 분기가 5가지로 많아 빠짐없이 분류해 합의 법칙과 곱의 법칙을 적용해야 함",
    "primaryMethod": "C 도달 정지 및 중복 방문 금지 조건하에 가능한 5가지 단순 경로별 도로 수 곱셈 합산",
    "decisiveStep": "A→B→D→C와 A→D→B→C 경로를 누락 없이 모두 열거",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_GRAPH_PATH_COLOR",
      "why": "A→B→D→C와 A→D→B→C 경로를 누락 없이 모두 열거"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          },
          {
            "term": "합의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "순서",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_GRAPH_PATH_COLOR",
    "image": "assets/images/22_제일고_2학기_기말_고1_유사/q12-problem.svg",
    "imageAlt": "네 지점 A, B, C, D를 연결하는 양방향 도로 수가 각 연결선에 쓰여 있다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_제일고_2학기_기말_고1_유사/q12-problem.plan.json",
    "solutionImage": "assets/images/22_제일고_2학기_기말_고1_유사/q12-problem.svg",
    "solutionImageAlt": "네 지점 A, B, C, D를 연결하는 양방향 도로 수가 각 연결선에 쓰여 있다.",
    "solutionImageSize": "full"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 순열",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "순열",
      "일렬 배열"
    ],
    "content": "$5$개의 문자 $a, b, c, d, e$를 모두 한 번씩 사용하여 사전식으로 배열할 때, $cabde$와 $cbaed$ 사이에 배열된 문자열의 개수는?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "알파벳 순서는 $a < b < c < d < e$입니다.\n\n\n1. $cabde$의 순번:\n   * $a, b$로 시작하는 문자열: $2 \\times 4! = 48$개\n   * $cabde$는 $c$로 시작하는 첫 번째 문자열이므로 $49$번째입니다.\n2. $cbaed$의 순번:\n   * $a, b$로 시작하는 문자열: $48$개\n   * $ca$로 시작하는 문자열: $3! = 6$개\n   * $cb$로 시작하는 문자열 중 $cbade$가 $55$번째, $cbaed$가 $56$번째입니다.\n\n\n따라서 두 문자열 사이에 배열된 문자열의 개수는 $56 - 49 - 1 = 6$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 문자열 각각의 사전식 순번을 구한 뒤 경계 -1 보정까지 정확히 해야 함",
    "primaryMethod": "사전식 배열에서 cabde(49번째)와 cbaed(56번째)의 순번을 팩토리얼로 계산해 사이 개수 산출",
    "decisiveStep": "양 끝 문자열을 제외한 사이의 개수이므로 56 - 49 - 1 처리",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_DICTIONARY_ORDER_PERMUTATION",
      "templateKey": "TPL_H1_LEXICOGRAPHIC_RANK_EVALUATION",
      "why": "양 끝 문자열을 제외한 사이의 개수이므로 56 - 49 - 1 처리"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "팩토리얼",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "순서",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_DICTIONARY_ORDER_PERMUTATION",
    "templateKey": "TPL_H1_LEXICOGRAPHIC_RANK_EVALUATION"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "경우를 나누어 세기"
    ],
    "content": "$5$개의 숫자 $2, 4, 6, 8, 9$에서 서로 다른 $2$개를 사용하여 두 자리 자연수를 만들 때, 만들 수 있는 모든 두 자리 자연수의 총합은?",
    "choices": [
      "$1256$",
      "$1276$",
      "$1296$",
      "$1316$",
      "$1336$"
    ],
    "answer": "②",
    "solution": "서로 다른 두 숫자를 뽑아 두 자리 자연수를 만들 때, 각 숫자는 십의 자리에 $4$번씩, 일의 자리에도 $4$번씩 나타납니다. 따라서 모든 두 자리 자연수의 총합은\n\n$$4 \\times (10 + 1) \\times (2 + 4 + 6 + 8 + 9) = 44 \\times 29 = 1276$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합·곱의 법칙 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0이 포함되지 않아 자릿수별 출현 횟수가 균일한 기본 순열 응용 문항",
    "primaryMethod": "5개 숫자 각각이 십의 자리와 일의 자리에 4번씩 등장함을 이용해 자릿값 합산",
    "decisiveStep": "4 × (10 + 1) × (2+4+6+8+9)로 구조화",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "4 × (10 + 1) × (2+4+6+8+9)로 구조화"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "구별가능",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
    "rpmPrimaryRecordId": "H1-RPM-122"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 활용",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 활용",
      "유리함수와 그래프의 교점"
    ],
    "content": "좌표평면에서 곡선 $y = \\frac{k}{x - 4} + 2$ ($k < 0$)이 $x$축, $y$축과 만나는 점을 각각 $\\mathrm{A}, \\mathrm{B}$라 하고, 이 곡선의 두 점근선의 교점을 $\\mathrm{C}$라 하자. 세 점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$가 한 직선 위에 있도록 하는 상수 $k$의 값은?",
    "choices": [
      "$-2$",
      "$-4$",
      "$-6$",
      "$-8$",
      "$-10$"
    ],
    "answer": "④",
    "solution": "두 점근선의 방정식은 $x = 4$, $y = 2$이므로 $\\mathrm{C}(4, 2)$입니다. $y = 0$일 때 $\\frac{k}{x - 4} = -2 \\implies x = 4 - \\frac{k}{2}$이므로 $\\mathrm{A}\\left(4 - \\frac{k}{2}, 0\\right)$이고, $x = 0$일 때 $y = 2 - \\frac{k}{4}$이므로 $\\mathrm{B}\\left(0, 2 - \\frac{k}{4}\\right)$입니다. 세 점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$가 한 직선 위에 있으므로 직선 $\\mathrm{AC}$의 기울기와 직선 $\\mathrm{AB}$의 기울기가 같습니다.\n\n\n* 직선 $\\mathrm{AC}$의 기울기: $\\frac{2 - 0}{4 - \\left(4 - \\frac{k}{2}\\right)} = \\frac{4}{k}$\n* 직선 $\\mathrm{AB}$의 기울기: $\\frac{2 - \\frac{k}{4} - 0}{0 - \\left(4 - \\frac{k}{2}\\right)} = -\\frac{1}{2}$\n\n\n따라서 $\\frac{4}{k} = -\\frac{1}{2}$에서 $k = -8$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 활용 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자가 포함된 절편 좌표를 계산해 기울기 등식을 세워야 하는 표준 해석기하 결합 문항",
    "primaryMethod": "x절편 A, y절편 B, 점근선 교점 C의 좌표를 k로 나타낸 뒤 기울기 일치 조건 적용",
    "decisiveStep": "직선 AC와 직선 AB의 기울기를 비교해 4/k = -1/2 방정식 도출",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 활용",
      "l4": "유리함수와 그래프의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
      "templateKey": "TPL_RATIONAL_ASYMPTOTE_GEOMETRY",
      "why": "직선 AC와 직선 AB의 기울기를 비교해 4/k = -1/2 방정식 도출"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "절편",
            "src": "stem"
          },
          {
            "term": "점근선",
            "src": "stem"
          },
          {
            "term": "기울기",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "좌표",
            "src": "stem"
          },
          {
            "term": "직선",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_GEOMETRY"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": null,
    "category": "명제 > 명제와 조건",
    "tags": [
      "집합과 명제",
      "명제",
      "명제와 조건",
      "명제의 참·거짓"
    ],
    "content": "두 실수 $a, b$와 두 함수 $f(x) = -x^2 - 4x - 2$, $g(x) = x^2 - 4x + 1$에 대하여 실수 전체의 집합에서 실수 전체의 집합으로 정의된 함수 $h(x)$를 $$h(x) = \\begin{cases}f(x)&(x<a)\\\\g(x+b)&(x\\ge a)\\end{cases}$$ 라 하자. 함수 $h$가 역함수를 갖도록 하는 $a, b$의 모든 순서쌍 $(a, b)$만을 원소로 하는 집합을 $A$라 할 때, 다음 보기에서 옳은 것만을 있는 대로 고른 것은? ㄱ. $n > -2$일 때, $(n, k) \\in A$를 만족시키는 실수 $k$는 존재하지 않는다. ㄴ. $(-3, 4) \\in A$ ㄷ. 집합 $\\{m + l \\mid (m, l) \\in A\\text{이고 } m, l\\text{은 정수}\\}$의 모든 원소의 합은 $5$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$f(x) = -(x + 2)^2 + 2$, $g(x + b) = (x + b - 2)^2 - 3$입니다. $h$가 실수 전체에서 역함수를 가지려면(일대일대응) 두 조각이 모두 같은 방향(증가)으로 일대일이어야 하고, 두 치역이 겹치지 않고 실수 전체를 덮어야 합니다.\n\n\n1. $x < a$에서 $f(x)$가 증가하려면 꼭짓점 $x = -2$의 왼쪽이어야 하므로 $a \\le -2$이고, 치역은 $(-\\infty,\\, 2 - (a + 2)^2)$입니다.\n2. $x \\ge a$에서 $g(x + b)$가 증가하려면 꼭짓점 $x = 2 - b$의 오른쪽이어야 하므로 $a + b \\ge 2$이고, 치역은 $[(a + b - 2)^2 - 3,\\, \\infty)$입니다.\n3. 두 치역의 경계가 일치해야 하므로\n\n$$2 - (a + 2)^2 = (a + b - 2)^2 - 3 \\implies (a + 2)^2 + (a + b - 2)^2 = 5$$\n\n* ㄱ. $a = n > -2$이면 $a \\le -2$에 위배되므로 만족하는 실수 $k$가 존재하지 않습니다. (참)\n* ㄴ. $(-3, 4)$는 $a + b = 1 < 2$이고 $(-1)^2 + (-1)^2 = 2 \\ne 5$이므로 성립하지 않습니다. (거짓)\n* ㄷ. $p = -a - 2 \\ge 0$, $q = a + b - 2 \\ge 0$은 음이 아닌 정수이고 $p^2 + q^2 = 5$이므로 $(p, q) = (1, 2)$ 또는 $(2, 1)$입니다.\n   * $(p, q) = (1, 2) \\implies a = -3, b = 7 \\implies a + b = 4$\n   * $(p, q) = (2, 1) \\implies a = -4, b = 7 \\implies a + b = 3$ 따라서 모든 원소의 합은 $4 + 3 = 7$입니다. (거짓)\n\n\n따라서 옳은 것은 ㄱ뿐입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제와 조건 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각함수의 일대일대응 조건을 대수적 부등식과 제곱합 부정방정식으로 변환해야 하는 고난도 문항",
    "primaryMethod": "두 이차함수 조각의 증가 조건(a <= -2, a+b >= 2)과 치역 경계 일치식 (a+2)^2+(a+b-2)^2=5 도출",
    "decisiveStep": "치역의 경계 일치로부터 부정방정식 p^2+q^2=5를 유도해 정수해 (1,2), (2,1) 추출",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "명제와 조건",
      "l4": "명제의 참·거짓"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROPOSITION_PARAMETER_CONDITION",
      "templateKey": "TPL_PROPOSITION_PARAMETER_CONDITION_OVERLAP",
      "why": "치역의 경계 일치로부터 부정방정식 p^2+q^2=5를 유도해 정수해 (1,2), (2,1) 추출"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "완전제곱식",
            "src": "stem"
          },
          {
            "term": "일대일대응",
            "src": "stem"
          },
          {
            "term": "치역",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "조각함수",
            "src": "stem"
          },
          {
            "term": "이차함수",
            "src": "stem"
          },
          {
            "term": "역함수",
            "src": "stem"
          },
          {
            "term": "정수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROPOSITION_PARAMETER_CONDITION",
    "templateKey": "TPL_PROPOSITION_PARAMETER_CONDITION_OVERLAP"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "경우의 수 > 경우의 수의 기본 원리",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합과 원소",
      "유한집합 원소 개수"
    ],
    "content": "두 집합 $X =\\{1, 2, 3, 4, 5\\}$, $Y =\\{a, b, c\\}$에 대하여 함수 $f : X \\to Y$ 중 공역과 치역이 일치하는 함수의 개수는?",
    "choices": [
      "$120$",
      "$135$",
      "$150$",
      "$165$",
      "$180$"
    ],
    "answer": "③",
    "solution": "전체 함수 $f : X \\to Y$의 개수는 $3^5 = 243$입니다. 치역이 $Y$와 일치하지 않는 경우는 공역의 원소 중 적어도 하나가 선택되지 않는 경우이므로 포함과 배제의 원리를 이용합니다.\n\n\n* 공역의 $1$개 원소가 빠진 경우: ${}_3\\mathrm{C}_1 \\times 2^5 = 3 \\times 32 = 96$\n* 공역의 $2$개 원소가 빠진 경우(상수함수): ${}_3\\mathrm{C}_2 \\times 1^5 = 3 \\times 1 = 3$\n\n\n따라서 공역과 치역이 일치하는 함수의 개수는\n\n$$243 - (96 - 3) = 150$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합과 원소 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공역과 치역 일치 조건에서 중복 차감되는 상수함수를 보정해야 하는 표준 문항",
    "primaryMethod": "전체 함수 3^5에서 여사건(치역 원소 2개 이하)을 포함과 배제의 원리로 차감",
    "decisiveStep": "3×2^5에서 두 번 빠진 상수함수 3개를 다시 보정",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합과 원소",
      "l4": "유한집합 원소 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_COUNTING",
      "templateKey": "TPL_SURJECTION_COUNT",
      "why": "3×2^5에서 두 번 빠진 상수함수 3개를 다시 보정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "함수",
            "src": "stem"
          },
          {
            "term": "공역",
            "src": "stem"
          },
          {
            "term": "치역",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "standardUnit": "경우의 수",
    "subUnit": "경우의 수의 기본 원리",
    "standardUnitOrder": 6,
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_SURJECTION_COUNT"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 순열",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "순열",
      "일렬 배열"
    ],
    "content": "가로 $3$칸, 세로 $2$칸, 높이 $2$칸인 직육면체의 단위 격자에서 서로 이웃한 점을 잇는 모서리로 이동한다. 출발점은 $\\mathrm{A}=(0,0,0)$, 도착점은 $\\mathrm{B}=(3,2,2)$이다. 모서리 $(0,0,1)$과 $(0,0,2)$를 잇는 구간만 이용할 수 없을 때, 최단거리로 가는 방법의 수는?",
    "choices": [
      "$190$",
      "$200$",
      "$210$",
      "$220$",
      "$230$"
    ],
    "answer": "②",
    "solution": "완전한 $3 \\times 2 \\times 2$ 직육면체 격자에서 $A$부터 $B$까지 최단거리로 이동하는 경로의 수는 가로 $3$번, 세로 $2$번, 높이 $2$번의 이동을 일렬로 나열하는 경우의 수와 같으므로\n\n$$\\frac{7!}{3!2!2!} = \\frac{5040}{24} = 210$$\n\n이 중 금지된 한 모서리를 지나는 경로는 $A$에서 처음 두 번을 연속으로 위쪽(높이 방향)으로 올라간 뒤 남은 가로 $3$번, 세로 $2$번을 이동하는 경우이므로\n\n$$\\frac{5!}{3!2!} = 10$$\n\n따라서 구하는 최단 경로의 수는 $210 - 10 = 200$입니다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "composite-panels-v1",
      "reason": "발문에서 주어진 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "KEEP",
      "reason": "풀이에서 동일한 원래 조건을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3차원 최단 경로에서 제거된 모서리 구조를 여사건으로 정확히 분리해 내야 함",
    "primaryMethod": "완전한 3×2×2 격자의 최단 경로 수 210에서 존재하지 않는 모서리 통과 경로 10을 여사건으로 제외",
    "decisiveStep": "금지된 한 모서리를 지나는 경로는 처음 두 번 모두 높이 방향으로 이동하는 10가지뿐이다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_COUNTING_ARRANGEMENT_PATH",
      "why": "금지된 한 모서리를 지나는 경로는 처음 두 번 모두 높이 방향으로 이동하는 10가지뿐이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "순서",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_COUNTING_ARRANGEMENT_PATH",
    "image": "assets/images/22_제일고_2학기_기말_고1_유사/q18-problem.svg",
    "imageAlt": "세 층 각각 가로 3칸 세로 2칸. 같은 평면 위치의 점들은 바로 위아래 층과 연결되나, 왼쪽 아래 점에서 높이 1과 2 사이는 연결되지 않는다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_제일고_2학기_기말_고1_유사/q18-problem.plan.json",
    "solutionImage": "assets/images/22_제일고_2학기_기말_고1_유사/q18-problem.svg",
    "solutionImageAlt": "세 층 각각 가로 3칸 세로 2칸. 같은 평면 위치의 점들은 바로 위아래 층과 연결되나, 왼쪽 아래 점에서 높이 1과 2 사이는 연결되지 않는다.",
    "solutionImageSize": "full"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": null,
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "집합 $X =\\{1, 2, 3, 4\\}$, $Y =\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$에 대하여 함수 $f : X \\to Y$가 다음 조건을 만족시킬 때, 각 물음에 답하시오. (1) 집합 $X$의 임의의 두 원소 $x_1, x_2$에 대하여 $x_1 < x_2$이면 $f(x_1) < f(x_2)$를 만족시키는 함수 $f$의 개수를 구하시오. [2점] (2) 집합 $X$의 임의의 두 원소 $x_1, x_2$에 대하여 $x_1 \\ne x_2$이면 $f(x_1) \\ne f(x_2)$를 만족시키는 함수 $f$의 개수를 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $126$  (2) $3024$",
    "solution": "(1) $f(1) < f(2) < f(3) < f(4)$를 만족시켜야 하므로 $Y$의 $9$개 원소 중 서로 다른 $4$개를 택하면 크기 순으로 자동 대응됩니다.\n\n$${}_9\\mathrm{C}_4 = \\frac{9 \\times 8 \\times 7 \\times 6}{4 \\times 3 \\times 2 \\times 1} = 126$$\n\n(2) 일대일함수이므로 $Y$의 $9$개 원소 중 서로 다른 $4$개를 택하여 순서 있게 나열하는 순열의 수와 같습니다.\n\n$${}_9\\mathrm{P}_4 = 9 \\times 8 \\times 7 \\times 6 = 3024$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합의 뜻과 계산 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수 개수의 가장 기본적인 조합과 순열 공식을 직접 적용하는 서답형 문항",
    "primaryMethod": "순서 결정 함수는 조합 {}_9C_4로, 일대일함수는 순열 {}_9P_4로 각각 계산",
    "decisiveStep": "부등호 조건과 일대일 조건의 조합·순열 대응 구분",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "부등호 조건과 일대일 조건의 조합·순열 대응 구분"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "순열",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "함수",
            "src": "stem"
          },
          {
            "term": "증가감소",
            "src": "stem"
          },
          {
            "term": "순서",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "rpmPrimaryRecordId": "H1-RPM-128"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수 > 합성함수",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합과 원소",
      "유한집합 원소 개수"
    ],
    "content": "집합 $X =\\{1, 2, 3, 4\\}$와 함수 $f : X \\to X$에 대하여 함수 $f$의 치역을 $A$, 합성함수 $f \\circ f$의 치역을 $B$라 할 때, 다음 조건을 만족시키는 함수 $f$의 개수를 구하시오. (가) $n(A) = n(B)$ (나) $f(1) = 1$이고, 집합 $X$의 원소 $x \\in\\{2, 3, 4\\}$에 대하여 $f(x) \\ne x$이다.",
    "choices": [],
    "answer": "$12$",
    "solution": "$B = f(A) \\subseteq A$이고 $n(A) = n(B)$이므로 $B = A$입니다. 따라서 $f$를 $A$로 제한한 함수 $f|_A : A \\to A$는 일대일대응입니다. 또한 $f(1) = 1$이므로 항상 $1 \\in A$입니다. $n(A)$의 값에 따라 경우를 나눕니다.\n\n\n1. $n(A) = 1$인 경우: $A =\\{1\\}$이므로 모든 $x$에 대해 $f(x) = 1$이며 조건 (나)를 만족합니다. ($1$개)\n2. $n(A) = 2$인 경우: $A =\\{1, k\\}$ ($k \\in\\{2, 3, 4\\}$)에서 $f(1) = 1$이므로 일대일대응에 의해 $f(k) = k$가 되어 조건 (나)에 모순입니다. ($0$개)\n3. $n(A) = 3$인 경우: $A =\\{1, a, b\\}$를 선택하는 방법은 ${}_3\\mathrm{C}_2 = 3$가지입니다. $f(1) = 1$이고 $a, b$는 자기 자신으로 갈 수 없으므로 $f(a) = b, f(b) = a$로 고정됩니다($1$가지). $A$에 속하지 않는 나머지 한 원소는 $A$의 $3$개 원소 중 어느 하나로든 갈 수 있습니다($3$가지). 따라서 $3 \\times 1 \\times 3 = 9$개입니다.\n4. $n(A) = 4$인 경우: $A =\\{1, 2, 3, 4\\}$이고 $f(1) = 1$이며 $\\{2, 3, 4\\}$의 원소가 자기 자신으로 가지 않는 일대일대응(교란순열)의 개수는 $(2,3,4) \\mapsto (3,4,2)$ 또는 $(4,2,3)$의 $2$개입니다.\n\n\n따라서 구하는 함수 $f$의 개수는 $1 + 0 + 9 + 2 = 12$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합과 원소 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치역의 포함관계와 유한집합의 일대일대응 성질을 결합해 4가지 경우를 정밀 분류해야 함",
    "primaryMethod": "n(A)=n(B)로부터 A 위에서의 일대일대응 성질을 이끌어 내어 n(A)=1,2,3,4별로 분류 계수",
    "decisiveStep": "B⊆A와 n(A)=n(B)로부터 f|_A가 A 위의 일대일대응임을 추론",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합과 원소",
      "l4": "유한집합 원소 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_COUNTING",
      "templateKey": "TPL_CONSTRAINED_FUNCTION_COUNT",
      "why": "B⊆A와 n(A)=n(B)로부터 f|_A가 A 위의 일대일대응임을 추론"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "일대일대응",
            "src": "stem"
          },
          {
            "term": "합의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "합성함수",
            "src": "stem"
          },
          {
            "term": "치역",
            "src": "stem"
          },
          {
            "term": "원소의개수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "standardUnit": "함수",
    "subUnit": "합성함수",
    "standardUnitOrder": 3,
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_CONSTRAINED_FUNCTION_COUNT"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(상)",
    "courseKey": "H15-SA",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": null,
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식",
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "모든 모서리의 길이가 $a$인 정사각뿔 $O-ABCD$가 있다. 네 선분 $OA, OB, OC, OD$ 위의 네 점 $E, F, G, H$를 $\\overline{OE} = \\overline{OF} = \\overline{OG} = \\overline{OH} = b$가 되도록 잡는다. 두 정사각뿔 $O-ABCD$, $O-EFGH$의 부피의 합이 $12$이고 선분 $AF$의 길이가 $3$일 때, $a + b$의 값을 구하시오.",
    "choices": [],
    "answer": "$4\\sqrt{2}$",
    "solution": "정사각뿔 $O-ABCD$의 밑면 $ABCD$의 대각선 길이는 $\\sqrt{2}a$이므로 높이 $h = \\sqrt{a^2 - \\left(\\frac{\\sqrt{2}a}{2}\\right)^2} = \\frac{a}{\\sqrt{2}}$입니다. 따라서 정사각뿔 $O-ABCD$의 부피는 $\\frac{1}{3} a^2 \\cdot \\frac{a}{\\sqrt{2}} = \\frac{a^3}{3\\sqrt{2}}$이고, 닮음인 정사각뿔 $O-EFGH$의 부피는 $\\frac{b^3}{3\\sqrt{2}}$입니다. 두 부피의 합이 $12$이므로\n\n$$\\frac{a^3 + b^3}{3\\sqrt{2}} = 12 \\implies a^3 + b^3 = 36\\sqrt{2}$$\n\n한편 정삼각형 $OAB$에서 꼭짓점 $A$에서 변 $OB$에 내린 수선의 발을 $M$이라 하면 $\\overline{OM} = \\frac{a}{2}$, $\\overline{AM} = \\frac{\\sqrt{3}}{2}a$, $\\overline{MF} = \\left|b - \\frac{a}{2}\\right|$입니다. 직각삼각형 $AMF$에서 피타고라스 정리에 의하여\n\n$$\\overline{AF}^2 = \\left(\\frac{\\sqrt{3}}{2}a\\right)^2 + \\left(b - \\frac{a}{2}\\right)^2 = a^2 - ab + b^2 = 3^2 = 9$$\n\n곱셈공식 $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$에 대입하면\n\n$$36\\sqrt{2} = 9(a + b) \\implies a + b = 4\\sqrt{2}$$",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "solid-figure-v1",
      "reason": "발문에서 주어진 관계만 표시한다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "construction-spike-v1",
      "reason": "풀이의 핵심 관계를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "입체도형 부피, 평면 수선 피타고라스 정리, 삼차 인수분해 공식을 결합한 고난도 문항",
    "primaryMethod": "정사각뿔 부피 합으로 a^3+b^3을 구하고 정삼각형 수선의 발에서 피타고라스 정리로 a^2-ab+b^2=9 도출",
    "decisiveStep": "정삼각형 OAB에서 수선을 내려 코사인법칙 없이 a^2-ab+b^2=AF^2 유도",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "정삼각형 OAB에서 수선을 내려 코사인법칙 없이 a^2-ab+b^2=AF^2 유도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "피타고라스정리",
            "src": "stem"
          },
          {
            "term": "대칭식",
            "src": "stem"
          },
          {
            "term": "대입",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "직각삼각형",
            "src": "stem"
          },
          {
            "term": "수선",
            "src": "stem"
          },
          {
            "term": "닮음",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "image": "assets/images/22_제일고_2학기_기말_고1_유사/q21-problem.svg",
    "imageAlt": "정사각뿔의 꼭짓점 O와 밑면 ABCD, 네 옆모서리 위의 점 E, F, G, H 및 선분 AF를 표시한다.",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_제일고_2학기_기말_고1_유사/q21-problem.plan.json",
    "solutionImage": "assets/images/22_제일고_2학기_기말_고1_유사/q21-solution.svg",
    "solutionImageAlt": "정삼각형 OAB의 변 OB에 수선의 발 M을 내린다. 직각삼각형 AMF에서 AF는 빗변이다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "정삼각형 OAB에서 선분 AF와 수선 AM을 비교한다.",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_제일고_2학기_기말_고1_유사/q21-solution.plan.json"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "기본 그래프"
    ],
    "content": "좌표평면 위의 두 곡선 $y = -\\sqrt{x}$와 $y = -\\sqrt{x + 2}$가 직선 $x = k$ ($k = 2, 3, 4, \\dots, 48$)와 만나는 점을 각각 $\\mathrm{P}_k, \\mathrm{Q}_k$라 하자. $\\overline{\\mathrm{P}_2\\mathrm{Q}_2} + \\overline{\\mathrm{P}_3\\mathrm{Q}_3} + \\cdots + \\overline{\\mathrm{P}_{48}\\mathrm{Q}_{48}} = a + b\\sqrt{2} + c\\sqrt{3}$을 만족시키는 유리수 $a, b, c$에 대하여 $a + b + c$의 값을 구하시오.",
    "choices": [],
    "answer": "$10$",
    "solution": "두 점의 $x$좌표는 모두 $k$이므로 $\\overline{\\mathrm{P}_k\\mathrm{Q}_k}=\\sqrt{k+2}-\\sqrt{k}$이다. $k=2$부터 $48$까지 더하면 $\\sqrt4$부터 $\\sqrt{48}$까지는 서로 소거되어\n\n$$\\sum_{k=2}^{48}\\overline{\\mathrm{P}_k\\mathrm{Q}_k}=\\sqrt{49}+\\sqrt{50}-\\sqrt2-\\sqrt3=7+4\\sqrt2-\\sqrt3$$\n\n이다. 따라서 $a+b+c=7+4-1=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표 차이로 세로 길이를 표현하고 두 칸 간격 망원 소거를 적용하는 표준 문항",
    "primaryMethod": "선분 길이 sqrt(k+2)-sqrt(k)를 구한 뒤 k=2..48 망원합으로 중간 항 소거",
    "decisiveStep": "두 칸 간격 망원합에서 양수 끝항 sqrt(50)+sqrt(49)와 음수 끝항 -sqrt(3)-sqrt(2) 추출",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": "TPL_FUNCTION_GRAPH_GEOMETRY_DISTANCE_LENGTH",
      "why": "두 칸 간격 망원합에서 양수 끝항 sqrt(50)+sqrt(49)와 음수 끝항 -sqrt(3)-sqrt(2) 추출"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_2학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "길이",
            "src": "stem"
          },
          {
            "term": "상등",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "무리함수",
            "src": "stem"
          },
          {
            "term": "그래프",
            "src": "stem"
          },
          {
            "term": "선분",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_GEOMETRY",
    "templateKey": "TPL_FUNCTION_GRAPH_GEOMETRY_DISTANCE_LENGTH"
  }
];
