window.examTitle = "26_매산고_1학기_중간_고2_기하_유사3";
window.examDisplayTitle = "26_매산고_1학기_중간_고2_기하_유사2";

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
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "subUnitKey": "H22-GE-01-CORE",
    "conceptClusterKey": "H22-GE-01-CORE",
    "category": "이차곡선의 판별",
    "tags": [
      "객관식",
      "이차곡선",
      "방정식",
      "퇴화이차곡선"
    ],
    "content": "다음 방정식이 나타내는 도형 중 이차곡선이 아닌 것은? [3.8점]",
    "choices": [
      "$x^2+4y^2=16$",
      "$(x-1)^2-(y+2)^2=0$",
      "$y^2=8(x-1)$",
      "$x^2-y^2=9$",
      "$(x+2)^2+(y-1)^2=5$"
    ],
    "answer": "②",
    "solution": "각 방정식이 나타내는 도형을 표준형으로 분류한다.\n① $\\dfrac{x^2}{16}+\\dfrac{y^2}{4}=1$이므로 타원이다.\n② $(x-1)^2-(y+2)^2=(x-y-3)(x+y+1)=0$이므로 두 직선 $x-y-3=0$과 $x+y+1=0$을 나타낸다. 따라서 이차곡선이 아니다.\n③ $y^2=8(x-1)$이므로 포물선이다.\n④ $\\dfrac{x^2}{9}-\\dfrac{y^2}{9}=1$이므로 쌍곡선이다.\n⑤ $(x+2)^2+(y-1)^2=5$는 원이며, 원은 타원의 특수한 경우로 이차곡선에 포함된다.\n따라서 이차곡선이 아닌 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 인수분해 및 표준형 분류로 판별하는 순수 식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수적 인수분해와 표준형 비교만으로 도형의 종류가 즉시 결정된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 직선이 되는 방정식을 표준형 이차곡선과 구별하는 1단계 판별 문항이다.",
    "level": "하",
    "primaryMethod": "인수분해 $(x-1)^2-(y+2)^2=0$으로 두 직선을 분리하여 이차곡선 표준형과 구별한다.",
    "decisiveStep": "$(x-1)^2-(y+2)^2=(x-y-3)(x+y+1)=0$으로 두 일차식의 곱임을 확인한다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "포물선",
      "l4": "정의와 방정식"
    },
    "rpmRecordId": "H2-GEO-RPM-039",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_ELLIPSE",
      "CC_HYPERBOLA",
      "CC_PARABOLA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "옳지 않은 것 고르기",
      "given": [
        "방정식",
        "이차곡선"
      ],
      "goal": [
        "이차곡선",
        "판정"
      ],
      "method": [
        "방정식",
        "직선",
        "타원",
        "포물선",
        "쌍곡선",
        "원"
      ],
      "condition": []
    },
    "hold": ""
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
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-03",
    "subUnitKey": "H22-GE-03-CORE",
    "conceptClusterKey": "H22-GE-03-CORE",
    "category": "평면의 결정 조건",
    "tags": [
      "객관식",
      "공간도형",
      "평면결정",
      "정육면체"
    ],
    "content": "정육면체 $ABCD-EFGH$에서 다음 중 평면이 하나로 결정되지 않는 것은? [3.8점]",
    "choices": [
      "세 점 $A$, $C$, $G$",
      "직선 $AB$와 점 $G$",
      "두 직선 $AB$와 $CG$",
      "두 직선 $AC$와 $EG$",
      "두 직선 $AF$와 $AH$"
    ],
    "answer": "③",
    "solution": "정육면체 $ABCD-EFGH$의 각 조건이 평면을 하나로 결정하는지 확인한다.\n① 세 점 $A, C, G$는 한 직선 위에 있지 않으므로 평면 $ACGE$ 하나를 결정한다.\n② 점 $G$는 직선 $AB$ 위에 있지 않으므로 직선 $AB$와 점 $G$는 평면 $ABGH$ 하나를 결정한다.\n③ 두 직선 $AB$와 $CG$는 만나지도 않고 평행하지도 않은 꼬인 위치에 있으므로 하나의 평면을 결정하지 않는다.\n④ 두 직선 $AC$와 $EG$는 서로 평행하므로 평면 $ACGE$ 하나를 결정한다.\n⑤ 두 직선 $AF$와 $AH$는 한 점 $A$에서 만나므로 평면 $AFH$ 하나를 결정한다.\n따라서 평면이 하나로 결정되지 않는 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정육면체의 표준 꼭짓점 배열만으로도 각 선지의 공간 위치 관계를 바로 판정할 수 있다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "solid-figure-v1 정육면체 내 꼬인 위치 두 직선 AB, CG 강조",
      "spec": "정육면체 ABCD-EFGH(윗면 ABCD, 아랫면 EFGH)에서 모서리 AB와 모서리 CG를 각각 실선 강조 표시하고, 면 채움 없이 두 직선이 만나지도 평행하지도 않음을 보인다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육면체 꼭짓점·모서리 조합에 평면의 결정 조건 4가지를 적용해 꼬인 위치를 가려내는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "정육면체 ABCD-EFGH에서 두 직선 AB, CG가 꼬인 위치인지 판별하여 평면 결정 여부를 가린다.",
    "decisiveStep": "직선 AB와 직선 CG가 한 평면 위에 놓이지 않는 꼬인 위치임을 확인한다.",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "직선과 평면",
      "l4": "평행·수직"
    },
    "rpmRecordId": "H2-GEO-RPM-053",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_SPACE_FIGURE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "옳지 않은 것 고르기",
      "given": [
        "정육면체",
        "직선",
        "평면"
      ],
      "goal": [
        "평면",
        "판정"
      ],
      "method": [
        "정육면체",
        "직선",
        "평행",
        "조건"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q02-solution.svg",
    "solutionImageAlt": "AB는 가로 모서리이고 CG는 반대쪽의 수직 모서리이다. 두 직선은 교차도 평행도 하지 않는다.",
    "solutionImageCaption": "정육면체에서 AB와 CG를 굵게 표시해 두 직선의 위치를 비교한다."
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
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "subUnitKey": "H22-GE-01-CORE",
    "conceptClusterKey": "H22-GE-01-CORE",
    "category": "이차곡선의 평행이동",
    "tags": [
      "객관식",
      "타원",
      "완전제곱",
      "장축"
    ],
    "content": "이차곡선 $4x^2+y^2-16x+6y+21=0$이 나타내는 도형에 대한 설명으로 옳은 것은? [3.8점]",
    "choices": [
      "중심이 $(-2, 3)$인 타원이다.",
      "주축의 길이가 $4$인 쌍곡선이다.",
      "중심이 $(2, -3)$이고 장축의 길이가 $4$인 타원이다.",
      "중심이 $(2, -3)$이고 단축의 길이가 $4$인 타원이다.",
      "꼭짓점이 $(2, -3)$인 포물선이다."
    ],
    "answer": "③",
    "solution": "$x$, $y$에 관한 항을 각각 완전제곱식으로 정리하면\n$$\\begin{aligned} 4(x^2-4x)+(y^2+6y)+21 &= 0 \\\\ 4(x-2)^2-16+(y+3)^2-9+21 &= 0 \\\\ 4(x-2)^2+(y+3)^2 &= 4 \\\\ (x-2)^2+\\dfrac{(y+3)^2}{4} &= 1 \\end{aligned}$$\n따라서 중심이 $(2, -3)$이고 $y$축에 평행한 장축의 길이가 $2\\times 2=4$, 단축의 길이가 $2\\times 1=2$인 타원이다.\n그러므로 옳은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일반형 이차식의 완전제곱 변형만으로 도형과 성질을 판별하는 식 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 평행이동된 세로 장축 타원 (x-2)^2 + (y+3)^2/4 = 1 및 중심(2,-3) 표시",
      "spec": "좌표평면 위 중심 C(2,-3), 가로 반축 1, 세로 반축 2인 타원을 면 채움 없이 실선으로 그리고 중심 (2,-3)과 장축 양 끝점 (2,-1), (2,-5)를 표시한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형 이차식을 완전제곱으로 정리한 뒤 중심과 장축·단축 길이를 함께 판정하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "$4(x-2)^2+(y+3)^2=4$로 완전제곱 변형하여 중심 $(2,-3)$과 장축 길이 $4$를 읽는다.",
    "decisiveStep": "표준형 $(x-2)^2+\\dfrac{(y+3)^2}{4}=1$에서 장축이 $y$축 방향이며 길이 $2\\sqrt{4}=4$임을 판정한다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "이차곡선의 이동",
      "l4": "평행이동"
    },
    "rpmRecordId": "H2-GEO-RPM-045",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_ELLIPSE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "given": [
        "방정식",
        "이차곡선"
      ],
      "goal": [
        "타원",
        "장축",
        "판정"
      ],
      "method": [
        "방정식",
        "평행이동",
        "타원",
        "장축"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q03-solution.svg",
    "solutionImageAlt": "중심은 (2,-3)이다. 장축은 세로로 길이 4이고, 단축은 가로로 길이 2이다.",
    "solutionImageCaption": "중심을 통과하는 장축은 세로이고 단축은 가로이다."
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
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-03",
    "subUnitKey": "H22-GE-03-CORE",
    "conceptClusterKey": "H22-GE-03-CORE",
    "category": "직선과 평면의 수직",
    "tags": [
      "객관식",
      "직육면체",
      "직선과평면",
      "수직"
    ],
    "content": "오른쪽 그림과 같은 직육면체 $ABCD-EFGH$에서 직선 $CG$와 수직인 평면을 모두 나열한 것은? [3.8점]",
    "choices": [
      "평면 $ABCD$, 평면 $BFGC$",
      "평면 $ABFE$, 평면 $CDHG$",
      "평면 $ADHE$, 평면 $EFGH$",
      "평면 $BFGC$, 평면 $CDHG$",
      "평면 $ABCD$, 평면 $EFGH$"
    ],
    "answer": "⑤",
    "solution": "한 직선이 평면 위의 서로 만나는 두 직선에 각각 수직이면 그 직선은 그 평면에 수직이다.\n직육면체 $ABCD-EFGH$에서 직선 $CG$는 윗면 $ABCD$의 두 직선 $BC$, $CD$에 각각 수직이므로 평면 $ABCD$에 수직이다.\n또한 직선 $CG$는 아랫면 $EFGH$의 두 직선 $FG$, $GH$에 각각 수직이므로 평면 $EFGH$에 수직이다.\n나머지 네 옆면 중 평면 $BFGC$와 평면 $CDHG$는 직선 $CG$를 포함하고, 평면 $ABFE$와 평면 $ADHE$는 직선 $CG$와 평행하다.\n따라서 직선 $CG$와 수직인 평면은 평면 $ABCD$와 평면 $EFGH$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "solid-figure-v1 직육면체 ABCD-EFGH 꼭짓점 라벨(윗면 ABCD, 아랫면 EFGH)",
      "spec": "윗면 ABCD, 아랫면 EFGH, 세로 모서리 AE, BF, CG, DH인 직육면체를 면 채움 없이 투시도 실선(보이지 않는 모서리 점선)으로 그린다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "solid-figure-v1 직육면체에서 직선 CG와 평면 ABCD, EFGH의 직각 표식",
      "spec": "직육면체 ABCD-EFGH에서 모서리 CG를 굵은 실선으로 강조하고 점 C에서 BC·CD와 이루는 직각 표식, 점 G에서 FG·GH와 이루는 직각 표식을 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체에서 세로 모서리 CG에 수직인 두 밑면을 직선과 평면의 수직 조건으로 찾는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "모서리 CG가 만나는 두 쌍의 모서리 (BC, CD) 및 (FG, GH)에 수직임을 이용해 수직 평면을 판별한다.",
    "decisiveStep": "직선 CG가 평면 ABCD, EFGH 위의 교차하는 두 직선에 각각 수직임을 확인한다.",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "직선과 평면",
      "l4": "평행·수직"
    },
    "rpmRecordId": "H2-GEO-RPM-053",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_SPACE_FIGURE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "given": [
        "직육면체",
        "직선",
        "평면"
      ],
      "goal": [
        "평면",
        "판정"
      ],
      "method": [
        "직육면체",
        "수선",
        "평면",
        "조건"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q04-solution.svg",
    "solutionImageAlt": "CG는 위아래로 연결된다. 면 ABCD의 BC와 CD, 면 EFGH의 FG와 GH가 CG와 직각이다.",
    "solutionImageCaption": "CG와 수직인 두 면을 서로 다르게 강조한다."
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-02",
    "subUnitKey": "H22-GE-02-CORE",
    "conceptClusterKey": "H22-GE-02-CORE",
    "category": "쌍곡선의 접선",
    "tags": [
      "객관식",
      "쌍곡선",
      "접선",
      "기울기"
    ],
    "content": "쌍곡선 $\\dfrac{x^2}{7}-\\dfrac{y^2}{12}=1$에 접하고 직선 $x+2y-5=0$에 수직인 두 직선 중 $y$절편이 양수인 직선이 점 $(k, 6)$을 지날 때, 실수 $k$의 값은? [4.2점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$1$",
      "$2$",
      "$5$"
    ],
    "answer": "③",
    "solution": "직선 $x+2y-5=0$의 기울기는 $-\\dfrac{1}{2}$이므로 이에 수직인 접선의 기울기는 $m=2$이다.\n쌍곡선 $\\dfrac{x^2}{7}-\\dfrac{y^2}{12}=1$에서 $a^2=7$, $b^2=12$이므로 기울기가 $m=2$인 접선의 방정식은\n$$\\begin{aligned} y &= 2x \\pm \\sqrt{7 \\cdot 2^2 - 12} \\\\ &= 2x \\pm \\sqrt{16} \\\\ &= 2x \\pm 4 \\end{aligned}$$\n$y$절편이 양수인 직선은 $y=2x+4$이다.\n이 직선이 점 $(k, 6)$을 지나므로\n$$\\begin{aligned} 6 &= 2k + 4 \\\\ 2k &= 2 \\\\ k &= 1 \\end{aligned}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기울기형 접선 공식을 적용해 직선 위의 점 좌표를 구하는 순수 식 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 쌍곡선 x^2/7 - y^2/12 = 1과 기울기 2인 접선 y=2x+4 및 점 (1,6)",
      "spec": "쌍곡선 x^2/7 - y^2/12 = 1과 직선 y=2x+4, y=2x-4를 그리고 y=2x+4 위의 점 (1,6)과 y절편 (0,4)를 점과 라벨로 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직 조건으로 기울기를 먼저 구한 뒤 쌍곡선 접선 공식으로 특정 점의 좌표를 역산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "수직 조건에서 기울기 $m=2$를 구하고 $y=mx\\pm\\sqrt{a^2m^2-b^2}$에 대입해 $(k,6)$을 만족하는 $k$를 구한다.",
    "decisiveStep": "$a^2m^2-b^2=7\\cdot 4-12=16$으로부터 $y$절편이 양수인 접선 $y=2x+4$를 확정한다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선의 접선",
      "l3": "쌍곡선의 접선",
      "l4": "기울기·조건형"
    },
    "rpmRecordId": "H2-GEO-RPM-052",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_HYPERBOLA",
      "CC_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "given": [
        "쌍곡선",
        "직선",
        "접선",
        "점"
      ],
      "goal": [
        "좌표"
      ],
      "method": [
        "기울기",
        "접선",
        "방정식"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q05-solution.svg",
    "solutionImageAlt": "두 접선의 기울기는 모두 2이다. 위쪽 접선의 절편은 4이고 점 P의 좌표는 (1,6)이다.",
    "solutionImageCaption": "같은 기울기의 두 접선 중 절편이 양수인 위쪽 직선이 P를 지난다."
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
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-02",
    "subUnitKey": "H22-GE-02-CORE",
    "conceptClusterKey": "H22-GE-02-CORE",
    "category": "타원의 접선",
    "tags": [
      "객관식",
      "타원",
      "접점",
      "절편"
    ],
    "content": "타원 $2x^2+3y^2=30$ 위의 점 $(3, 2)$에서의 접선이 $x$축, $y$축과 만나는 두 점을 각각 $A$, $B$라 할 때, 원점 $O$에 대하여 $\\overline{OA}+\\overline{OB}$의 값은? [4.2점]",
    "choices": [
      "$5$",
      "$6$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "타원 $2x^2+3y^2=30$을 표준형으로 고치면\n$$\\dfrac{x^2}{15}+\\dfrac{y^2}{10}=1$$\n이다. 이 타원 위의 점 $(3, 2)$에서의 접선의 방정식은\n$$\\begin{aligned} \\dfrac{3x}{15}+\\dfrac{2y}{10} &= 1 \\\\ \\dfrac{x}{5}+\\dfrac{y}{5} &= 1 \\\\ x+y &= 5 \\end{aligned}$$\n따라서 접선과 $x$축, $y$축의 교점은 각각 $A(5, 0)$, $B(0, 5)$이므로\n$$\\overline{OA}+\\overline{OB}=5+5=10$$\n이다. 그러므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접점 공식으로 접선을 세우고 좌표축 절편을 구하는 순수 식 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 타원 x^2/15 + y^2/10 = 1 위의 점 (3,2)에서의 접선 x+y=5와 x, y절편 A(5,0), B(0,5)",
      "spec": "타원 x^2/15 + y^2/10 = 1, 접점 P(3,2), 접선 x+y=5, 교점 A(5,0)과 B(0,5) 및 원점 O를 라벨과 함께 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원 위의 점에서의 접선의 방정식을 세운 뒤 x절편과 y절편의 합을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "타원 표준형 $\\frac{x^2}{15}+\\frac{y^2}{10}=1$의 접점 공식으로 접선 $x+y=5$를 구하고 축 절편을 계산한다.",
    "decisiveStep": "접선 $\\dfrac{3x}{15}+\\dfrac{2y}{10}=1$을 정리해 $x$절편 $5$, $y$절편 $5$를 구한다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선의 접선",
      "l3": "타원의 접선",
      "l4": "접점형"
    },
    "rpmRecordId": "H2-GEO-RPM-049",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_ELLIPSE",
      "CC_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "단일 정답",
      "given": [
        "타원",
        "접점",
        "접선"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "타원",
        "접선",
        "방정식",
        "거리"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q06-solution.svg",
    "solutionImageAlt": "접점은 (3,2)이다. 접선은 가로축의 (5,0)과 세로축의 (0,5)에서 만난다.",
    "solutionImageCaption": "접선이 두 좌표축에서 같은 값의 절편을 갖는다."
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "subUnitKey": "H22-GE-01-CORE",
    "conceptClusterKey": "H22-GE-01-CORE",
    "category": "타원의 초점과 거리",
    "tags": [
      "객관식",
      "타원",
      "평행이동",
      "점과직선거리"
    ],
    "content": "타원 $\\dfrac{(x-1)^2}{49}+\\dfrac{(y-2)^2}{b^2}=1$ ($0<b<7$)의 두 초점 중 $x$좌표가 큰 초점을 $F$라 하자. 점 $F$와 직선 $4x-3y+2=0$ 사이의 거리가 $4$일 때, $b^2$의 값은? [4.5점]",
    "choices": [
      "$24$",
      "$25$",
      "$29$",
      "$33$",
      "$40$"
    ],
    "answer": "①",
    "solution": "타원 $\\dfrac{(x-1)^2}{49}+\\dfrac{(y-2)^2}{b^2}=1$ ($0<b<7$)은 중심이 $(1, 2)$이고 장축이 $x$축에 평행하다.\n$c=\\sqrt{49-b^2}$ ($c>0$)이라 하면 $x$좌표가 큰 초점의 좌표는 $F(1+c, 2)$이다.\n점 $F(1+c, 2)$와 직선 $4x-3y+2=0$ 사이의 거리가 $4$이므로\n$$\\begin{aligned} \\dfrac{|4(1+c)-3\\cdot 2+2|}{\\sqrt{4^2+(-3)^2}} &= 4 \\\\ \\dfrac{|4c|}{5} &= 4 \\end{aligned}$$\n$c>0$이므로 $4c=20$, 즉 $c=5$이다.\n따라서 $49-b^2=c^2=25$이므로 $b^2=24$이다.\n그러므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동한 타원의 초점 좌표와 점과 직선 사이의 거리 공식을 연립하는 식 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 타원 (x-1)^2/49 + (y-2)^2/24 = 1의 초점 F(6,2)와 직선 4x-3y+2=0 사이의 수선 거리 4",
      "spec": "중심 (1,2)인 타원과 오른쪽 초점 F(6,2), 직선 4x-3y+2=0을 그리고 F에서 직선에 내린 수선의 발과 직각 표식 및 거리 4를 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거리 조건으로부터 초점거리 c를 역산한 뒤 타원의 관계식 c^2=a^2-b^2으로 b^2을 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "초점 $F(1+c,2)$와 직선 사이의 거리 공식으로 $c=5$를 구한 뒤 $b^2=49-c^2$을 계산한다.",
    "decisiveStep": "거리 식 $\\dfrac{|4c|}{5}=4$에서 $c=5$를 확정하고 $49-b^2=25$로 $b^2=24$를 구한다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "이차곡선의 이동",
      "l4": "평행이동"
    },
    "rpmRecordId": "H2-GEO-RPM-045",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_ELLIPSE",
      "CC_POINT_LINE_DISTANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "given": [
        "타원",
        "초점",
        "직선",
        "거리"
      ],
      "goal": [
        "방정식"
      ],
      "method": [
        "평행이동",
        "초점",
        "거리"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q07-solution.svg",
    "solutionImageAlt": "타원의 중심은 (1,2)이다. 오른쪽 초점 F와 직선 사이의 거리 4는 직선에 수직인 FH이다.",
    "solutionImageCaption": "오른쪽 초점에서 직선에 수선을 내려 거리 4가 되는 선분을 표시한다."
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-03",
    "subUnitKey": "H22-GE-03-CORE",
    "conceptClusterKey": "H22-GE-03-CORE",
    "category": "직선과 평면이 이루는 각",
    "tags": [
      "객관식",
      "공간도형",
      "정사각뿔",
      "직선과평면이이루는각"
    ],
    "content": "오른쪽 그림과 같이 밑면 $ABCD$가 한 변의 길이가 $6$인 정사각형인 정사각뿔 $V-ABCD$에서 모서리 $VA$와 평면 $ABCD$가 이루는 각의 크기를 $\\theta$라 하자. $\\cos\\theta=\\dfrac{\\sqrt{3}}{3}$일 때, 이 정사각뿔의 높이 $\\overline{VO}$의 길이는? (단, 점 $O$는 꼭짓점 $V$에서 평면 $ABCD$에 내린 수선의 발이다.) [4.5점]",
    "choices": [
      "$3$",
      "$3\\sqrt{2}$",
      "$4$",
      "$2\\sqrt{6}$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "정사각뿔 $V-ABCD$에서 꼭짓점 $V$에서 밑면 $ABCD$에 내린 수선의 발 $O$는 정사각형 $ABCD$의 두 대각선 $AC$, $BD$의 교점이다.\n정사각형 $ABCD$의 한 변의 길이가 $6$이므로\n$$\\overline{AC}=6\\sqrt{2}, \\qquad \\overline{AO}=\\dfrac{1}{2}\\overline{AC}=3\\sqrt{2}$$\n모서리 $VA$와 평면 $ABCD$가 이루는 각이 $\\theta=\\angle VAO$이므로 직각삼각형 $VOA$에서\n$$\\cos\\theta = \\dfrac{\\overline{AO}}{\\overline{VA}} = \\dfrac{3\\sqrt{2}}{\\overline{VA}} = \\dfrac{\\sqrt{3}}{3}$$\n따라서\n$$\\overline{VA} = \\dfrac{9\\sqrt{2}}{\\sqrt{3}} = 3\\sqrt{6}$$\n직각삼각형 $VOA$에서 피타고라스 정리에 의해\n$$\\begin{aligned} \\overline{VO} &= \\sqrt{\\overline{VA}^2 - \\overline{AO}^2} \\\\ &= \\sqrt{(3\\sqrt{6})^2 - (3\\sqrt{2})^2} \\\\ &= \\sqrt{54 - 18} = \\sqrt{36} = 6 \\end{aligned}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "solid-figure-v1 정사각뿔 V-ABCD와 밑면 한 변 길이 6 라벨",
      "spec": "밑면이 정사각형 ABCD(대각선 점선 없음)이고 꼭짓점이 V인 정사각뿔을 면 채움 없이 실선·점선으로 그리고 AB=6을 표시한다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "solid-figure-v1 정사각뿔 V-ABCD 내 수선 VO, 대각선 AO, 직각 표식 및 각 theta",
      "spec": "정사각뿔 V-ABCD에서 밑면 대각선 교점 O, 수선 VO(직각 표식 ∠VOA=90°), 선분 AO=3√2, 각 θ=∠VAO, 높이 VO=6을 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 평면이 이루는 각의 코사인 값에서 옆모서리 길이를 역산하고 피타고라스 정리로 높이를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "수선의 발 $O$가 밑면의 중심임을 이용해 $\\overline{AO}=3\\sqrt{2}$를 구하고 $\\cos\\theta$와 피타고라스 정리로 $\\overline{VO}$를 계산한다.",
    "decisiveStep": "$\\cos\\theta=\\dfrac{3\\sqrt{2}}{\\overline{VA}}=\\dfrac{\\sqrt{3}}{3}$에서 $\\overline{VA}=3\\sqrt{6}$을 얻어 직각삼각형 $VOA$의 높이를 구한다.",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "삼수선 정리",
      "l4": "거리·각"
    },
    "rpmRecordId": "H2-GEO-RPM-055",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_SPACE_FIGURE",
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "given": [
        "정사각형",
        "수선",
        "각",
        "코사인"
      ],
      "goal": [
        "거리"
      ],
      "method": [
        "직각삼각형",
        "피타고라스정리",
        "정사영",
        "코사인"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q08-solution.svg",
    "solutionImageAlt": "O에서 높이 VO와 밑면 위 선분 AO가 직각을 이룬다. 세타는 A에서 읽는다.",
    "solutionImageCaption": "직각삼각형 VOA에서 밑면 위 정사영 AO와 높이 VO를 읽는다.",
    "image": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q08-problem.svg",
    "imageAlt": "밑면은 한 변 6인 정사각형이다. V에서 밑면에 내린 수선의 발이 O이며, 선분 VA와 AO 사이의 각이 세타이다."
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-02",
    "subUnitKey": "H22-GE-02-CORE",
    "conceptClusterKey": "H22-GE-02-CORE",
    "category": "쌍곡선의 접선 조건",
    "tags": [
      "객관식",
      "쌍곡선",
      "접선",
      "점근선"
    ],
    "content": "다음 중 쌍곡선 $\\dfrac{x^2}{4}-\\dfrac{y^2}{5}=1$에 접하는 직선이 될 수 없는 것은? [4.5점]",
    "choices": [
      "$y=2x+\\sqrt{11}$",
      "$y=-2x+\\sqrt{11}$",
      "$y=3x-\\sqrt{31}$",
      "$y=\\dfrac{\\sqrt{5}}{2}x+1$",
      "$y=4x+\\sqrt{59}$"
    ],
    "answer": "④",
    "solution": "쌍곡선 $\\dfrac{x^2}{4}-\\dfrac{y^2}{5}=1$에서 $a^2=4$, $b^2=5$이므로 기울기가 $m$인 접선의 방정식은\n$$y=mx\\pm\\sqrt{4m^2-5} \\quad \\left(m^2>\\dfrac{5}{4}\\right)$$\n각 직선을 확인한다.\n① $m=2$일 때 $\\sqrt{4\\cdot 4-5}=\\sqrt{11}$이므로 접선이다.\n② $m=-2$일 때 $\\sqrt{4\\cdot 4-5}=\\sqrt{11}$이므로 접선이다.\n③ $m=3$일 때 $-\\sqrt{4\\cdot 9-5}=-\\sqrt{31}$이므로 접선이다.\n④ $m=\\dfrac{\\sqrt{5}}{2}$는 쌍곡선의 점근선 $y=\\pm\\dfrac{\\sqrt{5}}{2}x$의 기울기와 같다. 점근선과 평행한 직선은 쌍곡선과 한 점에서만 만나므로 접선이 될 수 없다.\n⑤ $m=4$일 때 $\\sqrt{4\\cdot 16-5}=\\sqrt{59}$이므로 접선이다.\n따라서 접선이 될 수 없는 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기울기형 쌍곡선 접선 존재 조건 및 점근선 기울기 비교로 판정하는 식 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 쌍곡선 x^2/4 - y^2/5 = 1의 점근선 y=(√5/2)x와 평행선 y=(√5/2)x+1의 1점 교차",
      "spec": "쌍곡선 x^2/4 - y^2/5 = 1, 두 점근선(점선), 직선 y=(√5/2)x+1을 그려 점근선과 평행한 직선이 접하지 않고 한 점에서만 만남을 보인다(면 채움 없음)."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기형 접선 공식과 점근선 기울기의 경계를 확인하여 접선 불가 직선을 판별하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "쌍곡선 기울기형 접선 조건 $n^2=4m^2-5$ ($m^2>\\frac{5}{4}$)과 점근선 기울기를 대조한다.",
    "decisiveStep": "$m=\\dfrac{\\sqrt{5}}{2}$가 점근선 기울기와 같아 접선이 존재하지 않음을 식별한다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선의 접선",
      "l3": "쌍곡선의 접선",
      "l4": "기울기·조건형"
    },
    "rpmRecordId": "H2-GEO-RPM-052",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_HYPERBOLA",
      "CC_ASYMPTOTE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "format": "옳지 않은 것 고르기",
      "given": [
        "쌍곡선",
        "직선",
        "방정식"
      ],
      "goal": [
        "접선",
        "판정"
      ],
      "method": [
        "기울기",
        "접선",
        "점근선"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q09-solution.svg",
    "solutionImageAlt": "직선 l은 점근선과 평행하며 곡선을 가로지른다. 직선 t는 다른 위치의 곡선에 접한다.",
    "solutionImageCaption": "점근선과 평행한 직선의 한 번 교차와 실제 접선을 대비한다."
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
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-03",
    "subUnitKey": "H22-GE-03-CORE",
    "conceptClusterKey": "H22-GE-03-CORE",
    "category": "직선과 평면의 위치 관계",
    "tags": [
      "객관식",
      "공간도형",
      "위치관계",
      "참거짓"
    ],
    "content": "공간에서 서로 다른 세 직선 $l, m, n$과 서로 다른 두 평면 $\\alpha, \\beta$에 대하여 &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [4.5점]<br><div class=\"question-note-box\"><strong>&lt;보기&gt;</strong><br>ㄱ. $l\\perp\\alpha$이고 $l\\parallel\\beta$이면 $\\alpha\\perp\\beta$이다.<br>ㄴ. $l\\perp\\alpha$이고 $m\\perp\\alpha$이면 $l\\parallel m$이다.<br>ㄷ. $l\\perp m$이고 $l\\perp n$이면 $m\\parallel n$이다.</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "공간에서의 직선과 평면의 위치 관계를 하나씩 판정한다.\nㄱ. $l\\parallel\\beta$이므로 평면 $\\beta$ 위에 직선 $l$과 평행한 직선 $k$가 존재한다. $l\\perp\\alpha$이고 $k\\parallel l$이므로 $k\\perp\\alpha$이다. 한 평면 $\\beta$가 다른 평면 $\\alpha$에 수직인 직선 $k$를 포함하므로 $\\alpha\\perp\\beta$이다. (참)\nㄴ. 한 평면 $\\alpha$에 수직인 서로 다른 두 직선 $l, m$은 항상 서로 평행하다. (참)\nㄷ. 예를 들어 정육면체의 한 꼭짓점에서 만나는 세 모서리는 한 직선 $l$에 수직인 서로 다른 두 직선 $m, n$이 서로 수직으로 만나는 반례이며, 꼬인 위치일 수도 있다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 평면의 위치 관계 명제의 참·거짓을 공간 성질과 반례로 판별하는 명제 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "반례(한 꼭짓점에서 만나는 세 모서리)와 평행선·수선 정리 설명으로 충분하다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선·평면의 수직·평행 정리를 조합한 세 명제의 참·거짓을 반례와 함께 판정하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "평면의 수직 조건($k\\subset\\beta, k\\perp\\alpha\\Rightarrow\\alpha\\perp\\beta$)과 정육면체 모서리 반례로 세 명제를 판정한다.",
    "decisiveStep": "ㄱ의 $l\\parallel\\beta$를 $\\beta$ 위의 평행선 $k\\perp\\alpha$로 옮기고, ㄷ의 직교·꼬임 반례를 확인한다.",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "직선과 평면",
      "l4": "평행·수직"
    },
    "rpmRecordId": "H2-GEO-RPM-053",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_SPACE_FIGURE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "보기(ㄱㄴㄷ) 판정",
      "given": [
        "직선",
        "평면"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "평행",
        "수선",
        "평면"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q10-solution.svg",
    "solutionImageAlt": "직선 l에 직선 m과 직선 n이 모두 수직이다. m과 n도 한 점에서 만나며 서로 평행하지 않다.",
    "solutionImageCaption": "서로 수직인 세 방향이 한 점에서 만나 ㄷ의 반례가 된다."
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-02",
    "subUnitKey": "H22-GE-02-CORE",
    "conceptClusterKey": "H22-GE-02-CORE",
    "category": "포물선의 접선과 타원의 대칭",
    "tags": [
      "객관식",
      "포물선",
      "접선",
      "타원",
      "넓이이등분"
    ],
    "content": "포물선 $y^2=8x$ 위의 점 $P(a, b)$에서의 접선이 타원 $\\dfrac{(x+2)^2}{9}+\\dfrac{(y-3)^2}{5}=1$의 넓이를 이등분할 때, $a+b$의 값은? (단, 점 $P$는 제1사분면 위의 점이다.) [4.5점]",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "②",
    "solution": "직선이 타원의 넓이를 이등분하려면 타원의 중심 $(-2, 3)$을 지나야 한다.\n포물선 $y^2=8x$ ($p=2$) 위의 점 $P(a, b)$에서의 접선의 방정식은\n$$by = 4(x+a)$$\n이다. 이 직선이 점 $(-2, 3)$을 지나므로\n$$3b = 4(-2+a) = 4a-8$$\n또한 점 $P(a, b)$는 포물선 $y^2=8x$ 위의 점이므로 $8a=b^2$, 즉 $4a=\\dfrac{b^2}{2}$이다.\n이를 대입하면\n$$\\begin{aligned} 3b &= \\dfrac{b^2}{2} - 8 \\\\ b^2 - 6b - 16 &= 0 \\\\ (b-8)(b+2) &= 0 \\end{aligned}$$\n점 $P$가 제1사분면 위의 점이므로 $b>0$에서 $b=8$이고, $a=\\dfrac{8^2}{8}=8$이다.\n따라서 $a+b=8+8=16$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "타원의 넓이 이등분 조건을 중심 통과 조건으로 해석해 접선 식과 연립하는 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 포물선 y^2=8x 위 점 (8,8)의 접선과 타원 (x+2)^2/9+(y-3)^2/5=1 중심 (-2,3) 통과",
      "spec": "포물선 y^2=8x와 타원 (x+2)^2/9+(y-3)^2/5=1을 같은 좌표평면에 그리고, 접점 P(8,8)에서의 접선이 타원 중심 (-2,3)을 지남을 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원 넓이 이등분을 중심 통과 조건으로 번역한 뒤 포물선 접선과 곡선 위 점 조건을 연립해 1사분면 해를 택하는 4단계 복합 문항이다.",
    "level": "상",
    "primaryMethod": "타원 넓이 이등분 조건으로 중심 $(-2,3)$을 접선 $by=4(x+a)$에 대입하고 $b^2=8a$와 연립한다.",
    "decisiveStep": "$b^2-6b-16=0$에서 제1사분면 조건 $b>0$을 적용해 $b=8, a=8$을 확정한다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선의 접선",
      "l3": "포물선의 접선",
      "l4": "접점형"
    },
    "rpmRecordId": "H2-GEO-RPM-047",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_PARABOLA",
      "CC_ELLIPSE",
      "CC_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "format": "단일 정답",
      "given": [
        "포물선",
        "타원",
        "접점",
        "넓이"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "접선",
        "방정식",
        "평행이동"
      ],
      "condition": [
        "좌표"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q11-solution.svg",
    "solutionImageAlt": "포물선의 접점은 (8,8)이고 직선은 타원의 중심 (-2,3)을 지난다.",
    "solutionImageCaption": "포물선의 접선이 타원의 중심을 지나 두 부분의 넓이가 같다."
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-03",
    "subUnitKey": "H22-GE-03-CORE",
    "conceptClusterKey": "H22-GE-03-CORE",
    "category": "정사영의 넓이",
    "tags": [
      "객관식",
      "공간도형",
      "정사면체",
      "정사영"
    ],
    "content": "오른쪽 그림과 같이 한 모서리의 길이가 $12$인 정사면체 $ABCD$에서 두 모서리 $AC$, $AD$의 중점을 각각 $M$, $N$이라 하자. 삼각형 $BMN$의 평면 $BCD$ 위로의 정사영의 넓이는? [4.5점]",
    "choices": [
      "$9\\sqrt{3}$",
      "$12\\sqrt{3}$",
      "$14\\sqrt{3}$",
      "$15\\sqrt{3}$",
      "$18\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "점 $A$에서 평면 $BCD$에 내린 수선의 발을 $G$라 하면 $G$는 정삼각형 $BCD$의 무게중심이다.\n두 점 $M$, $N$은 각각 선분 $AC$, $AD$의 중점이므로 평면 $BCD$ 위로의 정사영 $M'$, $N'$은 각각 선분 $GC$, $GD$의 중점이다.\n정삼각형 $BCD$의 넓이를 $S$라 하면\n$$S = \\dfrac{\\sqrt{3}}{4}\\times 12^2 = 36\\sqrt{3}$$\n점 $B$는 평면 $BCD$ 위에 있으므로 삼각형 $BMN$의 정사영은 삼각형 $BM'N'$이다.\n삼각형 $BCD$에서 선분 $BG$의 연장선과 $CD$의 교점을 $E$라 하면 $E$는 $CD$의 중점이고 $BG:GE=2:1$이다.\n선분 $M'N'$은 삼각형 $GCD$에서 $GC, GD$의 중점을 이은 선분이므로 $M'N'\\parallel CD$이고 $M'N'=\\dfrac{1}{2}CD$이다.\n또한 $G$에서 $CD$까지의 거리가 삼각형 $BCD$의 높이 $h$의 $\\dfrac{1}{3}$이므로, $B$에서 직선 $M'N'$까지의 거리는 $BG+\\dfrac{1}{2}GE=\\dfrac{2}{3}h+\\dfrac{1}{6}h=\\dfrac{5}{6}h$이다.\n따라서 정사영 삼각형 $BM'N'$의 넓이는\n$$\\dfrac{1}{2}\\times \\left(\\dfrac{1}{2}CD\\right)\\times \\left(\\dfrac{5}{6}h\\right) = \\dfrac{5}{12}\\times \\left(\\dfrac{1}{2}\\cdot CD\\cdot h\\right) = \\dfrac{5}{12}S = \\dfrac{5}{12}\\times 36\\sqrt{3} = 15\\sqrt{3}$$\n이다. 그러므로 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "solid-figure-v1 정사면체 ABCD와 모서리 AC, AD 중점 M, N 및 삼각형 BMN",
      "spec": "정사면체 ABCD(한 모서리 길이 12)에서 AC의 중점 M, AD의 중점 N을 표시하고 선분 BM, BN, MN을 실선으로 연결한다(면 채움 없음)."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "solid-figure-v1 정사면체 ABCD 내 무게중심 G, 중점 M', N' 및 정사영 삼각형 BM'N'",
      "spec": "밑면 BCD의 무게중심 G, A에서 G로의 수선(직각 표식), GC의 중점 M', GD의 중점 N', CD의 중점 E와 정사영 삼각형 BM'N'을 점선·실선으로 구분해 그린다(면 채움 없음)."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사면체 꼭짓점의 정사영이 무게중심임을 이용해 중점 삼각형의 평면 위 정사영 도형의 넓이비를 계산하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "꼭짓점 $A$의 정사영이 밑면 무게중심 $G$임을 이용해 $M', N'$의 위치를 구하고 $\\triangle BM'N'$의 넓이비 $\\frac{5}{12}$를 계산한다.",
    "decisiveStep": "밑변 $M'N'=\\frac{1}{2}CD$와 $B$로부터의 높이비 $\\frac{2}{3}+\\frac{1}{6}=\\frac{5}{6}$를 결합해 넓이비 $\\frac{5}{12}$를 구한다.",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "직선과 평면",
      "l4": "정사영"
    },
    "rpmRecordId": "H2-GEO-RPM-054",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_SPACE_FIGURE",
      "CC_CENTROID"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "given": [
        "정사면체",
        "중점",
        "삼각형",
        "평면"
      ],
      "goal": [
        "정사영",
        "넓이"
      ],
      "method": [
        "정사영",
        "무게중심",
        "닮음",
        "넓이"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q12-solution.svg",
    "solutionImageAlt": "A는 G로, M과 N은 각각 M′과 N′으로 밑면에 내려간다. B는 그대로이고 M′N′은 CD와 평행이다.",
    "solutionImageCaption": "세 꼭짓점을 밑면에 옮긴 정사영 삼각형을 표시한다.",
    "image": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q12-problem.svg",
    "imageAlt": "정사면체의 모서리는 12이다. AC의 중점 M과 AD의 중점 N을 B에 이어 정사영할 삼각형을 표시한다."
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
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-02",
    "subUnitKey": "H22-GE-02-CORE",
    "conceptClusterKey": "H22-GE-02-CORE",
    "category": "쌍곡선의 접선과 점근선",
    "tags": [
      "객관식",
      "쌍곡선",
      "접선",
      "점근선",
      "넓이"
    ],
    "content": "쌍곡선 $\\dfrac{x^2}{a^2}-\\dfrac{y^2}{12}=1$ ($a>0$) 위의 한 점 $P$에서의 접선과 이 쌍곡선의 두 점근선으로 둘러싸인 삼각형의 넓이가 $6\\sqrt{3}$일 때, 이 쌍곡선의 주축의 길이는? [4.8점]",
    "choices": [
      "$6$",
      "$3$",
      "$2\\sqrt{3}$",
      "$4\\sqrt{3}$",
      "$12$"
    ],
    "answer": "①",
    "solution": "쌍곡선 $\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1$ ($b=\\sqrt{12}=2\\sqrt{3}$) 위의 점 $P(x_1, y_1)$에서의 접선의 방정식은\n$$\\dfrac{x_1x}{a^2}-\\dfrac{y_1y}{b^2}=1$$\n이고, 두 점근선의 방정식은 $y=\\pm\\dfrac{b}{a}x$이다.\n접선과 점근선 $y=\\dfrac{b}{a}x$, $y=-\\dfrac{b}{a}x$의 교점의 $x$좌표를 각각 $\\alpha, \\beta$라 하면\n$$\\left(\\dfrac{x_1}{a^2}-\\dfrac{y_1}{ab}\\right)\\alpha = 1, \\qquad \\left(\\dfrac{x_1}{a^2}+\\dfrac{y_1}{ab}\\right)\\beta = 1$$\n따라서\n$$\\alpha\\beta = \\dfrac{1}{\\dfrac{x_1^2}{a^4}-\\dfrac{y_1^2}{a^2b^2}} = \\dfrac{a^2}{\\dfrac{x_1^2}{a^2}-\\dfrac{y_1^2}{b^2}} = a^2$$\n두 교점 $( \\alpha, \\frac{b}{a}\\alpha )$, $( \\beta, -\\frac{b}{a}\\beta )$와 원점 $O$로 이루어진 삼각형의 넓이는\n$$\\dfrac{1}{2}\\left|\\alpha\\left(-\\dfrac{b}{a}\\beta\\right)-\\beta\\left(\\dfrac{b}{a}\\alpha\\right)\\right| = \\dfrac{b}{a}|\\alpha\\beta| = ab$$\n이다. 넓이가 $6\\sqrt{3}$이고 $b=2\\sqrt{3}$이므로\n$$a\\cdot 2\\sqrt{3} = 6\\sqrt{3} \\implies a=3$$\n따라서 쌍곡선의 주축의 길이는 $2a=6$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접점 좌표를 일반화하여 두 점근선과의 교점으로 넓이를 역산하는 해석 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 쌍곡선 x^2/9 - y^2/12 = 1의 접선과 두 점근선 y=±(2√3/3)x로 둘러싸인 삼각형",
      "spec": "쌍곡선 x^2/9 - y^2/12 = 1과 두 점근선(점선), 제1사분면 한 점 P에서의 접선과 두 점근선의 교점 및 원점 O를 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선 접선과 두 점근선으로 둘러싸인 삼각형의 넓이가 ab로 일정함을 유도해 주축 길이를 역산하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "접선과 두 점근선 $y=\\pm\\frac{b}{a}x$의 교점 곱 $\\alpha\\beta=a^2$을 이용해 삼각형 넓이 $ab=6\\sqrt{3}$에서 $2a$를 구한다.",
    "decisiveStep": "삼각형 넓이가 접점 위치와 무관하게 $ab$로 일정함을 유도하여 $2\\sqrt{3}a=6\\sqrt{3}$을 푼다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선의 접선",
      "l3": "쌍곡선의 접선",
      "l4": "접점형"
    },
    "rpmRecordId": "H2-GEO-RPM-051",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_HYPERBOLA",
      "CC_ASYMPTOTE",
      "CC_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "given": [
        "쌍곡선",
        "접선",
        "점근선",
        "넓이"
      ],
      "goal": [
        "주축"
      ],
      "method": [
        "접선",
        "점근선",
        "삼각형",
        "넓이"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q13-solution.svg",
    "solutionImageAlt": "점 P의 접선은 두 점근선을 A와 B에서 만난다. 세 직선으로 둘러싸인 삼각형은 OAB이다. 그림은 접점 선택의 한 예이다.",
    "solutionImageCaption": "한 가지 비대칭 접점 예에서 두 점근선과 접선이 만드는 삼각형을 표시한다."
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
    "variationType": "CONFIRMATION",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-03",
    "subUnitKey": "H22-GE-03-CORE",
    "conceptClusterKey": "H22-GE-03-CORE",
    "category": "삼수선 정리",
    "tags": [
      "객관식",
      "공간도형",
      "삼수선정리",
      "거리"
    ],
    "content": "평면 $\\alpha$ 위에 $\\angle A=90^\\circ$이고 $\\overline{AB}=15$, $\\overline{AC}=20$인 직각삼각형 $ABC$가 있다. 평면 $\\alpha$ 위에 있지 않은 점 $P$에서 평면 $\\alpha$에 내린 수선의 발이 $A$이고, 점 $P$와 직선 $BC$ 사이의 거리가 $13$일 때, 선분 $PA$의 길이는? [4.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "점 $A$에서 직선 $BC$에 내린 수선의 발을 $H$라 하면, $PA\\perp\\alpha$이고 $AH\\perp BC$이므로 삼수선 정리에 의해 $PH\\perp BC$이다.\n따라서 점 $P$와 직선 $BC$ 사이의 거리는 $\\overline{PH}=13$이다.\n직각삼각형 $ABC$에서 $\\overline{AB}=15$, $\\overline{AC}=20$이므로\n$$\\overline{BC} = \\sqrt{15^2+20^2} = 25$$\n삼각형 $ABC$의 넓이 관계에서\n$$\\dfrac{1}{2}\\cdot 15\\cdot 20 = \\dfrac{1}{2}\\cdot 25\\cdot \\overline{AH} \\implies \\overline{AH}=12$$\n직각삼각형 $PAH$에서 피타고라스 정리에 의해\n$$\\overline{PA} = \\sqrt{\\overline{PH}^2 - \\overline{AH}^2} = \\sqrt{13^2 - 12^2} = \\sqrt{169-144} = 5$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평면 위 직각삼각형과 수선의 발 조건이 명확히 서술된 텍스트 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "solid-figure-v1 평면 alpha 위 직각삼각형 ABC와 수선 PA, AH, PH 삼수선 직각 표식",
      "spec": "평면 α 위 직각삼각형 ABC(∠BAC=90°, AB=15, AC=20), 점 A에서 BC에 내린 수선의 발 H(AH=12), 수선 PA(∠PAB=∠PAH=90°), PH=13과 직각 표식 ∠PHB=90°를 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 높이 AH를 구한 뒤 삼수선 정리를 역적용해 수선 PA의 길이를 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "삼수선 정리로 $\\overline{PH}=13$임을 확인하고 직각삼각형 넓이식으로 $\\overline{AH}=12$를 구해 $\\overline{PA}$를 계산한다.",
    "decisiveStep": "$PA\\perp\\alpha, AH\\perp BC\\implies PH\\perp BC$를 적용하고 $15\\cdot 20=25\\cdot\\overline{AH}$에서 $\\overline{AH}=12$를 구한다.",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "삼수선 정리",
      "l4": "거리·각"
    },
    "rpmRecordId": "H2-GEO-RPM-055",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_SPACE_FIGURE",
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단일 정답",
      "given": [
        "평면",
        "직각삼각형",
        "수선",
        "거리"
      ],
      "goal": [
        "거리"
      ],
      "method": [
        "수선",
        "직각삼각형",
        "넓이",
        "피타고라스정리"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q14-solution.svg",
    "solutionImageAlt": "A에서 BC에 수선을 내린 점이 H이다. P에서 H를 이은 PH도 BC와 직각이라 요구한 거리 13에 해당한다.",
    "solutionImageCaption": "PA와 AH 그리고 BC까지의 거리 PH가 이루는 직각삼각형을 표시한다."
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "subUnitKey": "H22-GE-01-CORE",
    "conceptClusterKey": "H22-GE-01-CORE",
    "category": "포물선의 정의와 도형",
    "tags": [
      "객관식",
      "포물선",
      "초점",
      "준선",
      "넓이"
    ],
    "content": "오른쪽 그림과 같이 초점이 $F$인 포물선 $y^2=4px$ ($p>0$) 위의 제1사분면의 점 $A$에서 준선 $l$에 내린 수선의 발을 $B$라 하고, 선분 $BF$가 포물선과 만나는 점을 $C$라 하자. $\\overline{AB}=\\overline{BF}$이고 삼각형 $ACF$의 넓이가 $12\\sqrt{3}$일 때, $p$의 값은? [4.8점]",
    "choices": [
      "$3$",
      "$2\\sqrt{3}$",
      "$4$",
      "$6$",
      "$9$"
    ],
    "answer": "①",
    "solution": "포물선의 정의에 의해 $\\overline{AF}=\\overline{AB}$이다. 조건 $\\overline{AB}=\\overline{BF}$와 결합하면\n$$\\overline{AB}=\\overline{BF}=\\overline{AF}$$\n이므로 삼각형 $ABF$는 정삼각형이다.\n준선 $l$과 $x$축의 교점을 $H$라 하면 $\\overline{HF}=2p$이고, $AB\\parallel HF$이므로 $\\angle ABF=60^\\circ$에서 $\\angle HBF=90^\\circ-60^\\circ=30^\\circ$이다.\n직각삼각형 $BHF$에서 $\\overline{BF}=2\\overline{HF}=4p$이다.\n점 $C$에서 준선 $l$에 내린 수선의 발을 $D$라 하면, 포물선의 정의에 의해 $\\overline{CF}=\\overline{CD}$이고, 직각삼각형 $BDC$에서 $\\angle DBC=30^\\circ$이므로\n$$\\overline{CD}=\\overline{BC}\\sin 30^\\circ = \\dfrac{1}{2}\\overline{BC}$$\n즉, $\\overline{BC}=2\\overline{CF}$이므로 $\\overline{CF}:\\overline{BF}=1:3$이다.\n한 변의 길이가 $4p$인 정삼각형 $ABF$의 넓이는 $\\dfrac{\\sqrt{3}}{4}(4p)^2=4\\sqrt{3}p^2$이고, 삼각형 $ACF$와 삼각형 $ABF$는 선분 $BF$를 $1:3$으로 나누어 높이를 공유하므로\n$$\\triangle ACF = \\dfrac{1}{3}\\triangle ABF = \\dfrac{4\\sqrt{3}}{3}p^2$$\n따라서 $\\dfrac{4\\sqrt{3}}{3}p^2=12\\sqrt{3}$에서 $p^2=9$이고 $p>0$이므로 $p=3$이다.\n그러므로 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 포물선 y^2=4px, 준선 l, 제1사분면 점 A, 수선의 발 B, 선분 BF와 포물선 교점 C",
      "spec": "오른쪽으로 열린 포물선 y^2=4px, 초점 F, 준선 l, 제1사분면 점 A, A에서 l에 내린 수선의 발 B(직각 표식), 선분 AB, BF, AF 및 BF와 포물선의 교점 C를 표시한다(면 채움 없음)."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 정삼각형 ABF, H(준선과 x축 교점), C에서 준선 수선의 발 D, 30°·60° 각 표식",
      "spec": "정삼각형 ABF(∠ABF=60°, AB=BF=AF=4p), 준선과 x축 교점 H(HF=2p, ∠HBF=30°), C에서 준선에 내린 수선의 발 D(CD=CF, 직각 표식)를 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 정의를 두 점 A, C에 모두 적용해 정삼각형 변의 길이와 선분 BF의 내분비 2:1을 도출한 뒤 넓이로 p를 역산하는 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "정삼각형 $ABF$에서 $\\overline{BF}=4p$를 구하고, 점 $C$에 포물선 정의를 적용해 $\\overline{CF}:\\overline{BF}=1:3$과 넓이비로 $p$를 구한다.",
    "decisiveStep": "$\\overline{CD}=\\overline{CF}=\\frac{1}{2}\\overline{BC}$로부터 $\\triangle ACF=\\frac{1}{3}\\triangle ABF$임을 이끌어낸다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "포물선",
      "l4": "초점·준선"
    },
    "rpmRecordId": "H2-GEO-RPM-040",
    "ptTplCandidate": {
      "problemTypeKey": "PT_GEO_PARABOLA",
      "templateKey": "TPL_GEO_PARABOLA_FOCUS_DIRECTRIX",
      "why": "DIRECT_ACTIVE (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_PARABOLA"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "format": "단일 정답",
      "given": [
        "포물선",
        "초점",
        "준선",
        "넓이"
      ],
      "goal": [
        "방정식"
      ],
      "method": [
        "포물선",
        "초점",
        "준선",
        "삼각형",
        "넓이"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-02",
    "subUnitKey": "H22-GE-02-CORE",
    "conceptClusterKey": "H22-GE-02-CORE",
    "category": "쌍곡선 밖의 점에서의 접선",
    "tags": [
      "단답형",
      "쌍곡선",
      "접선",
      "곡선밖의점"
    ],
    "content": "[단답형1] 점 $(-1, 2)$에서 쌍곡선 $x^2-\\dfrac{y^2}{3}=1$에 그은 두 접선의 방정식을 구하시오. [5점]<br>(1개만 구한 경우 3점, 2개 모두 구한 경우 5점)",
    "choices": [],
    "answer": "$x=-1$, $7x+4y-1=0$",
    "solution": "쌍곡선 $x^2-\\dfrac{y^2}{3}=1$의 두 꼭짓점은 $(-1, 0)$, $(1, 0)$이다.\n먼저 기울기가 없는(즉 $y$축에 평행한) 직선 $x=-1$은 꼭짓점 $(-1, 0)$에서 쌍곡선에 접하고 점 $(-1, 2)$를 지나므로 구하는 접선 중 하나이다.\n다음으로 기울기가 $m$인 접선 $y-2=m(x+1)$, 즉 $y=mx+m+2$가 쌍곡선 $x^2-\\dfrac{y^2}{3}=1$ ($a^2=1, b^2=3$)에 접하므로\n$$\\begin{aligned} (m+2)^2 &= 1\\cdot m^2 - 3 \\\\ m^2 + 4m + 4 &= m^2 - 3 \\\\ 4m &= -7 \\implies m = -\\dfrac{7}{4} \\end{aligned}$$\n이를 대입하면 $y=-\\dfrac{7}{4}x+\\dfrac{1}{4}$, 즉 $7x+4y-1=0$이다.\n따라서 두 접선의 방정식은 $x=-1$, $7x+4y-1=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선 밖의 한 점에서 그은 두 접선의 방정식을 구하는 대수 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 쌍곡선 x^2 - y^2/3 = 1과 점 (-1,2)에서 그은 수직 접선 x=-1 및 접선 7x+4y-1=0",
      "spec": "쌍곡선 x^2 - y^2/3 = 1, 곡선 밖 점 (-1,2), 수직 접선 x=-1(접점 (-1,0)), 접선 7x+4y-1=0을 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 공식에서 이차항이 소거되어 1개만 나올 때 꼭짓점을 지나는 수직 접선 x=-1을 놓치지 않고 찾는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "점 $(-1,2)$를 지나는 직선 $y=m(x+1)+2$를 접선 공식에 대입해 $m=-\\frac{7}{4}$을 구하고 수직 접선 $x=-1$을 함께 찾는다.",
    "decisiveStep": "$m^2$이 소거되어 기울기 $m$이 하나만 나오므로 꼭짓점 $(-1,0)$에서의 수직 접선 $x=-1$을 별도로 확인한다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선의 접선",
      "l3": "쌍곡선의 접선",
      "l4": "기울기·조건형"
    },
    "rpmRecordId": "H2-GEO-RPM-052",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_HYPERBOLA",
      "CC_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단답",
      "given": [
        "점",
        "쌍곡선"
      ],
      "goal": [
        "접선",
        "방정식"
      ],
      "method": [
        "접선",
        "기울기",
        "방정식"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q16-solution.svg",
    "solutionImageAlt": "왼쪽 꼭짓점에서 접하는 직선은 x=-1이다. 다른 접선은 오른쪽 아래 가지에 접한다. 두 직선은 P(-1,2)에서 지난다. 실선은 쌍곡선, 두 점선은 서로 다른 접선이다.",
    "solutionImageCaption": "두 접선 중 원래 점을 지나고 y축과 평행한 접선을 따로 표시한다."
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
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-02",
    "subUnitKey": "H22-GE-02-CORE",
    "conceptClusterKey": "H22-GE-02-CORE",
    "category": "쌍곡선 접선 공식 유도",
    "tags": [
      "단답형",
      "쌍곡선",
      "접선",
      "판별식"
    ],
    "content": "[단답형2] 다음은 쌍곡선 $\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1$ ($a>0, b>0$)에 접하고 기울기가 $m$($|m|>\\dfrac{b}{a}$)인 직선의 방정식을 구하는 과정이다. 빈칸 (가), (나)에 알맞은 수식을 적으시오. [5점]<br>(1개 맞은 경우 2점, 2개 모두 맞은 경우 5점)<br><div class=\"question-note-box\">구하는 직선의 방정식을 $y=mx+n$이라 하고, 이 식을 쌍곡선의 방정식에 대입하여 정리하면<br>$(b^2-a^2m^2)x^2-2\\left(\\boxed{\\text{(가)}}\\right)x-a^2(n^2+b^2)=0$<br>이 이차방정식의 판별식을 $D$라 하면 $D=0$에서<br>$\\dfrac{D}{4}=a^2b^2\\left(\\boxed{\\text{(나)}}\\right)=0$<br>이다. 이때 $a^2b^2\\ne 0$이므로 $\\boxed{\\text{(나)}}=0$, 즉 $n^2=a^2m^2-b^2$이다. 따라서 구하는 직선의 방정식은 $y=mx\\pm\\sqrt{a^2m^2-b^2}$이다.</div>",
    "choices": [],
    "answer": "(가) $a^2mn$, (나) $n^2+b^2-a^2m^2$",
    "solution": "직선 $y=mx+n$을 $\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1$에 대입하고 양변에 $a^2b^2$을 곱하면\n$$\\begin{aligned} b^2x^2 - a^2(mx+n)^2 &= a^2b^2 \\\\ (b^2-a^2m^2)x^2 - 2a^2mnx - a^2(n^2+b^2) &= 0 \\end{aligned}$$\n따라서 $\\boxed{\\text{(가)}} = a^2mn$이다.\n이 이차방정식의 판별식 $\\dfrac{D}{4}=0$을 계산하면\n$$\\begin{aligned} \\dfrac{D}{4} &= (a^2mn)^2 + a^2(b^2-a^2m^2)(n^2+b^2) \\\\ &= a^2\\left\\{a^2m^2n^2 + b^2n^2 + b^4 - a^2m^2n^2 - a^2b^2m^2\\right\\} \\\\ &= a^2b^2(n^2+b^2-a^2m^2) \\end{aligned}$$\n이므로 $\\boxed{\\text{(나)}}=n^2+b^2-a^2m^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선과 직선의 연립 및 판별식 전개 과정을 추론하는 순수 대수 빈칸 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 대입과 판별식 인수분해의 대수 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선 방정식에 직선을 대입해 정리하고 판별식을 공통인수로 묶어 접선 조건을 유도하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "연립이차방정식 $(b^2-a^2m^2)x^2-2a^2mnx-a^2(n^2+b^2)=0$의 판별식 $\\frac{D}{4}$를 인수분해한다.",
    "decisiveStep": "$a^4m^2n^2+a^2(b^2-a^2m^2)(n^2+b^2)$에서 $a^2m^2n^2$ 항이 소거되어 $a^2b^2(n^2+b^2-a^2m^2)$로 정리됨을 확인한다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선의 접선",
      "l3": "쌍곡선의 접선",
      "l4": "기울기·조건형"
    },
    "rpmRecordId": "H2-GEO-RPM-052",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_HYPERBOLA",
      "CC_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "빈칸 채우기",
      "given": [
        "쌍곡선",
        "접선",
        "기울기"
      ],
      "goal": [
        "방정식"
      ],
      "method": [
        "방정식",
        "판별식"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-03",
    "subUnitKey": "H22-GE-03-CORE",
    "conceptClusterKey": "H22-GE-03-CORE",
    "category": "공간도형 삼각형의 넓이",
    "tags": [
      "단답형",
      "공간도형",
      "정육면체",
      "삼각형넓이"
    ],
    "content": "[단답형3] 아래 그림과 같이 한 모서리의 길이가 $6$인 정육면체 $ABCD-EFGH$가 있다. 모서리 $AE$의 중점을 $P$, 모서리 $BC$를 $1:2$로 내분하는 점을 $Q$라 할 때, 삼각형 $DPQ$의 넓이를 구하시오. [5점]",
    "choices": [],
    "answer": "$21$",
    "solution": "정육면체 $ABCD-EFGH$에서 직각삼각형들을 이용해 삼각형 $DPQ$의 세 변의 길이를 구한다.\n먼저 면 $ADHE$에서 $\\overline{AD}=6$, $\\overline{AP}=3$이므로\n$$\\overline{DP} = \\sqrt{6^2+3^2} = \\sqrt{45} = 3\\sqrt{5}$$\n면 $ABCD$에서 $\\overline{CD}=6$, $\\overline{CQ}=\\dfrac{2}{3}\\overline{BC}=4$이므로\n$$\\overline{DQ} = \\sqrt{6^2+4^2} = \\sqrt{52} = 2\\sqrt{13}$$\n점 $Q$에서 모서리 $AD$에 내린 수선의 발을 $R$이라 하면 $\\overline{AR}=\\overline{BQ}=2$, $\\overline{QR}=6$이고 $QR\\perp\\text{평면 }ADHE$이므로 $QR\\perp PR$이다.\n직각삼각형 $PAR$에서 $\\overline{PR}=\\sqrt{3^2+2^2}=\\sqrt{13}$이므로 직각삼각형 $PQR$에서\n$$\\overline{PQ} = \\sqrt{\\overline{PR}^2+\\overline{QR}^2} = \\sqrt{13+36} = 7$$\n이제 삼각형 $DPQ$에서 점 $P$에서 직선 $DQ$에 내린 수선의 발을 $T$라 하고 $\\overline{DT}=x$라 하면 피타고라스 정리에 의해\n$$\\begin{aligned} \\overline{DP}^2 - x^2 &= \\overline{PQ}^2 - (\\overline{DQ}-x)^2 \\\\ 45 - x^2 &= 49 - (52 - 4\\sqrt{13}x + x^2) \\\\ 4\\sqrt{13}x &= 48 \\implies x = \\dfrac{12}{\\sqrt{13}} \\end{aligned}$$\n따라서 높이 $\\overline{PT}$는\n$$\\overline{PT} = \\sqrt{45 - \\dfrac{144}{13}} = \\sqrt{\\dfrac{441}{13}} = \\dfrac{21}{\\sqrt{13}}$$\n그러므로 삼각형 $DPQ$의 넓이는\n$$\\dfrac{1}{2}\\times \\overline{DQ}\\times \\overline{PT} = \\dfrac{1}{2}\\times 2\\sqrt{13}\\times \\dfrac{21}{\\sqrt{13}} = 21$$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "solid-figure-v1 정육면체 ABCD-EFGH 내 AE 중점 P, BC 1:2 내분점 Q 및 삼각형 DPQ",
      "spec": "한 모서리 길이 6인 정육면체 ABCD-EFGH에서 AE의 중점 P, BC를 1:2로 내분하는 점 Q를 찍고 삼각형 DPQ의 세 변을 실선으로 연결한다(면 채움 없음)."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "solid-figure-v1 정육면체 내 보조 수선 QR(AD 위 점 R), PR, 수선의 발 H(PH⊥DQ) 작도",
      "spec": "정육면체 ABCD-EFGH에서 AD 위 점 R(AR=2), 수선 QR=6(직각 표식), PR=√13, 삼각형 DPQ 내 수선 PH⊥DQ(직각 표식)를 점선·실선으로 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정육면체 내부 세 변 DP, DQ, PQ를 각각 피타고라스 정리로 구한 뒤 수선의 발 H를 방정식으로 찾아 넓이를 구하는 4단계 공간 계산 문항이다.",
    "level": "상",
    "primaryMethod": "삼각형 $DPQ$의 세 변 길이 $3\\sqrt{5}, 2\\sqrt{13}, 7$을 구한 뒤 수선의 발 $H$에 대한 피타고라스 등식으로 높이 $\\overline{PH}$를 구한다.",
    "decisiveStep": "$\\overline{DP}^2-x^2=\\overline{PQ}^2-(\\overline{DQ}-x)^2$에서 $\\overline{DH}=\\frac{12}{\\sqrt{13}}$을 구해 넓이 $21$을 도출한다.",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "삼수선 정리",
      "l4": "거리·각"
    },
    "rpmRecordId": "H2-GEO-RPM-055",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_SPACE_FIGURE",
      "CC_PYTHAGORAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단답",
      "given": [
        "정육면체",
        "중점",
        "내분",
        "삼각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "피타고라스정리",
        "수선",
        "직각삼각형",
        "넓이"
      ],
      "condition": []
    },
    "hold": "",
    "image": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q18-problem.svg",
    "imageAlt": "P는 AE의 중점이다. Q는 BC를 B에서부터 1대 2로 나눈 점이다. D,P,Q를 이은 삼각형이 목표이다.",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q18-solution.svg",
    "solutionImageAlt": "D와 Q가 잇는 선 위에 수선의 발 T가 있다. PT는 삼각형 DPQ의 높이이다. 밑변 DQ의 길이는 2√13이고 높이 PT는 21/√13이다.",
    "solutionImageCaption": "공간 삼각형의 밑변 DQ와 P에서 내린 수선 PT를 구별한다."
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-03",
    "subUnitKey": "H22-GE-03-CORE",
    "conceptClusterKey": "H22-GE-03-CORE",
    "category": "공간에서 직선과 평면의 관계",
    "tags": [
      "서술형",
      "공간도형",
      "평행과수직",
      "명제수정"
    ],
    "content": "[서술형1] 공간에서 서로 다른 두 평면 $\\alpha, \\beta$와 직선 $l$에 대하여 다음 1)~3) 중 잘못된 한 가지를 찾고(1점), 이를 옳은 명제가 되도록 수정하여 작성(2점)하고, 수정할 때 추가하거나 바꾼 조건이 필요한 이유(3점)를 서술하시오. [6점]<br><div class=\"question-note-box\">1) $\\alpha\\parallel\\beta$이고 $l\\perp\\alpha$이면 $l\\perp\\beta$이다.<br>2) $l\\perp\\alpha$이고 $l\\perp\\beta$이면 $\\alpha\\parallel\\beta$이다.<br>3) $\\alpha\\perp\\beta$이고 $l\\perp\\alpha$이면 $l\\parallel\\beta$이다.</div>",
    "choices": [],
    "answer": "3) 잘못됨, 수정: $\\alpha\\perp\\beta$이고 $l\\perp\\alpha$이면 $l\\parallel\\beta$ 또는 $l\\subset\\beta$이다 (또는 '$l\\not\\subset\\beta$' 조건 추가).",
    "solution": "1) 잘못된 명제: 3)\n2) 옳게 수정한 명제: $\\alpha\\perp\\beta$이고 $l\\perp\\alpha$일 때, 직선 $l$이 평면 $\\beta$에 포함되지 않으면($l\\not\\subset\\beta$) $l\\parallel\\beta$이다. (또는 '$\\alpha\\perp\\beta$이고 $l\\perp\\alpha$이면 $l\\parallel\\beta$ 또는 $l\\subset\\beta$이다.')\n3) 조건이 필요한 이유: 두 평면 $\\alpha, \\beta$가 서로 수직이므로 $\\beta$의 임의의 점(예: 교선 위의 한 점)에서 $\\alpha$에 수직으로 그은 직선은 평면 $\\beta$ 위에 놓인다. 따라서 $l\\perp\\alpha$인 직선 $l$이 평면 $\\beta$에 포함되는 경우($l\\subset\\beta$)에는 평면 $\\beta$와 평행하다고 할 수 없으므로, $l\\not\\subset\\beta$라는 조건(또는 $l\\subset\\beta$인 경우의 추가)이 반드시 필요하다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공간에서 두 평면의 수직 관계에 관한 명제 오류를 판별·서술하는 논증 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "solid-figure-v1 수직으로 만나는 두 평면 alpha, beta와 beta 위에 포함된 수선 l",
      "spec": "서로 수직으로 만나는 두 평면 α, β와 교선 위의 한 점에서 α에 수직이면서 β 위에 포함되는 직선 l(직각 표식 포함)을 그린다(면 채움 없음)."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평면의 수직 조건에서 직선이 평면에 포함되는 예외 경우($l\\subset\\beta$)를 판별해 논리적으로 보완하는 3단계 서술 문항이다.",
    "level": "중",
    "primaryMethod": "수직인 두 평면 $\\alpha\\perp\\beta$에서 $\\alpha$에 수직인 직선 $l$이 $\\beta$에 포함될 수 있음을 반례로 들어 명제 3)을 수정한다.",
    "decisiveStep": "$l\\perp\\alpha$인 직선 $l$이 평면 $\\beta$와 평행할 뿐 아니라 $\\beta$ 위에 완전히 포함될 수 있음을 지적한다.",
    "rpm": {
      "majorUnit": "공간도형과 공간좌표",
      "midUnit": "공간도형",
      "l3": "직선과 평면",
      "l4": "평행·수직"
    },
    "rpmRecordId": "H2-GEO-RPM-053",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_SPACE_FIGURE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단답",
      "given": [
        "평면",
        "직선"
      ],
      "goal": [
        "판정",
        "조건"
      ],
      "method": [
        "평행",
        "수선",
        "평면"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q19-solution.svg",
    "solutionImageAlt": "수평인 알파와 세로인 베타가 서로 직각이다. 알파에 수직인 두 직선 중 l은 베타 안에 있고, 비교용 m은 베타 밖에서 베타와 평행하다.",
    "solutionImageCaption": "한 수직선은 평면 β에 포함되고 다른 수직선은 평면 β 밖에서 평행한 경우를 나타낸다."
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
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-02",
    "subUnitKey": "H22-GE-02-CORE",
    "conceptClusterKey": "H22-GE-02-CORE",
    "category": "타원의 접선과 법선",
    "tags": [
      "서술형",
      "타원",
      "접선",
      "수직직선"
    ],
    "content": "[서술형2] 타원 $\\dfrac{x^2}{16}+\\dfrac{y^2}{12}=1$ 위의 점 $P(2, 3)$에서의 접선 $l$이 $x$축과 만나는 점을 $Q$라 하고, 점 $P$를 지나고 접선 $l$과 수직인 직선이 $x$축과 만나는 점을 $R$이라 하자. 원점 $O$에 대하여 $\\overline{OQ}\\times\\overline{OR}$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$4$",
    "solution": "타원 $\\dfrac{x^2}{16}+\\dfrac{y^2}{12}=1$ 위의 점 $P(2, 3)$에서의 접선 $l$의 방정식은\n$$\\begin{aligned} \\dfrac{2x}{16}+\\dfrac{3y}{12} &= 1 \\\\ \\dfrac{x}{8}+\\dfrac{y}{4} &= 1 \\\\ x+2y &= 8 \\end{aligned}$$\n$y=0$을 대입하면 $x=8$이므로 점 $Q$의 좌표는 $Q(8, 0)$이고 $\\overline{OQ}=8$이다.\n접선 $l$의 기울기가 $-\\dfrac{1}{2}$이므로 점 $P(2, 3)$을 지나고 접선 $l$과 수직인 직선의 기울기는 $2$이다.\n따라서 이 직선의 방정식은\n$$\\begin{aligned} y-3 &= 2(x-2) \\\\ y &= 2x-1 \\end{aligned}$$\n$y=0$을 대입하면 $x=\\dfrac{1}{2}$이므로 점 $R$의 좌표는 $R\\left(\\dfrac{1}{2}, 0\\right)$이고 $\\overline{OR}=\\dfrac{1}{2}$이다.\n그러므로\n$$\\overline{OQ}\\times\\overline{OR}=8\\times\\dfrac{1}{2}=4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선과 법선의 방정식을 세워 x절편을 구하는 순수 좌표계산 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 타원 x^2/16 + y^2/12 = 1 위의 점 P(2,3)에서의 접선과 수직 직선(법선), x절편 Q(8,0), R(1/2,0)",
      "spec": "타원 x^2/16 + y^2/12 = 1과 점 P(2,3), 접선 x+2y=8과 x축 교점 Q(8,0), 법선 y=2x-1과 x축 교점 R(1/2,0), 점 P에서의 직각 표식을 그린다(면 채움 없음)."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타원 위의 점에서의 접선과 이에 수직인 법선의 방정식을 각각 세워 x절편의 곱을 구하는 3단계 서술 문항이다.",
    "level": "중",
    "primaryMethod": "접선 $x+2y=8$에서 $Q(8,0)$을 구하고, 기울기 $2$인 수직 직선 $y=2x-1$에서 $R(\\frac{1}{2},0)$을 구해 곱한다.",
    "decisiveStep": "접선 기울기 $-\\frac{1}{2}$에 수직인 기울기 $2$로 법선 $y=2x-1$을 세워 $\\overline{OR}=\\frac{1}{2}$을 구한다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선의 접선",
      "l3": "타원의 접선",
      "l4": "접점형"
    },
    "rpmRecordId": "H2-GEO-RPM-049",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_ELLIPSE",
      "CC_TANGENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "format": "단답",
      "given": [
        "타원",
        "접점",
        "접선",
        "직선"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "접선",
        "기울기",
        "방정식",
        "거리"
      ],
      "condition": []
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q20-solution.svg",
    "solutionImageAlt": "타원 위 P에서 두 직선이 직각을 이룬다. 접선의 x절편은 8, 법선의 x절편은 1/2이다.",
    "solutionImageCaption": "접선과 법선은 같은 점 P를 지나며 x축과는 다른 점에서 만난다."
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "기하",
    "courseKey": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "subUnitKey": "H22-GE-01-CORE",
    "conceptClusterKey": "H22-GE-01-CORE",
    "category": "쌍곡선의 정의와 도형",
    "tags": [
      "서술형",
      "쌍곡선",
      "초점",
      "이등변삼각형",
      "둘레"
    ],
    "content": "[서술형3] 양수 $c$에 대하여 두 점 $F(c, 0)$, $F'(-c, 0)$을 초점으로 하고, 주축의 길이가 $6$인 쌍곡선이 있다. 이 쌍곡선 위에 다음 조건을 만족시키는 서로 다른 두 점 $P, Q$가 존재하도록 하는 모든 $c$의 값의 합을 구하는 과정을 서술하시오. [8점]<br><div class=\"question-note-box\">(가) 점 $P$는 제1사분면 위에 있고, 점 $Q$는 직선 $PF'$ 위에 있다.<br>(나) 삼각형 $PF'F$는 이등변삼각형이다.<br>(다) 삼각형 $PQF$의 둘레의 길이는 $32$이다.</div>",
    "choices": [],
    "answer": "$13$",
    "solution": "주축의 길이가 $6$이므로 $2a=6$, 즉 $a=3$이며 초점 $F(c, 0)$에 대하여 $c>3$이다.\n점 $P$가 제1사분면 위의 쌍곡선 점이므로 쌍곡선의 정의에 의해\n$$\\overline{PF'}-\\overline{PF}=6 \\implies \\overline{PF'}=\\overline{PF}+6$$\n쌍곡선의 식을 $H(x,y)=\\dfrac{x^2}{9}-\\dfrac{y^2}{c^2-9}-1=0$이라 쓰자. 선분 $F'P$를 따라 $F'$에서는 $H>0$이고 $x=0$인 점에서는 $H<0$이다. 따라서 그 사이에서 왼쪽 가지와 만난다. 직선에 제한한 식은 영다항식이 아닌 이차 이하의 다항식이고 $P$도 근이므로, 이 교점이 바로 $Q$이다. 따라서 $Q$는 선분 $F'P$의 내부에 있고 $\\overline{QF}-\\overline{QF'}=6$, $\\overline{PQ}=\\overline{PF'}-\\overline{QF'}$이다.\n또한 삼각형 $PF'F$에서 $\\overline{F'F}=2c$이고 $\\overline{PF'}>\\overline{PF}$이므로 이등변삼각형이 되는 경우는 다음 두 가지다.\n(i) $\\overline{PF'}=\\overline{F'F}=2c$인 경우:\n$\\overline{PF}=2c-6$이다. 삼각형 $PF'F$의 성립 조건은 $(2c-6)+2c>2c$에서 $c>3$이므로 성립한다.\n삼각형 $PQF$의 둘레의 길이는\n$$\\begin{aligned} \\overline{PQ}+\\overline{PF}+\\overline{QF} &= (\\overline{PF'}-\\overline{QF'})+\\overline{PF}+\\overline{QF} \\\\ &= \\overline{PF'}+\\overline{PF}+(\\overline{QF}-\\overline{QF'}) \\\\ &= 2c + (2c-6) + 6 = 4c \\end{aligned}$$\n$4c=32$에서 $c=8$이다.\n(ii) $\\overline{PF}=\\overline{F'F}=2c$인 경우:\n$\\overline{PF'}=2c+6$이다. 삼각형 $PF'F$의 성립 조건은 $2c+2c>2c+6$에서 $c>3$이므로 성립한다.\n삼각형 $PQF$의 둘레의 길이는\n$$\\begin{aligned} \\overline{PQ}+\\overline{PF}+\\overline{QF} &= \\overline{PF'}+\\overline{PF}+(\\overline{QF}-\\overline{QF'}) \\\\ &= (2c+6) + 2c + 6 = 4c+12 \\end{aligned}$$\n$4c+12=32$에서 $c=5$이다.\n실제로 $c=8$일 때 $P\\left(\\dfrac{39}{8},\\dfrac{5\\sqrt{231}}8\\right)$, $c=5$일 때 $P\\left(\\dfrac{39}{5},\\dfrac{48}{5}\\right)$가 각각 제1사분면에서 위의 거리 조건을 만족한다.\n따라서 구하는 모든 $c$의 값의 합은 $5+8=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "쌍곡선의 정의, 이등변삼각형 경우 분기 및 둘레 조건을 해석하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "ellipse-figure-v1 쌍곡선 x^2/9 - y^2/16 = 1 (c=5 경우) 위 제1사분면 점 P, 직선 PF' 교점 Q 및 삼각형 PQF",
      "spec": "쌍곡선 x^2/9 - y^2/16 = 1, 두 초점 F'(−5,0), F(5,0), 제1사분면 점 P, 직선 PF'과 왼쪽 가지의 교점 Q를 연결한 삼각형 PF'F와 PQF를 표시한다(면 채움 없음)."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "쌍곡선의 두 가지 정의를 결합해 점 Q의 위치를 판정하고 이등변삼각형의 두 경우를 분기해 c를 모두 구하는 5단계 심화 서술 문항이다.",
    "level": "상",
    "primaryMethod": "쌍곡선 정의 $\\overline{PF'}-\\overline{PF}=6$, $\\overline{QF}-\\overline{QF'}=6$과 $\\triangle PF'F$의 두 이등변 경우를 분기해 둘레 $32$를 만족하는 $c$를 구한다.",
    "decisiveStep": "점 $Q$가 선분 $PF'$ 위에 있음을 확인해 $\\overline{PQ}+\\overline{QF}=\\overline{PF'}+6$으로 치환하고 $4c=32$, $4c+12=32$를 각각 푼다.",
    "rpm": {
      "majorUnit": "이차곡선",
      "midUnit": "이차곡선",
      "l3": "쌍곡선",
      "l4": "정의와 방정식"
    },
    "rpmRecordId": "H2-GEO-RPM-043",
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "RPM_ONLY (high2-geometry.json)"
    },
    "crossConceptKeys": [
      "CC_HYPERBOLA"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "format": "단답",
      "given": [
        "쌍곡선",
        "초점",
        "주축",
        "둘레"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "쌍곡선",
        "삼각형",
        "둘레",
        "방정식"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "solutionImage": "assets/images/26_매산고_1학기_중간_고2_기하_유사3/q21-solution.svg",
    "solutionImageAlt": "c=5인 해의 그림이다. Q는 F′와 P 사이의 왼쪽 가지에 있고, 둘레를 계산하는 삼각형은 PQF이다. c=8인 경우는 별도로 계산한다. PF와 F′F가 10이고 PF′는 16인 배치이다.",
    "solutionImageCaption": "두 등변 조건 중 PF=F′F인 경우의 왼쪽 교점 Q를 표시한다."
  }
];
