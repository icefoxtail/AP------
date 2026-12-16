window.examTitle = "26_효천고_1학기_기말_고1_유사4";
window.examDisplayTitle = "2026 효천고 1학기 기말고사 고1 수학 유사4";
window.examMeta = {
  "stem": "26_효천고_1학기_기말_고1_유사4",
  "sourceArchiveFile": "original/high/h1/1final/26_효천고_1학기_기말_고1_기출.js",
  "examFolder": "1final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 26,
  "totalScore": 100.0,
  "ans_seq": [
    1,
    4,
    2,
    2,
    3,
    4,
    3,
    3,
    4,
    4,
    5,
    1,
    2,
    5,
    3,
    1,
    5,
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
    "points": 3,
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
    "category": "행렬의 뜻과 성분",
    "tags": [
      "행렬의 꼴",
      "행렬의 성분"
    ],
    "content": "행렬 $A=\\begin{pmatrix}1&-2&4\\\\ 3&0&-1\\\\ 2&5&1\\\\ -1&2&3\\end{pmatrix}$이 $m\\times n$ 행렬이고, 행렬 $A$의 $(2, 1)$ 성분과 $(4, 3)$ 성분의 곱을 $k$라 할 때, $m+n+k$의 값은? [3점]",
    "choices": [
      "$16$",
      "$12$",
      "$14$",
      "$18$",
      "$20$"
    ],
    "answer": "①",
    "solution": "행렬 $A$는 $4$개의 행과 $3$개의 열로 이루어져 있으므로 $4\\times 3$ 행렬이다. 즉, $m=4$, $n=3$이다.\n$(2, 1)$ 성분은 $3$이고 $(4, 3)$ 성분은 $3$이므로 $k=3\\times 3=9$이다.\n따라서 $m+n+k=4+3+9=16$이다.",
    "questionPlan": {
      "reason": "순수 행렬 정의 및 성분 확인 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "행과 열 개수 및 성분 곱 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬의 크기와 지정된 위치의 성분을 읽어 사칙연산하는 기본 확인 문항이다.",
    "primaryMethod": "행렬 A의 행과 열의 개수에서 m=4, n=3을 구하고 (2,1), (4,3) 성분의 곱 k=9를 더해 16을 얻는다.",
    "decisiveStep": "$(2, 1)$ 성분 $3$과 $(4, 3)$ 성분 $3$을 정확히 읽는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-198",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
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
    "category": "순열과 조합의 성질",
    "tags": [
      "순열",
      "조합"
    ],
    "content": "다음 &lt;보기&gt;의 등식 중 옳은 것의 개수는? [3점]<br><div class='note-box'>ㄱ. ${}_6\\mathrm{C}_0+{}_5\\mathrm{P}_0=2$<br>ㄴ. ${}_7\\mathrm{P}_2=3\\times {}_7\\mathrm{C}_2$<br>ㄷ. ${}_8\\mathrm{C}_5={}_8\\mathrm{C}_3$<br>ㄹ. ${}_5\\mathrm{P}_3=5\\times {}_4\\mathrm{P}_2$</div>",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "ㄱ. ${}_6\\mathrm{C}_0=1$, ${}_5\\mathrm{P}_0=1$이므로 ${}_6\\mathrm{C}_0+{}_5\\mathrm{P}_0=2$이다. (참)\nㄴ. ${}_7\\mathrm{P}_2=7\\times 6=42$이고 $3\\times {}_7\\mathrm{C}_2=3\\times 21=63$이므로 같지 않다. (거짓)\nㄷ. ${}_8\\mathrm{C}_5={}_8\\mathrm{C}_{8-5}={}_8\\mathrm{C}_3$이다. (참)\nㄹ. ${}_5\\mathrm{P}_3=5\\times 4\\times 3=60$이고 $5\\times {}_4\\mathrm{P}_2=5\\times 4\\times 3=60$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ, ㄹ의 $3$개이다.",
    "questionPlan": {
      "reason": "순열과 조합 공식 진위 판별 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기 직접 계산 및 대칭성 확인",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열과 조합의 기본 성질과 값을 직접 계산해 옳은 등식의 개수를 세는 기본 문항이다.",
    "primaryMethod": "각 보기의 순열과 조합 값을 계산하고 조합의 대칭성으로 참거짓을 판별한다.",
    "decisiveStep": "ㄴ에서 ${}_7\\mathrm{P}_2=2!\\times {}_7\\mathrm{C}_2$임을 확인해 거짓임을 가려내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-193",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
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
    "category": "행렬의 연산과 상등",
    "tags": [
      "행렬의 실수배",
      "서로 같은 행렬"
    ],
    "content": "두 행렬 $A=\\begin{pmatrix}2&a\\\\ -1&3\\end{pmatrix}$, $B=\\begin{pmatrix}b&1\\\\ 2&c\\end{pmatrix}$에 대하여 $3A-2B=\\begin{pmatrix}4&7\\\\ -7&5\\end{pmatrix}$일 때, $a+b+c$의 값은? [3점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$3A-2B=\\begin{pmatrix}6-2b&3a-2\\\\ -7&9-2c\\end{pmatrix}=\\begin{pmatrix}4&7\\\\ -7&5\\end{pmatrix}$이므로\n$6-2b=4$에서 $b=1$, $3a-2=7$에서 $a=3$, $9-2c=5$에서 $c=2$이다.\n따라서 $a+b+c=3+1+2=6$이다.",
    "questionPlan": {
      "reason": "2x2 행렬 실수배 및 뺄셈 상등 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "성분별 일차방정식 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬의 실수배와 뺄셈을 계산한 뒤 대응하는 성분을 비교해 미지수를 구하는 기본 문항이다.",
    "primaryMethod": "3A-2B의 각 성분을 구해 우변의 성분과 각각 같다고 놓고 a, b, c를 구한다.",
    "decisiveStep": "대응 성분 $6-2b=4$, $3a-2=7$, $9-2c=5$에서 $a, b, c$를 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-200",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수와 x축의 교점",
    "tags": [
      "이차함수",
      "근과 계수의 관계"
    ],
    "content": "이차함수 $y=x^2-8x+k$의 그래프가 $x$축과 두 점 $(a, 0)$, $(b, 0)$에서 만나고 $a^2+b^2=40$일 때, 실수 $k$의 값은? [3점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$a, b$는 이차방정식 $x^2-8x+k=0$의 두 실근이므로 근과 계수의 관계에 의하여 $a+b=8$, $ab=k$이다.\n$a^2+b^2=(a+b)^2-2ab=64-2k=40$이므로 $2k=24$, 즉 $k=12$이다.\n(이때 판별식 $D/4=16-12=4>0$이므로 서로 다른 두 실근을 갖는다.)",
    "questionPlan": {
      "reason": "이차함수와 x축 교점 및 근과 계수의 관계 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "곱셈 공식 변형으로 k 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x축과의 교점의 x좌표를 이차방정식의 근으로 해석해 근과 계수의 관계로 k를 구하는 기본 문항이다.",
    "primaryMethod": "a+b=8, ab=k를 a^2+b^2=(a+b)^2-2ab=40에 대입해 k=12를 구한다.",
    "decisiveStep": "$64-2k=40$에서 $k=12$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-166",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "이차함수의 그래프와 부등식",
    "tags": [
      "이차부등식",
      "이차함수의 그래프"
    ],
    "content": "아래로 볼록한 이차함수 $y=f(x)$의 그래프와 위로 볼록한 이차함수 $y=g(x)$의 그래프가 $x$좌표가 각각 $-2$, $4$인 두 점에서 만날 때, 이차부등식 $f(x)<g(x)$를 만족시키는 모든 정수 $x$의 값의 합은? [3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$y=f(x)$의 그래프가 $y=g(x)$의 그래프보다 아래쪽에 있는 구간은 두 교점의 $x$좌표 사이인 $-2<x<4$이다.\n이 범위에 속하는 정수 $x$는 $-1, 0, 1, 2, 3$이므로 모든 정수의 합은 $-1+0+1+2+3=5$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "두 포물선의 방향과 교점의 가로좌표를 모두 밝혔다."
    },
    "solutionPlan": {
      "reason": "그래프의 상하 위치 관계로 부등식 해 도출",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선의 그래프 위치 관계로부터 부등식의 해를 읽고 정수해의 합을 구하는 기본 문항이다.",
    "primaryMethod": "f(x)<g(x)의 해가 두 교점 사이인 -2<x<4임을 파악해 정수 -1,0,1,2,3의 합을 구한다.",
    "decisiveStep": "부등식 $f(x)<g(x)$의 해가 $-2<x<4$임을 그래프에서 읽어내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-180",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수의 거듭제곱과 주기성",
    "tags": [
      "복소수",
      "거듭제곱",
      "주기성"
    ],
    "content": "$z=\\dfrac{1+i}{\\sqrt{2}}$일 때, $z+z^3+z^5+\\cdots+z^{41}+z^{43}$의 값은? (단, $i=\\sqrt{-1}$) [3.5점]",
    "choices": [
      "$-\\sqrt{2}$",
      "$\\sqrt{2}$",
      "$-\\sqrt{2}i$",
      "$\\sqrt{2}i$",
      "$0$"
    ],
    "answer": "④",
    "solution": "$z^2=\\dfrac{(1+i)^2}{2}=\\dfrac{2i}{2}=i$이므로 $z^4=i^2=-1$, $z^6=-i$, $z^8=1$이다.\n따라서 연속한 네 홀수 제곱의 합은 $z+z^3+z^5+z^7=z(1+i-1-i)=0$이고, 주기가 $8$이다.\n$z^1$부터 $z^{43}$까지 항의 개수는 $22$개이고 $22=4\\times 5+2$이므로 남는 항은\n$z^{41}+z^{43}=z+z^3=z(1+i)=\\dfrac{1+i}{\\sqrt{2}}(1+i)=\\dfrac{2i}{\\sqrt{2}}=\\sqrt{2}i$이다.",
    "questionPlan": {
      "reason": "복소수 거듭제곱 주기성 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "z^2=i 주기성 이용",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "z^2=i로부터 4항 단위로 합이 0이 되는 주기성을 찾아 홀수 차수 22개 항의 합을 구하는 확인 문항이다.",
    "primaryMethod": "z^2=i로 연속 4항의 합이 0임을 보인 뒤 22=4×5+2에 의해 z+z^3을 계산한다.",
    "decisiveStep": "$z+z^3+z^5+z^7=0$과 항의 개수 $22=4\\times 5+2$를 파악하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-158",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식의 판별식",
    "tags": [
      "판별식",
      "허근",
      "중근"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-4x+a+3=0$은 서로 다른 두 허근을 갖고, $x$에 대한 이차방정식 $x^2+2ax+2a+8=0$은 중근을 갖도록 하는 실수 $a$의 값은? [3.5점]",
    "choices": [
      "$-2$",
      "$1$",
      "$4$",
      "$5$",
      "$8$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2-4x+a+3=0$이 서로 다른 두 허근을 가지므로 판별식 $D_1$에 대하여\n$\\dfrac{D_1}{4}=(-2)^2-(a+3)=1-a<0 \\implies a>1$이다.\n또 $x^2+2ax+2a+8=0$이 중근을 가지므로 판별식 $D_2$에 대하여\n$\\dfrac{D_2}{4}=a^2-(2a+8)=a^2-2a-8=(a-4)(a+2)=0 \\implies a=4$ 또는 $a=-2$이다.\n$a>1$을 만족시키는 값은 $a=4$이다.",
    "questionPlan": {
      "reason": "두 이차방정식 판별식 연립 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "판별식 부등식 및 방정식 풀이",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식의 판별식 조건을 각각 세워 공통으로 만족시키는 실수 a를 구하는 확인 문항이다.",
    "primaryMethod": "첫째 방정식에서 D1/4<0으로 a>1을 구하고, 둘째 방정식에서 D2/4=0의 두 해 중 a=4를 택한다.",
    "decisiveStep": "$(a-4)(a+2)=0$의 해 중 $a>1$에 맞는 $a=4$를 고르는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-161",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.6,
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
    "category": "제한 범위 이차함수의 최대최소",
    "tags": [
      "이차함수의 최솟값",
      "대칭축 분류"
    ],
    "content": "$0\\le x\\le 2$에서 이차함수 $f(x)=x^2-2ax+2a^2-3a$의 최솟값이 $-2$일 때, 모든 실수 $a$의 값의 합은? [3.6점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$f(x)=(x-a)^2+a^2-3a$이므로 대칭축은 $x=a$이다.\n(i) $a<0$일 때, 최솟값은 $f(0)=2a^2-3a=-2$, 즉 $2a^2-3a+2=0$이다. 판별식 $D=9-16=-7<0$이므로 실근이 없다.\n(ii) $0\\le a\\le 2$일 때, 최솟값은 $f(a)=a^2-3a=-2$, 즉 $(a-1)(a-2)=0$이므로 $a=1$ 또는 $a=2$이다. 두 값 모두 $0\\le a\\le 2$를 만족한다.\n(iii) $a>2$일 때, 최솟값은 $f(2)=2a^2-7a+4=-2$, 즉 $2a^2-7a+6=(2a-3)(a-2)=0$이므로 $a=\\dfrac{3}{2}$ 또는 $a=2$인데 모두 $a>2$에 속하지 않는다.\n따라서 구하는 모든 실수 $a$의 값의 합은 $1+2=3$이다.",
    "questionPlan": {
      "reason": "축의 위치에 따른 제한 범위 최솟값 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "축 구간 3분류 및 범위 적합성 판정",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 x=a의 위치를 구간 [0, 2] 기준으로 3가지로 나누어 최솟값이 -2가 되는 실수 a를 모두 판별하는 문항이다.",
    "primaryMethod": "표준형 f(x)=(x-a)^2+a^2-3a에서 a<0, 0<=a<=2, a>2로 나누어 방정식을 풀고 범위 조건을 확인한다.",
    "decisiveStep": "각 구간에서 얻은 $a$의 값이 해당 축 범위에 속하는지 검증하여 $a=1, 2$만 남기는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE",
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.6,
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
    "category": "약수의 개수와 곱의 법칙",
    "tags": [
      "소인수분해",
      "약수의 개수"
    ],
    "content": "$1800$의 양의 약수 중에서 $10$의 배수이지만 $3$의 배수는 아닌 수의 개수는? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$1800=2^3\\times 3^2\\times 5^2$이다.\n$10=2\\times 5$의 배수이면서 $3$의 배수가 아니려면 $2$의 지수는 $1, 2, 3$ 중 하나($3$가지), $3$의 지수는 $0$($1$가지), $5$의 지수는 $1, 2$ 중 하나($2$가지)여야 한다.\n따라서 구하는 약수의 개수는 $3\\times 1\\times 2=6$이다.",
    "questionPlan": {
      "reason": "소인수분해 기반 특정 배수 약수 개수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소인수 지수 선택 곱의 법칙",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1800을 소인수분해하고 10의 배수이면서 3의 배수가 아닌 지수 조건을 곱의 법칙으로 세는 확인 문항이다.",
    "primaryMethod": "1800=2^3×3^2×5^2에서 2의 지수(3가지), 3의 지수(1가지), 5의 지수(2가지)를 곱한다.",
    "decisiveStep": "$3$의 배수가 아니므로 $3$의 지수를 $0$으로 고정하고 $2, 5$의 지수를 $1$ 이상으로 잡는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-187",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.7,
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
    "category": "합의 법칙과 곱의 법칙",
    "tags": [
      "계단 오르기",
      "합의 법칙"
    ],
    "content": "출발 지점에서 도착 지점까지 총 $9$칸을 건너야 하는 징검다리가 있다. 한 번에 $1$칸 또는 $2$칸을 건널 수 있다고 할 때, 출발 지점에서 $5$칸 떨어진 위치의 돌은 밟지 않고 도착 지점까지 가는 방법의 수는? [3.7점]",
    "choices": [
      "$10$",
      "$12$",
      "$13$",
      "$15$",
      "$18$"
    ],
    "answer": "④",
    "solution": "$k$칸 떨어진 돌까지 가는 방법의 수를 $a_k$라 하자.\n$a_0=1$, $a_1=1$, $a_2=1+1=2$, $a_3=1+2=3$, $a_4=2+3=5$이다.\n$5$칸 떨어진 돌은 밟지 않으므로 $a_5=0$이다.\n따라서 $a_6=a_4+a_5=5+0=5$, $a_7=a_5+a_6=0+5=5$, $a_8=a_6+a_7=5+5=10$, $a_9=a_7+a_8=5+10=15$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "전체 거리와 이동 가능한 칸 수, 밟지 않는 돌의 위치가 주어졌다."
    },
    "solutionPlan": {
      "reason": "합의 법칙 점화식 순차 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5칸째 돌을 금기 지점으로 두고 합의 법칙을 순차 적용해 9칸째 도착 방법의 수를 구하는 확인 문항이다.",
    "primaryMethod": "a_k=a_{k-1}+a_{k-2} 점화식에 a_5=0 조건을 반영해 a_9=15까지 순차 계산한다.",
    "decisiveStep": "$5$칸째 돌을 밟지 않으므로 $a_5=0$으로 두고 $a_6=a_4=5$로 이어가는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EXCLUSION"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-186",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.7,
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
    "category": "연립이차부등식",
    "tags": [
      "연립이차부등식",
      "정수해 개수"
    ],
    "content": "$x$에 대한 연립부등식 $\\begin{cases}x^2-(a+1)x+a\\le 0\\\\ x^2-8x+12\\le 0\\end{cases}$을 만족시키는 정수 $x$가 오직 $2$개 존재하도록 하는 양수 $a$의 값의 범위가 $p\\le a<q$일 때, $p+q$의 값은? [3.7점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "첫째 부등식은 $(x-1)(x-a)\\le 0$이고, 둘째 부등식은 $(x-2)(x-6)\\le 0$이므로 해는 $2\\le x\\le 6$이다.\n만약 $0<a<2$이면 첫째 부등식의 해는 $x\\le 1$ 또는 $1\\le x\\le a<2$이므로 $2\\le x\\le 6$과의 공통부분이 없다.\n$a\\ge 2$이면 첫째 부등식의 해는 $1\\le x\\le a$이므로 공통부분은 $2\\le x\\le \\min(a, 6)$이다.\n이를 만족시키는 정수 $x$가 오직 $2$개($x=2, 3$)이려면 $3\\le a<4$이어야 한다.\n따라서 $p=3$, $q=4$이므로 $p+q=7$이다.",
    "questionPlan": {
      "reason": "연립이차부등식 정수해 조건 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수분해 후 공통 구간 경계 판별",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차부등식을 인수분해하여 교집합의 정수해가 2개뿐이도록 매개변수 a의 경계를 정하는 문항이다.",
    "primaryMethod": "(x-1)(x-a)<=0과 2<=x<=6의 공통부분이 2<=x<=a가 될 때 정수해 2, 3만 포함하도록 3<=a<4를 얻는다.",
    "decisiveStep": "등호 포함 여부를 따져 $3\\le a<4$를 정확히 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.8,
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
    "category": "조건이 있는 순열",
    "tags": [
      "순열",
      "이웃하지 않는 조건",
      "순서 지정"
    ],
    "content": "연극 $1$팀, 마술 $2$팀, 합창 $2$팀의 서로 다른 $5$개 공연팀의 순서를 정하려고 한다. 마술 공연 $2$팀은 모두 연극 공연 후에 오고, 합창 공연 $2$팀은 서로 이웃하지 않도록 순서를 정하는 경우의 수는? [3.8점]",
    "choices": [
      "$24$",
      "$18$",
      "$30$",
      "$36$",
      "$48$"
    ],
    "answer": "①",
    "solution": "먼저 연극 $1$팀과 마술 $2$팀을 나열할 때 마술 $2$팀이 모두 연극 뒤에 와야 하므로 연극 팀이 맨 앞에 오고 마술 $2$팀이 뒤에 나열되는 경우의 수는 $2!=2$이다.\n이 $3$개 팀의 사이와 양 끝의 $4$개 자리에 합창 $2$팀을 서로 이웃하지 않게 배치하는 경우의 수는 ${}_4\\mathrm{P}_2=4\\times 3=12$이다.\n따라서 구하는 경우의 수는 $2\\times 12=24$이다.",
    "questionPlan": {
      "reason": "순서 지정 및 비인접 순열 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "연극-마술 선배열 후 합창 사이 배치",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순서가 제한된 팀들을 먼저 배열하고 이웃하지 않는 팀들을 빈 자리에 끼워 넣는 순열 문항이다.",
    "primaryMethod": "연극-마술(2!가지)을 먼저 배열한 뒤 생긴 4개의 자리에 합창 2팀을 4P2가지로 배치한다.",
    "decisiveStep": "연극과 마술 $3$팀을 먼저 배열하고 양 끝 포함 $4$자리에 ${}_4\\mathrm{P}_2$로 합창 $2$팀을 넣는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-189",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "두 이차함수의 차와 부등식",
    "tags": [
      "이차부등식",
      "차함수"
    ],
    "content": "최고차항의 계수가 각각 $a$, $1$ ($a>1$)인 두 이차함수 $f(x)$, $g(x)$에 대하여 이차부등식 $f(x)\\le g(x)$의 해가 $-2\\le x\\le 4$이고 $g(1)-f(1)=27$일 때, $f(5)-g(5)$의 값은? [3.9점]",
    "choices": [
      "$18$",
      "$21$",
      "$24$",
      "$27$",
      "$30$"
    ],
    "answer": "②",
    "solution": "$f(x)-g(x)$는 최고차항의 계수가 $a-1>0$인 이차식이고, $f(x)-g(x)\\le 0$의 해가 $-2\\le x\\le 4$이므로\n$f(x)-g(x)=(a-1)(x+2)(x-4)$이다.\n$g(1)-f(1)=27$에서 $f(1)-g(1)=-27$이므로\n$(a-1)(1+2)(1-4)=-9(a-1)=-27 \\implies a-1=3$이다.\n따라서 $f(5)-g(5)=3\\times (5+2)(5-4)=21$이다.",
    "questionPlan": {
      "reason": "해가 주어진 두 이차함수의 차함수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "인수정리 기반 차함수 식 설정",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(x)-g(x)를 인수분해 형태로 세우고 주어진 함숫값 차로 최고차항의 계수를 결정하는 문항이다.",
    "primaryMethod": "f(x)-g(x)=(a-1)(x+2)(x-4)로 두고 x=1을 대입해 a-1=3을 구한 뒤 x=5를 대입한다.",
    "decisiveStep": "$f(x)-g(x)=(a-1)(x+2)(x-4)$로 식을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY_SOLUTION"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-180",
    "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
    "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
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
    "category": "자릿수 조건과 경우의 수",
    "tags": [
      "조합",
      "자릿수 조건",
      "합의 법칙"
    ],
    "content": "$0$부터 $6$까지의 정수가 하나씩 적혀 있는 $7$개의 공이 들어 있는 상자에서 공을 한 개 꺼내어 적힌 수를 확인한 후 다시 넣는 과정을 $5$번 반복하여 다섯 자리 자연수 $a_1a_2a_3a_4a_5$를 만들려고 한다. ($a_i$는 $i$번째에 꺼낸 공에 적힌 수) 이때 $a_1>0$이고, $a_1<a_2<a_3$이며 $a_3>a_4>a_5$를 만족시키는 다섯 자리 자연수의 개수는? [4점]",
    "choices": [
      "$180$",
      "$195$",
      "$210$",
      "$225$",
      "$231$"
    ],
    "answer": "⑤",
    "solution": "$a_1\\ge 1$이고 $a_1<a_2<a_3\\le 6$이므로 $a_3$으로 가능한 값은 $3, 4, 5, 6$이다.\n$a_3=k$일 때 $(a_1, a_2)$는 $\\{1, 2, \\dots, k-1\\}$에서 서로 다른 $2$개를 택하는 경우의 수 ${}_{k-1}\\mathrm{C}_2$가지이고, $(a_4, a_5)$는 $\\{0, 1, \\dots, k-1\\}$에서 서로 다른 $2$개를 택하는 경우의 수 ${}_k\\mathrm{C}_2$가지이다.\n각 $k$에 대하여 계산하면\n- $k=3$: ${}_2\\mathrm{C}_2\\times {}_3\\mathrm{C}_2=1\\times 3=3$\n- $k=4$: ${}_3\\mathrm{C}_2\\times {}_4\\mathrm{C}_2=3\\times 6=18$\n- $k=5$: ${}_4\\mathrm{C}_2\\times {}_5\\mathrm{C}_2=6\\times 10=60$\n- $k=6$: ${}_5\\mathrm{C}_2\\times {}_6\\mathrm{C}_2=10\\times 15=150$\n따라서 구하는 자연수의 개수는 $3+18+60+150=231$이다.",
    "questionPlan": {
      "reason": "중앙 자릿수 기준 대소 조건 경우의 수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a3 값 분류 후 조합의 곱 합산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가장 큰 수 a3를 기준으로 경우를 나누고 왼쪽은 0 제외, 오른쪽은 0 포함 조합으로 세는 문항이다.",
    "primaryMethod": "a3=k(3,4,5,6)으로 분류해 (k-1)C2 × kC2를 각각 구한 뒤 모두 더한다.",
    "decisiveStep": "$a_1>0$ 때문에 왼쪽 쌍은 ${}_{k-1}\\mathrm{C}_2$, 오른쪽 쌍은 $0$을 포함해 ${}_k\\mathrm{C}_2$임을 구분하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LEADING_NONZERO"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-187",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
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
    "category": "경우분류와 자릿수 경우의 수",
    "tags": [
      "합의 법칙",
      "곱의 법칙",
      "세 자리 짝수"
    ],
    "content": "다음 조건을 만족시키는 세 정수 $a, b, c$에 대하여 일의 자리의 수가 $a$, 십의 자리의 수가 $b$, 백의 자리의 수가 $c$인 세 자리 짝수의 개수는? [4.1점]<br><div class='note-box'>(가) $(a-b)(b-c)(c-a)\\ne 0$<br>(나) $1\\le a\\le 4$, $0\\le b\\le 4$, $2\\le c\\le 6$</div>",
    "choices": [
      "$24$",
      "$26$",
      "$28$",
      "$30$",
      "$32$"
    ],
    "answer": "③",
    "solution": "세 자리 짝수이므로 일의 자리의 수 $a$는 $2$ 또는 $4$이다 ($2$가지).\n조건 (가)에 의해 $a, b, c$는 서로 다르다. 각 $a\\in\\{2, 4\\}$에 대하여 $b$의 값에 따라 경우를 나누자.\n(i) $b\\in\\{0, 1\\}$일 때 ($2$가지): $b$는 $c$의 범위 $\\{2, 3, 4, 5, 6\\}$에 속하지 않으므로 $c$는 $a$만 제외하여 $5-1=4$가지이다. 따라서 $2\\times 4=8$가지이다.\n(ii) $b\\in\\{2, 3, 4\\}\\setminus\\{a\\}$일 때 ($2$가지): $b$가 $c$의 범위에 속하므로 $c$는 $a, b$를 모두 제외하여 $5-2=3$가지이다. 따라서 $2\\times 3=6$가지이다.\n각 $a$마다 $8+6=14$가지이므로 전체 개수는 $2\\times 14=28$이다.",
    "questionPlan": {
      "reason": "범위가 다른 세 자릿수 서로 다름 조건 경우의 수 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "짝수 조건 및 범위 겹침 여부 분류",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일의 자리 짝수 조건과 b가 c의 범위에 속하는지 여부에 따라 경우를 나누어 세는 문항이다.",
    "primaryMethod": "a in {2,4}로 고정한 뒤 b가 {0,1}인지 {2,3,4}-{a}인지로 나누어 c의 개수를 곱한다.",
    "decisiveStep": "$b$의 값이 $c$의 범위 $\\{2, 3, 4, 5, 6\\}$과 겹치는지에 따라 $c$의 선택지가 $4$개 또는 $3$개로 갈림을 분류하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_EVEN_NUMBER",
      "COND_DISTINCT"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-186",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 곱셈 성질과 진위 판별",
    "tags": [
      "행렬의 곱셈",
      "반례",
      "영인자"
    ],
    "content": "이차 정사각행렬 $A, B, C$와 단위행렬 $E$, 영행렬 $O$에 대하여 다음 &lt;보기&gt; 중 항상 옳은 것의 개수는? [4.1점]<br><div class='note-box'>ㄱ. $AB=O$이면 $A=O$ 또는 $B=O$이다.<br>ㄴ. $A^2-E=O$이면 $(A-E)(A+E)=O$이다.<br>ㄷ. $AB=AC$이고 $A\\ne O$이면 $B=C$이다.<br>ㄹ. $AB=BA$이면 $(A-B)^2=A^2-2AB+B^2$이다.<br>ㅁ. $A^2=A$이면 $A=O$ 또는 $A=E$이다.</div>",
    "choices": [
      "$2$",
      "$0$",
      "$1$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "ㄱ. $A=\\begin{pmatrix}1&0\\\\ 0&0\\end{pmatrix}$, $B=\\begin{pmatrix}0&0\\\\ 0&1\\end{pmatrix}$이면 $AB=O$이지만 $A\\ne O$이고 $B\\ne O$이다. (거짓)\nㄴ. 단위행렬 $E$는 모든 이차 정사각행렬과 교환법칙이 성립하므로 $(A-E)(A+E)=A^2-E=O$이다. (참)\nㄷ. $A(B-C)=O$에서 $A\\ne O$이더라도 $B-C\\ne O$일 수 있다. (거짓)\nㄹ. $AB=BA$이므로 $(A-B)^2=A^2-AB-BA+B^2=A^2-2AB+B^2$이다. (참)\nㅁ. $A=\\begin{pmatrix}1&0\\\\ 0&0\\end{pmatrix}$이면 $A^2=A$이지만 $A\\ne O$이고 $A\\ne E$이다. (거짓)\n따라서 항상 옳은 것은 ㄴ, ㄹ의 $2$개이다.",
    "questionPlan": {
      "reason": "행렬 곱셈 성질 진위 판별 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교환법칙 성립 여부 및 반례 제시",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "영인자, 소거법칙 불성립, 멱등행렬 반례 등 행렬 곱셈의 핵심 함정을 종합 판별하는 심화 문항이다.",
    "primaryMethod": "단위행렬과 교환법칙이 성립하는 경우(ㄴ)와 AB=BA가 주어진 경우(ㄹ)만 참이고 영인자 반례(ㄱ,ㄷ,ㅁ)는 거짓임을 판별한다.",
    "decisiveStep": "ㄱ, ㄷ, ㅁ 모두 영인자 반례 $\\begin{pmatrix}1&0\\\\ 0&0\\end{pmatrix}$ 등으로 거짓임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-202",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_APPLICATION",
    "conceptClusterKey": "H22-C-09-MATRIX_APPLICATION",
    "category": "행렬의 곱셈과 항등식",
    "tags": [
      "행렬의 곱셈",
      "곱셈 공식",
      "교환법칙"
    ],
    "content": "두 이차 정사각행렬 $A, B$에 대하여 $A+B=3E$, $A^3+B^3=\\begin{pmatrix}9&9\\\\ -27&18\\end{pmatrix}$일 때, 행렬 $AB$의 모든 성분의 합은? (단, $E$는 단위행렬이다.) [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$A+B=3E$에서 $B=3E-A$이므로 $AB=A(3E-A)=3A-A^2=(3E-A)A=BA$이다.\n즉 $A$와 $B$는 교환법칙이 성립하므로 곱셈 공식\n$A^3+B^3=(A+B)^3-3AB(A+B)$가 성립한다.\n$A+B=3E$를 대입하면 $A^3+B^3=27E-9AB$이므로\n$9AB=27E-\\begin{pmatrix}9&9\\\\ -27&18\\end{pmatrix}=\\begin{pmatrix}18&-9\\\\ 27&9\\end{pmatrix}$이다.\n따라서 $AB=\\begin{pmatrix}2&-1\\\\ 3&1\\end{pmatrix}$이고, 모든 성분의 합은 $2+(-1)+3+1=5$이다.",
    "questionPlan": {
      "reason": "행렬 세제곱 합 항등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "교환법칙 증명 후 곱셈공식 적용",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "A+B=3E로부터 AB=BA가 성립함을 확인하고 세제곱 곱셈 공식을 적용해 행렬 AB를 구하는 심화 문항이다.",
    "primaryMethod": "B=3E-A로 AB=BA를 확인한 뒤 A^3+B^3=27E-9AB에 대입해 AB를 구한다.",
    "decisiveStep": "$A+B=3E$에서 $AB=BA$임을 이끌어 $A^3+B^3=(A+B)^3-3AB(A+B)$를 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-202",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차함수의 최대최소와 접선",
    "tags": [
      "이차함수",
      "접선",
      "최대최소"
    ],
    "content": "두 이차함수 $f(x), g(x)$가 다음 조건을 만족시킨다. (단, 두 그래프의 꼭짓점의 $x$좌표는 모두 정수이다.) [4.3점]<br><div class='note-box'>(가) 모든 실수 $x$에 대하여 $f(x)\\le 0\\le g(x)$이다.<br>(나) $k-3\\le x\\le k+3$의 범위에서 함수 $f(x)$의 최댓값과 함수 $g(x)$의 최솟값이 모두 $0$이 되도록 하는 정수 $k$의 값은 $-2, -1, 0, 1$뿐이다.<br>(다) 직선 $y=2x$는 두 이차함수 $y=f(x)$, $y=g(x)$의 그래프에 모두 접한다.</div>$f(3)+g(2)$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "조건 (가)와 (나)에 의해 $f(x)=-a(x-p)^2$ ($a>0$), $g(x)=b(x-q)^2$ ($b>0$) 꼴이고, 구간 $[k-3, k+3]$이 $p$와 $q$를 모두 포함하는 정수 $k$가 $-2, -1, 0, 1$뿐이어야 한다.\n$|k-p|\\le 3$과 $|k-q|\\le 3$을 동시에 만족시키는 정수 $k$가 $-2\\le k\\le 1$뿐이려면 $\\{p, q\\}=\\{-2, 1\\}$이어야 한다.\n이제 조건 (다)에서 직선 $y=2x$와 접하려면 판별식이 $0$이어야 한다.\n- 만약 $p=-2$이면 $-a(x+2)^2=2x$, 즉 $ax^2+(4a+2)x+4a=0$의 판별식 $D/4=(2a+1)^2-4a^2=4a+1=0$에서 $a=-\\dfrac{1}{4}<0$이므로 $a>0$에 모순이다.\n- 따라서 $p=1$, $q=-2$이다.\n$-a(x-1)^2=2x$, 즉 $ax^2-(2a-2)x+a=0$에서 $D/4=(a-1)^2-a^2=-2a+1=0 \\implies a=\\dfrac{1}{2}$이다.\n$b(x+2)^2=2x$, 즉 $bx^2+(4b-2)x+4b=0$에서 $D/4=(2b-1)^2-4b^2=-4b+1=0 \\implies b=\\dfrac{1}{4}$이다.\n그러므로 $f(x)=-\\dfrac{1}{2}(x-1)^2$, $g(x)=\\dfrac{1}{4}(x+2)^2$이고,\n$f(3)+g(2)=-\\dfrac{1}{2}(3-1)^2+\\dfrac{1}{4}(2+2)^2=-2+4=2$이다.",
    "questionPlan": {
      "reason": "제한 구간 극값 조건과 공통 접선 결합 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "꼭짓점 위치 결정 후 판별식=0으로 계수 산출",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 조건으로 두 포물선의 꼭짓점 집합 {-2, 1}을 찾고 접선의 기울기 부호로 꼭짓점을 배정해 함수를 확정하는 심화 문항이다.",
    "primaryMethod": "조건 (가)(나)로 꼭짓점 집합이 {-2,1}임을 구하고, y=2x와 접할 때 a>0, b>0 조건으로 p=1, q=-2를 확정한다.",
    "decisiveStep": "$p=-2$일 때 $a=-1/4<0$이 되어 모순이므로 $p=1, q=-2$로 결정하는 단계",
    "crossConceptKeys": [
      "CC_INEQUALITY_INTERSECTION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_TANGENCY"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-169",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 3,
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
    "category": "행렬의 일차방정식",
    "tags": [
      "행렬의 덧셈과 뺄셈",
      "행렬 방정식"
    ],
    "content": "<strong>단답형 1. [3점]</strong><br>두 행렬 $A=\\begin{pmatrix}4\\\\ -2\\end{pmatrix}$, $B=\\begin{pmatrix}-2\\\\ 7\\end{pmatrix}$에 대하여 등식 $A+3X=B$를 만족시키는 행렬 $X$를 구하시오.",
    "choices": [],
    "answer": "$\\begin{pmatrix}-2\\\\ 3\\end{pmatrix}$",
    "solution": "$3X=B-A=\\begin{pmatrix}-2\\\\ 7\\end{pmatrix}-\\begin{pmatrix}4\\\\ -2\\end{pmatrix}=\\begin{pmatrix}-6\\\\ 9\\end{pmatrix}$이므로\n양변에 $\\dfrac{1}{3}$을 곱하면 $X=\\begin{pmatrix}-2\\\\ 3\\end{pmatrix}$이다.",
    "questionPlan": {
      "reason": "2x1 행렬 일차방정식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이항 및 실수배 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "행렬의 덧셈과 실수배 성질을 이용해 일차방정식 A+3X=B를 푸는 기본 단답형 문항이다.",
    "primaryMethod": "3X=B-A를 계산한 뒤 1/3을 실수배하여 행렬 X를 구한다.",
    "decisiveStep": "$3X=\\begin{pmatrix}-6\\\\ 9\\end{pmatrix}$에서 각 성분을 $3$으로 나누는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-200",
    "problemTypeKey": "PT_H1_MATRIX_BASIC_OPERATION",
    "templateKey": "TPL_H1_MATRIX_BASIC_DIRECT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "음수의 제곱근 계산",
    "tags": [
      "음수의 제곱근",
      "복소수의 연산"
    ],
    "content": "<strong>단답형 2. [4점]</strong><br>다음 두 식의 값을 각각 $a+bi$ ($a, b$는 실수) 꼴로 나타내시오. (단, $i=\\sqrt{-1}$)<br>1) $\\sqrt{-3}\\sqrt{-12}+\\dfrac{\\sqrt{45}}{\\sqrt{-5}}$ [2점]<br>2) $\\dfrac{\\sqrt{-18}}{\\sqrt{-2}}-\\sqrt{4}\\sqrt{-9}$ [2점]",
    "choices": [],
    "answer": "1) $-6-3i$, 2) $3-6i$",
    "solution": "1) $\\sqrt{-3}\\sqrt{-12}=-\\sqrt{36}=-6$이고, $\\dfrac{\\sqrt{45}}{\\sqrt{-5}}=-\\sqrt{\\dfrac{45}{-5}}=-\\sqrt{-9}=-3i$이므로\n$\\sqrt{-3}\\sqrt{-12}+\\dfrac{\\sqrt{45}}{\\sqrt{-5}}=-6-3i$이다.\n2) $\\dfrac{\\sqrt{-18}}{\\sqrt{-2}}=\\sqrt{\\dfrac{-18}{-2}}=\\sqrt{9}=3$이고, $\\sqrt{4}\\sqrt{-9}=2\\times 3i=6i$이므로\n$\\dfrac{\\sqrt{-18}}{\\sqrt{-2}}-\\sqrt{4}\\sqrt{-9}=3-6i$이다.",
    "questionPlan": {
      "reason": "음수의 제곱근 곱셈과 나눗셈 부호 규칙 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "음수 제곱근 성질 적용 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 곱셈·나눗셈 시 마이너스 부호가 붙는 경우와 붙지 않는 경우를 구별해 계산하는 문항이다.",
    "primaryMethod": "√a√b=-√(ab)(a<0,b<0)와 √a/√b=-√(a/b)(a>0,b<0) 성질을 적용해 a+bi 꼴로 정리한다.",
    "decisiveStep": "분모만 음수일 때 $-\\sqrt{-9}=-3i$, 분자·분모가 모두 음수일 때 $+\\sqrt{9}=3$으로 처리하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-156",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 3,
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
    "category": "삼차방정식의 켤레근과 계수",
    "tags": [
      "삼차방정식",
      "켤레복소수",
      "근과 계수의 관계"
    ],
    "content": "<strong>단답형 3. [3점]</strong><br>삼차방정식 $x^3+ax^2+bx+20=0$의 한 근이 $1-2i$일 때, 실수 $a, b$에 대하여 $a+b$의 값과 나머지 두 근을 구하시오. (단, $i=\\sqrt{-1}$)",
    "choices": [],
    "answer": "$a+b=-1$, 나머지 두 근: $1+2i, -4$",
    "solution": "계수가 모두 실수이므로 한 근이 $1-2i$이면 켤레복소수 $1+2i$도 근이다.\n나머지 한 근을 $\\alpha$라 하면 삼차방정식의 근과 계수의 관계에 의하여 세 근의 곱은\n$(1-2i)(1+2i)\\alpha=5\\alpha=-20 \\implies \\alpha=-4$이다.\n세 근의 합은 $(1-2i)+(1+2i)+(-4)=-2=-a$이므로 $a=2$이고,\n두 근끼리의 곱의 합은 $(1-2i)(1+2i)+(1-2i)(-4)+(1+2i)(-4)=5-8=-3=b$이므로 $b=-3$이다.\n따라서 $a+b=-1$이고, 나머지 두 근은 $1+2i, -4$이다.",
    "questionPlan": {
      "reason": "실계수 삼차방정식 켤레근 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근과 계수의 관계로 세 번째 근 및 계수 도출",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 계수 조건에서 켤레근을 찾고 세 근의 곱이 -20임을 이용해 나머지 근과 계수를 구하는 문항이다.",
    "primaryMethod": "켤레근 1+2i를 찾고 세 근의 곱 5α=-20에서 α=-4를 구한 뒤 a, b를 계산한다.",
    "decisiveStep": "$(1-2i)(1+2i)\\alpha=-20$에서 나머지 한 실근 $\\alpha=-4$를 구하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-176",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "절댓값 기호를 포함한 부등식",
    "tags": [
      "절댓값 부등식",
      "구간 나누기"
    ],
    "content": "<strong>단답형 4. [4점]</strong><br>부등식 $2|x-1|+|x+3|<8$의 해가 $a<x<b$일 때, $b-a$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{16}{3}$",
    "solution": "절댓값 안이 $0$이 되는 $x=-3, 1$을 기준으로 구간을 나누어 푼다.\n(i) $x<-3$일 때: $-2(x-1)-(x+3)<8 \\implies -3x-1<8 \\implies x>-3$이므로 해가 없다.\n(ii) $-3\\le x<1$일 때: $-2(x-1)+(x+3)<8 \\implies -x+5<8 \\implies x>-3$이므로 $-3<x<1$이다.\n(iii) $x\\ge 1$일 때: $2(x-1)+(x+3)<8 \\implies 3x+1<8 \\implies x<\\dfrac{7}{3}$이므로 $1\\le x<\\dfrac{7}{3}$이다.\n(i)~(iii)을 합하면 $-3<x<\\dfrac{7}{3}$이므로 $a=-3$, $b=\\dfrac{7}{3}$이다.\n따라서 $b-a=\\dfrac{7}{3}-(-3)=\\dfrac{16}{3}$이다.",
    "questionPlan": {
      "reason": "절댓값 기호 2개 포함 일차부등식 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3개 구간 분류 후 합집합 도출",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 두 개 포함된 부등식을 구간을 3개로 나누어 풀고 해의 구간 길이를 구하는 문항이다.",
    "primaryMethod": "x=-3, 1을 경계로 3구간으로 나누어 각각 부등식을 푼 뒤 해를 합쳐 -3<x<7/3을 얻는다.",
    "decisiveStep": "각 구간에서 얻은 해와 해당 구간 조건의 교집합을 구해 합치는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-178",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_INTERVAL"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-SYSTEM",
    "conceptClusterKey": "H22-C-06-SYSTEM",
    "category": "연립일차부등식의 정수해",
    "tags": [
      "연립일차부등식",
      "정수해"
    ],
    "content": "<strong>서술형 1. [5점]</strong><br>연립부등식 $3x+2\\le 4x<2x+a+2$를 만족시키는 정수 $x$가 $4$개가 되도록 하는 실수 $a$의 값의 범위를 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$8<a\\le 10$",
    "solution": "주어진 부등식을 연립부등식으로 나누어 풀면\n(1) $3x+2\\le 4x \\implies x\\ge 2$\n(2) $4x<2x+a+2 \\implies 2x<a+2 \\implies x<\\dfrac{a+2}{2}$\n이므로 공통해는 $2\\le x<\\dfrac{a+2}{2}$이다.\n이를 만족시키는 정수 $x$가 $4$개이려면 그 정수는 $2, 3, 4, 5$이어야 하므로\n$5<\\dfrac{a+2}{2}\\le 6$\n양변에 $2$를 곱하면 $10<a+2\\le 12$이므로 구하는 $a$의 값의 범위는 $8<a\\le 10$이다.",
    "questionPlan": {
      "reason": "연립일차부등식 정수해 개수 조건 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 분리 후 수직선 경계 등호 판정",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "A<=B<C 꼴 부등식을 연립해 정수해 4개(2,3,4,5)가 포함되는 경계 조건을 서술하는 문항이다.",
    "primaryMethod": "2<=x<(a+2)/2에서 정수해가 2,3,4,5가 되도록 5<(a+2)/2<=6을 세워 8<a<=10을 구한다.",
    "decisiveStep": "상한 $\\dfrac{a+2}{2}$가 $5$보다 크고 $6$ 이하일 때 정수가 정확히 $4$개임을 등호까지 판별하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_REAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-179",
    "problemTypeKey": "PT_H1_LINEAR_SYSTEM_INEQUALITY",
    "templateKey": "TPL_H1_LINEAR_INEQUALITY_PARAMETER_INTEGER"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "차함수의 최대와 최소",
    "tags": [
      "차함수",
      "이차함수의 최대최소"
    ],
    "content": "<strong>서술형 2. [5점]</strong><br>아래로 볼록한 이차함수 $y=f(x)$의 그래프와 직선 $y=g(x)$가 만나는 두 점의 $x$좌표는 $-1$, $4$이다. $h(x)=f(x)-g(x)$라 할 때, $0\\le x\\le 5$에서 함수 $h(x)$의 최댓값이 $12$일 때, $0\\le x\\le 5$에서 함수 $h(x)$의 최솟값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$-\\dfrac{25}{2}$",
    "solution": "이차함수 $y=f(x)$의 그래프가 아래로 볼록하므로 $f(x)$의 이차항의 계수 $a$는 $a>0$이다.\n$h(x)=f(x)-g(x)=0$의 두 실근이 $-1, 4$이므로 $h(x)=a(x+1)(x-4)=a\\left(x-\\dfrac{3}{2}\\right)^2-\\dfrac{25}{4}a$이다.\n구간 $0\\le x\\le 5$에서 대칭축 $x=\\dfrac{3}{2}$으로부터 가장 먼 끝점은 $x=5$이므로 최댓값은\n$h(5)=a(5+1)(5-4)=6a=12 \\implies a=2$이다.\n따라서 $0\\le x\\le 5$에서 $h(x)$의 최솟값은 $x=\\dfrac{3}{2}$일 때 $h\\left(\\dfrac{3}{2}\\right)=-\\dfrac{25}{4}\\times 2=-\\dfrac{25}{2}$이다.",
    "questionPlan": {
      "mode": "EXEMPT",
      "reason": "포물선의 방향과 직선과의 두 교점의 가로좌표를 밝혔다."
    },
    "solutionPlan": {
      "reason": "차함수 인수식 설정 후 제한 범위 최대최소 계산",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점의 x좌표로 차함수 h(x)의 식을 세우고 구간 [0, 5]의 최댓값 12에서 a=2를 구한 뒤 꼭짓점에서 최솟값을 구하는 문항이다.",
    "primaryMethod": "h(x)=a(x+1)(x-4)(a>0)에서 x=5일 때 최댓값 6a=12로 a=2를 구하고 축 x=3/2에서 최솟값 -25/2를 구한다.",
    "decisiveStep": "대칭축 $x=\\dfrac{3}{2}$과 구간 $[0, 5]$의 양 끝점 거리를 비교해 $x=5$에서 최댓값을 얻는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-170",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-09",
    "subUnitKey": "H22-C-09-MATRIX_OPERATION",
    "conceptClusterKey": "H22-C-09-MATRIX_OPERATION",
    "category": "행렬의 곱셈과 자연수 조건",
    "tags": [
      "행렬의 곱셈",
      "자연수 조건"
    ],
    "content": "<strong>서술형 3. [5점]</strong><br>$4$ 이상의 짝수인 자연수 $n$에 대하여 $A_n=\\begin{pmatrix}1&n\\\\ 0&(-1)^n\\end{pmatrix}$, $B_n=\\begin{pmatrix}1&0\\\\ 0&(n-2)^2\\end{pmatrix}$이라 정의하자. $X=\\begin{pmatrix}-x^2\\\\ y\\end{pmatrix}$에 대하여 $A_nB_nX=\\begin{pmatrix}2\\\\ 1\\end{pmatrix}$이 성립할 때, $x$가 $2$보다 큰 자연수가 되도록 하는 $n$의 값 중 최솟값과 그때의 $x$의 값을 구하는 과정을 서술하시오.",
    "choices": [],
    "answer": "$n$의 최솟값: $18$, 그때의 $x$의 값: $4$",
    "solution": "$n$이 $4$ 이상의 짝수이므로 $(-1)^n=1$이고 $(n-2)^2\\ne 0$이다.\n$B_nX=\\begin{pmatrix}1&0\\\\ 0&(n-2)^2\\end{pmatrix}\\begin{pmatrix}-x^2\\\\ y\\end{pmatrix}=\\begin{pmatrix}-x^2\\\\ (n-2)^2y\\end{pmatrix}$이므로\n$A_nB_nX=\\begin{pmatrix}1&n\\\\ 0&1\\end{pmatrix}\\begin{pmatrix}-x^2\\\\ (n-2)^2y\\end{pmatrix}=\\begin{pmatrix}-x^2+n(n-2)^2y\\\\ (n-2)^2y\\end{pmatrix}=\\begin{pmatrix}2\\\\ 1\\end{pmatrix}$이다.\n둘째 성분에서 $(n-2)^2y=1$이다. (이때 $n\\ge 4$이므로 실수 $y=\\dfrac{1}{(n-2)^2}$이 존재한다.)\n이를 첫째 성분에 대입하면 $-x^2+n=2$이므로 $x^2=n-2$이다.\n$n$이 $4$ 이상의 짝수이므로 $n-2$는 $2$ 이상의 짝수이고, $x$는 $2$보다 큰 짝수인 자연수여야 한다.\n따라서 $x$의 최솟값은 $4$이고, 이때 $n-2=4^2=16$이므로 구하는 $n$의 최솟값은 $18$이다.",
    "questionPlan": {
      "reason": "매개변수 행렬곱과 자연수 제곱 조건 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "행렬곱 계산 후 둘째 성분 대입으로 부정방정식 유도",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 지수 (-1)^n=1과 행렬곱의 둘째 성분을 소거해 x^2=n-2를 얻고 x>2인 짝수 제곱 조건으로 최소 n=18을 구하는 심화 문항이다.",
    "primaryMethod": "AnBnX를 전개해 (n-2)^2 y=1을 첫째 성분에 대입하여 x^2=n-2를 얻고 x=4일 때 최소 n=18을 구한다.",
    "decisiveStep": "$(n-2)^2y=1$을 대입해 $x^2=n-2$를 얻고 $x>2$인 짝수 $x=4$에서 $n=18$을 결정하는 단계",
    "crossConceptKeys": [
      "CC_NUMBER_PARITY"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_EVEN_NUMBER"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-201",
    "problemTypeKey": "PT_H1_MATRIX_MULTIPLICATION",
    "templateKey": "TPL_H1_MATRIX_PRODUCT_DIRECT"
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": "26",
    "displayNo": "26",
    "sourceOrdinal": 26,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-08",
    "subUnitKey": "H22-C-08-COUNTING_PRINCIPLE",
    "conceptClusterKey": "H22-C-08-COUNTING_PRINCIPLE",
    "category": "정원 제약과 조합 분할",
    "tags": [
      "조합",
      "경우의 수",
      "정원 제약"
    ],
    "content": "<strong>서술형 4. [6점]</strong><br>순천랜드 놀이공원의 놀이기구 $A, B, C$는 최대 탑승 인원이 각각 $2$명, $4$명, $4$명이다. 모든 놀이기구에 어른 없이 어린이만 탑승할 수 없고, 탑승 순서와 자리 배치는 고려하지 않을 때, 어른 $4$명과 어린이 $3$명이 세 놀이기구 $A, B, C$에 나누어 탑승하는 경우의 수를 구하는 과정을 서술하시오. (단, 일곱 명은 모두 탑승하며 아무도 타지 않는 놀이기구가 있어도 된다.)",
    "choices": [],
    "answer": "$620$",
    "solution": "어린이는 어른이 탄 놀이기구에만 탈 수 있으므로 어른이 탑승하는 놀이기구의 종류에 따라 경우를 나눈다.\n(1) 어른이 $1$개의 놀이기구에만 타는 경우: 최대 정원이 $4$명 이하이므로 어른 $4$명이 한 놀이기구에 타면 어린이가 탈 자리가 없어 불가능하다 ($0$가지).\n(2) 어른이 $2$개의 놀이기구에만 타는 경우: $A$와 $B$(또는 $A$와 $C$)만 선택하면 총 정원이 $2+4=6<7$이므로 $7$명이 모두 탈 수 없다. 따라서 어른이 $B$와 $C$에만 타야 한다.\n- $B$에 $3$명, $C$에 $1$명의 어른이 타는 경우: ${}_4\\mathrm{C}_3=4$가지이고 남은 자리는 $(B:1, C:3)$이므로 어린이 $3$명은 $B$에 $0$명 또는 $1$명 탈 수 있어 ${}_3\\mathrm{C}_0+{}_3\\mathrm{C}_1=4$가지이다. ($4\\times 4=16$가지)\n- $B$에 $1$명, $C$에 $3$명의 어른이 타는 경우: 대칭에 의해 $16$가지이다.\n- $B$에 $2$명, $C$에 $2$명의 어른이 타는 경우: ${}_4\\mathrm{C}_2=6$가지이고 남은 자리는 $(B:2, C:2)$이므로 어린이 $3$명은 $(1, 2)$ 또는 $(2, 1)$명으로 나뉘어 ${}_3\\mathrm{C}_1+{}_3\\mathrm{C}_2=6$가지이다. ($6\\times 6=36$가지)\n따라서 (2)의 경우의 수는 $16+16+36=68$가지이다.\n(3) 어른이 $3$개의 놀이기구 $A, B, C$에 모두 타는 경우: $A$의 정원이 $2$명이므로 어른의 인원 분배 $(n_A, n_B, n_C)$는 다음 세 가지뿐이다.\n- $(2, 1, 1)$인 경우: 어른 배치는 $\\dfrac{4!}{2!1!1!}=12$가지이고, $A$는 만석이므로 어린이 $3$명은 $B, C$에 자유롭게 타는 $2^3=8$가지이다. ($12\\times 8=96$가지)\n- $(1, 2, 1)$인 경우: 어른 배치는 $\\dfrac{4!}{1!2!1!}=12$가지이고, 남은 자리는 $(A:1, B:2, C:3)$이다. 어린이 $3$명이 $A, B, C$에 타는 전체 $3^3=27$가지에서 정원을 초과하는 경우($A$에 $2$명 이상 타는 ${}_3\\mathrm{C}_2\\times 2+{}_3\\mathrm{C}_3=7$가지, $B$에 $3$명 타는 $1$가지)를 빼면 $27-7-1=19$가지이다. ($12\\times 19=228$가지)\n- $(1, 1, 2)$인 경우: 대칭에 의해 $228$가지이다.\n따라서 (3)의 경우의 수는 $96+228+228=552$가지이다.\n(1), (2), (3)에 의해 구하는 전체 경우의 수는 $0+68+552=620$이다.",
    "questionPlan": {
      "reason": "정원 제약 및 어른 동반 제약 분배 서술형 문항",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "어른 탑승 놀이기구 수별 완전 분할 및 여사건 활용",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "놀이기구별 정원(2,4,4)과 어른 동반 제약을 동시에 고려해 어른 배분 경우별로 어린이 배정 수를 정밀 계산하는 고난도 서술형 문항이다.",
    "primaryMethod": "어른이 탑승한 놀이기구 개수(2개: B,C만 가능 / 3개: (2,1,1),(1,2,1),(1,1,2))로 나누어 각 경우의 어린이 탑승 경우의 수를 곱해 더한다.",
    "decisiveStep": "(1, 2, 1) 경우에서 남은 자리 $(1, 2, 3)$에 어린이 $3$명을 배정할 때 여사건으로 $3^3-7-1=19$를 구하는 단계",
    "crossConceptKeys": [
      "CC_COMPLEMENTARY_COUNTING"
    ],
    "conditionKeys": [
      "COND_CAPACITY",
      "COND_ADULT_PRESENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-194",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION"
  }
];
