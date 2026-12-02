# Peer A 배치 003 수리본 재렌더 결과

대상 11건: 렌더 성공 8·실패 3, 성공 중 main 반영 4·HOLD/기존 그림 유지 4. 이전 원장 결과와 구분한다.

- PR #4200: https://github.com/icefoxtail/AP------/pull/4200 · head caef38321ea16b4cac56f0d5188723d6cc0d158b · merge ddc447efe5ac481be7970dcba7e213a09a2f80af
- source pin: 69253ce5d68f30fb123f10db1a8bf11c18b0276a
- repair pin: 60d3abf448889510a71556319ef84c5acd05e45f
- 실제 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 4건
- 26_매산고_2학기_중간_고2_미적분I_유사-q2-solution
- 26_제일고_2학기_중간_고2_미적분I_유사-q3-solution
- 26_팔마고_2학기_중간_고2_미적분I_유사-q15-solution
- 26_효천고_2학기_중간_고2_미적분I_유사-q21-solution

## 렌더 실패 3건
- 26_매산고_2학기_중간_고2_미적분I_유사-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["overlay-callout-lenPB"],"suppressed":[]}}
- 26_팔마고_2학기_중간_고2_미적분I_유사-q7-solution — spec / COORDINATE_BAND_INVALID: COORDINATE_BAND_INVALID
- 26_팔마고_2학기_중간_고2_미적분I_유사-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["overlay-callout-lenOQ"],"suppressed":[]}}

## HOLD/기존 그림 유지 4건
- 26_매산고_2학기_중간_고2_미적분I_유사-q9-solution — 평행한 두 접선 중 위쪽 선은 y=5x+1, 아래쪽은 y=5x-3인데 양 화면에서 -3 라벨이 위쪽, +1 라벨이 아래쪽 멀리에 놓여 서로 뒤바뀐 것으로 읽힌다.
- 26_효천고_2학기_중간_고2_미적분I_유사-q6-solution — 삼차곡선의 두 내부 극점과 수평 접선이 학생 화면에서 보이지 않고 그래프가 x축에 눌려 있어 alt·캡션의 롤 정리 설명과 실물이 맞지 않는다.
- 26_동산중_1학기_기말_중2_유사-q21-solution — 두 직선의 식 라벨이 각각의 그래프가 아니라 x축 가까이에 떠 있어 평행한 두 선과 식의 대응이 불명확하다.
- 26_왕운중_1학기_기말_중2_유사-q18-problem — LANG_OR_ALT_FAIL: 언어/대체 텍스트 게이트 실패
