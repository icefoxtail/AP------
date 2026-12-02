# Peer D 배치 019 수리본 재렌더 결과

대상 12건: 렌더 성공 3·실패 9, 성공 중 main 반영 2·HOLD/기존 그림 유지 1. 이전 원장과 별도 후속 시도다.

- PR #4216: https://github.com/icefoxtail/AP------/pull/4216 · head 3736f82e6e63152b6f389643510aba1f1f53fce9 · merge ad2d545a54c05af94fce4fb2b7c830e0331be4c5
- PR #4220: https://github.com/icefoxtail/AP------/pull/4220 · head bec7a15cdc250f84ff2109a0b79c2cce7f95f0b6 · merge b35e465dfeb6a662933109b4803542bc4afb09c3
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 2건
- 23_풍덕중_2학기_기말_중3_유사-q7-solution
- 23_향림중_2학기_기말_중3_유사-q12-problem

## 렌더 실패 9건
- 23_순여중_2학기_기말_중3_유사-q10-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["aB-label"],"suppressed":[]}}}
- 23_연향중_2학기_기말_중3_유사-q17-problem — compose / STAT_LABEL_OUT_OF_BOUNDS: {"status":"STAT_LABEL_OUT_OF_BOUNDS","detail":{"labelId":"y-title","box":{"x":24.112,"y":9.1664,"width":103.776,"height":40.833600000000004},"size":{"width":633,"height":377}}}
- 23_연향중_2학기_기말_중3_유사-q20-problem — compose / STAT_LABEL_OUT_OF_BOUNDS: {"status":"STAT_LABEL_OUT_OF_BOUNDS","detail":{"labelId":"y-title","box":{"x":11.171,"y":11.0488,"width":129.65800000000002,"height":38.9512},"size":{"width":604,"height":377}}}
- 23_연향중_2학기_기말_중3_유사-q24-problem — compose / STAT_LABEL_OUT_OF_BOUNDS: {"status":"STAT_LABEL_OUT_OF_BOUNDS","detail":{"labelId":"y-title","box":{"x":13.795,"y":3.8088,"width":124.41,"height":46.191199999999995},"size":{"width":715,"height":377}}}
- 23_연향중_2학기_기말_중3_유사-q17-solution — compose / STAT_LABEL_OUT_OF_BOUNDS: {"status":"STAT_LABEL_OUT_OF_BOUNDS","detail":{"labelId":"y-title","box":{"x":24.112,"y":9.1664,"width":103.776,"height":40.833600000000004},"size":{"width":633,"height":377}}}
- 23_연향중_2학기_기말_중3_유사-q18-solution — compose / STAT_LABEL_OUT_OF_BOUNDS: {"status":"STAT_LABEL_OUT_OF_BOUNDS","detail":{"labelId":"y-title","box":{"x":51.068,"y":10.7592,"width":49.864000000000004,"height":39.2408},"size":{"width":607,"height":377}}}
- 23_연향중_2학기_기말_중3_유사-q20-solution — compose / STAT_LABEL_OUT_OF_BOUNDS: {"status":"STAT_LABEL_OUT_OF_BOUNDS","detail":{"labelId":"y-title","box":{"x":10.689,"y":10.7592,"width":130.622,"height":39.2408},"size":{"width":607,"height":377}}}
- 23_연향중_2학기_기말_중3_유사-q24-solution — compose / STAT_LABEL_OUT_OF_BOUNDS: {"status":"STAT_LABEL_OUT_OF_BOUNDS","detail":{"labelId":"y-title","box":{"x":13.795,"y":3.8088,"width":124.41,"height":46.191199999999995},"size":{"width":715,"height":377}}}
- 23_풍덕중_2학기_기말_중3_유사-q22-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["x-label"],"suppressed":[]}}

## HOLD/기존 그림 유지 1건
- 23_풍덕중_2학기_기말_중3_유사-q7-problem — 대체 텍스트와 캡션은 현 AB가 중심 O와 동심원에 접한다고 서술하지만 실제 현은 O가 아니라 O를 중심으로 하는 작은 원에 접한다.
