# Peer B 배치 005 수리본 재렌더 결과

대상 6건: 렌더 성공 5·실패 1, 성공 중 main 반영 2·HOLD/기존 그림 유지 3. 이전 원장과 별도 후속 시도다.

- PR #4204: https://github.com/icefoxtail/AP------/pull/4204 · head e3fe5d11a08aee3ec4c33533f03931f412b3395e · merge 654c5a04bbc1aa085308651c709373552ff901df
- source pin: 69253ce5d68f30fb123f10db1a8bf11c18b0276a
- repair pin: 60d3abf448889510a71556319ef84c5acd05e45f
- 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 2건
- 26_팔마중_1학기_기말_중3_유사-q19-solution
- 26_팔마중_1학기_기말_중3_유사-q23-solution

## 렌더 실패 1건
- 26_삼산중_2학기_중간_중3_유사-q22-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tilt5-label"],"suppressed":[]}}

## HOLD/기존 그림 유지 3건
- 26_왕운중_1학기_기말_중3_유사-q15-solution — LANG_OR_ALT_FAIL
- 26_팔마중_1학기_기말_중3_유사-q20-solution — 발문과 해설이 꼭짓점 A, B, C를 구분하지만 그림에 좌표만 있고 세 점 이름이 빠져 삼각형 ABC와 연결하기 어렵다.
- 26_왕운중_2학기_중간_중3_유사-q4-solution — 실제 alt가 점과 선 및 계산한 길이·각을 표시한다는 포괄 문구뿐이어서 직각삼각형, DE 수선, α의 수학적 관계를 전달하지 못한다.
