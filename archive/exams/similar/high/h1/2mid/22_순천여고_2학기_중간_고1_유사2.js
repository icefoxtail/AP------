window.examTitle = "22_순천여고_2학기_중간_고1_유사2";
window.examDisplayTitle = "2022 순천여고 2학기 중간고사 고1 수학 유사2";
window.examMeta = {
  "stem": "22_순천여고_2학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/2mid/22_순천여고_2학기_중간_고1_기출.js",
  "examFolder": "2mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
  "totalScore": 100.0,
  "ans_seq": [
    5,
    2,
    2,
    3,
    2,
    1,
    4,
    3,
    1,
    5,
    3,
    1,
    4,
    5,
    5,
    1,
    3,
    2,
    4,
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
    "points": 3.6,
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
    "category": "집합",
    "tags": [
      "집합의 포함 관계",
      "원소와 부분집합"
    ],
    "content": "집합 $A=\\{\\varnothing, 1, \\{1\\}, \\{1, 2\\}\\}$에 대하여 다음 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? [3.6점]<br>ㄱ. $\\varnothing\\in A$ &nbsp;&nbsp; ㄴ. $\\{1, 2\\}\\subset A$<br>ㄷ. $\\{\\varnothing, \\{1\\}\\}\\subset A$ &nbsp;&nbsp; ㄹ. $n(A)=5$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "집합 $A$의 원소는 $\\varnothing$, $1$, $\\{1\\}$, $\\{1, 2\\}$의 $4$개이다.\nㄱ. $\\varnothing$은 집합 $A$의 원소이므로 $\\varnothing\\in A$이다. (참)\nㄴ. $2\\notin A$이므로 $\\{1, 2\\}\\not\\subset A$이다. (거짓)\nㄷ. $\\varnothing\\in A$이고 $\\{1\\}\\in A$이므로 $\\{\\varnothing, \\{1\\}\\}\\subset A$이다. (참)\nㄹ. 집합 $A$의 원소의 개수는 $n(A)=4$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "원소 기호 ∈과 부분집합 기호 ⊂, 원소의 개수를 구별하는 순수 집합 판별 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "집합 A의 4개 원소를 나열해 각 보기의 참·거짓을 판정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 거짓 고르기에서 옳은 보기 조합 판별로 발문을 바꾸고 2원소 부분집합 $\\{\\varnothing,\\{1\\}\\}\\subset A$를 넣어 구별력을 높였다.",
    "primaryMethod": "집합 $A$의 원소 $\\varnothing, 1, \\{1\\}, \\{1, 2\\}$를 나열해 원소 포함과 부분집합 관계를 판별한다.",
    "decisiveStep": "$2\\notin A$이므로 $\\{1, 2\\}\\not\\subset A$이고 $n(A)=4$임을 확인해 ㄱ, ㄷ을 고른다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-082",
    "problemTypeKey": "PT_SUBSET_JUDGMENT",
    "templateKey": "TPL_SUBSET_DIRECT"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "함수의 그래프",
      "수직선 판정"
    ],
    "content": "다음 〈보기〉의 그래프 중 실수 전체의 집합에서 실수 전체의 집합으로의 함수의 그래프인 것만을 있는 대로 고른 것은? [3.6점]<div style=\"display:grid;grid-template-columns:repeat(2,minmax(140px,1fr));gap:10px;margin:12px 0;max-width:360px;\"><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:6px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">ㄱ.</div><svg viewBox=\"0 0 120 100\" width=\"120\" height=\"100\"><line x1=\"10\" y1=\"55\" x2=\"110\" y2=\"55\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"60\" y1=\"8\" x2=\"60\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"16\" y1=\"70\" x2=\"104\" y2=\"26\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"105\" y=\"65\" font-size=\"9\" fill=\"#475569\">x</text><text x=\"64\" y=\"15\" font-size=\"9\" fill=\"#475569\">y</text><text x=\"51\" y=\"65\" font-size=\"9\" fill=\"#475569\">O</text></svg></div><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:6px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">ㄴ.</div><svg viewBox=\"0 0 120 100\" width=\"120\" height=\"100\"><line x1=\"10\" y1=\"50\" x2=\"110\" y2=\"50\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"60\" y1=\"8\" x2=\"60\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"1\"/><circle cx=\"60\" cy=\"50\" r=\"28\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"105\" y=\"60\" font-size=\"9\" fill=\"#475569\">x</text><text x=\"64\" y=\"15\" font-size=\"9\" fill=\"#475569\">y</text><text x=\"51\" y=\"60\" font-size=\"9\" fill=\"#475569\">O</text></svg></div><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:6px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">ㄷ.</div><svg viewBox=\"0 0 120 100\" width=\"120\" height=\"100\"><line x1=\"10\" y1=\"50\" x2=\"110\" y2=\"50\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"55\" y1=\"8\" x2=\"55\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"1\"/><path d=\"M 95 16 Q 15 50 95 84\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"105\" y=\"60\" font-size=\"9\" fill=\"#475569\">x</text><text x=\"59\" y=\"15\" font-size=\"9\" fill=\"#475569\">y</text><text x=\"46\" y=\"60\" font-size=\"9\" fill=\"#475569\">O</text></svg></div><div style=\"text-align:center;border:1px solid #e5e7eb;border-radius:6px;padding:6px;background:#fff;\"><div style=\"font-size:12px;font-weight:bold;margin-bottom:2px;\">ㄹ.</div><svg viewBox=\"0 0 120 100\" width=\"120\" height=\"100\"><line x1=\"10\" y1=\"70\" x2=\"110\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"1\"/><line x1=\"50\" y1=\"8\" x2=\"50\" y2=\"92\" stroke=\"#64748b\" stroke-width=\"1\"/><polyline points=\"22,26 64,70 102,30\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"105\" y=\"80\" font-size=\"9\" fill=\"#475569\">x</text><text x=\"54\" y=\"15\" font-size=\"9\" fill=\"#475569\">y</text><text x=\"41\" y=\"80\" font-size=\"9\" fill=\"#475569\">O</text></svg></div></div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "실수 전체의 집합에서 실수 전체의 집합으로의 함수의 그래프가 되려면 임의의 실수 $a$에 대하여 직선 $x=a$와 그래프가 오직 한 점에서 만나야 한다.\nㄱ. 직선은 임의의 직선 $x=a$와 한 점에서 만나므로 함수의 그래프이다.\nㄴ. 원은 직선 $x=0$과 두 점에서 만나므로 함수의 그래프가 아니다.\nㄷ. 포물선은 직선 $x=0$과 두 점에서 만나므로 함수의 그래프가 아니다.\nㄹ. 꺾인 직선은 임의의 직선 $x=a$와 한 점에서 만나므로 함수의 그래프이다.\n따라서 함수의 그래프인 것은 ㄱ, ㄹ이므로 정답은 ②이다.",
    "questionPlan": {
      "summary": "좌표평면 위의 4개 그래프 ㄱ(직선), ㄴ(원), ㄷ(옆으로 열린 포물선), ㄹ(V자 꺾인 선)을 2x2 격자로 배치함",
      "elements": [
        "axes",
        "line",
        "circle",
        "parabola",
        "polyline"
      ],
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "직선 x=a와의 교점 개수로 함수 여부를 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 5개 그래프 보기를 4개 인라인 SVG 격자 도식으로 직접 구현하고 직선·원·수평 포물선·절댓값 그래프로 재구성했다.",
    "primaryMethod": "임의의 직선 $x=a$와 그래프의 교점이 오직 $1$개인지 수직선 판정으로 확인한다.",
    "decisiveStep": "ㄴ(원)과 ㄷ(옆으로 열린 포물선)이 직선 $x=0$과 두 점에서 만나 탈락하고 ㄱ, ㄹ만 남음을 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "집합의 포함 관계",
      "차집합"
    ],
    "content": "두 집합 $A=\\{a^2-3a, 5\\}$, $B=\\{a+2, -2, 0, 7\\}$에 대하여 $A\\cap B=A$가 성립할 때, 집합 $B-A$의 모든 원소의 합은? [3.7점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$10$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$A\\cap B=A$이므로 $A\\subset B$이다.\n$5\\in A$이므로 $5\\in B$이어야 하고, $B=\\{a+2, -2, 0, 7\\}$에서 $a+2=5$, 즉 $a=3$이다.\n$a=3$을 대입하면 $a^2-3a=9-9=0\\in B$이므로 $A=\\{0, 5\\}$, $B=\\{-2, 0, 5, 7\\}$이 되어 조건을 만족시킨다.\n따라서 $B-A=\\{-2, 7\\}$이므로 모든 원소의 합은 $-2+7=5$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "reason": "집합 A∩B=A 조건으로부터 미지수를 결정하고 차집합 B-A의 원소 합을 구하는 대수 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "5∈B에서 a=3을 결정하고 B-A={-2, 7}의 합 5를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$A\\cup B=B$ 조건을 $A\\cap B=A$로 바꾸고 구하는 목표를 $A$의 원소 합에서 $B-A$의 원소 합으로 전환했다.",
    "primaryMethod": "$A\\cap B=A \\iff A\\subset B$임을 이용해 $5\\in B$에서 $a$를 먼저 결정한다.",
    "decisiveStep": "$a=3$일 때 $A=\\{0, 5\\}\\subset B$를 확인하고 $B-A=\\{-2, 7\\}$의 합을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ELEMENT_MEMBERSHIP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-085",
    "problemTypeKey": "PT_SET_INCLUSION",
    "templateKey": "TPL_INCLUSION_PARAMETER"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "H15-SB-01-SET_COUNT",
    "category": "집합",
    "tags": [
      "집합의 원소의 개수",
      "대칭차집합"
    ],
    "content": "어느 동아리 학생 $45$명을 대상으로 수학 체험전 $A, B$ 부스의 방문 여부를 조사하였더니 $A$ 부스를 방문한 학생은 $28$명, $B$ 부스를 방문한 학생은 $21$명, $A, B$ 두 부스 중 어느 것도 방문하지 않은 학생은 $6$명이었다. $A$ 부스만 방문한 학생 수를 $a$, $B$ 부스만 방문한 학생 수를 $b$라 할 때, $a+b$의 값은? [3.7점]",
    "choices": [
      "$19$",
      "$24$",
      "$29$",
      "$34$",
      "$39$"
    ],
    "answer": "③",
    "solution": "전체 동아리 학생의 집합을 $U$, $A, B$ 부스를 방문한 학생의 집합을 각각 $A, B$라 하면\n$n(U)=45$, $n(A)=28$, $n(B)=21$, $n((A\\cup B)^C)=6$이다.\n따라서 $n(A\\cup B)=45-6=39$이고,\n$n(A\\cap B)=n(A)+n(B)-n(A\\cup B)=28+21-39=10$이다.\n$a=n(A-B)=28-10=18$, $b=n(B-A)=21-10=11$이므로\n$a+b=18+11=29$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "두 집합의 원소 개수 공식으로 한쪽에만 속하는 원소 수의 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "n(A∪B)=39, n(A∩B)=10을 구해 n(A-B)+n(B-A)=29를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빈칸 추론 형식을 없애고 $A$만 방문한 수 $a$와 $B$만 방문한 수 $b$의 합 $a+b$를 직접 묻는 구조로 전환했다.",
    "primaryMethod": "여집합의 원소 개수로 $n(A\\cup B)$를 구한 뒤 교집합 $n(A\\cap B)$를 계산한다.",
    "decisiveStep": "$a=n(A)-n(A\\cap B)=18$, $b=n(B)-n(A\\cap B)=11$을 구해 합을 낸다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-087",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_OPERATION_CARDINALITY_COMPOSITE"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "함수",
    "tags": [
      "역함수",
      "일차함수"
    ],
    "content": "일차함수 $f(x)=ax+b$의 역함수가 $f^{-1}(x)=\\dfrac{1}{3}x-2$일 때, 두 상수 $a, b$에 대하여 $a+b$의 값은? [3.8점]",
    "choices": [
      "$5$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "②",
    "solution": "함수 $y=f^{-1}(x)=\\dfrac{1}{3}x-2$의 역함수가 $f(x)$이므로 $x$와 $y$를 서로 바꾸면\n$x=\\dfrac{1}{3}y-2 \\implies \\dfrac{1}{3}y=x+2 \\implies y=3x+6$\n이다. 따라서 $f(x)=3x+6$이므로 $a=3, b=6$이고 $a+b=9$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "reason": "역함수의 식으로부터 원래 일차함수 f(x)=ax+b의 계수를 역산하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "y=(1/3)x-2에서 x, y를 바꾸어 y=3x+6을 얻고 a+b=9를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 함숫값 $f^{-1}(3)=1$ 대입에서 역함수 식 $f^{-1}(x)$로부터 원래 함수 $f(x)$의 두 계수 $a, b$를 역산하는 형태로 전환했다.",
    "primaryMethod": "$f^{-1}$의 역함수가 $f$임을 이용해 $x, y$를 교환하여 $f(x)$를 구한다.",
    "decisiveStep": "$y=3x+6$에서 $a=3, b=6$을 얻어 $a+b=9$를 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "진리집합",
      "부정과 그리고"
    ],
    "content": "전체집합 $U=\\{x\\mid x\\text{는 } 8\\text{ 이하의 자연수}\\}$에서 두 조건 $p, q$가 각각 $p: x^2-7x+6\\ge 0$, $q: 3\\le x\\le 7$일 때, 조건 ‘$(\\sim p)$ 그리고 $q$’의 진리집합의 모든 원소의 합은? [3.8점]",
    "choices": [
      "$12$",
      "$14$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "①",
    "solution": "전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7, 8\\}$에서 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자.\n조건 $\\sim p$는 $x^2-7x+6<0$, 즉 $(x-1)(x-6)<0$이므로 $1<x<6$이다.\n따라서 $P^C=\\{2, 3, 4, 5\\}$이고 $Q=\\{3, 4, 5, 6, 7\\}$이다.\n조건 ‘$(\\sim p)$ 그리고 $q$’의 진리집합은 $P^C\\cap Q=\\{3, 4, 5\\}$이므로 모든 원소의 합은 $3+4+5=12$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "이차부등식 조건의 부정과 범위 조건의 교집합 원소 합을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "~p: 1<x<6의 진리집합 {2,3,4,5}와 Q={3,4,5,6,7}의 교집합 합 12를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "‘$p$ 또는 $\\sim q$’ 구조를 ‘$(\\sim p)$ 그리고 $q$’로 바꾸고 이차부등식 $x^2-7x+6\\ge 0$의 부정을 풀어 교집합을 구하게 했다.",
    "primaryMethod": "조건 $\\sim p$를 $x^2-7x+6<0$으로 부정한 뒤 $P^C\\cap Q$를 구한다.",
    "decisiveStep": "$P^C=\\{2, 3, 4, 5\\}$와 $Q=\\{3, 4, 5, 6, 7\\}$의 교집합 $\\{3, 4, 5\\}$의 합을 계산한다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-092",
    "problemTypeKey": "PT_TRUTH_SET_RELATION",
    "templateKey": "TPL_FINITE_TRUTHSET_ENUMERATION"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수",
      "역함수의 그래프"
    ],
    "content": "$0\\le x\\le 1$에서 정의된 두 일대일대응 $y=f(x)$, $y=g(x)$의 그래프와 직선 $y=x$가 그림과 같을 때, $(f\\circ g^{-1}\\circ f^{-1})(d)$의 값은? [3.9점]<div style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 260 250\" width=\"260\" height=\"250\" style=\"max-width:100%;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:6px;\"><line x1=\"40\" y1=\"220\" x2=\"242\" y2=\"220\" stroke=\"#374151\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"220\" x2=\"40\" y2=\"18\" stroke=\"#374151\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"220\" x2=\"220\" y2=\"40\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><line x1=\"72\" y1=\"220\" x2=\"72\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"105\" y1=\"220\" x2=\"105\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"137\" y1=\"220\" x2=\"137\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"170\" y1=\"220\" x2=\"170\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"202\" y1=\"220\" x2=\"202\" y2=\"40\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"40\" y1=\"188\" x2=\"220\" y2=\"188\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"40\" y1=\"155\" x2=\"220\" y2=\"155\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"40\" y1=\"123\" x2=\"220\" y2=\"123\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"40\" y1=\"90\" x2=\"220\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><line x1=\"40\" y1=\"58\" x2=\"220\" y2=\"58\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"2,2\"/><polyline points=\"40,220 72,155 105,123 137,90 170,58 220,40\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><polyline points=\"40,40 72,58 105,90 137,123 170,155 202,188 220,220\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/><circle cx=\"72\" cy=\"155\" r=\"2.5\" fill=\"#1d4ed8\"/><circle cx=\"105\" cy=\"123\" r=\"2.5\" fill=\"#1d4ed8\"/><circle cx=\"137\" cy=\"90\" r=\"2.5\" fill=\"#1d4ed8\"/><circle cx=\"170\" cy=\"58\" r=\"2.5\" fill=\"#1d4ed8\"/><circle cx=\"72\" cy=\"58\" r=\"2.5\" fill=\"#dc2626\"/><circle cx=\"105\" cy=\"90\" r=\"2.5\" fill=\"#dc2626\"/><circle cx=\"137\" cy=\"123\" r=\"2.5\" fill=\"#dc2626\"/><circle cx=\"170\" cy=\"155\" r=\"2.5\" fill=\"#dc2626\"/><circle cx=\"202\" cy=\"188\" r=\"2.5\" fill=\"#dc2626\"/><text x=\"30\" y=\"233\" font-size=\"11\">O</text><text x=\"69\" y=\"234\" font-size=\"11\">a</text><text x=\"102\" y=\"234\" font-size=\"11\">b</text><text x=\"134\" y=\"234\" font-size=\"11\">c</text><text x=\"167\" y=\"234\" font-size=\"11\">d</text><text x=\"199\" y=\"234\" font-size=\"11\">e</text><text x=\"218\" y=\"234\" font-size=\"11\">1</text><text x=\"244\" y=\"224\" font-size=\"11\">x</text><text x=\"28\" y=\"22\" font-size=\"11\">y</text><text x=\"26\" y=\"191\" font-size=\"11\">a</text><text x=\"26\" y=\"158\" font-size=\"11\">b</text><text x=\"26\" y=\"126\" font-size=\"11\">c</text><text x=\"26\" y=\"93\" font-size=\"11\">d</text><text x=\"26\" y=\"61\" font-size=\"11\">e</text><text x=\"26\" y=\"42\" font-size=\"11\">1</text><text x=\"195\" y=\"34\" font-size=\"11\" fill=\"#1d4ed8\" font-weight=\"bold\">y=f(x)</text><text x=\"190\" y=\"206\" font-size=\"11\" fill=\"#dc2626\" font-weight=\"bold\">y=g(x)</text><text x=\"223\" y=\"45\" font-size=\"10\" fill=\"#475569\">y=x</text></svg></div>",
    "choices": [
      "$a$",
      "$b$",
      "$c$",
      "$d$",
      "$e$"
    ],
    "answer": "④",
    "solution": "그래프에서 두 함수 $f, g$의 대응값을 읽으면\n$f(a)=b, f(b)=c, f(c)=d, f(d)=e$이고,\n$g(a)=e, g(b)=d, g(c)=c, g(d)=b, g(e)=a$이다.\n따라서 $f^{-1}(d)=c$이고 $g^{-1}(c)=c$이므로\n$$(f\\circ g^{-1}\\circ f^{-1})(d)=f(g^{-1}(f^{-1}(d)))=f(g^{-1}(c))=f(c)=d$$\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "summary": "단위정사각형 [0,1]x[0,1] 위에 y=x 점선, 증가하는 y=f(x), 감소하는 y=g(x)와 격자 눈금 a,b,c,d,e를 표시함",
      "elements": [
        "axes",
        "dashed-grid",
        "line-y=x",
        "polyline-f",
        "polyline-g",
        "dots"
      ],
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "그래프에서 f(c)=d, g(c)=c를 읽어 (f o g^-1 o f^-1)(d)=d를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본에 없던 SVG 그래프를 직접 작도하고, $g$를 감소하는 일대일대응으로 설계해 $(f\\circ g^{-1}\\circ f^{-1})(d)$를 판독하게 했다.",
    "primaryMethod": "그래프와 $y=x$ 격자선에서 $f(c)=d$, $g(c)=c$를 순서대로 읽는다.",
    "decisiveStep": "$f^{-1}(d)=c$, $g^{-1}(c)=c$, $f(c)=d$를 차례로 대입해 값을 확정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "H15-SB-01-SET_BASIC",
    "category": "집합",
    "tags": [
      "부분집합의 개수",
      "집합의 연산"
    ],
    "content": "전체집합 $U=\\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$의 두 부분집합 $A=\\{1, 2, 3\\}$, $B=\\{2, 4, 6, 8\\}$에 대하여 $X\\cup A=X$이고 $X\\cap B=\\{2\\}$를 만족시키는 $U$의 모든 부분집합 $X$의 개수는? [3.9점]",
    "choices": [
      "$2$",
      "$4$",
      "$8$",
      "$16$",
      "$32$"
    ],
    "answer": "③",
    "solution": "$X\\cup A=X$이므로 $A\\subset X$, 즉 $1, 2, 3\\in X$이다.\n또 $X\\cap B=\\{2\\}$이므로 $B$의 원소 중 $2$는 $X$에 속하고 $4, 6, 8$은 $X$에 속하지 않는다.\n따라서 집합 $X$는 $1, 2, 3$을 반드시 원소로 갖고 $4, 6, 8$은 원소로 갖지 않는 $U$의 부분집합이므로 구하는 집합 $X$의 개수는 $2^{9-3-3}=2^3=8$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "X∪A=X와 X∩B={2} 조건으로 반드시 포함/제외되는 원소를 가려 부분집합 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "1,2,3∈X이고 4,6,8∉X이므로 나머지 원소 {5,7,9}로 만드는 부분집합 2^3=8개를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "배타 조건 $X-B=X$ 대신 교집합 지정 조건 $X\\cap B=\\{2\\}$와 합집합 조건 $X\\cup A=X$를 결합해 원소 판별을 새롭게 구성했다.",
    "primaryMethod": "$X\\cup A=X$에서 $A\\subset X$를, $X\\cap B=\\{2\\}$에서 $4, 6, 8\\notin X$를 이끌어낸다.",
    "decisiveStep": "고정된 $6$개 원소를 제외한 나머지 원소 $\\{5, 7, 9\\}$로 결정되는 개수 $2^3=8$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ELEMENT_MEMBERSHIP"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-083",
    "problemTypeKey": "PT_SUBSET_COUNT",
    "templateKey": "TPL_SUBSET_COUNT_POWERSET_BASIC"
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
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수의 주기",
      "역함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 함수 $f: X\\to X$의 그래프가 그림과 같다. $f$의 역함수를 $g$라 하고 $f^1=f, f^{n+1}=f^n\\circ f$, $g^1=g, g^{n+1}=g^n\\circ g$ (단, $n$은 자연수)로 정의할 때, $f^{2022}(1)+g^{2023}(5)$의 값은? [4점]<div style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 210 200\" width=\"210\" height=\"200\" style=\"max-width:100%;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:6px;\"><line x1=\"35\" y1=\"170\" x2=\"195\" y2=\"170\" stroke=\"#374151\" stroke-width=\"1.5\"/><line x1=\"35\" y1=\"170\" x2=\"35\" y2=\"15\" stroke=\"#374151\" stroke-width=\"1.5\"/><line x1=\"65\" y1=\"170\" x2=\"65\" y2=\"25\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"95\" y1=\"170\" x2=\"95\" y2=\"25\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"125\" y1=\"170\" x2=\"125\" y2=\"25\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"155\" y1=\"170\" x2=\"155\" y2=\"25\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"185\" y1=\"170\" x2=\"185\" y2=\"25\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"35\" y1=\"142\" x2=\"185\" y2=\"142\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"35\" y1=\"114\" x2=\"185\" y2=\"114\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"35\" y1=\"86\" x2=\"185\" y2=\"86\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"35\" y1=\"58\" x2=\"185\" y2=\"58\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><line x1=\"35\" y1=\"30\" x2=\"185\" y2=\"30\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/><circle cx=\"65\" cy=\"58\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"95\" cy=\"142\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"125\" cy=\"30\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"155\" cy=\"114\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"185\" cy=\"86\" r=\"4\" fill=\"#1d4ed8\"/><text x=\"25\" y=\"182\" font-size=\"11\">O</text><text x=\"62\" y=\"185\" font-size=\"11\">1</text><text x=\"92\" y=\"185\" font-size=\"11\">2</text><text x=\"122\" y=\"185\" font-size=\"11\">3</text><text x=\"152\" y=\"185\" font-size=\"11\">4</text><text x=\"182\" y=\"185\" font-size=\"11\">5</text><text x=\"22\" y=\"146\" font-size=\"11\">1</text><text x=\"22\" y=\"118\" font-size=\"11\">2</text><text x=\"22\" y=\"90\" font-size=\"11\">3</text><text x=\"22\" y=\"62\" font-size=\"11\">4</text><text x=\"22\" y=\"34\" font-size=\"11\">5</text><text x=\"196\" y=\"174\" font-size=\"11\">x</text><text x=\"25\" y=\"16\" font-size=\"11\">y</text><text x=\"135\" y=\"22\" font-size=\"11\" fill=\"#1d4ed8\" font-weight=\"bold\">y=f(x)</text></svg></div>",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "그래프에서 $f(1)=4, f(2)=1, f(3)=5, f(4)=2, f(5)=3$이다.\n$f(1)=4, f^2(1)=f(4)=2, f^3(1)=f(2)=1$이므로 $1$에 대한 $f$의 합성은 주기가 $3$이다.\n$2022=3\\times 674$이므로 $f^{2022}(1)=f^3(1)=1$이다.\n한편 $g(3)=5, g(5)=3$이므로 $5$에 대한 $g$의 합성은 주기가 $2$이다.\n$2023=2\\times 1011+1$이므로 $g^{2023}(5)=g(5)=3$이다.\n따라서 $f^{2022}(1)+g^{2023}(5)=1+3=4$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "summary": "X={1,2,3,4,5} 격자 위에 5개 점 (1,4), (2,1), (3,5), (4,2), (5,3)을 표시한 함수 그래프",
      "elements": [
        "axes",
        "dashed-grid",
        "dots"
      ],
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "3주기 순환(1->4->2->1)과 2주기 순환(3<->5)을 분리해 f^2022(1)=1, g^2023(5)=3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 단일 $g^{2022}(4)$ 계산을 $3$주기와 $2$주기 순환이 공존하는 $f^{2022}(1)+g^{2023}(5)$ 합 계산으로 발전시키고 SVG 그래프를 직접 구현했다.",
    "primaryMethod": "점 그래프에서 $f$의 대응을 읽고 $1\\to 4\\to 2\\to 1$($3$주기)과 $3\\leftrightarrow 5$($2$주기)를 파악한다.",
    "decisiveStep": "$2022\\equiv 0\\pmod 3$과 $2023\\equiv 1\\pmod 2$로 각각 $1$과 $3$을 얻어 합을 구한다.",
    "crossConceptKeys": [
      "CC_CYCLIC_MOD"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-102",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "필요조건",
      "충분조건"
    ],
    "content": "두 실수 $a, b$에 대하여 조건 $p$가 조건 $q$이기 위한 필요조건이지만 충분조건이 아닌 것은? [4점]",
    "choices": [
      "$p: a=b=0$, $q: a^2+b^2=0$",
      "$p: a>0$이고 $b>0$, $q: a+b>0$이고 $ab>0$",
      "$p: a>2$이고 $b>2$, $q: a+b>4$",
      "$p: |a|+|b|=0$, $q: |a+b|=0$",
      "$p: ab=0$, $q: a^2+b^2=0$"
    ],
    "answer": "⑤",
    "solution": "조건 $p$가 조건 $q$이기 위한 필요조건이지만 충분조건이 아니려면 $q\\implies p$는 참이고 $p\\implies q$는 거짓이어야 한다.\n① $a=b=0 \\iff a^2+b^2=0$이므로 필요충분조건이다.\n② $a>0$이고 $b>0 \\iff a+b>0$이고 $ab>0$이므로 필요충분조건이다.\n③ $a>2$이고 $b>2 \\implies a+b>4$는 참이지만, $a=5, b=0$이면 $q$는 참이고 $p$는 거짓이므로 충분조건이지만 필요조건이 아니다.\n④ $|a|+|b|=0 \\implies a=b=0 \\implies |a+b|=0$은 참이지만, $a=1, b=-1$이면 $q$는 참이고 $p$는 거짓이므로 충분조건이지만 필요조건이 아니다.\n⑤ $a^2+b^2=0 \\implies a=b=0 \\implies ab=0$이므로 $q\\implies p$는 참이다. 그러나 $a=0, b=1$이면 $ab=0$이지만 $a^2+b^2=1\\ne 0$이므로 $p\\implies q$는 거짓이다.\n따라서 필요조건이지만 충분조건이 아닌 것은 ⑤이다.",
    "questionPlan": {
      "reason": "두 실수 조건 사이의 포함 관계를 판별해 필요조건이지만 충분조건이 아닌 것을 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 선지의 p=>q와 q=>p 성립 여부를 반례와 함께 판정하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "‘충분조건이지만 필요조건이 아닌 것’에서 ‘필요조건이지만 충분조건이 아닌 것’으로 묻는 방향을 반전하고 5개 선지 조건식을 모두 교체했다.",
    "primaryMethod": "$q\\implies p$가 참이고 $p\\implies q$가 거짓(반례 존재)인 선지를 찾는다.",
    "decisiveStep": "⑤에서 $a^2+b^2=0\\implies ab=0$은 참이나 $a=0, b=1$이 반례가 됨을 확인한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "variationType": "ADVANCED",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "일대일대응",
      "항등함수",
      "상수함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 집합 $X$에서 $X$로의 일대일대응, 항등함수, 상수함수를 각각 $f, g, h$라 하자. 다음 조건을 만족시킬 때, $f^{-1}(3)+g(2)+h(4)$의 값은? [4점]<br>(가) 모든 $x\\in X$에 대하여 $f(x)\\ne x$이다.<br>(나) $f(1)+f(5)=g(4)+g(5)$<br>(다) $f(3)h(2)=10$<br>(라) $f(2)<f(4)$",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "③",
    "solution": "$g$는 항등함수이므로 $g(2)=2, g(4)=4, g(5)=5$이다.\n조건 (나)에서 $f(1)+f(5)=4+5=9$이고 $f(x)\\in X$이므로 $\\{f(1), f(5)\\}=\\{4, 5\\}$이다.\n조건 (가)에 의해 $f(5)\\ne 5$이므로 $f(5)=4$, $f(1)=5$이다.\n나머지 함숫값 $f(2), f(3), f(4)$는 $\\{1, 2, 3\\}$을 하나씩 가져야 하므로 $f(3)\\in\\{1, 2, 3\\}$이다.\n조건 (다)에서 $f(3)h(2)=10$이고 $h(2)\\in X=\\{1, 2, 3, 4, 5\\}$이므로\n$f(3)=2$, $h(2)=5$만이 가능하다.\n$h$는 상수함수이므로 $h(4)=h(2)=5$이다.\n남은 두 값 $1, 3$에 대하여 조건 (라) $f(2)<f(4)$이므로 $f(2)=1, f(4)=3$이다. (이는 $f(2)\\ne 2, f(4)\\ne 4$도 만족한다.)\n따라서 $f^{-1}(3)=4$이므로 $f^{-1}(3)+g(2)+h(4)=4+2+5=11$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "일대일대응·항등함수·상수함수의 성질과 곱·합·대소 조건을 결합해 대응을 유일하게 결정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "조건 (나),(가)로 f(1),f(5)를, (다)의 약수 조건으로 f(3)=2, h(2)=5를 확정한 뒤 f^-1(3)+g(2)+h(4)=11을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등함수 합 조건과 약수 분해 조건 $f(3)h(2)=10$, 대소 조건 $f(2)<f(4)$을 조합해 기존과 완전히 다른 유일 대응을 설계했다.",
    "primaryMethod": "$g(4)+g(5)=9$에서 $\\{f(1), f(5)\\}=\\{4, 5\\}$를 확정하고 $f(5)\\ne 5$로 $f(1), f(5)$를 분리한다.",
    "decisiveStep": "$f(3)\\in\\{1, 2, 3\\}$과 $f(3)h(2)=10$에서 $f(3)=2, h(2)=5$를 유일 결정한다.",
    "crossConceptKeys": [
      "CC_DIVISOR_CONSTRAINT"
    ],
    "conditionKeys": [
      "COND_BIJECTION",
      "COND_NO_FIXED_POINT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-107",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "충분조건",
      "이차부등식",
      "절댓값 부등식"
    ],
    "content": "실수 $x$에 대하여 두 조건 $p: |x-1|\\le a$, $q: x^2-4x-21<0$이 있다. $p$가 $q$이기 위한 충분조건이 되도록 하는 자연수 $a$의 최댓값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자.\n$a$는 자연수이므로 $|x-1|\\le a$에서 $1-a\\le x\\le 1+a$, 즉 $P=\\{x\\mid 1-a\\le x\\le 1+a\\}$이다.\n또 $x^2-4x-21=(x+3)(x-7)<0$이므로 $Q=\\{x\\mid -3<x<7\\}$이다.\n$p$가 $q$이기 위한 충분조건이 되려면 $P\\subset Q$이어야 하므로\n$$-3<1-a \\quad\\text{이고}\\quad 1+a<7$$\n이어야 한다. 이를 풀면 $a<4$이고 $a<6$이므로 $a<4$이다.\n따라서 자연수 $a$의 최댓값은 $3$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "절댓값 부등식 p가 이차부등식 q의 충분조건이 되도록 경계 등호 포함 여부를 판정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P=[1-a, 1+a]가 Q=(-3, 7)에 포함될 조건 -3<1-a, 1+a<7에서 자연수 최댓값 3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 필요조건($\\sim q\\implies p$)을 충분조건($p\\implies q$)으로 전환하고 닫힌구간과 열린구간 경계에서 등호가 빠지는 판정을 물었다.",
    "primaryMethod": "$P\\subset Q$를 수직선 포함 관계로 세울 때 $P$가 닫힌구간, $Q$가 열린구간이므로 엄격 부등호($<$)를 사용한다.",
    "decisiveStep": "$-3<1-a$에서 $a<4$를 얻어 자연수 $a$의 최댓값이 $3$임을 구한다.",
    "crossConceptKeys": [
      "CC_QUAD_INEQUALITY",
      "CC_ABS_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_BOUNDARY_STRICT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-PROPOSITION_BASIC",
    "conceptClusterKey": "H15-SB-02-PROPOSITION_BASIC",
    "category": "명제",
    "tags": [
      "명제의 증명",
      "대우"
    ],
    "content": "다음은 명제 ‘자연수 $n$에 대하여 $n^2$이 $3$의 배수이면 $n$도 $3$의 배수이다.’를 대우를 이용하여 증명하는 과정이다.<br>주어진 명제의 대우는 ‘자연수 $n$에 대하여 $n$이 $3$의 배수가 아니면 $n^2$도 $3$의 배수가 아니다.’이다.<br>$n$이 $3$의 배수가 아니므로 자연수 $k$에 대하여 $n=3k-2$ 또는 $n=\\boxed{\\text{(가)}}$로 나타낼 수 있다.<br>(i) $n=3k-2$일 때, $n^2=9k^2-12k+4=3(\\boxed{\\text{(나)}})+1$이므로 $n^2$은 $3$의 배수가 아니다.<br>(ii) $n=\\boxed{\\text{(가)}}$일 때, $n^2=9k^2-6k+1=3(3k^2-2k)+1$이므로 $n^2$은 $3$의 배수가 아니다.<br>따라서 대우가 참이므로 주어진 명제도 참이다.<br>위의 빈칸 (가), (나)에 알맞은 식을 각각 $f(k), g(k)$라 할 때, $f(3)+g(2)$의 값은? [4.1점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$n$이 $3$의 배수가 아닌 자연수이면 $3$으로 나눈 나머지가 $1$ 또는 $2$이므로 자연수 $k$에 대하여 $n=3k-2$ 또는 $n=3k-1$이다.\n따라서 (가)에 알맞은 식은 $f(k)=3k-1$이다.\n또 $n=3k-2$일 때 $n^2=9k^2-12k+4=3(3k^2-4k+1)+1$이므로 (나)에 알맞은 식은 $g(k)=3k^2-4k+1$이다.\n그러므로 $f(3)=3\\times 3-1=8$, $g(2)=3\\times 4-4\\times 2+1=5$이므로\n$f(3)+g(2)=8+5=13$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "대우를 이용한 3의 배수 명제 증명에서 나머지 분류 식과 제곱 전개식을 추론하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(가)=3k-1, (나)=3k^2-4k+1을 구해 f(3)+g(2)=8+5=13을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기존 $a^2+b^2=c^2$ 귀류법 문항을 3의 배수 대우 증명 문항으로 전면 교체해 새로운 빈칸 추론 구조를 적용했다.",
    "primaryMethod": "$3$의 배수가 아닌 자연수의 분류 $3k-2, 3k-1$과 $(3k-2)^2$의 $3$으로 묶인 몫을 구한다.",
    "decisiveStep": "$f(k)=3k-1$, $g(k)=3k^2-4k+1$을 구해 $f(3)+g(2)=13$을 계산한다.",
    "crossConceptKeys": [
      "CC_MODULAR_CLASS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-094",
    "problemTypeKey": "PT_CONTRAPOSITIVE_PROOF",
    "templateKey": null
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "H15-SB-03-FUNCTION_RELATION",
    "category": "함수",
    "tags": [
      "항등함수",
      "부분집합의 개수"
    ],
    "content": "공집합이 아닌 집합 $X$에서 $X$로의 함수 $f(x)=x^4-5x^2+x+4$가 항등함수가 되도록 하는 집합 $X$ 중 원소의 개수가 $2$ 이상인 집합의 개수는? [4.1점]",
    "choices": [
      "$4$",
      "$7$",
      "$8$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "함수 $f$가 항등함수가 되려면 집합 $X$의 모든 원소 $x$에 대하여 $f(x)=x$이어야 한다.\n$x^4-5x^2+x+4=x$에서 $x^4-5x^2+4=0$, 즉 $(x^2-1)(x^2-4)=0$이므로\n$x=-2, -1, 1, 2$이다.\n따라서 집합 $X$는 $\\{-2, -1, 1, 2\\}$의 부분집합이어야 한다.\n전체 부분집합 $2^4=16$개 중에서 공집합($1$개)과 원소의 개수가 $1$인 부분집합($4$개)을 제외하면\n원소의 개수가 $2$ 이상인 집합 $X$의 개수는 $16-1-4=11$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "f(x)=x의 근 집합 {-2,-1,1,2}에서 원소가 2개 이상인 부분집합의 개수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(x^2-1)(x^2-4)=0에서 4개의 근을 찾고 2^4-1-4=11을 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4$차 방정식 $f(x)=x$의 근을 $4$개로 늘리고 ‘원소의 개수가 $2$ 이상인 집합 $X$의 개수’라는 제한 조건을 추가했다.",
    "primaryMethod": "$f(x)=x$를 풀어 가능한 원소들의 집합 $\\{-2, -1, 1, 2\\}$를 구한다.",
    "decisiveStep": "부분집합 $2^4$개에서 공집합과 1원소 집합 $4$개를 빼서 $11$을 얻는다.",
    "crossConceptKeys": [
      "CC_HIGH_DEGREE_EQ"
    ],
    "conditionKeys": [
      "COND_MIN_CARDINALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-107",
    "problemTypeKey": "PT_SPECIAL_FUNCTION_PROPERTIES",
    "templateKey": "TPL_SPECIAL_FUNCTION_DIRECT"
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
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "진리집합",
      "명제의 참·거짓",
      "대우"
    ],
    "content": "전체집합 $U$의 공집합이 아닌 세 부분집합 $P, Q, R$가 각각 세 조건 $p, q, r$의 진리집합이다. $P\\cup Q=Q$, $Q\\cap R=Q$일 때, 반드시 참인 명제만을 〈보기〉에서 고른 것은? [4.2점]<br>ㄱ. $p\\to r$ &nbsp;&nbsp; ㄴ. $\\sim r\\to\\sim p$ &nbsp;&nbsp; ㄷ. $q\\to p$ &nbsp;&nbsp; ㄹ. $r\\to q$",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄱ, ㄴ"
    ],
    "answer": "⑤",
    "solution": "$P\\cup Q=Q$에서 $P\\subset Q$이고, $Q\\cap R=Q$에서 $Q\\subset R$이므로 $P\\subset Q\\subset R$이 성립한다.\nㄱ. $P\\subset R$이므로 명제 $p\\to r$은 반드시 참이다.\nㄴ. 명제 $\\sim r\\to\\sim p$는 $p\\to r$의 대우이므로 반드시 참이다.\nㄷ. $Q\\subset P$는 항상 성립하지 않으므로 $q\\to p$는 반드시 참이라 할 수 없다.\nㄹ. $R\\subset Q$는 항상 성립하지 않으므로 $r\\to q$는 반드시 참이라 할 수 없다.\n따라서 반드시 참인 명제는 ㄱ, ㄴ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "reason": "집합 연산 조건 P∪Q=Q, Q∩R=Q를 포함 관계 P⊂Q⊂R로 해석해 참인 명제를 고르는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "P⊂Q⊂R로부터 p->r과 그 대우 ~r->~p만 반드시 참임을 판별하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 $P-Q=\\varnothing, Q\\cup R^C=U$($P\\subset Q, R\\subset Q$)를 $P\\cup Q=Q, Q\\cap R=Q$($P\\subset Q\\subset R$) 연쇄 포함 구조로 변경했다.",
    "primaryMethod": "$P\\cup Q=Q \\iff P\\subset Q$와 $Q\\cap R=Q \\iff Q\\subset R$로 포함 사슬 $P\\subset Q\\subset R$을 세운다.",
    "decisiveStep": "$P\\subset R$에서 $p\\to r$과 대우 $\\sim r\\to\\sim p$가 참임을 판정한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-096",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT"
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
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-INVERSE_FUNCTION",
    "category": "함수",
    "tags": [
      "역함수",
      "구간별 정의 함수"
    ],
    "content": "실수 전체의 집합에서 정의된 두 함수 $f, g$가<br>$$f(x)=\\begin{cases} (x-2)^2+4 & (x\\ge 2) \\\\ 2x & (x<2) \\end{cases}$$<br>및 $(f\\circ g)(x)=x$를 만족시킬 때, $g(13)+g(-6)$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$(f\\circ g)(x)=x$이므로 $f(g(x))=x$, 즉 $g$는 $f$의 역함수이다.\n$x\\ge 2$일 때 $f(x)\\ge 4$이고 $x<2$일 때 $f(x)<4$이므로 치역이 $4$를 경계로 나뉜다.\n$g(13)=a$라 하면 $f(a)=13\\ge 4$이므로 $a\\ge 2$이고 $(a-2)^2+4=13$이다.\n$(a-2)^2=9$에서 $a\\ge 2$이므로 $a-2=3$, 즉 $a=5$이다.\n$g(-6)=b$라 하면 $f(b)=-6<4$이므로 $b<2$이고 $2b=-6$, 즉 $b=-3$이다.\n따라서 $g(13)+g(-6)=5+(-3)=2$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "reason": "구간별로 정의된 일대일대응 f와 (f o g)(x)=x를 이용해 역함숫값 g(13)+g(-6)을 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "치역 경계 y=4를 기준으로 a>=2와 b<2를 나누어 g(13)=5, g(-6)=-3을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계값 $x=2, y=4$에서 일차·이차함수가 이어지는 새 함수 $f(x)$를 구성하고 음수 함숫값 $g(-6)$ 계산을 포함시켰다.",
    "primaryMethod": "$f(x)$의 치역이 $y\\ge 4$($x\\ge 2$)와 $y<4$($x<2$)로 나뉨을 먼저 확인한다.",
    "decisiveStep": "$f(a)=13$에서 $a=5$, $f(b)=-6$에서 $b=-3$을 각각 구해 더한다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_FUNC"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-104",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "category": "함수",
    "tags": [
      "합성함수",
      "이차함수의 최대·최소"
    ],
    "content": "두 함수 $f(x)=x^2-6x+a$, $g(x)=-x^2+4x+1$에 대하여 정의역이 $\\{x\\mid 1\\le x\\le 4\\}$인 함수 $(f\\circ g)(x)$의 최댓값이 $7$일 때, 상수 $a$의 값은? [4.3점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$t=g(x)=-x^2+4x+1=-(x-2)^2+5$라 하자.\n$1\\le x\\le 4$에서 $x=2$일 때 최댓값 $5$, $x=4$일 때 최솟값 $1$을 가지므로 $t$의 값의 범위는 $1\\le t\\le 5$이다.\n이제 $(f\\circ g)(x)=f(t)=t^2-6t+a=(t-3)^2+a-9$로 놓으면\n$1\\le t\\le 5$에서 $t=1$ 또는 $t=5$일 때 최댓값 $(5-3)^2+a-9=a-5$를 갖는다.\n주어진 최댓값이 $7$이므로 $a-5=7$, 즉 $a=12$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "reason": "치환 t=g(x)의 치역을 구한 뒤 이차함수 f(t)의 최댓값으로부터 미정계수를 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "1<=x<=4에서 t=g(x)의 범위 1<=t<=5를 구하고 f(t)의 최댓값 a-5=7에서 a=12를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본의 $f$(위로 볼록)·$g$(아래로 볼록)·최솟값 구조를 $f$(아래로 볼록)·$g$(위로 볼록)·최댓값 구조로 완전히 뒤집어 설계했다.",
    "primaryMethod": "$t=g(x)=-(x-2)^2+5$의 치역 $1\\le t\\le 5$를 먼저 확정한다.",
    "decisiveStep": "$f(t)=(t-3)^2+a-9$가 경계 $t=1, 5$에서 최댓값 $a-5$를 가짐을 이용한다.",
    "crossConceptKeys": [
      "CC_QUAD_EXTREMA"
    ],
    "conditionKeys": [
      "COND_DOMAIN_BOUNDS"
    ],
    "integrationPattern": "SEQUENTIAL",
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
    "points": 4.3,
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
    "category": "함수",
    "tags": [
      "합성함수 방정식",
      "절댓값 함수"
    ],
    "content": "함수 $f(x)=\\begin{cases} -(x-2)^2+2 & (1<x<3) \\\\ |x-2| & (x\\le 1\\text{ 또는 }x\\ge 3) \\end{cases}$에 대하여 방정식 $(f\\circ f)(a)=2$를 만족시키는 모든 실수 $a$의 값의 합은? [4.3점]",
    "choices": [
      "$6$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$t=f(a)$라 하면 $f(t)=2$이다.\n(i) $1<t<3$일 때, $-(t-2)^2+2=2$에서 $t=2$이다.\n(ii) $t\\le 1$ 또는 $t\\ge 3$일 때, $|t-2|=2$에서 $t=0$ 또는 $t=4$이다.\n따라서 $f(a)=0$ 또는 $f(a)=2$ 또는 $f(a)=4$를 만족시키는 실수 $a$를 구하면 된다.\n1) $f(a)=0$: $1<a<3$이면 $-(a-2)^2+2>1$이고, $a\\le 1$ 또는 $a\\ge 3$이면 $|a-2|\\ge 1$이므로 실근이 없다.\n2) $f(a)=2$: 위와 같으므로 $a=0, 2, 4$이다.\n3) $f(a)=4$: $1<a<3$에서는 최댓값이 $2$이므로 실근이 없고, $a\\le 1$ 또는 $a\\ge 3$에서 $|a-2|=4$이므로 $a=-2$ 또는 $a=6$이다.\n따라서 구하는 모든 실수 $a$는 $-2, 0, 2, 4, 6$이고 그 합은 $-2+0+2+4+6=10$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "reason": "구간별 이차·절댓값 함수에 대해 합성방정식 f(f(a))=2의 모든 실근을 치환해 구하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(t)=2의 근 t=0,2,4를 구한 뒤 f(a)=0(해 없음), f(a)=2(0,2,4), f(a)=4(-2,6)을 모아 합 10을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축을 $x=2$로 옮기고 연속인 새 구간 함수를 설계해 $f(a)=0$의 허근/범위 탈락과 $5$개 정수근 합을 추론하게 했다.",
    "primaryMethod": "$t=f(a)$로 치환해 $f(t)=2$의 해 $t=0, 2, 4$를 구한다.",
    "decisiveStep": "$f(a)\\ge 1$이므로 $f(a)=0$은 해가 없음을 가려내고 $a\\in\\{-2, 0, 2, 4, 6\\}$의 합을 구한다.",
    "crossConceptKeys": [
      "CC_PIECEWISE_FUNC",
      "CC_ABS_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_DOMAIN_BRANCH"
    ],
    "integrationPattern": "CASE_BRANCH",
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
    "points": 4.4,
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
    "category": "함수",
    "tags": [
      "이차함수의 최대·최소",
      "닮음"
    ],
    "content": "그림과 같이 $\\angle B=90^\\circ$이고 $\\overline{AB}=8$, $\\overline{BC}=12$인 직각삼각형 $ABC$에 점 $B$를 한 꼭짓점으로 하는 직사각형 $BDEF$가 내접하고 있다. 이 직사각형의 넓이의 최댓값은? [4.4점]<div style=\"margin:12px 0;text-align:center;\"><svg viewBox=\"0 0 240 175\" width=\"240\" height=\"175\" style=\"max-width:100%;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:6px;\"><polygon points=\"40,25 40,145 210,145\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"40\" y=\"85\" width=\"85\" height=\"60\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/><polyline points=\"40,135 50,135 50,145\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><text x=\"26\" y=\"28\" font-size=\"12\" font-weight=\"bold\">A</text><text x=\"26\" y=\"152\" font-size=\"12\" font-weight=\"bold\">B</text><text x=\"214\" y=\"152\" font-size=\"12\" font-weight=\"bold\">C</text><text x=\"25\" y=\"88\" font-size=\"11\" fill=\"#1d4ed8\">D</text><text x=\"129\" y=\"83\" font-size=\"11\" fill=\"#1d4ed8\">E</text><text x=\"122\" y=\"159\" font-size=\"11\" fill=\"#1d4ed8\">F</text><text x=\"18\" y=\"60\" font-size=\"11\" fill=\"#475569\">8</text><text x=\"160\" y=\"161\" font-size=\"11\" fill=\"#475569\">12</text></svg></div>",
    "choices": [
      "$16$",
      "$18$",
      "$20$",
      "$24$",
      "$28$"
    ],
    "answer": "④",
    "solution": "$\\overline{BF}=x$, $\\overline{BD}=y$ ($0<x<12$, $0<y<8$)라 하자.\n$\\triangle ADE\\sim\\triangle ABC$이므로 $\\overline{AD}:\\overline{AB}=\\overline{DE}:\\overline{BC}$, 즉\n$$(8-y):8=x:12 \\implies 8x=96-12y \\implies y=8-\\dfrac{2}{3}x$$\n이다. 따라서 직사각형 $BDEF$의 넓이 $S$는\n$$S=xy=x\\left(8-\\dfrac{2}{3}x\\right)=-\\dfrac{2}{3}x^2+8x=-\\dfrac{2}{3}(x-6)^2+24$$\n이므로 $x=6$일 때 넓이의 최댓값은 $24$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "summary": "∠B=90°인 직각삼각형 ABC(AB=8, BC=12) 내부에 점 B를 공유하며 내접하는 직사각형 BDEF 도식",
      "elements": [
        "triangle",
        "rectangle",
        "right-angle-mark",
        "labels"
      ],
      "mode": "RENDERED_SVG"
    },
    "solutionPlan": {
      "reason": "닮음비 (8-y):8=x:12로 y를 소거하고 이차함수 S=-2/3(x-6)^2+24의 최댓값 24를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원본에 없던 직각삼각형 내접 직사각형 SVG 도식을 직접 구현하고, 목표를 둘레에서 넓이의 최댓값으로 변경했다.",
    "primaryMethod": "닮음 $\\triangle ADE\\sim\\triangle ABC$로 두 변 $x, y$의 관계식 $y=8-\\dfrac{2}{3}x$를 세운다.",
    "decisiveStep": "넓이 $S=-\\dfrac{2}{3}(x-6)^2+24$를 완전제곱식으로 변형해 최댓값 $24$를 구한다.",
    "crossConceptKeys": [
      "CC_QUAD_EXTREMA",
      "CC_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_POSITIVE_VARS"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.4,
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
    "category": "함수",
    "tags": [
      "이차함수",
      "우함수",
      "정수 좌표"
    ],
    "content": "이차함수 $f(x)=-x^2+ax+b$에 대하여 함수 $h(x)=\\begin{cases} f(x) & (x\\ge 0) \\\\ f(-x) & (x<0) \\end{cases}$라 하자. 다음 조건을 만족시킬 때, $f(5)$의 값은? (단, $a>0$) [4.4점]<br>(가) 방정식 $h(x)=1$은 서로 다른 세 실근을 갖는다.<br>(나) 함수 $y=h(x)$의 그래프 위의 점 중 $y$좌표가 양의 정수인 점의 개수는 $17$개이다.",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "④",
    "solution": "$a>0$이므로 $x\\ge 0$에서 이차함수 $f(x)=-\\left(x-\\dfrac{a}{2}\\right)^2+\\dfrac{a^2}{4}+b$는 $x=\\dfrac{a}{2}>0$에서 최댓값 $M=\\dfrac{a^2}{4}+b$를 갖는다.\n함수 $y=h(x)$의 그래프는 $y$축에 대하여 대칭이므로 방정식 $h(x)=1$이 서로 다른 세 실근을 가지려면 직선 $y=1$이 점 $(0, h(0))$을 지나고 $M>1$이어야 한다.\n따라서 $h(0)=b=1$이다.\n$y=1$일 때 그래프 위의 점은 $x=0$과 $x=\\pm a$의 $3$개이고, $1<y<M$인 정수 $y$마다 대칭인 $4$개의 점이 존재한다.\n전체 양의 정수 $y$좌표 점의 개수가 $17$개이므로 $3+4k+2=17$($M$이 정수인 경우)에서 $k=3$, 즉 $M=5$이다. (만약 $M$이 정수가 아니면 $3+4k=17$이 되어 정수 $k$가 존재하지 않는다.)\n그러므로 $\\dfrac{a^2}{4}+1=5$에서 $a^2=16$이고 $a>0$이므로 $a=4$이다.\n따라서 $f(x)=-x^2+4x+1$이므로 $f(5)=-25+20+1=-4$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "reason": "우함수형 꺾인 이차함수 h(x)의 교점 개수와 양의 정수 y좌표 점 개수로 계수를 결정하는 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3실근 조건으로 b=1을 구하고 3+4k+2=17에서 최댓값 M=5, a=4를 확정해 f(5)=-4를 계산하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 기준선을 $y=1$, 격자 $y$좌표 점 개수를 $17$개로 재설계해 $M$이 정수이어야만 $3+4k+2=17$이 성립함을 추론하게 했다.",
    "primaryMethod": "$h(x)=1$의 서로 다른 세 실근 조건으로 $h(0)=b=1$을 확정한다.",
    "decisiveStep": "$3+4k+2=17$에서 $1<y<M$인 정수가 $3$개이고 $M=5$가 정수임을 이끌어낸다.",
    "crossConceptKeys": [
      "CC_QUAD_VERTEX",
      "CC_SYMMETRY_Y_AXIS"
    ],
    "conditionKeys": [
      "COND_DISTINCT_ROOTS",
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-100",
    "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
    "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(하)",
    "courseKey": "수학(하)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "category": "명제",
    "tags": [
      "명제의 부정",
      "절대부등식"
    ],
    "content": "[서술형 1] 명제 ‘어떤 실수 $x$에 대하여 $x^2+2kx+3k+4\\le 0$이다.’에 대하여 다음 물음에 답하시오. [6점]<br>(1) 주어진 명제의 부정을 말하시오.<br>(2) 주어진 명제의 부정이 참이 되도록 하는 정수 $k$의 개수를 구하시오.",
    "choices": [],
    "answer": "(1) 모든 실수 $x$에 대하여 $x^2+2kx+3k+4>0$이다. (2) $4$",
    "solution": "(1) ‘어떤’의 부정은 ‘모든’이고, ‘$\\le 0$’의 부정은 ‘$>0$’이므로 주어진 명제의 부정은\n‘모든 실수 $x$에 대하여 $x^2+2kx+3k+4>0$이다.’이다.\n(2) 모든 실수 $x$에 대하여 이차부등식 $x^2+2kx+3k+4>0$이 성립하려면 이차방정식 $x^2+2kx+3k+4=0$의 판별식 $D$가 $D<0$이어야 한다.\n$$\\dfrac{D}{4}=k^2-(3k+4)<0 \\implies k^2-3k-4<0 \\implies (k-4)(k+1)<0$$\n이므로 $-1<k<4$이다.\n따라서 정수 $k$는 $0, 1, 2, 3$의 $4$개이다.",
    "questionPlan": {
      "reason": "존재 명제의 부정과 절대 이차부등식의 판별식 조건을 결합한 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "(1) 전칭 명제로 부정한 뒤 (2) D/4=k^2-3k-4<0에서 정수 k 개수 4를 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 $x^2+2kx+3k+4\\le 0$의 부정이 엄격 부등식 $>0$이 되게 하고 (2)의 목표를 최솟값에서 정수 $k$의 개수로 전환했다.",
    "primaryMethod": "‘어떤’을 ‘모든’으로, ‘$\\le 0$’을 ‘$>0$’으로 부정한다.",
    "decisiveStep": "판별식 $\\dfrac{D}{4}=k^2-3k-4<0$에서 $-1<k<4$를 구해 정수 개수를 센다.",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-097",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "다항식",
    "tags": [
      "나머지정리",
      "인수정리"
    ],
    "content": "[서술형 2] 최고차항의 계수가 $1$인 삼차다항식 $f(x)$가 다음 조건을 만족시킬 때, $f(3)$의 값을 구하는 과정을 서술하시오. [7점]<br>(가) $f(x)$를 $x+1$로 나눈 나머지와 $x-2$로 나눈 나머지는 서로 같다.<br>(나) $f(x+1)+f(x)$는 $x^2-x$로 나누어떨어진다.",
    "choices": [],
    "answer": "$13$",
    "solution": "$f(x)=x^3+ax^2+bx+c$ ($a, b, c$는 상수)라 하자.\n조건 (가)와 나머지정리에 의하여 $f(-1)=f(2)$이므로\n$$-1+a-b+c=8+4a+2b+c \\implies 3a+3b=-9 \\implies a+b=-3$$\n이다.\n조건 (나)에서 $f(x+1)+f(x)$가 $x^2-x=x(x-1)$로 나누어떨어지므로 인수정리에 의하여 $x=0$과 $x=1$을 대입하면\n$f(1)+f(0)=0$이고 $f(2)+f(1)=0$이다.\n따라서 $f(0)=f(2)$이므로 $c=8+4a+2b+c$, 즉 $2a+b=-4$이다.\n$a+b=-3$과 $2a+b=-4$를 연립하여 풀면 $a=-1, b=-2$이다.\n또 $f(1)+f(0)=0$에서 $(1+a+b+c)+c=0$이므로\n$$(1-1-2+c)+c=0 \\implies 2c=2 \\implies c=1$$\n이다. 따라서 $f(x)=x^3-x^2-2x+1$이므로\n$$f(3)=27-9-6+1=13$$\n이다.",
    "questionPlan": {
      "reason": "삼차다항식의 나머지정리와 인수정리 조건을 연립해 f(3)을 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "f(-1)=f(2)와 f(0)=f(2)=-f(1)로부터 계수 a=-1, b=-2, c=1을 확정해 f(3)=13을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건 (나)를 $f(x+1)+f(x)$로 바꾸어 $f(0)=f(2)=-f(1)$ 관계를 끌어내고 $f(3)$을 구하도록 재설계했다.",
    "primaryMethod": "$f(x+1)+f(x)$에 $x=0, 1$을 대입해 $f(0)=f(2)=-f(1)$을 얻는다.",
    "decisiveStep": "$a+b=-3$과 $2a+b=-4$를 연립해 $a=-1, b=-2, c=1$을 확정한다.",
    "crossConceptKeys": [
      "CC_SYSTEM_LINEAR"
    ],
    "conditionKeys": [
      "COND_LEADING_COEFF_1"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-012",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
    "points": 7,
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
    "category": "함수",
    "tags": [
      "역함수의 존재 조건",
      "이차함수의 치역"
    ],
    "content": "[서술형 3] 정의역이 $\\{x\\mid b\\le x\\le 2\\}$이고 역함수가 존재하는 함수 $f(x)=x^2+ax+2$의 치역이 $\\{y\\mid -1\\le y\\le 14\\}$일 때, 두 상수 $a, b$의 값을 각각 구하는 과정을 서술하시오. (단, $a>0$) [7점]",
    "choices": [],
    "answer": "$a=4,\\ b=-1$",
    "solution": "이차함수 $f(x)=x^2+ax+2=\\left(x+\\dfrac{a}{2}\\right)^2+2-\\dfrac{a^2}{4}$의 그래프의 축은 $x=-\\dfrac{a}{2}$이다.\n$a>0$이므로 축 $-\\dfrac{a}{2}<0<2$이다.\n정의역 $\\{x\\mid b\\le x\\le 2\\}$에서 함수 $f$의 역함수가 존재하려면 $f$가 일대일대응(증가함수)이어야 하므로 $b\\ge -\\dfrac{a}{2}$이어야 한다.\n따라서 $f(x)$는 $x=2$에서 최댓값 $14$를 가지므로\n$$f(2)=4+2a+2=14 \\implies 2a=8 \\implies a=4$$\n이다. 이때 축은 $x=-2$이므로 $b\\ge -2$이다.\n또 $f(x)$는 $x=b$에서 최솟값 $-1$을 가지므로\n$$f(b)=b^2+4b+2=-1 \\implies b^2+4b+3=0 \\implies (b+1)(b+3)=0$$\n에서 $b\\ge -2$이므로 $b=-1$이다.\n따라서 $a=4, b=-1$이다.",
    "questionPlan": {
      "reason": "이차함수의 역함수 존재 조건으로 단조구간을 판별해 치역 양끝에서 계수 a, b를 구하는 서술형 문항임",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "a>0이므로 대칭축 -a/2<2에서 증가구간 b>=-a/2를 잡고 f(2)=14, f(b)=-1에서 a=4, b=-1을 구하는 해설임",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의역의 왼쪽 끝을 미지수 $b$로, $a>0$으로 부호를 반전시켜 증가구간 경계 $b\\ge -2$로 근을 가려내게 했다.",
    "primaryMethod": "$a>0$이므로 축 $x=-\\dfrac{a}{2}<2$를 확인해 $f$가 $[b, 2]$에서 증가해야 함을 세운다.",
    "decisiveStep": "$f(2)=14$로 $a=4$를 구하고 $b\\ge -2$ 조건으로 $b=-1$을 선택한다.",
    "crossConceptKeys": [
      "CC_QUAD_VERTEX"
    ],
    "conditionKeys": [
      "COND_BIJECTION",
      "COND_SIGN_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-106",
    "problemTypeKey": "PT_ONE_TO_ONE_BIJECTION",
    "templateKey": "TPL_BIJECTION_JUDGMENT_CONDITION"
  }
];
