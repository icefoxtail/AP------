# 팔마중 중1 유사1 P/S 전수 감사 (DRAFT)

JS blob: 60d07fe8eb25b01c136542a0356ea8dd0ade6b9b

|문항|축|판정|근거|계획|
|---|---|---|---|---|
|1|problem|EXEMPT|면의 수에서 밑면을 제외하는 문제로 특정 각기둥 그림은 정답을 노출한다.|—|
|1|solution|EXEMPT|면 9개에서 밑면 2개를 제외한다는 짧은 계산에 도식이 추가 정보를 제공하지 않는다.|—|
|2|problem|BENEFICIAL|반원과 평행한 두 선분의 배치를 나타낸다.|q02-problem.plan.json (lint NOT_RUN)|
|2|solution|BENEFICIAL|평행선과 이등변삼각형으로 중심각을 분리한다.|q02-solution.plan.json (lint NOT_RUN)|
|3|problem|EXEMPT|정다각형 전체를 그리면 변의 개수를 선공개한다.|—|
|3|solution|BENEFICIAL|부채꼴 중심각과 정다각형의 내각이 일치한다.|q03-solution.plan.json (lint NOT_RUN)|
|4|problem|EXEMPT|정다면체 속성 진위가 목표이므로 도형을 나열하면 정답을 노출한다.|—|
|4|solution|EXEMPT|각 면 종류와 꼭짓점 각의 합을 문장별로 판정하는 해설이 명확하다.|—|
|5|problem|EXEMPT|각 회전 결과 그림은 보기의 진위를 직접 보여 주므로 제외한다.|—|
|5|solution|EXEMPT|회전 전 도형과 단면의 이름 대응표가 핵심이며 그림 없이 각 보기별 대응을 설명한다.|—|
|6|problem|EXEMPT|직사각형의 가로와 회전축 방향은 명시되어 있고 특정 x로 그리면 답을 암시한다.|—|
|6|solution|BENEFICIAL|원기둥의 밑면 반지름과 높이를 구별한다.|q06-solution.plan.json (lint NOT_RUN)|
|7|problem|BENEFICIAL|정사각형 안의 두 부채꼴 경계와 공통부분을 확인한다.|q07-problem.plan.json (lint NOT_RUN)|
|7|solution|BENEFICIAL|공통부분을 대각선으로 나눠 두 활꼴을 확인한다.|q07-solution.plan.json (lint NOT_RUN)|
|8|problem|BENEFICIAL|삼각뿔 밑면은 직육면체 윗면의 절반이며 높이는 수직 모서리이다.|q08-problem.plan.json (lint NOT_RUN)|
|8|solution|BENEFICIAL|삼각뿔 밑면은 직육면체 윗면의 절반이며 높이는 수직 모서리이다.|q08-solution.plan.json (lint NOT_RUN)|
|9|problem|EXEMPT|미지 옆면 높이의 특정 수치 도식은 답을 암시한다.|—|
|9|solution|BENEFICIAL|한 옆면의 밑변과 수직 높이를 구별한다.|q09-solution.plan.json (lint NOT_RUN)|
|10|problem|BENEFICIAL|남은 곡면과 새로 드러난 세 사분원 절단면을 구별한다.|q10-problem.plan.json (lint NOT_RUN)|
|10|solution|BENEFICIAL|남은 곡면과 새로 드러난 세 사분원 절단면을 구별한다.|q10-solution.plan.json (lint NOT_RUN)|
|11|problem|EXEMPT|실제 구 개수를 그리면 정답이 노출된다.|—|
|11|solution|BENEFICIAL|같은 구 다섯 개의 한 줄 배치로 단위 빈 공간의 반복을 확인한다.|q11-solution.plan.json (lint NOT_RUN)|
|12|problem|BENEFICIAL|중심 이동 경로를 미지 반지름의 개략도로 표현하되 r=6을 선공개하지 않도록 작성|PLAN_NOT_WRITTEN|
|12|solution|BENEFICIAL|중심 경로를 세 직선 부분과 두 사분원으로 분리한다.|q12-solution.plan.json (lint NOT_RUN)|
|13|problem|EXEMPT|최빈값 조건으로 미지 자료가 결정되므로 정렬된 점도표는 답을 암시한다.|—|
|13|solution|BENEFICIAL|짝수 개 자료에서 가운데 두 값 사이의 중앙값을 확인한다.|q13-solution.plan.json (lint NOT_RUN)|
|14|problem|EXEMPT|두 학생의 자료표 자체가 비교의 출발점이다.|—|
|14|solution|EXEMPT|세 대표값 비교는 수치별 계산과 판정이 그림보다 정확하다.|—|
|15|problem|EXEMPT|줄기와 잎 표 자체가 요구된 자료 표현이다.|—|
|15|solution|EXEMPT|줄기별 잎의 개수 및 누적도수 계산을 표에서 직접 읽을 수 있다.|—|
|16|problem|EXEMPT|계급과 도수가 표에 주어져 미지 도수를 보완한 그림은 답을 암시한다.|—|
|16|solution|EXEMPT|합계 복원과 계급 자료의 한계를 문장별로 판정한다.|—|
|17|problem|BENEFICIAL|주어진 도수를 계급별 히스토그램으로 나타낸다.|q17-problem.plan.json (lint NOT_RUN)|
|17|solution|BENEFICIAL|20분 이상 40분 미만의 두 계급을 묶어 읽는다.|q17-solution.plan.json (lint NOT_RUN)|
|18|problem|EXEMPT|상대도수와 도수의 빈칸 표가 필수 자료를 완전히 제공한다.|—|
|18|solution|EXEMPT|전체 인원 역산과 각 빈칸의 식이 핵심이다.|—|
|19|problem|BENEFICIAL|두 학급의 상대도수 분포를 같은 좌표에서 비교한다.|q19-problem.plan.json (lint NOT_RUN)|
|19|solution|BENEFICIAL|동일 계급의 비율과 실제 인원 수를 구별한다.|q19-solution.plan.json (lint NOT_RUN)|
|20|problem|BENEFICIAL|미지 상대도수 두 계급을 null로 표시하는 공식 계약 검증 후 plan 작성|PLAN_NOT_WRITTEN|
|20|solution|BENEFICIAL|누락된 두 계급을 복원한 분포를 확인한다.|q20-solution.plan.json (lint NOT_RUN)|
|21|problem|BENEFICIAL|모선 미지수인 부채꼴과 밑면 원을 배치하고 모선 길이 정답 비노출|PLAN_NOT_WRITTEN|
|21|solution|BENEFICIAL|옆면 부채꼴의 호가 밑면 원의 둘레에 대응한다.|q21-solution.plan.json (lint NOT_RUN)|
|22|problem|EXEMPT|두 용기의 반지름·높이 조건은 명확하며 특정 원뿔 높이는 답을 암시한다.|—|
|22|solution|BENEFICIAL|서로 다른 두 그릇의 밑면 반지름과 높이를 비교한다.|q22-solution.plan.json (lint NOT_RUN)|
|23|problem|EXEMPT|자연수 x가 미정인 자료를 특정 점도표로 그리면 조건을 왜곡한다.|—|
|23|solution|EXEMPT|세 후보의 정렬·평균 비교가 결정적이며 각 자료를 수로 나열한다.|—|
|24|problem|EXEMPT|계급별 자료표에 주어진 빈칸과 누적 조건을 그대로 이용한다.|—|
|24|solution|EXEMPT|전체 인원과 미지 도수를 역산하는 수식이 핵심이다.|—|

REQUIRED 0 / BENEFICIAL 24 / EXEMPT 24. Plan 초안 21 / 미작성 3. 모든 plan official shallow/full lint, render, PNG, JS 연결 NOT_RUN. P/S 일부 도식의 치수·표식·계약 검증 필요. q7 색칠과 q19 S의 차별화 추가 검토.
