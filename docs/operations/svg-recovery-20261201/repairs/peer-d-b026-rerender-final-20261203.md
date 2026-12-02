# Peer D 배치 026 수리본 재렌더 결과

대상 16건: 렌더 성공 13·실패 3, 성공 중 main 반영 8·HOLD/기존 그림 유지 5. 이전 원장과 별도 후속 시도다.

- PR #4222: https://github.com/icefoxtail/AP------/pull/4222 · head 00a82328cea508c77cdfce32b0851a50173be5ae · merge b8c1322d13a6f229137ae4c1b80da60f343dda3e
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 8건
- 21_금당중_1학기_기말_중3_유사-q15-solution
- 21_매산중_1학기_기말_중3_유사-q15-solution
- 21_연향중_1학기_기말_중3_유사-q17-solution
- 21_연향중_1학기_기말_중3_유사-q22-solution
- 21_왕의중_1학기_기말_중3_유사-q23-problem
- 21_왕의중_1학기_기말_중3_유사-q23-solution
- 21_팔마중_1학기_기말_중3_유사-q20-solution
- 21_신흥중_1학기_기말_중3_유사-q12-problem

## 렌더 실패 3건
- 21_금당중_1학기_기말_중3_유사-q11-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["O-name"],"suppressed":[]}}
- 21_신흥중_1학기_기말_중3_유사-q13-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["C-coordinates","D-coordinates"],"suppressed":[]}}
- 21_팔마중_1학기_기말_중3_유사-q23-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["baseH"],"suppressed":[]}}

## HOLD/기존 그림 유지 5건
- 21_매산중_1학기_기말_중3_유사-q9-solution — LANG_OR_ALT_FAIL
- 21_왕운중_1학기_기말_중3_유사-q19-solution — 두 교점 A와 B가 양쪽 화면에서 축 근처의 매우 좁은 간격에 압축되어 200m 이상인 2초부터 8초까지의 구간이 잘 보이지 않는다. 기존 해설 식도 실제 화면에서 줄이 무너져 별도 교정이 필요하다.
- 21_연향중_1학기_기말_중3_유사-q18-problem — 삼각형과 포물선이 지나치게 좁게 압축되어 A, 원점과 (-4,0)의 위치를 구별하기 어렵고 점 B 이름도 빠졌다.
- 21_풍덕중_1학기_기말_중3_유사-q19-problem — 사각형 OABC의 세 점 O,A,B는 표시되지만 (5,0)인 점 C의 이름이 빠져 사각형의 꼭짓점 대응이 분명하지 않다.
- 21_금당중_1학기_기말_중3_유사-q9-problem — LANG_OR_ALT_FAIL

## 기존 문항 별도 확인
- 21_매산중_1학기_기말_중3_유사-q15-solution: 기존 해설의 참·거짓 표현이 혼동을 줄 수 있어 교정 필요. 이번 그림 연결은 해설 본문을 변경하지 않았다.
- 21_왕의중_1학기_기말_중3_유사-q23: 문제 그림이 없던 기존 상태는 검수된 문제 그림을 함께 연결해 해소했다.
