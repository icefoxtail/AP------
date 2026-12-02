# Peer E 배치 021 수리본 재렌더 결과

대상 7건: main 반영 4·렌더 실패 2·HOLD/기존 그림 유지 1·EXEMPT 0. 이전 원장과 별도 후속 시도다.

- PR #4223: https://github.com/icefoxtail/AP------/pull/4223 · head 4892ce3900b39db601ab2329a5f43c12a9049b48 · merge ba2c5267cffefd415c313a2f806224760a7b0be7
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 다른 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 4건
- 22_효천고_1학기_기말_고1_기출-q7-solution
- 22_금당고_1학기_중간_고1_기출-q17-solution
- 22_매산고_1학기_중간_고1_기출-q15-solution
- 23_왕운중_2학기_중간_중3_유사-q6-solution

## 렌더 실패 2건
- 23_풍덕중_2학기_중간_중3_유사-q14-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["l400"],"suppressed":[]}}
- 23_풍덕중_2학기_중간_중3_유사-q14-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["l400"],"suppressed":[]}}

## HOLD/기존 그림 유지 1건
- 22_풍덕중_2학기_기말_중3_기출-q25-problem — 기존 q25.png에는 산점도뿐 아니라 (1) 과학이 수학보다 높은 비율과 (2) 상관관계를 묻는 두 문항이 포함된다. 새 산점도로 교체하면 두 하위 발문이 사라진다.

## EXEMPT 0건
