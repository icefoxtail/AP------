# EXH9 재수리 그림 재렌더 결과

대상 9건 중 렌더 성공 5·실패 4. 성공 중 main 반영 4·학생 화면 HOLD 1. 기존 배치별 장부의 이전 결과를 보존하고 이 후속 시도 결과로 구분한다.

- PR #4196: https://github.com/icefoxtail/AP------/pull/4196
- head: 25dd26b7180381f08c6917079fbe712b6a76333e
- merge: a3bd8711874904f9b43843dd07990a19fdfee809
- source pin: 3f781e95fcf472e5d2336e501e79e27fb6eb9aae
- 승인된 4개 plan 원격 pin: f114b167bfb54f14818f01c78b3b15273ae8ce05
- 문제 3건 PASS_CONDITIONAL, 1440·390 독립 검수, 11경로 main readback 및 기존 legacy/반대 역할 보존 확인. CI·학생 배포 NOT_RUN.

## main 반영 4건
- 22_동산중_2학기_중간_중3_유사-q08-problem
- 22_동산중_2학기_중간_중3_유사-q23-problem
- 22_풍덕중_2학기_중간_중3_유사-q14-problem
- 22_팔마중_1학기_기말_중3_유사-q15-solution

## 학생 화면 HOLD 1건
- 22_동산중_2학기_중간_중3_유사-q09-solution — 두 화면에서 꼭짓점 (-4,22) 주변의 작은 호만 나타나고 포물선 양쪽 구간과 대칭축 x=-4가 보이지 않아 증가·감소 및 축을 설명하지 못한다.

## 렌더 실패 4건
- 22_매산중_2학기_중간_중3_유사-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["A-name","CBderived"],"suppressed":[]}}
- 동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q04-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["overlay-line-g-equation"],"suppressed":[]}}
- 미래엔_대수_지수함수와로그함수_대단원마무리_고2-q18-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-y-2-label"],"suppressed":[]}}
- 22_금당고_2학기_기말_고1_유사-q16-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["A1","A2","A3","B1","B2","C1","C2"],"suppressed":[]}}
