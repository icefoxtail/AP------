/* 백발백중_공통수학2_유리함수_P99-103_유사 */
window.examTitle = "백발백중_공통수학2_유리함수_P99-103_유사";
window.examDisplayTitle = "백발백중_공통수학2_유리함수_P99-103_유사";
window.examMeta = {
  "stem": "백발백중_공통수학2_유리함수_P99-103_유사",
  "sourceType": "TEXTBOOK",
  "bookName": "백발백중",
  "sourcePdfTitle": "백발백중_공통수학2(하) (2022개정).pdf",
  "sourcePdfFileId": "1A52XLv33QvN62fNrdegQHfZ_kZxEmGdr",
  "pageRange": "P99-103",
  "grade": "고1",
  "subject": "공통수학2",
  "curriculum": "2022",
  "questionCount": 24,
  "generatedAt": "2026-11-27",
  "generationMode": "STRICT_VARIANT"
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "P99-Q17",
    "sourceLocation": "P99 #17",
    "displayNo": 1,
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "유리함수 $f(x)=\\dfrac{a}{x-3}$에 대하여 $(f\\circ g\\circ f)(x)=-\\dfrac{16}{3x-9}$를 만족시키는 함수 $g(x)$가 존재하고 $g(1)=0$일 때, 양수 $a$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "$$(f\\circ g\\circ f)(x)=-\\frac{16}{3x-9} \\implies f\\left(g\\left(\\frac{a}{x-3}\\right)\\right)=-\\frac{16}{3x-9} \\quad \\cdots\\cdots,\\text{㉠}$$ $\\dfrac{a}{x-3}=1$로 놓으면 $a=x-3$, 즉 $x=a+3$이므로 ㉠의 양변에 $x=a+3$을 대입하면 $$f(g(1))=-\\frac{16}{3(a+3)-9}=-\\frac{16}{3a}$$ 이때 $g(1)=0$이므로 $$f(0)=-\\frac{16}{3a}$$ $$f(0)=\\frac{a}{0-3}=-\\frac{a}{3}$$ 이므로 $$-\\frac{a}{3}=-\\frac{16}{3a} \\implies 3a^2=48 \\implies a^2=16$$ $$\\therefore; a=4 \\quad (\\because,a>0)$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 항등식과 함숫값 조건을 대수적으로 대입하여 양수 a를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "f(x)=1이 되는 x=a+3을 대입하여 f(0)의 값을 비교하는 순수 대수 계산 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수 g(x)의 식을 직접 구하지 않고 f(x)=1이 되는 x=a+3을 역산하여 대입하는 치환 추론이 필요한 3단계 문항이다.",
    "primaryMethod": "합성함수 등식 f(g(a/(x-3)))=-16/(3x-9)에 a/(x-3)=1이 되는 x=a+3을 대입하고 g(1)=0을 이용해 양수 a를 구한다.",
    "decisiveStep": "a/(x-3)=1을 만족하는 x=a+3을 대입하여 미지의 함수 g(x)를 g(1)=0으로 소거하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_COMPOSITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-263",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 2,
    "sourceQid": "P99-Q18",
    "sourceLocation": "P99 #18",
    "displayNo": 2,
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "함수 $f(x)=\\dfrac{x+6}{x}$에 대하여 두 함수 $y=f(x)$, $y=f^{-1}(x)$의 그래프가 서로 다른 두 점에서 만날 때, 이 두 점 사이의 거리는?",
    "choices": [
      "$\\sqrt{46}$",
      "$4\\sqrt{3}$",
      "$7$",
      "$\\sqrt{51}$",
      "$5\\sqrt{2}$"
    ],
    "answer": "⑤",
    "solution": "$$f(x)=\\frac{x+6}{x}=\\frac{6}{x}+1$$ 두 함수 $y=f(x)$, $y=f^{-1}(x)$의 그래프의 교점은 함수 $y=f(x)$의 그래프와 직선 $y=x$의 교점과 같다. 방정식 $f(x)=x$에서 $$\\frac{x+6}{x}=x \\implies x^2-x-6=0 \\implies (x+2)(x-3)=0$$ $$\\therefore; x=-2 ;\\text{또는}; x=3$$ 따라서 두 교점의 좌표는 $(-2,-2)$, $(3,3)$이므로 두 점 사이의 거리는 $$\\sqrt{{3-(-2)}^2+{3-(-2)}^2}=\\sqrt{25+25}=5\\sqrt{2}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수와 그 역함수의 그래프의 두 교점 사이의 거리를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수와의 교점을 y=x와의 교점으로 전환해 이차방정식과 두 점 사이의 거리 공식을 적용하는 2~3단계 문항이다.",
    "primaryMethod": "유리함수 y=(x+6)/x와 역함수 y=f^{-1}(x)의 교점을 y=x와의 연립방정식 x^2-x-6=0으로 구해 두 점 (-2,-2), (3,3) 사이의 거리를 계산한다.",
    "decisiveStep": "y=f(x)와 y=f^{-1}(x)의 교점이 직선 y=x 위에 있음을 이용해 (x+6)/x=x로 놓는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE",
      "H22-C2-01-COORDINATE_METRIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-265",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 3,
    "sourceQid": "P99-Q19",
    "sourceLocation": "P99 #19",
    "displayNo": 3,
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "두 함수 $f(x)=x-3$, $g(x)=\\dfrac{3x}{x+2}$에 대하여 $(f\\circ h)(x)=g(x)$를 만족시키는 함수 $y=h(x)$의 그래프의 개형으로 알맞은 것은?",
    "choices": [
      "점근선이 $x=-2$, $y=3$이고 점 $(-1,0)$, $(0,2)$를 지나는 쌍곡선",
      "점근선이 $x=-2$, $y=3$이고 점 $(1,0)$, $(0,4)$를 지나는 쌍곡선",
      "점근선이 $x=-2$, $y=6$이고 점 $(1,0)$, $(0,9)$를 지나는 쌍곡선",
      "점근선이 $x=-2$, $y=6$이고 점 $(-1,0)$, $(0,3)$을 지나는 쌍곡선",
      "점근선이 $x=-2$, $y=0$이고 제$2$사분면과 제$4$사분면 쪽에 그려지는 쌍곡선"
    ],
    "answer": "④",
    "solution": "일차함수 $f(x)=x-3$의 역함수 $f^{-1}(x)$를 구하면 $$y=x-3 \\implies x=y+3 \\implies f^{-1}(x)=x+3$$ $(f\\circ h)(x)=g(x)$의 양변의 왼쪽에 $f^{-1}$를 합성하면 $$h(x)=(f^{-1}\\circ g)(x)=f^{-1}(g(x))=\\frac{3x}{x+2}+3$$ $$=\\frac{3x+3(x+2)}{x+2}=\\frac{6x+6}{x+2}=\\frac{6(x+2)-6}{x+2}=-\\frac{6}{x+2}+6$$ 따라서 함수 $y=h(x)$의 그래프는 함수 $y=-\\dfrac{6}{x}$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $6$만큼 평행이동한 것이므로 두 점근선의 방정식은 $x=-2$, $y=6$이고, $x$절편은 $(-1,0)$, $y$절편은 $(0,3)$인 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수 조건으로부터 함수 y=h(x)의 점근선과 절편에 따른 그래프 개형을 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 합성을 통해 유리함수의 식을 구하고 표준형 변환으로 점근선과 절편을 확인하는 2~3단계 문항이다.",
    "primaryMethod": "일차함수 f(x)=x-3의 역함수 f^{-1}(x)=x+3을 이용해 h(x)=(f^{-1}∘g)(x)=-6/(x+2)+6을 구하고 점근선과 절편을 찾는다.",
    "decisiveStep": "(f∘h)(x)=g(x)에서 h(x)=f^{-1}(g(x))=3x/(x+2)+3으로 정리해 표준형 -6/(x+2)+6으로 변형하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_COMPOSITION",
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-260",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 4,
    "sourceQid": "P99-Q20",
    "sourceLocation": "P99 #20",
    "displayNo": 4,
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "두 함수 $f(x)=\\dfrac{ax+4}{x-3}$와 $g(x)$가 다음 두 조건을 만족시킨다.\n\n\n(가) $x\\ne\\dfrac{7}{2}$일 때 $(f\\circ g)(x)=\\dfrac{2x-14}{2x-7}$ (나) $g^{-1}(4)=3$\n\n\n함수 $y=f(x)$의 그래프가 직선 $y=x+b$에 대하여 대칭일 때, $a+b$의 값은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "①",
    "solution": "조건 (나)에서 $g^{-1}(4)=3$이므로 $$g(3)=4$$ 조건 (가)의 등식 $f(g(x))=\\dfrac{2x-14}{2x-7}$의 양변에 $x=3$을 대입하면 $$f(g(3))=\\frac{6-14}{6-7}=8 \\implies f(4)=8$$ $$f(4)=\\frac{4a+4}{4-3}=4a+4=8 \\implies 4a=4 \\implies a=1$$ 따라서 $$f(x)=\\frac{x+4}{x-3}=\\frac{(x-3)+7}{x-3}=\\frac{7}{x-3}+1$$ 이므로 함수 $y=f(x)$의 그래프의 두 점근선의 방정식은 $x=3$, $y=1$이다. 함수 $y=f(x)$의 그래프는 두 점근선의 교점 $(3,1)$을 지나고 기울기가 $1$ 또는 $-1$인 직선에 대하여 대칭이므로 직선 $y=x+b$는 점 $(3,1)$을 지난다. $$1=3+b \\implies b=-2$$ $$\\therefore; a+b=1+(-2)=-1$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수와 역함수 함숫값 조건 및 대칭 직선의 조건으로 상수 a, b를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 조건과 합성함수 식을 결합해 미정계수를 구하고 유리함수의 대칭축 성질까지 연결하는 3단계 복합 문항이다.",
    "primaryMethod": "g^{-1}(4)=3에서 g(3)=4를 얻어 (f∘g)(3)=f(4)=8로 a=1을 구하고, 두 점근선의 교점 (3,1)이 대칭축 y=x+b 위에 있음을 이용해 b=-2를 구한다.",
    "decisiveStep": "g(3)=4를 조건 (가)에 대입해 f(4)=8로부터 a=1을 확정한 뒤 점근선의 교점 (3,1)을 대칭 직선에 대입하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_COMPOSITION",
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-261",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 5,
    "sourceQid": "P100-Q21",
    "sourceLocation": "P100 #21",
    "displayNo": 5,
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "함수 $y=\\dfrac{k}{x}$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 그래프가 제$3$사분면을 지나지 않도록 하는 상수 $k$의 값의 범위는? (단, $k\\ne 0$)",
    "choices": [
      "$k>6$",
      "$0<k\\le 6$",
      "$k<0$ 또는 $0<k\\le 6$",
      "$0<k<6$",
      "$k<0$ 또는 $k\\ge 6$"
    ],
    "answer": "③",
    "solution": "함수 $y=\\dfrac{k}{x}$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 그래프의 식은 $$y=\\frac{k}{x-2}+3$$ 이므로 두 점근선의 방정식은 $x=2$, $y=3$이다. (i) $k<0$일 때: 점근선의 교점 $(2,3)$이 제$1$사분면에 있고 그래프는 점근선 기준으로 왼쪽 위($x<2$, $y>3$)와 오른쪽 아래($x>2$, $y<3$)에 그려지므로 $k$의 값에 관계없이 제$3$사분면을 지나지 않는다. (ii) $k>0$일 때: 그래프가 제$3$사분면을 지나지 않으려면 $x=0$일 때의 함숫값($y$절편)이 $0$ 이상이어야 하므로 $$\\frac{k}{0-2}+3 \\ge 0 \\implies -\\frac{k}{2} \\ge -3 \\implies k \\le 6$$ 그런데 $k>0$이므로 $0<k\\le 6$이다. (i), (ii)에서 구하는 상수 $k$의 값의 범위는 $$k<0 ;\\text{또는}; 0<k\\le 6$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 유리함수의 그래프가 제3사분면을 지나지 않을 상수 k의 범위를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비례상수 k의 부호에 따라 그래프 개형을 두 경우로 분류하고 y절편의 부호 조건을 결합해야 하므로 오답률이 높은 3단계 문항이다.",
    "primaryMethod": "평행이동한 식 y=k/(x-2)+3에서 k<0일 때와 k>0일 때로 경우를 나누고, k>0일 때 y절편 -k/2+3>=0 조건을 풀어 k<0 또는 0<k<=6을 구한다.",
    "decisiveStep": "k<0인 경우 항상 제3사분면을 지나지 않음을 빠뜨리지 않고 k>0에서 y절편이 0 이상인 조건과 합치는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-262",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
  },
  {
    "id": 6,
    "sourceQid": "P100-Q22",
    "sourceLocation": "P100 #22",
    "displayNo": 6,
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "유리함수 $y=\\dfrac{bx-c}{ax+1}$의 그래프가 두 직선 $x=-\\dfrac{1}{3}$, $y=2$를 점근선으로 하고 점 $(0,-2)$를 지날 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은?",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "②",
    "solution": "주어진 그래프의 두 점근선의 방정식이 $x=-\\dfrac{1}{3}$, $y=2$이므로 함수의 식을 $$y=\\frac{k}{x+\\dfrac{1}{3}}+2 \\quad (k\\ne 0)$$ 이라 하자. 이 함수의 그래프가 점 $(0,-2)$를 지나므로 $$-2=\\frac{k}{0+\\dfrac{1}{3}}+2 \\implies 3k=-4 \\implies k=-\\frac{4}{3}$$ 따라서 $$y=\\frac{-\\dfrac{4}{3}}{x+\\dfrac{1}{3}}+2=\\frac{-4}{3x+1}+2=\\frac{-4+2(3x+1)}{3x+1}=\\frac{6x-2}{3x+1}$$ 이 식이 $y=\\dfrac{bx-c}{ax+1}$과 일치하므로 $$a=3,\\quad b=6,\\quad c=2$$ $$\\therefore; a+b+c=3+6+2=11$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "발문 그림에 주어진 점근선 x=-1/3, y=2와 y절편 (0, -2)를 표준형에 대입해 일반형으로 통분하는 대수 풀이이므로 별도의 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프에서 점근선과 y절편을 읽어 표준형을 세운 뒤 일반형 계수를 비교하는 2단계 문항이다.",
    "primaryMethod": "그래프의 점근선 x=-1/3, y=2와 지나는 점 (0,-2)로부터 y=k/(x+1/3)+2의 k=-4/3을 구해 (6x-2)/(3x+1)로 정리한다.",
    "decisiveStep": "분모의 상수항이 1인 꼴 (bx-c)/(ax+1)에 맞춰 분모·분자에 3을 곱해 a=3, b=6, c=2를 비교하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-263",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 7,
    "sourceQid": "P100-Q23",
    "sourceLocation": "P100 #23",
    "displayNo": 7,
    "sourceOrdinal": 7,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "함수 $y=\\dfrac{4x-5}{x-2}$의 그래프가 두 직선 $y=x+a$, $y=-x+b$에 대하여 대칭일 때, $a+b$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $a$, $b$는 상수이다.)",
    "choices": [],
    "answer": "$8$",
    "solution": "$$y=\\frac{4x-5}{x-2}=\\frac{4(x-2)+3}{x-2}=\\frac{3}{x-2}+4$$ 이므로 주어진 함수의 그래프의 점근선의 방정식은 $x=2$, $y=4$이다. 유리함수의 그래프는 두 점근선의 교점 $(2,4)$를 지나고 기울기가 $1$ 또는 $-1$인 두 직선에 대하여 대칭이므로 점 $(2,4)$는 두 직선 $y=x+a$, $y=-x+b$ 위의 점이다. $$4=2+a,\\quad 4=-2+b$$ 에서 $a=2$, $b=6$이다. $$\\therefore; a+b=2+6=8$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 유리함수 식에서 대칭인 두 직선의 y절편을 구하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 변환으로 점근선의 교점을 구해 두 대칭 직선에 직접 대입하는 기본 1~2단계 문항이다.",
    "primaryMethod": "유리함수 y=(4x-5)/(x-2)=3/(x-2)+4의 점근선의 교점 (2,4)를 두 대칭축 y=x+a, y=-x+b에 대입하여 a=2, b=6을 구한다.",
    "decisiveStep": "두 대칭축이 점근선의 교점 (2,4)를 지난다는 성질을 적용하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-261",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 8,
    "sourceQid": "P100-Q24",
    "sourceLocation": "P100 #24",
    "displayNo": 8,
    "sourceOrdinal": 8,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "두 함수 $f(x)=\\dfrac{7x-10}{2x-4}$, $g(x)$와 $x\\ne 2$, $x\\ne\\dfrac{7}{2}$인 모든 실수 $x$에 대하여 $(f\\circ g)(x)=x$, $(g\\circ f)(x)=x$일 때, 함수 $y=g(x)$의 그래프의 점근선의 방정식은 $x=\\alpha$, $y=\\beta$이다. $10\\alpha\\beta$의 값을 구하고, 그 풀이 과정을 서술하시오.",
    "choices": [],
    "answer": "$70$",
    "solution": "$(f\\circ g)(x)=x$, $(g\\circ f)(x)=x$이므로 함수 $g(x)$는 함수 $f(x)$의 역함수이다. $y=\\dfrac{7x-10}{2x-4}$라 하면 $$y(2x-4)=7x-10 \\implies 2xy-4y=7x-10$$ $$(2y-7)x=4y-10 \\implies x=\\frac{4y-10}{2y-7}$$ $x$와 $y$를 서로 바꾸면 $y=\\dfrac{4x-10}{2x-7}$이므로 $$g(x)=\\frac{4x-10}{2x-7}=\\frac{2(2x-7)+4}{2x-7}=\\frac{2}{x-\\dfrac{7}{2}}+2$$ 따라서 함수 $y=g(x)$의 그래프의 점근선의 방정식은 $$x=\\frac{7}{2},\\quad y=2$$ 이므로 $\\alpha=\\dfrac{7}{2}$, $\\beta=2$이다. $$\\therefore; 10\\alpha\\beta=10\\times\\frac{7}{2}\\times 2=70$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수가 항등함수가 되는 조건으로부터 역함수의 점근선을 구하는 서답형 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수의 정의를 인식해 유리함수의 역함수 식과 점근선을 구하는 2단계 서답형 문항이다.",
    "primaryMethod": "(f∘g)(x)=(g∘f)(x)=x로부터 g(x)=f^{-1}(x)=(4x-10)/(2x-7)을 구하고 점근선 x=7/2, y=2를 찾아 10αβ=70을 계산한다.",
    "decisiveStep": "합성 결과가 항등함수인 조건에서 g=f^{-1}임을 판별하여 역함수 식과 점근선을 도출하는 단계",
    "crossConceptKeys": [
      "H22-C2-07-FUNCTION_INVERSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-261",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 9,
    "sourceQid": "P101-Q01",
    "sourceLocation": "P101 #01",
    "displayNo": 9,
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "$a+b+c=0$, $abc\\ne 0$일 때, $\\dfrac{\\dfrac{2c}{ab}+\\dfrac{2a}{bc}+\\dfrac{2b}{ca}}{\\dfrac{1}{a}+\\dfrac{1}{b}+\\dfrac{1}{c}}$의 값은?",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$a+b+c=0$이므로 곱셈공식의 변형에 의하여 $$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=-2(ab+bc+ca)$$ 주어진 번분수식의 분모와 분자에 $abc$를 각각 곱하여 정리하면 $$\\frac{\\dfrac{2c}{ab}+\\dfrac{2a}{bc}+\\dfrac{2b}{ca}}{\\dfrac{1}{a}+\\dfrac{1}{b}+\\dfrac{1}{c}}=\\frac{2(a^2+b^2+c^2)}{ab+bc+ca}$$ $$=\\frac{2\\times{-2(ab+bc+ca)}}{ab+bc+ca}=-4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리식의 통분과 곱셈공식의 변형을 이용하는 순수 대수 계산 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모·분자에 abc를 곱하고 a^2+b^2+c^2=-2(ab+bc+ca)를 대입하여 약분하는 대수식 변형 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "번분수식 정리와 다항식 곱셈공식 변형을 결합해 약분하는 2단계 문항이다.",
    "primaryMethod": "번분수식의 분모·분자에 abc를 곱해 2(a^2+b^2+c^2)/(ab+bc+ca)로 정리한 뒤 a+b+c=0에서 a^2+b^2+c^2=-2(ab+bc+ca)를 대입해 -4를 구한다.",
    "decisiveStep": "분모·분자에 abc를 곱하여 번분수식을 정리하고 a^2+b^2+c^2=-2(ab+bc+ca)로 약분하는 단계",
    "crossConceptKeys": [
      "H22-C-01-POLYNOMIAL_BASIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-263",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 10,
    "sourceQid": "P101-Q02",
    "sourceLocation": "P101 #02",
    "displayNo": 10,
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "함수 $f(x)=\\dfrac{ax+b}{x+c}$의 정의역을 $A$, 치역을 $B$라 할 때, $A-B={-3}$, $B-A={4}$이고, 함수 $y=f(x)$의 그래프가 점 $(1,3)$을 지날 때, $a+b+c$의 값은? (단, $a$, $b$, $c$는 상수이고, $b\\ne ac$이다.)",
    "choices": [
      "$-16$",
      "$-15$",
      "$-14$",
      "$-13$",
      "$-12$"
    ],
    "answer": "④",
    "solution": "$$f(x)=\\frac{ax+b}{x+c}=\\frac{a(x+c)+b-ac}{x+c}=\\frac{b-ac}{x+c}+a$$ 이므로 함수 $f(x)$의 정의역은 $A={x\\mid x\\ne -c\\text{인 실수}}$, 치역은 $B={y\\mid y\\ne a\\text{인 실수}}$이다. 이때 $a=-c$이면 $A-B=\\varnothing$, $B-A=\\varnothing$이므로 $a\\ne -c$이고, $$A-B={a},\\quad B-A={-c}$$ 이다. 조건에서 $A-B={-3}$, $B-A={4}$이므로 $$a=-3,\\quad -c=4 \\implies c=-4$$ 따라서 $f(x)=\\dfrac{-3x+b}{x-4}$이고, 이 그래프가 점 $(1,3)$을 지나므로 $$3=\\frac{-3+b}{1-4} \\implies -3+b=-9 \\implies b=-6$$ $$\\therefore; a+b+c=(-3)+(-6)+(-4)=-13$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정의역과 치역의 차집합 조건 및 지나는 점으로 유리함수의 미정계수를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의역 R\\{-c}와 치역 R\\{a}의 차집합 원소를 비교하여 a, c를 구하고 (1, 3)을 대입하는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 점근선(제외 원소)을 집합의 차집합 연산과 결합해 해석해야 하는 3단계 문항이다.",
    "primaryMethod": "정의역 A=R\\{-c}와 치역 B=R\\{a}의 차집합 A-B={a}={-3}, B-A={-c}={4}에서 a=-3, c=-4를 구하고 점 (1,3)을 대입해 b=-6을 구한다.",
    "decisiveStep": "실수 전체에서 한 원소씩 제외된 두 집합의 차집합 A-B={a}, B-A={-c}임을 해석하는 단계",
    "crossConceptKeys": [
      "H22-C2-05-CORE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-263",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_ASYMPTOTE_POINT"
  },
  {
    "id": 11,
    "sourceQid": "P101-Q03",
    "sourceLocation": "P101 #03",
    "displayNo": 11,
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "함수 $y=\\dfrac{3x+4}{x-1}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하면 함수 $y=\\dfrac{7}{x-5}+8$의 그래프와 일치한다고 할 때, 상수 $m$, $n$에 대하여 $m+n$의 값은?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$$y=\\frac{3x+4}{x-1}=\\frac{3(x-1)+7}{x-1}=\\frac{7}{x-1}+3$$ 이므로 이 함수의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 그래프의 식은 $$y=\\frac{7}{x-m-1}+3+n$$ 이 식이 $y=\\dfrac{7}{x-5}+8$과 일치하므로 $$-m-1=-5,\\quad 3+n=8$$ 에서 $m=4$, $n=5$이다. $$\\therefore; m+n=4+5=9$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 평행이동 식을 비교하여 이동량 m, n을 구하는 기본 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반형을 표준형 y=7/(x-1)+3으로 고쳐 점근선 이동량을 비교하는 단순 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 표준형 변환과 평행이동 공식을 직접 적용하는 1~2단계 기본 문항이다.",
    "primaryMethod": "유리함수 y=(3x+4)/(x-1)을 표준형 y=7/(x-1)+3으로 변형한 뒤 평행이동한 식 y=7/(x-5)+8과 비교해 m=4, n=5를 구한다.",
    "decisiveStep": "표준형 변환 후 점근선의 교점 (1,3)이 (5,8)로 이동함을 비교하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-260",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
  },
  {
    "id": 12,
    "sourceQid": "P101-Q04",
    "sourceLocation": "P101 #04",
    "displayNo": 12,
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "함수 $y=\\dfrac{3x-10}{x-4}$의 그래프와 중심이 점 $(4,3)$인 원이 서로 다른 네 점에서 만날 때, 이 네 점의 $x$좌표를 각각 $x_1$, $x_2$, $x_3$, $x_4$라 하자. $x_1+x_2+x_3+x_4$의 값은?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "$$y=\\frac{3x-10}{x-4}=\\frac{3(x-4)+2}{x-4}=\\frac{2}{x-4}+3$$ 이므로 주어진 유리함수의 그래프의 점근선의 방정식은 $x=4$, $y=3$이고, 그래프는 두 점근선의 교점 $(4,3)$에 대하여 대칭이다. 중심이 점 $(4,3)$인 원도 점 $(4,3)$에 대하여 대칭이므로, 두 그래프가 만나는 네 교점은 두 점씩 각각 점 $(4,3)$에 대하여 대칭이다. 따라서 대칭인 두 점의 중점의 $x$좌표가 $4$이므로 $$\\frac{x_1+x_3}{2}=4,\\quad \\frac{x_2+x_4}{2}=4$$ 에서 $x_1+x_3=8$, $x_2+x_4=8$이다. $$\\therefore; x_1+x_2+x_3+x_4=8+8=16$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 그래프와 중심이 점근선의 교점인 원의 네 교점의 x좌표의 합을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차방정식을 직접 풀지 않고 유리함수와 원의 공통 대칭중심 (4,3)을 이용한 중점 성질로 해결하는 3단계 문항이다.",
    "primaryMethod": "유리함수 y=(3x-10)/(x-4)=2/(x-4)+3의 대칭중심 (4,3)이 원의 중심과 일치함을 이용해 대칭인 네 교점의 x좌표의 합 8+8=16을 구한다.",
    "decisiveStep": "유리함수와 원이 모두 점 (4,3)에 대하여 점대칭이므로 네 교점도 두 쌍의 대칭점을 이룬다는 성질을 적용하는 단계",
    "crossConceptKeys": [
      "H22-C2-03-CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-265",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  },
  {
    "id": 13,
    "sourceQid": "P101-Q05",
    "sourceLocation": "P101 #05",
    "displayNo": 13,
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "두 함수 $y=\\dfrac{3x-2}{x-k}$, $y=\\dfrac{-kx+3}{x-2}$의 그래프의 점근선으로 둘러싸인 부분의 넓이가 $14$일 때, 양수 $k$의 값은? (단, $k\\ne 2$)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "함수 $y=\\dfrac{3x-2}{x-k}$의 그래프의 점근선의 방정식은 $$x=k,\\quad y=3$$ 함수 $y=\\dfrac{-kx+3}{x-2}$의 그래프의 점근선의 방정식은 $$x=2,\\quad y=-k$$ 네 직선 $x=k$, $x=2$, $y=3$, $y=-k$로 둘러싸인 직사각형의 넓이가 $14$이고 $k>0$이므로 $3-(-k)=k+3>0$이다. $$|k-2|(k+3)=14$$ (i) $k>2$일 때: $$(k-2)(k+3)=14 \\implies k^2+k-20=0 \\implies (k+5)(k-4)=0$$ $$\\therefore; k=4 \\quad (\\because,k>2)$$ (ii) $0<k<2$일 때: $$-(k-2)(k+3)=14 \\implies k^2+k+8=0$$ 판별식 $D=1-32=-31<0$이므로 실수 $k$는 존재하지 않는다. (i), (ii)에서 $k=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 유리함수의 점근선으로 둘러싸인 직사각형의 넓이 조건으로 양수 k를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "네 점근선 x=k, x=2, y=3, y=-k가 이루는 직사각형의 가로·세로 길이의 곱 |k-2|(k+3)=14를 푸는 대수 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 유리함수의 점근선 4개를 구하고 직사각형 넓이 식에서 절댓값 경우를 나누어 이차방정식을 푸는 2~3단계 문항이다.",
    "primaryMethod": "두 유리함수의 점근선 x=k, y=3과 x=2, y=-k로 둘러싸인 직사각형의 넓이 |k-2|(k+3)=14에서 이차방정식을 풀어 양수 k=4를 구한다.",
    "decisiveStep": "네 점근선으로 둘러싸인 직사각형의 가로 |k-2|와 세로 k+3의 곱을 14로 놓고 k의 범위를 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-261",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 14,
    "sourceQid": "P101-Q06",
    "sourceLocation": "P101 #06",
    "displayNo": 14,
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "함수 $y=\\dfrac{3x+11}{x+3}$의 그래프가 점 $\\mathrm{P}$에 대하여 대칭이고, 함수 $y=\\dfrac{4x-5}{x-2}$의 그래프는 점 $\\mathrm{Q}$에 대하여 대칭일 때, $\\overline{\\mathrm{PQ}}^2$의 값은?",
    "choices": [
      "$20$",
      "$26$",
      "$29$",
      "$34$",
      "$37$"
    ],
    "answer": "②",
    "solution": "$$y=\\frac{3x+11}{x+3}=\\frac{3(x+3)+2}{x+3}=\\frac{2}{x+3}+3$$ 이므로 이 그래프의 점근선의 방정식은 $x=-3$, $y=3$이고, 대칭의 중심은 $\\mathrm{P}(-3,3)$이다. 또, $$y=\\frac{4x-5}{x-2}=\\frac{4(x-2)+3}{x-2}=\\frac{3}{x-2}+4$$ 이므로 이 그래프의 점근선의 방정식은 $x=2$, $y=4$이고, 대칭의 중심은 $\\mathrm{Q}(2,4)$이다. $$\\therefore; \\overline{\\mathrm{PQ}}^2={2-(-3)}^2+(4-3)^2=25+1=26$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 유리함수의 대칭중심 P, Q 사이의 거리의 제곱을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 유리함수의 점근선의 교점 P(-3, 3), Q(2, 4)를 구해 거리 공식을 적용하는 대수 계산 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 유리함수의 점근선의 교점을 구하고 두 점 사이의 거리 공식을 적용하는 1~2단계 기본 문항이다.",
    "primaryMethod": "두 유리함수의 점근선의 교점 P(-3,3)과 Q(2,4)를 각각 구한 뒤 두 점 사이의 거리의 제곱 PQ^2=5^2+1^2=26을 계산한다.",
    "decisiveStep": "유리함수의 대칭중심이 두 점근선의 교점임을 이용해 P(-3,3), Q(2,4)를 구하는 단계",
    "crossConceptKeys": [
      "H22-C2-01-COORDINATE_METRIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-261",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 15,
    "sourceQid": "P102-Q07",
    "sourceLocation": "P102 #07",
    "displayNo": 15,
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "유리함수 $y=\\dfrac{b}{x-a}+c$의 그래프가 수직 점근선이 $y$축의 왼쪽에 있고 수평 점근선이 $x$축의 위쪽에 있으며, 각 구간에서 오른쪽으로 갈수록 증가할 때, 이차함수 $y=ax^2+bx+c$의 그래프의 개형에 대한 설명으로 옳은 것은? (단, $a$, $b$, $c$는 상수이다.)",
    "choices": [
      "아래로 볼록하고 꼭짓점이 제$1$사분면에 있으며 $y$절편이 양수이다.",
      "아래로 볼록하고 꼭짓점이 제$2$사분면에 있으며 $y$절편이 양수이다.",
      "위로 볼록하고 꼭짓점이 제$1$사분면에 있으며 $y$절편이 양수이다.",
      "위로 볼록하고 꼭짓점이 제$2$사분면에 있으며 $y$절편이 양수이다.",
      "위로 볼록하고 꼭짓점이 제$3$사분면에 있으며 $y$절편이 음수이다."
    ],
    "answer": "④",
    "solution": "유리함수 $y=\\dfrac{b}{x-a}+c$의 그래프의 점근선의 방정식은 $x=a$, $y=c$이다. 주어진 조건에서 수직 점근선 $x=a$는 $y$축의 왼쪽에 있고, 수평 점근선 $y=c$는 $x$축의 위쪽에 있으므로 $$a<0,\\quad c>0$$ 또, 그래프가 점근선의 교점 $(a,c)$를 기준으로 왼쪽 위와 오른쪽 아래 영역에 그려져 있으므로 $$b<0$$ 이차함수 $y=ax^2+bx+c$의 그래프에서:\n\n\n1. $a<0$이므로 위로 볼록하다.\n2. 축의 방정식 $x=-\\dfrac{b}{2a}$에서 $a<0$, $b<0$이므로 $-\\dfrac{b}{2a}<0$이다. 즉, 축은 $y$축의 왼쪽에 있다.\n3. $c>0$이므로 $y$절편이 양수이고, 대칭축 $x=-\\dfrac{b}{2a}<0$에서 꼭짓점의 $y$좌표는 $c-\\dfrac{b^2}{4a}>c>0$이므로 꼭짓점은 제$2$사분면에 있다. 따라서 옳은 설명은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수 개형에서 계수 부호를 읽고 이차함수 그래프의 축과 꼭짓점 사분면으로 연결하는 2~3단계 문항이다.",
    "primaryMethod": "유리함수 개형에서 점근선 위치와 가지의 방향으로 a<0, b<0, c>0을 판정한 뒤 이차함수 y=ax^2+bx+c의 볼록성, 대칭축 위치, y절편 부호를 결정한다.",
    "decisiveStep": "유리함수의 점근선 교점 위치와 곡선 방향으로부터 a<0, b<0, c>0을 모두 확정하는 단계",
    "crossConceptKeys": [
      "H22-C-05-QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-261",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 16,
    "sourceQid": "P102-Q08",
    "sourceLocation": "P102 #08",
    "displayNo": 16,
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "함수 $y=\\dfrac{k}{x-2}-4$의 그래프가 제$2$사분면을 지나지 않을 때, 실수 $k$의 최솟값은? (단, $k<0$)",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "③",
    "solution": "함수 $y=\\dfrac{k}{x-2}-4$ ($k<0$)의 그래프의 점근선의 방정식은 $x=2$, $y=-4$이다. $k<0$이므로 $x<2$인 구간에서 $x$의 값이 증가할 때 $y$의 값도 증가한다. 따라서 이 함수의 그래프가 제$2$사분면($x<0$, $y>0$)을 지나지 않으려면 $x=0$일 때의 함숫값($y$절편)이 $0$ 이하이어야 한다. $$\\frac{k}{0-2}-4 \\le 0 \\implies -\\frac{k}{2} \\le 4 \\implies k \\ge -8$$ 그런데 $k<0$이므로 $-8 \\le k < 0$이다. 따라서 실수 $k$의 최솟값은 $-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 그래프가 제2사분면을 지나지 않도록 하는 음수 k의 최솟값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 위치와 k<0 조건에서 그래프 개형을 파악해 y절편의 부호 부등식을 세우는 2단계 문항이다.",
    "primaryMethod": "함수 y=k/(x-2)-4(k<0)가 제2사분면을 지나지 않을 조건인 y절편 -k/2-4<=0을 풀어 k>=-8에서 최솟값 -8을 구한다.",
    "decisiveStep": "k<0이고 점근선이 x=2, y=-4일 때 제2사분면을 지나지 않을 필요충분조건이 x=0에서 y<=0임을 세우는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-262",
    "problemTypeKey": "PT_FUNCTION_GRAPH_QUADRANT",
    "templateKey": "TPL_FUNCTION_QUADRANT_DIRECT"
  },
  {
    "id": 17,
    "sourceQid": "P102-Q09",
    "sourceLocation": "P102 #09",
    "displayNo": 17,
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "다음 중 유리함수 $y=\\dfrac{8x+1}{2x-1}$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "그래프는 점 $\\left(\\dfrac{1}{2},4\\right)$에 대하여 대칭이다.",
      "정의역은 $\\left\\{x\\,\\middle|\\,x\\ne\\dfrac{1}{2}\\text{인 실수}\\right\\}$이다.",
      "그래프는 모든 사분면을 지난다.",
      "그래프를 평행이동하면 $y=\\dfrac{5}{2x}$의 그래프와 겹쳐질 수 있다.",
      "$x>\\dfrac{1}{2}$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "⑤",
    "solution": "$$y=\\frac{8x+1}{2x-1}=\\frac{4(2x-1)+5}{2x-1}=\\frac{5}{2x-1}+4=\\frac{\\dfrac{5}{2}}{x-\\dfrac{1}{2}}+4$$ ① 점근선의 방정식은 $x=\\dfrac{1}{2}$, $y=4$이므로 그래프는 점 $\\left(\\dfrac{1}{2},4\\right)$에 대하여 대칭이다. (참) ② 분모가 $0$이 아니어야 하므로 정의역은 $\\left\\{x\\,\\middle|\\,x\\ne\\dfrac{1}{2}\\text{인 실수}\\right\\}$이다. (참) ③ $x$절편은 $-\\dfrac{1}{8}<0$, $y$절편은 $-1<0$이고 점근선이 $x=\\dfrac{1}{2}>0$, $y=4>0$이므로 제$1$, $2$, $3$, $4$사분면을 모두 지난다. (참) ④ $y=\\dfrac{5}{2x}$의 그래프를 $x$축의 방향으로 $\\dfrac{1}{2}$만큼, $y$축의 방향으로 $4$만큼 평행이동한 그래프이다. (참) ⑤ 비례상수 $k=\\dfrac{5}{2}>0$이므로 $x>\\dfrac{1}{2}$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다. (거짓) 따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "주어진 유리함수 식으로부터 그래프의 성질 진위를 판별하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 표준형 변환을 통해 점근선, 대칭점, 절편, 증감 등 기본 성질 5가지를 종합 판별하는 2단계 문항이다.",
    "primaryMethod": "유리함수 y=(8x+1)/(2x-1)을 표준형 y=(5/2)/(x-1/2)+4로 변형해 대칭중심, 정의역, 통과 사분면, 평행이동, 단조감소 성질을 판별한다.",
    "decisiveStep": "분모의 x계수 2로 묶어 비례상수 k=5/2>0을 구하고 x>1/2에서 감소함수임을 확인하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-259",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT"
  },
  {
    "id": 18,
    "sourceQid": "P102-Q10",
    "sourceLocation": "P102 #10",
    "displayNo": 18,
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "함수 $f(x)=\\dfrac{bx+2}{x-a}$에 대하여 $y=f(x)$의 그래프의 점근선의 방정식이 $x=3$, $y=3$일 때, $-1 \\le x \\le 2$에서 $f(x)$의 최댓값과 최솟값의 합은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "$-\\dfrac{37}{4}$",
      "$-\\dfrac{35}{4}$",
      "$-\\dfrac{33}{4}$",
      "$-\\dfrac{31}{4}$",
      "$-\\dfrac{29}{4}$"
    ],
    "answer": "④",
    "solution": "함수 $f(x)=\\dfrac{bx+2}{x-a}$의 그래프의 점근선의 방정식은 $x=a$, $y=b$이므로 $$a=3,\\quad b=3$$ 이다. 따라서 $$f(x)=\\frac{3x+2}{x-3}=\\frac{3(x-3)+11}{x-3}=\\frac{11}{x-3}+3$$ 구간 $-1 \\le x \\le 2$는 점근선 $x=3$의 왼쪽에 있고 비례상수 $11>0$이므로 이 구간에서 $x$의 값이 증가할 때 $f(x)$의 값은 감소한다. 따라서 $f(x)$는 $x=-1$일 때 최댓값 $$f(-1)=\\frac{-3+2}{-1-3}=\\frac{1}{4}$$ 을 갖고, $x=2$일 때 최솟값 $$f(2)=\\frac{6+2}{2-3}=-8$$ 을 갖는다. 구하는 최댓값과 최솟값의 합은 $$\\frac{1}{4}+(-8)=-\\frac{31}{4}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점근선 조건으로 유리함수 식을 결정하고 닫힌구간에서의 최댓값과 최솟값의 합을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선으로 미정계수를 먼저 구하고 닫힌구간 양 끝점의 함숫값으로부터 최대·최소를 구하는 2단계 문항이다.",
    "primaryMethod": "점근선 x=3, y=3으로부터 a=3, b=3을 확정해 f(x)=(3x+2)/(x-3)=11/(x-3)+3을 구하고, 구간 [-1,2]에서 단조감소임을 이용해 f(-1)+f(2)=-31/4를 구한다.",
    "decisiveStep": "점근선으로부터 a=3, b=3을 구한 뒤 구간 [-1,2]에서 단조감소이므로 양 끝점 함숫값을 계산하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "P102-Q11",
    "sourceLocation": "P102 #11",
    "displayNo": 19,
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "$3 \\le x \\le 5$에서 함수 $y=-\\dfrac{2}{x-2}+a$의 최댓값과 최솟값의 합이 $4$일 때, 상수 $a$의 값은?",
    "choices": [
      "$3$",
      "$\\dfrac{10}{3}$",
      "$\\dfrac{11}{3}$",
      "$4$",
      "$\\dfrac{13}{3}$"
    ],
    "answer": "②",
    "solution": "함수 $y=-\\dfrac{2}{x-2}+a$의 그래프는 함수 $y=-\\dfrac{2}{x}$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $a$만큼 평행이동한 것이다. 구간 $3 \\le x \\le 5$는 점근선 $x=2$의 오른쪽에 있고 비례상수가 $-2<0$이므로 이 구간에서 $x$의 값이 증가할 때 $y$의 값도 증가한다. 따라서 $x=5$일 때 최댓값 $$-\\frac{2}{5-2}+a=a-\\frac{2}{3}$$ 를 갖고, $x=3$일 때 최솟값 $$-\\frac{2}{3-2}+a=a-2$$ 를 갖는다. 최댓값과 최솟값의 합이 $4$이므로 $$\\left(a-\\frac{2}{3}\\right)+(a-2)=4 \\implies 2a-\\frac{8}{3}=4 \\implies 2a=\\frac{20}{3}$$ $$\\therefore; a=\\frac{10}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "닫힌구간에서 유리함수의 최댓값과 최솟값의 합 조건으로 상수 a를 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 유리함수의 단조증가 성질로 양 끝점의 최댓값·최솟값을 a에 대한 식으로 세워 푸는 2단계 문항이다.",
    "primaryMethod": "구간 [3,5]에서 증가하는 함수 y=-2/(x-2)+a의 최솟값 a-2와 최댓값 a-2/3의 합이 4임을 이용해 일차방정식 2a-8/3=4를 풀어 a=10/3을 구한다.",
    "decisiveStep": "비례상수 -2<0이므로 x>2에서 단조증가임을 이용해 x=3, x=5에서의 함숫값의 합을 4로 놓는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "P103-Q12",
    "sourceLocation": "P103 #12",
    "displayNo": 20,
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "$0 \\le x \\le 2$에서 함수 $y=\\dfrac{3x+a}{x+3}$의 최댓값이 $1$일 때, 최솟값은? (단, $a$는 상수이다.)",
    "choices": [
      "$-\\dfrac{1}{3}$",
      "$-\\dfrac{1}{6}$",
      "$0$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "①",
    "solution": "$$y=\\frac{3x+a}{x+3}=\\frac{3(x+3)+a-9}{x+3}=\\frac{a-9}{x+3}+3$$ 이때 $a=9$이면 $y=3$이므로 최댓값이 $1$이 될 수 없다. ($\\therefore; a\\ne 9$) (i) $a-9>0$, 즉 $a>9$일 때: 구간 $0 \\le x \\le 2$에서 $x+3>0$이므로 $y=\\dfrac{a-9}{x+3}+3>3$이 되어 최댓값이 $1$이라는 조건을 만족시키지 않는다. (ii) $a-9<0$, 즉 $a<9$일 때: 구간 $0 \\le x \\le 2$에서 $x$의 값이 증가할 때 $y$의 값도 증가하므로 $x=2$일 때 최댓값 $1$을 갖는다. $$\\frac{6+a}{2+3}=1 \\implies 6+a=5 \\implies a=-1$$ 이 값은 $a<9$를 만족시킨다. 따라서 함수 $y=\\dfrac{3x-1}{x+3}$은 $x=0$일 때 최솟값 $$\\frac{0-1}{0+3}=-\\frac{1}{3}$$ 을 갖는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 a를 포함한 유리함수의 닫힌구간 최댓값 조건으로부터 최솟값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준형 분자 a-9의 부호에 따라 증감이 달라지므로 수평점근선 y=3과 최댓값 1의 대소 비교로 경우를 판정해야 하는 3단계 문항이다.",
    "primaryMethod": "유리함수 y=(a-9)/(x+3)+3에서 최댓값 1이 수평점근선 y=3보다 작으므로 a-9<0(단조증가)임을 판정하고 x=2에서 최댓값 1로 a=-1, x=0에서 최솟값 -1/3을 구한다.",
    "decisiveStep": "수평점근선 y=3과 최댓값 1을 비교해 a-9>0인 경우를 배제하고 a-9<0(증가함수)으로 확정하는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "P103-Q13",
    "sourceLocation": "P103 #13",
    "displayNo": 21,
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "$2 \\le x \\le 5$에서 $ax-a+2 \\le \\dfrac{4x-1}{x-1} \\le bx-b+2$가 항상 성립할 때, 상수 $a$, $b$에 대하여 $b-a$의 최솟값은?",
    "choices": [
      "$\\dfrac{65}{16}$",
      "$\\dfrac{67}{16}$",
      "$\\dfrac{69}{16}$",
      "$\\dfrac{71}{16}$",
      "$\\dfrac{73}{16}$"
    ],
    "answer": "③",
    "solution": "$$y=\\frac{4x-1}{x-1}=\\frac{4(x-1)+3}{x-1}=\\frac{3}{x-1}+4$$ 이고, 두 직선 $y=a(x-1)+2$, $y=b(x-1)+2$는 상수 $a$, $b$의 값에 관계없이 항상 점 $(1,2)$를 지난다. 구간 $2 \\le x \\le 5$에서 유리함수 $y=\\dfrac{4x-1}{x-1}$의 그래프는 점 $(2,7)$과 점 $\\left(5,\\dfrac{19}{4}\\right)$를 지나고 아래로 볼록하게 감소한다. (i) $2 \\le x \\le 5$에서 $a(x-1)+2 \\le \\dfrac{4x-1}{x-1}$이 항상 성립하려면 직선 $y=a(x-1)+2$의 $x=5$에서의 함숫값이 $\\dfrac{19}{4}$ 이하이어야 하므로 $$4a+2 \\le \\frac{19}{4} \\implies 4a \\le \\frac{11}{4} \\implies a \\le \\frac{11}{16}$$ (ii) $2 \\le x \\le 5$에서 $\\dfrac{4x-1}{x-1} \\le b(x-1)+2$가 항상 성립하려면 직선 $y=b(x-1)+2$의 $x=2$에서의 함숫값이 $7$ 이상이어야 하므로 $$b+2 \\ge 7 \\implies b \\ge 5$$ (i), (ii)에서 $a$의 최댓값은 $\\dfrac{11}{16}$, $b$의 최솟값은 $5$이므로 $b-a$의 최솟값은 $$5-\\frac{11}{16}=\\frac{69}{16}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "닫힌구간에서 유리함수와 정점을 지나는 두 직선 사이의 부등식이 항상 성립할 조건을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식의 양 끝 일차식을 정점 (1,2)를 지나는 직선의 기울기로 기하학적으로 해석해야 하는 3단계 문항이다.",
    "primaryMethod": "두 직선 y=a(x-1)+2, y=b(x-1)+2가 정점 (1,2)를 지남을 파악하고 구간 [2,5]의 양 끝점 (2,7), (5,19/4)을 지날 때의 기울기 b>=5, a<=11/16으로부터 b-a의 최솟값 69/16을 구한다.",
    "decisiveStep": "양변의 일차식을 정점 (1,2)를 지나는 직선으로 묶어 구간 양 끝점 (2,7), (5,19/4)에서의 기울기 경계를 찾는 단계",
    "crossConceptKeys": [
      "H22-C2-02-LINE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "P103-Q14",
    "sourceLocation": "P103 #14",
    "displayNo": 22,
    "sourceOrdinal": 22,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "점 $\\mathrm{A}(3,-2)$와 함수 $y=\\dfrac{-2x+13}{x-3}$의 그래프 위의 점 $\\mathrm{P}$에 대하여 점 $\\mathrm{A}$를 중심으로 하고 점 $\\mathrm{P}$를 지나는 원의 넓이의 최솟값은?",
    "choices": [
      "$10\\pi$",
      "$11\\pi$",
      "$12\\pi$",
      "$13\\pi$",
      "$14\\pi$"
    ],
    "answer": "⑤",
    "solution": "$$y=\\frac{-2x+13}{x-3}=\\frac{-2(x-3)+7}{x-3}=\\frac{7}{x-3}-2$$ 이므로 곡선 위의 점 $\\mathrm{P}$의 좌표를 $\\left(t,\\dfrac{7}{t-3}-2\\right)$ ($t\\ne 3$)이라 하자. 점 $\\mathrm{A}(3,-2)$를 중심으로 하고 점 $\\mathrm{P}$를 지나는 원의 반지름의 길이는 $\\overline{\\mathrm{AP}}$이므로 원의 넓이는 $$\\pi\\overline{\\mathrm{AP}}^2=\\pi\\left\\{(t-3)^2+\\frac{49}{(t-3)^2}\\right\\}$$ 이때 $(t-3)^2>0$이므로 산술평균과 기하평균의 관계에 의하여 $$\\pi\\left\\{(t-3)^2+\\frac{49}{(t-3)^2}\\right\\} \\ge \\pi\\times 2\\sqrt{(t-3)^2\\times\\frac{49}{(t-3)^2}}=14\\pi$$ (단, 등호는 $(t-3)^2=\\dfrac{49}{(t-3)^2}$, 즉 $(t-3)^2=7$일 때 성립한다.) 따라서 구하는 원의 넓이의 최솟값은 $14\\pi$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 대칭중심 A를 중심으로 하고 그래프 위의 점 P를 지나는 원의 넓이의 최솟값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 반지름의 제곱을 유리함수 위의 점의 좌표로 표현하고 산술평균과 기하평균의 관계로 최솟값을 구하는 3단계 문항이다.",
    "primaryMethod": "유리함수 y=7/(x-3)-2 위의 점 P(t, 7/(t-3)-2)와 중심 A(3,-2) 사이의 거리의 제곱 AP^2=(t-3)^2+49/(t-3)^2에 산술평균과 기하평균의 관계를 적용해 원의 넓이의 최솟값 14π를 구한다.",
    "decisiveStep": "원의 반지름의 제곱 AP^2=(t-3)^2+49/(t-3)^2을 세워 산술평균과 기하평균의 관계를 적용하는 단계",
    "crossConceptKeys": [
      "H22-C2-06-CORE",
      "H22-C2-03-CIRCLE_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "P103-Q15",
    "sourceLocation": "P103 #15",
    "displayNo": 23,
    "sourceOrdinal": 23,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "한 변의 길이가 $6$인 정삼각형 $\\mathrm{ABC}$에서 두 변 $\\mathrm{AB}$, $\\mathrm{AC}$의 중점을 각각 $\\mathrm{M}$, $\\mathrm{N}$이라 하자. 또, 선분 $\\mathrm{MN}$ 위의 점 $\\mathrm{P}$에 대하여 직선 $\\mathrm{CP}$가 변 $\\mathrm{AB}$와 만나는 점을 $\\mathrm{D}$, 직선 $\\mathrm{BP}$가 변 $\\mathrm{AC}$와 만나는 점을 $\\mathrm{E}$라 하자. $\\overline{\\mathrm{BD}}=x$라 하고 $\\dfrac{7}{2} \\le x \\le \\dfrac{9}{2}$일 때, $\\overline{\\mathrm{PN}}$의 길이의 최댓값은?",
    "choices": [
      "$\\dfrac{11}{7}$",
      "$\\dfrac{13}{7}$",
      "$\\dfrac{15}{7}$",
      "$\\dfrac{17}{7}$",
      "$\\dfrac{19}{7}$"
    ],
    "answer": "③",
    "solution": "삼각형 $\\mathrm{ABC}$에서 점 $\\mathrm{M}$, $\\mathrm{N}$은 각각 변 $\\mathrm{AB}$, $\\mathrm{AC}$의 중점이므로 삼각형의 중점연결정리에 의하여 $$\\overline{\\mathrm{MN}} \\parallel \\overline{\\mathrm{BC}},\\quad \\overline{\\mathrm{BM}}=\\overline{\\mathrm{MN}}=\\frac{1}{2}\\overline{\\mathrm{BC}}=3$$ $\\overline{\\mathrm{MP}} \\parallel \\overline{\\mathrm{BC}}$이므로 $\\triangle\\mathrm{DMP} \\sim \\triangle\\mathrm{DBC}$ ($\\mathrm{AA}$ 닮음)이다. 이때 $\\overline{\\mathrm{BD}}=x$, $\\overline{\\mathrm{DM}}=\\overline{\\mathrm{BD}}-\\overline{\\mathrm{BM}}=x-3$이므로 닮음비 $\\overline{\\mathrm{DB}}:\\overline{\\mathrm{DM}}=\\overline{\\mathrm{BC}}:\\overline{\\mathrm{MP}}$에서 $$x:(x-3)=6:\\overline{\\mathrm{MP}} \\implies \\overline{\\mathrm{MP}}=\\frac{6(x-3)}{x}=6-\\frac{18}{x}$$ 따라서 $$\\overline{\\mathrm{PN}}=\\overline{\\mathrm{MN}}-\\overline{\\mathrm{MP}}=3-\\left(6-\\frac{18}{x}\\right)=\\frac{18}{x}-3$$ 구간 $\\dfrac{7}{2} \\le x \\le \\dfrac{9}{2}$에서 함수 $f(x)=\\dfrac{18}{x}-3$은 $x$의 값이 증가할 때 감소하므로 $x=\\dfrac{7}{2}$일 때 최댓값을 갖는다. $$\\therefore; f\\left(\\frac{7}{2}\\right)=\\frac{18}{\\dfrac{7}{2}}-3=\\frac{36}{7}-3=\\frac{15}{7}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 필요한 수치와 위치 관계를 명시하였다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B34",
    "difficultyReason": "정삼각형의 중점연결정리와 삼각형의 닮음비를 이용해 선분 PN의 길이를 BD=x에 대한 유리함수로 스스로 모델링해야 하는 4단계 심화 문항이다.",
    "primaryMethod": "삼각형 DMP와 삼각형 DBC의 AA 닮음비 x:(x-3)=6:MP로부터 MP=6-18/x, PN=3-MP=18/x-3을 구하고 구간 [7/2,9/2]에서 x=7/2일 때의 최댓값 15/7을 구한다.",
    "decisiveStep": "MN||BC에 의한 삼각형 DMP와 삼각형 DBC의 닮음비로 선분 PN의 길이를 유리함수 18/x-3으로 나타내는 단계",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "REINTERPRETATION",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "P103-Q16",
    "sourceLocation": "P103 #16",
    "displayNo": 24,
    "sourceOrdinal": 24,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "공통수학2",
    "courseKey": "H22-C2",
    "curriculum": "2022",
    "standardUnitKey": "H22-C2-08",
    "subUnitKey": "H22-C2-08-FUNCTION_BASIC",
    "conceptClusterKey": "H22-C2-08-RATIONAL",
    "category": "유리함수",
    "tags": [
      "H22-C2-08",
      "H22-C2-08-FUNCTION_BASIC",
      "H22-C2-08-RATIONAL"
    ],
    "content": "정의역이 $\\{x\\mid x>2\\}$인 함수 $f(x)=\\dfrac{4}{x-2}+3$에 대하여 $y=f(x)$의 그래프 위의 한 점을 $\\mathrm{P}$, 점 $\\mathrm{P}$를 지나고 $x$축에 수직인 직선이 직선 $y=-x$와 만나는 점을 $\\mathrm{Q}$라 할 때, $\\overline{\\mathrm{PQ}}$의 길이의 최솟값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{P}$의 $x$좌표를 $a$ ($a>2$)라 하면 $$\\mathrm{P}\\left(a,\\frac{4}{a-2}+3\\right),\\quad \\mathrm{Q}(a,-a)$$ 이다. $a>2$일 때 $\\dfrac{4}{a-2}+3>3>-a$이므로 선분 $\\mathrm{PQ}$의 길이는 $$\\overline{\\mathrm{PQ}}=\\left(\\frac{4}{a-2}+3\\right)-(-a)=a+\\frac{4}{a-2}+3=(a-2)+\\frac{4}{a-2}+5$$ 이때 $a-2>0$이므로 산술평균과 기하평균의 관계에 의하여 $$\\overline{\\mathrm{PQ}}=(a-2)+\\frac{4}{a-2}+5 \\ge 2\\sqrt{(a-2)\\times\\frac{4}{a-2}}+5=4+5=9$$ (단, 등호는 $a-2=\\dfrac{4}{a-2}$, 즉 $a=4$일 때 성립한다.) 따라서 $\\overline{\\mathrm{PQ}}$의 길이의 최솟값은 $9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수 위의 점 P에서 x축에 수직인 직선과 y=-x의 교점 Q 사이의 거리의 최솟값을 구하는 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설의 식과 설명으로 계산 과정을 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 x좌표를 갖는 두 점의 y좌표 차를 (a-2)+4/(a-2)+5 꼴로 변형해 산술기하평균을 적용하는 3단계 문항이다.",
    "primaryMethod": "점 P(a, 4/(a-2)+3)과 점 Q(a, -a) 사이의 거리 PQ=(a-2)+4/(a-2)+5에 산술평균과 기하평균의 관계를 적용하여 최솟값 9를 구한다.",
    "decisiveStep": "선분 PQ의 길이 a+4/(a-2)+3을 (a-2)+4/(a-2)+5로 변형하여 산술평균과 기하평균의 관계를 적용하는 단계",
    "crossConceptKeys": [
      "H22-C2-06-CORE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "hold": false,
    "rpmPrimaryRecordId": "H1-RPM-264",
    "problemTypeKey": null,
    "templateKey": null
  }
];
