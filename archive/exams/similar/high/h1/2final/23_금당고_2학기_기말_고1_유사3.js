window.examTitle = "23_금당고_2학기_기말_고1_유사3";
window.examDisplayTitle = "2023 금당고 2학기 기말고사 고1 수학 유사3";
window.examMeta = {
  "stem": "23_금당고_2학기_기말_고1_유사3",
  "sourceArchiveFile": "original/high/h1/2final/23_금당고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    2,
    2,
    4,
    1,
    4,
    1,
    3,
    3,
    5,
    4,
    2,
    5,
    5,
    1,
    2,
    3
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_BASIC",
    "category": "순열의 계산",
    "tags": [
      "수학(하)",
      "순열",
      "방정식"
    ],
    "content": "등식 ${}_nP_2 = 42$를 만족시키는 자연수 $n$에 대하여 ${}_nP_3$의 값은? [3.8점]",
    "choices": [
      "$210$",
      "$180$",
      "$150$",
      "$120$",
      "$90$"
    ],
    "answer": "①",
    "solution": "${}_nP_2 = n(n-1) = 42 = 7 \\times 6$이므로 자연수 $n$은 $n=7$이다.\n따라서 ${}_7P_3 = 7 \\times 6 \\times 5 = 210$이다.",
    "questionPlan": {
      "reason": "순열 등식에서 자연수 $n$을 구한 뒤 ${}_nP_3$의 값을 계산하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연속한 두 자연수의 곱이 $42$임을 이용해 $n=7$을 구하고 ${}_7P_3$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 순열 값 계산에서 ${}_nP_2=42$ 방정식을 먼저 풀어 $n$을 구한 뒤 ${}_nP_3$을 계산하도록 변형하였다.",
    "primaryMethod": "${}_nP_2 = n(n-1) = 42$에서 $n=7$을 구한 뒤 ${}_7P_3$을 계산한다.",
    "decisiveStep": "$n(n-1)=42$를 만족시키는 자연수 $n=7$을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "category": "조 나누기와 배정",
    "tags": [
      "수학(하)",
      "조합",
      "분할"
    ],
    "content": "$7$명의 학생을 $3$명, $4$명의 두 모둠으로 나눈 뒤, 두 모둠에 서로 다른 두 과제 $\\mathrm{A}$, $\\mathrm{B}$를 하나씩 배정하는 모든 경우의 수는? [3.8점]",
    "choices": [
      "$35$",
      "$70$",
      "$105$",
      "$140$",
      "$210$"
    ],
    "answer": "②",
    "solution": "$7$명의 학생을 $3$명, $4$명의 두 모둠으로 나누는 경우의 수는\n${}_7C_3 \\times {}_4C_4 = \\dfrac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} \\times 1 = 35$\n나눈 두 모둠에 서로 다른 두 과제 $\\mathrm{A}$, $\\mathrm{B}$를 배정하는 경우의 수는 $2! = 2$이다.\n따라서 구하는 모든 경우의 수는 $35 \\times 2 = 70$이다.",
    "questionPlan": {
      "reason": "두 모둠 분할 후 서로 다른 과제를 배정하는 조합 응용 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_7C_3$으로 두 모둠을 나눈 뒤 $2!$을 곱해 과제를 배정한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 모둠 분할에서 인원을 $7$명으로 바꾸고 서로 다른 과제 배정($2!$) 단계를 추가하였다.",
    "primaryMethod": "서로 다른 인원수 $3$명, $4$명으로 분할하는 수 ${}_7C_3$에 과제 배정 $2!$을 곱한다.",
    "decisiveStep": "분할된 두 모둠에 서로 다른 과제를 대응시키는 $2!$을 곱하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISTINCT_GROUPS"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-132",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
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
    "category": "합성함수의 함숫값",
    "tags": [
      "수학(하)",
      "함수",
      "합성함수"
    ],
    "content": "두 함수 $f(x)=x^2-2x+4$, $g(x)=3x-5$에 대하여 $(f\\circ g)(2)+(g\\circ f)(0)$의 값은? [3.8점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$g(2) = 3(2) - 5 = 1$이므로 $(f\\circ g)(2) = f(g(2)) = f(1) = 1^2 - 2(1) + 4 = 3$이다.\n$f(0) = 0^2 - 2(0) + 4 = 4$이므로 $(g\\circ f)(0) = g(f(0)) = g(4) = 3(4) - 5 = 7$이다.\n따라서 $(f\\circ g)(2)+(g\\circ f)(0) = 3 + 7 = 10$이다.",
    "questionPlan": {
      "reason": "이차함수와 일차함수의 양방향 합성함숫값의 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$g(2)$와 $f(0)$을 각각 대입해 $(f\\circ g)(2)$와 $(g\\circ f)(0)$을 계산한 뒤 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $f(g(a))$ 계산에서 이차함수를 도입하고 $(f\\circ g)(2)+(g\\circ f)(0)$ 두 방향을 모두 계산하게 하였다.",
    "primaryMethod": "합성함수의 정의 $(f\\circ g)(x)=f(g(x))$를 두 순서로 각각 적용해 값을 더한다.",
    "decisiveStep": "$(f\\circ g)(2)=f(1)=3$과 $(g\\circ f)(0)=g(4)=7$을 정확히 구분해 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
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
    "category": "함수의 그래프 판별",
    "tags": [
      "수학(하)",
      "함수",
      "그래프"
    ],
    "content": "다음 중 함수의 그래프가 <b>아닌</b> 것을 고르면? [3.8점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 135\" width=\"600\" height=\"135\" style=\"display:block;margin:10px auto;background:#fff;\"><g transform=\"translate(0,0)\"><line x1=\"12\" y1=\"65\" x2=\"108\" y2=\"65\" stroke=\"#444\" stroke-width=\"1\"/><line x1=\"60\" y1=\"15\" x2=\"60\" y2=\"110\" stroke=\"#444\" stroke-width=\"1\"/><line x1=\"25\" y1=\"95\" x2=\"95\" y2=\"25\" stroke=\"#111\" stroke-width=\"2\"/><text x=\"53\" y=\"128\" font-size=\"12\" fill=\"#222\">(1)</text></g><g transform=\"translate(120,0)\"><line x1=\"12\" y1=\"65\" x2=\"108\" y2=\"65\" stroke=\"#444\" stroke-width=\"1\"/><line x1=\"60\" y1=\"15\" x2=\"60\" y2=\"110\" stroke=\"#444\" stroke-width=\"1\"/><path d=\"M 30 22 Q 60 120 90 22\" fill=\"none\" stroke=\"#111\" stroke-width=\"2\"/><text x=\"53\" y=\"128\" font-size=\"12\" fill=\"#222\">(2)</text></g><g transform=\"translate(240,0)\"><line x1=\"12\" y1=\"65\" x2=\"108\" y2=\"65\" stroke=\"#444\" stroke-width=\"1\"/><line x1=\"60\" y1=\"15\" x2=\"60\" y2=\"110\" stroke=\"#444\" stroke-width=\"1\"/><polyline points=\"25,30 60,65 95,30\" fill=\"none\" stroke=\"#111\" stroke-width=\"2\"/><text x=\"53\" y=\"128\" font-size=\"12\" fill=\"#222\">(3)</text></g><g transform=\"translate(360,0)\"><line x1=\"12\" y1=\"65\" x2=\"108\" y2=\"65\" stroke=\"#444\" stroke-width=\"1\"/><line x1=\"60\" y1=\"15\" x2=\"60\" y2=\"110\" stroke=\"#444\" stroke-width=\"1\"/><path d=\"M 96 28 Q 10 65 96 102\" fill=\"none\" stroke=\"#111\" stroke-width=\"2\"/><text x=\"53\" y=\"128\" font-size=\"12\" fill=\"#222\">(4)</text></g><g transform=\"translate(480,0)\"><line x1=\"12\" y1=\"65\" x2=\"108\" y2=\"65\" stroke=\"#444\" stroke-width=\"1\"/><line x1=\"60\" y1=\"15\" x2=\"60\" y2=\"110\" stroke=\"#444\" stroke-width=\"1\"/><path d=\"M 60 65 Q 72 35 102 25\" fill=\"none\" stroke=\"#111\" stroke-width=\"2\"/><circle cx=\"60\" cy=\"65\" r=\"2.5\" fill=\"#111\"/><text x=\"53\" y=\"128\" font-size=\"12\" fill=\"#222\">(5)</text></g></svg>",
    "choices": [
      "(1)",
      "(2)",
      "(3)",
      "(4)",
      "(5)"
    ],
    "answer": "④",
    "solution": "함수의 그래프가 되려면 정의역의 각 원소 $x$에 대하여 직선 $x=a$를 그었을 때 그래프와 오직 한 점에서만 만나야 한다.\n(1) 일차함수, (2) 이차함수, (3) 절댓값 함수, (5) 무리함수의 그래프는 모두 $x$값 하나에 $y$값이 하나씩 대응한다.\n반면 (4)는 포물선 $x=y^2-1$의 형태로, $x > -1$인 하나의 $x$값에 대하여 $y$값이 $2$개씩 대응하므로 함수의 그래프가 아니다.",
    "questionPlan": {
      "reason": "제시된 5개의 그래프 중 세로선 판별법으로 함수가 아닌 그래프를 찾는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "직선 $x=a$와 $2$개 이상의 점에서 만나는 그래프 (4)를 판별한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문장형 그래프 설명 대신 실제 SVG 5개 그래프를 보고 세로선 판별법으로 함수가 아닌 그래프를 고르게 하였다.",
    "primaryMethod": "$y$축에 평행한 직선 $x=a$를 그어 교점이 $2$개 이상인 그래프를 찾는다.",
    "decisiveStep": "(4)의 그래프가 하나의 $x$값에 두 개의 $y$값이 대응함을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_VERTICAL_LINE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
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
    "category": "무리함수의 정의역",
    "tags": [
      "수학(하)",
      "무리함수",
      "정의역"
    ],
    "content": "함수 $y=\\sqrt{12-3x}+\\sqrt{x+2}$의 정의역이 $\\{x\\mid a\\le x\\le b\\}$일 때, $b-a$의 값은? [4.0점]",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "두 근호 안의 식의 값이 모두 $0$ 이상이어야 하므로\n$12-3x \\ge 0$에서 $x \\le 4$이고, $x+2 \\ge 0$에서 $x \\ge -2$이다.\n따라서 함수의 정의역은 $\\{x\\mid -2\\le x\\le 4\\}$이므로 $a=-2$, $b=4$이다.\n그러므로 $b-a = 4-(-2) = 6$이다.",
    "questionPlan": {
      "reason": "두 무리식의 합으로 정의된 함수의 정의역 구간을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 근호 내부가 각각 $0$ 이상인 부등식의 연립으로 닫힌구간 $[-2, 4]$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 무리식의 반직선 정의역에서 두 무리식의 교집합으로 닫힌구간 정의역을 구하도록 확장하였다.",
    "primaryMethod": "두 근호 안의 식 $12-3x\\ge 0$과 $x+2\\ge 0$의 공통 범위를 구한다.",
    "decisiveStep": "$-2\\le x\\le 4$를 얻어 $b-a=6$을 계산하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RADICAL_NONNEG"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-117",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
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
    "category": "부분분수 분해",
    "tags": [
      "수학(하)",
      "유리식",
      "부분분수"
    ],
    "content": "$\\dfrac{1}{1\\times 3}+\\dfrac{1}{3\\times 5}+\\dfrac{1}{5\\times 7}+\\cdots+\\dfrac{1}{13\\times 15}$의 값은? [4.0점]",
    "choices": [
      "$\\dfrac{2}{15}$",
      "$\\dfrac{4}{15}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{7}{15}$",
      "$\\dfrac{8}{15}$"
    ],
    "answer": "④",
    "solution": "부분분수 분해 $\\dfrac{1}{AB} = \\dfrac{1}{B-A}\\left(\\dfrac{1}{A}-\\dfrac{1}{B}\\right)$를 이용하면 각 항은 $\\dfrac{1}{2}\\left(\\dfrac{1}{2k-1}-\\dfrac{1}{2k+1}\\right)$꼴이 된다.\n따라서 주어진 식은\n$\\dfrac{1}{2}\\left\\{\\left(1-\\dfrac{1}{3}\\right)+\\left(\\dfrac{1}{3}-\\dfrac{1}{5}\\right)+\\cdots+\\left(\\dfrac{1}{13}-\\dfrac{1}{15}\\right)\\right\\}$\n$= \\dfrac{1}{2}\\left(1-\\dfrac{1}{15}\\right) = \\dfrac{1}{2}\\times\\dfrac{14}{15} = \\dfrac{7}{15}$이다.",
    "questionPlan": {
      "reason": "분모의 두 인수 차가 $2$인 부분분수 합을 계산하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "계수 $\\frac{1}{2}$을 묶어낸 뒤 망원합으로 소거하여 $\\frac{7}{15}$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차가 $1$인 부분분수 합에서 분모 두 수의 차가 $2$인 홀수 곱의 합으로 변형해 $\\frac{1}{2}$ 보정을 빠뜨리지 않게 하였다.",
    "primaryMethod": "부분분수 공식으로 $\\frac{1}{2}$을 묶어내어 앞뒤 항을 소거한다.",
    "decisiveStep": "$B-A=2$이므로 전체 합에 $\\frac{1}{2}$을 곱해 $\\frac{7}{15}$를 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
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
    "category": "유리함수의 그래프 성질",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선",
      "대칭성"
    ],
    "content": "함수 $y=\\dfrac{2x+5}{x+1}$의 그래프에 대한 설명으로 <b>옳지 않은</b> 것은? [4.0점]",
    "choices": [
      "함수 $y=-\\dfrac{3}{x}$의 그래프를 평행이동하여 겹쳐진다.",
      "정의역은 $\\{x\\mid x\\ne -1\\}$인 모든 실수이다.",
      "치역은 $\\{y\\mid y\\ne 2\\}$인 모든 실수이다.",
      "두 점근선의 교점은 $(-1, 2)$이다.",
      "직선 $y=-x+1$에 대하여 대칭이다."
    ],
    "answer": "①",
    "solution": "$y=\\dfrac{2x+5}{x+1}=\\dfrac{2(x+1)+3}{x+1}=\\dfrac{3}{x+1}+2$이다.\n따라서 이 그래프는 함수 $y=\\dfrac{3}{x}$의 그래프를 $x$축의 방향으로 $-1$만큼, $y$축의 방향으로 $2$만큼 평행이동한 것이므로 ①은 옳지 않다.\n정의역은 $\\{x\\mid x\\ne -1\\}$, 치역은 $\\{y\\mid y\\ne 2\\}$, 두 점근선의 교점은 $(-1, 2)$이다.\n또한 점근선의 교점 $(-1, 2)$를 지나고 기울기가 $-1$인 직선은 $y=-(x+1)+2=-x+1$이므로 직선 $y=-x+1$에 대하여 대칭이다.",
    "questionPlan": {
      "reason": "유리함수를 표준형으로 변형해 평행이동, 점근선, 대칭직선을 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 $\\frac{3}{x+1}+2$를 구해 분자의 부호가 $+3$임을 확인한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리식의 표준형 변환 시 분자의 부호($+3$ vs $-3$)를 정확히 구해야 하며, 대칭직선도 기울기 $-1$ 형태로 바꾸어 확인하게 하였다.",
    "primaryMethod": "분자를 분모로 나누어 표준형 $y=\\frac{k}{x-p}+q$를 구해 각 성질을 판별한다.",
    "decisiveStep": "표준형에서 상수 $k=3>0$임을 구해 평행이동 원형 $y=-\\frac{3}{x}$가 거짓임을 판별하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-110",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "역함수와의 교점",
    "tags": [
      "수학(하)",
      "역함수",
      "삼각형의 넓이"
    ],
    "content": "함수 $f(x)=\\dfrac{1}{2}(x-2)^2+2$ $(x\\ge 2)$의 역함수를 $g(x)$라 할 때, 두 함수 $y=f(x)$와 $y=g(x)$의 그래프가 만나는 서로 다른 두 점을 $\\mathrm{P}$, $\\mathrm{Q}$라 하자. 점 $\\mathrm{A}(0, 4)$에 대하여 삼각형 $\\mathrm{APQ}$의 넓이는? [4.2점]",
    "choices": [
      "$2$",
      "$2\\sqrt{2}$",
      "$4$",
      "$4\\sqrt{2}$",
      "$6$"
    ],
    "answer": "③",
    "solution": "함수 $f(x)$는 $x\\ge 2$에서 증가함수이므로 $y=f(x)$와 $y=g(x)$의 교점은 직선 $y=x$ 위에 있다.\n$\\dfrac{1}{2}(x-2)^2+2 = x$에서 $(x-2)^2 - 2(x-2) = 0 \\implies (x-2)(x-4)=0$이므로 $x=2$ 또는 $x=4$이다.\n따라서 두 교점은 $\\mathrm{P}(2, 2)$, $\\mathrm{Q}(4, 4)$이고, $\\overline{\\mathrm{PQ}} = \\sqrt{(4-2)^2+(4-2)^2} = 2\\sqrt{2}$이다.\n점 $\\mathrm{A}(0, 4)$와 직선 $y=x$, 즉 $x-y=0$ 사이의 거리는\n$h = \\dfrac{|0-4|}{\\sqrt{1^2+(-1)^2}} = \\dfrac{4}{\\sqrt{2}} = 2\\sqrt{2}$이다.\n따라서 삼각형 $\\mathrm{APQ}$의 넓이는 $\\dfrac{1}{2}\\times 2\\sqrt{2}\\times 2\\sqrt{2} = 4$이다.",
    "questionPlan": {
      "reason": "증가함수와 역함수의 두 교점을 구한 뒤 외부 정점과 이루는 삼각형의 넓이를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(x)=x$로 두 교점 $(2,2),(4,4)$를 구하고 점과 직선 사이의 거리로 넓이를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 선분 $\\overline{\\mathrm{PQ}}$ 길이 계산에서 한 단계 나아가 외부 정점 $\\mathrm{A}(0,4)$와의 삼각형 넓이까지 구하도록 진화시켰다.",
    "primaryMethod": "증가함수의 역함수 교점을 $f(x)=x$로 구한 뒤 점과 직선 사이의 거리 공식으로 삼각형 넓이를 구한다.",
    "decisiveStep": "점 $\\mathrm{A}(0,4)$에서 직선 $x-y=0$까지의 거리 $2\\sqrt{2}$를 구해 넓이를 계산하는 단계이다.",
    "crossConceptKeys": [
      "CC_POINT_LINE_DIST"
    ],
    "conditionKeys": [
      "COND_INCREASING_INV"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-105",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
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
    "category": "삼각형의 개수",
    "tags": [
      "수학(하)",
      "조합",
      "삼각형의 개수"
    ],
    "content": "오른쪽 그림과 같이 정팔각형의 꼭짓점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}, \\mathrm{E}, \\mathrm{F}, \\mathrm{G}, \\mathrm{H}$와 대각선들의 교점 $\\mathrm{O}$가 있다. 서로 다른 $9$개의 점 중에서 세 점을 꼭짓점으로 하는 모든 삼각형의 개수는? [4.2점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 230\" width=\"240\" height=\"230\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"120,35 176.6,58.4 200,115 176.6,171.6 120,195 63.4,171.6 40,115 63.4,58.4\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"35\" x2=\"120\" y2=\"195\" stroke=\"#666\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"176.6\" y1=\"58.4\" x2=\"63.4\" y2=\"171.6\" stroke=\"#666\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"200\" y1=\"115\" x2=\"40\" y2=\"115\" stroke=\"#666\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"176.6\" y1=\"171.6\" x2=\"63.4\" y2=\"58.4\" stroke=\"#666\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><circle cx=\"120\" cy=\"35\" r=\"3.5\" fill=\"#111\"/><circle cx=\"176.6\" cy=\"58.4\" r=\"3.5\" fill=\"#111\"/><circle cx=\"200\" cy=\"115\" r=\"3.5\" fill=\"#111\"/><circle cx=\"176.6\" cy=\"171.6\" r=\"3.5\" fill=\"#111\"/><circle cx=\"120\" cy=\"195\" r=\"3.5\" fill=\"#111\"/><circle cx=\"63.4\" cy=\"171.6\" r=\"3.5\" fill=\"#111\"/><circle cx=\"40\" cy=\"115\" r=\"3.5\" fill=\"#111\"/><circle cx=\"63.4\" cy=\"58.4\" r=\"3.5\" fill=\"#111\"/><circle cx=\"120\" cy=\"115\" r=\"3.5\" fill=\"#111\"/><text x=\"116\" y=\"25\" font-size=\"13\" fill=\"#111\">A</text><text x=\"183\" y=\"55\" font-size=\"13\" fill=\"#111\">B</text><text x=\"208\" y=\"119\" font-size=\"13\" fill=\"#111\">C</text><text x=\"183\" y=\"182\" font-size=\"13\" fill=\"#111\">D</text><text x=\"116\" y=\"213\" font-size=\"13\" fill=\"#111\">E</text><text x=\"48\" y=\"182\" font-size=\"13\" fill=\"#111\">F</text><text x=\"22\" y=\"119\" font-size=\"13\" fill=\"#111\">G</text><text x=\"48\" y=\"55\" font-size=\"13\" fill=\"#111\">H</text><text x=\"125\" y=\"111\" font-size=\"12\" fill=\"#111\">O</text></svg>",
    "choices": [
      "$72$",
      "$76$",
      "$80$",
      "$84$",
      "$88$"
    ],
    "answer": "③",
    "solution": "$9$개의 점 중에서 $3$개의 점을 택하는 경우의 수는\n${}_9C_3 = \\dfrac{9\\times 8\\times 7}{3\\times 2\\times 1} = 84$\n이 중 한 직선 위에 있는 세 점을 택하는 경우는 지름에 해당하는 네 대각선 $\\mathrm{AE}$, $\\mathrm{BF}$, $\\mathrm{CG}$, $\\mathrm{DH}$ 위에 중심 $\\mathrm{O}$를 포함하여 놓인 세 점을 고르는 $4$가지뿐이다.\n따라서 구하는 삼각형의 개수는 $84 - 4 = 80$이다.",
    "questionPlan": {
      "reason": "정팔각형의 8개 꼭짓점과 중심 O로 만들 수 있는 삼각형의 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전체 ${}_9C_3$에서 중심 O를 지나는 4개 대각선 위의 세 점 조합을 제외한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정오각형과 5개 교점 대신 정팔각형과 중심 $\\mathrm{O}$의 9개 점으로 도형을 전환해 일직선 위의 세 점 제외를 직접 판별하게 하였다.",
    "primaryMethod": "전체 ${}_9C_3$에서 한 직선 위에 있는 세 점의 조합 $4$가지를 뺀다.",
    "decisiveStep": "중심 $\\mathrm{O}$를 지나는 네 대각선 위의 세 점만 일직선 위에 있음을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_COLLINEAR"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-131",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
    "category": "역함수가 존재할 조건",
    "tags": [
      "수학(하)",
      "일대일대응",
      "역함수"
    ],
    "content": "두 집합 $X=\\{x\\mid -1\\le x\\le 3\\}$, $Y=\\{y\\mid 1\\le y\\le 9\\}$에 대하여 $X$에서 $Y$로의 함수 $f(x)=ax+b$의 역함수가 존재할 때, $f(0)<f(2)$를 만족시키는 상수 $a, b$에 대하여 $a+b$의 값은? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "함수 $f(x)=ax+b$의 역함수가 존재하려면 $f$는 일대일대응이어야 한다.\n$f(0)<f(2)$에서 $b < 2a+b$이므로 $a>0$이다.\n따라서 $f(x)$는 증가함수이므로 공역과 치역이 일치하려면\n$f(-1) = -a+b = 1$, $f(3) = 3a+b = 9$이어야 한다.\n두 식을 연립하면 $4a = 8 \\implies a=2$, $b=3$이다.\n따라서 $a+b = 2+3 = 5$이다.",
    "questionPlan": {
      "reason": "부등식 $f(0)<f(2)$로 기울기 부호를 판별해 일차함수의 일대일대응 계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a>0$을 확인한 뒤 양 끝점 대응 $f(-1)=1, f(3)=9$를 연립해 $a, b$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $b>0$ 조건 대신 $f(0)<f(2)$ 조건을 주어 기울기 $a>0$을 직접 추론하고 $a+b$를 구하게 하였다.",
    "primaryMethod": "$f(0)<f(2)$에서 $a>0$임을 확인하고 구간 양 끝점이 치역의 양 끝점에 대응하도록 연립한다.",
    "decisiveStep": "$f(0)<f(2)$로부터 $a>0$을 이끌어내어 $f(-1)=1, f(3)=9$를 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BIJECTION"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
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
    "category": "유리함수의 최대·최소",
    "tags": [
      "수학(하)",
      "유리함수",
      "최솟값",
      "점근선"
    ],
    "content": "유리함수 $y=f(x)$의 그래프의 두 점근선의 교점이 $(-1, 2)$이고, $1\\le x\\le 3$에서 최솟값이 $\\dfrac{7}{2}$일 때, $f(-3)$의 값은? [4.2점]",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$"
    ],
    "answer": "④",
    "solution": "두 점근선의 교점이 $(-1, 2)$이므로 $f(x) = \\dfrac{k}{x+1}+2$ ($k\\ne 0$)로 놓을 수 있다.\n(i) $k>0$일 때: 구간 $1\\le x\\le 3$에서 $f(x)$는 감소하므로 최솟값은 $f(3)$이다.\n$f(3) = \\dfrac{k}{4}+2 = \\dfrac{7}{2} \\implies \\dfrac{k}{4} = \\dfrac{3}{2} \\implies k = 6 > 0$ (성립)\n(ii) $k<0$일 때: 구간 $1\\le x\\le 3$에서 $f(x)$는 증가하므로 최솟값은 $f(1)$이다.\n$f(1) = \\dfrac{k}{2}+2 = \\dfrac{7}{2} \\implies k = 3 > 0$ ($k<0$에 모순)\n따라서 $f(x) = \\dfrac{6}{x+1}+2$이므로 $f(-3) = \\dfrac{6}{-3+1}+2 = -3+2 = -1$이다.",
    "questionPlan": {
      "reason": "점근선 교점과 구간 최솟값으로 유리함수의 미정계수 $k$의 부호를 분류해 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$k>0, k<0$을 나누어 최솟값 조건을 확인해 $k=6$을 확정하고 $f(-3)$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값 대신 최솟값 조건을 주고 $k>0, k<0$ 부호 분류를 모두 검증한 뒤 점근선 왼쪽의 $f(-3)$을 구하게 하였다.",
    "primaryMethod": "표준형 $f(x)=\\frac{k}{x+1}+2$에서 $k>0, k<0$ 두 경우의 최솟값 위치를 확인한다.",
    "decisiveStep": "$k<0$일 때 $k=3$이 나와 모순됨을 배제하고 $k=6$을 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-113",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_BASIC",
    "category": "사전식 배열",
    "tags": [
      "수학(하)",
      "순열",
      "사전식 배열"
    ],
    "content": "$\\text{planet}$에 있는 $6$개의 문자를 모두 한 번씩 사용하여 사전식으로 배열할 때, 문자열 $\\text{platen}$은 몇 번째에 오는가? [4.4점]",
    "choices": [
      "$531$번째",
      "$533$번째",
      "$535$번째",
      "$537$번째",
      "$539$번째"
    ],
    "answer": "②",
    "solution": "$\\text{planet}$의 $6$개 문자를 사전식으로 나열하면 $\\text{a, e, l, n, p, t}$ 순서이다.\n첫 글자가 $\\text{a, e, l, n}$인 문자열의 개수는 각각 $5! = 120$개씩이므로 총 $4\\times 120 = 480$개이다.\n다음으로 $\\text{pa}\\cdots$, $\\text{pe}\\cdots$로 시작하는 문자열의 개수는 각각 $4! = 24$개씩이므로 총 $2\\times 24 = 48$개이다.\n$\\text{pla}\\cdots$로 시작하는 문자열 중 나머지 문자 $\\text{e, n, t}$를 사전식으로 나열하면\n$\\text{plaent}$ ($480+48+1=529$), $\\text{plaetn}$ ($530$), $\\text{planet}$ ($531$), $\\text{plante}$ ($532$), $\\text{platen}$ ($533$)\n따라서 $\\text{platen}$은 $533$번째에 온다.",
    "questionPlan": {
      "reason": "사전식 배열에서 특정 문자열이 몇 번째에 오는지 역으로 순서를 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "앞자리가 $\\text{a,e,l,n}$인 $480$개와 $\\text{pa,pe}$인 $48$개를 센 뒤 $\\text{pla}$ 뒤 $3!$을 나열한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순번을 주고 문자열을 찾던 기존 문항과 반대로 문자열 $\\text{platen}$을 주고 순번을 구하도록 질문을 역전시켰다.",
    "primaryMethod": "앞선 자리의 문자들이 고정된 경우의 수를 $5!, 4!$ 단위로 누적하여 순번을 구한다.",
    "decisiveStep": "$\\text{pla}$ 이후 남은 세 문자 $\\text{e, n, t}$의 사전식 순서를 정확히 $5$번째로 세는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LEXICOGRAPHIC"
    ],
    "integrationPattern": "SINGLE_CONCEPT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-124",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "역함수의 그래프와 넓이",
    "tags": [
      "수학(하)",
      "역함수",
      "일차함수",
      "넓이"
    ],
    "content": "역함수가 존재하는 함수 $f(x)$에 대하여 $f(3x-1)=6x+a$이고 $f^{-1}(5)=1$일 때, 함수 $y=f^{-1}(x)$의 그래프와 $x$축 및 $y$축으로 둘러싸인 부분의 넓이는? (단, $a$는 상수이다.) [4.4점]",
    "choices": [
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{7}{4}$",
      "$2$",
      "$\\dfrac{9}{4}$"
    ],
    "answer": "⑤",
    "solution": "$3x-1=t$로 놓으면 $x=\\dfrac{t+1}{3}$이므로 $f(t)=6\\cdot\\dfrac{t+1}{3}+a=2t+2+a$이다.\n즉, $f(x)=2x+2+a$이고 $f^{-1}(5)=1$에서 $f(1)=5$이므로 $2(1)+2+a=5 \\implies a=1$이다.\n따라서 $f(x)=2x+3$이고, $y=2x+3$을 $x$에 대하여 풀면 $x=\\dfrac{1}{2}(y-3)$이므로 $f^{-1}(x)=\\dfrac{1}{2}(x-3)$이다.\n직선 $y=\\dfrac{1}{2}(x-3)$의 $x$절편은 $3$, $y$절편은 $-\\dfrac{3}{2}$이다.\n따라서 구하는 부분의 넓이는 $\\dfrac{1}{2}\\times 3\\times \\dfrac{3}{2} = \\dfrac{9}{4}$이다.",
    "questionPlan": {
      "reason": "합성식 $f(3x-1)=6x+a$와 역함수 조건으로 $f(x)$를 구한 뒤 역함수 직선과 좌표축이 만드는 삼각형의 넓이를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(1)=5$로 $a=1$을 구해 $f(x)=2x+3$, $f^{-1}(x)=\\frac{1}{2}(x-3)$을 얻어 절편으로 넓이를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "안쪽 식을 $3x-1$로 바꾸어 치환 시 상수항 계수 계산 실수를 방지하게 하고 역함수의 축 절편 넓이를 구하게 하였다.",
    "primaryMethod": "$f^{-1}(5)=1 \\iff f(1)=5$를 이용해 $a$를 구한 뒤 $f(x)$와 $f^{-1}(x)$의 식을 구한다.",
    "decisiveStep": "$f^{-1}(x)=\\frac{1}{2}(x-3)$의 $x$절편 $3$과 $y$절편 $-\\frac{3}{2}$로 넓이 $\\frac{9}{4}$를 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_EQUIV"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "H15-SB-04-RATIONAL_GRAPH",
    "category": "비례식과 유리식의 값",
    "tags": [
      "수학(하)",
      "유리식",
      "비례식",
      "가비의 리"
    ],
    "content": "$0$이 아닌 세 실수 $a, b, c$에 대하여 $\\dfrac{2a-b-c}{a}=\\dfrac{-a+2b-c}{b}=\\dfrac{-a-b+2c}{c}$가 성립할 때, $\\left(1+\\dfrac{b}{a}\\right)\\left(1+\\dfrac{c}{b}\\right)\\left(1+\\dfrac{a}{c}\\right)$의 값으로 가능한 모든 수의 합은? [4.4점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 변형하면 $2-\\dfrac{b+c}{a} = 2-\\dfrac{c+a}{b} = 2-\\dfrac{a+b}{c}$이므로\n$\\dfrac{b+c}{a} = \\dfrac{c+a}{b} = \\dfrac{a+b}{c} = k$로 놓을 수 있다.\n그러면 $b+c=ka$, $c+a=kb$, $a+b=kc$이므로 세 식을 모두 더하면\n$2(a+b+c) = k(a+b+c) \\implies (k-2)(a+b+c) = 0$이다.\n(i) $a+b+c \\ne 0$인 경우: $k=2$이므로 $b+c=2a$, $c+a=2b$, $a+b=2c$이다. 세 식에서 $a=b=c$가 얻어지므로\n$\\left(1+\\dfrac{b}{a}\\right)\\left(1+\\dfrac{c}{b}\\right)\\left(1+\\dfrac{a}{c}\\right) = 2\\times 2\\times 2 = 8$\n(ii) $a+b+c = 0$인 경우: $a+b=-c$, $b+c=-a$, $c+a=-b$이므로\n$\\left(1+\\dfrac{b}{a}\\right)\\left(1+\\dfrac{c}{b}\\right)\\left(1+\\dfrac{a}{c}\\right) = \\dfrac{(a+b)(b+c)(c+a)}{abc} = \\dfrac{(-c)(-a)(-b)}{abc} = -1$\n따라서 가능한 모든 수의 합은 $8+(-1)=7$이다.",
    "questionPlan": {
      "reason": "연립 비례식에서 $a+b+c=0$인 경우를 놓치지 않고 순환곱 식의 두 값을 모두 구해 더하는 고난도 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$(k-2)(a+b+c)=0$에서 $k=2$와 $a+b+c=0$ 두 갈래로 나누어 각각 $8$과 $-1$을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리식의 합 대신 순환곱 $(1+\\frac{b}{a})(1+\\frac{c}{b})(1+\\frac{a}{c})$을 묻고 $a+b+c=0$ 분기를 스스로 찾아내도록 심화하였다.",
    "primaryMethod": "비례상수 $k$를 도입한 뒤 $(k-2)(a+b+c)=0$을 인수분해하여 $a+b+c=0$인 경우까지 분류한다.",
    "decisiveStep": "$a+b+c=0$일 때 식의 값이 $-1$이 됨을 놓치지 않고 $8+(-1)=7$을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_VARS",
      "COND_ZERO_SUM_CASE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-108",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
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
    "category": "조건부 선택과 배열",
    "tags": [
      "수학(하)",
      "조합",
      "순열",
      "배열"
    ],
    "content": "다음 표에 제시된 $9$개의 체험 중 총 $4$가지 체험을 선택하되, 각 테마별로 $1$가지 이상의 체험을 포함하고 <b>마지막 일정은 반드시 과학 실험으로 정하여</b> 시간순으로 일정을 계획하는 모든 경우의 수는? [4.4점]<div class=\"question-table-wrap\"><table class=\"question-table\"><tr><th>테마</th><th>문화 탐방 (3개)</th><th>자연 체험 (3개)</th><th>과학 실험 (3개)</th></tr><tr><th>체험 종류</th><td><div>박물관 견학</div><div>전통 공예</div><div>유적지 답사</div></td><td><div>숲길 트레킹</div><div>갯벌 탐사</div><div>별자리 관측</div></td><td><div>로봇 코딩</div><div>화학 반응</div><div>드론 조종</div></td></tr></table></div>",
    "choices": [
      "$648$",
      "$486$",
      "$324$",
      "$216$",
      "$162$"
    ],
    "answer": "①",
    "solution": "세 테마(문화 탐방, 자연 체험, 과학 실험)에서 각각 $1$가지 이상씩 총 $4$가지를 고르는 개수 구성은 $(2, 1, 1)$, $(1, 2, 1)$, $(1, 1, 2)$의 세 가지 경우이다.\n(i) $(2, 1, 1)$인 경우: 선택하는 방법 ${}_3C_2\\times {}_3C_1\\times {}_3C_1 = 27$가지. 마지막 일정은 과학 실험 $1$개로 고정되고 나머지 $3$개를 배열하므로 $27\\times 3! = 162$가지.\n(ii) $(1, 2, 1)$인 경우: 마찬가지로 ${}_3C_1\\times {}_3C_2\\times {}_3C_1\\times 3! = 27\\times 6 = 162$가지.\n(iii) $(1, 1, 2)$인 경우: 선택하는 방법 ${}_3C_1\\times {}_3C_1\\times {}_3C_2 = 27$가지. 과학 실험 $2$개 중 마지막 일정 $1$개를 고르는 방법 $2$가지와 나머지 $3$개 배열 $3!$을 곱하면 $27\\times 2\\times 6 = 324$가지.\n따라서 구하는 모든 경우의 수는 $162+162+324 = 648$이다.",
    "questionPlan": {
      "reason": "테마별 최소 1개 선택 조건과 마지막 일정 고정 조건을 결합한 선택·배열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "테마별 선택 개수 $(2,1,1),(1,2,1),(1,1,2)$로 나누어 마지막 과학 실험 배치 후 $3!$을 곱한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 $4!$ 배열에서 '마지막 일정은 과학 실험'이라는 위치 제한 조건을 추가해 $(1,1,2)$ 경우의 배치가 달라지도록 진화시켰다.",
    "primaryMethod": "세 테마에서 고르는 개수 쌍을 분류한 뒤 마지막 과학 실험 고정 후 나머지 $3$개를 배열한다.",
    "decisiveStep": "$(1,1,2)$인 경우 마지막 자리에 올 과학 실험을 $2$가지 중 고른 뒤 $3!$을 곱하는 단계이다.",
    "crossConceptKeys": [
      "CC_PERM_COMB_MIX"
    ],
    "conditionKeys": [
      "COND_AT_LEAST_ONE",
      "COND_FIXED_POSITION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-132",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "구간별 함수의 교점 개수",
    "tags": [
      "수학(하)",
      "무리함수",
      "유리함수",
      "교점"
    ],
    "content": "실수 $p, q$ $(p\\ge 0)$에 대하여 함수 $f(x)=\\begin{cases}\\sqrt{x-p}&(x\\ge p)\\\\\\left|\\dfrac{1}{x}+q\\right|&(x<p,\\ x\\ne0)\\end{cases}$이다. 실수 $t$에 대하여 함수 $y=f(x)$의 그래프와 직선 $y=t$의 교점의 개수를 $g(t)$라 하면 $\\{t\\mid g(t)=2\\}=\\{t\\mid 0<t\\le 5\\}$일 때, $p-q$의 값으로 가능한 모든 수의 합은? [4.6점]",
    "choices": [
      "$\\dfrac{26}{5}$",
      "$\\dfrac{27}{5}$",
      "$\\dfrac{28}{5}$",
      "$\\dfrac{29}{5}$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$x\\ge p$에서 $y=\\sqrt{x-p}$는 $t\\ge 0$인 모든 $t$에 대하여 직선 $y=t$와 오직 한 점에서 만난다.\n따라서 $\\{t\\mid g(t)=2\\}=\\{t\\mid 0<t\\le 5\\}$가 되려면 $x<p$인 구간에서 $y=\\left|\\dfrac{1}{x}+q\\right|$의 그래프가 직선 $y=t$와 $0<t\\le 5$에서 정확히 $1$번, $t>5$에서 $0$번 또는 $2$번 이상 만나야 한다.\n(i) $p=0$이면 $x<0$에서 $y=\\left|\\dfrac{1}{x}+q\\right|$는 큰 $t$에 대해 항상 $1$개의 교점만 가지므로 $t>5$에서 $g(t)=2$가 되어 모순이다. 따라서 $p>0$이다.\n(ii) $q>0$이면 $x<0$인 구간만으로도 $0<t<q$에서 $2$번 만나므로 $g(t)\\ge 3$이 되어 조건에 어긋난다. 따라서 $q\\le 0$이다.\n(iii) $q=0$일 때: $x<0$에서 $y=\\left|\\dfrac{1}{x}\\right|$는 $t>0$과 $1$번 만나고, $0<x<p$에서 $y=\\dfrac{1}{x}$은 $t>\\dfrac{1}{p}$과 $1$번 만난다. 따라서 $\\dfrac{1}{p}=5$, 즉 $p=\\dfrac{1}{5}, q=0$일 때 성립한다. 이때 $p-q=\\dfrac{1}{5}$이다.\n(iv) $q<0$일 때: $x<0$에서는 $\\dfrac{1}{x}+q < q < 0$이므로 $y=\\left|\\dfrac{1}{x}+q\\right|$는 $t>-q$와 $1$번 만난다. $0<x<p$에서 교점이 $1$개 이하이려면 $\\dfrac{1}{p}+q\\ge 0$이어야 하며, $0<t\\le 5$에서 $1$번 만나고 $t>5$에서 $2$번 만나려면 $\\dfrac{1}{p}+q=0$이고 $-q=5$여야 한다. 따라서 $q=-5$, $p=\\dfrac{1}{5}$이고 이때 $p-q=\\dfrac{1}{5}-(-5)=\\dfrac{26}{5}$이다.\n그러므로 가능한 모든 $p-q$의 값의 합은 $\\dfrac{1}{5}+\\dfrac{26}{5}=\\dfrac{27}{5}$이다.",
    "questionPlan": {
      "reason": "무리함수와 절댓값 유리함수로 정의된 구간별 함수의 치역 교점 조건으로 $p, q$를 찾는 최고난도 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x\\ge p$가 $[0,\\infty)$를 $1$회 덮음을 이용해 $x<p$의 교점 개수가 $(0,5]$에서 $1$이 되는 $(p,q)$를 $q=0$과 $q<0$으로 나누어 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치역 교점 경계를 $t\\le 5$로 확장하고 $q=0$과 $q<0$ 두 해를 그래프 개형 분석으로 엄밀히 도출해야 하는 최고난도 문항이다.",
    "primaryMethod": "$x\\ge p$ 구간에서 교점이 $1$개이므로 $x<p$ 구간에서 $0<t\\le 5$일 때 교점이 $1$개, $t>5$일 때 $2$개 이상이 되도록 $q$의 부호를 나눈다.",
    "decisiveStep": "$q=0$일 때 $(1/5, 0)$과 $q<0$일 때 $(1/5, -5)$ 두 쌍이 모두 조건을 만족함을 확인하는 단계이다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_GRAPH"
    ],
    "conditionKeys": [
      "COND_EXACT_COUNT",
      "COND_ABS_GRAPH"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "영역 색칠하기",
    "tags": [
      "수학(하)",
      "경우의 수",
      "색칠하기"
    ],
    "content": "아래 그림의 영역 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}, \\mathrm{E}, \\mathrm{F}, \\mathrm{G}$ $7$개를 서로 다른 $4$가지의 색으로 칠하려고 한다. 같은 색을 여러 번 사용해도 좋으나 인접하는 영역은 서로 다른 색으로 칠하는 모든 방법의 수는? [4.8점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 230\" width=\"240\" height=\"230\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"120\" cy=\"115\" r=\"95\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><circle cx=\"120\" cy=\"115\" r=\"32\" fill=\"none\" stroke=\"#111\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"83\" x2=\"120\" y2=\"20\" stroke=\"#111\" stroke-width=\"1.5\"/><line x1=\"147.7\" y1=\"99\" x2=\"202.3\" y2=\"67.5\" stroke=\"#111\" stroke-width=\"1.5\"/><line x1=\"147.7\" y1=\"131\" x2=\"202.3\" y2=\"162.5\" stroke=\"#111\" stroke-width=\"1.5\"/><line x1=\"120\" y1=\"147\" x2=\"120\" y2=\"210\" stroke=\"#111\" stroke-width=\"1.5\"/><line x1=\"92.3\" y1=\"131\" x2=\"37.7\" y2=\"162.5\" stroke=\"#111\" stroke-width=\"1.5\"/><line x1=\"92.3\" y1=\"99\" x2=\"37.7\" y2=\"67.5\" stroke=\"#111\" stroke-width=\"1.5\"/><text x=\"115\" y=\"120\" font-size=\"14\" font-weight=\"bold\" fill=\"#111\">G</text><text x=\"150\" y=\"64\" font-size=\"14\" font-weight=\"bold\" fill=\"#111\">A</text><text x=\"178\" y=\"120\" font-size=\"14\" font-weight=\"bold\" fill=\"#111\">B</text><text x=\"150\" y=\"175\" font-size=\"14\" font-weight=\"bold\" fill=\"#111\">C</text><text x=\"80\" y=\"175\" font-size=\"14\" font-weight=\"bold\" fill=\"#111\">D</text><text x=\"52\" y=\"120\" font-size=\"14\" font-weight=\"bold\" fill=\"#111\">E</text><text x=\"80\" y=\"64\" font-size=\"14\" font-weight=\"bold\" fill=\"#111\">F</text></svg>",
    "choices": [
      "$192$",
      "$240$",
      "$264$",
      "$288$",
      "$312$"
    ],
    "answer": "③",
    "solution": "가운데 영역 $\\mathrm{G}$는 바깥쪽 $6$개의 영역 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}, \\mathrm{E}, \\mathrm{F}$ 모두와 인접하므로 $\\mathrm{G}$에 칠할 색을 고르는 방법은 $4$가지이다.\n이제 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}, \\mathrm{E}, \\mathrm{F}$는 $\\mathrm{G}$에 칠한 색을 제외한 $3$가지 색으로 원형 인접 조건에 맞게 칠하면 된다.\n$\\mathrm{A, C, E}$에 주목하여 색을 분류하면:\n(1) $\\mathrm{A, C, E}$가 모두 같은 색($3$가지): $\\mathrm{B, D, F}$는 각각 나머지 $2$색 중 하나씩이므로 $3\\times 2^3 = 24$가지.\n(2) $\\mathrm{A, C, E}$ 중 정확히 $2$개만 같은 색($3\\times 3\\times 2 = 18$가지): 같은 두 영역 사이의 $1$칸은 $2$가지, 나머지 $2$칸은 양옆의 서로 다른 $2$색을 피해야 하므로 $1$가지씩. 따라서 $18\\times 2\\times 1\\times 1 = 36$가지.\n(3) $\\mathrm{A, C, E}$가 모두 다른 색($3! = 6$가지): $\\mathrm{B, D, F}$는 모두 양옆이 서로 다른 색이므로 각각 $1$가지씩. 따라서 $6\\times 1^3 = 6$가지.\n따라서 바깥쪽 $6$개 영역을 칠하는 방법의 수는 $24+36+6 = 66$가지이므로 구하는 전체 방법의 수는 $4\\times 66 = 264$이다.",
    "questionPlan": {
      "reason": "중심 영역 G가 바깥 6개 영역 모두와 인접한 7영역 원형 지도를 4색으로 칠하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "G에 4색 중 하나를 칠한 뒤 바깥 6원순환 영역을 A,C,E의 색 일치 여부로 3분류해 66가지를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "SVG에서 중심 $\\mathrm{G}$가 바깥 $6$개 영역 모두와 인접한 구조로 변경하여 $3$색 $6$원순환 색칠($66$가지)을 대칭 분류로 구하게 하였다.",
    "primaryMethod": "모든 영역과 인접한 $\\mathrm{G}$의 색($4$가지)을 먼저 정하고 나머지 $6$원순환 영역을 $\\mathrm{A, C, E}$의 같고 다름으로 분류한다.",
    "decisiveStep": "바깥쪽 $6$개 영역을 $3$가지 색으로 칠하는 경우가 $24+36+6=66$가지임을 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ADJACENT_DIFF"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "합성함수 방정식",
    "tags": [
      "수학(하)",
      "합성함수",
      "그래프",
      "방정식"
    ],
    "content": "<단답형 1> $0\\le x\\le 4$에서 정의된 두 함수 $y=f(x)$, $y=g(x)$의 그래프가 다음 그림과 같을 때, 방정식 $(g\\circ f)(x)=1$을 만족시키는 모든 실수 $x$의 값의 합을 구하시오. [4.0점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 215\" width=\"480\" height=\"215\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"175\" x2=\"215\" y2=\"175\" stroke=\"#222\" stroke-width=\"1.2\"/><polygon points=\"215,175 208,171 208,179\" fill=\"#222\"/><line x1=\"35\" y1=\"190\" x2=\"35\" y2=\"25\" stroke=\"#222\" stroke-width=\"1.2\"/><polygon points=\"35,25 31,32 39,32\" fill=\"#222\"/><text x=\"218\" y=\"179\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"40\" y=\"30\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"23\" y=\"188\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"75\" y1=\"47\" x2=\"75\" y2=\"175\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"35\" y1=\"47\" x2=\"195\" y2=\"47\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"155\" y1=\"111\" x2=\"155\" y2=\"175\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"35\" y1=\"111\" x2=\"155\" y2=\"111\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"195\" y1=\"47\" x2=\"195\" y2=\"175\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"72\" y=\"189\" font-size=\"11\" fill=\"#222\">1</text><text x=\"152\" y=\"189\" font-size=\"11\" fill=\"#222\">3</text><text x=\"192\" y=\"189\" font-size=\"11\" fill=\"#222\">4</text><text x=\"22\" y=\"115\" font-size=\"11\" fill=\"#222\">2</text><text x=\"22\" y=\"51\" font-size=\"11\" fill=\"#222\">4</text><polyline fill=\"none\" stroke=\"#111\" stroke-width=\"2.2\" points=\"35,175 75,47 155,111 195,47\"/><circle cx=\"35\" cy=\"175\" r=\"2.8\" fill=\"#111\"/><circle cx=\"75\" cy=\"47\" r=\"2.8\" fill=\"#111\"/><circle cx=\"155\" cy=\"111\" r=\"2.8\" fill=\"#111\"/><circle cx=\"195\" cy=\"47\" r=\"2.8\" fill=\"#111\"/><text x=\"105\" y=\"207\" font-size=\"12\" fill=\"#222\">y = f(x)</text><line x1=\"260\" y1=\"175\" x2=\"455\" y2=\"175\" stroke=\"#222\" stroke-width=\"1.2\"/><polygon points=\"455,175 448,171 448,179\" fill=\"#222\"/><line x1=\"275\" y1=\"190\" x2=\"275\" y2=\"25\" stroke=\"#222\" stroke-width=\"1.2\"/><polygon points=\"275,25 271,32 279,32\" fill=\"#222\"/><text x=\"458\" y=\"179\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"280\" y=\"30\" font-size=\"12\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"263\" y=\"188\" font-size=\"11\" fill=\"#222\">O</text><line x1=\"275\" y1=\"111\" x2=\"435\" y2=\"111\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"435\" y1=\"111\" x2=\"435\" y2=\"175\" stroke=\"#999\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"352\" y=\"189\" font-size=\"11\" fill=\"#222\">2</text><text x=\"432\" y=\"189\" font-size=\"11\" fill=\"#222\">4</text><text x=\"262\" y=\"115\" font-size=\"11\" fill=\"#222\">2</text><text x=\"262\" y=\"51\" font-size=\"11\" fill=\"#222\">4</text><polyline fill=\"none\" stroke=\"#111\" stroke-width=\"2.2\" points=\"275,47 355,175 435,111\"/><circle cx=\"275\" cy=\"47\" r=\"2.8\" fill=\"#111\"/><circle cx=\"355\" cy=\"175\" r=\"2.8\" fill=\"#111\"/><circle cx=\"435\" cy=\"111\" r=\"2.8\" fill=\"#111\"/><text x=\"345\" y=\"207\" font-size=\"12\" fill=\"#222\">y = g(x)</text></svg>",
    "choices": [],
    "answer": "53/8",
    "solution": "그래프에서 두 함수의 식을 구간별로 구하면\n$f(x)=\\begin{cases}4x&(0\\le x\\le 1)\\\\-x+5&(1<x\\le 3)\\\\2x-4&(3<x\\le 4)\\end{cases}$, $g(u)=\\begin{cases}-2u+4&(0\\le u\\le 2)\\\\u-2&(2<u\\le 4)\\end{cases}$이다.\n먼저 $g(u)=1$을 만족시키는 $u$의 값을 구하면\n• $0\\le u\\le 2$일 때: $-2u+4=1 \\implies u=\\dfrac{3}{2}$\n• $2<u\\le 4$일 때: $u-2=1 \\implies u=3$\n이제 $f(x)=\\dfrac{3}{2}$ 또는 $f(x)=3$을 만족시키는 $x$를 구하면\n• $f(x)=\\dfrac{3}{2}$: $0\\le x\\le 1$에서 $4x=\\dfrac{3}{2} \\implies x=\\dfrac{3}{8}$ (나머지 구간에서는 $f(x)\\ge 2$)\n• $f(x)=3$: $0\\le x\\le 1$에서 $4x=3 \\implies x=\\dfrac{3}{4}$, $1<x\\le 3$에서 $-x+5=3 \\implies x=2$, $3<x\\le 4$에서 $2x-4=3 \\implies x=\\dfrac{7}{2}$\n따라서 모든 $x$의 값의 합은 $\\dfrac{3}{8}+\\dfrac{3}{4}+2+\\dfrac{7}{2} = \\dfrac{3+6+16+28}{8} = \\dfrac{53}{8}$이다.",
    "questionPlan": {
      "reason": "두 SVG 그래프에서 구간별 직선식을 읽고 합성방정식 $(g\\circ f)(x)=1$의 모든 실근의 합을 구하는 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$g(u)=1$의 두 해 $u=\\frac{3}{2}, 3$을 구한 뒤 $f(x)=u$의 $4$개 실근을 모두 구해 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꺾인 3구간 그래프 $f(x)$와 2구간 그래프 $g(x)$를 SVG로 제시하고 우변 값을 $1$로 바꾸어 $4$개의 실근을 모두 찾게 하였다.",
    "primaryMethod": "$g(u)=1$의 해 $u=\\frac{3}{2}, 3$을 먼저 구한 뒤 $f(x)=u$를 각 구간별로 푼다.",
    "decisiveStep": "$f(x)=3$에서 세 구간 모두 교점이 생겨 $x=\\frac{3}{4}, 2, \\frac{7}{2}$을 빠짐없이 구하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PIECEWISE_LINEAR"
    ],
    "integrationPattern": "TWO_STEP_CHAIN",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "이웃 조건과 자리 배정",
    "tags": [
      "수학(하)",
      "경우의 수",
      "이웃 조건"
    ],
    "content": "<단답형 2> 그림과 같은 $7$개의 사물함(위층 $3$개, 아래층 $4$개) 중 $5$개의 사물함을 <b>남학생 $3$명과 여학생 $2$명</b>에게 각각 $1$개씩 배정하려고 한다. 다음 조건을 만족시키도록 사물함을 배정하는 모든 경우의 수를 구하시오. [5.0점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 120\" width=\"260\" height=\"120\" style=\"display:block;margin:10px auto;background:#fff;\"><rect x=\"55\" y=\"15\" width=\"50\" height=\"42\" fill=\"#f9f9f9\" stroke=\"#111\" stroke-width=\"1.8\"/><rect x=\"105\" y=\"15\" width=\"50\" height=\"42\" fill=\"#f9f9f9\" stroke=\"#111\" stroke-width=\"1.8\"/><rect x=\"155\" y=\"15\" width=\"50\" height=\"42\" fill=\"#f9f9f9\" stroke=\"#111\" stroke-width=\"1.8\"/><rect x=\"30\" y=\"57\" width=\"50\" height=\"42\" fill=\"#f9f9f9\" stroke=\"#111\" stroke-width=\"1.8\"/><rect x=\"80\" y=\"57\" width=\"50\" height=\"42\" fill=\"#f9f9f9\" stroke=\"#111\" stroke-width=\"1.8\"/><rect x=\"130\" y=\"57\" width=\"50\" height=\"42\" fill=\"#f9f9f9\" stroke=\"#111\" stroke-width=\"1.8\"/><rect x=\"180\" y=\"57\" width=\"50\" height=\"42\" fill=\"#f9f9f9\" stroke=\"#111\" stroke-width=\"1.8\"/></svg><div class=\"note-box\">(가) 같은 층의 사물함을 사용하는 남학생들의 사물함은 연속해서 놓인다.<br>(나) 같은 층에서는 남학생과 여학생의 사물함이 서로 이웃하지 않는다.</div>",
    "choices": [],
    "answer": "240",
    "solution": "위층 $3$개, 아래층 $4$개의 사물함에 남학생 $3$명과 여학생 $2$명을 배정하는 경우를 위층 남학생 수에 따라 분류한다.\n(1) 남학생 $3$명이 모두 위층을 사용하는 경우: 위층 $3$칸에 남학생을 배열하는 방법은 $3!=6$가지, 아래층 $4$칸 중 여학생 $2$명을 배정하는 방법은 ${}_4P_2=12$가지이므로 $6\\times 12 = 72$가지.\n(2) 남학생 $3$명이 모두 아래층을 사용하는 경우: 아래층에서 이웃한 $3$칸은 왼쪽 $3$칸 또는 오른쪽 $3$칸의 $2$가지, 남학생 배열은 $3!=6$가지이다. 아래층 남은 $1$칸은 남학생과 이웃하므로 여학생 $2$명은 위층 $3$칸에 배정한다(${}_3P_2=6$). 따라서 $2\\times 6\\times 6 = 72$가지.\n(3) 위층에 남학생 $2$명, 아래층에 남학생 $1$명을 배정하는 경우: 위층 남학생 $2$명 선택 ${}_3C_2=3$가지, 위층 이웃한 $2$칸 선택 및 배열 $2\\times 2!=4$가지이다. 위층 남은 $1$칸은 남학생과 이웃하므로 여학생은 아래층에만 배정해야 한다. 아래층에 남학생 $1$명이 양 끝($2$곳)에 서면 여학생이 쓸 수 있는 이웃하지 않은 칸이 $2$칸(${}_2P_2=2$)이고, 가운데($2$곳)에 서면 $1$칸뿐이라 불가능하다. 따라서 $3\\times 4\\times 2\\times 2 = 48$가지.\n(4) 위층에 남학생 $1$명, 아래층에 남학생 $2$명을 배정하는 경우: 위층 남학생 $1$명 선택 ${}_3C_1=3$가지이다. 여학생 $2$명을 배정하려면 남학생과 이웃하지 않는 빈칸이 총 $2$칸 이상이어야 하므로, 위층 남학생은 양 끝($2$곳, 여학생 가능 $1$칸)에, 아래층 남학생 $2$명은 양 끝 쌍($2$곳, 배열 $2!$, 여학생 가능 $1$칸)에 배치되어야 한다. 남은 $2$칸에 여학생 $2$명을 배정하는 방법은 $2!=2$가지이므로 $3\\times 2\\times (2\\times 2!)\\times 2 = 48$가지.\n따라서 구하는 모든 경우의 수는 $72+72+48+48 = 240$이다.",
    "questionPlan": {
      "reason": "위층 3칸, 아래층 4칸 사물함에 남학생 3명, 여학생 2명을 이웃 조건에 맞게 배정하는 고난도 단답형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "위층 남학생 수(3, 0, 2, 1명)에 따라 4가지 경우로 나누어 각각 72, 72, 48, 48가지를 도출한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남녀 인원을 남학생 3명·여학생 2명으로 역전시켜 4가지 층별 인원 분배 케이스를 모두 세도록 심화하였다.",
    "primaryMethod": "위층에 배정되는 남학생 수($3, 0, 2, 1$명)에 따라 $4$가지 경우로 분류해 여학생의 비이웃 가능 칸 수를 센다.",
    "decisiveStep": "(3), (4)에서 여학생 $2$명이 들어갈 비이웃 빈칸이 $2$개 이상 확보되는 양 끝 배치만 가능함을 가려내는 단계이다.",
    "crossConceptKeys": [
      "CC_PERM_COMB_MIX"
    ],
    "conditionKeys": [
      "COND_ADJACENT_SAME",
      "COND_NON_ADJACENT_DIFF"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "H15-SB-05-IRRATIONAL_BASIC",
    "category": "무리함수와 직선의 교점 개수",
    "tags": [
      "수학(하)",
      "무리함수",
      "직선",
      "판별식"
    ],
    "content": "<서술형 1> 두 함수 $y=\\sqrt{2x+4}$, $y=x+k$에 대하여 $f(k)$를 두 함수의 그래프의 교점의 개수라 하자. $f(1)+f(2)+f\\left(\\dfrac{5}{2}\\right)$의 값을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "4",
    "solution": "무리함수 $y=\\sqrt{2x+4}=\\sqrt{2(x+2)}$의 그래프는 점 $(-2, 0)$에서 시작하여 오른쪽 위로 증가한다.\n(i) 직선 $y=x+k$가 시작점 $(-2, 0)$을 지날 때: $0 = -2+k \\implies k=2$.\n(ii) 직선 $y=x+k$가 곡선 $y=\\sqrt{2x+4}$와 접할 때: $\\sqrt{2x+4}=x+k$의 양변을 제곱하면\n$x^2+2(k-1)x+k^2-4=0$\n판별식 $D/4 = (k-1)^2-(k^2-4) = -2k+5 = 0 \\implies k = \\dfrac{5}{2}$이다. 이때 접점의 $x$좌표는 $1-\\dfrac{5}{2}=-\\dfrac{3}{2} \\ge -2$이므로 실제로 접한다.\n따라서 $k$의 값에 따른 교점의 개수 $f(k)$는 다음과 같다.\n• $k < 2$일 때: $f(k) = 1$이므로 $f(1) = 1$\n• $2 \\le k < \\dfrac{5}{2}$일 때: $f(k) = 2$이므로 $f(2) = 2$\n• $k = \\dfrac{5}{2}$일 때: $f(k) = 1$이므로 $f\\left(\\dfrac{5}{2}\\right) = 1$\n그러므로 $f(1)+f(2)+f\\left(\\dfrac{5}{2}\\right) = 1+2+1 = 4$이다.",
    "questionPlan": {
      "reason": "무리함수 $y=\\sqrt{2x+4}$와 직선 $y=x+k$의 시작점 통과 및 접선 경계를 구해 교점 개수의 합을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "시작점 $(-2,0)$ 통과 $k=2$와 접점 경계 $k=\\frac{5}{2}$를 구해 $f(1), f(2), f(5/2)$를 합산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안 $x$ 계수를 $2$로 바꾸어 접선 $k=\\frac{5}{2}$를 직접 계산하게 하고, 접점 경계값 $f(\\frac{5}{2})$를 포함해 합산하도록 변형하였다.",
    "primaryMethod": "시작점 $(-2,0)$을 지나는 $k=2$와 판별식 $D=0$인 $k=\\frac{5}{2}$를 경계로 교점 개수를 나눈다.",
    "decisiveStep": "접선에서의 $x$좌표 $-\\frac{3}{2}\\ge -2$를 확인해 $f(\\frac{5}{2})=1$임을 서술하는 단계이다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_TANGENT"
    ],
    "conditionKeys": [
      "COND_START_POINT",
      "COND_TANGENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-121",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "일대일대응과 함수 추론",
    "tags": [
      "수학(하)",
      "일대일대응",
      "합성함수",
      "추론"
    ],
    "content": "<서술형 2> 집합 $X=\\{1, 2, 4, 8\\}$에 대하여 $X$에서 $X$로의 일대일대응인 세 함수 $f, g, h$가 다음 조건을 만족시킬 때, $(h\\circ f)(4)+(h\\circ g)(2)$의 값을 구하는 과정을 서술하시오. [10점]<div class=\"note-box\">(가) $g(1)-f(1)=3$<br>(나) $4f(4)=g(2)\\{h(1)+4\\}$<br>(다) $(f\\circ h)(2)+(g\\circ h)(2)=12$</div>",
    "choices": [],
    "answer": "12",
    "solution": "집합 $X=\\{1, 2, 4, 8\\}$의 두 원소의 차가 $3$이 되는 경우는 $4-1=3$뿐이므로 조건 (가)에서 $f(1)=1$, $g(1)=4$이다.\n조건 (나)에서 $f$는 일대일대응이고 $f(1)=1$이므로 $f(4)\\in\\{2, 4, 8\\}$이고, $4f(4)\\in\\{8, 16, 32\\}$는 $2$의 거듭제곱이다.\n한편 $h(1)\\in\\{1, 2, 4, 8\\}$이므로 $h(1)+4\\in\\{5, 6, 8, 12\\}$이다. 우변 $g(2)\\{h(1)+4\\}$가 $2$의 거듭제곱이 되려면 $h(1)+4=8$, 즉 $h(1)=4$이어야 한다.\n그러면 $4f(4)=8g(2) \\implies f(4)=2g(2)$이다. 여기서 $g$는 일대일대응이고 $g(1)=4$이므로 $g(2)\\in\\{1, 2, 8\\}$인데, $f(4)\\le 8$이므로 가능한 순서쌍 $(g(2), f(4))$는 $(1, 2)$ 또는 $(2, 4)$이다.\n이제 조건 (다) $f(h(2))+g(h(2))=12$를 보면 $X$의 두 원소의 합이 $12$인 경우는 $4+8=12$뿐이므로 $\\{f(h(2)), g(h(2))\\}=\\{4, 8\\}$이다.\n만약 $g(h(2))=4$이면 $g(1)=4$이므로 $h(2)=1$이 되어 $h(1)=4$와 일대일대응 조건에 모순이다. 따라서 $f(h(2))=4$, $g(h(2))=8$이어야 한다.\n이때 $(g(2), f(4))=(2, 4)$이면 $f(4)=4$에서 $h(2)=4$가 되어 역시 $h(1)=4$에 모순이다.\n따라서 $(g(2), f(4))=(1, 2)$이고, $h(2)\\ne 1, 4$이며 $g(2)=1$이므로 $h(2)\\ne 2$이다. 즉 $h(2)=8$이다.\n그러므로 $(h\\circ f)(4)+(h\\circ g)(2) = h(f(4))+h(g(2)) = h(2)+h(1) = 8+4 = 12$이다.",
    "questionPlan": {
      "reason": "등비수열 원소 집합 $X=\\{1,2,4,8\\}$ 위에서 세 일대일대응 $f,g,h$의 함숫값을 연쇄 추론하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(가)로 $f(1)=1,g(1)=4$를 확정하고 (나)의 $2$의 거듭제곱 성질로 $h(1)=4$를 구한 뒤 (다)로 $h(2)=8$을 도출한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수 집합 대신 $2$의 거듭제곱 집합 $X=\\{1,2,4,8\\}$로 재설계하여 $2$의 거듭제곱 약수 성질로 $h(1)=4$를 이끌어내고 모순 배제를 통해 $h(2)=8$을 확정하게 하였다.",
    "primaryMethod": "집합 $X$의 원소가 모두 $2$의 거듭제곱임을 이용해 $h(1)+4=8$을 확정하고 일대일대응 모순을 제거한다.",
    "decisiveStep": "$(g(2), f(4))=(2, 4)$가 $h(2)=h(1)=4$ 모순을 일으킴을 밝혀 $(1, 2)$와 $h(2)=8$을 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_BIJECTION_CHAIN"
    ],
    "conditionKeys": [
      "COND_BIJECTION",
      "COND_POW2_DIVISOR"
    ],
    "integrationPattern": "DEDUCTIVE_ELIMINATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  }
];
