window.examTitle = "24_효천고_2학기_기말_고1_유사2";
window.examDisplayTitle = "2024 효천고 2학기 기말고사 고1 수학 유사2";
window.examMeta = {
  "stem": "24_효천고_2학기_기말_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2final/24_효천고_2학기_기말_고1_수학.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    3,
    3,
    4,
    5,
    4,
    1,
    1,
    2,
    5,
    2,
    3,
    3,
    1,
    2,
    2,
    4,
    1
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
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
    "category": "유리함수의 점근선",
    "tags": [
      "수학(하)",
      "유리함수",
      "점근선"
    ],
    "content": "두 점근선이 직선 $x=3$, $y=-2$이고 그래프가 점 $(4, 1)$을 지나는 유리함수 $y=\\dfrac{k}{x-p}+q$에 대하여 상수 $k, p, q$의 합 $k+p+q$의 값은? [3점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "두 점근선이 $x=3$, $y=-2$이므로 $p=3$, $q=-2$이다.\n따라서 $y=\\dfrac{k}{x-3}-2$이고, 그래프가 점 $(4, 1)$을 지나므로\n$1 = \\dfrac{k}{4-3}-2 = k-2$\n$k=3$\n따라서 $k+p+q = 3+3+(-2) = 4$이다.",
    "questionPlan": {
      "reason": "점근선과 한 점의 좌표로부터 유리함수 식의 미정계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점근선에서 $p, q$를 결정하고 지나는 점 $(4,1)$을 대입해 $k$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 방정식에서 평행이동량 $p, q$를 역으로 찾고 지나는 점을 대입해 $k$를 구하는 기본 문항이다.",
    "primaryMethod": "점근선 $x=3, y=-2$로부터 $p=3, q=-2$를 정하고 점 $(4,1)$을 대입해 $k=3$을 구한다.",
    "decisiveStep": "수직·수평 점근선이 각각 분모를 $0$으로 만드는 $x$값과 상수항 $q$임을 바로 대응시키는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE_GIVEN"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-110",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.1,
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
    "category": "조건을 만족하는 약수의 개수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "약수의 개수"
    ],
    "content": "$360$의 양의 약수 중에서 짝수이면서 $3$의 배수인 것의 개수는? [3.1점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "$360$을 소인수분해하면 $360 = 2^3 \\times 3^2 \\times 5^1$이다.\n양의 약수 $2^a \\times 3^b \\times 5^c$가 짝수이면서 $3$의 배수이려면 소인수 $2$와 $3$을 각각 적어도 하나씩 포함해야 하므로\n$a \\in \\{1, 2, 3\\}$ ($3$가지), $b \\in \\{1, 2\\}$ ($2$가지), $c \\in \\{0, 1\\}$ ($2$가지)\n따라서 구하는 약수의 개수는 곱의 법칙에 의하여 $3 \\times 2 \\times 2 = 12$이다.",
    "questionPlan": {
      "reason": "소인수분해와 지수 조건을 이용해 6의 배수인 약수의 개수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$360=2^3\\times 3^2\\times 5$에서 $a\\ge 1, b\\ge 1$ 조건을 적용한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 약수 개수에서 짝수·$3$의 배수 조건을 추가해 $2, 3$의 지수가 $1$ 이상이어야 함을 판별하게 하였다.",
    "primaryMethod": "$360=2^3\\times 3^2\\times 5$로 소인수분해하고 $a\\ge 1$, $b\\ge 1$ 조건을 만족하는 지수 조합의 수를 곱한다.",
    "decisiveStep": "짝수이면서 $3$의 배수일 조건을 $a \\in \\{1,2,3\\}, b \\in \\{1,2\\}$로 제한하는 단계이다.",
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION_DIVISOR_COUNT"
    ],
    "conditionKeys": [
      "COND_MULTIPLE_DIVISOR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.2,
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
    "category": "양 끝 조건이 있는 순열",
    "tags": [
      "수학(하)",
      "순열",
      "카드 나열"
    ],
    "content": "숫자 $1, 1, 2, 3, 4, 5, 6$이 하나씩 적힌 $7$장의 카드를 일렬로 나열하여 일곱 자리 자연수를 만들 때, 양 끝의 두 수가 모두 짝수인 경우의 수는? (단, 같은 숫자가 적힌 카드는 서로 구별하지 않는다.) [3.2점]",
    "choices": [
      "$240$",
      "$300$",
      "$360$",
      "$420$",
      "$480$"
    ],
    "answer": "③",
    "solution": "짝수는 $2, 4, 6$의 $3$장이므로 양 끝에 올 $2$장의 짝수 카드를 정하여 배치하는 경우의 수는 ${}_3P_2 = 3 \\times 2 = 6$이다.\n양 끝을 제외한 나머지 $5$장의 카드에는 $1$이 $2$장, 나머지 서로 다른 숫자 $3$장이 포함된다.\n$5$개의 자리에 서로 다른 $3$개의 숫자를 배열하는 방법의 수는 ${}_5P_3 = 5 \\times 4 \\times 3 = 60$이고, 남은 $2$개의 자리에 $1, 1$을 넣는 방법은 $1$가지이다.\n따라서 구하는 경우의 수는 $6 \\times 60 = 360$이다.",
    "questionPlan": {
      "reason": "양 끝 짝수 배치와 중복 숫자 카드의 배열 경우의 수를 곱의 법칙으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_3P_2$로 양 끝을 채우고 나머지 $5$자리에 서로 다른 $3$개 숫자를 ${}_5P_3$으로 배열한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 고정 문자 배치 대신 3개의 짝수 중 2개를 선택·배열하는 단계를 추가해 변별력을 높였다.",
    "primaryMethod": "양 끝에 짝수 $2,4,6$ 중 $2$개를 ${}_3P_2$로 배치한 뒤 나머지 $5$자리에 서로 다른 $3$개와 $1,1$을 배열한다.",
    "decisiveStep": "양 끝 짝수 배치에 순서가 있으므로 조합이 아닌 순열 ${}_3P_2=6$을 적용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDARY_EVEN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-126",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_IDENTICAL_OBJECT_PERMUTATION"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.3,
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
    "category": "적어도 조건이 있는 조합",
    "tags": [
      "수학(하)",
      "조합",
      "여사건"
    ],
    "content": "서로 다른 수학책 $5$권과 서로 다른 과학책 $4$권 중에서 총 $4$권을 택할 때, 수학책과 과학책을 각각 적어도 $1$권씩 포함하여 택하는 경우의 수는? [3.3점]",
    "choices": [
      "$105$",
      "$110$",
      "$115$",
      "$120$",
      "$125$"
    ],
    "answer": "④",
    "solution": "전체 $9$권 중에서 $4$권을 택하는 경우의 수는 ${}_9C_4 = \\dfrac{9 \\times 8 \\times 7 \\times 6}{4 \\times 3 \\times 2 \\times 1} = 126$이다.\n모두 수학책만 택하는 경우의 수는 ${}_5C_4 = 5$이고, 모두 과학책만 택하는 경우의 수는 ${}_4C_4 = 1$이다.\n따라서 수학책과 과학책을 각각 적어도 $1$권씩 포함하여 택하는 경우의 수는\n$126 - (5 + 1) = 120$이다.",
    "questionPlan": {
      "reason": "전체 선택에서 한 종류만 선택하는 여사건을 빼는 조합 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "${}_9C_4 - ({}_5C_4 + {}_4C_4)$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 분류 조합에서 벗어나 두 종류를 각각 적어도 1권 포함하는 여사건 조합으로 발전시켰다.",
    "primaryMethod": "전체 ${}_9C_4$에서 모두 수학책(${}_5C_4$) 또는 모두 과학책(${}_4C_4$)을 택하는 경우를 뺀다.",
    "decisiveStep": "적어도 $1$권씩 조건의 여사건이 '한 종류만 $4$권 택하는 경우'임을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AT_LEAST_ONE"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.4,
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
    "category": "무리식의 실수 조건",
    "tags": [
      "수학(하)",
      "무리식",
      "실수 조건"
    ],
    "content": "$\\dfrac{\\sqrt{2x+5}}{\\sqrt{4-x}}$의 값이 실수가 되도록 하는 모든 정수 $x$의 합은? [3.4점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "분자의 근호 안은 $0$ 이상이어야 하므로 $2x+5 \\ge 0 \\implies x \\ge -\\dfrac{5}{2}$이다.\n분모의 근호 안은 $0$보다 커야 하므로 $4-x > 0 \\implies x < 4$이다.\n두 조건을 동시에 만족시키는 범위는 $-\\dfrac{5}{2} \\le x < 4$이므로 정수 $x$는 $-2, -1, 0, 1, 2, 3$이다.\n따라서 모든 정수 $x$의 합은 $(-2)+(-1)+0+1+2+3 = 3$이다.",
    "questionPlan": {
      "reason": "분수 꼴 무리식에서 분모의 $0$ 제외 조건까지 반영해 정수 $x$의 합을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$2x+5\\ge 0$과 $4-x>0$의 교집합에서 정수를 나열해 더한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모에 근호를 배치해 $4-x>0$($x\\neq 4$) 경계 함정을 추가하고 정수 해의 합을 묻도록 발전시켰다.",
    "primaryMethod": "분자 조건 $2x+5\\ge 0$과 분모 조건 $4-x>0$을 연립하여 정수 $x$를 구한 뒤 모두 더한다.",
    "decisiveStep": "분모의 $\\sqrt{4-x}$가 $0$이 될 수 없으므로 $x=4$를 제외하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DENOM_NONZERO"
    ],
    "integrationPattern": "DIRECT",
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
    "points": 3.5,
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
    "category": "이웃하지 않는 순열",
    "tags": [
      "수학(하)",
      "순열",
      "이웃하지 않음"
    ],
    "content": "남학생 $4$명과 여학생 $3$명을 일렬로 세울 때, 여학생끼리는 어느 두 명도 이웃하지 않고 양 끝에는 모두 남학생이 서는 경우의 수는? [3.5점]",
    "choices": [
      "$72$",
      "$96$",
      "$120$",
      "$144$",
      "$192$"
    ],
    "answer": "④",
    "solution": "먼저 남학생 $4$명을 일렬로 세우는 경우의 수는 $4! = 24$이다.\n양 끝에 모두 남학생이 서고 여학생끼리 이웃하지 않으려면, 남학생 $4$명 사이의 $3$개의 빈자리에 여학생 $3$명이 각각 $1$명씩 들어가야 한다.\n따라서 여학생 $3$명을 세우는 경우의 수는 $3! = 6$이다.\n그러므로 구하는 경우의 수는 $24 \\times 6 = 144$이다.",
    "questionPlan": {
      "reason": "양 끝 남학생 조건과 여학생 비인접 조건을 결합해 빈자리 삽입으로 푸는 순열 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "남학생 $4!$ 배열 후 사이 $3$자리 중 여학생 $3!$을 곱한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양 끝 남학생 조건을 추가해 여학생이 들어갈 수 있는 자리가 양 끝을 제외한 내부 3자리로 고정됨을 추론하게 하였다.",
    "primaryMethod": "남학생 $4$명을 $4!$로 먼저 세운 뒤 양 끝을 제외한 사이 $3$칸에 여학생 $3$명을 $3!$로 배치한다.",
    "decisiveStep": "양 끝이 남학생이므로 여학생이 선택 가능한 자리가 $5$칸이 아니라 내부 $3$칸뿐임을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT",
      "COND_BOUNDARY_FIXED"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.6,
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
    "category": "유리함수 그래프와 무리함수의 사분면",
    "tags": [
      "수학(하)",
      "유리함수",
      "무리함수",
      "사분면"
    ],
    "content": "유리함수 $f(x)=\\dfrac{ax+b}{x+c}$의 그래프가 다음 그림과 같을 때, 무리함수 $g(x)=\\sqrt{ax+b}+c$의 그래프가 지나는 사분면을 모두 적은 것은? [3.6점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 250\" width=\"340\" height=\"250\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"20\" y1=\"110\" x2=\"320\" y2=\"110\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"320,110 312,106 312,114\" fill=\"#222\"/><line x1=\"150\" y1=\"235\" x2=\"150\" y2=\"15\" stroke=\"#222\" stroke-width=\"1.3\"/><polygon points=\"150,15 146,23 154,23\" fill=\"#222\"/><text x=\"323\" y=\"114\" font-size=\"13\" font-style=\"italic\" fill=\"#222\">x</text><text x=\"155\" y=\"20\" font-size=\"13\" font-style=\"italic\" fill=\"#222\">y</text><text x=\"137\" y=\"124\" font-size=\"12\" fill=\"#222\">O</text><line x1=\"200\" y1=\"20\" x2=\"200\" y2=\"230\" stroke=\"#666\" stroke-width=\"1.1\" stroke-dasharray=\"4,4\"/><line x1=\"25\" y1=\"135\" x2=\"315\" y2=\"135\" stroke=\"#666\" stroke-width=\"1.1\" stroke-dasharray=\"4,4\"/><text x=\"203\" y=\"106\" font-size=\"12\" fill=\"#222\">2</text><text x=\"132\" y=\"139\" font-size=\"12\" fill=\"#222\">-1</text><text x=\"132\" y=\"164\" font-size=\"12\" fill=\"#222\">-2</text><circle cx=\"150\" cy=\"160\" r=\"3\" fill=\"#111\"/><polyline fill=\"none\" stroke=\"#111\" stroke-width=\"2\" points=\"87.5,146.1 90.0,146.4 92.5,146.6 95.0,146.9 97.5,147.2 100.0,147.5 102.5,147.8 105.0,148.2 107.5,148.5 110.0,148.9 112.5,149.3 115.0,149.7 117.5,150.2 120.0,150.6 122.5,151.1 125.0,151.7 127.5,152.2 130.0,152.9 132.5,153.5 135.0,154.2 137.5,155.0 140.0,155.8 142.5,156.7 145.0,157.7 147.5,158.8 150.0,160.0 152.5,161.3 155.0,162.8 157.5,164.4 160.0,166.2 162.5,168.3 165.0,170.7 167.5,173.5 170.0,176.7 172.5,180.5 175.0,185.0 177.5,190.6 180.0,197.5 182.5,206.4 185.0,218.3\"/><polyline fill=\"none\" stroke=\"#111\" stroke-width=\"2\" points=\"215.0,51.7 217.5,63.6 220.0,72.5 222.5,79.4 225.0,85.0 227.5,89.5 230.0,93.3 232.5,96.5 235.0,99.3 237.5,101.7 240.0,103.8 242.5,105.6 245.0,107.2 247.5,108.7 250.0,110.0 252.5,111.2 255.0,112.3 257.5,113.3 260.0,114.2 262.5,115.0 265.0,115.8 267.5,116.5 270.0,117.1 272.5,117.8 275.0,118.3 277.5,118.9 280.0,119.4 282.5,119.8 285.0,120.3 287.5,120.7 290.0,121.1 292.5,121.5 295.0,121.8 297.5,122.2 300.0,122.5 302.5,122.8 305.0,123.1 307.5,123.4 310.0,123.6 312.5,123.9\"/></svg>",
    "choices": [
      "제2, 4사분면",
      "제1, 2사분면",
      "제1, 4사분면",
      "제1, 2, 4사분면",
      "제2, 3, 4사분면"
    ],
    "answer": "①",
    "solution": "주어진 유리함수 그래프의 두 점근선이 $x=2$, $y=-1$이므로 $c=-2$, $a=-1$이다.\n또한 $y$절편이 $-2$이므로 $f(0)=\\dfrac{b}{c}=\\dfrac{b}{-2}=-2$에서 $b=4$이다.\n따라서 무리함수는 $g(x)=\\sqrt{-x+4}-2=\\sqrt{-(x-4)}-2$이다.\n시작점은 $(4, -2)$로 제4사분면에 있고, 정의역은 $x \\le 4$, 치역은 $y \\ge -2$이므로 그래프는 왼쪽 위로 뻗어 나간다.\n이때 $y$절편은 $g(0)=\\sqrt{4}-2=0$이므로 그래프는 원점 $(0, 0)$을 지난다.\n따라서 $0 < x < 4$일 때 $g(x) < 0$(제4사분면), $x < 0$일 때 $g(x) > 0$(제2사분면)이므로 그래프가 지나는 사분면은 제2, 4사분면이다.",
    "questionPlan": {
      "reason": "유리함수 그래프의 점근선과 y절편에서 계수 a, b, c를 읽어야 하므로 좌표평면·점근선·쌍곡선 SVG를 제공한다.",
      "mode": "RATIONAL_GRAPH_IN_SVG"
    },
    "solutionPlan": {
      "reason": "그래프에서 읽은 $a=-1, b=4, c=-2$로 $g(x)$의 시작점과 원점 통과 여부를 판정한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선과 $y$절편을 통해 $a,b,c$를 확정하고 $g(0)=0$ 원점 통과 경계를 판정해 제2, 4사분면만 지남을 찾게 하였다.",
    "primaryMethod": "그래프의 점근선 $x=2, y=-1$과 $y$절편 $-2$로 $a=-1, b=4, c=-2$를 구하고 $g(0)=0$을 확인한다.",
    "decisiveStep": "$y$절편 $g(0)=0$으로 원점을 지나 제1사분면과 제3사분면을 모두 거치지 않음을 판별하는 단계이다.",
    "crossConceptKeys": [
      "CC_RATIONAL_TO_IRRATIONAL_COEFF"
    ],
    "conditionKeys": [
      "COND_ORIGIN_BOUNDARY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-118",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.7,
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
    "category": "유리함수와 직선의 교점 거리",
    "tags": [
      "수학(하)",
      "유리함수",
      "직선",
      "거리"
    ],
    "content": "유리함수 $y=\\dfrac{6}{x-1}+3$의 그래프와 직선 $y=x+k$가 만나는 서로 다른 두 점을 $A, B$라 하자. $\\overline{AB}=7\\sqrt{2}$가 되도록 하는 모든 실수 $k$의 값의 곱은? [3.7점]",
    "choices": [
      "$-21$",
      "$-15$",
      "$-7$",
      "$4$",
      "$21$"
    ],
    "answer": "①",
    "solution": "유리함수 $y=\\dfrac{6}{x-1}+3$과 직선 $y=x+k$의 교점의 $x$좌표는\n$\\dfrac{6}{x-1}+3 = x+k \\implies \\dfrac{6}{x-1} = (x-1)+(k-2)$\n$t=x-1$이라 하면 $t^2+(k-2)t-6=0$이다.\n이 이차방정식의 두 실근을 $t_1, t_2$라 하면 근과 계수의 관계에 의하여 $t_1+t_2=-(k-2)$, $t_1 t_2=-6$이다.\n직선 $y=x+k$의 기울기가 $1$이므로\n$\\overline{AB} = \\sqrt{2}|x_1-x_2| = \\sqrt{2}|t_1-t_2| = \\sqrt{2\\{(t_1+t_2)^2-4t_1 t_2\\}} = \\sqrt{2\\{(k-2)^2+24\\}}$\n$\\overline{AB}=7\\sqrt{2}$이므로 $2\\{(k-2)^2+24\\}=98 \\implies (k-2)^2=25$\n따라서 $k-2=\\pm 5$에서 $k=7$ 또는 $k=-3$이므로 모든 실수 $k$의 값의 곱은 $7 \\times (-3) = -21$이다.",
    "questionPlan": {
      "reason": "평행이동된 유리함수와 직선의 두 교점 사이 거리가 주어졌을 때 직선의 $y$절편 곱을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$t=x-1$ 치환 후 근과 계수의 관계로 $(k-2)^2=25$를 풀어 $k$의 곱을 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값 구하기에서 역방향으로 거리 $7\\sqrt{2}$를 주고 $k$의 곱을 구하게 하여 평행이동 치환과 근과 계수의 관계를 결합하였다.",
    "primaryMethod": "$t=x-1$로 치환해 $t^2+(k-2)t-6=0$을 얻고 $\\overline{AB}=\\sqrt{2}|t_1-t_2|$에 대입해 $k$를 구한다.",
    "decisiveStep": "기울기가 $1$이므로 $\\overline{AB}=\\sqrt{2}|t_1-t_2|$임을 이용해 $(k-2)^2=25$를 세우는 단계이다.",
    "crossConceptKeys": [
      "CC_VIETA_DISTANCE"
    ],
    "conditionKeys": [
      "COND_CHORD_LENGTH"
    ],
    "integrationPattern": "INTERDEPENDENT",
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
    "points": 3.8,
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
    "category": "구간별 함수의 합성과 역함수",
    "tags": [
      "수학(하)",
      "합성함수",
      "역함수",
      "구간별 함수"
    ],
    "content": "실수 전체의 집합에서 정의된 두 함수<br>$$f(x)=\\begin{cases} 2x-1 & (x \\ge 1) \\\\ -x^2+2x & (x < 1) \\end{cases}, \\quad g(x)=2x-9$$<br>에 대하여 $(f^{-1} \\circ g \\circ f)(k) = -1$을 만족시키는 실수 $k$의 값은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$(f^{-1} \\circ g \\circ f)(k) = -1$의 양변에 $f$를 합성하면\n$(g \\circ f)(k) = f(-1)$이다.\n$-1 < 1$이므로 $f(-1) = -(-1)^2 + 2(-1) = -3$이다.\n따라서 $g(f(k)) = 2f(k) - 9 = -3 \\implies 2f(k) = 6 \\implies f(k) = 3$이다.\n한편 $x < 1$일 때 $f(x) = -(x-1)^2+1 < 1$이므로 $f(k)=3$이 되려면 $k \\ge 1$이어야 한다.\n따라서 $2k-1 = 3$에서 $k=2$이다.",
    "questionPlan": {
      "reason": "합성·역함수 방정식에서 미지수 $k$를 역추적하고 치역을 비교해 구간을 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$g(f(k))=f(-1)=-3$에서 $f(k)=3$을 얻고 구간별 치역으로 $k\\ge 1$을 확정한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 함숫값 계산에서 $(f^{-1}\\circ g\\circ f)(k)=-1$의 미지수 $k$를 역추적하고 치역 비교로 구간을 결정하게 하였다.",
    "primaryMethod": "$f^{-1}(g(f(k)))=-1$을 $g(f(k))=f(-1)$로 전환해 $f(k)=3$을 얻고 $k\\ge 1$ 구간에서 $k$를 구한다.",
    "decisiveStep": "$x<1$일 때 $f(x)<1$임을 확인하여 $f(k)=3$인 $k$가 $k\\ge 1$에만 존재함을 판별하는 단계이다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_RANGE_CHECK"
    ],
    "conditionKeys": [
      "COND_BIJECTIVE_PIECEWISE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "H15-SB-08-COMBINATION_BASIC",
    "category": "조합의 성질 증명",
    "tags": [
      "수학(하)",
      "조합",
      "파스칼의 항등식"
    ],
    "content": "$1 \\le r \\le n-1$일 때, 등식 ${}_n\\mathrm{C}_r = {}_{n-1}\\mathrm{C}_{r-1} + {}_{n-1}\\mathrm{C}_r$이 성립함을 두 가지 풀이로 확인한 것이다. 아래의 과정에서 (가), (나), (다)에 알맞은 것은? [3.9점]<br><br>[풀이 1]<br>${}_{n-1}\\mathrm{C}_{r-1} + {}_{n-1}\\mathrm{C}_r = \\dfrac{(n-1)!}{(r-1)!(n-r)!} + \\dfrac{(n-1)!}{r!(n-r-1)!} = \\dfrac{(n-1)!\\{r + \\boxed{\\text{ (가) }}\\}}{r!(n-r)!} = \\dfrac{n!}{r!(n-r)!} = {}_n\\mathrm{C}_r$<br><br>[풀이 2]<br>서로 다른 $n$명 중에서 $r$명을 뽑는 경우의 수는 ${}_n\\mathrm{C}_r$이다. 이때 특정한 $1$명 $\\mathrm{A}$를 기준으로 경우를 나누면 다음과 같다.<br>(i) $\\mathrm{A}$를 포함하는 경우: 나머지 $(n-1)$명 중에서 $\\boxed{\\text{ (나) }}$명을 뽑으면 되므로 경우의 수는 ${}_{n-1}\\mathrm{C}_{r-1}$이다.<br>(ii) $\\mathrm{A}$를 포함하지 않는 경우: 나머지 $(n-1)$명 중에서 $r$명을 뽑으면 되므로 경우의 수는 $\\boxed{\\text{ (다) }}$이다.<br>따라서 합의 법칙에 의하여 ${}_n\\mathrm{C}_r = {}_{n-1}\\mathrm{C}_{r-1} + {}_{n-1}\\mathrm{C}_r$이다.",
    "choices": [
      "(가): $n-r+1$, (나): $r-1$, (다): ${}_{n-1}\\mathrm{C}_r$",
      "(가): $n-r$, (나): $r$, (다): ${}_{n-1}\\mathrm{C}_{r-1}$",
      "(가): $n-r-1$, (나): $r-1$, (다): ${}_{n-1}\\mathrm{C}_r$",
      "(가): $n-r$, (나): $r$, (다): ${}_{n-1}\\mathrm{C}_r$",
      "(가): $n-r$, (나): $r-1$, (다): ${}_{n-1}\\mathrm{C}_r$"
    ],
    "answer": "⑤",
    "solution": "[풀이 1]에서 두 분수의 분모를 $r!(n-r)!$으로 통분하면\n$\\dfrac{(n-1)!}{(r-1)!(n-r)!} = \\dfrac{r(n-1)!}{r!(n-r)!}$, $\\dfrac{(n-1)!}{r!(n-r-1)!} = \\dfrac{(n-r)(n-1)!}{r!(n-r)!}$\n이므로 (가)에 알맞은 식은 $n-r$이다.\n[풀이 2]에서 $\\mathrm{A}$를 이미 포함했으므로 나머지 $(n-1)$명 중에서는 $r-1$명만 더 뽑아야 하므로 (나)는 $r-1$이고, $\\mathrm{A}$를 포함하지 않을 때는 나머지 $(n-1)$명 중에서 $r$명을 뽑으므로 (다)는 ${}_{n-1}\\mathrm{C}_r$이다.",
    "questionPlan": {
      "reason": "파스칼의 항등식을 대수적 통분과 조합론적 케이스 분할 두 가지 방식으로 빈칸 추론하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "통분 시 분자에 곱해지는 인수 $n-r$과 포함/미포함 경우의 수식을 대조한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선행 차수의 임원·회장 항등식 대신 파스칼의 항등식의 대수적 통분과 특정 원소 포함·미포함 분할 증명을 묻도록 전환하였다.",
    "primaryMethod": "분모 $r!(n-r)!$ 통분으로 (가)를 $n-r$로 결정하고 특정 1명 포함/미포함 분할로 (나), (다)를 채운다.",
    "decisiveStep": "$(n-r-1)!$에 $(n-r)$을 곱해야 $(n-r)!$이 됨을 정확히 통분하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INCLUSION_EXCLUSION_ELEM"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-128",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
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
    "category": "무리함수와 역함수의 접점",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수",
      "접선"
    ],
    "content": "함수 $y=4\\sqrt{x}$의 그래프를 $x$축의 방향으로 $k$만큼 평행이동한 함수를 $y=f(x)$라 하자. $y=f(x)$와 그 역함수 $y=f^{-1}(x)$의 그래프가 서로 접할 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$1$",
      "$4$",
      "$8$",
      "$12$",
      "$16$"
    ],
    "answer": "②",
    "solution": "함수 $y=f(x)=4\\sqrt{x-k}$는 증가함수이므로 그 역함수 $y=f^{-1}(x)$와 직선 $y=x$ 위에서 접한다.\n$4\\sqrt{x-k} = x$의 양변을 제곱하면\n$16(x-k) = x^2 \\implies x^2 - 16x + 16k = 0$\n서로 접하므로 판별식 $D/4 = 64 - 16k = 0$에서 $k=4$이다.\n(이때 접점의 $x$좌표는 $8 \\ge 4$이므로 정의역 조건을 만족한다.)",
    "questionPlan": {
      "reason": "$x$축 평행이동된 무리함수와 그 역함수가 직선 $y=x$에서 접할 조건을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$4\\sqrt{x-k}=x$를 제곱한 이차방정식의 판별식 $D/4=0$으로 $k$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선행 차수의 $y$축 평행이동 대신 $x$축 평행이동으로 전환하여 제곱 후 접점 정의역 확인까지 요구하였다.",
    "primaryMethod": "증가함수 $4\\sqrt{x-k}$와 역함수가 $y=x$에서 접하므로 $x^2-16x+16k=0$의 판별식 $D/4=0$을 푼다.",
    "decisiveStep": "무리함수가 증가함수일 때 역함수와의 교점이 $y=x$ 위에 있음을 이용해 $4\\sqrt{x-k}=x$를 세우는 단계이다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT_TANGENT"
    ],
    "conditionKeys": [
      "COND_INCREASING_INV_LINE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-120",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "category": "조 나누기와 분배",
    "tags": [
      "수학(하)",
      "조합",
      "분할과 분배"
    ],
    "content": "$\\mathrm{A}$와 $\\mathrm{B}$를 포함한 $9$명의 학생을 $3$명씩 $3$개의 조로 나누어 서로 다른 $3$개의 봉사 구역에 배정할 때, $\\mathrm{A}$와 $\\mathrm{B}$가 서로 다른 조에 속하도록 나누어 배정하는 경우의 수는? [4.2점]",
    "choices": [
      "$840$",
      "$1050$",
      "$1260$",
      "$1440$",
      "$1680$"
    ],
    "answer": "③",
    "solution": "$\\mathrm{A}$와 $\\mathrm{B}$가 배정될 서로 다른 $2$개의 봉사 구역을 고르는 경우의 수는 ${}_3P_2 = 6$이다.\n이제 $\\mathrm{A}$가 배정된 구역에 나머지 $7$명 중 $2$명을 추가로 배정하는 경우의 수는 ${}_7C_2 = 21$이고,\n$\\mathrm{B}$가 배정된 구역에 남은 $5$명 중 $2$명을 배정하는 경우의 수는 ${}_5C_2 = 10$이며,\n나머지 $3$명은 남은 $1$개의 구역에 배정하면 되므로 ${}_3C_3 = 1$이다.\n따라서 구하는 경우의 수는 $6 \\times 21 \\times 10 \\times 1 = 1260$이다.",
    "questionPlan": {
      "reason": "특정 두 명이 서로 다른 조에 속하도록 분할·배정하는 경우의 수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$\\mathrm{A}, \\mathrm{B}$의 구역 선택 ${}_3P_2$에 나머지 조원 배치 ${}_7C_2 \\times {}_5C_2$를 곱한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 분할에서 서로 다른 3개 구역 분배와 A, B가 서로 다른 조에 속할 조건을 결합해 설계하였다.",
    "primaryMethod": "$\\mathrm{A},\\mathrm{B}$의 구역을 ${}_3P_2$로 정한 뒤 각 구역의 나머지 인원을 ${}_7C_2 \\times {}_5C_2$로 배정한다.",
    "decisiveStep": "구역이 서로 구별되므로 $\\mathrm{A},\\mathrm{B}$의 구역을 먼저 순열로 정하면 중복 나눗셈 없이 바로 계산됨을 활용하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SEPARATE_GROUPS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-132",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.3,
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
    "category": "역함수가 존재하는 함수의 대응 결정",
    "tags": [
      "수학(하)",
      "일대일대응",
      "역함수",
      "합성함수"
    ],
    "content": "집합 $X = \\{-2, -1, 0, 1, 2\\}$에 대하여 함수 $f : X \\to X$의 역함수가 존재하고 다음 조건을 만족시킨다. 이때 $2f(-1) + f(0) + 3f(2)$의 값은? [4.3점]<br><br>〈조건〉<br>(가) $(f \\circ f)(1) + f^{-1}(0) = -4$<br>(나) $k = -1, 0$일 때, $f(k) \\times f(k+2) < 0$이다.",
    "choices": [
      "$-11$",
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$"
    ],
    "answer": "③",
    "solution": "집합 $X$의 원소 중 최솟값이 $-2$이므로 조건 (가)의 $(f \\circ f)(1) + f^{-1}(0) = -4$가 성립하려면\n$f(f(1)) = -2$이고 $f^{-1}(0) = -2$이어야 한다.\n따라서 $f(-2) = 0$이다.\n$f$는 일대일대응이고 $f(-2)=0$이므로 $f(1)$이 될 수 있는 값은 $-1, 1, 2$ 중 하나이다.\n만약 $f(1) = -1$이면 $f(-1) = f(f(1)) = -2$가 되어 조건 (나)의 $k=-1$일 때 $f(-1)f(1) = (-2)(-1) = 2 > 0$이므로 모순이다.\n만약 $f(1) = 1$이면 $f(f(1)) = f(1) = 1 \\neq -2$이므로 모순이다.\n따라서 $f(1) = 2$이고 $f(2) = -2$이다.\n이제 조건 (나)에서 $k=-1$일 때 $f(-1)f(1) = 2f(-1) < 0$이고, 남은 치역의 원소는 $-1, 1$이므로 $f(-1) = -1$, $f(0) = 1$이다.\n($k=0$일 때 $f(0)f(2) = 1 \\times (-2) = -2 < 0$도 만족한다.)\n따라서 $2f(-1) + f(0) + 3f(2) = 2(-1) + 1 + 3(-2) = -7$이다.",
    "questionPlan": {
      "reason": "유한집합 일대일대응에서 최솟값 합 조건과 부호 조건으로 함수의 대응을 유일하게 결정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합 $-4$에서 $f(-2)=0, f(f(1))=-2$를 확정하고 경우 분해로 $f(1)=2$를 도출한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값 4 대신 최솟값 -4 극단 조건과 음수 곱 조건을 결합해 가능한 대응을 논리적으로 소거하게 하였다.",
    "primaryMethod": "최솟값의 합 $-4$로부터 $f(-2)=0, f(f(1))=-2$를 얻은 뒤 $f(1)$의 가능한 값을 경우 분해하여 소거한다.",
    "decisiveStep": "$f(1)=-1$과 $f(1)=1$이 각각 조건 (나)와 $f(f(1))=-2$에 위배됨을 밝혀 $f(1)=2$를 확정하는 단계이다.",
    "crossConceptKeys": [
      "CC_EXTREME_VALUE_FORCING"
    ],
    "conditionKeys": [
      "COND_BIJECTION",
      "COND_SIGN_PRODUCT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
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
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "H15-SB-04-RATIONAL_APPLICATION",
    "category": "절댓값 유리함수 그래프와 교점",
    "tags": [
      "수학(하)",
      "유리함수",
      "절댓값",
      "교점의 개수"
    ],
    "content": "정의역이 $\\{x \\mid x \\neq 1\\text{인 실수}\\}$인 함수 $f(x)=\\left|\\dfrac{4}{x-1}-2\\right|$에 대한 〈보기〉의 설명 중 옳은 것만을 있는 대로 고른 것은? [4.4점]<br><br>〈보기〉<br>ㄱ. 함수 $y=f(x)$의 그래프와 직선 $y=t$의 교점이 $1$개인 실수 $t$는 $2$개 존재한다.<br>ㄴ. 함수 $y=f(x)$의 그래프와 직선 $y=t$의 교점이 $2$개인 실수 $t$의 값의 범위는 $t > 0$이다.<br>ㄷ. 함수 $y=f(x)$의 그래프와 직선 $y=a(x-1)+2$의 서로 다른 교점이 $3$개가 되도록 하는 실수 $a$의 값의 범위는 $-1 < a < 0$이다.<br>ㄹ. 함수 $y=f(x)$의 그래프와 직선 $y=1$의 두 교점의 $x$좌표의 합은 $\\dfrac{22}{3}$이다.",
    "choices": [
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "$y=\\dfrac{4}{x-1}-2$는 $x=3$에서 함숫값이 $0$이고 점근선이 $x=1, y=-2$이므로, 절댓값을 씌운 $y=f(x)$는 $x<1$에서 $y>2$로 증가, $1<x\\le 3$에서 $y\\ge 0$으로 감소, $x>3$에서 $0<y<2$로 증가하며 점근선 $y=2$에 가까워진다.\nㄱ. 직선 $y=t$와의 교점은 $t=0$일 때 $(3, 0)$ $1$개, $t=2$일 때 $(2, 2)$ $1$개이므로 총 $2$개 존재한다. (참)\nㄴ. $t=2$일 때 교점이 $1$개이므로 교점이 $2$개인 $t$의 범위는 $0 < t < 2$ 또는 $t > 2$이다. (거짓)\nㄷ. $u=x-1$($u\\neq 0$)이라 하면 직선 $y=au+2$와 만나는 방정식은 $u<0$에서 $au^2=-4$($a<0$이면 $1$개), $0<u\\le 2$에서 $au^2+4u-4=0$, $u>2$에서 $au^2=-4$이다. $a<0$일 때 $u>2$에서 교점 $u=\\sqrt{-4/a} > 2$가 존재하려면 $-1 < a < 0$이어야 하며, 이때 $0<u\\le 2$에서도 $g(u)=au^2+4u-4$가 $g(0)=-4<0$, $g(2)=4a+4>0$이므로 정확히 $1$개의 실근을 가진다. 따라서 교점이 $3$개인 범위는 $-1 < a < 0$이다. (참)\nㄹ. $f(x)=1$에서 $\\dfrac{4}{x-1}-2=1 \\implies x=\\dfrac{7}{3}$, $\\dfrac{4}{x-1}-2=-1 \\implies x=5$이므로 두 교점의 $x$좌표의 합은 $\\dfrac{7}{3}+5=\\dfrac{22}{3}$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "reason": "절댓값 유리함수와 수평선·회전 직선의 교점 개수를 합답형 보기로 판별하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "점근선 $y=2$와 $x$절편 $3$을 기준으로 구간별 방정식의 실근 개수를 판별한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점 $(1,2)$를 지나는 회전 직선의 교점이 $3$개가 되는 기울기 범위 $-1<a<0$을 대수·기하로 정확히 판별하게 하였다.",
    "primaryMethod": "$u=x-1$로 평행이동하여 절댓값 유리함수와 직선 $y=au+2$의 교점을 구간 $u<0$, $0<u\\le 2$, $u>2$로 나누어 판별한다.",
    "decisiveStep": "점근선 $y=2$와 직선 $y=a(x-1)+2$가 점 $(1,2)$에서 만나므로 $u>2$ 구간 교점 조건이 $\\sqrt{-4/a}>2$($-1<a<0$)임을 구하는 단계이다.",
    "crossConceptKeys": [
      "CC_ABS_GRAPH_FOLDING",
      "CC_QUADRATIC_ROOT_LOCATION"
    ],
    "conditionKeys": [
      "COND_ROTATING_LINE_ASYMPTOTE"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-114",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.5,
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
    "category": "자연수 분할과 조합",
    "tags": [
      "수학(하)",
      "조합",
      "계단 설계"
    ],
    "content": "어느 건축 설계사가 전체 높이가 $2.4\\,\\mathrm{m}$이고 전체 수평 길이가 $4.8\\,\\mathrm{m}$인 계단을 설계하려고 한다. 두 조건 (가), (나)를 모두 만족시키도록 계단을 설계하는 모든 방법의 수는? [4.5점]<br><br>〈조건〉<br>(가) 한 단의 높이는 $30\\,\\mathrm{cm}$로 동일하고, 각 단의 폭은 $40\\,\\mathrm{cm}$의 배수이다.<br>(나) 가장 아래 첫 단의 폭은 $80\\,\\mathrm{cm}$ 이상이고, 각 단의 폭은 동일하지 않아도 된다.",
    "choices": [
      "$84$",
      "$120$",
      "$165$",
      "$210$",
      "$252$"
    ],
    "answer": "②",
    "solution": "전체 높이가 $240\\,\\mathrm{cm}$이고 한 단의 높이가 $30\\,\\mathrm{cm}$이므로 계단은 총 $\\dfrac{240}{30}=8$단이다.\n전체 수평 길이는 $480\\,\\mathrm{cm}$이고 각 단의 폭이 $40\\,\\mathrm{cm}$의 배수이므로, $k$번째 단의 폭을 $40x_k\\,\\mathrm{cm}$($k=1, 2, \\dots, 8$)라 하면\n$x_1 + x_2 + \\dots + x_8 = \\dfrac{480}{40} = 12$\n가장 아래 첫 단의 폭이 $80\\,\\mathrm{cm}$ 이상이므로 $x_1 \\ge 2$이고, 나머지 $x_2, \\dots, x_8$은 모두 $1$ 이상의 자연수이다.\n$y_1 = x_1 - 1$이라 두면 $y_1 \\ge 1$이므로 $y_1 + x_2 + \\dots + x_8 = 11$을 만족시키는 자연수 순서쌍의 개수를 구하면 된다.\n이는 일렬로 놓인 $11$개의 구슬 사이의 $10$개 간격 중 $7$개의 칸막이를 넣는 경우의 수와 같으므로\n${}_{10}C_7 = {}_{10}C_3 = \\dfrac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120$이다.",
    "questionPlan": {
      "reason": "첫 단 최소 폭 조건이 추가된 계단 폭 배분 경우의 수를 조합으로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$x_1\\ge 2$를 $y_1=x_1-1\\ge 1$로 치환하여 ${}_{10}C_7=120$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 단 폭 $80\\,\\mathrm{cm}$ 이상 조건을 추가해 $y_1=x_1-1$ 치환 후 칸막이 조합을 적용하게 하였다.",
    "primaryMethod": "단 수 $8$과 총 단위폭 $12$를 구한 뒤 $x_1\\ge 2$를 $y_1=x_1-1\\ge 1$로 치환해 ${}_{10}C_7$을 계산한다.",
    "decisiveStep": "$x_1\\ge 2$ 조건을 반영해 합을 $12$에서 $11$로 줄인 뒤 ${}_{10}C_7$을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LOWER_BOUND_SHIFT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-133",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "category": "포함·배제의 원리와 자리 배정",
    "tags": [
      "수학(하)",
      "순열",
      "포함배제의원리"
    ],
    "content": "$6$인승 자동차에 운전자 $\\mathrm{A}$를 포함하여 $\\mathrm{A, B, C, D}$ $4$명이 타고 있었다. 새로운 사람 $\\mathrm{E, F}$ $2$명이 추가로 탑승할 때, 운전자 $\\mathrm{A}$는 자리를 바꾸지 않고 나머지 $5$명은 임의로 앉는다. 이때, 처음부터 자동차에 타고 있던 $\\mathrm{B, C, D}$ 세 명이 모두 처음 좌석이 아닌 다른 좌석에 앉게 되는 경우의 수는? [4.6점]",
    "choices": [
      "$56$",
      "$64$",
      "$72$",
      "$80$",
      "$88$"
    ],
    "answer": "②",
    "solution": "운전자 $\\mathrm{A}$를 제외한 $5$개의 좌석에 $5$명이 앉는 전체 경우의 수는 $5! = 120$이다.\n$\\mathrm{B, C, D}$가 각각 자신의 처음 좌석에 앉는 사건을 $E_B, E_C, E_D$라 하면 구하는 경우의 수는\n$n(E_B^c \\cap E_C^c \\cap E_D^c) = 5! - \\{n(E_B)+n(E_C)+n(E_D)\\} + \\{n(E_B\\cap E_C)+n(E_C\\cap E_D)+n(E_D\\cap E_B)\\} - n(E_B\\cap E_C\\cap E_D)$\n각 항을 계산하면\n$n(E_B) = n(E_C) = n(E_D) = 4! = 24$\n$n(E_B\\cap E_C) = n(E_C\\cap E_D) = n(E_D\\cap E_B) = 3! = 6$\n$n(E_B\\cap E_C\\cap E_D) = 2! = 2$\n따라서 구하는 경우의 수는 $120 - 3\\times 24 + 3\\times 6 - 2 = 120 - 72 + 18 - 2 = 64$이다.",
    "questionPlan": {
      "reason": "기존 탑승자 3명이 모두 제자리에 앉지 않을 경우의 수를 포함·배제의 원리로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$5! - {}_3C_1 4! + {}_3C_2 3! - {}_3C_3 2! = 64$를 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제자리 금지 대상을 2명에서 3명으로 확장해 3집합 포함·배제의 원리를 정확히 적용하게 하였다.",
    "primaryMethod": "전체 $5!$에서 $1$명, $2$명, $3$명이 자기 자리에 앉는 경우를 포함·배제의 원리로 교대 가감한다.",
    "decisiveStep": "세 집합의 합집합 공식에서 교집합 항을 더하고 세 집합 교집합 $2!$를 다시 빼는 부호 처리를 정확히 하는 단계이다.",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION_COUNT"
    ],
    "conditionKeys": [
      "COND_NO_FIXED_POINT_SUBSET"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-125",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.7,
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
    "category": "합성함수 방정식",
    "tags": [
      "수학(하)",
      "합성함수",
      "이차함수",
      "절댓값"
    ],
    "content": "함수 $f(x)=\\dfrac{1}{2}|x^2-4x|$에 대하여 방정식 $(f \\circ f)(a) = f(a)$를 만족시키는 서로 다른 실수 $a$의 개수는? [4.7점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$t = f(a)$라 놓으면 $t \\ge 0$이고 주어진 방정식은 $f(t) = t$이다.\n(i) $0 \\le t \\le 4$일 때: $\\dfrac{1}{2}(4t-t^2)=t \\implies t^2-2t=0 \\implies t=0$ 또는 $t=2$\n(ii) $t > 4$일 때: $\\dfrac{1}{2}(t^2-4t)=t \\implies t^2-6t=0 \\implies t=6$\n따라서 $f(a)=0$, $f(a)=2$, $f(a)=6$을 만족시키는 실수 $a$의 개수를 각각 구하면 된다.\n$y=f(x)$는 $x=0, 4$에서 $0$이고 $0\\le x\\le 4$에서 최댓값 $f(2)=2$를 갖는다.\n- $f(a)=0$: $a=0, 4$로 $2$개\n- $f(a)=2$: 꼭짓점 $a=2$($1$개)와 $x<0, x>4$에서 각각 $1$개씩($a=2\\pm 2\\sqrt{2}$) 총 $3$개\n- $f(a)=6$: $a^2-4a=12$에서 $a=-2, 6$으로 $2$개\n따라서 구하는 서로 다른 실수 $a$의 개수는 $2+3+2=7$이다.",
    "questionPlan": {
      "reason": "합성함수 방정식 $f(f(a))=f(a)$에서 $t=f(a)$ 치환 후 고정점 $f(t)=t$와 각 수준별 실근 개수를 세는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(t)=t$의 해 $t=0,2,6$을 구하고 $f(a)=2$가 꼭짓점 접선으로 3실근을 가짐을 확인한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수 우변 대신 $(f\\circ f)(a)=f(a)$ 방정식으로 전환하여 고정점 $t=0,2,6$과 접선 $f(a)=2$의 $3$실근을 찾게 하였다.",
    "primaryMethod": "$t=f(a)\\ge 0$으로 치환해 $f(t)=t$의 근 $0, 2, 6$을 구한 뒤 각 $f(a)=t$의 실근 개수를 합산한다.",
    "decisiveStep": "$f(a)=2$가 $y=f(x)$의 극대 꼭짓점 $(2,2)$에 접하므로 실근이 $4$개나 $2$개가 아니라 $3$개임을 정확히 세는 단계이다.",
    "crossConceptKeys": [
      "CC_ABS_QUADRATIC_W_GRAPH"
    ],
    "conditionKeys": [
      "COND_VERTEX_TANGENCY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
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
    "category": "집합 포함 관계와 합성함수",
    "tags": [
      "수학(하)",
      "합성함수",
      "집합",
      "무리수 상등"
    ],
    "content": "두 함수 $f(x)=x^3+3x^2+px+q-4$, $g(x)=x^2-2x-2$에 대하여 두 집합 $A=\\{x \\mid (g \\circ f)(x) = 0\\}$, $B=\\{x \\mid g(x) = 0\\}$이 있다. $B \\subset A$일 때, 정수 $p, q$에 대하여 $pq$의 최댓값은? [4.8점]",
    "choices": [
      "$66$",
      "$52$",
      "$48$",
      "$42$",
      "$36$"
    ],
    "answer": "①",
    "solution": "$g(x)=x^2-2x-2=0$의 두 근을 $\\alpha, \\beta$라 하면 $\\alpha, \\beta = 1 \\pm \\sqrt{3}$(무리수)이고 $\\alpha + \\beta = 2$이다.\n$B \\subset A$이므로 $f(\\alpha), f(\\beta) \\in \\{\\alpha, \\beta\\}$이어야 한다.\n$f(x)$를 $g(x)=x^2-2x-2$로 나눈 몫은 $x+5$, 나머지는 $(p+12)x+(q+6)$이므로\n$f(x) = (x^2-2x-2)(x+5) + (p+12)x + (q+6)$\n$g(\\alpha)=g(\\beta)=0$이므로 $f(\\alpha)=u\\alpha+v$, $f(\\beta)=u\\beta+v$ (단, $u=p+12, v=q+6$은 정수)이다.\n(i) $f(\\alpha)=\\alpha, f(\\beta)=\\beta$인 경우: $u\\alpha+v=\\alpha$에서 무리수 상등에 의해 $u=1, v=0$이므로 $p=-11, q=-6$, 따라서 $pq=66$이다.\n(ii) $f(\\alpha)=\\beta, f(\\beta)=\\alpha$인 경우: $\\beta=2-\\alpha$이므로 $u\\alpha+v=-\\alpha+2$에서 $u=-1, v=2$이므로 $p=-13, q=-4$, 따라서 $pq=52$이다.\n(iii) $f(\\alpha)=f(\\beta)=\\alpha$ (또는 $\\beta$)인 경우: $u\\alpha+v=\\alpha$이면 $u=1, v=0$이 되어 $f(\\beta)=\\beta\\neq\\alpha$이므로 성립하지 않는다.\n따라서 $pq$의 최댓값은 $66$이다.",
    "questionPlan": {
      "reason": "합성함수 방정식 해집합의 포함 관계 $B\\subset A$를 다항식 나눗셈과 무리수 상등으로 해석하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(x)$를 $g(x)$로 나눈 나머지 일차식에 $\\alpha,\\beta$를 대입해 $(u,v)$를 결정한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈으로 $f(\\alpha)$의 차수를 일차로 낮춘 뒤 무리근의 상등으로 상수함수가 불가능함을 논증해 최댓값을 찾게 하였다.",
    "primaryMethod": "$f(x)$를 $g(x)$로 나눈 나머지 $ux+v$를 구하고 $f(\\alpha), f(\\beta)\\in\\{\\alpha,\\beta\\}$에 무리수 상등을 적용한다.",
    "decisiveStep": "$f(\\alpha)=f(\\beta)$인 경우가 무리수 상등에 의해 모순임을 밝혀 두 가지 항등·교환 대응만 남기는 단계이다.",
    "crossConceptKeys": [
      "CC_POLY_DIVISION_REMAINDER",
      "CC_IRRATIONAL_EQUALITY"
    ],
    "conditionKeys": [
      "COND_SET_SUBSET",
      "COND_INTEGER_COEFF"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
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
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "무리함수와 역함수의 조건",
    "tags": [
      "수학(하)",
      "무리함수",
      "역함수"
    ],
    "content": "[서술형 1]<br>함수 $f(x)=\\sqrt{ax+b}+1$ ($a>0$)의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 점 $(6, 6)$에서 만나고, $y=f^{-1}(x)$의 그래프가 점 $(4, -2)$를 지날 때, 상수 $a, b$에 대하여 $a+b$의 값을 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "15",
    "solution": "함수 $y=f(x)$의 그래프가 점 $(6, 6)$을 지나므로\n$f(6) = \\sqrt{6a+b}+1 = 6 \\implies \\sqrt{6a+b} = 5 \\implies 6a+b = 25$\n또한 역함수 $y=f^{-1}(x)$의 그래프가 점 $(4, -2)$를 지나므로 $f(-2)=4$이다.\n$\\sqrt{-2a+b}+1 = 4 \\implies \\sqrt{-2a+b} = 3 \\implies -2a+b = 9$\n두 식을 연립하여 빼면 $8a = 16$이므로 $a=2$이고, $b = 25 - 12 = 13$이다.\n따라서 $a+b = 2+13 = 15$이다.",
    "questionPlan": {
      "reason": "무리함수와 역함수의 교점 및 역함수가 지나는 점으로부터 $a, b$를 연립해 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$f(6)=6$과 $f(-2)=4$로 연립일차방정식을 세워 $a, b$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 두 점 대입에서 역함수와의 교점 $(6,6)$ 표현으로 조건을 바꾸어 역함수의 대칭 성질을 적용하게 하였다.",
    "primaryMethod": "교점 $(6,6)$에서 $f(6)=6$, 역함수 위의 점 $(4,-2)$에서 $f(-2)=4$를 세워 $a,b$를 연립한다.",
    "decisiveStep": "$f^{-1}(4)=-2$를 $f(-2)=4$로 전환해 근호 안 식에 관한 연립방정식을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_POINT_SWAP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "합성함수와 역함수 계산",
    "tags": [
      "수학(하)",
      "합성함수",
      "역함수",
      "유리함수",
      "무리함수"
    ],
    "content": "[서술형 2]<br>두 함수 $f(x)=\\dfrac{4x-1}{x-2}$, $g(x)=\\sqrt{3x+7}$에 대하여 $(g \\circ f^{-1})(k) = 4$를 만족시키는 상수 $k$의 값을 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "11",
    "solution": "$t = f^{-1}(k)$라 하면 $g(t) = 4$이므로\n$\\sqrt{3t+7} = 4 \\implies 3t+7 = 16 \\implies t = 3$\n즉 $f^{-1}(k) = 3$이므로 역함수의 정의에 의하여 $k = f(3)$이다.\n따라서 $k = \\dfrac{4 \\times 3 - 1}{3 - 2} = \\dfrac{11}{1} = 11$이다.",
    "questionPlan": {
      "reason": "유리함수 역함수와 무리함수의 합성 방정식에서 역함수를 직접 구하지 않고 값을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$g(f^{-1}(k))=4$에서 $f^{-1}(k)=3$을 얻고 $k=f(3)$을 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 합성의 함숫값 계산에서 역방향으로 결과 $4$를 주고 $k=f(3)$을 구하도록 미지수 위치를 전환하였다.",
    "primaryMethod": "$g(f^{-1}(k))=4$로부터 $f^{-1}(k)=3$을 먼저 구한 뒤 역함수 정의 $k=f(3)$을 바로 계산한다.",
    "decisiveStep": "$f^{-1}(x)$의 식을 직접 구하지 않고 $f^{-1}(k)=3 \\iff k=f(3)$으로 전환하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INV_DEFINITION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": "H15-SB-08-COMBINATION_APPLICATION",
    "category": "홀짝 조건과 크기 순서 조합",
    "tags": [
      "수학(하)",
      "조합",
      "순서쌍",
      "홀짝성"
    ],
    "content": "[서술형 3]<br>다음 조건을 만족시키는 자연수 $a, b, c$의 모든 순서쌍 $(a, b, c)$의 개수를 구하고 그 과정을 서술하시오. [6점]<br><br>〈조건〉<br>(가) $a+b+c$는 짝수이다.<br>(나) $1 \\le a \\le b < c \\le 12$",
    "choices": [],
    "answer": "146",
    "solution": "조건 (나)를 $a = b < c \\le 12$인 경우와 $a < b < c \\le 12$인 경우로 나눈다.\n(i) $a = b < c \\le 12$인 경우: $a+b+c = 2a+c$가 짝수이려면 $c$가 짝수여야 한다.\n$c \\in \\{2, 4, 6, 8, 10, 12\\}$일 때 $1 \\le a \\le c-1$이므로 각 경우 $(c-1)$개씩 존재한다.\n따라서 $1+3+5+7+9+11 = 36$개이다.\n(ii) $1 \\le a < b < c \\le 12$인 경우: $1$부터 $12$까지의 자연수 중 짝수는 $6$개, 홀수는 $6$개이다.\n$a+b+c$가 짝수이려면 세 수 모두 짝수이거나, 짝수 $1$개와 홀수 $2$개이어야 한다.\n- 짝수 $3$개: ${}_6C_3 = 20$\n- 짝수 $1$개, 홀수 $2$개: ${}_6C_1 \\times {}_6C_2 = 6 \\times 15 = 90$\n따라서 $20 + 90 = 110$개이다.\n(i), (ii)에서 구하는 모든 순서쌍의 개수는 $36 + 110 = 146$이다.",
    "questionPlan": {
      "reason": "등호가 포함된 부등식 $a\\le b<c\\le 12$와 짝수 합 조건을 만족하는 자연수 순서쌍 개수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$a=b<c$ 경우와 $a<b<c$ 경우로 나누어 각각 짝수 합 조건을 센다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "엄격한 부등식 $a<b<c$에 등호 $a\\le b$를 허용하여 $a=b$ 경우의 $c$ 짝수 조건을 별도 합산하도록 발전시켰다.",
    "primaryMethod": "$a=b<c$와 $a<b<c$로 경우를 나누어 각각 $2a+c$ 짝수 조건과 홀짝 조합을 계산한다.",
    "decisiveStep": "$a=b$일 때 $a+b+c=2a+c$이므로 $c$가 짝수이기만 하면 $a$의 홀짝에 무관함을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_PARITY_CASE_SPLIT"
    ],
    "conditionKeys": [
      "COND_WEAK_INEQUALITY",
      "COND_EVEN_SUM"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-130",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "색칠하기 경우의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "색칠하기"
    ],
    "content": "[서술형 4]<br>다음 그림과 같이 $\\mathrm{A, B, C, D, E}$ $5$개의 영역을 서로 다른 $5$가지 색으로 칠하려고 한다. 인접한 영역은 서로 다른 색으로 칠할 때, 칠하는 모든 방법의 수를 구하고 그 과정을 서술하시오. (단, 같은 색을 여러 번 사용해도 된다.) [6점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 170\" width=\"320\" height=\"170\" style=\"display:block;margin:10px auto;background:#fff;\"><rect x=\"20\" y=\"20\" width=\"280\" height=\"130\" fill=\"none\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"20\" y1=\"85\" x2=\"300\" y2=\"85\" stroke=\"#111\" stroke-width=\"1.8\"/><line x1=\"160\" y1=\"20\" x2=\"160\" y2=\"85\" stroke=\"#111\" stroke-width=\"1.8\"/><line x1=\"113\" y1=\"85\" x2=\"113\" y2=\"150\" stroke=\"#111\" stroke-width=\"1.8\"/><line x1=\"207\" y1=\"85\" x2=\"207\" y2=\"150\" stroke=\"#111\" stroke-width=\"1.8\"/><text x=\"90\" y=\"58\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#111\">A</text><text x=\"230\" y=\"58\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#111\">B</text><text x=\"66\" y=\"123\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#111\">C</text><text x=\"160\" y=\"123\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#111\">D</text><text x=\"253\" y=\"123\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#111\">E</text></svg>",
    "choices": [],
    "answer": "540",
    "solution": "영역 $\\mathrm{D}$는 $\\mathrm{A, B, C, E}$ 네 영역과 모두 인접하고, $\\mathrm{A}$와 $\\mathrm{B}$는 서로 인접하므로 세 영역 $\\mathrm{D, A, B}$는 서로 모두 인접해 있다.\n따라서 $\\mathrm{D, A, B}$에 색을 칠하는 방법의 수는 순서대로 $5 \\times 4 \\times 3 = 60$이다.\n영역 $\\mathrm{C}$는 $\\mathrm{A}$와 $\\mathrm{D}$에만 인접하므로 $\\mathrm{A, D}$에 칠한 $2$가지 색을 제외한 $5-2=3$가지 색을 칠할 수 있다.\n영역 $\\mathrm{E}$는 $\\mathrm{B}$와 $\\mathrm{D}$에만 인접하므로 $\\mathrm{B, D}$에 칠한 $2$가지 색을 제외한 $5-2=3$가지 색을 칠할 수 있다.\n따라서 구하는 모든 방법의 수는 $60 \\times 3 \\times 3 = 540$이다.",
    "questionPlan": {
      "reason": "5개 영역의 인접 관계를 시각적으로 판별해야 하므로 2행 직사각형 분할 도형 SVG를 제공한다.",
      "mode": "COLORING_MAP_IN_SVG"
    },
    "solutionPlan": {
      "reason": "서로 인접한 $\\mathrm{D, A, B}$를 먼저 칠한 뒤 독립적인 $\\mathrm{C, E}$를 곱의 법칙으로 계산한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 많이 인접한 중앙 하단 영역 $\\mathrm{D}$와 상단 $\\mathrm{A,B}$의 삼각 인접 구조를 도형에서 읽어내어 중복 색 허용을 계산하게 하였다.",
    "primaryMethod": "서로 모두 인접한 $\\mathrm{D, A, B}$에 $5\\times 4\\times 3$을 칠한 뒤 $\\mathrm{C}$와 $\\mathrm{E}$에 각각 $3$가지씩 곱한다.",
    "decisiveStep": "$\\mathrm{D}$가 나머지 $4$개 영역과 모두 인접하고 $\\mathrm{A, B}$가 인접해 $\\mathrm{D, A, B}$가 삼각 인접을 이룸을 파악하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ADJACENT_DIFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-122",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "category": "격자 도로망 경로의 수",
    "tags": [
      "수학(하)",
      "경우의 수",
      "도로망"
    ],
    "content": "[서술형 5]<br>아래 그림의 $\\mathrm{A}$지점에서 $\\mathrm{B}$지점까지 $\\rightarrow, \\uparrow, \\downarrow$ 방향으로 갈 수 있는 방법의 가짓수를 구하고 그 과정을 서술하시오. (단, 점선으로 표시한 구간에는 길이 없고, 한 번 지나간 길은 다시 지나지 않는다.) [7점]<br><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 225\" width=\"320\" height=\"225\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"40\" y1=\"190\" x2=\"100\" y2=\"190\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"100\" y1=\"190\" x2=\"160\" y2=\"190\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"160\" y1=\"190\" x2=\"220\" y2=\"190\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"220\" y1=\"190\" x2=\"280\" y2=\"190\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"40\" y1=\"140\" x2=\"100\" y2=\"140\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"100\" y1=\"140\" x2=\"160\" y2=\"140\" stroke=\"#999\" stroke-width=\"1.4\" stroke-dasharray=\"4,4\"/><line x1=\"160\" y1=\"140\" x2=\"220\" y2=\"140\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"220\" y1=\"140\" x2=\"280\" y2=\"140\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"40\" y1=\"90\" x2=\"100\" y2=\"90\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"100\" y1=\"90\" x2=\"160\" y2=\"90\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"160\" y1=\"90\" x2=\"220\" y2=\"90\" stroke=\"#999\" stroke-width=\"1.4\" stroke-dasharray=\"4,4\"/><line x1=\"220\" y1=\"90\" x2=\"280\" y2=\"90\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"40\" y1=\"40\" x2=\"100\" y2=\"40\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"100\" y1=\"40\" x2=\"160\" y2=\"40\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"160\" y1=\"40\" x2=\"220\" y2=\"40\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"220\" y1=\"40\" x2=\"280\" y2=\"40\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"40\" y1=\"190\" x2=\"40\" y2=\"140\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"90\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"40\" y1=\"90\" x2=\"40\" y2=\"40\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"100\" y1=\"190\" x2=\"100\" y2=\"140\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"100\" y1=\"140\" x2=\"100\" y2=\"90\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"100\" y1=\"90\" x2=\"100\" y2=\"40\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"160\" y1=\"190\" x2=\"160\" y2=\"140\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"160\" y1=\"140\" x2=\"160\" y2=\"90\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"160\" y1=\"90\" x2=\"160\" y2=\"40\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"220\" y1=\"190\" x2=\"220\" y2=\"140\" stroke=\"#999\" stroke-width=\"1.4\" stroke-dasharray=\"4,4\"/><line x1=\"220\" y1=\"140\" x2=\"220\" y2=\"90\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"220\" y1=\"90\" x2=\"220\" y2=\"40\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"280\" y1=\"190\" x2=\"280\" y2=\"140\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"280\" y1=\"140\" x2=\"280\" y2=\"90\" stroke=\"#111\" stroke-width=\"2\"/><line x1=\"280\" y1=\"90\" x2=\"280\" y2=\"40\" stroke=\"#111\" stroke-width=\"2\"/><circle cx=\"40\" cy=\"190\" r=\"4\" fill=\"#111\"/><circle cx=\"280\" cy=\"40\" r=\"4\" fill=\"#111\"/><text x=\"26\" y=\"205\" font-size=\"15\" font-weight=\"bold\" fill=\"#111\">A</text><text x=\"288\" y=\"36\" font-size=\"15\" font-weight=\"bold\" fill=\"#111\">B</text></svg>",
    "choices": [],
    "answer": "84",
    "solution": "왼쪽에서 오른쪽으로 세로 줄을 순서대로 $0$열, $1$열, $2$열, $3$열, $4$열이라 하고 아래에서 위로 가로 줄을 $0$층, $1$층, $2$층, $3$층이라 하자.\n한 번 지나간 길은 다시 지나지 않고 $\\rightarrow, \\uparrow, \\downarrow$ 방향으로만 이동하므로, 각 세로 열에서 오른쪽 열로 건너갈 수 있는 가로 길을 순서대로 선택하면 경로가 유일하게 결정된다.\n(1) $0$열 $\\to$ $1$열: $0, 1, 2, 3$층의 $4$가지 가로 길을 모두 이용할 수 있다. ($4$가지)\n(2) $1$열 $\\to$ $2$열: $1$층 길이 끊겨 있으므로 $0, 2, 3$층의 $3$가지 가로 길을 이용할 수 있다. ($3$가지)\n(3) $2$열 $\\to$ $3$열 $\\to$ $4$열: $2$열에서 $3$열로 건너가는 가로 길은 $2$층이 끊겨 있어 $0, 1, 3$층의 $3$가지가 있다.\n- $0$층으로 $3$열에 들어오면 $(3,0)$과 $(3,1)$ 사이의 세로 길이 끊겨 있으므로 $4$열로 건너가는 길은 $0$층 $1$가지뿐이다. ($1 \\times 1 = 1$가지)\n- $1$층 또는 $3$층($2$가지)으로 $3$열에 들어오면 $3$열의 $1, 2, 3$층 사이를 자유롭게 이동할 수 있으므로 $4$열로 건너가는 $0, 1, 2, 3$층 중 $1, 2, 3$층의 $3$가지 길을 이용할 수 있다. ($2 \\times 3 = 6$가지)\n($4$열에 도착하면 $B$지점까지 올라가는 길은 유일하다.)\n따라서 구하는 방법의 가짓수는 $4 \\times 3 \\times (1 + 6) = 12 \\times 7 = 84$이다.",
    "questionPlan": {
      "reason": "결손된 가로·세로 도로가 있는 5x4 격자 도로망을 시각적으로 제시해야 하므로 SVG를 제공한다.",
      "mode": "LATTICE_PATH_IN_SVG"
    },
    "solutionPlan": {
      "reason": "열별 이동과 $3$열 세로 도로 결손에 따른 진입 층수 분기로 $4\\times 3\\times(1+6)=84$를 구한다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가로 도로 결손뿐 아니라 3열의 세로 도로 결손을 추가해 단순 열별 곱셈이 아닌 진입 층수에 따른 경우 분리를 요구하였다.",
    "primaryMethod": "열과 층으로 좌표를 부여해 열 간 가로 다리를 곱하되, 세로 길이 끊긴 $3$열은 $0$층 진입과 $1,3$층 진입으로 나눈다.",
    "decisiveStep": "$3$열에서 $(3,0)-(3,1)$ 세로 길이 끊겨 $0$층 진입 시 $4$열로 가는 길이 $0$층 $1$가지로 제한됨을 파악하는 단계이다.",
    "crossConceptKeys": [
      "CC_GRID_SHORTEST_PATH"
    ],
    "conditionKeys": [
      "COND_BROKEN_EDGES",
      "COND_NO_REVISIT_EDGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-123",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  }
];
