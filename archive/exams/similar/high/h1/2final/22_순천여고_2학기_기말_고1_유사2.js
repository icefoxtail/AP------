window.examTitle = "22_순천여고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2022 순천여고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_순천여고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/22_순천여고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    4,
    5,
    1,
    5,
    4,
    5,
    1,
    3,
    2,
    5,
    2,
    2,
    4,
    3,
    2,
    3,
    1,
    3,
    4
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "합의 법칙과 순서쌍의 개수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "수형도"
    ],
    "content": "서로 다른 두 개의 주사위 $A, B$를 동시에 던질 때 나오는 눈의 수를 각각 $x, y$라 하자. $x + y$가 $4$의 배수가 되도록 하는 순서쌍 $(x, y)$의 개수는? [3.5점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "①",
    "solution": "주사위의 눈의 수 $x, y$는 $1$ 이상 $6$ 이하의 자연수이므로 $2 \\le x + y \\le 12$이다.\n$x + y$가 $4$의 배수인 경우는 $x + y = 4, 8, 12$일 때이다.\n(1) $x + y = 4$일 때: $(1, 3), (2, 2), (3, 1)$의 $3$개\n(2) $x + y = 8$일 때: $(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)$의 $5$개\n(3) $x + y = 12$일 때: $(6, 6)$의 $1$개\n따라서 구하는 순서쌍의 개수는 $3 + 5 + 1 = 9$이다.",
    "questionPlan": {
      "reason": "두 주사위 눈의 합이 $4$의 배수가 되는 순서쌍 개수를 경우 나누기로 세는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x+y=4, 8, 12$인 경우의 수 $3, 5, 1$을 더해 $9$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연속된 합 구간 대신 $4$의 배수라는 이산적 조건을 만족하는 주사위 순서쌍을 세게 하였다.",
    "primaryMethod": "$2 \\le x+y \\le 12$ 범위에서 $4$의 배수 $4, 8, 12$별로 순서쌍을 나열해 더한다.",
    "decisiveStep": "$x+y$의 가능한 $4$의 배수가 $4, 8, 12$임을 확정하고 각 경우를 빠짐없이 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DICE_SUM"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리식의 항등식",
    "tags": [
      "수학(하)",
      "유리함수",
      "방정식"
    ],
    "content": "분모를 $0$으로 하지 않는 모든 실수 $x$에 대하여 등식<br>$$\\dfrac{a}{x+2} + \\dfrac{b}{x-1} = \\dfrac{5x - 2}{x^2 + x - 2}$$<br>가 성립할 때, 상수 $a, b$에 대하여 $a^2 + b^2$의 값은? [3.6점]",
    "choices": [
      "$10$",
      "$13$",
      "$15$",
      "$17$",
      "$20$"
    ],
    "answer": "④",
    "solution": "$x^2 + x - 2 = (x + 2)(x - 1)$이므로 좌변을 통분하면\n$$\\dfrac{a(x - 1) + b(x + 2)}{(x + 2)(x - 1)} = \\dfrac{(a + b)x + (-a + 2b)}{x^2 + x - 2}$$\n양변의 분자를 비교하면 $x$에 대한 항등식이므로\n$a + b = 5$, $-a + 2b = -2$\n두 식을 변변 더하면 $3b = 3 \\implies b = 1$이고, $a = 5 - 1 = 4$이다.\n따라서 $a^2 + b^2 = 4^2 + 1^2 = 17$이다.",
    "questionPlan": {
      "reason": "유리식 덧셈의 통분과 항등식 계수 비교로 $a, b$를 구한 뒤 $a^2+b^2$을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a+b=5, -a+2b=-2$를 연립해 $a=4, b=1$을 얻고 $a^2+b^2=17$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 합 $a+b$ 대신 $a, b$를 각각 연립방정식으로 구한 뒤 제곱의 합 $a^2+b^2$을 구하게 하였다.",
    "primaryMethod": "좌변을 통분하여 분자의 계수를 비교한 뒤 연립일차방정식으로 $a, b$를 구한다.",
    "decisiveStep": "$a+b=5$와 $-a+2b=-2$를 더해 $b=1, a=4$를 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "이웃·비이웃 순열",
    "tags": [
      "수학(하)",
      "순열",
      "이웃"
    ],
    "content": "남학생 $3$명과 여학생 $2$명이 일렬로 서서 사진을 찍으려 할 때, 남학생끼리는 서로 이웃하고 여학생끼리는 서로 이웃하지 않게 서는 경우의 수는? [3.7점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "남학생 $3$명을 한 묶음으로 생각하여 묶음 안에서 자리를 바꾸는 경우의 수는 $3! = 6$이다.\n남학생 묶음의 양 끝 $2$자리에 여학생 $2$명이 한 명씩 서야 여학생끼리 이웃하지 않으므로 여학생을 세우는 경우의 수는 $2! = 2$이다.\n따라서 구하는 경우의 수는 $6 \\times 2 = 12$이다.",
    "questionPlan": {
      "reason": "남학생 $3$명은 이웃하고 여학생 $2$명은 이웃하지 않도록 일렬로 세우는 순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "남학생 묶음 내부 $3!$과 묶음 양 끝 여학생 배치 $2!$을 곱해 $12$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집단 모두 이웃하던 기존 구조에서 한 집단은 이웃하고 다른 집단은 이웃하지 않는 조건으로 변형하였다.",
    "primaryMethod": "남학생 $3$명을 한 묶음으로 묶은 뒤 그 양 끝 자리에 여학생 $2$명을 배치한다.",
    "decisiveStep": "여학생 $2$명이 이웃하지 않으려면 반드시 남학생 묶음의 양쪽에 $1$명씩 서야 함을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ADJ_NONADJ"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수의 최댓값과 최솟값",
    "tags": [
      "수학(하)",
      "무리함수",
      "방정식"
    ],
    "content": "정의역이 $\\{x \\mid -a \\le x \\le 1\\}$인 무리함수 $y = -\\sqrt{4 - 3x} + b$의 최댓값이 $4$, 최솟값이 $1$일 때, $a + b$의 값은? (단, $a > 0$이고 $b$는 상수이다.) [3.7점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "①",
    "solution": "$y = -\\sqrt{4 - 3x} + b$는 $x$의 값이 증가할수록 $4 - 3x$가 감소하고, 앞의 음수 부호에 의해 $y$의 값은 증가한다.\n따라서 닫힌구간 $-a \\le x \\le 1$에서 $x = 1$일 때 최댓값 $4$, $x = -a$일 때 최솟값 $1$을 갖는다.\n(1) $x = 1$에서 $-\\sqrt{4 - 3} + b = 4 \\implies -1 + b = 4 \\implies b = 5$이다.\n(2) $x = -a$에서 $-\\sqrt{4 + 3a} + 5 = 1 \\implies \\sqrt{4 + 3a} = 4 \\implies 4 + 3a = 16 \\implies a = 4$이다.\n따라서 $a + b = 4 + 5 = 9$이다.",
    "questionPlan": {
      "reason": "증가하는 무리함수 $y=-\\sqrt{4-3x}+b$의 구간 최댓값·최솟값으로부터 $a, b$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "단조 증가를 확인한 뒤 $x=1$에서 $b=5$, $x=-a$에서 $a=4$를 구해 합 $9$를 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안과 바깥이 모두 음수여서 전체 함수가 증가함을 판별하고 양 끝점에 최대·최소를 대응시키게 하였다.",
    "primaryMethod": "부호 두 번 반전에 의해 증가함수임을 확인하고 $x=1$에서 최댓값, $x=-a$에서 최솟값을 대입한다.",
    "decisiveStep": "$y = -\\sqrt{4-3x}+b$가 증가함수이므로 최댓값이 $x=1$에서 나옴을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTERVAL_EXTREMA"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수의 그래프와 식 구하기",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선"
    ],
    "content": "유리함수 $y = \\dfrac{k}{3x + a} + b$의 그래프가 그림과 같을 때, 상수 $a, b, k$에 대하여 $a + b + k$의 값은? [3.8점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 200\" width=\"240\" height=\"200\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"15\" y1=\"125\" x2=\"225\" y2=\"125\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"135\" y1=\"12\" x2=\"135\" y2=\"188\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"220\" y=\"119\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"141\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"123\" y=\"138\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"99\" y1=\"15\" x2=\"99\" y2=\"185\" stroke=\"#6b7280\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"20\" y1=\"105\" x2=\"220\" y2=\"105\" stroke=\"#6b7280\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"84\" y=\"138\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">-2</text><text x=\"141\" y=\"100\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">1</text><circle cx=\"135\" cy=\"65\" r=\"3.2\" fill=\"#1a5fb4\"/><text x=\"141\" y=\"69\" font-size=\"11\" font-weight=\"bold\" fill=\"#1a5fb4\">3</text><polyline points=\"30.6,126.1 32.0,126.5 33.5,127.0 34.9,127.5 36.3,128.0 37.8,128.5 39.2,129.1 40.6,129.7 42.0,130.3 43.5,130.9 44.9,131.6 46.3,132.3 47.8,133.1 49.2,133.9 50.6,134.8 52.1,135.7 53.5,136.6 54.9,137.7 56.4,138.8 57.8,139.9 59.2,141.2 60.6,142.5 62.1,144.0 63.5,145.6 64.9,147.3 66.4,149.1 67.8,151.2 69.2,153.4 70.7,155.8 72.1,158.5 73.5,161.5 75.0,164.9 76.4,168.7 77.8,173.0 79.2,177.9\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\"/><polyline points=\"118.5,31.2 120.8,39.0 123.1,45.3 125.4,50.5 127.8,54.9 130.1,58.6 132.4,61.8 134.7,64.6 137.0,67.1 139.3,69.3 141.6,71.2 143.9,72.9 146.2,74.5 148.5,75.9 150.8,77.2 153.1,78.4 155.4,79.5 157.8,80.5 160.1,81.4 162.4,82.3 164.7,83.1 167.0,83.8 169.3,84.5 171.6,85.2 173.9,85.8 176.2,86.4 178.5,86.9 180.8,87.4 183.1,87.9 185.4,88.3 187.8,88.8 190.1,89.2 192.4,89.6 194.7,89.9 197.0,90.3 199.3,90.6 201.6,91.0\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\"/></svg>",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "⑤",
    "solution": "그래프의 두 점근선이 $x = -2$, $y = 1$이므로\n$-\\dfrac{a}{3} = -2 \\implies a = 6$, $b = 1$이다.\n따라서 $y = \\dfrac{k}{3x + 6} + 1$이고, 그래프가 점 $(0, 3)$을 지나므로\n$3 = \\dfrac{k}{6} + 1 \\implies \\dfrac{k}{6} = 2 \\implies k = 12$이다.\n그러므로 $a + b + k = 6 + 1 + 12 = 19$이다.",
    "questionPlan": {
      "reason": "유리함수 그래프의 점근선과 $y$절편을 읽어 미정계수 $a, b, k$의 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점근선 $x=-2, y=1$에서 $a=6, b=1$, $(0, 3)$ 대입으로 $k=12$를 구해 합 $19$를 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 $x$계수를 $3$으로, 지나는 점을 $y$절편 $(0, 3)$으로 바꾸어 점근선과 절편 해석을 확인하게 하였다.",
    "primaryMethod": "분모가 $0$이 되는 $x=-\\frac{a}{3}$와 $y=b$를 그래프의 점근선과 맞추고 $(0, 3)$을 대입한다.",
    "decisiveStep": "점근선 $x=-2$로부터 $-\\dfrac{a}{3} = -2$, 즉 $a=6$을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-112",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "조합과 여사건",
    "tags": [
      "수학(하)",
      "조합",
      "여사건"
    ],
    "content": "남학생 $5$명과 여학생 $4$명으로 이루어진 동아리에서 대표 $4$명을 뽑을 때, 남학생과 여학생을 각각 적어도 $1$명씩 포함하여 뽑는 경우의 수는? [3.8점]",
    "choices": [
      "$110$",
      "$114$",
      "$116$",
      "$120$",
      "$124$"
    ],
    "answer": "④",
    "solution": "전체 $9$명 중에서 $4$명을 뽑는 경우의 수는 ${}_{9}\\mathrm{C}_{4} = \\dfrac{9 \\times 8 \\times 7 \\times 6}{4 \\times 3 \\times 2 \\times 1} = 126$이다.\n여사건은 남학생만 $4$명 뽑히거나 여학생만 $4$명 뽑히는 경우이다.\n(1) 남학생만 $4$명 뽑는 경우: ${}_{5}\\mathrm{C}_{4} = 5$\n(2) 여학생만 $4$명 뽑는 경우: ${}_{4}\\mathrm{C}_{4} = 1$\n따라서 구하는 경우의 수는 $126 - (5 + 1) = 120$이다.",
    "questionPlan": {
      "reason": "남녀가 각각 적어도 $1$명씩 포함되도록 대표 $4$명을 뽑는 경우의 수를 여사건으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 ${}_9\\mathrm{C}_4=126$에서 남만 ${}_5\\mathrm{C}_4=5$와 여만 ${}_4\\mathrm{C}_4=1$을 빼 $120$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남녀 각각 적어도 $1$명 조건의 여사건이 한쪽 성별만으로 $4$명을 뽑는 두 경우임을 파악하게 하였다.",
    "primaryMethod": "전체 경우 ${}_9\\mathrm{C}_4$에서 남학생만 뽑히는 경우와 여학생만 뽑히는 경우를 뺀다.",
    "decisiveStep": "여사건이 (남4, 여0)과 (남0, 여4)의 두 경우임을 설정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AT_LEAST_ONE_EACH"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 그래프와 사분면",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선",
      "절편"
    ],
    "content": "함수 $y = \\dfrac{2x + k - 7}{x - 3}$의 그래프가 제$3$사분면을 지나지 않도록 하는 자연수 $k$의 최댓값은? [3.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$y = \\dfrac{2(x - 3) + k - 1}{x - 3} = \\dfrac{k - 1}{x - 3} + 2$이다.\n두 점근선은 $x = 3$, $y = 2$이다.\n(1) $k = 1$일 때: $y = 2$ ($x \\ne 3$)이므로 제$3$사분면을 지나지 않는다.\n(2) $k > 1$일 때: $k - 1 > 0$이므로 $x < 3$인 구간에서 그래프는 감소한다. 제$3$사분면($x < 0, y < 0$)을 지나지 않으려면 $x = 0$일 때의 함숫값($y$절편)이 $0$ 이상이어야 한다.\n즉 $\\dfrac{k - 7}{-3} \\ge 0 \\implies k - 7 \\le 0 \\implies k \\le 7$이다.\n(1), (2)에 의하여 자연수 $k$는 $1 \\le k \\le 7$이므로 최댓값은 $7$이다.",
    "questionPlan": {
      "reason": "유리함수가 제$3$사분면을 지나지 않도록 하는 자연수 $k$의 최댓값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$k=1$ 및 $k>1$에서 $y$절편 $(k-7)/(-3) \\ge 0$을 풀어 $1 \\le k \\le 7$, 최댓값 $7$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모든 사분면을 지나는 최솟값 대신 제$3$사분면을 지나지 않을 최댓값을 물어 $y$절편 등호 조건($\\ge 0$)을 판별하게 하였다.",
    "primaryMethod": "표준형으로 고쳐 점근선 $(3, 2)$를 확인한 뒤 $y$절편이 $0$ 이상인 조건으로 $k$의 상한을 구한다.",
    "decisiveStep": "원점을 지날 때($y$절편 $=0$)도 제$3$사분면을 지나지 않으므로 등호를 포함하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AVOID_QUAD3"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-111",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수와 직선의 위치 관계",
    "tags": [
      "수학(하)",
      "유리함수",
      "판별식",
      "부등식"
    ],
    "content": "유리함수 $y = \\dfrac{3x - 1}{x - 1}$의 그래프와 직선 $y = -2x + k$가 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 최솟값은? [3.9점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "①",
    "solution": "두 그래프의 교점의 $x$좌표는 방정식 $\\dfrac{3x - 1}{x - 1} = -2x + k$ ($x \\ne 1$)의 실근이다.\n양변에 $x - 1$을 곱하여 정리하면\n$3x - 1 = (-2x + k)(x - 1) = -2x^2 + (k + 2)x - k$\n$2x^2 + (1 - k)x + k - 1 = 0$이다.\n이 이차방정식에 $x = 1$을 대입하면 $2 + 1 - k + k - 1 = 2 \\ne 0$이므로 $x = 1$은 근이 아니다.\n서로 다른 두 점에서 만나려면 판별식 $D > 0$이어야 하므로\n$D = (1 - k)^2 - 8(k - 1) = (k - 1)(k - 9) > 0$\n따라서 $k < 1$ 또는 $k > 9$이고, 자연수 $k$의 최솟값은 $10$이다.",
    "questionPlan": {
      "reason": "유리함수와 직선이 서로 다른 두 점에서 만나도록 하는 자연수 $k$의 최솟값을 판별식으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$2x^2+(1-k)x+k-1=0$의 판별식 $(k-1)(k-9) > 0$에서 자연수 최솟값 $10$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "만나지 않을 조건($D < 0$)에서 서로 다른 두 점에서 만날 조건($D > 0$)으로 목표를 전환하였다.",
    "primaryMethod": "연립한 이차방정식에서 $x=1$이 근이 아님을 확인한 뒤 판별식 $D > 0$을 푼다.",
    "decisiveStep": "판별식 $D = (k-1)(k-9) > 0$에서 $k > 9$를 얻어 자연수 최솟값 $10$을 택하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TWO_INTERSECTIONS"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-114",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-INTERSECTION",
    "conceptClusterKey": "H15-SA-11-INTERSECTION",
    "category": "원과 직선의 위치 관계",
    "tags": [
      "수학(상)",
      "방정식",
      "부등식"
    ],
    "content": "좌표평면에서 두 점 $A(-1, 3)$, $B(5, 3)$을 지름의 양 끝점으로 하는 원과 직선 $3x - 4y + k = 0$이 만나지 않도록 하는 자연수 $k$의 최솟값은? [4점]",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "③",
    "solution": "원의 중심 $C$는 선분 $AB$의 중점이므로 $C\\left(\\dfrac{-1+5}{2}, \\dfrac{3+3}{2}\\right) = (2, 3)$이다.\n원의 반지름의 길이 $r$은 $r = \\dfrac{1}{2}\\overline{AB} = \\dfrac{1}{2} \\times 6 = 3$이다.\n원과 직선 $3x - 4y + k = 0$이 만나지 않으려면 중심 $C(2, 3)$과 직선 사이의 거리 $d$가 반지름 $r$보다 커야 한다.\n$d = \\dfrac{|3(2) - 4(3) + k|}{\\sqrt{3^2 + (-4)^2}} = \\dfrac{|k - 6|}{5} > 3$\n$|k - 6| > 15$에서 $k < -9$ 또는 $k > 21$이다.\n따라서 자연수 $k$의 최솟값은 $22$이다.",
    "questionPlan": {
      "reason": "지름의 양 끝점이 주어진 원과 직선이 만나지 않도록 하는 자연수 $k$의 최솟값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "중심 $(2, 3)$, 반지름 $3$에서 거리 $|k-6|/5 > 3$을 풀어 자연수 최솟값 $22$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점에서 만날 때의 정수 개수 대신 만나지 않을 때의 자연수 $k$ 최솟값을 구하게 하였다.",
    "primaryMethod": "선분 $AB$의 중점과 반지름을 구한 뒤 중심과 직선 사이 거리가 반지름보다 크다는 부등식을 푼다.",
    "decisiveStep": "$\\dfrac{|k-6|}{5} > 3$에서 $k > 21$을 얻어 자연수 최솟값 $22$를 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISJOINT"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-068",
    "problemTypeKey": "PT_CIRCLE_LINE_RELATION",
    "templateKey": "TM_CIRCLE_INTERSECTION_COUNT"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리식의 실생활 활용",
    "tags": [
      "수학(하)",
      "무리함수",
      "방정식"
    ],
    "content": "자동차가 급제동할 때 도로에 남는 스키드 마크의 길이를 $S\\,\\mathrm{m}$, 마찰계수를 $F$, 제동 직전의 자동차의 속력을 $V\\,\\mathrm{km/h}$라 하면 다음과 같은 관계식이 성립한다.<br>$$V = \\sqrt{254 \\times S \\times F}$$<br>두 자동차 $A, B$에 대하여 $A$의 마찰계수는 $B$의 마찰계수의 $\\dfrac{3}{4}$배이고, $A$의 스키드 마크의 길이는 $B$의 스키드 마크 길이의 $12$배일 때, $A$의 제동 직전의 속력은 $B$의 제동 직전의 속력의 $k$배이다. $k$의 값은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$9$"
    ],
    "answer": "②",
    "solution": "자동차 $B$의 마찰계수를 $F_B$, 스키드 마크의 길이를 $S_B$, 제동 직전의 속력을 $V_B$라 하면\n$V_B = \\sqrt{254 \\times S_B \\times F_B}$이다.\n조건에 의해 $F_A = \\dfrac{3}{4}F_B$, $S_A = 12S_B$이므로 자동차 $A$의 제동 직전의 속력 $V_A$는\n$V_A = \\sqrt{254 \\times (12S_B) \\times \\left(\\dfrac{3}{4}F_B\\right)} = \\sqrt{9 \\times 254 \\times S_B \\times F_B} = 3\\sqrt{254 \\times S_B \\times F_B} = 3V_B$이다.\n따라서 $k = 3$이다.",
    "questionPlan": {
      "reason": "무리식 공식 $V=\\sqrt{254SF}$에서 $F, S$ 비율로부터 속력 $V$의 비율을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$12 \\times \\frac{3}{4} = 9$를 근호 밖으로 꺼내 $V_A = 3V_B$, 즉 $k=3$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "속력비로 길이비를 구하던 기존 방향을 뒤집어 마찰계수비와 길이비로 속력비 $k$를 구하게 하였다.",
    "primaryMethod": "주어진 비율 $F_A = \\frac{3}{4}F_B$, $S_A = 12S_B$를 근호 식에 대입해 $V_B$의 상수배로 정리한다.",
    "decisiveStep": "근호 안의 $12 \\times \\dfrac{3}{4} = 9$가 근호 밖에서 $3$배가 됨을 계산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PROPORTION"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-115",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "유리함수의 합성 주기",
    "tags": [
      "수학(하)",
      "유리함수",
      "합성함수",
      "함숫값"
    ],
    "content": "유리함수 $f(x) = \\dfrac{x - 1}{x + 1}$에 대하여 $f^1 = f$, $f^{n+1} = f \\circ f^n$ ($n$은 자연수)이라 할 때, $f^{100}(3)$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$-\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$x = 3$일 때 합성함수의 값을 차례로 구하면\n$f^1(3) = f(3) = \\dfrac{3 - 1}{3 + 1} = \\dfrac{1}{2}$\n$f^2(3) = f\\left(\\dfrac{1}{2}\\right) = \\dfrac{\\frac{1}{2} - 1}{\\frac{1}{2} + 1} = \\dfrac{-\\frac{1}{2}}{\\frac{3}{2}} = -\\dfrac{1}{3}$\n$f^3(3) = f\\left(-\\dfrac{1}{3}\\right) = \\dfrac{-\\frac{1}{3} - 1}{-\\frac{1}{3} + 1} = \\dfrac{-\\frac{4}{3}}{\\frac{2}{3}} = -2$\n$f^4(3) = f(-2) = \\dfrac{-2 - 1}{-2 + 1} = \\dfrac{-3}{-1} = 3$\n따라서 $4$번 합성할 때마다 원래 값 $3$으로 돌아오는 주기 $4$의 순환을 이룬다.\n$100 = 4 \\times 25$이므로 $f^{100}(3) = f^4(3) = 3$이다.",
    "questionPlan": {
      "reason": "주기 $4$인 유리함수 합성의 함숫값 $f^{100}(3)$을 순환 주기를 찾아 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$3 \\to \\frac{1}{2} \\to -\\frac{1}{3} \\to -2 \\to 3$의 주기 $4$를 확인해 $f^{100}(3)=3$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기 $3$짜리 식에서 주기 $4$짜리 유리함수로 바꾸고 특정 수 $3$의 순환 함숫값을 구하도록 변형하였다.",
    "primaryMethod": "$x=3$부터 차례로 함숫값을 계산해 주기 $4$를 찾고 지수 $100$을 $4$로 나눈 나머지를 쓴다.",
    "decisiveStep": "$f^4(3) = 3$임을 확인하여 $100 = 4 \\times 25$에 의해 $f^{100}(3) = 3$을 얻는 단계이다.",
    "crossConceptKeys": [
      "CC_RAT_COMP_CYCLE"
    ],
    "conditionKeys": [
      "COND_PERIODIC_4"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_INVERSE",
    "category": "이차함수의 역함수",
    "tags": [
      "수학(하)",
      "역함수",
      "무리함수",
      "치역"
    ],
    "content": "정의역이 $\\{x \\mid x \\ge 1\\}$인 이차함수 $y = f(x)$의 그래프가 그림과 같을 때, $(g \\circ f)(x) = x$를 만족시키는 함수 $g(x) = a\\sqrt{bx + c} + d$ ($x \\ge -2$)에 대하여 $a + b + c + d$의 값은? (단, $a, b, c, d$는 자연수이다.) [4점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 230 195\" width=\"230\" height=\"195\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"15\" y1=\"125\" x2=\"215\" y2=\"125\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"60\" y1=\"12\" x2=\"60\" y2=\"182\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"210\" y=\"119\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"66\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"48\" y=\"138\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"88\" y1=\"125\" x2=\"88\" y2=\"173\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"60\" y1=\"173\" x2=\"88\" y2=\"173\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><text x=\"88\" y=\"120\" text-anchor=\"middle\" font-size=\"11\" fill=\"#222\">1</text><text x=\"46\" y=\"177\" font-size=\"11\" fill=\"#222\">-2</text><text x=\"148\" y=\"138\" font-size=\"11\" font-weight=\"bold\" fill=\"#1a5fb4\">3</text><polyline points=\"88.0,173.0 90.4,172.9 92.7,172.7 95.1,172.2 97.5,171.6 99.8,170.9 102.2,169.9 104.6,168.8 107.0,167.5 109.3,166.0 111.7,164.4 114.1,162.6 116.4,160.6 118.8,158.5 121.2,156.2 123.5,153.7 125.9,151.0 128.3,148.2 130.6,145.2 133.0,142.0 135.4,138.6 137.8,135.1 140.1,131.4 142.5,127.5 144.9,123.5 147.2,119.3 149.6,114.9 152.0,110.4 154.3,105.6 156.7,100.7 159.1,95.7 161.4,90.4 163.8,85.0 166.2,79.4 168.6,73.7 170.9,67.8 173.3,61.7 175.7,55.4 178.0,48.9 180.4,42.3\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\"/><circle cx=\"88\" cy=\"173\" r=\"3.2\" fill=\"#1a5fb4\"/><circle cx=\"144\" cy=\"125\" r=\"3.2\" fill=\"#1a5fb4\"/></svg>",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "$(g \\circ f)(x) = x$이므로 $g(x)$는 $f(x)$의 역함수 $f^{-1}(x)$이다.\n그림에서 $f(x)$는 꼭짓점이 $(1, -2)$이고 $x \\ge 1$에서 정의된 이차함수이므로 $f(x) = p(x - 1)^2 - 2$ ($p > 0$)라 하자.\n그래프가 점 $(3, 0)$을 지나므로 $0 = p(3 - 1)^2 - 2 = 4p - 2 \\implies p = \\dfrac{1}{2}$이다.\n따라서 $y = \\dfrac{1}{2}(x - 1)^2 - 2$ ($x \\ge 1, y \\ge -2$)이다.\n역함수를 구하기 위해 $(x - 1)^2 = 2y + 4$에서 $x \\ge 1$이므로 $x = \\sqrt{2y + 4} + 1$이다.\n$x$와 $y$를 바꾸면 $g(x) = \\sqrt{2x + 4} + 1$ ($x \\ge -2$)이다. $x=-2$가 정의역의 왼쪽 끝점이므로 $c=2b$, $d=1$이다. $a^2b=2$이고 $a,b$가 자연수이므로 $a = 1$, $b = 2$, $c = 4$, $d = 1$이다.\n그러므로 $a + b + c + d = 1 + 2 + 4 + 1 = 8$이다.",
    "questionPlan": {
      "reason": "이차함수 그래프에서 식을 세운 뒤 역함수인 무리함수 $g(x)$의 계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(x)=\\frac{1}{2}(x-1)^2-2$의 역함수 $g(x)=\\sqrt{2x+4}+1$을 구해 $1+2+4+1=8$을 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소 구간 대신 $x \\ge 1$ 증가 구간의 이차함수를 주어 역함수 근호 부호($+$)와 $b, c$ 계수를 구하게 하였다.",
    "primaryMethod": "그래프의 꼭짓점과 지나는 점으로 이차함수 $f(x)$를 구한 뒤 $x \\ge 1$ 조건에 맞춰 역함수를 푼다.",
    "decisiveStep": "$f(x) = \\dfrac{1}{2}(x-1)^2 - 2$에서 $x \\ge 1$이므로 양의 제곱근 $x = \\sqrt{2y+4}+1$을 택하는 단계이다.",
    "crossConceptKeys": [
      "CC_QUAD_TO_IRR_INV"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_DOMAIN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "절댓값 합성함수의 최대·최소",
    "tags": [
      "수학(하)",
      "합성함수",
      "방정식"
    ],
    "content": "두 함수 $f(x) = x + 1$, $g(x) = |x - 2| - 3$에 대하여 $-1 \\le x \\le 4$에서 함수 $h(x) = f(x) \\cdot (f \\circ g)(x)$의 최댓값과 최솟값의 합은? [4.1점]",
    "choices": [
      "$-\\dfrac{25}{4}$",
      "$-\\dfrac{23}{4}$",
      "$-\\dfrac{21}{4}$",
      "$-5$",
      "$-\\dfrac{19}{4}$"
    ],
    "answer": "②",
    "solution": "$(f \\circ g)(x) = f(g(x)) = (|x - 2| - 3) + 1 = |x - 2| - 2$이므로\n$h(x) = (x + 1)(|x - 2| - 2)$이다.\n(1) $-1 \\le x \\le 2$일 때: $|x - 2| = -x + 2$이므로\n$h(x) = (x + 1)(-x) = -x^2 - x = -\\left(x + \\dfrac{1}{2}\\right)^2 + \\dfrac{1}{4}$\n이 구간에서 최댓값은 $x = -\\dfrac{1}{2}$일 때 $\\dfrac{1}{4}$, 최솟값은 $x = 2$일 때 $-6$이다. ($h(-1) = 0$)\n(2) $2 \\le x \\le 4$일 때: $|x - 2| = x - 2$이므로\n$h(x) = (x + 1)(x - 4) = x^2 - 3x - 4 = \\left(x - \\dfrac{3}{2}\\right)^2 - \\dfrac{25}{4}$\n꼭짓점 $x = \\dfrac{3}{2}$은 구간 밖에 있으므로 이 구간에서 증가하고, $x = 2$일 때 최솟값 $-6$, $x = 4$일 때 최댓값 $0$을 갖는다.\n따라서 $-1 \\le x \\le 4$에서 최댓값은 $\\dfrac{1}{4}$, 최솟값은 $-6$이므로 합은 $\\dfrac{1}{4} + (-6) = -\\dfrac{23}{4}$이다.",
    "questionPlan": {
      "reason": "절댓값을 포함한 합성함수의 곱을 구간별로 이차함수로 나누어 최댓값과 최솟값의 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x=2$ 기준으로 $[-1, 2]$에서 최대 $1/4$, $[2, 4]$에서 최소 $-6$을 구해 합 $-23/4$를 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(x)=x+1$로 바꾸어 절댓값 구간별 이차함수의 꼭짓점이 구간 안에 들어오는지 여부를 모두 판별하게 하였다.",
    "primaryMethod": "$x=2$를 기준으로 구간을 나누어 이차함수로 바꾼 뒤 각 구간의 꼭짓점 위치로 최댓값과 최솟값을 구한다.",
    "decisiveStep": "$[2, 4]$에서 꼭짓점 $x=\\frac{3}{2}$가 구간 밖임을 확인해 $h(2)=-6$을 최솟값으로 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_ABS_PIECEWISE_QUAD"
    ],
    "conditionKeys": [
      "COND_INTERVAL_EXTREMA"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "두 무리함수와 좌표축으로 둘러싸인 넓이",
    "tags": [
      "수학(하)",
      "무리함수",
      "대칭",
      "평행이동"
    ],
    "content": "양수 $a$에 대하여 두 무리함수 $y = \\sqrt{ax} - 5$, $y = \\sqrt{-ax + 25}$의 그래프와 $y$축으로 둘러싸인 도형의 넓이가 $25$일 때, 상수 $a$의 값은? [4.1점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "두 그래프의 $x$축과의 교점을 각각 구하면\n$\\sqrt{ax} - 5 = 0 \\implies x = \\dfrac{25}{a}$, $\\sqrt{-ax + 25} = 0 \\implies x = \\dfrac{25}{a}$이므로 두 그래프는 점 $\\left(\\dfrac{25}{a}, 0\\right)$에서 만난다.\n한편 $y = \\sqrt{-ax + 25} = \\sqrt{-a\\left(x - \\dfrac{25}{a}\\right)}$의 그래프는 $y = \\sqrt{ax}$의 그래프를 $y$축 대칭이동한 후 $x$축 방향으로 $\\dfrac{25}{a}$만큼 평행이동한 것이므로, $y = \\sqrt{ax} - 5$ ($0 \\le x \\le \\dfrac{25}{a}$)의 곡선과 합동이다.\n따라서 직사각형 $0 \\le x \\le \\dfrac{25}{a}$, $-5 \\le y \\le 0$에서 곡선 $y = \\sqrt{ax} - 5$ 아래 부분을 잘라 위쪽 곡선 $y = \\sqrt{-ax + 25}$ 아래에 옮겨 붙이면 정확히 가로 $\\dfrac{25}{a}$, 세로 $5$인 직사각형이 된다.\n그러므로 도형의 넓이는 $5 \\times \\dfrac{25}{a} = \\dfrac{125}{a} = 25$이므로 $a = 5$이다.",
    "questionPlan": {
      "reason": "합동인 두 무리함수로 둘러싸인 도형을 평행이동·대칭으로 직사각형 넓이로 변환해 $a$를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교점 $(25/a, 0)$과 곡선 합동성으로 넓이가 $5\\cdot (25/a) = 25$임을 보여 $a=5$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곡선 모양이 같아 잘라 붙이면 직사각형이 되는 무리함수 넓이 원리를 적용하여 $a$를 역산하게 하였다.",
    "primaryMethod": "두 무리함수가 합동임을 이용해 잘라 붙여 직사각형 넓이 $5 \\times \\dfrac{25}{a}$로 계산한다.",
    "decisiveStep": "두 곡선이 점 $\\left(\\dfrac{25}{a}, 0\\right)$에서 만나고 모양이 같아 넓이가 직사각형 $5 \\times \\dfrac{25}{a}$와 같음을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONGRUENT_CURVES"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-118",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "조건을 만족시키는 부분집합의 개수",
    "tags": [
      "수학(하)",
      "부분집합",
      "조합"
    ],
    "content": "집합 $A = \\{1, 2, 3, 4, 5, 6, 7\\}$의 부분집합 $X$가 다음 조건을 모두 만족시킬 때, 집합 $X$의 개수는? [4.2점]<br>(가) $X \\cap \\{1, 4\\} = \\{4\\}$<br>(나) 집합 $X$의 원소 중 홀수가 적어도 $2$개 포함된다.",
    "choices": [
      "$8$",
      "$12$",
      "$16$",
      "$20$",
      "$24$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 $4 \\in X$이고 $1 \\notin X$이다.\n남은 원소 중 짝수는 $2, 6$의 $2$개, 홀수는 $3, 5, 7$의 $3$개이다.\n(1) 짝수 $\\{2, 6\\}$에서 $X$에 포함될 원소를 고르는 경우의 수는 $2^2 = 4$이다.\n(2) 홀수 $\\{3, 5, 7\\}$에서 적어도 $2$개를 고르는 경우의 수는\n${}_{3}\\mathrm{C}_{2} + {}_{3}\\mathrm{C}_{3} = 3 + 1 = 4$이다.\n따라서 구하는 부분집합 $X$의 개수는 $4 \\times 4 = 16$이다.",
    "questionPlan": {
      "reason": "교집합 조건으로 $1, 4$ 포함 여부를 고정하고 남은 홀수 중 적어도 $2$개를 선택하는 부분집합 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 $\\{2,6\\}$ 선택 $2^2=4$와 홀수 $\\{3,5,7\\}$ 중 $2$개 이상 선택 $4$를 곱해 $16$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합의 홀짝 조건에서 홀수 원소 개수 하한($2$개 이상)으로 조건을 바꾸어 짝수·홀수 독립 선택을 하게 하였다.",
    "primaryMethod": "$1 \\notin X, 4 \\in X$를 고정한 뒤 남은 짝수 선택과 홀수 $2$개 이상 선택의 경우를 곱한다.",
    "decisiveStep": "$1$이 제외되어 남은 홀수가 $\\{3, 5, 7\\}$ $3$개뿐임을 확인해 ${}_3\\mathrm{C}_2+{}_3\\mathrm{C}_3=4$를 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_SET_COMB"
    ],
    "conditionKeys": [
      "COND_ELEMENT_FIX"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "무리함수와 정점을 지나는 직선의 교점",
    "tags": [
      "수학(하)",
      "무리함수",
      "부등식"
    ],
    "content": "두 집합 $A = \\{(x, y) \\mid y = \\sqrt{2x - 4} + 1\\}$, $B = \\{(x, y) \\mid k(x - 1) - (y + 2) = 0\\}$에 대하여 $A \\cap B \\ne \\varnothing$이 되도록 하는 정수 $k$의 최댓값은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "교점의 좌표에서 $t=\\sqrt{2x-4}$로 놓으면 $t\\ge0$이고 $x=2+\\dfrac{t^2}{2}$, $y=t+1$이다.\n따라서 $k=\\dfrac{2t+6}{t^2+2}$이다. 이때 $4(t^2+2)-(2t+6)=4\\left(t-\\dfrac14\\right)^2+\\dfrac74>0$이므로 $k<4$이다.\n$t=0$이면 $k=3$이고 실제로 두 그래프는 점 $(2,1)$에서 만난다. 따라서 정수 $k$의 최댓값은 $3$이다.",
    "questionPlan": {
      "reason": "무리함수 그래프와 정점 $(1, -2)$를 지나는 직선이 만나도록 하는 기울기 $k$의 최댓값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "정점 $(1, -2)$와 시작점 $(2, 1)$을 잇는 기울기 $k=3$을 구해 $0 < k \\le 3$, 최댓값 $3$을 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기가 4보다 작음을 증명하고 정수 3이 가능한지 확인한다.",
    "primaryMethod": "무리식의 값을 새 변수로 놓아 기울기를 나타낸다.",
    "decisiveStep": "$4(t^2+2)>2t+6$이고 $t=0$에서 $k=3$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FIXED_POINT_LINE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "도형에서 유도된 무리함수의 그래프",
    "tags": [
      "수학(하)",
      "무리함수",
      "방정식"
    ],
    "content": "그림과 같이 선분 $AB$를 지름으로 하고 중심이 $O$, $\\overline{AB} = 4$인 반원이 있다. 호 $BC$ 위를 움직이는 점 $P$에서 선분 $OB$에 내린 수선의 발을 $D$라 하자. $\\overline{OD} = x$ ($0 \\le x \\le 2$), $\\overline{BP} = f(x)$라 할 때, 함수 $y = f(x)$의 그래프의 개형으로 알맞은 것은? [4.3점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 155\" width=\"250\" height=\"155\" style=\"display:block;margin:10px auto;background:#fff;\"><path d=\"M 40.0 130.0 A 85 85 0 0 1 210.0 130.0 Z\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.6\"/><line x1=\"125.0\" y1=\"130.0\" x2=\"125.0\" y2=\"45.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"159.0\" y1=\"52.1\" x2=\"159.0\" y2=\"130.0\" stroke=\"#222\" stroke-width=\"1.4\"/><line x1=\"210.0\" y1=\"130.0\" x2=\"159.0\" y2=\"52.1\" stroke=\"#1a5fb4\" stroke-width=\"1.8\"/><polyline points=\"151.0,130.0 151.0,122.0 159.0,122.0\" fill=\"none\" stroke=\"#222\" stroke-width=\"1.1\"/><circle cx=\"159.0\" cy=\"52.1\" r=\"3\" fill=\"#1a5fb4\"/><text x=\"28.0\" y=\"135.0\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">A</text><text x=\"125.0\" y=\"144.0\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">O</text><text x=\"215.0\" y=\"135.0\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">B</text><text x=\"125.0\" y=\"39.0\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">C</text><text x=\"163.0\" y=\"46.1\" font-size=\"11\" font-weight=\"bold\" fill=\"#1a5fb4\">P</text><text x=\"159.0\" y=\"144.0\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">D</text></svg>",
    "choices": [
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 125 105\" width=\"125\" height=\"105\" style=\"display:inline-block;vertical-align:middle;background:#fff;\"><line x1=\"10\" y1=\"85\" x2=\"115\" y2=\"85\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"22\" y1=\"10\" x2=\"22\" y2=\"96\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"112\" y=\"81\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"26\" y=\"14\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"13\" y=\"95\" font-size=\"8\" fill=\"#222\">O</text><text x=\"102\" y=\"95\" text-anchor=\"middle\" font-size=\"8\" fill=\"#222\">2</text><text x=\"4\" y=\"20.11774900609143\" font-size=\"8\" fill=\"#222\">2√2</text><polyline points=\"22.0,17.1 24.8,21.7 27.5,26.2 30.3,30.4 33.0,34.6 35.8,38.5 38.6,42.3 41.3,45.9 44.1,49.4 46.8,52.7 49.6,55.9 52.3,58.8 55.1,61.7 57.9,64.3 60.6,66.8 63.4,69.2 66.1,71.4 68.9,73.4 71.7,75.2 74.4,76.9 77.2,78.5 79.9,79.8 82.7,81.0 85.4,82.1 88.2,83.0 91.0,83.7 93.7,84.3 96.5,84.7 99.2,84.9 102.0,85.0\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"1.8\"/></svg>",
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 125 105\" width=\"125\" height=\"105\" style=\"display:inline-block;vertical-align:middle;background:#fff;\"><line x1=\"10\" y1=\"85\" x2=\"115\" y2=\"85\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"22\" y1=\"10\" x2=\"22\" y2=\"96\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"112\" y=\"81\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"26\" y=\"14\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"13\" y=\"95\" font-size=\"8\" fill=\"#222\">O</text><text x=\"102\" y=\"95\" text-anchor=\"middle\" font-size=\"8\" fill=\"#222\">2</text><text x=\"4\" y=\"20.11774900609143\" font-size=\"8\" fill=\"#222\">2√2</text><polyline points=\"22.0,17.1 102.0,85.0\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"1.8\"/></svg>",
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 125 105\" width=\"125\" height=\"105\" style=\"display:inline-block;vertical-align:middle;background:#fff;\"><line x1=\"10\" y1=\"85\" x2=\"115\" y2=\"85\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"22\" y1=\"10\" x2=\"22\" y2=\"96\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"112\" y=\"81\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"26\" y=\"14\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"13\" y=\"95\" font-size=\"8\" fill=\"#222\">O</text><text x=\"102\" y=\"95\" text-anchor=\"middle\" font-size=\"8\" fill=\"#222\">2</text><text x=\"4\" y=\"20.11774900609143\" font-size=\"8\" fill=\"#222\">2√2</text><polyline points=\"22.0,17.1 24.8,18.3 27.5,19.5 30.3,20.7 33.0,22.0 35.8,23.2 38.6,24.5 41.3,25.9 44.1,27.2 46.8,28.6 49.6,30.1 52.3,31.5 55.1,33.0 57.9,34.6 60.6,36.2 63.4,37.8 66.1,39.6 68.9,41.3 71.7,43.2 74.4,45.1 77.2,47.2 79.9,49.3 82.7,51.6 85.4,54.1 88.2,56.8 91.0,59.8 93.7,63.2 96.5,67.2 99.2,72.4 102.0,85.0\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"1.8\"/></svg>",
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 125 105\" width=\"125\" height=\"105\" style=\"display:inline-block;vertical-align:middle;background:#fff;\"><line x1=\"10\" y1=\"85\" x2=\"115\" y2=\"85\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"22\" y1=\"10\" x2=\"22\" y2=\"96\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"112\" y=\"81\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"26\" y=\"14\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"13\" y=\"95\" font-size=\"8\" fill=\"#222\">O</text><text x=\"102\" y=\"95\" text-anchor=\"middle\" font-size=\"8\" fill=\"#222\">2</text><text x=\"4\" y=\"20.11774900609143\" font-size=\"8\" fill=\"#222\">2√2</text><polyline points=\"22.0,85.0 24.8,72.4 27.5,67.2 30.3,63.2 33.0,59.8 35.8,56.8 38.6,54.1 41.3,51.6 44.1,49.3 46.8,47.2 49.6,45.1 52.3,43.2 55.1,41.3 57.9,39.6 60.6,37.8 63.4,36.2 66.1,34.6 68.9,33.0 71.7,31.5 74.4,30.1 77.2,28.6 79.9,27.2 82.7,25.9 85.4,24.5 88.2,23.2 91.0,22.0 93.7,20.7 96.5,19.5 99.2,18.3 102.0,17.1\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"1.8\"/></svg>",
      "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 125 105\" width=\"125\" height=\"105\" style=\"display:inline-block;vertical-align:middle;background:#fff;\"><line x1=\"10\" y1=\"85\" x2=\"115\" y2=\"85\" stroke=\"#222\" stroke-width=\"1\"/><line x1=\"22\" y1=\"10\" x2=\"22\" y2=\"96\" stroke=\"#222\" stroke-width=\"1\"/><text x=\"112\" y=\"81\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"26\" y=\"14\" font-size=\"9\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"13\" y=\"95\" font-size=\"8\" fill=\"#222\">O</text><text x=\"102\" y=\"95\" text-anchor=\"middle\" font-size=\"8\" fill=\"#222\">2</text><text x=\"4\" y=\"40.0\" font-size=\"8\" fill=\"#222\">2</text><polyline points=\"22.0,37.0 24.8,37.0 27.5,37.1 30.3,37.3 33.0,37.5 35.8,37.7 38.6,38.0 41.3,38.4 44.1,38.9 46.8,39.4 49.6,39.9 52.3,40.6 55.1,41.3 57.9,42.1 60.6,43.0 63.4,43.9 66.1,45.0 68.9,46.1 71.7,47.4 74.4,48.7 77.2,50.2 79.9,51.9 82.7,53.7 85.4,55.8 88.2,58.1 91.0,60.7 93.7,63.7 96.5,67.5 99.2,72.5 102.0,85.0\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"1.8\"/></svg>"
    ],
    "answer": "③",
    "solution": "반원의 반지름의 길이가 $2$이므로 $\\overline{OB} = \\overline{OP} = 2$이다.\n직각삼각형 $OPD$에서 피타고라스 정리에 의해 $\\overline{PD}^2 = \\overline{OP}^2 - \\overline{OD}^2 = 4 - x^2$이다.\n또한 $\\overline{BD} = 2 - x$이므로 직각삼각형 $PBD$에서\n$\\overline{BP}^2 = \\overline{BD}^2 + \\overline{PD}^2 = (2 - x)^2 + (4 - x^2) = 8 - 4x$\n따라서 $f(x) = \\sqrt{8 - 4x} = 2\\sqrt{2 - x}$ ($0 \\le x \\le 2$)이다.\n이는 $x = 0$일 때 $2\\sqrt{2}$에서 시작하여 $x = 2$일 때 $0$까지 위로 볼록하게 감소하는 무리함수의 그래프이므로 ③이다.",
    "questionPlan": {
      "reason": "반원 위 점 $P$에 대해 $\\overline{OD}=x$와 $\\overline{BP}=f(x)$의 관계식을 무리함수로 구해 그래프 개형을 고르는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\overline{BP}^2 = (2-x)^2 + (4-x^2) = 8-4x$에서 $f(x)=\\sqrt{8-4x}$를 유도해 ③을 고른다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $A$ 대신 점 $B$까지의 거리 $\\overline{BP}$를 구하게 하여 감소하는 무리함수 개형을 판별하게 하였다.",
    "primaryMethod": "직각삼각형 $OPD$와 $PBD$에 피타고라스 정리를 연달아 적용해 $f(x)=\\sqrt{8-4x}$를 유도한다.",
    "decisiveStep": "$(2-x)^2 + (4-x^2)$에서 $x^2$항이 소거되어 무리함수 $\\sqrt{8-4x}$가 됨을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_GEO_TO_IRR_FN"
    ],
    "conditionKeys": [
      "COND_SEMICIRCLE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-115",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "합성함수가 항등함수가 되는 함수의 개수",
    "tags": [
      "수학(하)",
      "합성함수",
      "조합"
    ],
    "content": "집합 $X = \\{1, 2, 3, 4, 5, 6\\}$에 대하여 $X$에서 $X$로의 함수 $f$ 중 다음 조건을 모두 만족시키는 함수 $f$의 개수는? [4.3점]<br>(가) 모든 $x \\in X$에 대하여 $(f \\circ f)(x) = x$이다.<br>(나) $f(1) \\ne 1$",
    "choices": [
      "$50$",
      "$55$",
      "$60$",
      "$65$",
      "$75$"
    ],
    "answer": "①",
    "solution": "조건 (가)를 만족하려면 $f(x) = x$인 원소와 $f(a) = b, f(b) = a$ ($a \\ne b$)로 짝을 짓는 원소로 나뉜다.\n조건 (나)에서 $f(1) \\ne 1$이므로 $f(1)$은 $\\{2, 3, 4, 5, 6\\}$ 중 하나여야 한다. 이를 고르는 경우의 수는 $5$이다.\n예를 들어 $f(1) = k$로 정하면 $f(k) = 1$로 자동 고정된다.\n이제 남은 $4$개의 원소에서 $(f \\circ f)(x) = x$를 만족시키는 대응의 개수를 세면:\n(1) $2$개씩 짝이 $0$쌍인 경우(모두 자기 자신으로 대응): $1$가지\n(2) $2$개씩 짝이 $1$쌍인 경우: ${}_{4}\\mathrm{C}_{2} = 6$가지\n(3) $2$개씩 짝이 $2$쌍인 경우: ${}_{4}\\mathrm{C}_{2} \\times {}_{2}\\mathrm{C}_{2} \\times \\dfrac{1}{2!} = 3$가지\n남은 $4$개 원소의 대응 방법은 $1 + 6 + 3 = 10$가지이다.\n따라서 구하는 함수 $f$의 개수는 $5 \\times 10 = 50$이다.",
    "questionPlan": {
      "reason": "$f\\circ f = I$이고 $f(1)\\ne 1$인 $6$원소 집합 위 함수의 개수를 짝짓기 분할로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(1)$ 선택 $5$가지와 남은 $4$개 원소의 대합 개수 $1+6+3=10$을 곱해 $50$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $f\\circ f = I$ 개수에서 원소 수를 $6$개로 늘리고 $f(1) \\ne 1$ 제한을 추가하여 조건부 짝짓기를 세게 하였다.",
    "primaryMethod": "$f(1)$의 상 $5$가지를 먼저 정해 $(1, k)$ 쌍을 고정한 뒤 남은 $4$개 원소의 $2$개 짝짓기 쌍 수별로 센다.",
    "decisiveStep": "$f(1) = k$이면 $f(k) = 1$이 고정되어 문제가 남은 $4$개 원소의 대합 개수로 축소됨을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_FN_COMB_PARTITION"
    ],
    "conditionKeys": [
      "COND_INVOLUTION"
    ],
    "integrationPattern": "MULTI_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "유리함수와 무리함수의 합성",
    "tags": [
      "수학(하)",
      "유리함수",
      "무리함수",
      "합성함수"
    ],
    "content": "두 함수 $f(x) = \\dfrac{6}{x + 1} + 2$, $g(x) = \\sqrt{x + a} - 1$에 대하여 $0 \\le x \\le 5$에서 합성함수 $(f \\circ g)(x)$의 최솟값이 $4$, 최댓값이 $M$일 때, $a + M$의 값은? (단, $a > 0$이다.) [4.4점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$0 \\le x \\le 5$에서 $g(x) = \\sqrt{x + a} - 1$은 증가하므로 치역은 $\\sqrt{a} - 1 \\le g(x) \\le \\sqrt{a + 5} - 1$이다.\n$a > 0$이므로 $t = g(x) > -1$이고, 이 범위에서 유리함수 $f(t) = \\dfrac{6}{t + 1} + 2$는 감소한다.\n따라서 합성함수 $(f \\circ g)(x) = f(g(x))$는 $x = 5$일 때 최솟값을, $x = 0$일 때 최댓값을 갖는다.\n최솟값이 $4$이므로\n$f(g(5)) = \\dfrac{6}{(\\sqrt{5 + a} - 1) + 1} + 2 = \\dfrac{6}{\\sqrt{5 + a}} + 2 = 4$\n$\\dfrac{6}{\\sqrt{5 + a}} = 2 \\implies \\sqrt{5 + a} = 3 \\implies a = 4$이다.\n따라서 $x = 0$일 때 최댓값 $M$은\n$M = f(g(0)) = \\dfrac{6}{\\sqrt{4}} + 2 = 3 + 2 = 5$이다.\n그러므로 $a + M = 4 + 5 = 9$이다.",
    "questionPlan": {
      "reason": "유리함수와 무리함수의 합성함수 단조성을 판별해 최솟값 조건으로 $a$를 구한 뒤 최댓값 $M$을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$g$ 증가, $f$ 감소에서 합성함수 감소를 보여 $x=5$에서 $a=4$, $x=0$에서 $M=5$를 구해 합 $9$를 얻는다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "속함수 $g$ 증가와 겉함수 $f$ 감소의 합성 단조성을 판별하여 최솟값에서 $a$를 구하고 최댓값 $M$을 도출하게 하였다.",
    "primaryMethod": "$g(x)$의 증가와 $t > -1$에서 $f(t)$의 감소로 $(f\\circ g)(x)$가 감소함수임을 확인해 양 끝점을 대입한다.",
    "decisiveStep": "$a > 0$ 조건에 의해 $g(x) > -1$이므로 $f(t)$가 점근선 오른쪽에서 감소함을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_RAT_IRR_COMP"
    ],
    "conditionKeys": [
      "COND_INTERVAL_EXTREMA"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "유리함수 그래프와 삼각형 넓이의 최솟값",
    "tags": [
      "수학(하)",
      "유리함수",
      "산술평균",
      "기하평균"
    ],
    "content": "그림과 같이 $1$보다 큰 실수 $a$에 대하여 직선 $x = a$가 두 함수 $y = \\dfrac{4}{x - 1} + 1$, $y = -x$의 그래프와 만나는 점을 각각 $P, Q$라 하고, 점 $P$를 지나고 $x$축에 평행한 직선이 직선 $y = -x$와 만나는 점을 $R$이라 하자. 삼각형 $PQR$의 넓이의 최솟값은? [4.5점]<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 220\" width=\"240\" height=\"220\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"15\" y1=\"120\" x2=\"225\" y2=\"120\" stroke=\"#222\" stroke-width=\"1.2\"/><line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"208\" stroke=\"#222\" stroke-width=\"1.2\"/><text x=\"220\" y=\"114\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"116\" y=\"18\" font-size=\"11\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"98\" y=\"133\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"128\" y1=\"15\" x2=\"128\" y2=\"205\" stroke=\"#9ca3af\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><text x=\"131\" y=\"132\" font-size=\"10\" fill=\"#6b7280\">1</text><line x1=\"29.0\" y1=\"39.0\" x2=\"191.0\" y2=\"201.0\" stroke=\"#374151\" stroke-width=\"1.3\"/><polygon points=\"164,66 164,174 56,66\" fill=\"#dbeafe\" fill-opacity=\"0.55\" stroke=\"#1a5fb4\" stroke-width=\"1.4\"/><line x1=\"164\" y1=\"15\" x2=\"164\" y2=\"205\" stroke=\"#6b7280\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><text x=\"168\" y=\"132\" font-size=\"10\" fill=\"#222\">a</text><polyline points=\"143.1,15.9 144.7,24.5 146.4,31.6 148.1,37.5 149.8,42.5 151.4,46.7 153.1,50.4 154.8,53.6 156.5,56.5 158.2,59.0 159.8,61.3 161.5,63.3 163.2,65.2 164.9,66.8 166.5,68.4 168.2,69.8 169.9,71.1 171.6,72.3 173.2,73.4 174.9,74.4 176.6,75.3 178.3,76.2 180.0,77.1 181.6,77.8 183.3,78.6 185.0,79.3 186.7,79.9 188.3,80.5 190.0,81.1 191.7,81.7 193.4,82.2 195.1,82.7 196.7,83.1 198.4,83.6 200.1,84.0 201.8,84.4 203.4,84.8 205.1,85.2 206.8,85.6 208.5,85.9 210.1,86.2 211.8,86.5 213.5,86.8\" fill=\"none\" stroke=\"#1a5fb4\" stroke-width=\"2\"/><circle cx=\"164\" cy=\"66\" r=\"3.2\" fill=\"#1a5fb4\"/><text x=\"169\" y=\"62\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">P</text><circle cx=\"164\" cy=\"174\" r=\"3.2\" fill=\"#1a5fb4\"/><text x=\"169\" y=\"184\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">Q</text><circle cx=\"56\" cy=\"66\" r=\"3.2\" fill=\"#1a5fb4\"/><text x=\"42\" y=\"62\" font-size=\"11\" font-weight=\"bold\" fill=\"#222\">R</text></svg>",
    "choices": [
      "$12$",
      "$15$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "④",
    "solution": "점 $P, Q$의 $x$좌표가 모두 $a$ ($a > 1$)이므로\n$P\\left(a,\\ \\dfrac{4}{a - 1} + 1\\right)$, $Q(a, -a)$이다.\n점 $R$은 직선 $y = \\dfrac{4}{a - 1} + 1$과 직선 $y = -x$의 교점이므로 $R\\left(-\\dfrac{4}{a - 1} - 1,\\ \\dfrac{4}{a - 1} + 1\\right)$이다.\n이때 $\\angle QPR = 90^\\circ$이고\n$\\overline{PQ} = \\left(\\dfrac{4}{a - 1} + 1\\right) - (-a) = \\dfrac{4}{a - 1} + a + 1$,\n$\\overline{PR} = a - \\left(-\\dfrac{4}{a - 1} - 1\\right) = \\dfrac{4}{a - 1} + a + 1$이다.\n$a - 1 > 0$이므로 산술평균과 기하평균의 관계에 의하여\n$\\overline{PQ} = \\overline{PR} = (a - 1) + \\dfrac{4}{a - 1} + 2 \\ge 2\\sqrt{(a - 1)\\cdot\\dfrac{4}{a - 1}} + 2 = 4 + 2 = 6$\n(등호는 $a - 1 = \\dfrac{4}{a - 1}$, 즉 $a = 3$일 때 성립한다.)\n따라서 삼각형 $PQR$의 넓이의 최솟값은 $\\dfrac{1}{2} \\times 6 \\times 6 = 18$이다.",
    "questionPlan": {
      "reason": "유리함수 $y=\\frac{4}{x-1}+1$과 $y=-x$ 사이 직각이등변삼각형 $PQR$의 넓이 최솟값을 산술·기하평균으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\overline{PQ}=\\overline{PR}=(a-1)+\\frac{4}{a-1}+2 \\ge 6$을 보여 넓이 최솟값 $18$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 $y=1$을 추가해 $y$축 평행이동이 들어간 유리함수에서 $\\overline{PQ}=\\overline{PR}$의 최솟값을 산술·기하평균으로 구하게 하였다.",
    "primaryMethod": "$P, Q, R$ 좌표를 $a$로 나타낸 뒤 $(a-1) + \\dfrac{4}{a-1} + 2$에 산술·기하평균을 적용한다.",
    "decisiveStep": "상수항 $+1$을 $(a-1) + \\dfrac{4}{a-1} + 2$로 묶어 역수 꼴을 만드는 단계이다.",
    "crossConceptKeys": [
      "CC_RAT_AMGM"
    ],
    "conditionKeys": [
      "COND_A_GT_1"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-113",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "category": "무리함수 그래프의 평행이동과 대칭이동",
    "tags": [
      "수학(하)",
      "무리함수",
      "평행이동",
      "대칭"
    ],
    "content": "[서술형 1] 함수 $y = \\sqrt{ax + b} + c$의 그래프를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $3$만큼 평행이동한 후 $y$축에 대하여 대칭이동하였더니 함수 $y = \\sqrt{-3x + 7} + 5$의 그래프와 일치하였다. 상수 $a, b, c$에 대하여 $a + b + c$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$9$",
    "solution": "함수 $y = \\sqrt{ax + b} + c$의 그래프를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $3$만큼 평행이동하면\n$y - 3 = \\sqrt{a(x + 1) + b} + c \\implies y = \\sqrt{ax + a + b} + c + 3$이다.\n이 그래프를 $y$축에 대하여 대칭이동하면 $x$ 대신 $-x$를 대입하므로\n$y = \\sqrt{-ax + a + b} + c + 3$이다.\n이 식이 $y = \\sqrt{-3x + 7} + 5$와 일치하므로 계수를 비교하면\n$-a = -3 \\implies a = 3$,\n$a + b = 7 \\implies 3 + b = 7 \\implies b = 4$,\n$c + 3 = 5 \\implies c = 2$이다.\n따라서 $a + b + c = 3 + 4 + 2 = 9$이다.",
    "questionPlan": {
      "reason": "무리함수 그래프를 평행이동 후 $y$축 대칭이동한 식과 계수를 비교해 $a, b, c$의 합을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 및 $y$축 대칭 결과 $y=\\sqrt{-ax+a+b}+c+3$을 비교해 $a=3, b=4, c=2$, 합 $9$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 대칭을 $y$축 대칭으로 바꾸고 평행이동 방향을 음수 포함으로 설정해 부호 실수를 점검하게 하였다.",
    "primaryMethod": "평행이동 식을 먼저 세우고 $x$를 $-x$로 바꾸어 $y$축 대칭이동한 뒤 계수를 비교한다.",
    "decisiveStep": "$x$축 방향으로 $-1$만큼 평행이동 시 $x$ 대신 $x+1$을 대입하고, 이후 $y$축 대칭 시 $x$에 $-x$를 대입하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SHIFT_SYMMETRY"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-116",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "자취의 방정식과 유리함수의 대칭축",
    "tags": [
      "수학(하)",
      "유리함수",
      "대칭",
      "방정식"
    ],
    "content": "[서술형 2] 좌표평면에서 점 $A(-2, -1)$과 제$1$사분면 위를 움직이는 점 $P$가 있다. 점 $P$에서 $x$축, $y$축에 내린 수선의 발을 각각 $Q, R$이라 하면 $\\overline{PA} = \\overline{PQ} + \\overline{PR}$이다. 점 $P$가 그리는 도형의 방정식과 이 도형의 대칭축의 방정식을 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "도형의 방정식: $(x - 1)(y - 2) = \\dfrac{9}{2}$ ($x > 1$), 대칭축: $y = x + 1$",
    "solution": "점 $P$의 좌표를 $(x, y)$라 하면 제$1$사분면 위의 점이므로 $x > 0$, $y > 0$이다.\n따라서 $\\overline{PQ} = y$, $\\overline{PR} = x$이므로 조건 $\\overline{PA} = \\overline{PQ} + \\overline{PR}$은\n$\\sqrt{(x + 2)^2 + (y + 1)^2} = x + y$\n양변을 제곱하여 정리하면\n$(x + 2)^2 + (y + 1)^2 = (x + y)^2$\n$x^2 + 4x + 4 + y^2 + 2y + 1 = x^2 + 2xy + y^2$\n$2xy - 4x - 2y = 5 \\implies 2(x - 1)(y - 2) - 4 = 5 \\implies (x - 1)(y - 2) = \\dfrac{9}{2}$\n제$1$사분면($x > 0, y > 0$)에서 $x - 1 < 0$이면 $y - 2 < -\\dfrac{9}{2}$이므로 $y < -\\dfrac{5}{2} < 0$이 되어 모순이다.\n따라서 점 $P$가 그리는 도형의 방정식은 $(x - 1)(y - 2) = \\dfrac{9}{2}$ ($x > 1$)이다.\n유리함수 $y = \\dfrac{9}{2(x - 1)} + 2$의 그래프 전체는 점근선의 교점 $(1, 2)$를 지나고 기울기가 $\\pm 1$인 두 직선 $y = x + 1$, $y = -x + 3$에 대하여 대칭이지만, 정의역이 $x > 1$($y > 2$)인 한쪽 가지만 포함하므로 이 도형 자체의 대칭축은 기울기가 $1$인 직선 $y - 2 = x - 1$, 즉 $y = x + 1$뿐이다.",
    "questionPlan": {
      "reason": "제$1$사분면 점 $P$의 거리 자취 식을 정리해 유리함수 방정식과 두 대칭축을 구하는 고난도 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\sqrt{(x+2)^2+(y+1)^2}=x+y$를 제곱해 $(x-1)(y-2)=\\frac{9}{2}$ ($x>1$)와 대칭축 $y=x+1, y=-x+3$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제$1$사분면 자취로 바꾸고 $x < 1$ 가지가 제$1$사분면에 들어오지 않음을 부등식으로 검증하여 정의역 $x > 1$을 확정하게 하였다.",
    "primaryMethod": "$\\overline{PQ}=y, \\overline{PR}=x$로 자취 방정식을 세워 양변 제곱 후 인수분해하고 제$1$사분면 조건으로 범위를 제한한다.",
    "decisiveStep": "$x > 0, y > 0$ 조건에서 $x < 1$일 때 $y < 0$이 되어 모순임을 확인하고 $x > 1$을 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_LOCUS_RATIONAL"
    ],
    "conditionKeys": [
      "COND_QUADRANT_1"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "구간별 유리·무리함수의 역함수 존재 조건",
    "tags": [
      "수학(하)",
      "유리함수",
      "무리함수",
      "역함수",
      "일대일대응"
    ],
    "content": "[서술형 3] 집합 $X = \\{x \\mid x \\ge 1\\}$에서 $X$로의 함수<br>$$f(x) = \\begin{cases} \\dfrac{3x + 1}{x - 2} & (x > 2) \\\\ \\sqrt{ax + b} & (1 \\le x \\le 2) \\end{cases}$$<br>의 역함수가 존재하도록 하는 모든 실수 순서쌍 $(a, b)$를 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$(8, -7)$ 또는 $(-8, 17)$",
    "solution": "함수 $f: X \\to X$의 역함수가 존재하려면 $f$가 일대일대응이어야 한다.\n$x > 2$에서 $f(x) = \\dfrac{3(x - 2) + 7}{x - 2} = \\dfrac{7}{x - 2} + 3$이므로 감소함수이고, 이 구간의 치역은 $\\{y \\mid y > 3\\}$이다.\n따라서 남은 구간 $1 \\le x \\le 2$에서의 치역이 공역 $X = \\{y \\mid y \\ge 1\\}$의 나머지 부분인 $\\{y \\mid 1 \\le y \\le 3\\}$과 일치하고 일대일함수여야 한다.\n(1) $a > 0$인 경우: $f(x) = \\sqrt{ax + b}$는 증가함수이므로 $f(1) = 1$, $f(2) = 3$이어야 한다.\n$\\sqrt{a + b} = 1 \\implies a + b = 1$, $\\sqrt{2a + b} = 3 \\implies 2a + b = 9$\n두 식을 연립하면 $a = 8$, $b = -7$이다. (이때 $1 \\le x \\le 2$에서 $8x - 7 \\ge 1 > 0$이므로 정의된다.)\n(2) $a < 0$인 경우: $f(x) = \\sqrt{ax + b}$는 감소함수이므로 $f(1) = 3$, $f(2) = 1$이어야 한다.\n$\\sqrt{a + b} = 3 \\implies a + b = 9$, $\\sqrt{2a + b} = 1 \\implies 2a + b = 1$\n두 식을 연립하면 $a = -8$, $b = 17$이다. (이때 $1 \\le x \\le 2$에서 $-8x + 17 \\ge 1 > 0$이므로 정의된다.)\n(참고: $a = 0$이면 상수함수가 되어 일대일대응이 아니다.)\n따라서 구하는 순서쌍 $(a, b)$는 $(8, -7)$ 또는 $(-8, 17)$이다.",
    "questionPlan": {
      "reason": "집합 $X=\\{x\\mid x\\ge 1\\}$ 위에서 유리함수와 무리함수로 나뉜 함수가 역함수를 가질 두 가지 경우($a>0, a<0$)를 모두 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x>2$ 치역 $(3, \\infty)$에서 $[1, 2]$ 치역이 $[1, 3]$임을 얻고 $a>0$과 $a<0$을 나누어 $(8,-7), (-8,17)$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역을 $x \\ge 1$로 옮겨 유리함수의 치역을 구한 뒤, 무리함수가 증가할 때와 감소할 때 두 가지 모두 일대일대응이 됨을 논증하게 하였다.",
    "primaryMethod": "유리함수 구간의 치역 $(3, \\infty)$를 제외한 $[1, 3]$을 무리함수 구간에 배정하고 $a > 0, a < 0$으로 나누어 푼다.",
    "decisiveStep": "반드시 연속일 필요 없이 치역 $[1, 3]$을 채우는 증가($a>0$)와 감소($a<0$) 두 경우 모두 가능함을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_RAT_IRR_PIECEWISE"
    ],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-119",
    "problemTypeKey": null,
    "templateKey": null
  }
];
