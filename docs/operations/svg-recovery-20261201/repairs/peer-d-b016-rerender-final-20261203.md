# Peer D 배치 016 수리본 재렌더 결과

대상 7건: 렌더 성공 4·실패 3, 성공 중 main 반영 1·HOLD/기존 그림 유지 3. 이전 원장과 별도 후속 시도다.

- PR #4218: https://github.com/icefoxtail/AP------/pull/4218 · head 70b9c0cd6629e3074b89baead905befed6123255 · merge 430f5202cc26f7dc951e01dcbaa78feb72944dbb
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 1건
- 23_순천여고_1학기_중간_고1_유사-q23-problem

## 렌더 실패 3건
- 23_충무고_1학기_중간_고1_유사-q17-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["E-name","I-name","radius"],"suppressed":[]}}
- 23_연향중_2학기_기말_중3_기출-q18-problem — compose / STAT_LABEL_OUT_OF_BOUNDS: {"status":"STAT_LABEL_OUT_OF_BOUNDS","detail":{"labelId":"y-title","box":{"x":39.706,"y":11.9176,"width":72.58800000000001,"height":38.0824},"size":{"width":591,"height":377}}}
- 23_연향중_2학기_기말_중3_기출-q20-problem — compose / STAT_LABELS_TOO_CLOSE: {"status":"STAT_LABELS_TOO_CLOSE","detail":{"labels":["x-tick-8-label","x-tick-9-label"]}}

## HOLD/기존 그림 유지 3건
- 23_순천고_1학기_중간_고1_유사-q19-problem — ref 영향 HOLD: 기존 plan은 원 전체를 표시하지만 신규 실물은 AB 위쪽 반원만 그려 발문의 원 전체라는 도형 정보가 사라진다. 이전 실물 PASS와 별도로 ref 전환을 보류한다.
- 23_연향중_2학기_기말_중3_기출-q24-problem — 현행 문제에 기존 산점도 q24.png가 있으며 기존 눈금은 읽을 수 있다. 신규 산점도는 x축 숫자가 서로 붙어 가독성이 나쁘고 기존 자산의 교체 필요성도 입증되지 않았다.
- 23_연향중_2학기_기말_중3_기출-q24-solution — 산점도 x축의 40부터 80까지 수치가 붙어 보여 눈금과 점의 위치를 정확히 읽기 어렵다.
