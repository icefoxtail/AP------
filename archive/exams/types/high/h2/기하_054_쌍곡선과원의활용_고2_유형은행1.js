window.examTitle = "기하_054_쌍곡선과원의활용_고2_유형은행1";

window.questionBank = [
  {
    "id": 1,
    "image": "assets/images/기하_054_쌍곡선과원의활용_고2_유형은행1/q01-problem.svg",
    "imageAlt": "쌍곡선의 왼쪽 초점 F₁과 오른쪽 초점 F₂를 중심으로 하는 원이 서로 외접한다. 원과 쌍곡선이 만나는 P, Q를 각각 두 초점과 이었다.",
    "imageCaption": "쌍곡선의 두 초점을 중심으로 하는 외접원",
    "imageSize": "full",
    "imagePlanRef": "archive/tools/geometry-equation/production/plans/기하_054_쌍곡선과원의활용_고2_유형은행1/q01-problem.plan.json",
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "그림과 같이 서로 외접하는 두 원 $C_1, C_2$의 반지름의 길이는 각각 $5, 3$이고 중심은 각각 $F_1, F_2$이다. 두 점 $F_1, F_2$를 초점으로 하는 쌍곡선 $C$에 대하여 원 $C_1$과 쌍곡선 $C$의 교점을 $P$, 원 $C_2$와 쌍곡선 $C$의 교점을 $Q$라 하자. 점 $P$는 $F_1$에 가까운 쪽 가지 위에 있고, 점 $Q$는 $F_2$에 가까운 쪽 가지 위에 있다. 삼각형 $PF_1F_2$와 삼각형 $QF_1F_2$의 둘레의 길이의 합이 $44$일 때, 쌍곡선 $C$의 주축의 길이는?",
    "choices": [
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "answer": "②",
    "solution": "1단계: 외접하는 두 원의 중심 사이 거리를 구한다: 두 원 $C_1, C_2$가 서로 외접하므로 두 초점 사이의 거리는 두 반지름의 합이다: $F_1F_2 = 5 + 3 = 8$.\n2단계: 점 $P$가 원 $C_1$ 위의 점임을 이용한다: 원 $C_1$의 중심이 $F_1$이고 반지름이 $5$이므로 $PF_1 = 5$이다.\n3단계: 쌍곡선의 정의를 적용한다: 주축의 길이를 $2a$라 하면, 점 $P$는 $F_1$에 가까운 가지 위의 점이므로 $PF_2 - PF_1 = 2a \\implies PF_2 = 5 + 2a$이다.\n4단계: 삼각형 $PF_1F_2$의 둘레의 길이를 구한다: 둘레 $= PF_1 + PF_2 + F_1F_2 = 5 + (5 + 2a) + 8 = 2a + 18$.\n5단계: 점 $Q$가 원 $C_2$ 위의 점임을 이용한다: 원 $C_2$의 중심이 $F_2$이고 반지름이 $3$이므로 $QF_2 = 3$이다.\n6단계: 쌍곡선의 정의를 적용한다: 점 $Q$는 $F_2$에 가까운 가지 위의 점이므로 $QF_1 - QF_2 = 2a \\implies QF_1 = 3 + 2a$이다.\n7단계: 삼각형 $QF_1F_2$의 둘레의 길이를 구한다: 둘레 $= QF_1 + QF_2 + F_1F_2 = (3 + 2a) + 3 + 8 = 2a + 14$.\n8단계: 두 삼각형 둘레의 합으로 방정식을 세운다: $(2a + 18) + (2a + 14) = 44 \\implies 4a + 32 = 44$.\n9단계: 일차방정식을 풀어 주축의 길이를 구한다: $4a = 12 \\implies 2a = 6$.\n10단계: 따라서 정답은 ②이다.",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "B34",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-043",
    "problemTypeKey": "PT_GEO_HYPERBOLA",
    "templateKey": "TPL_GEO_HYPERBOLA_WITH_CURVE",
    "crossConceptKeys": [
      "CC_CIRCLE_POSITION_RELATION",
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL"
  },
  {
    "id": 2,
    "image": "assets/images/기하_054_쌍곡선과원의활용_고2_유형은행1/q02-problem.svg",
    "imageAlt": "두 초점 F, F′에 원을 두고 쌍곡선의 오른쪽 가지 위에 P를 표시했다. P를 중심으로 하는 원은 두 원 각각에 외접한다.",
    "imageCaption": "쌍곡선 위 점을 중심으로 두 원에 외접하는 원",
    "imageSize": "full",
    "imagePlanRef": "archive/tools/geometry-equation/production/plans/기하_054_쌍곡선과원의활용_고2_유형은행1/q02-problem.plan.json",
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "그림과 같이 좌표평면에서 점 $F(5, 0)$을 중심으로 하고 반지름의 길이가 $r_1$인 원을 $C_1$, 점 $F'(-5, 0)$을 중심으로 하고 반지름의 길이가 $r_2$인 원을 $C_2$라 하자. 쌍곡선 $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ 위의 점 $P$를 중심으로 하고 반지름의 길이가 $r$인 원 $C$가 두 원 $C_1, C_2$에 외접할 때, 두 원 $C_1, C_2$의 둘레의 길이의 차는? (단, 점 $P$의 $x$좌표는 양수이다.)",
    "choices": [
      "$6\\pi$",
      "$8\\pi$",
      "$10\\pi$",
      "$12\\pi$",
      "$14\\pi$"
    ],
    "answer": "④",
    "solution": "1단계: 쌍곡선의 초점과 주축의 길이를 구한다: $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$에서 $a^2 = 9, b^2 = 16$이므로 $c^2 = a^2 + b^2 = 9 + 16 = 25$이다. 따라서 $c = 5$이고 두 점 $F(5, 0), F'(-5, 0)$은 쌍곡선의 두 초점이다.\n2단계: 두 원의 외접 조건을 식으로 세운다: 중심이 $P$이고 반지름이 $r$인 원 $C$가 원 $C_1$(중심 $F$, 반지름 $r_1$)과 외접하므로 $PF = r + r_1$이다. 또한 원 $C_2$(중심 $F'$, 반지름 $r_2$)와 외접하므로 $PF' = r + r_2$이다.\n3단계: 두 식의 차를 계산한다: $PF' - PF = (r + r_2) - (r + r_1) = r_2 - r_1$.\n4단계: 쌍곡선의 정의를 적용한다: 점 $P$는 $x > 0$인 쌍곡선 위의 점이므로 $PF' - PF = 2a = 2 \\times 3 = 6$이다.\n5단계: 두 원의 반지름의 차를 구한다: $r_2 - r_1 = 6$.\n6단계: 두 원의 둘레의 길이의 차를 계산한다: 원 $C_2$의 둘레는 $2\\pi r_2$, 원 $C_1$의 둘레는 $2\\pi r_1$이므로 둘레의 차는 $2\\pi r_2 - 2\\pi r_1 = 2\\pi(r_2 - r_1) = 2\\pi \\times 6 = 12\\pi$이다.\n7단계: 따라서 정답은 ④이다.",
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-043",
    "problemTypeKey": "PT_GEO_HYPERBOLA",
    "templateKey": "TPL_GEO_HYPERBOLA_WITH_CURVE",
    "crossConceptKeys": [
      "CC_CIRCLE_POSITION_RELATION",
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL"
  },
  {
    "id": 3,
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "원 $(x-6)^2 + y^2 = r^2$과 쌍곡선 $x^2 - y^2 = 4$가 서로 다른 세 점에서 만나기 위한 양수 $r$의 최솟값은?",
    "choices": [
      "4",
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": "①",
    "solution": "1단계: 쌍곡선의 방정식에서 $y^2$을 정리한다: $x^2 - y^2 = 4 \\implies y^2 = x^2 - 4$ (단, $|x| \\ge 2$).\n2단계: 원의 방정식에 $y^2 = x^2 - 4$를 대입한다: $(x-6)^2 + (x^2 - 4) = r^2$.\n3단계: $x$에 대한 이차방정식으로 정리한다: $x^2 - 12x + 36 + x^2 - 4 = r^2 \\implies 2x^2 - 12x + 32 - r^2 = 0$.\n4단계: 교점의 개수 성질을 분석한다: 쌍곡선은 $x$축에 대칭이므로 $|x| > 2$인 실수 $x$ 하나에 대하여 서로 다른 $y$값이 2개 대응한다. 따라서 총 교점의 개수가 홀수 개(3개)가 되려면 반드시 $y = 0$인 쌍곡선의 꼭짓점 $(2, 0)$ 또는 $(-2, 0)$을 지나야 한다.\n5단계: (i) 원이 꼭짓점 $(2, 0)$을 지나는 경우: $(2-6)^2 + 0 = r^2 \\implies r^2 = 16 \\implies r = 4$ (양수). 이때 방정식은 $2x^2 - 12x + 16 = 0 \\implies x^2 - 6x + 8 = 0 \\implies (x-2)(x-4) = 0$이므로 $x = 2$에서 1개($(2, 0)$), $x = 4$에서 2개($(4, \\pm 2\\sqrt{3})$)로 서로 다른 세 점에서 만난다.\n6단계: (ii) 원이 꼭짓점 $(-2, 0)$을 지나는 경우: $(-2-6)^2 + 0 = r^2 \\implies r^2 = 64 \\implies r = 8$. 이때 $2x^2 - 12x - 32 = 0 \\implies (x+2)(x-8) = 0$이 되어 서로 다른 세 점에서 만난다.\n7단계: 조건을 만족하는 양수 $r$의 최솟값을 구한다: 구한 $r$의 값은 $4, 8$이므로 최솟값은 $4$이다.\n8단계: 따라서 정답은 ①이다.",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "B34",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-043",
    "problemTypeKey": "PT_GEO_HYPERBOLA",
    "templateKey": "TPL_GEO_HYPERBOLA_WITH_CURVE",
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH"
  },
  {
    "id": 4,
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "그림과 같이 점 $A(-5, 0)$을 지나는 직선 $l$이 중심이 점 $C(5, 0)$인 원 $(x-5)^2 + y^2 = 36$과 점 $B$에서 접하고 쌍곡선 $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$과 점 $P$에서 만난다. 점 $P$가 제 2사분면에 있을 때, 삼각형 $PBC$의 둘레의 길이는?\n[그림: 좌표평면에서 쌍곡선 $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$의 두 초점은 $A(-5, 0), C(5, 0)$이다. 중심이 $C$인 원 $(x-5)^2+y^2=36$에 점 $A$에서 접선 $l$을 그어 제 1사분면의 접점을 $B$라 하고, 선분 $AB$가 쌍곡선의 좌측 가지와 만나는 점을 $P$라 할 때, 삼각형 $PBC$가 표시되어 있다.]",
    "choices": [
      "14",
      "16",
      "18",
      "20",
      "22"
    ],
    "answer": "④",
    "solution": "1단계: 쌍곡선의 두 초점과 주축의 길이를 구한다: $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$에서 $a^2 = 9, b^2 = 16$이므로 $c^2 = 9 + 16 = 25 \\implies c = 5$이다. 따라서 두 점 $A(-5, 0)$과 $C(5, 0)$은 쌍곡선의 두 초점이며, 주축의 길이는 $2a = 2 \\times 3 = 6$이다.\n2단계: 직각삼각형 $ABC$에서 선분 $AB$의 길이를 구한다: 원의 중심 $C(5, 0)$에서 접점 $B$를 잇는 선분 $BC$는 접선 $l$과 수직이다($\\angle ABC = 90^\\circ$). 원의 반지름이 $6$이므로 $BC = 6$이고, 두 초점 사이의 거리는 $AC = 10$이다. 피타고라스 정리에 의해 $AB = \\sqrt{AC^2 - BC^2} = \\sqrt{10^2 - 6^2} = 8$이다.\n3단계: 선분 $PB$의 길이를 표현한다: 점 $P$는 선분 $AB$ 위의 점이므로 $PB = AB - PA = 8 - PA$이다.\n4단계: 쌍곡선의 정의를 적용한다: 점 $P$는 좌측 가지(제 2사분면) 위의 점이므로 $PC - PA = 2a = 6 \\implies PC = PA + 6$이다.\n5단계: 삼각형 $PBC$의 둘레의 길이를 식으로 나타낸다: 둘레 $= PB + PC + BC$.\n6단계: 표현한 선분 길이들을 대입하여 계산한다: 둘레 $= (8 - PA) + (PA + 6) + 6 = 8 + 6 + 6 = 20$.\n7단계: 따라서 정답은 ④이다.",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "B45",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-043",
    "problemTypeKey": "PT_GEO_HYPERBOLA",
    "templateKey": "TPL_GEO_HYPERBOLA_WITH_CURVE",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENCY",
      "CC_CIRCLE_TANGENT_PROPERTY",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/기하_054_쌍곡선과원의활용_고2_유형은행1/q4-problem.svg",
    "imageAlt": "A(-5,0)에서 C(5,0) 중심의 원에 그은 접선 위 P,B와 삼각형 PBC",
    "imageCaption": "A(-5,0)에서 C(5,0) 중심의 원에 그은 접선 위 P,B와 삼각형 PBC",
    "imageSize": "full"
  },
  {
    "id": 5,
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "좌표평면 위에 두 점 $A(-5, 0), B(5, 0)$과 쌍곡선 $x^2 - \\frac{y^2}{24} = 1$이 있다. 쌍곡선 위에 있고 제 1사분면에 있는 점 $P$에 대하여 $\\angle APB = \\frac{\\pi}{2}$일 때, 원점 $O$를 중심으로 하고 직선 $AP$에 접하는 원의 반지름의 길이는? (단, 점 $P$의 $x$좌표는 양수이다.)\n[그림: 좌표평면에서 쌍곡선 $x^2 - \\frac{y^2}{24} = 1$의 두 초점 $A(-5, 0), B(5, 0)$과 제 1사분면 위의 점 $P$에 대하여 직각삼각형 $APB$($\\angle APB = 90^\\circ$)가 그려져 있고, 원점 $O$에서 직선 $AP$에 수선의 발을 내려 접하는 원이 그려져 있다.]",
    "choices": [
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": "①",
    "solution": "1단계: 두 점 $A, B$가 쌍곡선의 초점임을 확인한다: $x^2 - \\frac{y^2}{24} = 1$에서 $a^2 = 1, b^2 = 24$이므로 $c^2 = 1 + 24 = 25 \\implies c = 5$이다. 따라서 $A(-5, 0), B(5, 0)$은 쌍곡선의 두 초점이다.\n2단계: 쌍곡선의 정의를 적용한다: 점 $P$는 $x > 0$인 영역의 점이므로 $PA - PB = 2a = 2 \\times 1 = 2 \\implies PA = PB + 2$이다.\n3단계: 직각삼각형 $APB$에서 피타고라스 정리를 적용한다: $\\angle APB = 90^\\circ$이므로 $PA^2 + PB^2 = AB^2 = 10^2 = 100$이다.\n4단계: $PA$ 대신 $PB + 2$를 대입하여 $PB$를 구한다: $(PB + 2)^2 + PB^2 = 100 \\implies 2PB^2 + 4PB + 4 = 100 \\implies PB^2 + 2PB - 48 = 0$.\n5단계: 이차방정식을 인수분해한다: $(PB + 8)(PB - 6) = 0$. $PB > 0$이므로 $PB = 6$이다.\n6단계: 중점연결정리를 이용하여 원의 반지름을 구한다: 원점 $O$는 선분 $AB$의 중점이고, $BP \\perp AP$이다. 원점 $O$에서 직선 $AP$에 내린 수선의 발을 $H$라 하면 $OH \\parallel BP$이므로 $H$는 선분 $AP$의 중점이고 선분 $OH$의 길이는 $OH = \\frac{1}{2}PB$이다.\n7단계: 원의 반지름을 계산한다: 원점 $O$를 중심으로 하고 직선 $AP$에 접하는 원의 반지름은 $r = OH = \\frac{1}{2} \\times 6 = 3$이다.\n8단계: 따라서 정답은 ①이다.",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "B34",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-043",
    "problemTypeKey": "PT_GEO_HYPERBOLA",
    "templateKey": "TPL_GEO_HYPERBOLA_WITH_CURVE",
    "crossConceptKeys": [
      "CC_POINT_TO_LINE_DISTANCE",
      "CC_RIGHT_TRIANGLE"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "image": "assets/images/기하_054_쌍곡선과원의활용_고2_유형은행1/q5-problem.svg",
    "imageAlt": "직각삼각형 APB와 원점 중심의 직선 AP 접원, 원점에서 접선에 내린 수선",
    "imageCaption": "직각삼각형 APB와 원점 중심의 직선 AP 접원, 원점에서 접선에 내린 수선",
    "imageSize": "full"
  },
  {
    "id": 6,
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "그림과 같이 두 점 $F, F'$을 초점으로 하는 쌍곡선 $\\frac{x^2}{25} - \\frac{y^2}{36} = 1$의 제 1사분면 위의 점을 $P$라 하자. 삼각형 $PF'F$에 내접하는 원의 반지름의 길이가 $4$일 때, 이 원의 중심을 $Q$라 하자. 원점 $O$에 대하여 선분 $OQ^2$의 값은? (단, 점 $F$의 $x$좌표는 양수이다.)\n[그림: 좌표평면에서 쌍곡선 $\\frac{x^2}{25} - \\frac{y^2}{36} = 1$의 제 1사분면 위의 점 $P$와 두 초점 $F, F'$에 대하여 삼각형 $PF'F$가 있고, 그 내접원의 중심 $Q$, 원점 $O$ 및 선분 $OQ$가 표시되어 있다.]",
    "choices": [
      "29",
      "33",
      "37",
      "41",
      "45"
    ],
    "answer": "④",
    "solution": "1단계: 쌍곡선의 기본 요소를 구한다: $\\frac{x^2}{25} - \\frac{y^2}{36} = 1$에서 $a^2 = 25, b^2 = 36$이므로 $a = 5$이고, $c^2 = 25 + 36 = 61$이다. 초점은 $F(\\sqrt{61}, 0), F'(-\\sqrt{61}, 0)$이다.\n2단계: 삼각형의 내접원의 성질을 적용한다: 내접원이 초점 선분 $F'F$와 접하는 점을 $T$라 하면 접점의 길이는 $F'T = \\frac{F'F + PF' - PF}{2}$이다.\n3단계: 쌍곡선의 정의를 대입한다: 점 $P$가 우측 가지 위의 점이므로 $PF' - PF = 2a = 10$이고, $F'F = 2c = 2\\sqrt{61}$이다. 따라서 $F'T = \\frac{2\\sqrt{61} + 10}{2} = \\sqrt{61} + 5$이다.\n4단계: 접점 $T$의 좌표를 구한다: 점 $F'$의 좌표가 $(-\\sqrt{61}, 0)$이므로 점 $T$의 $x$좌표는 $-\\sqrt{61} + (\\sqrt{61} + 5) = 5 = a$이다. 즉, 접점은 $T(5, 0)$이다.\n5단계: 내심 $Q$의 좌표를 구한다: 내접원이 $x$축 위의 점 $T(5, 0)$에서 접하고 반지름이 $4$이며 제 1사분면에 있으므로 $Q(5, 4)$이다.\n6단계: 선분 $OQ^2$의 값을 계산한다: 원점 $O(0, 0)$과 $Q(5, 4)$ 사이의 거리의 제곱은 $OQ^2 = 5^2 + 4^2 = 25 + 16 = 41$이다.\n7단계: 주의: 쌍곡선과 두 초점이 이루는 삼각형의 내접원이 $x$축과 만나는 점의 $x$좌표는 항상 쌍곡선의 꼭짓점의 $x$좌표 $a$와 일치한다.\n8단계: 따라서 정답은 ④이다.",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "B45",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-043",
    "problemTypeKey": "PT_GEO_HYPERBOLA",
    "templateKey": "TPL_GEO_HYPERBOLA_WITH_CURVE",
    "crossConceptKeys": [
      "CC_TRIANGLE_INCENTER",
      "CC_TRIANGLE_AREA_INRADIUS_SEMIPERIMETER",
      "CC_DISTANCE_TWO_POINTS"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/기하_054_쌍곡선과원의활용_고2_유형은행1/q6-problem.svg",
    "imageAlt": "쌍곡선 x²/25−y²/36=1의 두 초점 F,F′ 및 제1사분면 P가 만드는 삼각형 내부에 반지름 4인 원이 세 변과 접한다. 원의 중심 Q에서 원점 O를 잇는 선분 OQ와 Q에서 x축 접점에 내린 반지름이 보인다.",
    "imageCaption": "초점 삼각형 PF′F의 반지름 4인 내접원, 중심 Q와 원점 O 사이의 선분 OQ",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/기하_054_쌍곡선과원의활용_고2_유형은행1/q06-problem.plan.json"
  },
  {
    "id": 7,
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "그림과 같이 두 초점이 $F, F'$인 쌍곡선 $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ 위의 점 $P$에 대하여 직선 $PF$와 직선 $PF'$에 동시에 접하고 중심이 $y$축 위에 있는 원 $C$가 있다. 직선 $F'P$와 원 $C$의 접점 $Q$에 대하여 $F'Q = 8$일 때, $PF^2 + PF'^2$의 값은? (단, $PF' < PF$)\n[그림: 좌표평면에서 쌍곡선 $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$의 두 초점 $F', F$와 쌍곡선 위의 점 $P$에 대하여, 직선 $PF$와 직선 $PF'$에 동시에 접하고 중심이 $y$축 위에 있는 원 $C$가 그려져 있다. 직선 $F'P$와 원 $C$의 접점 $Q$가 표시되어 있다.]",
    "choices": [
      "146",
      "150",
      "154",
      "158",
      "162"
    ],
    "answer": "①",
    "solution": "1단계: 대칭성을 이용하여 초점에서 원에 그은 접선 길이를 구한다: 원 $C$의 중심이 $y$축 위에 있고 두 초점 $F, F'$은 $y$축에 대칭이므로, 두 초점에서 원 $C$에 그은 접선의 길이는 서로 같다. 직선 $FP$와 원 $C$의 접점을 $Q'$이라 하면 $FQ' = F'Q = 8$이다.\n2단계: 한 점에서 그은 두 접선의 길이를 비교한다: 점 $P$에서 원 $C$에 그은 두 접선의 길이는 같으므로 $PQ = PQ'$이다.\n3단계: 선분의 덧셈과 뺄셈으로 나타낸다: 위치 관계에 의해 $F'Q = PF' + PQ$이고, $FQ' = PF - PQ'$이다.\n4단계: 두 식을 변끼리 더한다: $F'Q + FQ' = (PF' + PQ) + (PF - PQ) = PF + PF'$. 따라서 $PF + PF' = 8 + 8 = 16$이다.\n5단계: 쌍곡선의 정의를 적용한다: $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$에서 $a = 3$이므로 주축의 길이는 $2a = 6$이다. $PF' < PF$이므로 $PF - PF' = 6$이다.\n6단계: 연립하여 $PF, PF'$의 길이를 각각 구한다: 두 식을 더하면 $2PF = 22 \\implies PF = 11$, 빼면 $2PF' = 10 \\implies PF' = 5$이다.\n7단계: $PF^2 + PF'^2$의 값을 계산한다: $PF^2 + PF'^2 = 11^2 + 5^2 = 121 + 25 = 146$.\n8단계: 따라서 정답은 ①이다.",
    "difficultyBucket": 5,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-043",
    "problemTypeKey": "PT_GEO_HYPERBOLA",
    "templateKey": "TPL_GEO_HYPERBOLA_WITH_CURVE",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_PROPERTY",
      "CC_ANGLE_BISECTOR",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "image": "assets/images/기하_054_쌍곡선과원의활용_고2_유형은행1/q7-problem.svg",
    "imageAlt": "쌍곡선 x²/9−y²/16=1 왼쪽 위 가지의 P와 두 초점 F′, F가 있다. y축 위 중심의 원 C는 두 직선 PF와 PF′에 접하며 F′P의 연장선에서 만나는 접점 Q까지 F′Q=8이다.",
    "imageCaption": "y축 위 중심의 원 C가 두 초점 연결선 PF,PF′에 접하고 F′Q=8인 그림",
    "imageSize": "full",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/기하_054_쌍곡선과원의활용_고2_유형은행1/q07-problem.plan.json"
  },
  {
    "id": 8,
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "그림과 같이 쌍곡선 $\\frac{x^2}{9} - \\frac{y^2}{55} = 1$의 두 초점은 $F, F'$이고 점 $F'$을 중심으로 하는 원 $C$는 쌍곡선과 한 점에서 만난다. 제 1사분면에 있는 쌍곡선 위의 점 $P$에서 원 $C$에 접선을 그었을 때, 접점을 $Q$라 하자. $PQ = 12$일 때, 선분 $PF' + PF$의 값은? (단, $PF' > PF$)\n[그림: 좌표평면에서 쌍곡선 $\\frac{x^2}{9} - \\frac{y^2}{55} = 1$의 두 초점 $F', F$에 대하여, 점 $F'$을 중심으로 하고 쌍곡선의 좌측 꼭짓점을 지나는 원 $C$가 그려져 있다. 제 1사분면의 쌍곡선 위의 점 $P$에서 원 $C$에 접선을 그어 접점을 $Q$라 하고, 선분 $PF', PF, PQ$가 표시되어 있다.]",
    "choices": [
      "12",
      "14",
      "16",
      "18",
      "20"
    ],
    "answer": "⑤",
    "solution": "1단계: 쌍곡선의 초점과 꼭짓점의 좌표를 구한다: $\\frac{x^2}{9} - \\frac{y^2}{55} = 1$에서 $a^2 = 9, b^2 = 55$이므로 $a = 3$이고 꼭짓점은 $(\\pm 3, 0)$이다. 초점거리 제곱은 $c^2 = 9 + 55 = 64 \\implies c = 8$이므로 초점은 $F(8, 0), F'(-8, 0)$이다.\n2단계: 원 $C$의 반지름을 구한다: 중심이 $F'$인 원 $C$가 쌍곡선과 한 점에서 만나므로, 원 $C$는 $F'$에 가장 가까운 좌측 꼭짓점 $(-3, 0)$에서 접한다. 따라서 원의 반지름은 $R = c - a = 8 - 3 = 5$이다.\n3단계: 직각삼각형 $F'QP$에서 피타고라스 정리를 적용한다: 접선과 반지름은 수직이므로 $\\angle F'QP = 90^\\circ$이다. 선분 $PF'$의 길이는 $PF' = \\sqrt{PQ^2 + R^2} = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = 13$이다.\n4단계: 쌍곡선의 정의를 적용한다: 점 $P$는 제 1사분면 위의 점이므로 $PF' - PF = 2a = 2 \\times 3 = 6$이다.\n5단계: 선분 $PF$의 길이를 구한다: $PF = PF' - 6 = 13 - 6 = 7$.\n6단계: $PF' + PF$의 값을 계산한다: $PF' + PF = 13 + 7 = 20$.\n7단계: 따라서 정답은 ⑤이다.",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "B34",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-043",
    "problemTypeKey": "PT_GEO_HYPERBOLA",
    "templateKey": "TPL_GEO_HYPERBOLA_WITH_CURVE",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/기하_054_쌍곡선과원의활용_고2_유형은행1/q8-problem.svg",
    "imageAlt": "왼쪽 초점 F′ 중심의 접원 C에 제1사분면 P에서 그은 길이 12의 접선 PQ",
    "imageCaption": "왼쪽 초점 F′ 중심의 접원 C에 제1사분면 P에서 그은 길이 12의 접선 PQ",
    "imageSize": "full"
  },
  {
    "id": 9,
    "category": "이차곡선 핵심 개념",
    "standardCourse": "기하",
    "curriculum": "2022",
    "standardUnitKey": "H22-GE-01",
    "standardUnit": "이차곡선",
    "standardUnitOrder": 1,
    "subUnitKey": "H22-GE-01-CORE",
    "subUnit": "이차곡선 핵심 개념",
    "subUnitConfidence": "candidate_evidence",
    "subUnitClassificationDepth": "complete_candidate",
    "conceptClusterKey": "H22-GE-01-CORE",
    "questionType": "객관식",
    "layoutTag": "grid",
    "tags": [
      "객관식",
      "이차곡선 핵심 개념"
    ],
    "wide": false,
    "content": "그림과 같이 쌍곡선 $\\frac{x^2}{16} - \\frac{y^2}{128} = 1$의 두 초점은 $F, F'$이고, 점 $F$를 중심으로 하는 원 $C$는 쌍곡선과 한 점에서 만난다. 제 2사분면에 있는 쌍곡선 위의 점 $P$에서 원 $C$에 접선을 그었을 때 접점을 $Q$라 하자. $PQ = 15$일 때, 선분 $PF'$의 길이는? (단, 점 $F$의 $x$좌표는 양수이다.)\n[그림: 좌표평면에서 쌍곡선 $\\frac{x^2}{16} - \\frac{y^2}{128} = 1$의 두 초점 $F', F$에 대하여, 점 $F$를 중심으로 하고 쌍곡선의 우측 꼭짓점을 지나는 원 $C$가 그려져 있다. 제 2사분면의 쌍곡선 위의 점 $P$에서 원 $C$에 접선을 그어 접점을 $Q$라 하고, 선분 $PF, PF', PQ$가 표시되어 있다.]",
    "choices": [
      "9",
      "10",
      "11",
      "12",
      "13"
    ],
    "answer": "①",
    "solution": "1단계: 쌍곡선의 초점과 꼭짓점을 구한다: $\\frac{x^2}{16} - \\frac{y^2}{128} = 1$에서 $a^2 = 16, b^2 = 128$이므로 $a = 4$이고 꼭짓점은 $(\\pm 4, 0)$이다. 초점은 $c^2 = 16 + 128 = 144 \\implies c = 12$이므로 $F(12, 0), F'(-12, 0)$이다.\n2단계: 원 $C$의 반지름을 구한다: 중심이 $F(12, 0)$인 원 $C$가 쌍곡선과 한 점에서 만나므로, 우측 꼭짓점 $(4, 0)$에서 접한다. 따라서 원의 반지름은 $R = c - a = 12 - 4 = 8$이다.\n3단계: 직각삼각형 $FQP$에서 피타고라스 정리를 적용한다: 접선과 반지름이 수직이므로 $\\angle FQP = 90^\\circ$이다. 선분 $PF$의 길이는 $PF = \\sqrt{PQ^2 + R^2} = \\sqrt{15^2 + 8^2} = \\sqrt{225 + 64} = \\sqrt{289} = 17$이다.\n4단계: 쌍곡선의 정의를 적용한다: 점 $P$는 제 2사분면(좌측 가지) 위의 점이므로 $F$가 더 먼 초점이다. 따라서 $PF - PF' = 2a = 2 \\times 4 = 8$이다.\n5단계: 선분 $PF'$의 길이를 구한다: $PF' = PF - 8 = 17 - 8 = 9$.\n6단계: 따라서 정답은 ①이다.",
    "difficultyBucket": 4,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "B34",
    "legacyLevelCompatibility": "NORMAL",
    "rpmPrimaryRecordId": "H2-GEO-RPM-043",
    "problemTypeKey": "PT_GEO_HYPERBOLA",
    "templateKey": "TPL_GEO_HYPERBOLA_WITH_CURVE",
    "crossConceptKeys": [
      "CC_CIRCLE_TANGENT_LENGTH",
      "CC_PYTHAGOREAN"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "image": "assets/images/기하_054_쌍곡선과원의활용_고2_유형은행1/q9-problem.svg",
    "imageAlt": "오른쪽 초점 F 중심의 접원 C에 제2사분면 P에서 그은 길이 15의 접선 PQ",
    "imageCaption": "오른쪽 초점 F 중심의 접원 C에 제2사분면 P에서 그은 길이 15의 접선 PQ",
    "imageSize": "full"
  }
];
