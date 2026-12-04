/* 24_순천고_1학기_중간_고2_확률과통계_유사 */
window.examTitle = "24_순천고_1학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "24_순천고_1학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "24_순천고_1학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1mid/24_순천고_1학기_중간_고2_확률과통계.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-11-21",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_REPEATED_PERMUTATION_COMBINATION_CALC",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_REPEATED_PERMUTATION_COMBINATION_CALC"
    ],
    "content": "${}_4\\Pi_3 + {}_4\\mathrm{H}_3$의 값은?",
    "choices": [
      "$76$",
      "$80$",
      "$84$",
      "$88$",
      "$92$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} {}_4\\Pi_3 &= 4^3 = 64 \\ {}_4\\mathrm{H}3 &= {}{4+3-1}\\mathrm{C}_3 = {}_6\\mathrm{C}_3 = \\frac{6\\times 5\\times 4}{3\\times 2\\times 1} = 20 \\ \\therefore; {}_4\\Pi_3 + {}_4\\mathrm{H}_3 &= 64 + 20 = 84 \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공식 ${}_n\\Pi_r=n^r$과 ${}_n\\mathrm{H}_r={}_{n+r-1}\\mathrm{C}_r$을 직접 대입하면 즉시 답이 나온다.",
    "level": "하",
    "primaryMethod": "중복순열 ${}_4\\Pi_3=4^3$과 중복조합 ${}_4\\mathrm{H}_3={}_6\\mathrm{C}_3$을 각각 계산하여 합산한다.",
    "decisiveStep": "${}_4\\mathrm{H}_3 = {}_{4+3-1}\\mathrm{C}_3 = {}_6\\mathrm{C}_3 = 20$으로 정확히 변환하여 $64+20=84$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복순열과 중복조합의 기본 정의를 적용해 합을 계산하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "중복순열",
      "concept": "중복조합",
      "skill": "합"
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_IDENTICAL_OBJECT_PERMUTATION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_IDENTICAL_OBJECT_PERMUTATION"
    ],
    "content": "같은 모양의 파란색 구슬 $3$개, 같은 모양의 초록색 구슬 $5$개, 같은 모양의 보라색 구슬 $2$개를 일렬로 배치하려고 한다. 양 끝에 초록색 구슬이 배치되게 하는 경우의 수는?",
    "choices": [
      "$560$",
      "$420$",
      "$490$",
      "$630$",
      "$700$"
    ],
    "answer": "①",
    "solution": "양 끝에 초록색 구슬을 $1$개씩 고정하면, 남은 $8$개의 자리에는 파란색 구슬 $3$개, 초록색 구슬 $3$개, 보라색 구슬 $2$개를 일렬로 배열하면 된다.\n\n\n$$\\begin{aligned} \\frac{8!}{3!,3!,2!} &= \\frac{40320}{6\\times 6\\times 2} \\ &= \\frac{40320}{72} \\ &= 560 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 고정 후 남은 개수를 정확히 세어 같은 것이 있는 순열 공식을 적용하면 된다.",
    "level": "중",
    "primaryMethod": "양 끝에 초록색 구슬 $2$개를 고정한 뒤 남은 파란색 $3$개, 초록색 $3$개, 보라색 $2$개의 같은 것이 있는 순열 $\\frac{8!}{3!3!2!}$을 계산한다.",
    "decisiveStep": "양 끝에 배치한 초록색 구슬 $2$개를 제외한 나머지 초록색 구슬이 $3$개임을 반영해 분모를 $3!3!2!$로 잡는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "양 끝 위치 제한 조건이 있는 같은 것이 있는 순열의 일렬 배열 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "같은것이있는순열",
      "concept": "순열",
      "skill": "곱의법칙"
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_INTEGER_SOLUTION_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_INTEGER_SOLUTION_COUNT"
    ],
    "content": "음이 아닌 정수 $x, y, z, w$에 대하여 방정식\n\n\n$$x+y+z+w=7$$\n\n\n을 만족하는 해의 개수는?",
    "choices": [
      "$84$",
      "$100$",
      "$112$",
      "$120$",
      "$140$"
    ],
    "answer": "④",
    "solution": "음이 아닌 정수 $x, y, z, w$에 대하여 $x+y+z+w=7$을 만족하는 순서쌍 $(x, y, z, w)$의 개수는 서로 다른 $4$개에서 중복을 허락하여 $7$개를 택하는 중복조합의 수와 같다.\n\n\n$$\\begin{aligned} {}_4\\mathrm{H}7 &= {}{4+7-1}\\mathrm{C}7 = {}{10}\\mathrm{C}7 \\ &= {}{10}\\mathrm{C}_3 = \\frac{10\\times 9\\times 8}{3\\times 2\\times 1} \\ &= 120 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제약 없는 기본 음이 아닌 정수해 방정식에 ${}_4\\mathrm{H}_7$을 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "음이 아닌 정수해 방정식 $x+y+z+w=7$의 해의 개수를 중복조합 ${}_4\\mathrm{H}_7$로 구한다.",
    "decisiveStep": "${}_4\\mathrm{H}_7 = {}_{10}\\mathrm{C}_3 = 120$으로 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "음이 아닌 정수해의 개수를 중복조합으로 직접 구하는 기본 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "정수해",
      "skill": "방정식"
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_MONOTONE_FUNCTION_COUNT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_MONOTONE_FUNCTION_COUNT"
    ],
    "content": "두 집합 $X={1, 2, 3, 4}$, $Y={5, 6, 7, 8, 9}$에 대하여 임의의 $X$의 원소 $x_1, x_2$가 $x_1 < x_2$이면 $f(x_1) \\ge f(x_2)$를 만족하는 함수 $f: X \\to Y$의 개수는?",
    "choices": [
      "$56$",
      "$70$",
      "$60$",
      "$64$",
      "$75$"
    ],
    "answer": "②",
    "solution": "조건에 의해 $f(1) \\ge f(2) \\ge f(3) \\ge f(4)$이어야 하므로, 공역 $Y$의 원소 $5$개 중에서 중복을 허락하여 $4$개를 택한 뒤 큰 수부터 차례로 $f(1), f(2), f(3), f(4)$에 대응시키면 된다.\n\n\n$$\\begin{aligned} {}_5\\mathrm{H}4 &= {}{5+4-1}\\mathrm{C}_4 = {}_8\\mathrm{C}_4 \\ &= \\frac{8\\times 7\\times 6\\times 5}{4\\times 3\\times 2\\times 1} \\ &= 70 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수의 크기 조건을 중복조합 모델로 환원하여 단일 조합 계산으로 해결한다.",
    "level": "중",
    "primaryMethod": "비증가 조건 $f(1)\\ge f(2)\\ge f(3)\\ge f(4)$을 만족하는 함수의 개수를 공역 $5$개에서 정의역 $4$개만큼 뽑는 중복조합 ${}_5\\mathrm{H}_4$로 계산한다.",
    "decisiveStep": "등호가 포함된 단조 감소 조건이 크기가 정해진 중복 선택과 일대일 대응됨을 파악하여 ${}_5\\mathrm{H}_4={}_8\\mathrm{C}_4=70$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "부등호 조건이 주어진 함수의 개수를 중복조합으로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "함수",
      "skill": "집합"
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_GRID_SHORTEST_PATH_WAYPOINT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_SHORTEST_PATH_WAYPOINT"
    ],
    "content": "그림과 같은 바둑판 모양의 도로망이 있다. $\\mathrm{A}$지점에서 $\\mathrm{B}$지점까지 도로를 따라 최단 거리로 가는 경우 중에서 $\\mathrm{X}$지점과 $\\mathrm{Y}$지점을 거치고 가는 경로의 경우의 수는?",
    "choices": [
      "$60$",
      "$66$",
      "$78$",
      "$84$",
      "$72$"
    ],
    "answer": "⑤",
    "solution": "최단 경로는 오른쪽과 위쪽으로만 이동하므로 $\\mathrm{A} \\to \\mathrm{X}$, $\\mathrm{X} \\to \\mathrm{Y}$, $\\mathrm{Y} \\to \\mathrm{B}$의 경로의 수를 각각 구해 곱한다.\n\n\n$$\\begin{aligned} \\mathrm{A} \\to \\mathrm{X} &: \\text{오른쪽 } 3\\text{칸, 위쪽 } 1\\text{칸} \\implies \\frac{4!}{3!,1!} = 4 \\ \\mathrm{X} \\to \\mathrm{Y} &: \\text{오른쪽 } 2\\text{칸, 위쪽 } 2\\text{칸} \\implies \\frac{4!}{2!,2!} = 6 \\ \\mathrm{Y} \\to \\mathrm{B} &: \\text{오른쪽 } 2\\text{칸, 위쪽 } 1\\text{칸} \\implies \\frac{3!}{2!,1!} = 3 \\ \\therefore; 4 \\times 6 \\times 3 &= 72 \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "capability": "lattice-path-figure-v1",
      "lattice": {
        "grid": {
          "cols": 7,
          "rows": 4
        },
        "points": {
          "A": [
            0,
            0
          ],
          "X": [
            3,
            1
          ],
          "Y": [
            5,
            3
          ],
          "B": [
            7,
            4
          ]
        },
        "from": "A",
        "to": "B",
        "viaPoints": [
          "X",
          "Y"
        ],
        "counts": false
      },
      "caption": "가로 7칸, 세로 4칸의 격자 도로망에서 A(0,0)에서 X(3,1)와 Y(5,3)를 거쳐 B(7,4)까지 가는 최단 경로",
      "sourceConditions": [
        "가로 7칸, 세로 4칸 도로망",
        "A에서 출발하여 X와 Y를 거쳐 B에 도착하는 최단 경로"
      ],
      "newVisualInformation": [
        "격자 위 점 A, X, Y, B의 위치"
      ],
      "status": "ADD"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 수식 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경유점이 두 개 주어져 구간별 같은 것이 있는 순열을 세 번 계산해 곱하면 된다.",
    "level": "중",
    "primaryMethod": "전체 최단 경로를 $\\mathrm{A}\\to\\mathrm{X}$, $\\mathrm{X}\\to\\mathrm{Y}$, $\\mathrm{Y}\\to\\mathrm{B}$ 세 구간으로 분할하여 각 구간의 같은 것이 있는 순열을 곱의 법칙으로 곱한다.",
    "decisiveStep": "각 구간의 가로·세로 칸 수를 $(3,1), (2,2), (2,1)$로 정확히 읽어 $4\\times 6\\times 3=72$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 지점을 반드시 거치는 격자 최단 경로의 수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "최단경로",
      "concept": "같은것이있는순열",
      "skill": "곱의법칙"
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_GRID_SHORTEST_PATH_EXCLUSION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_GRID_SHORTEST_PATH_EXCLUSION"
    ],
    "content": "그림과 같은 바둑판 모양의 도로망이 있다. $\\mathrm{A}$지점에서 $\\mathrm{C}$지점을 거치지 않고 $\\mathrm{B}$지점으로 가는 최단 경로의 경우의 수는? (단, 점선으로 표시된 구간은 지나갈 수 없다.)",
    "choices": [
      "$177$",
      "$182$",
      "$187$",
      "$192$",
      "$197$"
    ],
    "answer": "③",
    "solution": "전체 가로 $6$칸, 세로 $5$칸의 도로망에서 점선 구간을 지나지 않고 $\\mathrm{A}(0,0)$에서 $\\mathrm{B}(6,5)$까지 가는 전체 최단 경로의 수는 다음과 같다.\n\n\n$$\\begin{aligned} \\text{(전체 최단 경로)} &= {}_{11}\\mathrm{C}5 - {}{6}\\mathrm{C}4 \\times 1 \\times {}{5}\\mathrm{C}_1 \\ &= 462 - 15 \\times 5 = 387 \\end{aligned}$$\n\n\n한편 $\\mathrm{C}(3,2)$를 거치는 경로는 점선 구간 $[(2,4),(3,4)]$을 지날 수 없으므로 $\\mathrm{A} \\to \\mathrm{C}$와 $\\mathrm{C} \\to \\mathrm{B}$를 곱하여 구한다.\n\n\n$$\\begin{aligned} (\\mathrm{A} \\to \\mathrm{C} \\to \\mathrm{B}) &= {}_5\\mathrm{C}_2 \\times {}_6\\mathrm{C}_3 \\ &= 10 \\times 20 = 200 \\end{aligned}$$\n\n\n따라서 $\\mathrm{C}$지점을 거치지 않고 $\\mathrm{B}$지점으로 가는 최단 경로의 수는 $387 - 200 = 187$이다.\n\n\n그러므로 정답은 ③이다.",
    "questionPlan": {
      "capability": "lattice-path-figure-v1",
      "lattice": {
        "grid": {
          "cols": 6,
          "rows": 5
        },
        "points": {
          "A": [
            0,
            0
          ],
          "C": [
            3,
            2
          ],
          "B": [
            6,
            5
          ]
        },
        "from": "A",
        "to": "B",
        "forbidden": [
          [
            [
              2,
              4
            ],
            [
              3,
              4
            ]
          ]
        ],
        "counts": false
      },
      "caption": "가로 6칸, 세로 5칸 도로망에서 금지 구간 [(2,4),(3,4)]와 점 C(3,2)의 위치",
      "sourceConditions": [
        "가로 6칸, 세로 5칸 도로망",
        "A에서 C를 거치지 않고 B로 가는 최단 경로",
        "금지 구간 [(2,4),(3,4)] 존재"
      ],
      "newVisualInformation": [
        "격자 위 점 A, C, B와 점선으로 표시된 금지 구간"
      ],
      "status": "ADD"
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경우의 수 수식 계산만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단절 구간을 고려한 전체 경로와 비경유 지점 통과 경로를 이중으로 배제해야 하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "금지 구간 $[(2,4),(3,4)]$을 제외한 전체 최단 경로 수 $387$에서 $\\mathrm{C}(3,2)$를 지나는 경로 수 $200$을 여사건으로 뺀다.",
    "decisiveStep": "금지 구간을 지나는 경로 $\\binom{6}{4}\\binom{5}{1}=75$를 먼저 제외해 전체 경로 $387$을 구한 뒤 $\\mathrm{C}$ 경유 경로 $10\\times 20=200$을 뺀다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "장애물 구간과 비경유 지점이 동시에 주어진 최단 경로 수 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "최단경로",
      "concept": "여사건",
      "skill": "순열"
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_INTEGER_SOLUTION_LOWER_BOUND",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_INTEGER_SOLUTION_LOWER_BOUND"
    ],
    "content": "방정식 $x+y+z=11$을 만족시키는 $x \\ge 3$, $y \\ge 2$, $z \\ge 2$인 정수해의 개수는?",
    "choices": [
      "$15$",
      "$10$",
      "$12$",
      "$18$",
      "$21$"
    ],
    "answer": "①",
    "solution": "$X=x-3$, $Y=y-2$, $Z=z-2$로 치환하면 $X, Y, Z$는 모두 $0$ 이상의 정수이고,\n\n\n$$\\begin{aligned} X + Y + Z &= 11 - (3 + 2 + 2) = 4 \\ \\therefore; {}_3\\mathrm{H}4 &= {}{3+4-1}\\mathrm{C}_4 = {}_6\\mathrm{C}_4 = {}_6\\mathrm{C}_2 \\ &= \\frac{6\\times 5}{2\\times 1} = 15 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "변수 치환으로 하한 조건을 제거한 뒤 기본 중복조합 공식을 적용한다.",
    "level": "중",
    "primaryMethod": "최솟값 조건 $x\\ge 3, y\\ge 2, z\\ge 2$을 치환해 음이 아닌 정수해 방정식 $X+Y+Z=4$로 바꾸어 ${}_3\\mathrm{H}_4$를 구한다.",
    "decisiveStep": "합 $11$에서 각 하한의 합 $7$을 뺀 $4$에 대해 ${}_3\\mathrm{H}_4={}_6\\mathrm{C}_2=15$를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "서로 다른 하한 조건이 주어진 정수해 개수를 중복조합으로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "정수해",
      "skill": "최솟값"
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CIRCULAR_PERMUTATION_ADJACENT",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CIRCULAR_PERMUTATION_ADJACENT"
    ],
    "content": "$\\mathrm{A}$ 동아리 학생 $5$명, $\\mathrm{B}$ 동아리 학생 $3$명이 일정한 간격을 두고 원 모양의 탁자에 모두 둘러앉을 때, $\\mathrm{B}$ 동아리 학생끼리는 이웃하도록 앉는 경우의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$360$",
      "$480$",
      "$600$",
      "$720$",
      "$840$"
    ],
    "answer": "④",
    "solution": "$\\mathrm{B}$ 동아리 학생 $3$명을 한 묶음으로 보면 원탁에는 $\\mathrm{A}$ 동아리 학생 $5$명과 $\\mathrm{B}$ 묶음, 총 $6$개의 단위가 둘러앉는다.\n\n\n$$\\begin{aligned} (6-1)! \\times 3! &= 5! \\times 3! \\ &= 120 \\times 6 \\ &= 720 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이웃한 그룹을 하나로 묶는 표준 원순열 기법을 바로 적용할 수 있다.",
    "level": "중",
    "primaryMethod": "$\\mathrm{B}$ 동아리 $3$명을 한 묶음으로 취급하여 총 $6$단위의 원순열 $(6-1)!$에 묶음 내부 배열 $3!$을 곱한다.",
    "decisiveStep": "원순열 $5!$과 묶음 내부 순열 $3!$을 곱해 $120\\times 6=720$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "원순열(중복·원순열)의 이웃 조건 배열은 FAMILY_ACTIVE 범주에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
      "concept": "이웃",
      "skill": "곱의법칙"
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_SELECTION_THEN_CIRCULAR_PERMUTATION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_SELECTION_THEN_CIRCULAR_PERMUTATION"
    ],
    "content": "여섯 명이 둘러앉을 수 있는 원 모양의 탁자와 두 학생 $\\mathrm{A}, \\mathrm{B}$를 포함한 $8$명의 학생이 있다. $8$명의 학생 중에서 $\\mathrm{A}, \\mathrm{B}$를 포함하여 $6$명을 선택하고 이 $6$명의 학생 모두를 일정한 간격으로 탁자에 둘러앉게 할 때, $\\mathrm{A}$와 $\\mathrm{B}$가 이웃하게 되는 경우의 수는? (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [
      "$360$",
      "$720$",
      "$480$",
      "$600$",
      "$960$"
    ],
    "answer": "②",
    "solution": "먼저 $\\mathrm{A}, \\mathrm{B}$를 제외한 $6$명 중에서 $4$명을 더 선택하는 경우의 수는 ${}_6\\mathrm{C}_4 = {}_6\\mathrm{C}_2 = 15$이다. 선택된 $6$명 중 $\\mathrm{A}, \\mathrm{B}$를 한 묶음으로 보면 원탁에는 총 $5$개의 단위가 앉으므로 원순열은 $(5-1)!$가지이고, 묶음 내부의 $\\mathrm{A}, \\mathrm{B}$ 배열은 $2!$가지이다.\n\n\n$$\\begin{aligned} {}_6\\mathrm{C}_4 \\times (5-1)! \\times 2! &= 15 \\times 24 \\times 2 \\ &= 720 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인원 선택 단계와 이웃 원순열 배열 단계를 결합해 계산해야 한다.",
    "level": "중",
    "primaryMethod": "$\\mathrm{A},\\mathrm{B}$ 외의 학생 $6$명 중 $4$명을 조합 ${}_6\\mathrm{C}_4$로 먼저 뽑은 뒤, $5$단위 원순열 $(5-1)!$과 묶음 내 배열 $2!$을 곱한다.",
    "decisiveStep": "선택(${}_6\\mathrm{C}_4=15$)과 이웃 원순열($4!\\times 2!=48$) 두 단계를 누락 없이 곱해 $720$을 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "조합으로 인원을 선발한 뒤 원순열로 배열하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "원순열",
      "concept": "조합",
      "skill": "이웃"
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_GENERAL_TERM_COEFF",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_GENERAL_TERM_COEFF"
    ],
    "content": "$(ax^2-y)^8$의 전개식에서 $x^6 y^5$의 계수가 $-448$일 때, 양수 $a$의 값은?",
    "choices": [
      "$1$",
      "$3$",
      "$4$",
      "$5$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$(ax^2-y)^8$의 전개식에서 $x^6 y^5$ 항을 얻으려면 $ax^2$을 $3$번, $-y$를 $5$번 선택해야 한다.\n\n\n$$\\begin{aligned} {}_8\\mathrm{C}_3 (ax^2)^3 (-y)^5 &= 56 a^3 (-1)^5 x^6 y^5 \\ &= -56 a^3 x^6 y^5 \\end{aligned}$$\n\n\n계수가 $-448$이므로 $-56 a^3 = -448 \\implies a^3 = 8$이고, $a > 0$이므로 $a = 2$이다.\n\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반항에 차수 조건을 맞춰 $r=3$을 찾고 일차적 거듭제곱 방정식을 풀면 된다.",
    "level": "중",
    "primaryMethod": "이항정리의 일반항 ${}_8\\mathrm{C}_r (ax^2)^r (-y)^{8-r}$에서 $x^6 y^5$에 대응하는 $r=3$을 대입해 계수 방정식 $-56a^3=-448$을 푼다.",
    "decisiveStep": "$(-y)^5$의 부호 $(-1)^5=-1$을 놓치지 않고 $-56a^3=-448$에서 $a=2$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식의 특정 항 계수로부터 미지수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "계수",
      "skill": "방정식"
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_PRODUCT_BINOMIAL_COEFF",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_PRODUCT_BINOMIAL_COEFF"
    ],
    "content": "다항식 $(3x+1)^3(2x-1)^4$의 전개식에서 $x^2$의 계수는?",
    "choices": [
      "$-27$",
      "$-24$",
      "$-21$",
      "$-18$",
      "$-15$"
    ],
    "answer": "③",
    "solution": "두 다항식 $(3x+1)^3$과 $(2x-1)^4$에서 차수의 합이 $2$가 되는 항들의 곱을 모두 더한다.\n\n\n$$\\begin{aligned} (3x+1)^3 &: {}_3\\mathrm{C}_0 (1)^3 + {}_3\\mathrm{C}_1 (3x)(1)^2 + {}_3\\mathrm{C}_2 (3x)^2(1) + \\cdots = 1 + 9x + 27x^2 + \\cdots \\ (2x-1)^4 &: {}_4\\mathrm{C}_0 (-1)^4 + {}_4\\mathrm{C}_1 (2x)(-1)^3 + {}_4\\mathrm{C}_2 (2x)^2(-1)^2 + \\cdots = 1 - 8x + 24x^2 + \\cdots \\end{aligned}$$\n\n\n따라서 $x^2$의 계수는 다음과 같다.\n\n\n$$\\begin{aligned} 1\\times 24 + 9\\times (-8) + 27\\times 1 &= 24 - 72 + 27 \\ &= -21 \\end{aligned}$$\n\n\n그러므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 전개식에서 각각 $0,1,2$차 항을 추출하고 세 경우의 곱을 합산하는 다단계 계산이 필요하다.",
    "level": "중",
    "primaryMethod": "$(3x+1)^3$과 $(2x-1)^4$의 $2$차 이하 항을 각각 이항정리로 전개한 뒤 차수 합이 $2$인 쌍 $(0,2), (1,1), (2,0)$의 곱을 합산한다.",
    "decisiveStep": "세 쌍의 계수 곱 $1\\cdot 24 + 9\\cdot(-8) + 27\\cdot 1 = -21$을 부호 오류 없이 더한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "두 이항식의 곱에서 특정 차수 항의 계수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "다항식",
      "skill": "계수"
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "CC_BINOMIAL_REMAINDER",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_BASIC",
      "CC_BINOMIAL_REMAINDER"
    ],
    "content": "$32^5$을 $30$으로 나눈 나머지는?",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$32 = 30 + 2$이므로 이항정리를 이용하여 $32^5$을 전개하면 다음과 같다.\n\n\n$$\\begin{aligned} 32^5 &= (30 + 2)^5 \\ &= {}_5\\mathrm{C}_0 30^5 + {}_5\\mathrm{C}_1 30^4 \\cdot 2 + {}_5\\mathrm{C}_2 30^3 \\cdot 2^2 + {}_5\\mathrm{C}_3 30^2 \\cdot 2^3 + {}_5\\mathrm{C}_4 30 \\cdot 2^4 + {}_5\\mathrm{C}_5 2^5 \\end{aligned}$$\n\n\n처음 다섯 항은 모두 $30$의 배수이므로, $32^5$을 $30$으로 나눈 나머지는 $2^5 = 32$를 $30$으로 나눈 나머지와 같다. $32 = 30 \\times 1 + 2$이므로 구하는 나머지는 $2$이다.\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(30+2)^5$의 전개에서 마지막 항 $2^5$만 확인하면 되는 기초 활용 문항이다.",
    "level": "하",
    "primaryMethod": "$32^5=(30+2)^5$을 이항정리로 전개해 $30$의 배수인 항을 제외하고 남은 상수항 $2^5=32$를 $30$으로 나눈 나머지를 구한다.",
    "decisiveStep": "$2^5=32$가 $30$보다 크므로 $32=30\\times 1+2$로 한 번 더 나누어 나머지 $2$를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "전개식의 항"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항전개식에서 나누는 수의 배수가 아닌 마지막 항을 이용해 나머지를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "나머지",
      "skill": "전개"
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_IDENTICAL_BALL_DISTRIBUTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_IDENTICAL_BALL_DISTRIBUTION"
    ],
    "content": "같은 종류의 공 $14$개를 $A, B, C, D$ $4$개의 바구니에 넣으려고 한다. $A, B$ 바구니에는 적어도 $2$개, $C, D$ 바구니에는 적어도 $3$개의 공을 넣게 하는 경우의 수는?",
    "choices": [
      "$20$",
      "$28$",
      "$42$",
      "$35$",
      "$56$"
    ],
    "answer": "④",
    "solution": "$A, B$ 바구니에 각각 $2$개씩, $C, D$ 바구니에 각각 $3$개씩의 공을 미리 넣으면 총 $2+2+3+3=10$개의 공을 사용한 셈이다. 남은 $14 - 10 = 4$개의 공을 $4$개의 바구니 $A, B, C, D$에 나누어 넣는 경우의 수는 다음과 같다.\n\n\n$$\\begin{aligned} {}_4\\mathrm{H}4 &= {}{4+4-1}\\mathrm{C}_4 = {}_7\\mathrm{C}_4 = {}_7\\mathrm{C}_3 \\ &= \\frac{7\\times 6\\times 5}{3\\times 2\\times 1} \\ &= 35 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "하한만큼 공을 먼저 넣고 남은 공을 분배하는 전형적인 중복조합 문항이다.",
    "level": "중",
    "primaryMethod": "각 바구니에 최소 개수($2,2,3,3$개)를 먼저 배분한 뒤 남은 $4$개의 공을 $4$개 바구니에 분배하는 중복조합 ${}_4\\mathrm{H}_4$를 구한다.",
    "decisiveStep": "미리 넣는 공 $10$개를 제외한 $4$개에 대해 ${}_4\\mathrm{H}_4={}_7\\mathrm{C}_3=35$를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "최소 개수 제한이 있는 같은 공의 분배를 중복조합으로 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "분배",
      "skill": "최솟값"
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_DICE_COMPLEMENT_PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_ADDITION",
      "CC_DICE_COMPLEMENT_PROBABILITY"
    ],
    "content": "두 개의 주사위 $A, B$를 동시에 던질 때, 나오는 두 눈의 수의 차가 $3$ 이하일 확률은?",
    "choices": [
      "$\\frac{2}{3}$",
      "$\\frac{5}{6}$",
      "$\\frac{3}{4}$",
      "$\\frac{7}{9}$",
      "$\\frac{8}{9}$"
    ],
    "answer": "②",
    "solution": "두 주사위 $A, B$를 던져 나오는 전체 경우의 수는 $6 \\times 6 = 36$이다. 여사건인 '두 눈의 수의 차가 $4$ 이상인 경우'를 순서쌍 $(a, b)$로 세면 다음과 같다.\n\n\n$$\\begin{aligned} \\text{차가 } 4\\text{인 경우} &: (1,5),,(5,1),,(2,6),,(6,2) \\implies 4\\text{가지} \\ \\text{차가 } 5\\text{인 경우} &: (1,6),,(6,1) \\implies 2\\text{가지} \\end{aligned}$$\n\n\n따라서 구하는 확률은 $1 - \\frac{4+2}{36} = 1 - \\frac{1}{6} = \\frac{5}{6}$이다.\n\n\n그러므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 $36$가지 중 여사건 $6$가지를 직접 열거해 $1$에서 빼면 되는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "두 눈의 수의 차가 $3$ 이하인 사건의 여사건인 차가 $4$ 이상인 $6$가지 순서쌍을 세어 $1-\\frac{6}{36}$을 계산한다.",
    "decisiveStep": "차가 $4$ 또는 $5$인 순서쌍이 총 $6$가지임을 세고 여사건 확률 $1-\\frac{1}{6}=\\frac{5}{6}$을 구한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "여사건의 확률을 이용해 주사위 두 눈의 차 조건 확률을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "topic": "수학적확률",
      "concept": "여사건",
      "skill": "주사위"
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_SAME_COLOR_SELECTION_PROB",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "CC_SAME_COLOR_SELECTION_PROB"
    ],
    "content": "흰 공 $4$개, 빨간 공 $3$개, 검은색 공 $2$개가 들어 있는 주머니가 있다. 이 주머니에서 임의로 $2$개의 공을 동시에 꺼낼 때, 꺼낸 $2$개의 공이 모두 같은 색일 확률은?",
    "choices": [
      "$\\frac{1}{6}$",
      "$\\frac{2}{9}$",
      "$\\frac{1}{3}$",
      "$\\frac{7}{18}$",
      "$\\frac{5}{18}$"
    ],
    "answer": "⑤",
    "solution": "전체 공 $9$개 중 $2$개를 동시에 꺼내는 경우의 수는 ${}_9\\mathrm{C}_2 = \\frac{9\\times 8}{2\\times 1} = 36$이다. 꺼낸 $2$개의 공이 모두 같은 색인 경우의 수는 흰 공 $2$개, 빨간 공 $2$개, 검은 공 $2$개를 뽑는 경우를 더한 값이다.\n\n\n$$\\begin{aligned} {}_4\\mathrm{C}_2 + {}_3\\mathrm{C}_2 + {}_2\\mathrm{C}_2 &= 6 + 3 + 1 = 10 \\ \\therefore; P &= \\frac{10}{36} = \\frac{5}{18} \\end{aligned}$$\n\n\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표본공간의 크기와 세 가지 색깔별 조합의 합을 구해 비율을 내는 표준 중 난도 문항이다.",
    "level": "중",
    "primaryMethod": "전체 $9$개에서 $2$개를 뽑는 경우의 수 ${}_9\\mathrm{C}_2=36$을 분모로 하고, 색깔별 $2$개 선택 ${}_4\\mathrm{C}_2+{}_3\\mathrm{C}_2+{}_2\\mathrm{C}_2=10$을 분자로 하여 확률을 계산한다.",
    "decisiveStep": "각 색깔에서 $2$개를 뽑는 배반사건의 경우의 수 $6+3+1=10$을 합산해 $\\frac{10}{36}=\\frac{5}{18}$로 기약분수화한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "조합을 이용해 같은 색 공을 뽑는 수학적 확률을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "topic": "수학적확률",
      "concept": "조합",
      "skill": "배반사건"
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_ADJACENT_NONADJACENT_PROBABILITY",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "CC_ADJACENT_NONADJACENT_PROBABILITY"
    ],
    "content": "남학생 $4$명과 $A, B$를 포함한 여학생 $3$명이 있다. 이 학생들이 일렬로 자리에 앉을 때, 다음 조건을 만족하여 앉을 확률은?\n\n\n(가) 남학생들은 이웃하여 앉는다. (나) $A, B$는 이웃하여 앉지 않는다.",
    "choices": [
      "$\\frac{1}{35}$",
      "$\\frac{3}{35}$",
      "$\\frac{2}{35}$",
      "$\\frac{4}{35}$",
      "$\\frac{1}{7}$"
    ],
    "answer": "③",
    "solution": "$7$명의 학생이 일렬로 앉는 전체 경우의 수는 $7!$이다. 조건 (가)만 만족하는 경우는 남학생 $4$명을 한 묶음으로 보아 총 $4$개의 단위를 배열하고 남학생 내부 순서를 정하므로 $4! \\times 4!$가지이다. 이 중 $A, B$마저 이웃하는 경우는 남학생 묶음, $AB$ 묶음, 나머지 여학생 $1$명의 총 $3$개 단위를 배열하고 각 묶음 내부를 배열하는 $3! \\times 4! \\times 2!$가지이다.\n\n\n$$\\begin{aligned} \\text{(조건 만족 경우의 수)} &= 4! \\times 4! - 3! \\times 4! \\times 2! \\ &= 4!(24 - 12) = 24 \\times 12 = 288 \\ \\therefore; P &= \\frac{288}{7!} = \\frac{288}{5040} = \\frac{2}{35} \\end{aligned}$$\n\n\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 개의 이웃/비이웃 조건을 동시에 처리해 경우의 수를 구하고 기약분수 확률을 내야 하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "남학생 묶음 배열 $4!\\times 4!$에서 남학생과 $A,B$가 모두 이웃하는 경우 $3!\\times 4!\\times 2!$를 빼서 분자를 구하고 $7!$로 나눈다.",
    "decisiveStep": "조건 (가) 만족 집합 안에서 조건 (나)의 여사건을 빼는 포함·배제 계산 $4!\\cdot 4! - 3!\\cdot 4!\\cdot 2! = 288$을 정확히 수행한다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "이웃 조건과 비이웃 조건이 결합된 순열을 이용해 확률을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "topic": "수학적확률",
      "concept": "이웃",
      "skill": "여사건"
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_PARTITION_THEN_IDENTICAL_PERMUTATION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_PARTITION_THEN_IDENTICAL_PERMUTATION"
    ],
    "content": "세 문자 $a, b, c$에서 중복을 허락하여 각각 짝수개씩 모두 $8$개를 선택하여 일렬로 나열하는 경우의 수는? (단, 어떤 문자를 사용하지 않을 수도 있다.)",
    "choices": [
      "$1641$",
      "$1431$",
      "$1541$",
      "$1741$",
      "$1841$"
    ],
    "answer": "①",
    "solution": "$0$ 이상의 짝수를 $3$개 선택하여 합이 $8$이 되는 개수 유형은 $(8,0,0)$, $(6,2,0)$, $(4,4,0)$, $(4,2,2)$의 $4$가지이다.\n\n\n$$\\begin{aligned} \\text{(i) } (8,0,0)\\text{형} &: 3 \\times \\frac{8!}{8!} = 3 \\ \\text{(ii) } (6,2,0)\\text{형} &: (3\\times 2) \\times \\frac{8!}{6!,2!} = 6 \\times 28 = 168 \\ \\text{(iii) } (4,4,0)\\text{형} &: 3 \\times \\frac{8!}{4!,4!} = 3 \\times 70 = 210 \\ \\text{(iv) } (4,2,2)\\text{형} &: 3 \\times \\frac{8!}{4!,2!,2!} = 3 \\times 420 = 1260 \\ \\therefore; 3 + 168 + 210 + 1260 &= 1641 \\end{aligned}$$\n\n\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 가지 분할 케이스를 모두 분류하고 각 경우의 문자 배정과 다항계수를 빠짐없이 합산해야 한다.",
    "level": "상",
    "primaryMethod": "짝수 $8$의 분할 유형 $(8,0,0), (6,2,0), (4,4,0), (4,2,2)$로 나눈 뒤 각 문자 배정 수와 같은 것이 있는 순열을 곱해 더한다.",
    "decisiveStep": "네 가지 분할 유형의 문자 배정 가짓수($3, 6, 3, 3$)를 중복 없이 정확히 세어 총합 $1641$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "짝수 개수 분할 후 같은 것이 있는 순열을 적용하는 복합 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "같은것이있는순열",
      "concept": "짝수",
      "skill": "합의법칙"
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_AT_LEAST_ONE_EMPTY_DISTRIBUTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_AT_LEAST_ONE_EMPTY_DISTRIBUTION"
    ],
    "content": "같은 종류의 공책 $9$권을 $4$명의 학생 $A, B, C, D$에게 남김없이 나누어 줄 때, $4$명의 학생 중에서 적어도 한 명은 공책을 받지 못하는 경우의 수는?",
    "choices": [
      "$154$",
      "$159$",
      "$169$",
      "$164$",
      "$174$"
    ],
    "answer": "④",
    "solution": "같은 공책 $9$권을 $4$명의 학생에게 남김없이 나누어 주는 전체 경우의 수는 ${}_4\\mathrm{H}_9$이다. 여사건인 '모든 학생이 적어도 $1$권씩 받는 경우'는 각 학생에게 $1$권씩 먼저 주고 남은 $5$권을 나누는 ${}_4\\mathrm{H}_5$이다.\n\n\n$$\\begin{aligned} {}_4\\mathrm{H}_9 - {}_4\\mathrm{H}5 &= {}{12}\\mathrm{C}_9 - {}_8\\mathrm{C}5 \\ &= {}{12}\\mathrm{C}_3 - {}_8\\mathrm{C}_3 \\ &= 220 - 56 = 164 \\end{aligned}$$\n\n\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 중복조합에서 전원 $1$개 이상 받는 중복조합을 빼는 전형적인 여사건 문제이다.",
    "level": "중",
    "primaryMethod": "전체 분배 수 ${}_4\\mathrm{H}_9=220$에서 모든 학생이 $1$권 이상 받는 여사건 ${}_4\\mathrm{H}_5=56$을 뺀다.",
    "decisiveStep": "여사건이 '모두 $1$권 이상 받음'임을 파악하고 ${}_{12}\\mathrm{C}_3 - {}_8\\mathrm{C}_3 = 164$를 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "여사건과 중복조합을 결합해 분배 조건의 경우의 수를 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "분배",
      "skill": "여사건"
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_ORDERED_SUBSET_PERMUTATION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_ORDERED_SUBSET_PERMUTATION"
    ],
    "content": "$1$부터 $7$까지의 자연수가 각각 하나씩 적혀 있는 $7$장의 카드가 있다. 이 카드 중 $6$장의 카드를 선택하여 일렬로 배열할 때, 홀수는 왼쪽부터 작은 수부터 크기 순서대로 배열하는 경우의 수는?",
    "choices": [
      "$480$",
      "$570$",
      "$540$",
      "$600$",
      "$630$"
    ],
    "answer": "②",
    "solution": "$1$부터 $7$까지의 카드 중 홀수는 ${1, 3, 5, 7}$의 $4$장, 짝수는 ${2, 4, 6}$의 $3$장이다. $7$장 중 $6$장을 고르는 것은 제외할 $1$장의 카드를 고르는 것과 같다.\n\n\n$$\\begin{aligned} \\text{(i) 홀수 1장을 제외하는 경우} &: \\text{제외할 홀수 } 4\\text{가지, 남은 홀수 } 3\\text{장 순서 고정} \\implies 4 \\times \\frac{6!}{3!} = 4 \\times 120 = 480 \\ \\text{(ii) 짝수 1장을 제외하는 경우} &: \\text{제외할 짝수 } 3\\text{가지, 남은 홀수 } 4\\text{장 순서 고정} \\implies 3 \\times \\frac{6!}{4!} = 3 \\times 30 = 90 \\ \\therefore; 480 + 90 &= 570 \\end{aligned}$$\n\n\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제외하는 카드의 홀짝에 따라 두 경우로 분류하고 각각 순서 고정 순열을 적용해야 한다.",
    "level": "중",
    "primaryMethod": "제외하는 카드 $1$장이 홀수일 때($4$가지, 홀수 $3$장 순서 고정)와 짝수일 때($3$가지, 홀수 $4$장 순서 고정)로 나누어 순서가 정해진 순열을 계산한다.",
    "decisiveStep": "제외한 카드의 홀짝 여부에 따라 남은 홀수 개수가 $3$장 또는 $4$장으로 달라짐을 구분해 $480+90=570$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "원소 선택 후 부분 순서 고정 조건이 붙은 순열 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "같은것이있는순열",
      "concept": "홀수",
      "skill": "합의법칙"
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_INJECTIVE_FUNCTION_DIVISIBILITY_PROB",
    "category": "확률의 뜻과 활용",
    "tags": [
      "H15-PS-03",
      "H15-PS-03-PROBABILITY_BASIC",
      "CC_INJECTIVE_FUNCTION_DIVISIBILITY_PROB"
    ],
    "content": "두 집합 $X={1, 2, 3, 4}$, $Y={1, 2, 3, 4, 5}$에 대하여 $X$에서 $Y$로의 모든 일대일함수 $f$ 중에서 임의로 하나를 선택할 때, 이 함수가 다음 조건을 만족시킬 확률은?\n\n\n(가) $f(1) \\times f(2)$는 $4$의 배수이다. (나) $f(2) \\times f(3) \\times f(4)$는 $15$의 배수이다.",
    "choices": [
      "$\\frac{1}{15}$",
      "$\\frac{1}{12}$",
      "$\\frac{1}{10}$",
      "$\\frac{7}{60}$",
      "$\\frac{2}{15}$"
    ],
    "answer": "⑤",
    "solution": "$X$에서 $Y$로의 일대일함수의 전체 개수는 ${}_5\\mathrm{P}_4 = 5 \\times 4 \\times 3 \\times 2 = 120$이다. 조건 (가)에 의해 서로 다른 두 함숫값 $f(1), f(2)$의 곱이 $4$의 배수가 되려면 $f(1)=4$이거나 $f(2)=4$이어야 한다.\n\n\n$$\\begin{aligned} \\text{(i) } f(1)=4\\text{일 때} &: \\begin{cases} f(2) \\in {1, 2} \\implies {f(3), f(4)}={3, 5} \\text{ 이므로 } 2\\times 2! = 4 \\ f(2) = 3 \\implies {f(3), f(4)}\\text{에 } 5 \\text{ 포함, 나머지 } {1,2}\\text{ 중 택}1 \\implies 2\\times 2! = 4 \\ f(2) = 5 \\implies {f(3), f(4)}\\text{에 } 3 \\text{ 포함, 나머지 } {1,2}\\text{ 중 택}1 \\implies 2\\times 2! = 4 \\end{cases} \\ \\text{(ii) } f(2)=4\\text{일 때} &: f(2) \\text{는 } 3, 5\\text{가 아니므로 } {f(3), f(4)}={3, 5},; f(1)\\in{1, 2} \\implies 2\\times 2! = 4 \\ \\therefore; \\text{(유리한 경우의 수)} &= (4 + 4 + 4) + 4 = 16 \\end{aligned}$$\n\n\n따라서 구하는 확률은 $\\frac{16}{120} = \\frac{2}{15}$이다.\n\n\n그러므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 배수 조건이 공유하는 변수 $f(2)$를 중심으로 일대일함수의 경우를 세밀하게 분류해야 한다.",
    "level": "상",
    "primaryMethod": "조건 (가)에서 $f(1)=4$ 또는 $f(2)=4$인 경우로 분류한 뒤, 각 경우마다 조건 (나)의 $15$의 배수 조건을 만족하는 $f(3), f(4)$를 세어 $120$으로 나눈다.",
    "decisiveStep": "$f(2)=4$일 때 $f(1)$이 $3$이나 $5$가 되면 조건 (나)를 만족할 수 없음을 파악해 총 $16$가지를 정확히 센다.",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "배수 조건이 주어진 일대일함수의 경우의 수를 분류하여 확률을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "확률",
      "topic": "수학적확률",
      "concept": "일대일함수",
      "skill": "배수"
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_CONSTRAINED_FUNCTION_PRODUCT_RULE",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-PERMUTATION",
      "CC_CONSTRAINED_FUNCTION_PRODUCT_RULE"
    ],
    "content": "[서술형 1] 두 집합 $X={1, 2, 3, 4, 5}$, $Y={5, 6, 7, 8, 9}$에 대하여 다음 조건을 만족시키는 함수 $f: X \\to Y$의 개수를 구하시오.\n\n\n(가) $f(3)=7$ (나) $x < 3$이면 $f(x) \\le f(3)$이다.",
    "choices": [],
    "answer": "225",
    "solution": "조건 (가)에 의해 $f(3) = 7$로 고정된다. 조건 (나)에 의해 $f(1), f(2)$는 $7$ 이하인 집합 $Y$의 원소 ${5, 6, 7}$ 중에서 각각 선택할 수 있으므로 $3^2 = 9$가지이다. 한편 $f(4), f(5)$는 제약 없이 집합 $Y$의 원소 $5$개 중에서 각각 선택할 수 있으므로 $5^2 = 25$가지이다.\n\n\n$$\\begin{aligned} (\\text{함수의 개수}) &= 3^2 \\times 1 \\times 5^2 \\ &= 9 \\times 25 = 225 \\end{aligned}$$\n\n\n따라서 구하는 함수의 개수는 $225$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 정의역 원소의 선택 가짓수가 독립적이어서 단순히 거듭제곱을 곱하면 된다.",
    "level": "하",
    "primaryMethod": "조건에 따라 $f(3)=7$을 고정하고, $f(1), f(2)\\in\\{5,6,7\\}$의 선택 $3^2$과 $f(4), f(5)\\in Y$의 선택 $5^2$을 곱한다.",
    "decisiveStep": "$f(1),f(2)$의 선택 가능 치역이 $3$개, $f(4),f(5)$는 $5$개임을 구분해 $9\\times 25=225$를 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "정의역 원소별 치역 제한이 주어진 함수의 개수를 중복순열과 곱의 법칙으로 구하는 FAMILY_ACTIVE 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "순열",
      "topic": "중복순열",
      "concept": "함수",
      "skill": "곱의법칙"
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "CC_BINOMIAL_RATIO_SYSTEM",
    "category": "이항정리",
    "tags": [
      "H15-PS-02",
      "H15-PS-02-BINOMIAL_COEFFICIENT",
      "CC_BINOMIAL_RATIO_SYSTEM"
    ],
    "content": "[서술형 2] 자연수 $n,(n \\ge 5)$에 대하여 다항식\n\n\n$$P(x)=(x+a)^n$$\n\n\n이 있다. 다항식 $P(x)$의 전개식에서 $x^2$의 계수는 $x^3$의 계수의 $\\frac{1}{3}$배이고, 다항식 $P(2x)$의 전개식에서 $x^2$의 계수는 $x^4$의 계수의 $\\frac{1}{24}$배일 때, $n+a$의 값을 구하시오. (단, $a$는 $a>0$인 상수이다.)",
    "choices": [],
    "answer": "12",
    "solution": "$P(x)=(x+a)^n$의 전개식에서 $x^2, x^3$의 계수는 각각 ${}_n\\mathrm{C}_2 a^{n-2}$, ${}_n\\mathrm{C}_3 a^{n-3}$이다.\n\n\n$$\\begin{aligned} {}_n\\mathrm{C}_2 a^{n-2} &= \\frac{1}{3} {}_n\\mathrm{C}_3 a^{n-3} \\ \\frac{n(n-1)}{2} a &= \\frac{1}{3} \\cdot \\frac{n(n-1)(n-2)}{6} \\ a &= \\frac{n-2}{9} \\end{aligned}$$\n\n\n또한 $P(2x)=(2x+a)^n$의 전개식에서 $x^2, x^4$의 계수는 각각 $4{}_n\\mathrm{C}_2 a^{n-2}$, $16{}_n\\mathrm{C}_4 a^{n-4}$이다.\n\n\n$$\\begin{aligned} 4{}_n\\mathrm{C}_2 a^{n-2} &= \\frac{1}{24} \\cdot 16{}_n\\mathrm{C}_4 a^{n-4} \\ 4 \\cdot \\frac{n(n-1)}{2} a^2 &= \\frac{2}{3} \\cdot \\frac{n(n-1)(n-2)(n-3)}{24} \\ a^2 &= \\frac{(n-2)(n-3)}{72} \\end{aligned}$$\n\n\n여기에 $a = \\frac{n-2}{9}$를 대입하면 $n \\ge 5$이므로 $n-2 > 0$이고,\n\n\n$$\\begin{aligned} \\frac{(n-2)^2}{81} &= \\frac{(n-2)(n-3)}{72} \\ 72(n-2) &= 81(n-3) \\ 8(n-2) &= 9(n-3) \\implies n = 11 \\end{aligned}$$\n\n\n따라서 $a = \\frac{11-2}{9} = 1$이므로 $n+a = 11+1 = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$P(x)$와 $P(2x)$의 이항계수 비를 정확히 세우고 문자 두 개의 연립방정식을 풀어야 하는 상 난도 서술형이다.",
    "level": "상",
    "primaryMethod": "$P(x)$와 $P(2x)$의 이항계수 비로부터 $a=\\frac{n-2}{9}$와 $a^2=\\frac{(n-2)(n-3)}{72}$를 연립하여 $n=11, a=1$을 구한다.",
    "decisiveStep": "$P(2x)$에서 $2^2, 2^4$ 인자를 포함해 $a^2=\\frac{(n-2)(n-3)}{72}$를 정확히 유도하고 $n-2>0$으로 약분해 $n=11$을 구한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수의 비를 두 개의 관계식으로 세워 연립방정식을 푸는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "이항정리",
      "concept": "계수",
      "skill": "방정식"
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_GAP_CONSTRAINED_MONOTONE_FUNCTION",
    "category": "순열과 조합",
    "tags": [
      "H15-PS-01",
      "H15-PS-01-COMBINATION",
      "CC_GAP_CONSTRAINED_MONOTONE_FUNCTION"
    ],
    "content": "[서술형 3] 두 집합 $X={n \\mid n\\text{은 } 6\\text{ 이하의 자연수}}$, $Y={n \\mid -7 \\le n \\le 9,; n\\text{은 정수}}$에 대하여 다음 조건을 만족시키는 함수 $f: X \\to Y$의 개수를 구하시오.\n\n\n(가) 집합 $X$의 임의의 두 원소 $x_1, x_2$에 대하여 $x_1 < x_2$이면 $f(x_1)+2 \\le f(x_2)$이다. (나) $f(6) = f(3)+9$",
    "choices": [],
    "answer": "200",
    "solution": "$f(3) = t$로 놓으면 조건 (나)에 의해 $f(6) = t+9 \\le 9$이므로 $t \\le 0$이다. 또한 조건 (가)에 의해 $-7 \\le f(1) \\le f(2)-2 \\le t-4$이므로 $t \\ge -3$이다. 따라서 $t \\in {-3, -2, -1, 0}$이다.\n\n\n먼저 $f(1), f(2)$를 정하는 경우의 수는 $-7 \\le f(1) \\le f(2)-2 \\le t-4$에서 $a_1 = f(1)-(-7) \\ge 0$, $a_2 = (f(2)-2)-f(1) \\ge 0$, $a_3 = (t-4)-(f(2)-2) \\ge 0$으로 두면 $a_1+a_2+a_3 = t+3$이므로 ${}3\\mathrm{H}{t+3}$이다.\n\n\n$$\\begin{aligned} \\sum_{t=-3}^{0} {}3\\mathrm{H}{t+3} &= {}_3\\mathrm{H}_0 + {}_3\\mathrm{H}_1 + {}_3\\mathrm{H}_2 + {}_3\\mathrm{H}_3 \\ &= {}_2\\mathrm{C}_0 + {}_3\\mathrm{C}_1 + {}_4\\mathrm{C}_2 + {}_5\\mathrm{C}_3 \\ &= 1 + 3 + 6 + 10 = 20 \\end{aligned}$$\n\n\n다음으로 $f(4), f(5)$를 정하는 경우의 수는 $g_1 = f(4)-f(3) \\ge 2$, $g_2 = f(5)-f(4) \\ge 2$, $g_3 = f(6)-f(5) \\ge 2$이고 $g_1+g_2+g_3 = 9$이므로, $h_i = g_i - 2 \\ge 0$으로 치환하면 $h_1+h_2+h_3 = 3$이다.\n\n\n$$\\begin{aligned} {}_3\\mathrm{H}_3 &= {}_5\\mathrm{C}_3 = 10 \\ \\therefore; (\\text{전체 함수의 개수}) &= 20 \\times 10 = 200 \\end{aligned}$$\n\n\n따라서 구하는 함수의 개수는 $200$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기준값 $f(3)$의 범위를 양 끝 제약으로 결정하고 앞뒤 구간을 중복조합으로 분리 계산해야 하는 상 난도 서술형이다.",
    "level": "상",
    "primaryMethod": "$f(3)=t$의 범위 $-3\\le t\\le 0$을 구한 뒤 앞부분 $(f(1),f(2))$의 경우의 수 $20$과 뒷부분 간격 방정식 $h_1+h_2+h_3=3$의 해 $10$을 곱한다.",
    "decisiveStep": "$f(3)=t$를 기준으로 앞뒤 구간을 독립 분리하여 앞부분 합 $\\sum_{t=-3}^0 {}_3\\mathrm{H}_{t+3}=20$과 뒷부분 ${}_3\\mathrm{H}_3=10$을 각각 구해 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "정수해 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "차이 하한 조건이 있는 단조함수를 기준점 분할과 중복조합으로 세는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "domain": "조합",
      "topic": "중복조합",
      "concept": "부등식",
      "skill": "함수"
    },
    "hold": ""
  }
];
