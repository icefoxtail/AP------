window.examTitle = "25_제일고_2학기_기말_고1_유사4";
window.examDisplayTitle = "2025 제일고 2학기 기말고사 고1 수학 유사4";
window.examMeta = {
  "stem": "25_제일고_2학기_기말_고1_유사4",
  "sourceArchiveFile": "original/high/h1/2final/25_제일고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 4,
  "questionCount": 22,
  "totalScore": 100.0,
  "ans_seq": [
    2,
    5,
    1,
    4,
    2,
    3,
    5,
    1,
    3,
    4,
    2,
    5,
    1,
    4,
    3,
    5,
    2,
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "명제의 참과 거짓 판정",
    "tags": [
      "공통수학2",
      "명제",
      "양화사",
      "반례"
    ],
    "content": "다음 &lt;보기&gt;의 명제 중 참인 것만을 있는 대로 고른 것은? [3.5점]<br>&lt;보기&gt;<br>ㄱ. $3$의 배수이면 $9$의 배수이다.<br>ㄴ. 어떤 실수 $x$에 대하여 $x^2-4x+4\\le 0$이다.<br>ㄷ. 모든 실수 $x$에 대하여 $x^2+1>0$이다.<br>ㄹ. 실수 $x$에 대하여 $x^2=9$이면 $x=3$이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "ㄱ. $3$은 $3$의 배수이지만 $9$의 배수가 아니므로 거짓인 명제이다.\nㄴ. $x^2-4x+4=(x-2)^2\\le 0$을 만족시키는 실수 $x=2$가 존재하므로 참인 명제이다.\nㄷ. 모든 실수 $x$에 대하여 $x^2\\ge 0$이므로 $x^2+1\\ge 1>0$이 항상 성립한다. 따라서 참인 명제이다.\nㄹ. $x=-3$이면 $x^2=9$이지만 $x\\ne 3$이므로 거짓인 명제이다.\n따라서 참인 명제는 ㄴ, ㄷ이다.",
    "questionPlan": {
      "reason": "양화사와 반례 판정을 통해 참인 명제만 고르는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "각 보기 명제의 반례 및 성립 여부 판정으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "‘어떤’과 ‘모든’이 포함된 명제 및 조건문의 참·거짓을 반례로 판별하는 문항이다.",
    "primaryMethod": "ㄱ과 ㄹ은 반례($x=3$, $x=-3$)로 거짓임을 보이고, ㄴ은 완전제곱식에서 $x=2$의 존재로, ㄷ은 $x^2\\ge 0$으로 참임을 보인다.",
    "decisiveStep": "ㄴ의 부등식 $(x-2)^2\\le 0$이 $x=2$에서 성립함을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_QUANTIFIER_EXISTENTIAL"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-244",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "점과 직선의 평행이동",
    "tags": [
      "공통수학2",
      "도형의 이동",
      "평행이동",
      "직선"
    ],
    "content": "점 $(2, -1)$을 점 $(-1, 3)$으로 옮기는 평행이동에 의하여 직선 $2x-y+k=0$을 평행이동한 직선이 원점 $(0, 0)$을 지날 때, 상수 $k$의 값은? [3.5점]",
    "choices": [
      "$-14$",
      "$-13$",
      "$-12$",
      "$-11$",
      "$-10$"
    ],
    "answer": "⑤",
    "solution": "점 $(2, -1)$이 점 $(-1, 3)$으로 옮겨지므로 이 평행이동은 $x$축의 방향으로 $-3$만큼, $y$축의 방향으로 $4$만큼 평행이동한 것이다.\n따라서 직선 $2x-y+k=0$을 평행이동한 직선의 방정식은\n$2(x+3)-(y-4)+k=0 \\implies 2x-y+10+k=0$\n이 직선이 원점 $(0, 0)$을 지나므로 $10+k=0$에서 $k=-10$이다.",
    "questionPlan": {
      "reason": "점의 평행이동량을 구해 직선의 방정식에 적용하는 기본 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "평행이동 공식 적용 및 원점 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점의 이동에서 평행이동량을 읽고 도형의 방정식에 부호 반대로 대입하는 기본 문항이다.",
    "primaryMethod": "평행이동량 $(-3, 4)$를 구한 뒤 직선의 식에 $x\\to x+3$, $y\\to y-4$를 대입하고 $(0, 0)$을 대입한다.",
    "decisiveStep": "도형의 평행이동에서 $x$ 대신 $x+3$, $y$ 대신 $y-4$를 대입하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ORIGIN_PASSING"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-225",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-TANGENT",
    "conceptClusterKey": "H22-C2-03-TANGENT",
    "category": "원 위의 점에서의 접선",
    "tags": [
      "공통수학2",
      "원의 방정식",
      "접선",
      "넓이"
    ],
    "content": "원 $(x-2)^2+(y+1)^2=13$ 위의 점 $P(4, 2)$에서의 접선이 $x$축, $y$축과 만나는 점을 각각 $A, B$라 할 때, 삼각형 $OAB$의 넓이는? (단, $O$는 원점) [3.5점]",
    "choices": [
      "$\\dfrac{49}{3}$",
      "$\\dfrac{50}{3}$",
      "$17$",
      "$\\dfrac{52}{3}$",
      "$18$"
    ],
    "answer": "①",
    "solution": "원 $(x-2)^2+(y+1)^2=13$ 위의 점 $P(4, 2)$에서의 접선의 방정식은\n$(4-2)(x-2)+(2+1)(y+1)=13 \\implies 2x+3y=14$\n이 접선이 $x$축, $y$축과 만나는 점은 각각 $A(7, 0)$, $B\\left(0, \\dfrac{14}{3}\\right)$이다.\n따라서 삼각형 $OAB$의 넓이는 $\\dfrac{1}{2}\\times 7\\times \\dfrac{14}{3}=\\dfrac{49}{3}$이다.",
    "questionPlan": {
      "reason": "중심이 원점이 아닌 원 위의 점에서의 접선과 축으로 둘러싸인 넓이를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "접선의 방정식 공식과 절편 넓이 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 원 위의 점에서의 접선 공식을 세워 두 축과의 절편으로 넓이를 계산하는 문항이다.",
    "primaryMethod": "접선 공식 $(x_1-a)(x-a)+(y_1-b)(y-b)=r^2$으로 접선 $2x+3y=14$를 구해 넓이를 계산한다.",
    "decisiveStep": "점 $(4, 2)$를 접점 공식에 대입하여 $x$절편 $7$과 $y$절편 $\\frac{14}{3}$을 얻는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AXIS_INTERCEPT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-221",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_AT_POINT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "명제의 대우와 참 조건",
    "tags": [
      "공통수학2",
      "명제",
      "대우",
      "부등식"
    ],
    "content": "실수 $x, y$에 대하여 명제 “$x\\ge a$이고 $y\\ge 2$이면 $x+2y\\ge 7$이다.”의 대우가 참이 되도록 하는 실수 $a$의 최솟값은? [3.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "명제의 대우가 참이므로 원래 명제도 참이어야 한다.\n$x\\ge a$이고 $y\\ge 2$일 때 $x+2y\\ge a+4$이므로, 모든 $x\\ge a, y\\ge 2$에 대하여 $x+2y\\ge 7$이 성립하려면 $a+4\\ge 7$이어야 한다.\n따라서 $a\\ge 3$이므로 실수 $a$의 최솟값은 $3$이다.",
    "questionPlan": {
      "reason": "명제와 대우의 동치성을 이용해 부등식의 미정계수 최솟값을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대우의 참 조건을 원래 명제의 최솟값 부등식으로 전환해 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대우가 참이라는 조건을 원래 명제가 참일 조건으로 바꿔 이변수 일차식의 최솟값을 구하는 문항이다.",
    "primaryMethod": "대우와 원래 명제의 참·거짓이 같음을 이용해 $x+2y$의 최솟값 $a+4$가 $7$ 이상이 되도록 한다.",
    "decisiveStep": "$x\\ge a, y\\ge 2$에서 $x+2y\\ge a+4$임을 구해 $a+4\\ge 7$을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MINIMUM_BOUND"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-248",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "충분조건과 필요조건",
    "tags": [
      "공통수학2",
      "명제",
      "충분조건",
      "필요조건",
      "부등식"
    ],
    "content": "실수 $x$에 대한 세 조건<br>$p: |x-1|\\le 3$, $q: (x-a)(x-6)\\le 0$, $r: x\\le b$<br>에 대하여 $p$는 $q$이기 위한 충분조건이고, $r$은 $p$이기 위한 필요조건일 때, 실수 $a$의 최댓값과 실수 $b$의 최솟값의 합은? (단, $a<6$) [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "세 조건 $p, q, r$의 진리집합을 각각 $P, Q, R$이라 하면\n$P=\\{x\\mid -2\\le x\\le 4\\}$, $Q=\\{x\\mid a\\le x\\le 6\\}$, $R=\\{x\\mid x\\le b\\}$이다.\n$p$가 $q$이기 위한 충분조건이므로 $P\\subset Q$에서 $a\\le -2$이고, $a$의 최댓값은 $-2$이다.\n$r$이 $p$이기 위한 필요조건이므로 $P\\subset R$에서 $b\\ge 4$이고, $b$의 최솟값은 $4$이다.\n따라서 구하는 합은 $-2+4=2$이다.",
    "questionPlan": {
      "reason": "절댓값·이차부등식 진리집합의 포함관계로 충분·필요조건 경계를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "수직선 포함관계 $P\\subset Q$, $P\\subset R$ 판정으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 조건의 진리집합을 구해 포함관계에서 상수 $a, b$의 극값을 각각 구하는 중난도 문항이다.",
    "primaryMethod": "$P=[-2, 4]$, $Q=[a, 6]$, $R=(-\\infty, b]$를 구해 $P\\subset Q$와 $P\\subset R$을 부등식으로 푼다.",
    "decisiveStep": "충분·필요조건을 진리집합 포함관계 $P\\subset Q$, $P\\subset R$로 정확히 번역하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SUBSET_INCLUSION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-248",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-04",
    "subUnitKey": "H22-C2-04-CORE",
    "conceptClusterKey": "H22-C2-04-CORE",
    "category": "대칭이동을 이용한 거리의 합의 최솟값",
    "tags": [
      "공통수학2",
      "도형의 이동",
      "대칭이동",
      "최단거리"
    ],
    "content": "좌표평면 위의 점 $A(3, 1)$과 직선 $y=x$ 위의 점 $P$, $x$축 위의 점 $Q$에 대하여 $\\overline{AP}+\\overline{PQ}+\\overline{QA}$의 최솟값은? [3.8점]",
    "choices": [
      "$4$",
      "$3\\sqrt{2}$",
      "$2\\sqrt{5}$",
      "$2\\sqrt{6}$",
      "$5$"
    ],
    "answer": "③",
    "solution": "점 $A(3, 1)$을 직선 $y=x$에 대하여 대칭이동한 점을 $A'(1, 3)$, $x$축에 대하여 대칭이동한 점을 $A''(3, -1)$이라 하자.\n대칭이동의 성질에 의하여 $\\overline{AP}=\\overline{A'P}$, $\\overline{QA}=\\overline{QA''}$이므로\n$\\overline{AP}+\\overline{PQ}+\\overline{QA}=\\overline{A'P}+\\overline{PQ}+\\overline{QA''}\\ge \\overline{A'A''}$\n이다. 따라서 최솟값은\n$\\overline{A'A''}=\\sqrt{(3-1)^2+(-1-3)^2}=\\sqrt{4+16}=2\\sqrt{5}$\n이다.",
    "questionPlan": {
      "reason": "삼각형 둘레의 최솟값을 두 축·직선 대칭이동으로 직선 거리화하는 발전 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "두 대칭점 $A', A''$ 사이의 거리 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $A$를 $y=x$와 $x$축에 각각 대칭이동시켜 삼각형 둘레의 최솟값을 선분 길이로 바꾸는 문항이다.",
    "primaryMethod": "점 $A$의 $y=x$ 대칭점 $A'(1, 3)$과 $x$축 대칭점 $A''(3, -1)$을 구해 두 점 사이의 거리를 계산한다.",
    "decisiveStep": "$\\overline{AP}+\\overline{PQ}+\\overline{QA}$를 $\\overline{A'P}+\\overline{PQ}+\\overline{QA''}$로 펴서 $\\overline{A'A''}$로 잡는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MINIMUM_DISTANCE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-228",
    "problemTypeKey": "PT_MOVE_LINE_REFLECTION",
    "templateKey": "TT_LINE_REFLECTION_EQUATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-03",
    "subUnitKey": "H22-C2-03-TANGENT",
    "conceptClusterKey": "H22-C2-03-TANGENT",
    "category": "원 밖의 점에서 그은 접선의 기울기",
    "tags": [
      "공통수학2",
      "원의 방정식",
      "접선",
      "근과 계수의 관계"
    ],
    "content": "점 $P(4, 3)$에서 원 $(x-1)^2+(y+1)^2=5$에 그은 두 접선의 기울기를 각각 $m_1, m_2$라 할 때, $m_1+m_2$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "점 $P(4, 3)$을 지나고 기울기가 $m$인 직선의 방정식은 $mx-y-4m+3=0$이다.\n원의 중심 $(1, -1)$에서 이 직선까지의 거리가 반지름 $\\sqrt{5}$와 같아야 하므로\n$\\dfrac{|m+1-4m+3|}{\\sqrt{m^2+1}}=\\sqrt{5} \\implies |4-3m|=\\sqrt{5(m^2+1)}$\n양변을 제곱하여 정리하면 $9m^2-24m+16=5m^2+5$, 즉 $4m^2-24m+11=0$이다.\n판별식 $D/4=12^2-4\\times 11=100>0$이므로 서로 다른 두 실근 $m_1, m_2$가 존재한다.\n따라서 근과 계수의 관계에 의하여 $m_1+m_2=\\dfrac{24}{4}=6$이다.",
    "questionPlan": {
      "reason": "원 밖의 점에서 그은 두 접선의 기울기 합을 점과 직선 사이 거리와 근과 계수의 관계로 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$d=r$ 이차방정식 도출 및 근과 계수의 관계로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $(4, 3)$을 지나는 직선과 원의 중심 사이 거리 조건에서 $m$의 이차방정식을 세워 두 근의 합을 구하는 문항이다.",
    "primaryMethod": "기울기 $m$인 직선 $mx-y-4m+3=0$과 중심 $(1, -1)$ 사이의 거리가 $\\sqrt{5}$임을 이용해 $4m^2-24m+11=0$을 얻는다.",
    "decisiveStep": "점과 직선 사이의 거리 공식을 제곱해 $m$에 대한 이차방정식으로 정리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_VIETA_SUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-222",
    "problemTypeKey": "PT_CIRCLE_TANGENT",
    "templateKey": "TM_TANGENT_GIVEN_SLOPE"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "진실과 거짓 논리 추론",
    "tags": [
      "공통수학2",
      "명제",
      "추론",
      "진위 판정"
    ],
    "content": "$A, B, C, D$ 네 명의 학생이 수학 경시대회 금상 수상자 $1$명을 놓고 다음과 같이 말하였다.<br>$A$: “$C$가 금상을 받았다.”<br>$B$: “나는 금상을 받지 않았다.”<br>$C$: “$D$가 금상을 받았다.”<br>$D$: “$C$의 말은 거짓이다.”<br>네 사람 중 오직 한 사람만 참을 말하였을 때, 금상을 받은 학생은? [3.8점]",
    "choices": [
      "$B$",
      "$A$",
      "$C$",
      "$D$",
      "알 수 없다"
    ],
    "answer": "①",
    "solution": "$C$와 $D$의 말은 서로 모순이므로 $C$와 $D$ 중 정확히 한 사람만 참을 말하고 다른 한 사람은 거짓을 말하였다.\n네 사람 중 오직 한 사람만 참을 말하였으므로, 나머지 두 사람 $A$와 $B$의 말은 모두 거짓이어야 한다.\n$B$의 말 “나는 금상을 받지 않았다.”가 거짓이므로 금상을 받은 학생은 $B$이다.\n실제로 $B$가 수상자이면 $A, B, C$는 거짓이고 $D$만 참이 되어 조건을 모두 만족시킨다.",
    "questionPlan": {
      "reason": "오직 한 명만 참을 말할 때 모순쌍을 이용해 수상자를 추론하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "모순쌍 $(C, D)$ 분리 및 $B$의 거짓 진술 해석으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 부정 관계인 두 진술에서 유일한 참의 위치를 좁힌 뒤 나머지 진술이 모두 거짓임을 적용하는 추론 문항이다.",
    "primaryMethod": "$C$와 $D$가 모순쌍이므로 참인 사람 $1$명은 둘 중 하나이며, 따라서 $A$와 $B$가 모두 거짓임을 이용한다.",
    "decisiveStep": "$B$의 진술이 거짓이라는 결론에서 $B$가 수상자임을 즉시 확정하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CONTRADICTION_PAIR"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-244",
    "problemTypeKey": "PT_PROPOSITION_JUDGMENT",
    "templateKey": "TPL_PROPOSITION_TRUTH_JUDGMENT"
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
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-02",
    "subUnitKey": "H22-C2-02-RELATION",
    "conceptClusterKey": "H22-C2-02-RELATION",
    "category": "절편 방정식과 산술·기하평균",
    "tags": [
      "공통수학2",
      "직선의 방정식",
      "산술기하평균",
      "넓이"
    ],
    "content": "양수 $a, b$에 대하여 직선 $\\dfrac{x}{a}+\\dfrac{y}{b}=1$이 점 $(4, 9)$를 지날 때, 이 직선과 $x$축, $y$축으로 둘러싸인 삼각형의 넓이의 최솟값을 $m$, 넓이가 최소일 때의 $a+b$의 값을 $n$이라 하자. $m+n$의 값은? [4.0점]",
    "choices": [
      "$94$",
      "$96$",
      "$98$",
      "$100$",
      "$102$"
    ],
    "answer": "③",
    "solution": "직선 $\\dfrac{x}{a}+\\dfrac{y}{b}=1$이 점 $(4, 9)$를 지나므로 $\\dfrac{4}{a}+\\dfrac{9}{b}=1$이다.\n$a>0, b>0$이므로 산술평균과 기하평균의 관계에 의하여\n$1=\\dfrac{4}{a}+\\dfrac{9}{b}\\ge 2\\sqrt{\\dfrac{36}{ab}}=\\dfrac{12}{\\sqrt{ab}}$\n이므로 $\\sqrt{ab}\\ge 12$, 즉 $ab\\ge 144$이다.\n삼각형의 넓이는 $\\dfrac{1}{2}ab\\ge 72$이므로 최솟값 $m=72$이다.\n등호는 $\\dfrac{4}{a}=\\dfrac{9}{b}=\\dfrac{1}{2}$일 때 성립하므로 $a=8, b=18$이고 $n=a+b=26$이다.\n따라서 $m+n=72+26=98$이다.",
    "questionPlan": {
      "reason": "절편 직선이 정점을 지날 때 삼각형 넓이의 최솟값과 등호 조건에서의 $a+b$를 함께 묻는 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "산술·기하평균 부등식과 등호 성립 조건 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "산술·기하평균으로 넓이의 최솟값을 구하는 데 그치지 않고 등호 조건을 풀어 $a+b$까지 구해야 하는 문항이다.",
    "primaryMethod": "$\\frac{4}{a}+\\frac{9}{b}=1$에 산술·기하평균을 적용해 $ab\\ge 144$를 얻고, 등호 조건 $\\frac{4}{a}=\\frac{9}{b}=\\frac{1}{2}$로 $a, b$를 구한다.",
    "decisiveStep": "넓이가 최소일 때 $\\frac{4}{a}=\\frac{9}{b}=\\frac{1}{2}$가 성립함을 이용해 $a=8, b=18$을 찾는 단계이다.",
    "crossConceptKeys": [
      "CC_AMGM_EQUALITY"
    ],
    "conditionKeys": [
      "COND_AMGM_EQUALITY"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-216",
    "problemTypeKey": "PT_POINT_LINE_DISTANCE",
    "templateKey": "TPL_DISTANCE_AREA_APPLICATION"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "합성함수와 역함수의 함숫값",
    "tags": [
      "공통수학2",
      "함수",
      "대응관계",
      "합성함수",
      "역함수"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 두 함수 $f:X\\to X$, $g:X\\to X$가 오른쪽 그림과 같을 때, $(g\\circ f)(1)+(f^{-1}\\circ g)(3)$의 값은? [4.0점]<br><svg viewBox=\"0 0 320 175\" width=\"310\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><defs><marker id=\"arr10\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><ellipse cx=\"55\" cy=\"96\" rx=\"28\" ry=\"66\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><ellipse cx=\"160\" cy=\"96\" rx=\"28\" ry=\"66\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><ellipse cx=\"265\" cy=\"96\" rx=\"28\" ry=\"66\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"50\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">X</text><text x=\"155\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">X</text><text x=\"260\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e293b\">X</text><text x=\"104\" y=\"34\" font-size=\"12\" font-style=\"italic\" fill=\"#2563eb\">f</text><text x=\"209\" y=\"34\" font-size=\"12\" font-style=\"italic\" fill=\"#2563eb\">g</text><path d=\"M 85 44 Q 107 32 130 44\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\" marker-end=\"url(#arr10)\"/><path d=\"M 190 44 Q 212 32 235 44\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\" marker-end=\"url(#arr10)\"/><text x=\"45\" y=\"56\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"45\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"45\" y=\"112\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"45\" y=\"140\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"155\" y=\"56\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"155\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"155\" y=\"112\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"155\" y=\"140\" font-size=\"12\" fill=\"#0f172a\">4</text><text x=\"263\" y=\"56\" font-size=\"12\" fill=\"#0f172a\">1</text><text x=\"263\" y=\"84\" font-size=\"12\" fill=\"#0f172a\">2</text><text x=\"263\" y=\"112\" font-size=\"12\" fill=\"#0f172a\">3</text><text x=\"263\" y=\"140\" font-size=\"12\" fill=\"#0f172a\">4</text><line x1=\"60\" y1=\"52\" x2=\"148\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr10)\"/><line x1=\"60\" y1=\"80\" x2=\"148\" y2=\"136\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr10)\"/><line x1=\"60\" y1=\"108\" x2=\"148\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr10)\"/><line x1=\"60\" y1=\"136\" x2=\"148\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr10)\"/><line x1=\"168\" y1=\"52\" x2=\"256\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr10)\"/><line x1=\"168\" y1=\"80\" x2=\"256\" y2=\"136\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr10)\"/><line x1=\"168\" y1=\"108\" x2=\"256\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr10)\"/><line x1=\"168\" y1=\"136\" x2=\"256\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"1.4\" marker-end=\"url(#arr10)\"/></svg>",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "그림에서 $f(1)=3$, $g(3)=3$이므로\n$(g\\circ f)(1)=g(f(1))=g(3)=3$이다.\n또 $g(3)=3$이고 $f(1)=3$에서 $f^{-1}(3)=1$이므로\n$(f^{-1}\\circ g)(3)=f^{-1}(g(3))=f^{-1}(3)=1$이다.\n따라서 구하는 값은 $3+1=4$이다.",
    "questionPlan": {
      "reason": "화살표 대응도에서 합성함수와 역함수의 합성을 읽는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대응도에서 $f(1), g(3), f^{-1}(3)$ 값을 읽어 합산하면 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "화살표 대응도에서 정방향 합성과 역함수의 대응을 함께 읽어 합산하는 문항이다.",
    "primaryMethod": "그림에서 $f(1)=3$, $g(3)=3$을 읽고, $f^{-1}(3)=1$을 역추적하여 더한다.",
    "decisiveStep": "$f(1)=3$으로부터 $f^{-1}(3)=1$을 읽어내는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_COMPOSITION_INVERSE"
    ],
    "conditionKeys": [
      "COND_BIJECTION_MAPPING"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-FUNCTION_BASIC",
    "category": "무리함수 그래프가 지나는 사분면",
    "tags": [
      "공통수학2",
      "무리함수",
      "사분면",
      "정수"
    ],
    "content": "무리함수 $y=-\\sqrt{9-3x}+k$의 그래프가 제$1, 3, 4$사분면만을 지나도록 하는 모든 정수 $k$의 값의 합은? [4.0점]",
    "choices": [
      "$1$",
      "$3$",
      "$4$",
      "$6$",
      "$10$"
    ],
    "answer": "②",
    "solution": "함수 $y=-\\sqrt{9-3x}+k=-\\sqrt{-3(x-3)}+k$의 정의역은 $\\{x\\mid x\\le 3\\}$이고 시작점은 $(3, k)$이며 왼쪽 아래로 뻗어 나간다.\n그래프가 제$1, 3, 4$사분면만을 지나려면 시작점이 제$1$사분면에 있어야 하므로 $k>0$이어야 한다.\n또한 제$2$사분면을 지나지 않고 제$4$사분면을 지나려면 $y$절편이 음수여야 하므로\n$f(0)=-\\sqrt{9}+k=k-3<0 \\implies k<3$\n이다. 따라서 $0<k<3$이므로 정수 $k$는 $1, 2$이고 그 합은 $1+2=3$이다.",
    "questionPlan": {
      "reason": "무리함수의 시작점과 y절편 부호로 특정 사분면만 지날 정수 조건을 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$k>0$과 $f(0)<0$ 연립으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제1, 3, 4사분면만 지나기 위한 시작점 조건($k>0$)과 $y$절편 조건($f(0)<0$)을 동시에 세워야 하는 문항이다.",
    "primaryMethod": "시작점 $(3, k)$에서 $k>0$을 얻고, $y$절편 $k-3<0$을 연립해 $0<k<3$을 구한다.",
    "decisiveStep": "제$4$사분면을 지나면서 제$2$사분면을 피하기 위해 $f(0)=0$을 제외한 $f(0)<0$을 세우는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_Y_INTERCEPT_SIGN"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "그래프에서의 합성과 역함수",
    "tags": [
      "공통수학2",
      "함수",
      "역함수",
      "합성함수",
      "그래프"
    ],
    "content": "함수 $y=f(x)$의 그래프와 직선 $y=x$가 오른쪽 그림과 같을 때, $(f\\circ f)(2)+f^{-1}(6)$의 값은? [4.0점]<br><svg viewBox=\"0 0 240 230\" width=\"230\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"25\" y1=\"195\" x2=\"220\" y2=\"195\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"210\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"214\" y=\"189\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"40\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"23\" y=\"207\" font-size=\"10\" fill=\"#475569\">O</text><line x1=\"35\" y1=\"195\" x2=\"205\" y2=\"25\" stroke=\"#94a3b8\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/><text x=\"190\" y=\"34\" font-size=\"10\" fill=\"#64748b\">y=x</text><polyline points=\"35,172 80,127 103,82 148,59 185,48\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"165\" y=\"72\" font-size=\"11\" fill=\"#2563eb\">y=f(x)</text><line x1=\"80\" y1=\"127\" x2=\"80\" y2=\"195\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"35\" y1=\"127\" x2=\"103\" y2=\"127\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"103\" y1=\"82\" x2=\"103\" y2=\"195\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"35\" y1=\"82\" x2=\"148\" y2=\"82\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"148\" y1=\"59\" x2=\"148\" y2=\"195\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"35\" y1=\"59\" x2=\"171\" y2=\"59\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><line x1=\"171\" y1=\"59\" x2=\"171\" y2=\"195\" stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/><circle cx=\"80\" cy=\"127\" r=\"3\" fill=\"#0f172a\"/><circle cx=\"103\" cy=\"82\" r=\"3\" fill=\"#0f172a\"/><circle cx=\"148\" cy=\"59\" r=\"3\" fill=\"#0f172a\"/><text x=\"77\" y=\"208\" font-size=\"10\" fill=\"#0f172a\">2</text><text x=\"100\" y=\"208\" font-size=\"10\" fill=\"#0f172a\">3</text><text x=\"145\" y=\"208\" font-size=\"10\" fill=\"#0f172a\">5</text><text x=\"168\" y=\"208\" font-size=\"10\" fill=\"#0f172a\">6</text><text x=\"23\" y=\"131\" font-size=\"10\" fill=\"#0f172a\">3</text><text x=\"23\" y=\"86\" font-size=\"10\" fill=\"#0f172a\">5</text><text x=\"23\" y=\"63\" font-size=\"10\" fill=\"#0f172a\">6</text></svg>",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "그래프와 직선 $y=x$에서 점의 좌표를 차례로 읽으면\n$f(2)=3$, $f(3)=5$, $f(5)=6$\n이다. 따라서\n$(f\\circ f)(2)=f(f(2))=f(3)=5$\n이고, $f(5)=6$이므로 $f^{-1}(6)=5$이다.\n그러므로 $(f\\circ f)(2)+f^{-1}(6)=5+5=10$이다.",
    "questionPlan": {
      "reason": "직선 $y=x$를 이용해 그래프에서 합성과 역함수 값을 읽는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "그래프 좌표 판독으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 $y=x$를 매개로 함숫값을 축에 옮겨 $(f\\circ f)(2)$와 $f^{-1}(6)$을 구하는 문항이다.",
    "primaryMethod": "그래프에서 $f(2)=3$, $f(3)=5$, $f(5)=6$을 차례로 읽어 합산한다.",
    "decisiveStep": "$f(5)=6$으로부터 $f^{-1}(6)=5$를 읽는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_COMPOSITION_INVERSE"
    ],
    "conditionKeys": [
      "COND_YX_REFLECTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "유리함수 그래프의 성질",
    "tags": [
      "공통수학2",
      "유리함수",
      "점근선",
      "대칭성"
    ],
    "content": "유리함수 $y=\\dfrac{3x-5}{x-2}$의 그래프에 대한 설명으로 옳은 것만을 &lt;보기&gt;에서 있는 대로 고른 것은? [4.2점]<br>&lt;보기&gt;<br>ㄱ. 두 점근선의 방정식은 $x=2$, $y=3$이다.<br>ㄴ. 직선 $y=x+1$에 대하여 대칭이다.<br>ㄷ. $y=\\dfrac{1}{x}$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 것이다.<br>ㄹ. 제$3$사분면을 지나지 않는다.",
    "choices": [
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "$y=\\dfrac{3x-5}{x-2}=\\dfrac{3(x-2)+1}{x-2}=\\dfrac{1}{x-2}+3$이다.\nㄱ. 두 점근선의 방정식은 $x=2$, $y=3$이다. (참)\nㄴ. 대칭의 중심 $(2, 3)$이 직선 $y=x+1$ 위에 있고 기울기가 $1$이므로 직선 $y=x+1$에 대하여 대칭이다. (참)\nㄷ. $y=\\dfrac{1}{x}$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 것이다. (거짓)\nㄹ. $x<0$이면 $x-2<-2$이므로 $\\dfrac{1}{x-2}>-\\dfrac{1}{2}$이고, $y=\\dfrac{1}{x-2}+3>\\dfrac{5}{2}>0$이다. 따라서 $x<0$일 때 항상 $y>0$이므로 제$3$사분면을 지나지 않는다. (참)\n그러므로 옳은 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "reason": "유리함수를 표준형으로 변형해 점근선, 직선 대칭성, 평행이동 부호, 사분면을 판정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "표준형 변형 후 각 보기 진위 판정으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 평행이동 부호 함정(ㄷ)과 $x<0$에서의 부호 판정(ㄹ)을 함께 묻는 문항이다.",
    "primaryMethod": "표준형 $y=\\frac{1}{x-2}+3$으로 고친 뒤 대칭 중심 $(2, 3)$과 $x<0$에서의 $y$ 부호를 확인한다.",
    "decisiveStep": "$x<0$일 때 $y>\\frac{5}{2}>0$임을 보여 제$3$사분면을 지나지 않음을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ASYMPTOTE_SYMMETRY"
    ],
    "integrationPattern": "DIRECT",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-259",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "두 유리함수의 점근선과 넓이",
    "tags": [
      "공통수학2",
      "유리함수",
      "점근선",
      "넓이"
    ],
    "content": "두 유리함수 $y=\\dfrac{2x+1}{x-a}$와 $y=\\dfrac{ax+5}{x+2}$의 그래프의 네 점근선으로 둘러싸인 직사각형의 넓이가 $21$일 때, 양수 $a$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "유리함수 $y=\\dfrac{2x+1}{x-a}$의 점근선은 $x=a$, $y=2$이고,\n유리함수 $y=\\dfrac{ax+5}{x+2}$의 점근선은 $x=-2$, $y=a$이다.\n$a>0$이므로 직사각형의 가로 길이는 $a-(-2)=a+2$, 세로 길이는 $|a-2|$이다.\n넓이가 $21$이므로 $(a+2)|a-2|=21$이다.\n(i) $0<a<2$일 때: $4-a^2=21 \\implies a^2=-17$ (해 없음)\n(ii) $a>2$일 때: $a^2-4=21 \\implies a^2=25$이므로 $a=5$ ($a>0$)\n따라서 $a=5$이다.",
    "questionPlan": {
      "reason": "두 유리함수의 점근선이 만드는 직사각형 넓이 방정식에서 양수 미정계수를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "절댓값 경우 분류와 이차방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 사이의 거리 $|a-2|$에서 $a<2$와 $a>2$의 경우를 나누어 확인해야 하는 문항이다.",
    "primaryMethod": "네 점근선 $x=a, x=-2, y=2, y=a$로 넓이 식 $(a+2)|a-2|=21$을 세워 푼다.",
    "decisiveStep": "세로 길이를 $|a-2|$로 놓고 $a>2$인 경우만 실근을 가짐을 확인하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ABSOLUTE_VALUE_CASE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-261",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-07-FUNCTION_INVERSE",
    "category": "일차함수의 합성과 역함수",
    "tags": [
      "공통수학2",
      "일차함수",
      "역함수",
      "합성함수"
    ],
    "content": "일차함수 $f(x)=ax+b$ ($a>0$)에 대하여 $f^{-1}(5)=1$이고 $(f\\circ f)(2)=17$일 때, $f(4)$의 값은? (단, $a, b$는 상수) [4.2점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "③",
    "solution": "$f^{-1}(5)=1$이므로 $f(1)=a+b=5$, 즉 $b=5-a$이다.\n그러면 $f(2)=2a+b=a+5$이므로\n$(f\\circ f)(2)=f(a+5)=a(a+5)+5-a=a^2+4a+5=17$\n이다. 정리하면 $a^2+4a-12=(a+6)(a-2)=0$이고 $a>0$이므로 $a=2$이다.\n따라서 $b=3$, $f(x)=2x+3$이므로 $f(4)=11$이다.",
    "questionPlan": {
      "reason": "역함수 조건과 합성함수 조건을 연립해 일차함수를 결정하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "이차방정식 풀이 및 $a>0$ 선택으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 조건으로 $b$를 소거한 뒤 합성함숫값 조건을 $a$의 이차방정식으로 풀어내는 문항이다.",
    "primaryMethod": "$f(1)=5$에서 $b=5-a$를 대입해 $(f\\circ f)(2)=a^2+4a+5=17$을 푼다.",
    "decisiveStep": "방정식 $(a+6)(a-2)=0$에서 $a>0$ 조건으로 $a=2$를 선택하는 단계이다.",
    "crossConceptKeys": [
      "CC_FUNCTION_COMPOSITION_INVERSE"
    ],
    "conditionKeys": [
      "COND_POSITIVE_SLOPE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-255",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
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
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "번분수식 정리와 항등식",
    "tags": [
      "공통수학2",
      "유리식",
      "번분수",
      "항등식"
    ],
    "content": "분모를 $0$으로 만들지 않는 모든 실수 $x$에 대하여<br>$\\dfrac{1}{1-\\dfrac{1}{2-\\dfrac{1}{x}}}=a+\\dfrac{b}{x-1}$<br>일 때, 상수 $a, b$에 대하여 $a^2+b^2$의 값은? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "안쪽 분모부터 차례로 정리하면\n$2-\\dfrac{1}{x}=\\dfrac{2x-1}{x}$이므로\n$1-\\dfrac{1}{2-\\dfrac{1}{x}}=1-\\dfrac{x}{2x-1}=\\dfrac{x-1}{2x-1}$이다.\n따라서 좌변은 $\\dfrac{2x-1}{x-1}=\\dfrac{2(x-1)+1}{x-1}=2+\\dfrac{1}{x-1}$이다.\n그러므로 $a=2, b=1$이고 $a^2+b^2=2^2+1^2=5$이다.",
    "questionPlan": {
      "reason": "번분수식을 간단히 한 뒤 유리함수의 표준형과 계수를 비교하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "안쪽에서 바깥쪽으로 식 정리 및 표준형 분리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3단 번분수식을 정리한 결과를 $a+\\frac{b}{x-1}$ 꼴의 표준형으로 분리해 $a, b$를 구하는 문항이다.",
    "primaryMethod": "가장 안쪽 분수 $2-\\frac{1}{x}$부터 역수를 취하며 정리해 $\\frac{2x-1}{x-1}=2+\\frac{1}{x-1}$을 얻는다.",
    "decisiveStep": "$\\frac{2x-1}{x-1}$을 몫과 나머지로 분리해 $2+\\frac{1}{x-1}$로 바꾸는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_IDENTITY_COEFF"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-259",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-09-FUNCTION_BASIC",
    "category": "무리함수 그래프 위의 도형",
    "tags": [
      "공통수학2",
      "무리함수",
      "직사각형",
      "넓이"
    ],
    "content": "오른쪽 그림과 같이 두 무리함수 $y=\\sqrt{4x}$, $y=\\sqrt{x}$의 그래프가 있다. 곡선 $y=\\sqrt{4x}$ 위의 점 $A$에서 $x$축에 평행한 직선을 그어 곡선 $y=\\sqrt{x}$와 만나는 점을 $D$라 하고, 두 점 $A, D$에서 $x$축에 내린 수선의 발을 각각 $B, C$라 하자. 직사각형 $ABCD$의 가로의 길이가 세로의 길이의 $3$배일 때, 직사각형 $ABCD$의 넓이는? [4.5점]<br><svg viewBox=\"0 0 250 185\" width=\"240\" height=\"178\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:8px auto;font-family:sans-serif;\"><line x1=\"20\" y1=\"155\" x2=\"235\" y2=\"155\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"170\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"228\" y=\"149\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"40\" y=\"24\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"23\" y=\"167\" font-size=\"10\" fill=\"#475569\">O</text><path d=\"M 35 155 Q 75 75 215 35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M 35 155 Q 105 110 220 82\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"2\"/><text x=\"145\" y=\"42\" font-size=\"10\" fill=\"#2563eb\">y=√(4x)</text><text x=\"180\" y=\"102\" font-size=\"10\" fill=\"#0f766e\">y=√x</text><rect x=\"68\" y=\"96\" width=\"110\" height=\"59\" fill=\"rgba(37,99,235,0.08)\" stroke=\"#334155\" stroke-width=\"1.4\"/><circle cx=\"68\" cy=\"96\" r=\"2.8\" fill=\"#0f172a\"/><circle cx=\"178\" cy=\"96\" r=\"2.8\" fill=\"#0f172a\"/><text x=\"60\" y=\"90\" font-size=\"11\" fill=\"#0f172a\">A</text><text x=\"64\" y=\"168\" font-size=\"11\" fill=\"#0f172a\">B</text><text x=\"174\" y=\"168\" font-size=\"11\" fill=\"#0f172a\">C</text><text x=\"180\" y=\"90\" font-size=\"11\" fill=\"#0f172a\">D</text></svg>",
    "choices": [
      "$36$",
      "$48$",
      "$54$",
      "$64$",
      "$72$"
    ],
    "answer": "②",
    "solution": "점 $A$의 $x$좌표를 $a$ ($a>0$)이라 하면 $A(a, 2\\sqrt{a})$이다.\n점 $D$는 $y=\\sqrt{x}$ 위에서 $A$와 $y$좌표가 같으므로 $\\sqrt{x_D}=2\\sqrt{a}$에서 $x_D=4a$, 즉 $D(4a, 2\\sqrt{a})$이다.\n따라서 직사각형 $ABCD$의 가로의 길이는 $\\overline{AD}=4a-a=3a$, 세로의 길이는 $\\overline{AB}=2\\sqrt{a}$이다.\n가로의 길이가 세로의 길이의 $3$배이므로 $3a=3(2\\sqrt{a})$, 즉 $a=2\\sqrt{a}$이다.\n$a>0$이므로 양변을 제곱하면 $a^2=4a$에서 $a=4$이다.\n그러므로 가로의 길이는 $12$, 세로의 길이는 $4$이고, 넓이는 $12\\times 4=48$이다.",
    "questionPlan": {
      "reason": "두 무리함수 그래프 사이에 내접하는 직사각형의 변의 길이 비로부터 넓이를 구하는 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$A, D$ 좌표 매개변수 설정 및 비율 방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 $A$의 좌표를 $(a, 2\\sqrt{a})$로 두고 같은 높이의 점 $D$ 좌표를 구해 가로·세로 비율 조건을 세우는 문항이다.",
    "primaryMethod": "$A(a, 2\\sqrt{a})$에서 $D(4a, 2\\sqrt{a})$를 구해 $3a=6\\sqrt{a}$로부터 $a=4$를 얻는다.",
    "decisiveStep": "점 $D$의 $x$좌표가 $4a$임을 구해 가로 길이를 $3a$로 나타내는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SAME_Y_COORD"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-269",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_GRAPH_ORDER_INTERVAL"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-07",
    "subUnitKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "conceptClusterKey": "H22-C2-07-FUNCTION_COMPOSITION",
    "category": "구간별 함수의 합성과 그래프의 넓이",
    "tags": [
      "공통수학2",
      "함수",
      "합성함수",
      "구간별함수",
      "넓이"
    ],
    "content": "$0\\le x\\le 2$에서 정의된 두 함수<br>$f(x)=\\begin{cases} 2x & (0\\le x\\le 1) \\\\ -2x+4 & (1<x\\le 2) \\end{cases}$, $g(x)=\\begin{cases} x+1 & (0\\le x\\le 1) \\\\ -2x+4 & (1<x\\le 2) \\end{cases}$<br>에 대하여 함수 $y=(g\\circ f)(x)$의 그래프와 $x$축, $y$축 및 직선 $x=2$로 둘러싸인 부분의 넓이는? [4.5점]",
    "choices": [
      "$\\dfrac{7}{4}$",
      "$2$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{5}{2}$",
      "$\\dfrac{11}{4}$"
    ],
    "answer": "④",
    "solution": "$f(x)$의 값에 따라 $g(f(x))$를 구간별로 구하면 다음과 같다.\n(i) $0\\le x\\le \\dfrac{1}{2}$일 때: $0\\le f(x)=2x\\le 1$이므로 $(g\\circ f)(x)=2x+1$\n(ii) $\\dfrac{1}{2}<x\\le 1$일 때: $1<f(x)=2x\\le 2$이므로 $(g\\circ f)(x)=-2(2x)+4=-4x+4$\n(iii) $1<x\\le \\dfrac{3}{2}$일 때: $1\\le f(x)=-2x+4<2$이고, $x=\\dfrac{3}{2}$에서 $f\\left(\\dfrac{3}{2}\\right)=1$이므로 $g(1)=2$, $1<x<\\dfrac{3}{2}$에서는 $(g\\circ f)(x)=-2(-2x+4)+4=4x-4$\n(iv) $\\dfrac{3}{2}<x\\le 2$일 때: $0\\le f(x)=-2x+4<1$이므로 $(g\\circ f)(x)=(-2x+4)+1=-2x+5$\n따라서 각 구간에서의 넓이의 합은\n$\\dfrac{1+2}{2}\\times\\dfrac{1}{2}+\\dfrac{2+0}{2}\\times\\dfrac{1}{2}+\\dfrac{0+2}{2}\\times\\dfrac{1}{2}+\\dfrac{2+1}{2}\\times\\dfrac{1}{2}=\\dfrac{3}{4}+\\dfrac{1}{2}+\\dfrac{1}{2}+\\dfrac{3}{4}=\\dfrac{5}{2}$\n이다.",
    "questionPlan": {
      "reason": "두 구간별 일차함수의 합성함수를 $f(x)$의 치역 경계로 4구간 분할하여 넓이를 구하는 심화 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "4개 구간별 식 도출 및 사다리꼴·삼각형 넓이 합산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수 $g(f(x))$를 그리기 위해 $f(x)=1$이 되는 경계 $x=\\frac{1}{2}, \\frac{3}{2}$로 구간을 나누어야 하는 고난도 문항이다.",
    "primaryMethod": "$f(x)=1$을 기준으로 $[0, 2]$를 네 구간으로 나누어 $(g\\circ f)(x)$의 직선식을 구한 뒤 넓이를 합산한다.",
    "decisiveStep": "$f(x)$의 치역이 $1$을 지나는 $x=\\frac{1}{2}, \\frac{3}{2}$에서 구간을 4개로 분할하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_PIECEWISE_BREAKPOINT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-253",
    "problemTypeKey": "PT_COMPOSITION_EVALUATION",
    "templateKey": "TPL_COMPOSITION_VALUE_DIRECT"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "전칭명제의 부정과 이차부등식",
    "tags": [
      "공통수학2",
      "서술형",
      "명제",
      "부정",
      "판별식"
    ],
    "content": "[서술형 1] 실수 전체의 집합에서 명제 “모든 실수 $x$에 대하여 $x^2-2kx+3k+4>0$이다.”의 부정을 쓰고, 원래의 명제가 참이 되도록 하는 정수 $k$의 개수를 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "부정: “어떤 실수 $x$에 대하여 $x^2-2kx+3k+4\\le 0$이다.”, 정수 $k$의 개수는 $4$",
    "solution": "주어진 명제의 부정은\n“어떤 실수 $x$에 대하여 $x^2-2kx+3k+4\\le 0$이다.”\n이다.\n한편, 원래의 명제가 참이 되려면 모든 실수 $x$에 대하여 이차부등식 $x^2-2kx+3k+4>0$이 항상 성립해야 하므로 이차방정식 $x^2-2kx+3k+4=0$의 판별식 $D$가 $D<0$이어야 한다.\n$\\dfrac{D}{4}=(-k)^2-(3k+4)=k^2-3k-4<0$\n$(k-4)(k+1)<0 \\implies -1<k<4$\n따라서 이를 만족시키는 정수 $k$는 $0, 1, 2, 3$의 $4$개이다.",
    "questionPlan": {
      "reason": "전칭명제의 부정을 서술하고 절대이차부등식의 판별식으로 정수 개수를 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부정 문장 서술 및 판별식 $D<0$ 부등식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "‘모든’을 ‘어떤’으로, 부등호 ‘>’를 ‘\\le’로 정확히 부정하고, 원래 명제의 참 조건을 판별식으로 구하는 서술형 문항이다.",
    "primaryMethod": "명제의 부정을 쓴 뒤 원래 명제가 항상 성립할 조건 $D/4=k^2-3k-4<0$을 풀어 정수 $k$를 센다.",
    "decisiveStep": "부정 문장에서 ‘모든’을 ‘어떤’으로, ‘$>$’를 ‘$\\le$’로 바꾸는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DISCRIMINANT_NEG"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-248",
    "problemTypeKey": "PT_NEC_SUFF_RELATION",
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-09",
    "subUnitKey": "H22-C2-09-FUNCTION_INVERSE",
    "conceptClusterKey": "H22-C2-09-FUNCTION_INVERSE",
    "category": "무리함수와 역함수의 교점 개수",
    "tags": [
      "공통수학2",
      "서술형",
      "무리함수",
      "역함수",
      "교점"
    ],
    "content": "[서술형 2] 무리함수 $f(x)=\\sqrt{2x-3}+k$의 그래프와 그 역함수 $y=f^{-1}(x)$의 그래프가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위를 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$1<k\\le\\dfrac{3}{2}$",
    "solution": "함수 $f(x)=\\sqrt{2x-3}+k$는 정의역 $\\left\\{x\\,\\middle|\\,x\\ge \\dfrac{3}{2}\\right\\}$에서 증가하므로, $y=f(x)$와 $y=f^{-1}(x)$의 교점은 모두 직선 $y=x$ 위에 있다.\n따라서 방정식 $\\sqrt{2x-3}+k=x$, 즉 $\\sqrt{2x-3}=x-k$가 $x\\ge \\dfrac{3}{2}$에서 서로 다른 두 실근을 가져야 한다.\n양변을 제곱하기 전 $x-k\\ge 0$, 즉 $x\\ge k$이어야 하며, $f(x)$의 시작점 $\\left(\\dfrac{3}{2}, k\\right)$가 직선 $y=x$ 위 또는 아래쪽에 있어야 교점이 두 개 생기므로 $k\\le \\dfrac{3}{2}$이다.\n양변을 제곱하여 정리하면 $(x-k)^2=2x-3 \\implies x^2-2(k+1)x+k^2+3=0$이다.\n이 이차방정식이 서로 다른 두 실근을 가지려면 판별식 $D$가\n$\\dfrac{D}{4}=(k+1)^2-(k^2+3)=2k-2>0 \\implies k>1$\n이어야 한다. 또한 $k>1$일 때 작은 근 $x_1=k+1-\\sqrt{2k-2}$에 대하여\n$x_1-\\dfrac{3}{2}=k-\\dfrac{1}{2}-\\sqrt{2k-2}$에서 $\\left(k-\\dfrac{1}{2}\\right)^2-(2k-2)=\\left(k-\\dfrac{3}{2}\\right)^2\\ge 0$이고 $k-\\dfrac{1}{2}>0$이므로 $x_1\\ge \\dfrac{3}{2}$가 항상 성립한다.\n따라서 구하는 실수 $k$의 값의 범위는 $1<k\\le \\dfrac{3}{2}$이다.",
    "questionPlan": {
      "reason": "무리함수와 역함수의 그래프가 서로 다른 두 점에서 만나는 조건을 접할 때와 시작점이 $y=x$ 위에 있을 때로 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "$y=x$ 연립, 접선 판별식 $D>0$, 시작점 경계 $k\\le \\frac{3}{2}$ 확인으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수와 역함수의 교점 $2$개 조건에서 접할 때($k=1$)와 시작점이 $y=x$를 지날 때($k=\\frac{3}{2}$)를 모두 정확히 판정해야 하는 최고난도 서술형 문항이다.",
    "primaryMethod": "$\\sqrt{2x-3}=x-k$에서 $x\\ge k$와 $x\\ge \\frac{3}{2}$를 확인한 뒤 판별식 $D/4=2k-2>0$과 시작점 조건 $k\\le \\frac{3}{2}$를 연립한다.",
    "decisiveStep": "시작점 $\\left(\\frac{3}{2}, k\\right)$가 직선 $y=x$ 위 또는 아래에 있어야 교점이 $2$개가 됨($k\\le \\frac{3}{2}$)을 밝히는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TANGENCY_AND_ENDPOINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-271",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-FUNCTION_BASIC",
    "category": "부분분수 분해와 유리식의 합",
    "tags": [
      "공통수학2",
      "서술형",
      "유리식",
      "부분분수"
    ],
    "content": "[서술형 3] 함수 $f(x)=\\dfrac{1}{x(x+3)}$에 대하여<br>$f(1)+f(4)+f(7)+\\cdots+f(3n-2)=\\dfrac{10}{31}$<br>을 만족시키는 자연수 $n$의 값을 구하는 과정을 서술하시오. [7.5점]",
    "choices": [],
    "answer": "$10$",
    "solution": "부분분수 분해 공식에 의하여\n$f(x)=\\dfrac{1}{x(x+3)}=\\dfrac{1}{3}\\left(\\dfrac{1}{x}-\\dfrac{1}{x+3}\\right)$\n이다. 주어진 식의 좌변에 차례로 대입하면\n$\\begin{aligned} f(1)+f(4)+\\cdots+f(3n-2) &= \\dfrac{1}{3}\\left\\{\\left(1-\\dfrac{1}{4}\\right)+\\left(\\dfrac{1}{4}-\\dfrac{1}{7}\\right)+\\cdots+\\left(\\dfrac{1}{3n-2}-\\dfrac{1}{3n+1}\\right)\\right\\} \\\\ &= \\dfrac{1}{3}\\left(1-\\dfrac{1}{3n+1}\\right)=\\dfrac{n}{3n+1} \\end{aligned}$\n이다. 따라서 $\\dfrac{n}{3n+1}=\\dfrac{10}{31}$에서 $31n=30n+10$이므로 $n=10$이다.",
    "questionPlan": {
      "reason": "간격이 $3$인 부분분수 분해의 망원합에서 합이 주어진 값일 때 자연수 $n$을 구하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부분분수 분해, 인접항 소거, 일차방정식 풀이로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분분수 분해의 계수 $\\frac{1}{3}$과 $3$씩 증가하는 수열의 망원 소거를 정확히 처리해 $n$을 구하는 서술형 문항이다.",
    "primaryMethod": "$f(x)=\\frac{1}{3}(\\frac{1}{x}-\\frac{1}{x+3})$으로 분해해 망원합 $\\frac{n}{3n+1}$을 구한 뒤 $\\frac{10}{31}$과 같다고 둔다.",
    "decisiveStep": "계수 $\\frac{1}{3}$을 묶어낸 뒤 첫 항과 마지막 항만 남기고 $\\frac{n}{3n+1}$로 정리하는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TELESCOPING_SUM"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-259",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7.5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학2",
    "courseKey": "공통수학2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-06",
    "subUnitKey": "H22-C2-06-CORE",
    "conceptClusterKey": "H22-C2-06-CORE",
    "category": "대우와 귀류법을 이용한 증명",
    "tags": [
      "공통수학2",
      "서술형",
      "명제",
      "대우",
      "귀류법"
    ],
    "content": "[서술형 4] 자연수 $n$에 대하여 명제 “$n^2$이 $3$의 배수이면 $n$은 $3$의 배수이다.”가 참임을 대우를 이용하여 증명하고, 이를 바탕으로 $\\sqrt{3}$이 유리수가 아님을 귀류법으로 증명하시오. [7.5점]",
    "choices": [],
    "answer": "증명 완료",
    "solution": "(1) 주어진 명제의 대우는 “$n$이 $3$의 배수가 아니면 $n^2$은 $3$의 배수가 아니다.”이다.\n$n$이 $3$의 배수가 아니므로 음이 아닌 정수 $k$에 대하여 $n=3k+1$ 또는 $n=3k+2$로 나타낼 수 있다.\n- $n=3k+1$일 때: $n^2=(3k+1)^2=3(3k^2+2k)+1$이므로 $3$의 배수가 아니다.\n- $n=3k+2$일 때: $n^2=(3k+2)^2=3(3k^2+4k+1)+1$이므로 $3$의 배수가 아니다.\n따라서 대우가 참이므로 원래의 명제도 참이다.\n\n(2) $\\sqrt{3}$이 유리수라고 가정하면 서로소인 두 자연수 $p, q$에 대하여 $\\sqrt{3}=\\dfrac{q}{p}$로 나타낼 수 있다.\n양변을 제곱하면 $q^2=3p^2$이므로 $q^2$은 $3$의 배수이고, (1)에 의하여 $q$도 $3$의 배수이다.\n$q=3m$ ($m$은 자연수)로 놓으면 $9m^2=3p^2$, 즉 $p^2=3m^2$이므로 $p^2$이 $3$의 배수이고 (1)에 의하여 $p$도 $3$의 배수이다.\n이는 $p$와 $q$가 서로소라는 가정에 모순이다.\n따라서 $\\sqrt{3}$은 유리수가 아니다.",
    "questionPlan": {
      "reason": "대우 증명법과 귀류법을 단계적으로 결합해 무리수임을 증명하는 서술형 문항이다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나머지 $1, 2$ 경우 분류 대우 증명 및 서로소 모순 도출로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대우를 이용한 $3$의 배수 판정 증명과 이를 활용한 $\\sqrt{3}$ 무리수 귀류법 증명을 한 흐름으로 완성하는 서술형 문항이다.",
    "primaryMethod": "(1) $n=3k+1, 3k+2$로 나누어 대우를 증명하고, (2) $\\sqrt{3}=\\frac{q}{p}$ (서로소)에서 $p, q$가 모두 $3$의 배수임을 보여 모순을 이끈다.",
    "decisiveStep": "(1)의 결과를 두 번 적용해 $q$와 $p$가 모두 $3$의 배수임을 보여 서로소 가정과 모순을 밝히는 단계이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_COPRIME_CONTRADICTION"
    ],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-249",
    "problemTypeKey": "PT_CONTRADICTION_PROOF",
    "templateKey": null
  }
];
