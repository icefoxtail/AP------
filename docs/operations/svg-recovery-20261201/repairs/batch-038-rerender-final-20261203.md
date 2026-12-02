# 배치 038 수리본 재렌더 결과

이번 대상 12개: 렌더 성공 7·실패 5, 성공 중 main 반영 5·실물 HOLD 1·기존 그림 유지 1. 기존 원장과 구분한다.
- PR #4192: https://github.com/icefoxtail/AP------/pull/4192
- head: 6bca4877a7762e7473d160356a62e12e9cd639e5
- merge: 39122d3ea8ffa00c01fb9cfc3810e4d717d67412
- source pin: 3f781e95fcf472e5d2336e501e79e27fb6eb9aae
- repair pin: 7e3e10bb1ff8df88848613ce239fbe815ffc91e9
- 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL, 대상 14경로 main readback 확인. CI·학생 배포 NOT_RUN.

## main 반영 5건
- 비상_대수_수열_익힘책_고2-q26-solution
- 비상_대수_수열의합과수학적귀납법_중단원학습점검_고2-q17-solution
- 비상_대수_지수함수와로그함수_익힘책_고2-q23-solution
- 비상_대수_지수함수와로그함수_대단원학습평가_고2-q8-solution
- 비상_대수_지수함수와로그함수_대단원학습평가_고2-q8-problem

## 렌더 실패 5건
- 기하_013_두포물선이이루는선분의길이_고2_유형은행1-q5-problem — compose / TEXT_CLIPPED
- 비상_대수_삼각함수_익힘책_고2-q18-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 비상_대수_삼각함수_익힘책_고2-q23-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 비상_대수_지수함수와로그함수_중단원학습점검_고2-q12-problem — compose / LAYOUT_INVENTORY_INCOMPLETE
- 비상_미적분1_적분_익힘책_고2-q06-solution — spec / COORDINATE_LEADER_PANEL_CONFLICT

## 실물 HOLD 1건
- 비상_미적분1_정적분의활용_중단원학습점검_고2-q02-solution — 꼭짓점 F(3/2,9/2) 및 교점 G(3,0) 좌표가 실제 도형의 점과 멀리 위쪽에 떠 있으며 g 식과 f(x) 라벨도 각 곡선에서 떨어져 대응이 불명확하다. 두 폭 모두 같은 결함이다.

## 기존 그림 유지 1건
- 비상_대수_지수함수와로그함수_대단원학습평가_고2-q11-problem — 현행 문제 HTML에 기존 q11.png가 있어 교체 필요성 증거가 없다. 신규 도형 자체는 두 폭에서 점근선 x=1과 점 (4,3)을 표시하나 기존 자료 유지 판단으로 보류한다.
