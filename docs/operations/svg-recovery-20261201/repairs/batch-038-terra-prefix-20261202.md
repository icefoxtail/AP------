# 38배치 동전 배열 해설의 패널 라벨

- 기준 main `5c26cd8dc5cc3e28aacb2f5ec7b4b83b216c3937`, 수리 전 원격 `fdc7df8d0cdcb710ecffe724c4ad6a4219703f09`; `비상_대수_수열의합과수학적귀납법_중단원학습점검_고2-q17-solution`. 문제의 뒤쪽 동전 분류와 해설을 대조했다.
- 당시 첫 패널 `LAYOUT_INVENTORY_INCOMPLETE:prefix`. 작은 상자 내부 접두부 문구를 n+1개·n개로 줄이고 패널 제목은 마지막 동전의 앞면·뒷면으로 분명히 썼다. 기존 원문자·화살표·아래첨자 문자를 빼고 각 패널의 배열 수·점화식은 최상위 해설 및 접근성 설명에 보존한다.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 엔진·linter와 문항 JS는 이전 검사 기준 main과 동일.
- 실제 상자 라벨·패널 제목 가독성 및 뜻, 공식 재렌더·독립 실물 검수 NOT_RUN/HOLD.
