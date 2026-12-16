window.examTitle = "26_매산고_1학기_기말_고1_유사4";
window.examDisplayTitle = "2026 매산고 1학기 기말고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_매산고_1학기_기말_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1final/26_매산고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 21,
  "totalScore": 100.0,
  "ans_seq": [
    3,
    5,
    3,
    5,
    5,
    2,
    1,
    2,
    4,
    1,
    4,
    3,
    1,
    4,
    2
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 연산",
    "tags": [
      "행렬",
      "실수배",
      "성분의합"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}3&-2\\\\1&4\\end{pmatrix}$, $B=\\begin{pmatrix}2&1\\\\-3&2\\end{pmatrix}$에 대하여 행렬 $3A-2B$의 모든 성분의 합은? [3.8점]",
    "choices": [
      "$4$",
      "$8$",
      "$14$",
      "$18$",
      "$22$"
    ],
    "answer": "③",
    "solution": "$3A-2B=3\\begin{pmatrix}3&-2\\\\1&4\\end{pmatrix}-2\\begin{pmatrix}2&1\\\\-3&2\\end{pmatrix}=\\begin{pmatrix}9&-6\\\\3&12\\end{pmatrix}-\\begin{pmatrix}4&2\\\\-6&4\\end{pmatrix}=\\begin{pmatrix}5&-8\\\\9&8\\end{pmatrix}$\n따라서 모든 성분의 합은 $5+(-8)+9+8=14$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 $2\\times 2$ 행렬의 실수배와 뺄셈을 계산하고 모든 성분의 합을 구하는 1단계 문항이다.",
    "primaryMethod": "행렬 $A, B$에 각각 $3, 2$를 곱한 뒤 같은 위치의 성분을 빼서 합산한다.",
    "decisiveStep": "$(2,1)$ 성분 $3-(-6)=9$의 부호를 정확히 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-200",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COMBINATION",
    "conceptClusterKey": "H22-C-08-COMBINATION",
    "category": "순열과 조합의 계산",
    "tags": [
      "순열",
      "조합",
      "계승"
    ],
    "content": "${}_7\\mathrm{P}_2-{}_8\\mathrm{C}_2+4!$의 값은? [3.8점]",
    "choices": [
      "$24$",
      "$28$",
      "$32$",
      "$36$",
      "$38$"
    ],
    "answer": "⑤",
    "solution": "${}_7\\mathrm{P}_2=7\\times 6=42$\n${}_8\\mathrm{C}_2=\\dfrac{8\\times 7}{2\\times 1}=28$\n$4!=4\\times 3\\times 2\\times 1=24$\n따라서 ${}_7\\mathrm{P}_2-{}_8\\mathrm{C}_2+4!=42-28+24=38$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열, 조합, 계승의 기본 정의를 적용해 사칙연산하는 1단계 문항이다.",
    "primaryMethod": "${}_7\\mathrm{P}_2=42$, ${}_8\\mathrm{C}_2=28$, $4!=24$를 각각 구해 더하고 뺀다.",
    "decisiveStep": "순열과 조합의 나눗셈 유무를 구분해 정확히 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-192",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-07",
    "subUnitKey": "H22-C-07-CORE",
    "conceptClusterKey": "H22-C-07-CORE",
    "category": "곱의 법칙",
    "tags": [
      "경우의수",
      "곱의법칙",
      "분류"
    ],
    "content": "어느 동아리에서 $2$학년 학생 $4$명과 $1$학년 학생 $5$명 중에서 대표 $1$명과 부대표 $1$명을 뽑으려고 한다. 대표와 부대표가 서로 다른 학년에서 뽑히는 경우의 수는? [3.9점]",
    "choices": [
      "$20$",
      "$32$",
      "$40$",
      "$45$",
      "$72$"
    ],
    "answer": "③",
    "solution": "(i) 대표를 $2$학년, 부대표를 $1$학년에서 뽑는 경우: $4\\times 5=20$가지\n(ii) 대표를 $1$학년, 부대표를 $2$학년에서 뽑는 경우: $5\\times 4=20$가지\n따라서 구하는 경우의 수는 $20+20=40$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직책이 다른 두 사람을 서로 다른 학년에서 뽑는 2가지 경우를 나누어 더하는 1단계 문항이다.",
    "primaryMethod": "(2학년 대표, 1학년 부대표)와 (1학년 대표, 2학년 부대표)의 두 경우를 각각 곱의 법칙으로 구해 합산한다.",
    "decisiveStep": "직책 구별이 있으므로 $2$배가 됨을 놓치지 않는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIFF_GRADE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-187",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_BASIC",
    "conceptClusterKey": "H22-C-09-MATRIX_BASIC",
    "category": "서로 같은 행렬",
    "tags": [
      "행렬",
      "서로같은행렬",
      "성분"
    ],
    "content": "등식 $\\begin{pmatrix}2a+b&3&c+2\\\\5&a-b&4\\end{pmatrix}=\\begin{pmatrix}8&3&6\\\\5&1&d^2-5\\end{pmatrix}$을 만족시키는 상수 $a, b, c, d$에 대하여 $a+b+c+d$의 값은? (단, $d>0$) [4점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "서로 같은 행렬의 정의에 의하여\n$2a+b=8$, $a-b=1$, $c+2=6$, $d^2-5=4$\n앞의 두 식을 더하면 $3a=9 \\Rightarrow a=3$, $b=2$이다.\n$c=4$이고, $d^2=9$에서 $d>0$이므로 $d=3$이다.\n따라서 $a+b+c+d=3+2+4+3=12$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2x3 행렬의 상등 조건으로 연립방정식과 이차방정식을 풀어 미지수를 결정하는 2단계 문항이다.",
    "primaryMethod": "대응 성분 비교로 $a, b$를 연립하고 $c$와 양수 $d$를 구해 합산한다.",
    "decisiveStep": "$d^2=9$에서 $d>0$ 조건으로 $d=3$을 선택하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_D"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-199",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_EQUALITY"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "조합과 곱의 법칙",
    "tags": [
      "조합",
      "곱의법칙",
      "선택"
    ],
    "content": "어느 분식집에서 서로 다른 김밥 $4$가지 중 $2$가지와 서로 다른 라면 $5$가지 중 $2$가지를 택하여 세트 메뉴를 구성할 때, 세트 메뉴를 만드는 경우의 수는? (단, 고르는 순서는 고려하지 않는다.) [4.1점]",
    "choices": [
      "$30$",
      "$40$",
      "$45$",
      "$50$",
      "$60$"
    ],
    "answer": "⑤",
    "solution": "김밥 $4$가지 중 $2$가지를 고르는 경우의 수는 ${}_4\\mathrm{C}_2=\\dfrac{4\\times 3}{2}=6$이다.\n라면 $5$가지 중 $2$가지를 고르는 경우의 수는 ${}_5\\mathrm{C}_2=\\dfrac{5\\times 4}{2}=10$이다.\n따라서 세트 메뉴를 만드는 경우의 수는 $6\\times 10=60$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 그룹에서 순서를 고려하지 않고 각각 $2$개씩 뽑아 곱의 법칙을 적용하는 1단계 문항이다.",
    "primaryMethod": "${}_4\\mathrm{C}_2$와 ${}_5\\mathrm{C}_2$를 각각 구해 곱한다.",
    "decisiveStep": "순서를 고려하지 않는 조건을 조합으로 연결하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "연립일차부등식",
    "tags": [
      "연립일차부등식",
      "정수해"
    ],
    "content": "연립부등식 $\\begin{cases}4x-5\\ge 2x-11\\\\3x+2<14\\end{cases}$를 만족시키는 모든 정수 $x$의 값의 합은? [4.2점]",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$3$",
      "$6$"
    ],
    "answer": "②",
    "solution": "첫째 부등식 $4x-5\\ge 2x-11$에서 $2x\\ge -6$, 즉 $x\\ge -3$이다.\n둘째 부등식 $3x+2<14$에서 $3x<12$, 즉 $x<4$이다.\n공통 범위는 $-3\\le x<4$이므로 정수 $x$는 $-3, -2, -1, 0, 1, 2, 3$이다.\n따라서 모든 정수 $x$의 값의 합은 $(-3)+(-2)+(-1)+0+1+2+3=0$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연립일차부등식의 공통 범위를 구해 대칭되는 정수의 합을 계산하는 2단계 문항이다.",
    "primaryMethod": "두 부등식을 풀어 공통 범위 $-3\\le x<4$를 구하고 정수를 모두 더한다.",
    "decisiveStep": "$-3$은 포함되고 $4$는 제외되는 경계 등호 여부를 정확히 가리는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "교대 순열",
    "tags": [
      "순열",
      "교대배열"
    ],
    "content": "남학생 $4$명과 여학생 $4$명을 일렬로 세울 때, 남학생과 여학생이 번갈아 서도록 세우는 경우의 수는? [4.2점]",
    "choices": [
      "$1152$",
      "$1440$",
      "$1728$",
      "$2304$",
      "$2880$"
    ],
    "answer": "①",
    "solution": "남학생 $4$명과 여학생 $4$명이 번갈아 서는 경우는 다음 $2$가지 형태이다.\n(i) (남)-(여)-(남)-(여)-(남)-(여)-(남)-(여): $4!\\times 4!=24\\times 24=576$가지\n(ii) (여)-(남)-(여)-(남)-(여)-(남)-(여)-(남): $4!\\times 4!=24\\times 24=576$가지\n따라서 구하는 경우의 수는 $576+576=1152$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인원수가 같은 두 집단을 번갈아 세울 때 시작 집단이 2가지임을 반영해 계산하는 2단계 문항이다.",
    "primaryMethod": "남학생과 여학생 각 $4!$ 배열에 시작 순서 $2$가지를 곱한다.",
    "decisiveStep": "인원수가 같을 때 남학생 시작과 여학생 시작의 $2$가지 배치를 모두 세는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALTERNATING"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-189",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "연립일차부등식 활용",
    "tags": [
      "연립일차부등식",
      "과부족"
    ],
    "content": "지우는 사탕 한 상자를 매일 일정하게 먹으려고 한다. 하루에 $8$개씩 $x$일 동안 먹으면 $9$개가 남고, 하루에 $11$개씩 먹으면 마지막 날인 $(x-3)$일째에는 $1$개 이상 $11$개 이하를 먹어 모두 먹게 된다고 할 때, 자연수 $x$의 최댓값과 최솟값의 합은? [4.3점]",
    "choices": [
      "$29$",
      "$31$",
      "$33$",
      "$35$",
      "$37$"
    ],
    "answer": "②",
    "solution": "전체 사탕의 개수는 $8x+9$개이다.\n하루에 $11$개씩 $(x-3)$일째 되는 날에 모두 먹으므로\n$11(x-4)+1\\le 8x+9\\le 11(x-3)$\n왼쪽 부등식에서 $11x-43\\le 8x+9 \\Rightarrow 3x\\le 52 \\Rightarrow x\\le \\dfrac{52}{3}=17.\\overline{3}$\n오른쪽 부등식에서 $8x+9\\le 11x-33 \\Rightarrow 3x\\ge 42 \\Rightarrow x\\ge 14$\n따라서 $14\\le x\\le 17$인 자연수 $x$의 최솟값은 $14$, 최댓값은 $17$이므로 합은 $14+17=31$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "과부족 문장제를 마지막 날 소비량 범위($1\\sim 11$개) 연립부등식으로 세워 자연수 $x$의 극값을 합하는 2단계 문항이다.",
    "primaryMethod": "총 사탕 수 $8x+9$에 대하여 $11(x-4)+1\\le 8x+9\\le 11(x-3)$을 풀어 자연수 $x$의 최솟값·최댓값을 구한다.",
    "decisiveStep": "$(x-3)$일째 마지막 날에 $1$개 이상 $11$개 이하를 먹는다는 부등식을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LAST_DAY_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-178",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "제한된 범위의 이차부등식",
    "tags": [
      "이차부등식",
      "이차함수",
      "최댓값"
    ],
    "content": "$-2\\le x\\le 3$에서 이차부등식 $x^2-2x+5\\le -x^2+2x+k$가 항상 성립할 때, 실수 $k$의 최솟값은? [4.4점]",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "④",
    "solution": "주어진 부등식을 이항하여 정리하면\n$2x^2-4x+5\\le k$\n$f(x)=2x^2-4x+5=2(x-1)^2+3$이라 하면 $-2\\le x\\le 3$에서 $f(x)$의 최댓값은 꼭짓점 $x=1$에서 가장 먼 $x=-2$일 때이다.\n$f(-2)=2(-2-1)^2+3=18+3=21$\n따라서 $k\\ge 21$이므로 실수 $k$의 최솟값은 $21$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간에서 부등식 $f(x)\\le k$가 항상 성립할 조건을 $f(x)$의 구간 최댓값으로 바꾸어 푸는 2단계 문항이다.",
    "primaryMethod": "식을 $2x^2-4x+5\\le k$로 정리한 뒤 $[-2, 3]$에서 최댓값을 구한다.",
    "decisiveStep": "축 $x=1$로부터 더 먼 구간의 끝점 $x=-2$에서 최댓값이 나옴을 판별하는 단계",
    "crossConceptKeys": [
      "CC_QUADRATIC_VERTEX"
    ],
    "conditionKeys": [
      "COND_CLOSED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 거듭제곱과 합",
    "tags": [
      "행렬",
      "거듭제곱",
      "규칙성"
    ],
    "content": "이차 정사각행렬 $X=\\begin{pmatrix}1&x\\\\0&-1\\end{pmatrix}$에 대하여 $X+X^2+\\cdots+X^{40}$의 모든 성분의 합이 $120$일 때, 실수 $x$의 값은? [4.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$X^2=\\begin{pmatrix}1&x\\\\0&-1\\end{pmatrix}\\begin{pmatrix}1&x\\\\0&-1\\end{pmatrix}=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}=E$\n따라서 홀수 제곱은 $X$, 짝수 제곱은 $E$이므로\n$X+X^2=\\begin{pmatrix}2&x\\\\0&0\\end{pmatrix}$\n$X+X^2+\\cdots+X^{40}=20(X+X^2)=\\begin{pmatrix}40&20x\\\\0&0\\end{pmatrix}$\n모든 성분의 합이 $120$이므로 $40+20x=120 \\Rightarrow 20x=80 \\Rightarrow x=4$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$X^2=E$인 행렬의 주기성을 이용해 $40$항의 합을 $20(X+X^2)$로 묶어 $x$를 구하는 3단계 문항이다.",
    "primaryMethod": "$X^2=E$임을 확인해 $2$개씩 묶은 $20$쌍의 행렬 합에서 $40+20x=120$을 푼다.",
    "decisiveStep": "$X^2=E$이므로 $X+X^2$의 $(2,2)$ 성분이 $0$으로 소거되고 $20$배가 됨을 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-202",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "조합과 여사건",
    "tags": [
      "조합",
      "여사건",
      "배수"
    ],
    "content": "$1$부터 $24$까지의 자연수 중 서로 다른 두 수를 동시에 뽑을 때, 두 수의 곱이 $6$의 배수가 되는 경우의 수는? [4.6점]",
    "choices": [
      "$106$",
      "$112$",
      "$114$",
      "$118$",
      "$124$"
    ],
    "answer": "④",
    "solution": "$1$부터 $24$까지의 자연수 중 $2$의 배수는 $12$개, $3$의 배수는 $8$개, $6$의 배수는 $4$개이다.\n여사건(두 수의 곱이 $6$의 배수가 아닌 경우)은\n(i) 두 수 모두 $2$의 배수가 아닌 경우($12$개 중 $2$개): ${}_{12}\\mathrm{C}_2=66$\n(ii) 두 수 모두 $3$의 배수가 아닌 경우($16$개 중 $2$개): ${}_{16}\\mathrm{C}_2=120$\n(iii) 두 수 모두 $2$의 배수도 $3$의 배수도 아닌 경우($8$개 중 $2$개, 중복 제외): ${}_8\\mathrm{C}_2=28$\n따라서 여사건의 경우의 수는 $66+120-28=158$이고,\n구하는 경우의 수는 ${}_{24}\\mathrm{C}_2-158=276-158=118$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 곱이 $6$의 배수인 경우를 여사건(2의 배수 없음 + 3의 배수 없음 - 서로소 6과 무관한 경우)으로 포함·배제 원리를 적용해 세는 3단계 문항이다.",
    "primaryMethod": "전체 ${}_N\\mathrm{C}_2$에서 (모두 2의 배수 아님)과 (모두 3의 배수 아님)을 빼고 중복인 (모두 2·3의 배수 아님)을 더한다.",
    "decisiveStep": "여사건 계산 시 $2$의 배수도 $3$의 배수도 아닌 수에서 뽑은 쌍의 중복 차감을 보정하는 단계",
    "crossConceptKeys": [
      "CC_INCLUSION_EXCLUSION"
    ],
    "conditionKeys": [
      "COND_DISTINCT_PAIR"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "삼차방정식의 허근의 성질",
    "tags": [
      "허근",
      "오메가",
      "합답형"
    ],
    "content": "방정식 $x^3=1$의 한 허근을 $\\omega$라 하고, $\\overline{\\omega}$는 $\\omega$의 켤레복소수라 할 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.7점]<div class='note-box'>&lt;보기&gt;<br>ㄱ. $\\omega^{10}+\\omega^{20}+\\omega^{30}=0$<br>ㄴ. $\\dfrac{1}{\\omega^2+3\\omega+3}+\\dfrac{1}{(\\overline{\\omega})^2+3\\overline{\\omega}+3}=\\dfrac{3}{7}$<br>ㄷ. $3\\omega$는 $x^2+3x+9=0$의 한 근이다.</div>",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$\\omega^3=1$, $\\omega^2+\\omega+1=0$이고 $\\omega+\\overline{\\omega}=-1$, $\\omega\\overline{\\omega}=1$이다.\nㄱ. $\\omega^{10}+\\omega^{20}+\\omega^{30}=\\omega+\\omega^2+1=0$ (참)\nㄴ. $\\omega^2+3\\omega+3=(\\omega^2+\\omega+1)+2\\omega+2=2(\\omega+1)=-2\\omega^2$이므로\n$\\dfrac{1}{\\omega^2+3\\omega+3}+\\dfrac{1}{(\\overline{\\omega})^2+3\\overline{\\omega}+3}=-\\dfrac{1}{2}\\left(\\dfrac{1}{\\omega^2}+\\dfrac{1}{\\overline{\\omega}^2}\\right)=-\\dfrac{1}{2}(\\omega+\\overline{\\omega})=\\dfrac{1}{2}\\ne \\dfrac{3}{7}$ (거짓)\nㄷ. $x=3\\omega$를 대입하면 $(3\\omega)^2+3(3\\omega)+9=9(\\omega^2+\\omega+1)=0$이므로 참이다.\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\omega^3=1, \\omega^2+\\omega+1=0$ 성질을 이용해 거듭제곱, 분수식, 이차방정식 대입의 3개 보기를 독립 판별하는 3단계 문항이다.",
    "primaryMethod": "$\\omega^2+\\omega+1=0$으로 각 보기를 변형해 ㄱ, ㄷ이 참이고 ㄴ이 $\\frac{1}{2}$로 거짓임을 확인한다.",
    "decisiveStep": "ㄴ에서 $\\omega^2+3\\omega+3=-2\\omega^2$으로 줄여 $\\frac{1}{\\omega^2}=\\omega$를 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IMAGINARY_ROOT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "절댓값 부등식과 정수해 개수",
    "tags": [
      "절댓값",
      "부등식",
      "정수해"
    ],
    "content": "부등식 $|x+3|+|x-1|\\le 2a$를 만족시키는 정수 $x$의 개수가 $9$개가 되도록 하는 실수 $a$의 값의 범위는? (단, $a>2$) [4.8점]",
    "choices": [
      "$4\\le a<5$",
      "$3\\le a<4$",
      "$4<a\\le 5$",
      "$5\\le a<6$",
      "$3<a\\le 4$"
    ],
    "answer": "①",
    "solution": "$a>2$일 때 부등식 $|x+3|+|x-1|\\le 2a$를 구간별로 풀면\n(i) $x<-3$: $-2x-2\\le 2a \\Rightarrow x\\ge -1-a$\n(ii) $-3\\le x<1$: $4\\le 2a$ ($a>2$이므로 항상 성립)\n(iii) $x\\ge 1$: $2x+2\\le 2a \\Rightarrow x\\le a-1$\n따라서 해는 $-1-a\\le x\\le a-1$이다.\n두 끝점의 중점이 $-1$이므로 정수 $x$는 $-1$을 중심으로 대칭으로 분포한다.\n$-3\\le x\\le 1$에 정수 $5$개($-3, -2, -1, 0, 1$)가 포함되므로, 전체 정수가 $9$개이려면 $-5\\le x\\le 3$까지 포함되고 $-6, 4$는 포함되지 않아야 한다.\n따라서 $3\\le a-1<4$, 즉 $4\\le a<5$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 절댓값 부등식의 해를 $-1-a\\le x\\le a-1$로 구한 뒤 대칭성과 정수 개수 조건으로 $a$의 경계를 정하는 3단계 문항이다.",
    "primaryMethod": "해 $-1-a\\le x\\le a-1$의 대칭 중심 $-1$을 기준으로 정수 $9$개 조건 $3\\le a-1<4$를 세운다.",
    "decisiveStep": "$-5$와 $3$이 포함되고 $-6$과 $4$가 제외되도록 $3\\le a-1<4$의 등호 유무를 결정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_A_GT_2",
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "절댓값과 이차부등식",
    "tags": [
      "이차부등식",
      "절댓값",
      "정수해"
    ],
    "content": "함수 $f(x)=x^2-3x-4$에 대하여 부등식 $\\dfrac{|f(x)|+f(x)}{2}\\le a(x+1)$을 만족시키는 정수 $x$의 개수가 $8$개가 되도록 하는 양수 $a$의 값의 범위를 $p\\le a<q$라 할 때, $pq$의 값은? [4.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$f(x)=(x+1)(x-4)$이고 $\\dfrac{|f(x)|+f(x)}{2}=\\begin{cases}f(x)&(f(x)\\ge 0)\\\\0&(f(x)<0)\\end{cases}$이다.\n(i) $-1\\le x\\le 4$일 때: $f(x)\\le 0$이므로 좌변은 $0$이고, $a>0$에서 $a(x+1)\\ge 0$이므로 부등식은 항상 성립한다. (정수 $-1, 0, 1, 2, 3, 4$의 $6$개)\n(ii) $x<-1$일 때: $f(x)>0$이므로 좌변은 양수, 우변 $a(x+1)<0$이므로 해가 없다.\n(iii) $x>4$일 때: $(x+1)(x-4)\\le a(x+1)$에서 $x+1>0$이므로 $x-4\\le a$, 즉 $4<x\\le a+4$이다.\n전체 정수 $x$가 $8$개가 되려면 $x>4$에서 $5, 6$의 $2$개만 더 포함되어야 하므로\n$6\\le a+4<7 \\Rightarrow 2\\le a<3$\n따라서 $p=2, q=3$이므로 $pq=6$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{|f(x)|+f(x)}{2}$의 부호별 식 전환을 해석하고 $x=-1$ 기점 좌우 구간에서 정수 $8$개 조건으로 $a$의 범위를 구하는 4단계 고난도 문항이다.",
    "primaryMethod": "$f(x)\\le 0$ 구간에서 $6$개 정수가 자동 성립함을 확인하고 $x>4$에서 $x\\le a+4$로 $2$개 정수를 추가하는 조건 $2\\le a<3$을 세운다.",
    "decisiveStep": "$x<-1$은 불가능하고 $-1\\le x\\le 4$는 항상 성립함을 판별한 뒤 $x>4$에서 $(x+1)$을 양수로 약분하는 단계",
    "crossConceptKeys": [
      "CC_ABS_PIECEWISE"
    ],
    "conditionKeys": [
      "COND_POSITIVE_A",
      "COND_BOUNDARY_EQUALITY"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 거듭제곱과 복소수",
    "tags": [
      "행렬",
      "거듭제곱",
      "복소수",
      "주기성"
    ],
    "content": "이차 정사각행렬 $A=\\begin{pmatrix}a&0\\\\0&b\\end{pmatrix}$ ($a\\ne b$)가 다음 조건을 만족시킬 때, 행렬 $A^2$의 모든 성분의 합은? (단, $i=\\sqrt{-1}$) [4.9점]<br><div class='note-box'>(가) 모든 자연수 $n$에 대하여 $A^n+A^{n+1}+A^{n+2}+A^{n+3}=O$<br>(나) $A+A^2+A^3+\\cdots+A^{49}=\\begin{pmatrix}i&0\\\\0&-i\\end{pmatrix}$</div>",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $n=1$일 때 $A(E+A+A^2+A^3)=O$이고, $A^n=\\begin{pmatrix}a^n&0\\\\0&b^n\\end{pmatrix}$이므로 $a, b$는 $1+x+x^2+x^3=0$의 근(단, $a, b\\ne 0$)인 $-1, i, -i$ 중 서로 다른 두 수이다.\n따라서 $A^4=E$이고 연속한 $4$개 항의 합이 $O$이므로 조건 (나)의 좌변은 $48$개 항이 소거되어 $A^{49}=A$만 남는다.\n즉 $A=\\begin{pmatrix}i&0\\\\0&-i\\end{pmatrix}$이므로 $a=i, b=-i$이다.\n따라서 $A^2=\\begin{pmatrix}i^2&0\\\\0&(-i)^2\\end{pmatrix}=\\begin{pmatrix}-1&0\\\\0&-1\\end{pmatrix}$이고, 모든 성분의 합은 $-1+(-1)=-2$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대각행렬의 연속 $4$항 합이 영행렬인 조건으로부터 $A^4=E$와 $49$항 소거를 이끌어내어 $A^2$의 성분 합을 구하는 3단계 문항이다.",
    "primaryMethod": "조건 (가)에서 $A^4=E$임을 확인하고 $49=4\\times 12+1$로 조건 (나)를 $A=\\begin{pmatrix}i&0\\\\0&-i\\end{pmatrix}$로 단순화한다.",
    "decisiveStep": "연속한 $4$개 항의 합이 $O$이므로 $49$개 항의 합이 곧 $A$와 같아짐을 파악하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEX_I_POWER"
    ],
    "conditionKeys": [
      "COND_ZERO_MATRIX",
      "COND_A_NE_B"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-203",
    "problemTypeKey": "PT_H1_MATRIX_EQUATION",
    "templateKey": "TPL_H1_MATRIX_EQUATION_STRUCTURAL"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 곱셈",
    "tags": [
      "행렬",
      "행렬곱",
      "연립방정식"
    ],
    "content": "<단답형 1><br>두 이차 정사각행렬 $A=\\begin{pmatrix}3&1\\\\1&2\\end{pmatrix}$, $B=\\begin{pmatrix}2&x\\\\-1&y\\end{pmatrix}$에 대하여 $AB=\\begin{pmatrix}5&7\\\\0&4\\end{pmatrix}$일 때, $x+y$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$3$",
    "solution": "$AB=\\begin{pmatrix}3&1\\\\1&2\\end{pmatrix}\\begin{pmatrix}2&x\\\\-1&y\\end{pmatrix}=\\begin{pmatrix}5&3x+y\\\\0&x+2y\\end{pmatrix}=\\begin{pmatrix}5&7\\\\0&4\\end{pmatrix}$\n따라서 $3x+y=7$, $x+2y=4$이다.\n두 식을 연립하면 $x=2, y=1$이므로 $x+y=3$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수가 포함된 행렬 곱 $AB$의 $2$열 성분을 비교해 이원일차연립방정식을 푸는 2단계 단답형 문항이다.",
    "primaryMethod": "$AB$의 $(1,2)$와 $(2,2)$ 성분으로 $3x+y=7, x+2y=4$를 세워 연립한다.",
    "decisiveStep": "행렬 곱의 $2$열 성분 두 개를 정확히 전개해 연립방정식을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-201",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-EQUATION_APPLICATION",
    "conceptClusterKey": "H22-C-06-EQUATION_APPLICATION",
    "category": "삼차방정식의 근의 판별",
    "tags": [
      "삼차방정식",
      "인수정리",
      "판별식"
    ],
    "content": "<단답형 2><br>삼차방정식 $kx^3+(k+1)x^2+(2-k)x-k-3=0$이 서로 다른 세 실근을 갖도록 하는 모든 실수 $k$의 값의 범위를 구하시오. [5점]",
    "choices": [],
    "answer": "$k<\\dfrac{1}{8}$ ($k\\ne -1, k\\ne 0$)",
    "solution": "삼차방정식이므로 $k\\ne 0$이다.\n좌변에 $x=1$을 대입하면 $k+(k+1)+(2-k)-k-3=0$이므로 조립제법으로 인수분해하면\n$(x-1)\\{kx^2+(2k+1)x+k+3\\}=0$\n서로 다른 세 실근을 가지려면 이차방정식 $kx^2+(2k+1)x+k+3=0$이 $1$이 아닌 서로 다른 두 실근을 가져야 한다.\n(i) 판별식 $D=(2k+1)^2-4k(k+3)=1-8k>0 \\Rightarrow k<\\dfrac{1}{8}$\n(ii) $x=1$을 근으로 갖지 않으려면 $k+(2k+1)+(k+3)=4k+4\\ne 0 \\Rightarrow k\\ne -1$\n따라서 구하는 실수 $k$의 값의 범위는 $k<\\dfrac{1}{8}$ ($k\\ne -1, k\\ne 0$)이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 인수 $x-1$을 찾아 이차식으로 분해한 뒤 최고차항 계수 $k\\ne 0$, 판별식 $D>0$, 중근 제외 조건을 모두 결합하는 3단계 문항이다.",
    "primaryMethod": "인수정리로 $(x-1)$을 인수분해한 뒤 $k\\ne 0$, 이차식 판별식 $D>0$, $x=1$이 이차식의 근이 아닐 조건을 연립한다.",
    "decisiveStep": "삼차방정식 조건 $k\\ne 0$과 $x=1$ 중근 제외 조건을 빠뜨리지 않는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LEADING_NONZERO",
      "COND_NO_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-176",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-PERMUTATION",
    "conceptClusterKey": "H22-C-08-PERMUTATION",
    "category": "격자 자리 배치 순열",
    "tags": [
      "순열",
      "격자배치",
      "조건부배열"
    ],
    "content": "<단답형 3><br>그림과 같이 가로 $3$줄, 세로 $2$줄의 $2\\times 3$ 직사각형 모양으로 배치된 $6$개의 교실 책상에 $1$번부터 $6$번까지의 번호를 가진 학생 $6$명을 다음 조건을 만족시키도록 배치하는 경우의 수를 구하시오. (단, 두 자리가 가로 또는 세로로 인접할 때 이웃한다고 한다.) [6점]<br><div class='note-box'>(가) 짝수 번호의 학생끼리는 이웃할 수 없다.<br>(나) 홀수 번호의 학생은 적어도 하나의 짝수 번호 학생과 이웃하게 앉아야 한다.<br>(다) 빈자리는 없고 한 자리에 한 명씩 앉는다.</div>",
    "choices": [],
    "answer": "$72$",
    "solution": "$2\\times 3$ 격자의 $6$개 자리를 체스판처럼 흑과 백으로 번갈아 칠하면 흑 칸이 $3$개, 백 칸이 $3$개이다. 인접한 두 칸은 항상 서로 다른 색이다.\n짝수 번호의 학생 $3$명($2, 4, 6$)이 서로 이웃하지 않으려면 모두 흑 칸에 앉거나 모두 백 칸에 앉아야 한다($2$가지).\n이때 홀수 번호의 학생 $3$명($1, 3, 5$)은 나머지 색의 $3$칸에 앉게 되며, 각 칸은 반대 색 칸과 최소 $2$개 이상 인접하므로 조건 (나)는 자동으로 만족된다.\n따라서 짝수 학생 배치 $3!=6$가지와 홀수 학생 배치 $3!=6$가지를 곱하면\n$2\\times 3!\\times 3!=2\\times 6\\times 6=72$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "26_매산고_1학기_기말_고1_유사4_plans/q18-problem.plan.json"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "격자 인접 그래프의 이분할(체스판 색칠) 성질을 파악해 짝수 3명이 모두 같은 색 칸에만 앉을 수 있음을 증명하고 배열 수를 구하는 4단계 고난도 문항이다.",
    "primaryMethod": "격자를 흑·백 $3$칸씩 이분할해 짝수 $3$명이 흑 또는 백 칸에만 앉을 수 있음을 보이고 $2\\times 3!\\times 3!$을 계산한다.",
    "decisiveStep": "이웃하지 않는 $3$자리가 체스판 동일 색 $3$칸뿐임을 파악해 조건 (나)의 자동 성립까지 검증하는 단계",
    "crossConceptKeys": [
      "CC_BIPARTITE_COLORING"
    ],
    "conditionKeys": [
      "COND_NO_ADJ_EVEN",
      "COND_ODD_ADJ_EVEN"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "image": "assets/images/26_매산고_1학기_기말_고1_유사4/q18-problem.svg",
    "rpmPrimaryRecordId": "H1-RPM-189",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "이차함수 그래프와 부등식",
    "tags": [
      "이차부등식",
      "이차함수",
      "치환"
    ],
    "content": "<서술형 1><br>위로 볼록한 이차함수 $y=f(x)$의 그래프가 $x$축과 두 점 $(-3, 0)$, $(5, 0)$에서 만날 때, 부등식 $f\\left(\\dfrac{x-a}{2}\\right)>0$의 해가 $-4<x<12$가 되도록 하는 상수 $a$의 값을 구하는 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$2$",
    "solution": "위로 볼록한 이차함수 $y=f(x)$가 $x$축과 $(-3, 0), (5, 0)$에서 만나므로 $f(x)>0$의 해는 $-3<x<5$이다.\n따라서 부등식 $f\\left(\\dfrac{x-a}{2}\\right)>0$은\n$-3<\\dfrac{x-a}{2}<5$\n각 변에 $2$를 곱하면 $-6<x-a<10$, 즉 $a-6<x<a+10$이다.\n이 해가 $-4<x<12$와 같아야 하므로\n$a-6=-4$, $a+10=12$\n따라서 상수 $a$의 값은 $2$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "포물선의 방향과 두 근의 좌표가 모두 주어져 있다."
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 $f(x)>0$의 해를 읽고 일차식 $\\frac{x-a}{2}$를 대입해 평행이동·확대된 해 구간을 비교하는 2단계 서술형 문항이다.",
    "primaryMethod": "그래프에서 $-3<x<5$를 읽고 $-3<\\frac{x-a}{2}<5$를 풀어 $-4<x<12$와 비교한다.",
    "decisiveStep": "위로 볼록한 개형에서 $f(x)>0$의 해가 두 $x$절편의 안쪽 구간 $-3<x<5$임을 읽는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONCAVE_DOWN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-180",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "연립이차부등식의 해 조건",
    "tags": [
      "연립이차부등식",
      "판별식",
      "공통해"
    ],
    "content": "<서술형 2><br>양의 실수 $a, b, c$에 대하여 연립부등식 $\\begin{cases}ax^2-bx+c<0\\\\cx^2-bx+a<0\\end{cases}$의 해가 존재하고 그 해에 $x=2$가 포함되도록 하는 $a, b, c$ 사이의 조건을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$b>2a+\\dfrac{c}{2}$이고 $b>\\dfrac{a}{2}+2c$ (즉, $b>\\max\\left(2a+\\dfrac{c}{2},\\; \\dfrac{a}{2}+2c\\right)$)",
    "solution": "먼저 $x=2$가 두 부등식을 모두 만족시키려면\n$4a-2b+c<0$이고 $4c-2b+a<0$\n즉 $b>2a+\\dfrac{c}{2}$이고 $b>\\dfrac{a}{2}+2c$이어야 한다.\n역으로 이 두 조건이 성립하면 $a, b, c>0$이므로\n$b>\\dfrac{1}{2}\\left(2a+\\dfrac{c}{2}+\\dfrac{a}{2}+2c\\right)=\\dfrac{5}{4}(a+c)>a+c>0$\n이고, 따라서 $b^2>(a+c)^2\\ge 4ac$가 성립해 두 이차방정식 $ax^2-bx+c=0$, $cx^2-bx+a=0$은 모두 서로 다른 두 실근을 가진다.\n더욱이 $f(x)=ax^2-bx+c$, $g(x)=cx^2-bx+a$는 모두 아래로 볼록하고 $f(2)<0$, $g(2)<0$이므로 $x=2$를 포함하는 열린 공통 구간이 반드시 존재한다.\n따라서 구하는 조건은 $b>2a+\\dfrac{c}{2}$이고 $b>\\dfrac{a}{2}+2c$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특정 점 $x=2$가 연립이차부등식의 공통해에 포함될 필요조건을 구하고, 역으로 판별식과 공통해 존재성까지 충분조건으로 증명하는 4단계 고난도 서술형 문항이다.",
    "primaryMethod": "$x=2$ 대입으로 $4a-2b+c<0, 4c-2b+a<0$을 얻고, 역으로 $b>\\frac{5}{4}(a+c)>2\\sqrt{ac}$로 판별식과 해 존재성까지 보인다.",
    "decisiveStep": "필요조건 $f(2)<0, g(2)<0$만으로 두 아래로 볼록 이차부등식의 공통해 존재가 자동 보장됨을 역으로 증명하는 단계",
    "crossConceptKeys": [
      "CC_AM_GM_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_POS_ABC",
      "COND_CONTAIN_X2"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-178",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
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
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 연산과 항등식",
    "tags": [
      "행렬",
      "행렬곱",
      "단위행렬",
      "거듭제곱"
    ],
    "content": "<서술형 3><br>이차 정사각행렬 $A, B$가 $ABA=A+B-9E$, $A+B=BA$를 만족시킬 때, $A^4$의 모든 성분의 합을 구하는 과정을 서술하시오. (단, $E=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$이다.) [10점]",
    "choices": [],
    "answer": "$162$",
    "solution": "$A+B=BA$에서 $BA-A-B+E=E$, 즉 $(B-E)(A-E)=E$이다.\n두 이차 정사각행렬의 곱이 단위행렬 $E$이면 두 행렬의 곱의 순서를 바꾸어도 $E$가 되므로\n$(A-E)(B-E)=E$\n전개하면 $AB-A-B+E=E$, 즉 $AB=A+B=BA$이다.\n이제 첫째 식 $ABA=A+B-9E$의 좌변에 $BA=A+B$를 대입하면\n$ABA=A(A+B)=A^2+AB=A^2+A+B$\n따라서 $A^2+A+B=A+B-9E$이므로 $A^2=-9E$이다.\n그러므로 $A^4=(A^2)^2=(-9E)^2=81E=\\begin{pmatrix}81&0\\\\0&81\\end{pmatrix}$이다.\n따라서 $A^4$의 모든 성분의 합은 $81+81=162$이다.",
    "questionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "순수 수식·문장형 문항으로 시각 도형 불필요",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A+B=BA$를 $(B-E)(A-E)=E$로 변형해 역행렬 교환법칙 $AB=BA$를 끌어내고 $A^2=-9E$로부터 $A^4$의 성분 합을 구하는 4단계 고난도 서술형 문항이다.",
    "primaryMethod": "$(B-E)(A-E)=E$에서 $(A-E)(B-E)=E$로 $AB=A+B$를 유도한 뒤 $ABA$에 대입해 $A^2=-9E$를 얻는다.",
    "decisiveStep": "$(B-E)(A-E)=E$로부터 $AB=BA$를 이끌어내어 $A(A+B)=A^2+AB=A^2+A+B$로 정리하는 단계",
    "crossConceptKeys": [
      "CC_MATRIX_INVERSE_COMMUTE"
    ],
    "conditionKeys": [
      "COND_UNIT_MATRIX"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-202",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  }
];
